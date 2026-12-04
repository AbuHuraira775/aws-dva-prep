import type { ExamDefinition } from '@/types/exam';
import { cb130pyExam3Part1 } from './cb130py-exam-3-part1';
import { cb130pyExam3Part2 } from './cb130py-exam-3-part2';
import { examId } from './cb130py-exam-3-question';

export const cb130pyExam3: ExamDefinition = {
  id: examId,
  series: 'cb130py',
  title: 'CB130py Exam 3',
  code: 'CB130py',
  description:
    'Original, unofficial dump-style Capella and Python SDK practice focused on diagnosing access failures, reasoning through SQL++ plans, and handling concurrent writes.',
  durationMinutes: 60,
  questionCount: 40,
  passingScore: 820,
  difficulty: 'hard',
  unofficial: true,
  questions: [...cb130pyExam3Part1, ...cb130pyExam3Part2],
};
