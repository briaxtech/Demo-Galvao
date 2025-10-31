
import React from 'react';

export const WelcomeScreen: React.FC = () => {
  return (
    <div className="flex-grow flex flex-col items-center justify-center text-center p-4">
      <div className="max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-4">Bem-vindo ao Assistente Virtual</h2>
        <p className="text-lg text-gray-400 mb-6">
          Sou o assistente de IA da Galvão Advogados Associados. Estou aqui para responder às suas perguntas sobre nossos serviços de LPO e soluções jurídicas.
        </p>
        <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
            <h3 className="text-xl font-semibold text-yellow-400 mb-3">Como posso ajudar?</h3>
            <p className="text-gray-300">
                Pressione o botão do microfone abaixo para iniciar nossa conversa. Você pode perguntar sobre nossa experiência, serviços ou como podemos ajudar sua empresa.
            </p>
        </div>
      </div>
    </div>
  );
};
