import { exam3Part1 } from '@/data/exams/dva-c02-exam-3-part1';
import { exam3Part2 } from '@/data/exams/dva-c02-exam-3-part2';
import { exam3Part3 } from '@/data/exams/dva-c02-exam-3-part3';
import type { ExamDefinition, ExamDomain, OptionId, Question } from '@/types/exam';

type Exam3Option = [text: string, explanation: string];

type Exam3Answers =
  | [answers: [OptionId], options: [Exam3Option, Exam3Option, Exam3Option, Exam3Option]]
  | [
      answers: [OptionId, OptionId],
      options: [Exam3Option, Exam3Option, Exam3Option, Exam3Option, Exam3Option],
    ];

export type Exam3Item = [
  number: number,
  domain: ExamDomain,
  topicTags: string[],
  stem: string,
  ...Exam3Answers,
  overallExplanation: string,
  referenceLinks: string[],
];

const examId = 'dva-c02-exam-3';
const optionIds = ['A', 'B', 'C', 'D', 'E'] as const;
const unscored = new Set([4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60]);

const questions = [...exam3Part1, ...exam3Part2, ...exam3Part3].map<Question>(
  ([number, domain, topicTags, stem, answers, options, overallExplanation, referenceLinks]) => ({
    id: `${examId}-q${String(number).padStart(2, '0')}`,
    examId,
    number,
    domain,
    topicTags,
    stem,
    type: answers.length === 1 ? 'single' : 'multiple',
    requiredSelections: answers.length,
    options: options.map(([text, explanation], index) => {
      const id = optionIds[index]!;
      return { id, text, explanation, isCorrect: answers.includes(id) };
    }),
    overallExplanation,
    referenceLinks,
    difficulty: 'hard',
    isScored: !unscored.has(number),
  }),
);

export const dvaC02Exam3: ExamDefinition = {
  id: examId,
  series: 'dva-c02',
  title: 'DVA-C02 Exam 3',
  code: 'DVA-C02',
  description: 'Advanced DVA-C02 scenarios emphasizing cost, operations, and subtle distractors.',
  durationMinutes: 130,
  questionCount: 65,
  passingScore: 720,
  difficulty: 'hard',
  questions,
};
