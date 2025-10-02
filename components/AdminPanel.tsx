import React, { useState, useCallback } from 'react';
import type { Template } from '../types';
import { UploadIcon } from './icons/UploadIcon';
import { WordIcon } from './icons/WordIcon';
import { TrashIcon } from './icons/TrashIcon';
import { TagIcon } from './icons/TagIcon';
import { PencilIcon } from './icons/PencilIcon';

interface AdminPanelProps {
    templates: Template[];
    onUpload: (file: File) => void;
    onEdit: (templateId: string) => void;
    onDelete: (templateId: string) => void;
}

const AddTemplateForm: React.FC<{ onUpload: (file: File) => void }> = ({ onUpload }) => {
    const [templateFile, setTemplateFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!templateFile) return;
        onUpload(templateFile);
        setTemplateFile(null);
    };

    const handleFileChange = (file: File | null) => {
        if (file) setTemplateFile(file);
    };

    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files?.[0]) handleFileChange(e.dataTransfer.files[0]);
    }, []);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) handleFileChange(e.target.files[0]);
    };

    const dragProps = {
        onDragEnter: (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); setIsDragging(true); },
        onDragLeave: (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); setIsDragging(false); },
        onDragOver: (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); },
        onDrop: handleDrop,
    };

    return (
        <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 mt-12">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Add New Template</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                {!templateFile ? (
                    <div {...dragProps} className={`border-2 border-dashed rounded-lg p-8 transition-colors duration-200 text-center ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300'}`}>
                        <input type="file" id="template-upload" className="hidden" accept=".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={handleFileSelect} />
                        <label htmlFor="template-upload" className="cursor-pointer flex flex-col items-center">
                            <UploadIcon className="h-10 w-10 text-slate-400 mb-3" />
                            <span className="text-blue-600 font-semibold">Click to upload template</span>
                            <span className="text-slate-500 text-sm"> or drag and drop</span>
                        </label>
                    </div>
                ) : (
                    <div className="flex items-center justify-between p-4 bg-white border border-slate-300 rounded-md">
                        <div className="flex items-center gap-3"><WordIcon className="h-6 w-6 text-blue-700 flex-shrink-0" /><span className="font-medium text-slate-800">{templateFile.name}</span></div>
                        <button type="button" onClick={() => setTemplateFile(null)} className="text-sm font-semibold text-red-600 hover:text-red-800">Remove</button>
                    </div>
                )}
                <button type="submit" disabled={!templateFile} className="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-slate-400 disabled:cursor-not-allowed">
                    Next: Define Components
                </button>
            </form>
        </div>
    );
};

const AdminPanel: React.FC<AdminPanelProps> = ({ templates, onUpload, onEdit, onDelete }) => {
    return (
        <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Template Management</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {templates.map(template => {
                    const isCustom = !!template.file; // A more robust check for custom templates
                    return (
                        <div key={template.id} className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between relative group">
                            {isCustom && (
                                <span className="absolute top-3 right-3 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Custom</span>
                            )}
                             <div>
                                <div className="flex items-start gap-4">
                                    <div className="flex-shrink-0">{template.icon}</div>
                                    <div className="flex-grow">
                                        <h4 className="font-bold text-slate-800">{template.name}</h4>
                                        <p className="text-sm text-slate-600 mt-1">{template.description}</p>
                                    </div>
                                </div>
                                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2 text-sm text-slate-500">
                                    <TagIcon className="h-4 w-4" />
                                    <span>{template.components?.length || 0} Components Defined</span>
                                </div>
                            </div>
                             {isCustom && (
                                <div className="absolute bottom-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => onEdit(template.id)} className="text-slate-400 hover:text-blue-600 p-1 rounded-full transition-colors" aria-label={`Edit ${template.name}`}>
                                        <PencilIcon className="h-5 w-5" />
                                    </button>
                                    <button 
                                        onClick={() => {
                                            if (window.confirm(`Are you sure you want to delete the "${template.name}" template?`)) {
                                                onDelete(template.id);
                                            }
                                        }} 
                                        className="text-slate-400 hover:text-red-600 p-1 rounded-full transition-colors" 
                                        aria-label={`Delete ${template.name}`}
                                    >
                                        <TrashIcon className="h-5 w-5" />
                                    </button>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <AddTemplateForm onUpload={onUpload} />
        </div>
    );
};

export default AdminPanel;
