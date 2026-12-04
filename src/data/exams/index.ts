import { parseExam } from '@/data/schemas';
import { aifC01Exam1 } from '@/data/exams/aif-c01-exam-1';
import { aifC01Exam2 } from '@/data/exams/aif-c01-exam-2';
import { aifC01Exam3 } from '@/data/exams/aif-c01-exam-3';
import { aifC01PredictedExam1 } from '@/data/exams/aif-c01-predicted-exam-1';
import { aifC01PredictedExam2 } from '@/data/exams/aif-c01-predicted-exam-2';
import { aifC01PredictedExam3 } from '@/data/exams/aif-c01-predicted-exam-3';
import { cb130pyExam1 } from '@/data/exams/cb130py-exam-1';
import { cb130pyExam2 } from '@/data/exams/cb130py-exam-2';
import { cb130pyExam3 } from '@/data/exams/cb130py-exam-3';
import { cb130pyPredictedExam1 } from '@/data/exams/cb130py-predicted-exam-1';
import { cb130pyPredictedExam2 } from '@/data/exams/cb130py-predicted-exam-2';
import { cb130pyPredictedExam3 } from '@/data/exams/cb130py-predicted-exam-3';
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
  aifC01Exam1,
  aifC01Exam2,
  aifC01Exam3,
  aifC01PredictedExam1,
  aifC01PredictedExam2,
  aifC01PredictedExam3,
  cb130pyExam1,
  cb130pyExam2,
  cb130pyExam3,
  cb130pyPredictedExam1,
  cb130pyPredictedExam2,
  cb130pyPredictedExam3,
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
