import type { ExamDomain, OptionId, Question } from '@/types/exam';

export const examId = 'dva-c02-exam-1';

const unscored = new Set([4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60]);
const optionIds = ['A', 'B', 'C', 'D', 'E'] as const;
type Choice = [text: string, isCorrect: boolean, explanation: string];
type Format = 'single' | 'chooseTwo' | 'chooseThree';

export function question(
  number: number,
  domain: ExamDomain,
  topicTags: string[],
  format: Format,
  difficulty: 'easy' | 'medium',
  stem: string,
  choices: [Choice, Choice, Choice, Choice] | [Choice, Choice, Choice, Choice, Choice],
  overallExplanation: string,
  ...referencePaths: [string, ...string[]]
): Question {
  const requiredSelections = format === 'single' ? 1 : format === 'chooseTwo' ? 2 : 3;

  return {
    id: `${examId}-q${String(number).padStart(2, '0')}`,
    examId,
    number,
    domain,
    topicTags,
    type: format === 'single' ? 'single' : 'multiple',
    requiredSelections,
    stem,
    options: choices.map(([text, isCorrect, explanation], index) => ({
      id: optionIds[index] as OptionId,
      text,
      isCorrect,
      explanation,
    })),
    overallExplanation,
    referenceLinks: referencePaths.map((path) => `https://docs.aws.amazon.com/${path}`),
    difficulty,
    isScored: !unscored.has(number),
  };
}
