
import React from 'react';

export const WordIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a1.875 1.875 0 01-1.875-1.875V5.25A3.75 3.75 0 009 1.5H5.625z" />
        <path d="M14.25 5.25a5.23 5.23 0 00-1.279-3.434 9.768 9.768 0 016.963 6.963A5.23 5.23 0 0014.25 5.25z" />
        <path fillRule="evenodd" d="M9 12.75a.75.75 0 01.75-.75h4.5a.75.75 0 010 1.5h-1.5v3.75a.75.75 0 01-1.5 0V13.5h-1.5a.75.75 0 01-.75-.75z" clipRule="evenodd" />
    </svg>
);
