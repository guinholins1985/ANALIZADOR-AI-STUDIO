import React from 'react';
import { BotIcon } from './icons';

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center mt-12 py-8">
      <div className="relative">
        <BotIcon className="w-24 h-24 text-cyan-500 animate-pulse" />
        <div className="absolute inset-0 rounded-full border-4 border-cyan-500/20 animate-ping"></div>
      </div>
      <p className="mt-6 text-lg font-semibold text-gray-300">Analisando o Projeto...</p>
      <p className="text-sm text-gray-500">A IA está pensando. Isso pode levar um momento.</p>
    </div>
  );
};