import type { ExamDefinition } from '@/types/exam';

import { aifC01PredictedExam3Part1 } from './aif-c01-predicted-exam-3-part1';
import { aifC01PredictedExam3Part2 } from './aif-c01-predicted-exam-3-part2';
import { aifC01PredictedExam3Part3 } from './aif-c01-predicted-exam-3-part3';

export const aifC01PredictedExam3: ExamDefinition = {
  id: 'aif-c01-predicted-exam-3',
  series: 'aif-c01-predicted',
  title: 'AIF-C01 Predicted Exam 3',
  code: 'AIF-C01',
  description:
    'Unofficial predicted coverage emphasizing newer GenAI, Amazon Bedrock, RAG, Guardrails, and responsible AI scenarios. Not affiliated with AWS.',
  durationMinutes: 90,
  questionCount: 65,
  passingScore: 700,
  difficulty: 'hard',
  unofficial: true,
  questions: [
    ...aifC01PredictedExam3Part1,
    ...aifC01PredictedExam3Part2,
    ...aifC01PredictedExam3Part3,
  ],
};
