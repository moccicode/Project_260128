
export interface AnalysisResult {
  hook: string;
  metaInfo: {
    title: string;
    media: string;
    date: string;
    keywords: string[];
    originalUrl?: string;
  };
  evidenceSnippets: string[];
  factVsInference: {
    fact: string[];
    inference: string[];
    suggestion: string[];
  };
  analysis: {
    category: string;
    keywords: string[];
    coreQuestion: string;
    immersionPoint: string;
  };
  summary: {
    short: string;
    bullets: string[];
    deep: string;
  };
  concepts: {
    title: string;
    description: string;
  }[];
  selectedPlan: {
    title: string;
    concept: string;
    uxFlow: string[];
    interactions: string[];
  };
  resourcePackage: {
    narration: {
      intro: string;
      body: string;
      climax: string;
      ending: string;
    };
    engagementQuestions: {
      question: string;
      options: string[];
      answer: string;
      explanation: string;
    }[];
    imagePrompts: {
      thumbnail: string;
      scene1: string;
      scene2: string;
    };
    shortformTitles: string[];
    youtubeSearchUrl: string;
  };
  htmlCode: string;
  pipelineDesign: string;
  requirementsTable: string;
  implementationReport: string;
  testReportTemplate: string;
  finalReportTemplate: string;
  checklist: string[];
  sources?: { title: string; uri: string }[];
}

export enum AppStep {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  RESULT = 'RESULT'
}

export interface UserInput {
  url: string;
  articleText: string;
  target: string;
  tone: string;
  platform: string;
  constraints: string;
}
