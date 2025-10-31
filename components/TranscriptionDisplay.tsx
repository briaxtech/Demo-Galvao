
import React, { useEffect, useRef } from 'react';
import { TranscriptionEntry } from '../types';

interface TranscriptionDisplayProps {
  history: TranscriptionEntry[];
  interimText: string;
}

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </svg>
);

const ModelIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-1a6 6 0 00-5.197-5.975M15 21H9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
);

export const TranscriptionDisplay: React.FC<TranscriptionDisplayProps> = ({ history, interimText }) => {
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, interimText]);

  return (
    <div className="flex-grow overflow-y-auto space-y-6 pr-2">
      {history.map((entry, index) => (
        <div key={index} className={`flex items-start gap-4 animate-fade-in ${entry.speaker === 'user' ? 'justify-end' : ''}`}>
          {entry.speaker === 'model' && <ModelIcon />}
          <div className={`max-w-xl p-4 rounded-lg ${entry.speaker === 'user' ? 'bg-blue-600/30 text-gray-200 rounded-br-none' : 'bg-gray-800 text-gray-300 rounded-bl-none'}`}>
            <p className="whitespace-pre-wrap">{entry.text}</p>
          </div>
          {entry.speaker === 'user' && <UserIcon />}
        </div>
      ))}
      {interimText && (
        <div className="flex items-start gap-4 justify-end animate-pulse">
            <div className="max-w-xl p-4 rounded-lg bg-blue-600/10 text-gray-400 rounded-br-none italic">
                <p>{interimText}</p>
            </div>
            <UserIcon />
        </div>
      )}
      <div ref={endOfMessagesRef} />
    </div>
  );
};

// Add fade-in animation to Tailwind config if possible, or use a style tag
const style = document.createElement('style');
style.innerHTML = `
  @keyframes fade-in {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in {
    animation: fade-in 0.3s ease-out forwards;
  }
`;
document.head.appendChild(style);
