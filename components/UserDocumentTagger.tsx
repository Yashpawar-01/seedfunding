import React from 'react';
import type { UserTaggedContent } from '../types';
import { PREDEFINED_COMPONENTS } from '../constants';
import InteractiveTagger from './InteractiveTagger';

interface UserDocumentTaggerProps {
    file: File;
    onComplete: (taggedContent: UserTaggedContent) => void;
    onCancel: () => void;
}

const UserDocumentTagger: React.FC<UserDocumentTaggerProps> = ({ file, onComplete, onCancel }) => {
    return (
       <InteractiveTagger
            file={file}
            componentsToTag={PREDEFINED_COMPONENTS}
            onComplete={onComplete}
            onCancel={onCancel}
            title="Define Your Document's Structure"
            instructions="To get the best results, select the key parts of your document and tag them."
            actionButtonText="Analyze & Continue"
        />
    );
};

export default UserDocumentTagger;
