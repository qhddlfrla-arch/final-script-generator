export interface AnalysisResponse {
  analysis: string;
  suggestedTopics: string[];
}

export interface ScriptGenerationRequest {
  originalScript: string;
  analysis: string;
  targetTopic: string;
}

export interface FinalResult {
  analysis: string;
  generatedScript: string;
  topic: string;
}

export enum AppStep {
  INPUT = 'INPUT',
  ANALYZING = 'ANALYZING',
  TOPIC_SELECTION = 'TOPIC_SELECTION',
  GENERATING = 'GENERATING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}
