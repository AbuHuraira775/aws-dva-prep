import type { ExamDomain } from '@/types/exam';

export type SyllabusTrack = 'dva' | 'aif' | 'couchbase';

export interface SyllabusSection {
  id: string;
  title: string;
  content: string;
}

export interface SyllabusCodeSnippet {
  language: 'typescript' | 'bash' | 'yaml' | 'json' | 'python';
  label: string;
  code: string;
}

export interface ExamVerdict {
  chooseWhen: string[];
  vsAlternatives: string[];
  remember: string[];
  traps: string[];
  verdict: string;
}

export interface SyllabusService {
  slug: string;
  name: string;
  track: SyllabusTrack;
  domain: ExamDomain;
  shortDescription: string;
  likelyDvaC03?: boolean;
  officialDocsUrl: string;
  sections: {
    whatIsIt: string;
    analogy: string;
    capabilities: string[];
    whenToUse: string[];
    architectureExample: string;
    cannotDo: string[];
    examVerdict: ExamVerdict;
    snippet: SyllabusCodeSnippet;
    relatedServices: string[];
  };
}

export interface CustomStudyTask {
  id: string;
  title: string;
  domain: ExamDomain | 'custom';
  done: boolean;
  createdAt: string;
}
