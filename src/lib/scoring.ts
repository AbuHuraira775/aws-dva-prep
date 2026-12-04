import { DOMAIN_ORDER, PASSING_SCORE } from '@/lib/domains';
import type {
  AttemptAnswer,
  DomainScore,
  ExamAttempt,
  ExamDomain,
  OptionId,
  Question,
} from '@/types/exam';

export function arraysEqualAsSets(a: readonly string[], b: readonly string[]): boolean {
  if (a.length !== b.length) return false;
  const setB = new Set(b);
  return a.every((item) => setB.has(item));
}

export function getCorrectOptionIds(question: Question): OptionId[] {
  return question.options.filter((o) => o.isCorrect).map((o) => o.id);
}

export function isAnswerCorrect(
  question: Question,
  selectedOptionIds: readonly OptionId[],
): boolean {
  if (selectedOptionIds.length === 0) return false;
  return arraysEqualAsSets(selectedOptionIds, getCorrectOptionIds(question));
}

export function calculateScaledScore(correctScored: number, totalScored: number): number {
  if (totalScored <= 0) return 100;
  const ratio = Math.min(1, Math.max(0, correctScored / totalScored));
  return 100 + Math.round(ratio * 900);
}

export function isPassingScore(scaledScore: number, passingScore = PASSING_SCORE): boolean {
  return scaledScore >= passingScore;
}

export function buildDomainScores(
  questions: readonly Question[],
  answers: Readonly<Record<string, AttemptAnswer>>,
  domainOrder: readonly ExamDomain[] = DOMAIN_ORDER,
): DomainScore[] {
  const order =
    domainOrder.length > 0
      ? domainOrder
      : [...new Set(questions.map((q) => q.domain))];

  return order
    .map((domain) => {
      const domainQuestions = questions.filter((q) => q.domain === domain && q.isScored);
      const total = domainQuestions.length;
      const correct = domainQuestions.filter((q) => {
        const answer = answers[q.id];
        if (!answer) return false;
        return isAnswerCorrect(q, answer.selectedOptionIds);
      }).length;
      const percentage = total === 0 ? 0 : Math.round((correct / total) * 100);

      return {
        domain,
        correct,
        total,
        percentage,
        label: percentage >= 70 ? ('Strong' as const) : ('Needs work' as const),
      };
    })
    .filter((score) => score.total > 0);
}

export interface ScoreSummaryInput {
  attemptId: string;
  examId: string;
  startedAt: string;
  submittedAt: string;
  endsAt: string;
  durationMs: number;
  questionOrder: string[];
  questions: Question[];
  answers: Record<string, AttemptAnswer>;
  passingScore?: number;
  domainOrder?: readonly ExamDomain[];
}

export function scoreAttempt(input: ScoreSummaryInput): ExamAttempt {
  const questionMap = new Map(input.questions.map((q) => [q.id, q]));
  let correctScored = 0;
  let totalScored = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  for (const questionId of input.questionOrder) {
    const question = questionMap.get(questionId);
    if (!question) continue;

    const answer = input.answers[questionId];
    const selected = answer?.selectedOptionIds ?? [];
    const answered = selected.length > 0;
    const correct = answered && isAnswerCorrect(question, selected);

    if (!answered) {
      unansweredCount += 1;
    } else if (correct) {
      correctCount += 1;
    } else {
      incorrectCount += 1;
    }

    if (question.isScored) {
      totalScored += 1;
      if (correct) correctScored += 1;
    }
  }

  const scaledScore = calculateScaledScore(correctScored, totalScored);
  const passingScore = input.passingScore ?? PASSING_SCORE;

  return {
    id: input.attemptId,
    examId: input.examId,
    startedAt: input.startedAt,
    submittedAt: input.submittedAt,
    endsAt: input.endsAt,
    durationMs: input.durationMs,
    answers: input.questionOrder.map((questionId) => {
      const existing = input.answers[questionId];
      if (existing) return existing;
      return {
        questionId,
        selectedOptionIds: [],
        flagged: false,
        originalOptionOrder: [],
        shuffledOptionOrder: [],
      };
    }),
    scaledScore,
    passed: isPassingScore(scaledScore, passingScore),
    correctScored,
    totalScored,
    correctCount,
    incorrectCount,
    unansweredCount,
    domainScores: buildDomainScores(input.questions, input.answers, input.domainOrder),
    questionOrder: input.questionOrder,
  };
}

export function countAnswerStates(
  questionOrder: readonly string[],
  answers: Readonly<Record<string, AttemptAnswer>>,
): { answered: number; unanswered: number; flagged: number } {
  let answered = 0;
  let unanswered = 0;
  let flagged = 0;

  for (const questionId of questionOrder) {
    const answer = answers[questionId];
    const selected = answer?.selectedOptionIds ?? [];
    if (selected.length > 0) answered += 1;
    else unanswered += 1;
    if (answer?.flagged) flagged += 1;
  }

  return { answered, unanswered, flagged };
}
