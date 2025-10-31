
import React from 'react';

interface StatusIndicatorProps {
  isConnecting: boolean;
  isSessionActive: boolean;
  isListening: boolean;
  isSpeaking: boolean;
  error: string | null;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({ isConnecting, isSessionActive, isListening, isSpeaking, error }) => {
  let statusText = 'Pressione o botão para iniciar';
  let colorClass = 'text-gray-400';

  if (error) {
    statusText = error;
    colorClass = 'text-red-400';
  } else if (isConnecting) {
    statusText = 'Conectando...';
    colorClass = 'text-yellow-400';
  } else if (isSessionActive) {
    if (isSpeaking) {
      statusText = 'Falando...';
      colorClass = 'text-green-400';
    } else if (isListening) {
      statusText = 'Ouvindo...';
      colorClass = 'text-blue-400';
    } else {
        statusText = 'Conectado';
        colorClass = 'text-gray-300';
    }
  } else if (!isSessionActive && !isConnecting) {
    statusText = 'Desconectado. Pressione para iniciar.';
    colorClass = 'text-gray-500';
  }

  return (
    <div className="h-6 flex items-center justify-center">
        <p className={`text-sm text-center transition-colors duration-300 ${colorClass}`}>
            {statusText}
        </p>
    </div>
  );
};
