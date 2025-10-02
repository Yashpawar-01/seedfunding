import React from 'react';
import type { Template, UserTaggedContent } from '../types';
import { PREDEFINED_COMPONENTS } from '../constants';
import { DocumentIcon } from './icons/DocumentIcon';
import InteractiveTagger from './InteractiveTagger';

interface TemplateComponentDefinerProps {
    file: File;
    onSave: (template: Template) => void;
    onCancel: () => void;
    templateToEdit?: Template | null;
}

const TemplateComponentDefiner: React.FC<TemplateComponentDefinerProps> = ({ file, onSave, onCancel, templateToEdit }) => {
    
    const isEditing = !!templateToEdit;

    const handleTaggingComplete = (taggedContent: UserTaggedContent) => {
        const name = file.name.replace(/\.(docx|doc)$/i, '');
        const definedComponents = PREDEFINED_COMPONENTS.filter(c => taggedContent.has(c.id));
        
        const newTemplate: Template = {
            id: isEditing ? templateToEdit.id : `custom-${name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
            name: isEditing ? templateToEdit.name : name, // Preserve original name on edit
            description: `A custom template with ${definedComponents.length} defined components.`,
            icon: <DocumentIcon className="h-12 w-12 text-gray-500" />,
            file: file,
            components: definedComponents,
            taggedContent: taggedContent,
        };
        onSave(newTemplate);
    };

    return (
        <InteractiveTagger
            file={file}
            componentsToTag={PREDEFINED_COMPONENTS}
            onComplete={handleTaggingComplete}
            onCancel={onCancel}
            title={isEditing ? `Edit Template (${templateToEdit.name})` : "Add New Template (Step 2/2)"}
            instructions="Select text from your document and tag it with the correct component type. Your changes will be saved."
            actionButtonText={isEditing ? "Update Template" : "Save Template"}
            initialTaggedContent={templateToEdit?.taggedContent}
        />
    );
};

export default TemplateComponentDefiner;
