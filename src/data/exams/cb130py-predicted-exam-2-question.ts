import type { ExamDomain, OptionId, Question } from '@/types/exam';

export const examId = 'cb130py-predicted-exam-2';
const optionIds = ['A', 'B', 'C', 'D', 'E'] as const;
type Choice = [text: string, explanation: string];
type QuestionAnswers =
  | [correct: [OptionId], choices: [Choice, Choice, Choice, Choice]]
  | [correct: [OptionId, OptionId], choices: [Choice, Choice, Choice, Choice, Choice]];

export function question(
  number: number,
  domain: ExamDomain,
  topicTags: string[],
  stem: string,
  [correct, choices]: QuestionAnswers,
  overallExplanation: string,
  referenceLinks: string[],
): Question {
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
    difficulty: 'medium',
    isScored: true,
  };
}
