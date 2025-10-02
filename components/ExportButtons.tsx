
import React from 'react';
import { PdfIcon } from './icons/PdfIcon';
import { WordIcon } from './icons/WordIcon';

const ExportButtons: React.FC = () => {
    const handleExport = (format: 'PDF' | 'Word') => {
        alert(`Simulating export as ${format}... In a real application, this would trigger a file download.`);
    };

    return (
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md">
            <button
                onClick={() => handleExport('PDF')}
                className="w-full flex items-center justify-center gap-3 px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all transform hover:scale-105"
            >
                <PdfIcon className="h-5 w-5" />
                Export as PDF
            </button>
            <button
                onClick={() => handleExport('Word')}
                className="w-full flex items-center justify-center gap-3 px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform hover:scale-105"
            >
                <WordIcon className="h-5 w-5" />
                Export as Word
            </button>
        </div>
    );
};

export default ExportButtons;
