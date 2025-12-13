export interface AnalysisResponse {
  analysis: string;
  suggestedTopics: string[];
  suggestedTitles?: string[];
}

export interface ScriptGenerationRequest {
  originalScript: string;
  analysis: string;
  targetTopic: string;
  category?: string;
  myIdea?: string;
  newTitle?: string;
}

export interface FinalResult {
  analysis: string;
  generatedScript: string;
  topic: string;
  category?: string;
  title?: string;
}

export enum AppStep {
  INPUT = 'INPUT',
  ANALYZING = 'ANALYZING',
  TOPIC_SELECTION = 'TOPIC_SELECTION',
  GENERATING = 'GENERATING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}
