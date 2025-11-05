import React from 'react';

interface ScreenshotPreviewProps {
  projectName: string;
  projectSummary: string;
}

export const ScreenshotPreview: React.FC<ScreenshotPreviewProps> = ({ projectName, projectSummary }) => {
  return (
    <div className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-700">
      <div className="p-4 bg-gray-900/50 flex items-center space-x-2 border-b border-gray-700">
        <span className="w-3 h-3 bg-red-500 rounded-full"></span>
        <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
        <span className="w-3 h-3 bg-green-500 rounded-full"></span>
        <div className="flex-grow text-center text-sm text-gray-400">
          AI Studio - Análise de Projeto
        </div>
      </div>
      <div className="p-6 md:p-8">
        <h2 className="text-2xl font-bold text-cyan-400">{projectName}</h2>
        <p className="mt-2 text-gray-300">{projectSummary}</p>
        <div className="mt-6 aspect-video bg-gray-700/50 rounded-lg flex items-center justify-center border border-gray-600 p-4">
          <div className="w-full h-full bg-gray-800/80 rounded flex overflow-hidden ring-1 ring-gray-700">
            <div className="w-1/4 bg-gray-900/40 p-3 space-y-4 border-r border-gray-700">
              <div className="h-6 w-3/4 bg-gray-700 rounded-md animate-pulse"></div>
              <div className="space-y-2">
                <div className="h-4 w-full bg-gray-700/80 rounded animate-pulse delay-75"></div>
                <div className="h-4 w-5/6 bg-gray-700/80 rounded animate-pulse delay-150"></div>
                <div className="h-4 w-full bg-gray-700/80 rounded animate-pulse delay-200"></div>
              </div>
              <div className="h-4 w-1/2 bg-gray-700/80 rounded mt-4 animate-pulse delay-300"></div>
            </div>
            <div className="w-3/4 flex flex-col">
              <div className="h-12 bg-gray-900/40 p-3 flex items-center border-b border-gray-700">
                 <div className="h-5 w-1/3 bg-gray-700 rounded-md animate-pulse"></div>
              </div>
              <div className="p-4 space-y-3 flex-grow">
                <div className="h-8 w-3/4 bg-gray-600/90 rounded-md animate-pulse delay-150"></div>
                <div className="h-4 w-full bg-gray-700/80 rounded animate-pulse delay-200"></div>
                <div className="h-4 w-full bg-gray-700/80 rounded animate-pulse delay-300"></div>
                <div className="h-4 w-5/6 bg-gray-700/80 rounded animate-pulse delay-500"></div>
              </div>
            </div>
          </div>
        </div>
         <p className="mt-4 text-xs text-gray-500 text-center">Visualização conceitual da interface do projeto</p>
      </div>
    </div>
  );
};