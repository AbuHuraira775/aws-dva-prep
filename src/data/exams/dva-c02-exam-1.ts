import type { ExamDefinition } from '@/types/exam';

import { exam1Part1 } from './dva-c02-exam-1-part1';
import { exam1Part2 } from './dva-c02-exam-1-part2';
import { exam1Part3 } from './dva-c02-exam-1-part3';

export const dvaC02Exam1: ExamDefinition = {
  id: 'dva-c02-exam-1',
  series: 'dva-c02',
  title: 'DVA-C02 Exam 1',
  code: 'DVA-C02',
  description:
    'An unofficial practice exam with 65 original scenarios covering the four DVA-C02 domains.',
  durationMinutes: 130,
  questionCount: 65,
  passingScore: 720,
  difficulty: 'easy',
  questions: [...exam1Part1, ...exam1Part2, ...exam1Part3],
};
