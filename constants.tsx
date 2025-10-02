
import React from 'react';
import type { Template, DocumentComponent } from './types';

const CorporateMemoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 4a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h4a1 1 0 100-2H7z" clipRule="evenodd" />
    </svg>
);

const AcademicReportIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-500" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 16c1.255 0 2.443-.29 3.5-.804V4.804zM14.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 0114.5 16c1.255 0 2.443-.29 3.5-.804v-10A7.968 7.968 0 0014.5 4z" />
    </svg>
);

const CreativeNewsletterIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-purple-500" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 2a6 6 0 00-6 6v3.586l-1.707 1.707A1 1 0 003 15v1a1 1 0 001 1h12a1 1 0 001-1v-1a1 1 0 00-.293-.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
    </svg>
);

export const PREDEFINED_COMPONENTS: DocumentComponent[] = [
    { id: 'title', name: 'Title' },
    { id: 'header', name: 'Header' },
    { id: 'body-text', name: 'Body Text' },
    { id: 'heading-1', name: 'Heading 1' },
    { id: 'heading-2', name: 'Heading 2' },
    { id: 'list', name: 'Bulleted/Numbered List' },
    { id: 'footer', name: 'Footer' },
];


export const INITIAL_TEMPLATES: Template[] = [
    {
        id: 'corporate-memo',
        name: 'Corporate Memo',
        description: 'A clean and professional template for internal company communication. Features a clear header, formal typography, and a structured layout.',
        icon: <CorporateMemoIcon />,
        components: [
            { id: 'header', name: 'Header' },
            { id: 'title', name: 'Title' },
            { id: 'body-text', name: 'Body Text' }
        ]
    },
    {
        id: 'academic-report',
        name: 'Academic Report',
        description: 'A formal template suitable for research papers and academic reports. Includes sections for abstract, citations, and a bibliography.',
        icon: <AcademicReportIcon />,
        components: [
            { id: 'title', name: 'Title' },
            { id: 'heading-1', name: 'Heading 1' },
            { id: 'body-text', name: 'Body Text' },
            { id: 'footer', name: 'Footer' }
        ]
    },
    {
        id: 'creative-newsletter',
        name: 'Creative Newsletter',
        description: 'A visually engaging template for newsletters and marketing materials. Uses modern fonts, multi-column layouts, and space for images.',
        icon: <CreativeNewsletterIcon />,
        components: [
             { id: 'title', name: 'Title' },
             { id: 'heading-2', name: 'Heading 2' },
             { id: 'body-text', name: 'Body Text' },
             { id: 'list', name: 'List' }
        ]
    }
];