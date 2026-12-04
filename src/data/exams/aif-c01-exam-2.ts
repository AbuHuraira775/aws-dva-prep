import type { ExamDefinition } from '@/types/exam';
import { aifC01Exam2Part1 } from './aif-c01-exam-2-part1';
import { aifC01Exam2Part2 } from './aif-c01-exam-2-part2';
import { aifC01Exam2Part3 } from './aif-c01-exam-2-part3';

export const aifC01Exam2: ExamDefinition = {
  id: 'aif-c01-exam-2',
  series: 'aif-c01',
  title: 'AIF-C01 Exam 2',
  code: 'AIF-C01',
  description:
    'Original medium-difficulty, dump-style practice using past-pattern scenarios across the five AIF-C01 domains.',
  difficulty: 'medium',
  unofficial: false,
  durationMinutes: 90,
  questionCount: 65,
  passingScore: 700,
  questions: [...aifC01Exam2Part1, ...aifC01Exam2Part2, ...aifC01Exam2Part3],
};
