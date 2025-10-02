import React from 'react';
import type { Template, UserTaggedContent } from '../types';
import ExportButtons from './ExportButtons';

interface PreviewProps {
    template: Template;
    fileName: string;
    userContent: UserTaggedContent;
    onReset: () => void;
}

const Preview: React.FC<PreviewProps> = ({ template, fileName, userContent, onReset }) => {
    const getTemplateStyles = () => {
        switch (template.id) {
            case 'corporate-memo':
                return {
                    bg: 'bg-white',
                    header: 'font-serif text-3xl font-bold border-b-2 border-black pb-2 mb-6',
                    body: 'font-serif text-base leading-relaxed',
                    accent: 'text-black'
                };
            case 'academic-report':
                return {
                    bg: 'bg-gray-50',
                    header: 'font-sans text-2xl font-semibold mb-4 text-center',
                    body: 'font-times text-justify text-sm leading-loose',
                    accent: 'text-gray-700'
                };
            case 'creative-newsletter':
                 return {
                    bg: 'bg-purple-50',
                    header: 'font-sans text-4xl font-extrabold text-purple-700 mb-4 tracking-tight',
                    body: 'font-sans text-md leading-7',
                    accent: 'text-purple-600'
                };
            default:
                return {
                    bg: 'bg-white',
                    header: 'font-sans text-2xl font-bold mb-4',
                    body: 'font-sans text-base',
                    accent: 'text-gray-800'
                };
        }
    };

    const styles = getTemplateStyles();
    const title = userContent.get('title') || 'Document Title Here';
    const bodyText = userContent.get('body-text') || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor.';
    const heading1 = userContent.get('heading-1');

    return (
        <div className="flex flex-col items-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Your Document is Ready!</h2>
            <p className="text-slate-600 mb-6">Preview of <span className="font-semibold">{fileName}</span> styled with the "{template.name}" template.</p>
            
            <div className={`w-full max-w-2xl h-96 p-8 overflow-hidden rounded-lg shadow-inner border border-slate-200 ${styles.bg}`}>
                <div className="h-full overflow-y-auto">
                    <h3 className={styles.header}>{title}</h3>
                    {heading1 && <h4 className={`text-xl font-bold mt-4 mb-2 ${styles.accent}`}>{heading1}</h4>}
                    <p className={`${styles.body} ${styles.accent}`}>
                        {bodyText}
                    </p>
                </div>
            </div>

            <ExportButtons />
            
            <button
                onClick={onReset}
                className="mt-6 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
                Start with a new document
            </button>
        </div>
    );
};

export default Preview;