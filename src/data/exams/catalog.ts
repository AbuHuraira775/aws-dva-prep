import type { Difficulty, ExamSeries } from '@/types/exam';

export interface ExamCatalogEntry {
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
}

export interface CourseGroup {
  id: ExamSeries;
  provider: string;
  title: string;
  description: string;
  tier?: string;
  unofficial?: boolean;
}

export const COURSE_GROUPS: CourseGroup[] = [
  {
    id: 'dva-c02',
    provider: 'AWS',
    title: 'DVA-C02 – Past Exam Pattern Practice',
    description: 'Official-blueprint aligned practice with gradually increasing difficulty.',
    tier: 'Associate',
  },
  {
    id: 'dva-c03',
    provider: 'AWS',
    title: 'DVA-C03 – Predicted Exams (Unofficial)',
    description: 'Unofficial prediction – not affiliated with AWS.',
    tier: 'Associate',
    unofficial: true,
  },
  {
    id: 'aif-c01',
    provider: 'AWS',
    title: 'AIF-C01 – Past Exam Pattern Practice',
    description:
      'Foundational dump-style practice for AWS Certified AI Practitioner across the five exam domains.',
    tier: 'Foundational',
  },
  {
    id: 'aif-c01-predicted',
    provider: 'AWS',
    title: 'AIF-C01 – Predicted Exams (Unofficial)',
    description:
      'Unofficial guess coverage emphasizing Bedrock, RAG, Guardrails, and responsible AI. Not affiliated with AWS.',
    tier: 'Foundational',
    unofficial: true,
  },
  {
    id: 'cb130py',
    provider: 'Couchbase',
    title: 'CB130py – Past Exam Pattern Practice',
    description:
      'Dump-style Capella + Python SDK practice: buckets/scopes/collections, KV CRUD, SQL++, CAS, and durability.',
    tier: 'Associate',
    unofficial: true,
  },
  {
    id: 'cb130py-predicted',
    provider: 'Couchbase',
    title: 'CB130py – Predicted Exams (Unofficial)',
    description:
      'Unofficial guess coverage for Capella/Python SDK edge cases. Not affiliated with Couchbase.',
    tier: 'Associate',
    unofficial: true,
  },
];

