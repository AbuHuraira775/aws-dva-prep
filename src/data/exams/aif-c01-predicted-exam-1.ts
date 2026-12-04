import type { ExamDefinition } from '@/types/exam';

import { aifC01PredictedExam1Part1 } from './aif-c01-predicted-exam-1-part1';
import { aifC01PredictedExam1Part2 } from './aif-c01-predicted-exam-1-part2';
import { aifC01PredictedExam1Part3 } from './aif-c01-predicted-exam-1-part3';

export const aifC01PredictedExam1: ExamDefinition = {
  id: 'aif-c01-predicted-exam-1',
  series: 'aif-c01-predicted',
  title: 'AIF-C01 Predicted Exam 1',
  code: 'AIF-C01',
  description:
    'Unofficial predicted coverage emphasizing newer GenAI, Amazon Bedrock, RAG, Guardrails, and responsible AI scenarios. Not affiliated with AWS.',
  durationMinutes: 90,
  questionCount: 65,
  passingScore: 700,
  difficulty: 'medium',
  unofficial: true,
  questions: [
    ...aifC01PredictedExam1Part1,
    ...aifC01PredictedExam1Part2,
    ...aifC01PredictedExam1Part3,
  ],
};
