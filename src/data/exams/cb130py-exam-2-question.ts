import type { ExamDomain, OptionId, Question } from '@/types/exam';

export const examId = 'cb130py-exam-2';
const ids = ['A', 'B', 'C', 'D', 'E'] as const;
type Choice = [text: string, explanation: string];
type Answers =
  | [correct: [OptionId], choices: [Choice, Choice, Choice, Choice]]
  | [correct: [OptionId, OptionId], choices: [Choice, Choice, Choice, Choice, Choice]];

export function question(
  number: number,
  domain: ExamDomain,
  topicTags: string[],
  stem: string,
  [correct, choices]: Answers,
  overallExplanation: string,
  referenceLinks: string[],
): Question {
  return {
    id: `${examId}-q${String(number).padStart(2, '0')}`,
    examId,
    number,
    domain,
    topicTags,
    stem,
    type: correct.length === 1 ? 'single' : 'multiple',
    requiredSelections: correct.length,
    options: choices.map(([text, explanation], i) => ({
      id: ids[i]!,
      text,
      explanation,
      isCorrect: correct.includes(ids[i]!),
    })),
    overallExplanation,
    referenceLinks,
    difficulty: 'medium',
    isScored: true,
  };
}