export const EXAM_CATALOG: ExamCatalogEntry[] = [
  {
    id: 'dva-c02-exam-1',
    series: 'dva-c02',
    title: 'DVA-C02 Exam 1',
    code: 'DVA-C02',
    description: 'Foundational practice covering core DVA-C02 topics with approachable scenarios.',
    durationMinutes: 130,
    questionCount: 65,
    passingScore: 720,
    difficulty: 'easy',
  },
  {
    id: 'dva-c02-exam-2',
    series: 'dva-c02',
    title: 'DVA-C02 Exam 2',
    code: 'DVA-C02',
    description: 'Intermediate practice with multi-service architectures and trade-off questions.',
    durationMinutes: 130,
    questionCount: 65,
    passingScore: 720,
    difficulty: 'medium',
  },
  {
    id: 'dva-c02-exam-3',
    series: 'dva-c02',
    title: 'DVA-C02 Exam 3',
    code: 'DVA-C02',
    description: 'Advanced DVA-C02 scenarios emphasizing cost, operations, and subtle distractors.',
    durationMinutes: 130,
    questionCount: 65,
    passingScore: 720,
    difficulty: 'hard',
  },
  {
    id: 'dva-c03-exam-1',
    series: 'dva-c03',
    title: 'DVA-C03 Exam 1',
    code: 'DVA-C03',
    description:
      'Unofficial predicted coverage: SnapStart, EventBridge, CDK/SAM, and observability.',
    durationMinutes: 130,
    questionCount: 65,
    passingScore: 720,
    difficulty: 'medium',
    unofficial: true,
  },
  {
    id: 'dva-c03-exam-2',
    series: 'dva-c03',
    title: 'DVA-C03 Exam 2',
    code: 'DVA-C03',
    description:
      'Unofficial predicted exam emphasizing containers, AppConfig, and DynamoDB patterns.',
    durationMinutes: 130,
    questionCount: 65,
    passingScore: 720,
    difficulty: 'medium',
    unofficial: true,
  },
  {
    id: 'dva-c03-exam-3',
    series: 'dva-c03',
    title: 'DVA-C03 Exam 3',
    code: 'DVA-C03',
    description: 'Hardest unofficial prediction set spanning Bedrock basics and modern serverless.',
    durationMinutes: 130,
    questionCount: 65,
    passingScore: 720,
    difficulty: 'hard',
    unofficial: true,
  },
  {
    id: 'aif-c01-exam-1',
    series: 'aif-c01',
    title: 'AIF-C01 Exam 1',
    code: 'AIF-C01',
    description:
      'Easy dump-style practice: AI/ML basics, GenAI, foundation models, responsible AI, and AI governance.',
    durationMinutes: 90,
    questionCount: 65,
    passingScore: 700,
    difficulty: 'easy',
  },
  {
    id: 'aif-c01-exam-2',
    series: 'aif-c01',
    title: 'AIF-C01 Exam 2',
    code: 'AIF-C01',
    description:
      'Medium dump-style practice using past-pattern scenarios across the five AIF-C01 domains.',
    durationMinutes: 90,
    questionCount: 65,
    passingScore: 700,
    difficulty: 'medium',
  },
  {
    id: 'aif-c01-exam-3',
    series: 'aif-c01',
    title: 'AIF-C01 Exam 3',
    code: 'AIF-C01',
    description:
      'Hard dump-style practice using past-pattern scenarios across the five AIF-C01 domains.',
    durationMinutes: 90,
    questionCount: 65,
    passingScore: 700,
    difficulty: 'hard',
  },
  {
    id: 'aif-c01-predicted-exam-1',
    series: 'aif-c01-predicted',
    title: 'AIF-C01 Predicted Exam 1',
    code: 'AIF-C01',
    description:
      'Unofficial guess coverage emphasizing Bedrock, RAG, Guardrails, and responsible AI.',
    durationMinutes: 90,
    questionCount: 65,
    passingScore: 700,
    difficulty: 'medium',
    unofficial: true,
  },
  {
    id: 'aif-c01-predicted-exam-2',
    series: 'aif-c01-predicted',
    title: 'AIF-C01 Predicted Exam 2',
    code: 'AIF-C01',
    description:
      'Unofficial predicted set with deeper prompt, evaluation, and GenAI application scenarios.',
    durationMinutes: 90,
    questionCount: 65,
    passingScore: 700,
    difficulty: 'medium',
    unofficial: true,
  },
  {
    id: 'aif-c01-predicted-exam-3',
    series: 'aif-c01-predicted',
    title: 'AIF-C01 Predicted Exam 3',
    code: 'AIF-C01',
    description:
      'Hardest unofficial AIF prediction set spanning security, governance, and foundation-model design.',
    durationMinutes: 90,
    questionCount: 65,
    passingScore: 700,
    difficulty: 'hard',
    unofficial: true,
  },
  {
    id: 'cb130py-exam-1',
    series: 'cb130py',
    title: 'CB130py Exam 1',
    code: 'CB130py',
    description:
      'Easy dump-style Capella/Python SDK practice aligned to Associate developer topics.',
    durationMinutes: 60,
    questionCount: 40,
    passingScore: 820,
    difficulty: 'easy',
    unofficial: true,
  },
  {
    id: 'cb130py-exam-2',
    series: 'cb130py',
    title: 'CB130py Exam 2',
    code: 'CB130py',
    description:
      'Medium dump-style practice covering modeling, Capella setup, SQL++, and atomic updates.',
    durationMinutes: 60,
    questionCount: 40,
    passingScore: 820,
    difficulty: 'medium',
    unofficial: true,
  },
  {
    id: 'cb130py-exam-3',
    series: 'cb130py',
    title: 'CB130py Exam 3',
    code: 'CB130py',
    description:
      'Hard dump-style practice emphasizing indexing, durability, CAS, and SDK edge cases.',
    durationMinutes: 60,
    questionCount: 40,
    passingScore: 820,
    difficulty: 'hard',
    unofficial: true,
  },
  {
    id: 'cb130py-predicted-exam-1',
    series: 'cb130py-predicted',
    title: 'CB130py Predicted Exam 1',
    code: 'CB130py',
    description:
      'Unofficial guess coverage for Capella/Python SDK transactions-ish patterns and SQL++ joins.',
    durationMinutes: 60,
    questionCount: 40,
    passingScore: 820,
    difficulty: 'medium',
    unofficial: true,
  },
  {
    id: 'cb130py-predicted-exam-2',
    series: 'cb130py-predicted',
    title: 'CB130py Predicted Exam 2',
    code: 'CB130py',
    description:
      'Unofficial predicted set with deeper index, query, and concurrency scenarios.',
    durationMinutes: 60,
    questionCount: 40,
    passingScore: 820,
    difficulty: 'medium',
    unofficial: true,
  },
  {
    id: 'cb130py-predicted-exam-3',
    series: 'cb130py-predicted',
    title: 'CB130py Predicted Exam 3',
    code: 'CB130py',
    description:
      'Hardest unofficial CB130py prediction set spanning durability, sharding, and SDK retries.',
    durationMinutes: 60,
    questionCount: 40,
    passingScore: 820,
    difficulty: 'hard',
    unofficial: true,
  },
];

export function getExamCatalogEntry(examId: string): ExamCatalogEntry | undefined {
  return EXAM_CATALOG.find((exam) => exam.id === examId);
}
