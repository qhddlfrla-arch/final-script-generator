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
  videoLength?: string;
  customLength?: string;
  scriptStyle?: 'dialogue' | 'narration';
}

export interface FinalResult {
  analysis: string;
  generatedScript: string;
  topic: string;
  category?: string;
  title?: string;
  videoLength?: string;
  scriptStyle?: string;
}

export enum AppStep {
  INPUT = 'INPUT',
  ANALYZING = 'ANALYZING',
  TOPIC_SELECTION = 'TOPIC_SELECTION',
  GENERATING = 'GENERATING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}
