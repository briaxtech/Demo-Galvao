import React from 'react';

interface ControlButtonProps {
  isConnecting: boolean;
  isSessionActive: boolean;
  isListening: boolean;
  onClick: () => void;
}

const MicrophoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m12 7.5v-1.5a6 6 0 00-6-6v-1.5a6 6 0 00-6 6v1.5m6 7.5a6 6 0 003-5.25M6 12a6 6 0 016-6v1.5a6 6 0 01-6 6v-1.5z" />
    </svg>
);

const StopIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 7.5A2.25 2.25 0 017.5 5.25h9a2.25 2.25 0 012.25 2.25v9a2.25 2.25 0 01-2.25 2.25h-9a2.25 2.25 0 01-2.25-2.25v-9z" />
    </svg>
);

const LoadingSpinner = () => (
    <svg className="animate-spin h-8 w-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);


export const ControlButton: React.FC<ControlButtonProps> = ({ isConnecting, isSessionActive, isListening, onClick }) => {
  const baseClasses = "relative rounded-full h-20 w-20 flex items-center justify-center transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-opacity-50";
  const activeClasses = isSessionActive ? "bg-red-600 hover:bg-red-700 text-white focus:ring-red-400" : "bg-yellow-500 hover:bg-yellow-600 text-gray-900 focus:ring-yellow-300";
  const connectingClasses = "bg-gray-600 cursor-not-allowed";
  
  const pulseAnimation = isListening ? "animate-pulse-slow" : "";

  return (
    <button
      onClick={onClick}
      disabled={isConnecting}
      className={`${baseClasses} ${isConnecting ? connectingClasses : activeClasses} ${pulseAnimation}`}
      aria-label={isSessionActive ? "Parar conversa" : "Iniciar conversa"}
    >
      {isConnecting ? <LoadingSpinner /> : (isSessionActive ? <StopIcon /> : <MicrophoneIcon />)}
    </button>
  );
};

// Add pulse animation
const style = document.createElement('style');
style.innerHTML = `
  @keyframes pulse-slow {
    0%, 100% {
      box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7);
    }
    50% {
      box-shadow: 0 0 0 12px rgba(239, 68, 68, 0);
    }
  }
  .animate-pulse-slow {
    animation: pulse-slow 2s infinite;
  }
`;
document.head.appendChild(style);