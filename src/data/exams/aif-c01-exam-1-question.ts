import type { ExamDomain, OptionId, Question } from '@/types/exam';

export const examId = 'aif-c01-exam-1';

const optionIds = ['A', 'B', 'C', 'D', 'E'] as const;
const unscored = new Set([4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60]);

type Choice = [text: string, explanation: string];
type QuestionAnswers =
  | [correct: [OptionId], choices: [Choice, Choice, Choice, Choice]]
  | [correct: [OptionId, OptionId], choices: [Choice, Choice, Choice, Choice, Choice]];

export function question(
  number: number,
  domain: ExamDomain,
  topicTags: string[],
  stem: string,
  answers: QuestionAnswers,
  overallExplanation: string,
  referenceLinks: string[],
): Question {
  const [correct, choices] = answers;
  return {
    id: `${examId}-q${String(number).padStart(2, '0')}`,
    examId,
    number,
    domain,
    topicTags,
    type: correct.length === 1 ? 'single' : 'multiple',
    requiredSelections: correct.length,
    stem,
    options: choices.map(([text, explanation], index) => {
      const id = optionIds[index]!;
      return { id, text, isCorrect: correct.includes(id), explanation };
    }),
    overallExplanation,
    referenceLinks,
    difficulty: correct.length === 2 ? 'medium' : 'easy',
    isScored: !unscored.has(number),
  };
}
