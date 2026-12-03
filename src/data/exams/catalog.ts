import type { Difficulty, ExamSeries } from '@/types/exam';

export interface ExamCatalogEntry {
  id: string;
  series: ExamSeries;
  title: string;
  code: string;
  description: string;
  durationMinutes: 130;
  questionCount: 65;
  difficulty: Difficulty;
  unofficial?: boolean;
}

export const EXAM_CATALOG: ExamCatalogEntry[] = [
  {
    id: 'dva-c02-exam-1',
    series: 'dva-c02',
    title: 'DVA-C02 Exam 1',
    code: 'DVA-C02',
    description: 'Foundational practice covering core DVA-C02 topics with approachable scenarios.',
    durationMinutes: 130,
    questionCount: 65,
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
    difficulty: 'hard',
    unofficial: true,
  },
];

export function getExamCatalogEntry(examId: string): ExamCatalogEntry | undefined {
  return EXAM_CATALOG.find((exam) => exam.id === examId);
}
