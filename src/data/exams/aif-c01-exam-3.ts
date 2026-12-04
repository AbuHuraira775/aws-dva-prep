import type { ExamDefinition } from '@/types/exam';
import { aifC01Exam3Part1 } from './aif-c01-exam-3-part1';
import { aifC01Exam3Part2 } from './aif-c01-exam-3-part2';
import { aifC01Exam3Part3 } from './aif-c01-exam-3-part3';

export const aifC01Exam3: ExamDefinition = {
  id: 'aif-c01-exam-3',
  series: 'aif-c01',
  title: 'AIF-C01 Exam 3',
  code: 'AIF-C01',
  description:
    'Original hard-difficulty, dump-style practice using past-pattern scenarios across the five AIF-C01 domains.',
  difficulty: 'hard',
  unofficial: false,
  durationMinutes: 90,
  questionCount: 65,
  passingScore: 700,
  questions: [...aifC01Exam3Part1, ...aifC01Exam3Part2, ...aifC01Exam3Part3],
};
