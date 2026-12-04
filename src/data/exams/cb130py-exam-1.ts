import type { ExamDefinition } from '@/types/exam';

import { cb130pyExam1Part1 } from './cb130py-exam-1-part1';
import { cb130pyExam1Part2 } from './cb130py-exam-1-part2';
import { examId } from './cb130py-exam-1-question';

export const cb130pyExam1: ExamDefinition = {
  id: examId,
  series: 'cb130py',
  title: 'CB130py Exam 1',
  code: 'CB130py',
  description:
    'Easy dump-style Capella/Python SDK practice: Capella setup, buckets/scopes/collections, CRUD, SQL++/N1QL, indexes, CAS/locking, and durability.',
  durationMinutes: 60,
  questionCount: 40,
  passingScore: 820,
  difficulty: 'easy',
  unofficial: true,
  questions: [...cb130pyExam1Part1, ...cb130pyExam1Part2],
};
