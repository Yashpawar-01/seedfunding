import React, { useState, useEffect } from 'react';

const processingSteps = [
    "Analyzing document components...",
    "Mapping content to template structure...",
    "Applying 'Title' styles...",
    "Formatting 'Body Text'...",
    "Adjusting layout and spacing...",
    "Generating final preview...",
];

const ProcessingView: React.FC = () => {
    const [step, setStep] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setStep((prevStep) => {
                if (prevStep >= processingSteps.length -1) {
                    return prevStep;
                }
                return prevStep + 1;
            });
        }, 500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="w-16 h-16 border-4 border-t-transparent border-blue-500 rounded-full animate-spin"></div>
            <h2 className="text-2xl font-bold text-slate-900 mt-6">Processing Document</h2>
            <p className="text-slate-600 mt-2 transition-opacity duration-300">{processingSteps[step]}</p>
        </div>
    );
};

export default ProcessingView;