import React from 'react';
import { AILogo } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="py-6 border-b border-gray-700/50 bg-gray-900/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 flex items-center justify-center space-x-4">
        <AILogo className="w-12 h-12 text-cyan-400" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Analisador de Projetos AI Studio
          </h1>
          <p className="text-md text-gray-400">
            Obtenha análises instantâneas de UX e funcionalidades para seus projetos.
          </p>
        </div>
      </div>
    </header>
  );
};