import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getExamById } from '@/data/exams';
import {
  EXAM_DURATION_MINUTES,
  getDefaultPassingScore,
  getDomainOrderForSeries,
} from '@/lib/domains';
import { shuffleOptionOrder, shuffleQuestionIds } from '@/lib/shuffle';
import { scoreAttempt } from '@/lib/scoring';
import { addMinutes, addMs, elapsedMs, msUntil, nowIso } from '@/lib/time';
import type {
  ActiveExamSession,
  AttemptAnswer,
  ExamAttempt,
  OptionId,
  Question,
} from '@/types/exam';

const DEFAULT_CHECKLIST = {
  quiet: false,
  noNotes: false,
  internet: false,
  timer: false,
} as const;

interface ExamStoreState {
  session: ActiveExamSession | null;
  startIntro: (examId: string) => void;
  setIntroStep: (step: number) => void;
  toggleChecklist: (key: keyof typeof DEFAULT_CHECKLIST) => void;
  setAgreementAccepted: (accepted: boolean) => void;
  setTutorialStep: (step: number) => void;
  beginExam: (questions: Question[], durationMinutes?: number) => string;
  selectSingle: (questionId: string, optionId: OptionId) => void;
  toggleMultiple: (questionId: string, optionId: OptionId, limit: number) => void;
  toggleFlag: (questionId: string) => void;
  setCurrentIndex: (index: number) => void;
  goNext: () => void;
  goPrev: () => void;
  enterReview: () => void;
  resumeTaking: () => void;
  pauseExam: () => void;
  resumeExam: () => void;
  submitExam: (questions: Question[]) => ExamAttempt | null;
  clearSession: () => void;
  getRemainingEndsAt: () => string | null;
}

function createEmptyAnswer(
  questionId: string,
  optionIds: OptionId[],
  attemptId: string,
): AttemptAnswer {
  const shuffled = shuffleOptionOrder(optionIds, `${attemptId}:${questionId}`);
  return {
    questionId,
    selectedOptionIds: [],
    flagged: false,
    originalOptionOrder: [...optionIds],
    shuffledOptionOrder: shuffled,
  };
}

