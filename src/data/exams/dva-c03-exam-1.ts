import type { ExamDefinition } from '@/types/exam';

import { dvaC03Exam1Part1 } from './dva-c03-exam-1-part1';
import { dvaC03Exam1Part2 } from './dva-c03-exam-1-part2';
import { dvaC03Exam1Part3 } from './dva-c03-exam-1-part3';

export const dvaC03Exam1: ExamDefinition = {
  id: 'dva-c03-exam-1',
  series: 'dva-c03',
  title: 'DVA-C03 Exam 1',
  code: 'DVA-C03',
  description:
    'Unofficial prediction of DVA-C03 content: 65 original scenarios emphasizing Lambda SnapStart and Powertools, EventBridge Pipes and Scheduler, Step Functions, CDK and SAM, ECS and ECR, AppConfig, Application Signals and OpenTelemetry, Bedrock, and IAM Identity Center. Not an official AWS exam.',
  durationMinutes: 130,
  questionCount: 65,
  passingScore: 720,
  difficulty: 'medium',
  unofficial: true,
  questions: [...dvaC03Exam1Part1, ...dvaC03Exam1Part2, ...dvaC03Exam1Part3],
};
