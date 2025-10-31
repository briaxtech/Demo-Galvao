import React, { useState, useEffect } from 'react';
import { useLiveConversation } from '../hooks/useLiveConversation';
import { TranscriptionDisplay } from './TranscriptionDisplay';
import { ControlButton } from './ControlButton';
import { StatusIndicator } from './StatusIndicator';
import { WelcomeScreen } from './WelcomeScreen';

// Icons
const AssistantIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m12 7.5v-1.5a6 6 0 00-6-6v-1.5a6 6 0 00-6 6v1.5m6 7.5a6 6 0 003-5.25M6 12a6 6 0 016-6v1.5a6 6 0 01-6 6v-1.5z" />
    </svg>
);

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

export const VoiceAssistant: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const {
        isSessionActive,
        isConnecting,
        isListening,
        isSpeaking,
        error,
        transcriptionHistory,
        interimTranscription,
        startSession,
        stopSession,
    } = useLiveConversation();

    useEffect(() => {
        // If the chat window is closed, ensure the session is stopped to free resources.
        if (!isOpen && isSessionActive) {
            stopSession();
        }
    }, [isOpen, isSessionActive, stopSession]);

    const handleToggleConversation = () => {
        if (isSessionActive) {
            stopSession();
        } else {
            startSession();
        }
    };

    return (
        <>
            {/* Chat Window */}
            <div 
                style={{ maxHeight: 'calc(100vh - 6.5rem)', maxWidth: 'calc(100vw - 2rem)' }} 
                className={`fixed bottom-24 right-4 sm:right-8 w-[400px] bg-gray-800/80 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-2xl flex flex-col transition-all duration-300 ease-in-out origin-bottom-right ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}
            >
                {/* Header */}
                <header className="flex items-center justify-between p-4 border-b border-gray-700 flex-shrink-0">
                    <div>
                        <h2 className="text-lg font-bold text-gray-100">Assistente Jurídico AI</h2>
                        <p className="text-xs text-yellow-400">Desenvolvido com Gemini</p>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="p-1 text-gray-400 rounded-full hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-gray-500" aria-label="Fechar janela de chat">
                        <CloseIcon />
                    </button>
                </header>
                
                {/* Main Content */}
                <main className="flex-grow flex flex-col p-4 overflow-hidden">
                    {transcriptionHistory.length === 0 && !isSessionActive && !isConnecting ? (
                        <WelcomeScreen />
                    ) : (
                        <TranscriptionDisplay
                            history={transcriptionHistory}
                            interimText={interimTranscription.user}
                        />
                    )}
                </main>

                {/* Footer */}
                <footer className="w-full bg-gray-800/50 p-4 flex flex-col items-center justify-center flex-shrink-0 border-t border-gray-700">
                    <div className="flex flex-col items-center space-y-3 w-full max-w-md">
                        <ControlButton
                            isConnecting={isConnecting}
                            isSessionActive={isSessionActive}
                            isListening={isListening}
                            onClick={handleToggleConversation}
                        />
                        <StatusIndicator
                            isConnecting={isConnecting}
                            isSessionActive={isSessionActive}
                            isListening={isListening}
                            isSpeaking={isSpeaking}
                            error={error}
                        />
                    </div>
                </footer>
            </div>

            {/* FAB Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-4 right-4 sm:right-8 h-16 w-16 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-yellow-400 focus:ring-opacity-50"
                aria-label={isOpen ? "Fechar Assistente" : "Abrir Assistente"}
            >
                <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'}`}>
                   <AssistantIcon />
                </div>
                 <div className={`absolute transition-all duration-300 ease-in-out ${isOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'}`}>
                   <CloseIcon />
                </div>
            </button>
        </>
    );
};