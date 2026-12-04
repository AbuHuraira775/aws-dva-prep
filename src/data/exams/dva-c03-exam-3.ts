import type { ExamDefinition } from '@/types/exam';

import { dvaC03Exam3Part1 } from './dva-c03-exam-3-part1';
import { dvaC03Exam3Part2 } from './dva-c03-exam-3-part2';
import { dvaC03Exam3Part3 } from './dva-c03-exam-3-part3';

export const dvaC03Exam3: ExamDefinition = {
  id: 'dva-c03-exam-3',
  series: 'dva-c03',
  title: 'DVA-C03 Exam 3',
  code: 'DVA-C03',
  description:
    'Hardest unofficial prediction of DVA-C03 content: 65 original scenarios emphasizing Amazon Bedrock basics, modern serverless (Lambda SnapStart, Step Functions, EventBridge Pipes), IAM Identity Center, and advanced CDK and SAM. Not an official AWS exam.',
  durationMinutes: 130,
  questionCount: 65,
  passingScore: 720,
  difficulty: 'hard',
  unofficial: true,
  questions: [...dvaC03Exam3Part1, ...dvaC03Exam3Part2, ...dvaC03Exam3Part3],
};
