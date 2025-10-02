
import React from 'react';
import { DocumentIcon } from './icons/DocumentIcon';

interface HeaderProps {
    isAdmin: boolean;
    onAdminToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ isAdmin, onAdminToggle }) => {
    return (
        <header className="bg-white shadow-md">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                    <DocumentIcon className="h-8 w-8 text-blue-600" />
                    <h1 className="text-2xl font-bold text-slate-800">AI Document Styler</h1>
                </div>
                <div className="flex items-center space-x-3">
                    <span className="text-sm font-medium text-slate-600">Admin Mode</span>
                    <button
                        onClick={onAdminToggle}
                        className={`relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${isAdmin ? 'bg-blue-600' : 'bg-gray-200'}`}
                    >
                        <span
                            aria-hidden="true"
                            className={`inline-block h-5 w-5 rounded-full bg-white shadow-lg transform ring-0 transition ease-in-out duration-200 ${isAdmin ? 'translate-x-5' : 'translate-x-0'}`}
                        />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
