import type { ExamDefinition } from '@/types/exam';

import { dvaC03Exam2Part1 } from './dva-c03-exam-2-part1';
import { dvaC03Exam2Part2 } from './dva-c03-exam-2-part2';
import { dvaC03Exam2Part3 } from './dva-c03-exam-2-part3';

export const dvaC03Exam2: ExamDefinition = {
  id: 'dva-c03-exam-2',
  series: 'dva-c03',
  title: 'DVA-C03 Exam 2',
  code: 'DVA-C03',
  description:
    'Unofficial prediction of DVA-C03 content: 65 original scenarios emphasizing containers (ECS, Fargate, ECR, and EKS basics), AWS AppConfig, advanced DynamoDB patterns, EventBridge, and observability with CloudWatch and X-Ray. Not an official AWS exam.',
  durationMinutes: 130,
  questionCount: 65,
  passingScore: 720,
  difficulty: 'medium',
  unofficial: true,
  questions: [...dvaC03Exam2Part1, ...dvaC03Exam2Part2, ...dvaC03Exam2Part3],
};
