import type { ExamDefinition } from '@/types/exam';

import { aifC01Exam1Part1 } from './aif-c01-exam-1-part1';
import { aifC01Exam1Part2 } from './aif-c01-exam-1-part2';
import { aifC01Exam1Part3 } from './aif-c01-exam-1-part3';

export const aifC01Exam1: ExamDefinition = {
  id: 'aif-c01-exam-1',
  series: 'aif-c01',
  title: 'AIF-C01 Exam 1',
  code: 'AIF-C01',
  description:
    'Easy dump-style practice covering AI/ML basics, generative AI, foundation models, responsible AI, and AI security/governance.',
  durationMinutes: 90,
  questionCount: 65,
  passingScore: 700,
  difficulty: 'easy',
  questions: [...aifC01Exam1Part1, ...aifC01Exam1Part2, ...aifC01Exam1Part3],
};
