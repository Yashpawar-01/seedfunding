import React, { useState, useEffect } from 'react';
import type { Template, UserTaggedContent } from './types';
import { AppState } from './types';
import { INITIAL_TEMPLATES } from './constants';
import { getTemplateRecommendation } from './services/geminiService';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import TemplateSelector from './components/TemplateSelector';
import AdminPanel from './components/AdminPanel';
import ProcessingView from './components/ProcessingView';
import Preview from './components/Preview';
import UserDocumentTagger from './components/UserDocumentTagger';
import TemplateComponentDefiner from './components/TemplateComponentDefiner';

const App: React.FC = () => {
    const [isAdmin, setIsAdmin] = useState<boolean>(false);
    const [templates, setTemplates] = useState<Template[]>(INITIAL_TEMPLATES);
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [userTaggedContent, setUserTaggedContent] = useState<UserTaggedContent | null>(null);
    const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
    const [recommendedTemplateId, setRecommendedTemplateId] = useState<string | null>(null);
    const [appState, setAppState] = useState<AppState>(AppState.UPLOAD);
    const [isRecommending, setIsRecommending] = useState<boolean>(false);
    const [pendingAdminFile, setPendingAdminFile] = useState<File | null>(null);
    const [templateToEdit, setTemplateToEdit] = useState<Template | null>(null);

    const handleFileChange = async (file: File | null) => {
        setUploadedFile(file);
        if (file) {
            setAppState(AppState.TAGGING_USER_DOC);
        } else {
            resetProcess();
        }
    };
    
    const handleUserComponentsTagged = async (taggedContent: UserTaggedContent) => {
        setUserTaggedContent(taggedContent);
        setAppState(AppState.SELECT_TEMPLATE);
        setIsRecommending(true);
        try {
            const recommendationId = await getTemplateRecommendation(taggedContent, templates);
            setRecommendedTemplateId(recommendationId);
        } catch (error) {
            console.error("Error getting template recommendation:", error);
        } finally {
            setIsRecommending(false);
        }
    };

    const handleTemplateSelect = (template: Template) => {
        setSelectedTemplate(template);
        setAppState(AppState.PROCESSING);
    };

    const handleAdminUpload = (file: File) => {
        setPendingAdminFile(file);
        setTemplateToEdit(null); // Ensure we're in "create" mode
        setAppState(AppState.DEFINING_TEMPLATE_COMPONENTS);
    };

    const handleStartEditTemplate = (templateId: string) => {
        const template = templates.find(t => t.id === templateId);
        if (template && template.file) {
            setTemplateToEdit(template);
            setPendingAdminFile(template.file);
            setAppState(AppState.DEFINING_TEMPLATE_COMPONENTS);
        } else {
            console.error("Could not find template or template file to edit.");
        }
    };

    const handleSaveTemplate = (templateData: Template) => {
        const exists = templates.some(t => t.id === templateData.id);
        if (exists) {
            // Update existing template
            setTemplates(prev => prev.map(t => t.id === templateData.id ? templateData : t));
        } else {
            // Add new template
            setTemplates(prev => [...prev, templateData]);
        }
        cancelAdminDefine();
    };
    
    const handleDeleteTemplate = (templateId: string) => {
        setTemplates(prev => prev.filter(t => t.id !== templateId));
    };

    const cancelAdminDefine = () => {
        setPendingAdminFile(null);
        setTemplateToEdit(null);
        setAppState(AppState.UPLOAD); // Go back to default view
    };

    const resetProcess = () => {
        setUploadedFile(null);
        setSelectedTemplate(null);
        setRecommendedTemplateId(null);
        setAppState(AppState.UPLOAD);
        setPendingAdminFile(null);
        setUserTaggedContent(null);
        setTemplateToEdit(null);
    };

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;
        if (appState === AppState.PROCESSING) {
            timer = setTimeout(() => {
                setAppState(AppState.PREVIEW);
            }, 3000);
        }
        return () => clearTimeout(timer);
    }, [appState]);


    const renderContent = () => {
        switch (appState) {
            case AppState.UPLOAD:
                return <FileUpload onFileChange={handleFileChange} />;
            case AppState.TAGGING_USER_DOC:
                if (!uploadedFile) return null;
                return <UserDocumentTagger file={uploadedFile} onComplete={handleUserComponentsTagged} onCancel={resetProcess} />
            case AppState.SELECT_TEMPLATE:
                return (
                    <TemplateSelector
                        templates={templates}
                        onSelect={handleTemplateSelect}
                        recommendedTemplateId={recommendedTemplateId}
                        isRecommending={isRecommending}
                        fileName={uploadedFile?.name || ''}
                    />
                );
            case AppState.PROCESSING:
                return <ProcessingView />;
            case AppState.PREVIEW:
                if (!selectedTemplate || !uploadedFile || !userTaggedContent) return null;
                return <Preview 
                    template={selectedTemplate} 
                    fileName={uploadedFile.name} 
                    userContent={userTaggedContent}
                    onReset={resetProcess} 
                />;
            default:
                return <FileUpload onFileChange={handleFileChange} />;
        }
    }

    const renderAdminContent = () => {
        if (appState === AppState.DEFINING_TEMPLATE_COMPONENTS && pendingAdminFile) {
            return <TemplateComponentDefiner 
                file={pendingAdminFile} 
                onSave={handleSaveTemplate} 
                onCancel={cancelAdminDefine} 
                templateToEdit={templateToEdit}
            />;
        }
        return <AdminPanel templates={templates} onUpload={handleAdminUpload} onEdit={handleStartEditTemplate} onDelete={handleDeleteTemplate} />;
    }

    return (
        <div className="bg-slate-50 min-h-screen font-sans text-slate-800">
            <Header isAdmin={isAdmin} onAdminToggle={() => setIsAdmin(!isAdmin)} />
            <main className="container mx-auto px-4 py-8">
                <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto border border-slate-200">
                    {isAdmin ? renderAdminContent() : renderContent()}
                </div>
            </main>
        </div>
    );
};

export default App;
