import type { ExamDefinition } from '@/types/exam';

import { cb130pyPredictedExam1Part1 } from './cb130py-predicted-exam-1-part1';
import { cb130pyPredictedExam1Part2 } from './cb130py-predicted-exam-1-part2';
import { examId } from './cb130py-predicted-exam-1-question';

export const cb130pyPredictedExam1: ExamDefinition = {
  id: examId,
  series: 'cb130py-predicted',
  title: 'CB130py Predicted Exam 1',
  code: 'CB130py',
  description:
    'Unofficial predicted Capella/Python SDK scenarios covering transaction patterns, SQL++ joins and indexes, and durability/CAS edge cases. Not affiliated with Couchbase.',
  durationMinutes: 60,
  questionCount: 40,
  passingScore: 820,
  difficulty: 'medium',
  unofficial: true,
  questions: [...cb130pyPredictedExam1Part1, ...cb130pyPredictedExam1Part2],
};
