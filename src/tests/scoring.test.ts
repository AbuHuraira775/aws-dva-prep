import { describe, expect, it } from 'vitest';
import {
  buildDomainScores,
  calculateScaledScore,
  isAnswerCorrect,
  isPassingScore,
  scoreAttempt,
} from '@/lib/scoring';
import type { AttemptAnswer, Question } from '@/types/exam';

function makeQuestion(overrides: Partial<Question> & Pick<Question, 'id' | 'domain'>): Question {
  return {
    examId: 'exam-1',
    number: 1,
    topicTags: ['lambda'],
    type: 'single',
    requiredSelections: 1,
    stem: 'A developer needs to choose the most cost-effective compute option for a bursty API.',
    options: [
      {
        id: 'A',
        text: 'Lambda',
        isCorrect: true,
        explanation: 'Pay per invoke for bursty traffic.',
      },
      {
        id: 'B',
        text: 'Always-on EC2',
        isCorrect: false,
        explanation: 'Pays even when idle.',
      },
    ],
    overallExplanation: 'Lambda fits bursty workloads.',
    referenceLinks: ['https://docs.aws.amazon.com/lambda/'],
    difficulty: 'easy',
    isScored: true,
    ...overrides,
  };
}

describe('calculateScaledScore', () => {
  it('maps 0% to 100 and 100% to 1000', () => {
    expect(calculateScaledScore(0, 50)).toBe(100);
    expect(calculateScaledScore(50, 50)).toBe(1000);
  });

  it('rounds mid scores', () => {
    expect(calculateScaledScore(36, 50)).toBe(100 + Math.round((36 / 50) * 900));
  });
});

describe('isPassingScore', () => {
  it('passes at 720+', () => {
    expect(isPassingScore(719)).toBe(false);
    expect(isPassingScore(720)).toBe(true);
  });
});

describe('isAnswerCorrect', () => {
  it('checks single answers', () => {
    const q = makeQuestion({ id: 'q1', domain: 'development' });
    expect(isAnswerCorrect(q, ['A'])).toBe(true);
    expect(isAnswerCorrect(q, ['B'])).toBe(false);
    expect(isAnswerCorrect(q, [])).toBe(false);
  });

  it('checks multiple answers as a set', () => {
    const q = makeQuestion({
      id: 'q2',
      domain: 'security',
      type: 'multiple',
      requiredSelections: 2,
      options: [
        { id: 'A', text: 'A', isCorrect: true, explanation: 'yes' },
        { id: 'B', text: 'B', isCorrect: true, explanation: 'yes' },
        { id: 'C', text: 'C', isCorrect: false, explanation: 'no' },
      ],
    });
    expect(isAnswerCorrect(q, ['B', 'A'])).toBe(true);
    expect(isAnswerCorrect(q, ['A', 'C'])).toBe(false);
  });
});

describe('scoreAttempt', () => {
  it('scores only scored questions for scaled score', () => {
    const scored = makeQuestion({ id: 's1', domain: 'development', number: 1, isScored: true });
    const unscored = makeQuestion({
      id: 'u1',
      domain: 'security',
      number: 2,
      isScored: false,
      options: [
        { id: 'A', text: 'A', isCorrect: false, explanation: 'no' },
        { id: 'B', text: 'B', isCorrect: true, explanation: 'yes' },
      ],
    });

    const answers: Record<string, AttemptAnswer> = {
      s1: {
        questionId: 's1',
        selectedOptionIds: ['A'],
        flagged: false,
        originalOptionOrder: ['A', 'B'],
        shuffledOptionOrder: ['B', 'A'],
      },
      u1: {
        questionId: 'u1',
        selectedOptionIds: ['A'],
        flagged: true,
        originalOptionOrder: ['A', 'B'],
        shuffledOptionOrder: ['A', 'B'],
      },
    };

    const attempt = scoreAttempt({
      attemptId: 'att-1',
      examId: 'exam-1',
      startedAt: '2026-01-01T10:00:00.000Z',
      submittedAt: '2026-01-01T11:00:00.000Z',
      endsAt: '2026-01-01T12:10:00.000Z',
      durationMs: 3_600_000,
      questionOrder: ['s1', 'u1'],
      questions: [scored, unscored],
      answers,
    });

    expect(attempt.correctScored).toBe(1);
    expect(attempt.totalScored).toBe(1);
    expect(attempt.scaledScore).toBe(1000);
    expect(attempt.passed).toBe(true);
    expect(attempt.incorrectCount).toBe(1);
    expect(attempt.correctCount).toBe(1);
  });
});

describe('buildDomainScores', () => {
  it('labels domains Strong at 70%+', () => {
    const questions = [
      makeQuestion({ id: 'd1', domain: 'deployment', number: 1 }),
      makeQuestion({ id: 'd2', domain: 'deployment', number: 2 }),
    ];
    const answers: Record<string, AttemptAnswer> = {
      d1: {
        questionId: 'd1',
        selectedOptionIds: ['A'],
        flagged: false,
        originalOptionOrder: ['A', 'B'],
        shuffledOptionOrder: ['A', 'B'],
      },
      d2: {
        questionId: 'd2',
        selectedOptionIds: ['B'],
        flagged: false,
        originalOptionOrder: ['A', 'B'],
        shuffledOptionOrder: ['A', 'B'],
      },
    };

    const scores = buildDomainScores(questions, answers);
    const deployment = scores.find((s) => s.domain === 'deployment');
    expect(deployment?.percentage).toBe(50);
    expect(deployment?.label).toBe('Needs work');
  });
});
