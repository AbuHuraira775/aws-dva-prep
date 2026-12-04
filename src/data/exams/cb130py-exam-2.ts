import type { ExamDefinition } from '@/types/exam';
import { cb130pyExam2Part1 } from './cb130py-exam-2-part1';
import { cb130pyExam2Part2 } from './cb130py-exam-2-part2';
import { examId } from './cb130py-exam-2-question';

export const cb130pyExam2: ExamDefinition = {
  id: examId,
  series: 'cb130py',
  title: 'CB130py Exam 2',
  code: 'CB130py',
  description:
    'Original, unofficial dump-style Capella and Python SDK practice covering document modeling, access setup, SQL++ results, and atomic updates.',
  durationMinutes: 60,
  questionCount: 40,
  passingScore: 820,
  difficulty: 'medium',
  unofficial: true,
  questions: [...cb130pyExam2Part1, ...cb130pyExam2Part2],
};