export const useExamStore = create<ExamStoreState>()(
  persist(
    (set, get) => ({
      session: null,

      startIntro: (examId) => {
        set({
          session: {
            attemptId: crypto.randomUUID(),
            examId,
            status: 'idle',
            startedAt: '',
            endsAt: '',
            remainingMsAtPause: null,
            currentIndex: 0,
            questionOrder: [],
            answers: {},
            introStep: 1,
            checklist: { ...DEFAULT_CHECKLIST },
            agreementAccepted: false,
            tutorialStep: 0,
          },
        });
      },

      setIntroStep: (introStep) => {
        const session = get().session;
        if (!session) return;
        set({ session: { ...session, introStep } });
      },

      toggleChecklist: (key) => {
        const session = get().session;
        if (!session) return;
        set({
          session: {
            ...session,
            checklist: { ...session.checklist, [key]: !session.checklist[key] },
          },
        });
      },

      setAgreementAccepted: (agreementAccepted) => {
        const session = get().session;
        if (!session) return;
        set({ session: { ...session, agreementAccepted } });
      },

      setTutorialStep: (tutorialStep) => {
        const session = get().session;
        if (!session) return;
        set({ session: { ...session, tutorialStep } });
      },

      beginExam: (questions, durationMinutes = EXAM_DURATION_MINUTES) => {
        const session = get().session;
        if (!session) throw new Error('No exam session');

        const attemptId = session.attemptId || crypto.randomUUID();
        const startedAt = nowIso();
        const endsAt = addMinutes(startedAt, durationMinutes);
        const questionOrder = shuffleQuestionIds(
          questions.map((q) => q.id),
          attemptId,
        );

        const answers: Record<string, AttemptAnswer> = {};
        for (const question of questions) {
          answers[question.id] = createEmptyAnswer(
            question.id,
            question.options.map((o) => o.id),
            attemptId,
          );
        }

        set({
          session: {
            ...session,
            attemptId,
            status: 'in_progress',
            startedAt,
            endsAt,
            remainingMsAtPause: null,
            currentIndex: 0,
            questionOrder,
            answers,
            introStep: 5,
          },
        });

        return attemptId;
      },

      selectSingle: (questionId, optionId) => {
        const session = get().session;
        if (!session || session.status !== 'in_progress') return;
        const existing = session.answers[questionId];
        if (!existing) return;

        set({
          session: {
            ...session,
            answers: {
              ...session.answers,
              [questionId]: { ...existing, selectedOptionIds: [optionId] },
            },
          },
        });
      },

      toggleMultiple: (questionId, optionId, limit) => {
        const session = get().session;
        if (!session || session.status !== 'in_progress') return;
        const existing = session.answers[questionId];
        if (!existing) return;

        const selected = new Set(existing.selectedOptionIds);
        if (selected.has(optionId)) {
          selected.delete(optionId);
        } else if (selected.size < limit) {
          selected.add(optionId);
        }

        set({
          session: {
            ...session,
            answers: {
              ...session.answers,
              [questionId]: {
                ...existing,
                selectedOptionIds: [...selected] as OptionId[],
              },
            },
          },
        });
      },

      toggleFlag: (questionId) => {
        const session = get().session;
        if (!session) return;
        const existing = session.answers[questionId];
        if (!existing) return;

        set({
          session: {
            ...session,
            answers: {
              ...session.answers,
              [questionId]: { ...existing, flagged: !existing.flagged },
            },
          },
        });
      },

      setCurrentIndex: (currentIndex) => {
        const session = get().session;
        if (!session) return;
        const max = Math.max(0, session.questionOrder.length - 1);
        set({
          session: {
            ...session,
            currentIndex: Math.min(Math.max(0, currentIndex), max),
          },
        });
      },

      goNext: () => {
        const session = get().session;
        if (!session) return;
        get().setCurrentIndex(session.currentIndex + 1);
      },

      goPrev: () => {
        const session = get().session;
        if (!session) return;
        get().setCurrentIndex(session.currentIndex - 1);
      },

      enterReview: () => {
        const session = get().session;
        if (!session) return;
        set({ session: { ...session, status: 'reviewing' } });
      },

      resumeTaking: () => {
        const session = get().session;
        if (!session) return;
        if (session.status === 'paused') {
          get().resumeExam();
          return;
        }
        set({ session: { ...session, status: 'in_progress', remainingMsAtPause: null } });
      },

      pauseExam: () => {
        const session = get().session;
        if (!session || session.status !== 'in_progress') return;
        set({
          session: {
            ...session,
            status: 'paused',
            remainingMsAtPause: msUntil(session.endsAt),
          },
        });
      },

      resumeExam: () => {
        const session = get().session;
        if (!session || session.status !== 'paused') return;
        const remaining =
          typeof session.remainingMsAtPause === 'number'
            ? Math.max(0, session.remainingMsAtPause)
            : msUntil(session.endsAt);
        const now = nowIso();
        set({
          session: {
            ...session,
            status: 'in_progress',
            endsAt: addMs(now, remaining),
            remainingMsAtPause: null,
          },
        });
      },

      submitExam: (questions) => {
        const session = get().session;
        if (!session) return null;

        const exam = getExamById(session.examId);
        const submittedAt = nowIso();
        const attempt = scoreAttempt({
          attemptId: session.attemptId,
          examId: session.examId,
          startedAt: session.startedAt || submittedAt,
          submittedAt,
          endsAt: session.endsAt,
          durationMs: elapsedMs(session.startedAt || submittedAt, submittedAt),
          questionOrder: session.questionOrder,
          questions,
          answers: session.answers,
          passingScore:
            exam?.passingScore ??
            (exam ? getDefaultPassingScore(exam.series) : undefined),
          domainOrder: exam ? getDomainOrderForSeries(exam.series) : undefined,
        });

        set({
          session: {
            ...session,
            status: 'submitted',
          },
        });

        return attempt;
      },

      clearSession: () => set({ session: null }),

      getRemainingEndsAt: () => get().session?.endsAt ?? null,
    }),
    {
      name: 'dva-prep-exam',
      partialize: (state) => ({ session: state.session }),
    },
  ),
);

export const selectExamSession = (s: ExamStoreState) => s.session;
export const selectExamStatus = (s: ExamStoreState) => s.session?.status ?? 'idle';
export const selectCurrentIndex = (s: ExamStoreState) => s.session?.currentIndex ?? 0;
