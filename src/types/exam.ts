export type ExamSeries =
  | 'dva-c02'
  | 'dva-c03'
  | 'aif-c01'
  | 'aif-c01-predicted'
  | 'cb130py'
  | 'cb130py-predicted';

export type DvaDomain = 'development' | 'security' | 'deployment' | 'troubleshooting';

export type AifDomain =
  | 'ai-ml-fundamentals'
  | 'genai-fundamentals'
  | 'foundation-models'
  | 'responsible-ai'
  | 'ai-security';

export type CouchbaseDomain =
  | 'couchbase-overview'
  | 'capella-setup'
  | 'python-sdk'
  | 'sqlplusplus'
  | 'advanced-access';

export type ExamDomain = DvaDomain | AifDomain | CouchbaseDomain;

export type QuestionType = 'single' | 'multiple';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type OptionId = 'A' | 'B' | 'C' | 'D' | 'E';

export interface QuestionOption {
  id: OptionId;
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface Question {
  id: string;
  examId: string;
  number: number;
  domain: ExamDomain;
  topicTags: string[];
  type: QuestionType;
  requiredSelections: number;
  stem: string;
  options: QuestionOption[];
  overallExplanation: string;
  referenceLinks: string[];
  difficulty: Difficulty;
  isScored: boolean;
}

export interface ExamDefinition {
  id: string;
  series: ExamSeries;
  title: string;
  code: string;
  description: string;
  durationMinutes: number;
  questionCount: number;
  passingScore: number;
  difficulty: Difficulty;
  unofficial?: boolean;
  questions: Question[];
}

export interface DomainScore {
  domain: ExamDomain;
  correct: number;
  total: number;
  percentage: number;
  label: 'Strong' | 'Needs work';
}

export interface AttemptAnswer {
  questionId: string;
  selectedOptionIds: OptionId[];
  flagged: boolean;
  originalOptionOrder: OptionId[];
  shuffledOptionOrder: OptionId[];
}

export interface ExamAttempt {
  id: string;
  examId: string;
  startedAt: string;
  submittedAt: string;
  endsAt: string;
  durationMs: number;
  answers: AttemptAnswer[];
  scaledScore: number;
  passed: boolean;
  correctScored: number;
  totalScored: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  domainScores: DomainScore[];
  questionOrder: string[];
}

export type ExamSessionStatus =
  | 'idle'
  | 'in_progress'
  | 'paused'
  | 'reviewing'
  | 'submitted';

export interface ActiveExamSession {
  attemptId: string;
  examId: string;
  status: ExamSessionStatus;
  startedAt: string;
  endsAt: string;
  /** Frozen remaining time while status is `paused`. */
  remainingMsAtPause?: number | null;
  currentIndex: number;
  questionOrder: string[];
  answers: Record<string, AttemptAnswer>;
  introStep: number;
  checklist: Record<string, boolean>;
  agreementAccepted: boolean;
  tutorialStep: number;
}
