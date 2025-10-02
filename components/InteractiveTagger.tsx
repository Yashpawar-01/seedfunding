import React, { useState, useEffect, useRef } from 'react';
import type { DocumentComponent, UserTaggedContent } from '../types';
import { WordIcon } from './icons/WordIcon';
import { TagIcon } from './icons/TagIcon';

// This is a mock function. In a real app, you'd use a library like Mammoth.js
// to convert .docx to HTML. For this simulation, we generate placeholder content.
const generateMockHtml = (fileName: string): string => {
    const title = fileName.replace(/\.(docx|doc)$/i, '');
    return `
        <h1 style="font-size: 2em; font-weight: bold; margin-bottom: 1rem;">${title}</h1>
        <p>Lorem ipsum dolor sit amet, <strong>consectetur adipiscing elit</strong>. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi.</p>
        <h2 style="font-size: 1.5em; font-weight: bold; margin-top: 1.5rem; margin-bottom: 0.5rem;">A Subheading for the Document</h2>
        <p>Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa, scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue. Ut in risus volutpat libero pharetra tempor.</p>
        <ul style="list-style-type: disc; margin-left: 2rem; margin-top: 1rem;">
            <li>This is the first list item.</li>
            <li>Another point to be made.</li>
            <li>A final concluding bullet point.</li>
        </ul>
    `;
};


interface SelectionInfo {
    text: string;
    top: number;
    left: number;
}

interface InteractiveTaggerProps {
    file: File;
    componentsToTag: DocumentComponent[];
    onComplete: (taggedContent: UserTaggedContent) => void;
    onCancel: () => void;
    title: string;
    instructions: string;
    actionButtonText: string;
    initialTaggedContent?: UserTaggedContent;
}

const InteractiveTagger: React.FC<InteractiveTaggerProps> = ({ file, componentsToTag, onComplete, onCancel, title, instructions, actionButtonText, initialTaggedContent }) => {
    const [docHtml, setDocHtml] = useState('');
    const [selection, setSelection] = useState<SelectionInfo | null>(null);
    const [taggedContent, setTaggedContent] = useState<UserTaggedContent>(initialTaggedContent || new Map());
    const docViewerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setDocHtml(generateMockHtml(file.name));
    }, [file]);

    const handleMouseUp = () => {
        const sel = window.getSelection();
        if (sel && sel.toString().trim().length > 0 && docViewerRef.current?.contains(sel.anchorNode)) {
            const range = sel.getRangeAt(0);
            const rect = range.getBoundingClientRect();
            const viewerRect = docViewerRef.current.getBoundingClientRect();
            setSelection({
                text: sel.toString(),
                top: rect.top - viewerRect.top + docViewerRef.current.scrollTop,
                left: rect.left - viewerRect.left,
            });
        } else {
            setSelection(null);
        }
    };

    const handleTagSelection = (component: DocumentComponent) => {
        if (!selection) return;
        setTaggedContent(prev => new Map(prev).set(component.id, selection.text));
        setSelection(null);
        window.getSelection()?.removeAllRanges();
    };
    
    const handleUntag = (componentId: string) => {
        setTaggedContent(prev => {
            const newMap = new Map(prev);
            newMap.delete(componentId);
            return newMap;
        });
    };

    return (
        <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">{title}</h2>
            <p className="text-slate-600 mb-4">{instructions}</p>

            <div className="flex flex-col md:flex-row gap-6">
                {/* Left Side: Document Viewer */}
                <div className="flex-grow md:w-2/3 relative">
                     <div 
                        ref={docViewerRef}
                        onMouseUp={handleMouseUp}
                        className="h-96 w-full bg-white border border-slate-300 rounded-md p-6 overflow-y-auto prose"
                        dangerouslySetInnerHTML={{ __html: docHtml }}
                    />
                    {selection && (
                        <div 
                            className="absolute bg-white rounded-md shadow-lg border border-slate-200 p-1 z-10"
                            style={{ top: selection.top - 45, left: selection.left }}
                        >
                            <div className="flex gap-1">
                                {componentsToTag.map(c => (
                                    <button 
                                        key={c.id}
                                        onClick={() => handleTagSelection(c)}
                                        className="px-2 py-1 text-xs font-semibold rounded-sm bg-blue-100 text-blue-800 hover:bg-blue-600 hover:text-white"
                                        title={`Tag as ${c.name}`}
                                    >
                                        {c.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
                {/* Right Side: Components List */}
                <div className="md:w-1/3">
                    <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                        <TagIcon className="h-5 w-5 text-slate-500" />
                        Tagged Components
                    </h3>
                    <div className="space-y-2">
                        {componentsToTag.map(component => {
                            const content = taggedContent.get(component.id);
                            return (
                                <div key={component.id} className="p-3 bg-white rounded-md border border-slate-200">
                                    <p className="text-sm font-bold text-slate-800">{component.name}</p>
                                    {content ? (
                                        <div className="flex justify-between items-start mt-1">
                                            <p className="text-sm text-slate-600 italic truncate pr-2">"{content}"</p>
                                            <button 
                                                onClick={() => handleUntag(component.id)}
                                                className="text-red-500 hover:text-red-700 font-bold text-lg leading-none flex-shrink-0">&times;</button>
                                        </div>
                                    ) : (
                                        <p className="text-xs text-slate-400 mt-1">Select text to tag...</p>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>


            <div className="mt-6 flex gap-4">
                <button
                    type="button"
                    onClick={onCancel}
                    className="w-full inline-flex justify-center py-2 px-4 border border-slate-300 shadow-sm text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                    Cancel
                </button>
                 <button
                    type="button"
                    onClick={() => onComplete(taggedContent)}
                    disabled={taggedContent.size === 0 && !initialTaggedContent}
                    className="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-slate-400 disabled:cursor-not-allowed"
                >
                    {actionButtonText}
                </button>
            </div>
        </div>
    );
}

export default InteractiveTagger;
