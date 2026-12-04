import type { ExamDefinition } from '@/types/exam';

import { aifC01PredictedExam2Part1 } from './aif-c01-predicted-exam-2-part1';
import { aifC01PredictedExam2Part2 } from './aif-c01-predicted-exam-2-part2';
import { aifC01PredictedExam2Part3 } from './aif-c01-predicted-exam-2-part3';

export const aifC01PredictedExam2: ExamDefinition = {
  id: 'aif-c01-predicted-exam-2',
  series: 'aif-c01-predicted',
  title: 'AIF-C01 Predicted Exam 2',
  code: 'AIF-C01',
  description:
    'Unofficial predicted coverage emphasizing newer GenAI, Amazon Bedrock, RAG, Guardrails, and responsible AI scenarios. Not affiliated with AWS.',
  durationMinutes: 90,
  questionCount: 65,
  passingScore: 700,
  difficulty: 'medium',
  unofficial: true,
  questions: [
    ...aifC01PredictedExam2Part1,
    ...aifC01PredictedExam2Part2,
    ...aifC01PredictedExam2Part3,
  ],
};
