import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    projectName: {
      type: Type.STRING,
      description: 'Um nome criativo e descritivo para o projeto com base em sua URL, ex: "Organizador de Drive com IA".'
    },
    projectSummary: {
      type: Type.STRING,
      description: 'Um resumo conciso da provável funcionalidade e propósito do projeto.'
    },
    missingFeatures: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Uma lista de funcionalidades críticas que parecem estar faltando. Para cada funcionalidade, explique brevemente sua importância (ex: "Autenticação de usuário para proteger dados").'
    },
    enhancementSuggestions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Uma lista de ideias inovadoras e melhorias. Para cada sugestão, forneça uma breve justificativa (ex: "Adicionar um modo escuro para reduzir o cansaço visual").'
    },
    testResults: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Um resumo de uma execução de teste hipotética, destacando possíveis problemas de usabilidade, gargalos de desempenho ou preocupações com a confiabilidade.'
    }
  },
  required: ['projectName', 'projectSummary', 'missingFeatures', 'enhancementSuggestions', 'testResults']
};

export const analyzeProjectUrl = async (url: string): Promise<AnalysisResult> => {
  const model = "gemini-2.5-pro";
  const systemInstruction = `Você é um analista de projetos e especialista em UX de classe mundial do Google AI Studio. Sua tarefa é analisar um projeto conceitual com base em sua URL.
  Você não pode acessar a URL diretamente. Em vez disso, deve inferir o propósito do projeto a partir da estrutura da URL (por exemplo, '/apps/drive/' implica uma integração com o Google Drive) e seu conhecimento geral sobre aplicações de IA.
  Forneça uma análise detalhada, perspicaz e construtiva. Suas sugestões devem ser concretas, acionáveis e explicar o 'porquê' por trás de cada ponto. Seu tom deve ser profissional e prestativo.
  Suponha que o usuário é o desenvolvedor deste projeto e está procurando feedback de um especialista.`;
  
  const prompt = `Por favor, analise o projeto do Google AI Studio na seguinte URL: ${url}. Com base nesta URL, forneça uma análise abrangente cobrindo um resumo do projeto, funcionalidades faltantes, sugestões de melhoria e resultados de testes hipotéticos.`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: analysisSchema,
      temperature: 0.7,
    },
  });

  const rawText = response.text.trim();
  try {
    const parsedJson = JSON.parse(rawText);
    return parsedJson as AnalysisResult;
  } catch (error) {
    console.error("Failed to parse Gemini response:", rawText);
    throw new Error("A IA retornou um formato de resposta inválido.");
  }
};