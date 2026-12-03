import { parseExam } from '@/data/schemas';
import { dvaC02Exam1 } from '@/data/exams/dva-c02-exam-1';
import { dvaC02Exam2 } from '@/data/exams/dva-c02-exam-2';
import { dvaC02Exam3 } from '@/data/exams/dva-c02-exam-3';
import { dvaC03Exam1 } from '@/data/exams/dva-c03-exam-1';
import { dvaC03Exam2 } from '@/data/exams/dva-c03-exam-2';
import { dvaC03Exam3 } from '@/data/exams/dva-c03-exam-3';
import type { ExamDefinition, Question } from '@/types/exam';

const RAW_EXAMS = [
  dvaC02Exam1,
  dvaC02Exam2,
  dvaC02Exam3,
  dvaC03Exam1,
  dvaC03Exam2,
  dvaC03Exam3,
] as const;

export const EXAMS: ExamDefinition[] = RAW_EXAMS.map((exam) => parseExam(exam));

export function getExamById(examId: string): ExamDefinition | undefined {
  return EXAMS.find((exam) => exam.id === examId);
}

export function getAllQuestions(): Question[] {
  return EXAMS.flatMap((exam) => exam.questions);
}

export function getQuestionsByService(slug: string): Question[] {
  return getAllQuestions().filter((q) => q.topicTags.includes(slug));
}
