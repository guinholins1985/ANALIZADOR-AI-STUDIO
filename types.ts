
export interface AnalysisResult {
  projectName: string;
  projectSummary: string;
  missingFeatures: string[];
  enhancementSuggestions: string[];
  testResults: string[];
}
