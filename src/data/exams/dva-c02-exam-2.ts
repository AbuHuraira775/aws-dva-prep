import type { ExamDefinition } from '@/types/exam';
import { dvaC02Exam2Part1 } from './dva-c02-exam-2-part1';
import { dvaC02Exam2Part2 } from './dva-c02-exam-2-part2';
import { dvaC02Exam2Part3 } from './dva-c02-exam-2-part3';

export const dvaC02Exam2: ExamDefinition = {
  id: 'dva-c02-exam-2',
  series: 'dva-c02',
  title: 'DVA-C02 Exam 2',
  code: 'DVA-C02',
  description: 'Intermediate practice with multi-service architectures and trade-off questions.',
  durationMinutes: 130,
  questionCount: 65,
  passingScore: 720,
  difficulty: 'medium',
  questions: [...dvaC02Exam2Part1, ...dvaC02Exam2Part2, ...dvaC02Exam2Part3],
};
