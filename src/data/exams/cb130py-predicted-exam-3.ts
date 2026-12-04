import type { ExamDefinition } from '@/types/exam';

import { cb130pyPredictedExam3Part1 } from './cb130py-predicted-exam-3-part1';
import { cb130pyPredictedExam3Part2 } from './cb130py-predicted-exam-3-part2';
import { examId } from './cb130py-predicted-exam-3-question';

export const cb130pyPredictedExam3: ExamDefinition = {
  id: examId,
  series: 'cb130py-predicted',
  title: 'CB130py Predicted Exam 3',
  code: 'CB130py',
  description:
    'Unofficial predicted Capella/Python SDK scenarios covering transaction patterns, SQL++ joins and indexes, and durability/CAS edge cases. Not affiliated with Couchbase.',
  durationMinutes: 60,
  questionCount: 40,
  passingScore: 820,
  difficulty: 'hard',
  unofficial: true,
  questions: [...cb130pyPredictedExam3Part1, ...cb130pyPredictedExam3Part2],
};
