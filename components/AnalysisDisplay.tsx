import React from 'react';
import type { AnalysisResult } from '../types';
import { ScreenshotPreview } from './ScreenshotPreview';
import { AnalysisSection } from './AnalysisSection';
import { MissingIcon, EnhanceIcon, TestIcon } from './icons';

interface AnalysisDisplayProps {
  analysis: AnalysisResult;
  url: string;
}

export const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ analysis, url }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      <ScreenshotPreview projectName={analysis.projectName} projectSummary={analysis.projectSummary} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnalysisSection 
          title="Funcionalidades Faltantes" 
          items={analysis.missingFeatures}
          icon={<MissingIcon className="w-8 h-8 text-yellow-400" />}
          color="yellow"
        />
        <AnalysisSection 
          title="Sugestões de Melhoria" 
          items={analysis.enhancementSuggestions}
          icon={<EnhanceIcon className="w-8 h-8 text-sky-400" />}
          color="sky"
        />
        <AnalysisSection 
          title="Resultados de Testes Hipotéticos" 
          items={analysis.testResults}
          icon={<TestIcon className="w-8 h-8 text-red-400" />}
          color="red"
        />
      </div>
    </div>
  );
};