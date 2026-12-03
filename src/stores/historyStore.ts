import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ExamAttempt } from '@/types/exam';

interface HistoryState {
  attempts: ExamAttempt[];
  addAttempt: (attempt: ExamAttempt) => void;
  getAttempt: (attemptId: string) => ExamAttempt | undefined;
  getAttemptsForExam: (examId: string) => ExamAttempt[];
  getBestScore: (examId: string) => number | null;
  clearHistory: () => void;
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set, get) => ({
      attempts: [],

      addAttempt: (attempt) => {
        set((state) => ({
          attempts: [attempt, ...state.attempts.filter((a) => a.id !== attempt.id)],
        }));
      },

      getAttempt: (attemptId) => get().attempts.find((a) => a.id === attemptId),

      getAttemptsForExam: (examId) => get().attempts.filter((a) => a.examId === examId),

      getBestScore: (examId) => {
        const scores = get()
          .attempts.filter((a) => a.examId === examId)
          .map((a) => a.scaledScore);
        if (scores.length === 0) return null;
        return Math.max(...scores);
      },

      clearHistory: () => set({ attempts: [] }),
    }),
    {
      name: 'dva-prep-history',
      partialize: (state) => ({ attempts: state.attempts }),
    },
  ),
);

export const selectAttempts = (s: HistoryState) => s.attempts;
