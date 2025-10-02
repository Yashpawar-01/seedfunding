
import React from 'react';
import type { Template } from '../types';
import { DocumentIcon } from './icons/DocumentIcon';

interface TemplateSelectorProps {
    templates: Template[];
    onSelect: (template: Template) => void;
    recommendedTemplateId: string | null;
    isRecommending: boolean;
    fileName: string;
}

const TemplateSelector: React.FC<TemplateSelectorProps> = ({ templates, onSelect, recommendedTemplateId, isRecommending, fileName }) => {
    return (
        <div>
            <div className="flex items-center gap-3 mb-6 p-4 bg-slate-100 rounded-lg">
                <DocumentIcon className="h-6 w-6 text-slate-500 flex-shrink-0" />
                <p className="text-slate-800 font-medium truncate">
                    <span className="font-normal text-slate-600">File:</span> {fileName}
                </p>
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Select a Template</h2>
            <p className="text-slate-600 mb-8">Choose a template to apply to your document. Our AI has suggested the best fit for you.</p>

            {isRecommending && (
                <div className="flex items-center justify-center space-x-2 bg-blue-50 text-blue-700 p-3 rounded-lg mb-6">
                    <div className="w-5 h-5 border-2 border-t-transparent border-blue-500 rounded-full animate-spin"></div>
                    <span>Analyzing document to suggest a template...</span>
                </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {templates.map((template) => {
                    const isRecommended = template.id === recommendedTemplateId;
                    return (
                        <div
                            key={template.id}
                            onClick={() => onSelect(template)}
                            className={`relative border-2 rounded-lg p-6 cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 ${isRecommended ? 'border-blue-500 bg-blue-50' : 'border-slate-200 bg-white'}`}
                        >
                            {isRecommended && (
                                <div className="absolute -top-3 -right-3 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                                    AI Pick
                                </div>
                            )}
                            <div className="flex flex-col items-center text-center">
                                {template.icon}
                                <h3 className="text-lg font-semibold text-slate-900 mt-4">{template.name}</h3>
                                <p className="text-sm text-slate-600 mt-2">{template.description}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default TemplateSelector;
