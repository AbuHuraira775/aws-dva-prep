import { beforeEach, describe, expect, it } from 'vitest';
import { useExamStore } from '@/stores/examStore';
import type { Question } from '@/types/exam';

const sampleQuestions: Question[] = [
  {
    id: 'q1',
    examId: 'exam-1',
    number: 1,
    domain: 'development',
    topicTags: ['lambda'],
    type: 'single',
    requiredSelections: 1,
    stem: 'Choose the best serverless compute option for spiky traffic patterns in production.',
    options: [
      { id: 'A', text: 'Lambda', isCorrect: true, explanation: 'correct' },
      { id: 'B', text: 'EC2', isCorrect: false, explanation: 'wrong' },
    ],
    overallExplanation: 'Lambda scales automatically.',
    referenceLinks: ['https://docs.aws.amazon.com/lambda/'],
    difficulty: 'easy',
    isScored: true,
  },
  {
    id: 'q2',
    examId: 'exam-1',
    number: 2,
    domain: 'security',
    topicTags: ['iam'],
    type: 'multiple',
    requiredSelections: 2,
    stem: 'Which combination of steps improves least-privilege access for a Lambda function?',
    options: [
      { id: 'A', text: 'Scoped role', isCorrect: true, explanation: 'correct' },
      { id: 'B', text: 'Admin policy', isCorrect: false, explanation: 'wrong' },
      { id: 'C', text: 'Resource policies', isCorrect: true, explanation: 'correct' },
    ],
    overallExplanation: 'Least privilege.',
    referenceLinks: ['https://docs.aws.amazon.com/IAM/'],
    difficulty: 'medium',
    isScored: true,
  },
];

describe('examStore', () => {
  beforeEach(() => {
    useExamStore.setState({ session: null });
    localStorage.clear();
  });

  it('starts intro and begins a timed exam session', () => {
    useExamStore.getState().startIntro('exam-1');
    expect(useExamStore.getState().session?.examId).toBe('exam-1');
    expect(useExamStore.getState().session?.introStep).toBe(1);

    const attemptId = useExamStore.getState().beginExam(sampleQuestions);
    const session = useExamStore.getState().session;
    expect(attemptId).toBeTruthy();
    expect(session?.status).toBe('in_progress');
    expect(session?.questionOrder).toHaveLength(2);
    expect(session?.endsAt).toBeTruthy();
    expect(session?.answers.q1?.shuffledOptionOrder).toHaveLength(2);
  });

  it('selects answers, flags, and submits', () => {
    useExamStore.getState().startIntro('exam-1');
    useExamStore.getState().beginExam(sampleQuestions);

    useExamStore.getState().selectSingle('q1', 'A');
    useExamStore.getState().toggleMultiple('q2', 'A', 2);
    useExamStore.getState().toggleMultiple('q2', 'C', 2);
    useExamStore.getState().toggleFlag('q2');

    const attempt = useExamStore.getState().submitExam(sampleQuestions);
    expect(attempt?.scaledScore).toBe(1000);
    expect(attempt?.passed).toBe(true);
    expect(useExamStore.getState().session?.status).toBe('submitted');
  });

  it('pauses and resumes without losing remaining time', () => {
    useExamStore.getState().startIntro('exam-1');
    useExamStore.getState().beginExam(sampleQuestions, 10);

    const before = useExamStore.getState().session!;
    const remainingBefore = new Date(before.endsAt).getTime() - Date.now();

    useExamStore.getState().pauseExam();
    const paused = useExamStore.getState().session!;
    expect(paused.status).toBe('paused');
    expect(paused.remainingMsAtPause).toBeGreaterThan(0);
    expect(paused.remainingMsAtPause!).toBeLessThanOrEqual(remainingBefore + 50);

    useExamStore.getState().selectSingle('q1', 'A');
    const pausedAnswer = useExamStore.getState().session?.answers['q1'];
    expect(pausedAnswer?.selectedOptionIds ?? []).toEqual([]);

    useExamStore.getState().resumeExam();
    const resumed = useExamStore.getState().session!;
    expect(resumed.status).toBe('in_progress');
    expect(resumed.remainingMsAtPause).toBeNull();
    const remainingAfter = new Date(resumed.endsAt).getTime() - Date.now();
    expect(Math.abs(remainingAfter - (paused.remainingMsAtPause ?? 0))).toBeLessThan(200);
  });
});
