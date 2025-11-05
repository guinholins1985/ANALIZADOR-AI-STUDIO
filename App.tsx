import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { UrlInputForm } from './components/UrlInputForm';
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { Loader } from './components/Loader';
import { analyzeProjectUrl } from './services/geminiService';
import type { AnalysisResult } from './types';
import { BotIcon } from './components/icons';

const App: React.FC = () => {
  const [url, setUrl] = useState<string>('https://ai.studio/apps/drive/1yjaRSDP7uOQF-iNYZs5j73ve8KfLlV31');
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysis = useCallback(async () => {
    if (!url) {
      setError('Por favor, insira uma URL válida do Google AI Studio.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await analyzeProjectUrl(url);
      setAnalysis(result);
    } catch (e) {
      console.error(e);
      setError('Falha ao analisar o projeto. O modelo de IA pode não conseguir processar a solicitação. Por favor, tente novamente.');
    } finally {
      setIsLoading(false);
    }
  }, [url]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <UrlInputForm
          url={url}
          setUrl={setUrl}
          onAnalyze={handleAnalysis}
          isLoading={isLoading}
        />

        {error && (
          <div className="mt-6 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center">
            <p>{error}</p>
          </div>
        )}

        {isLoading && <Loader />}

        {!isLoading && !analysis && (
            <div className="mt-10 text-center text-gray-500">
                <BotIcon className="w-24 h-24 mx-auto mb-4 opacity-20" />
                <h2 className="text-xl font-semibold">Pronto para Analisar</h2>
                <p>Insira a URL de um projeto do Google AI Studio para iniciar a análise.</p>
            </div>
        )}

        {analysis && (
          <div className="mt-8">
            <AnalysisDisplay analysis={analysis} url={url} />
          </div>
        )}
      </main>
      <footer className="text-center py-4 text-gray-600 text-sm">
        <p>Desenvolvido com Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;