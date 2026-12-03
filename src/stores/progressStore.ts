import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { nowIso } from '@/lib/time';
import type { ExamDomain } from '@/types/exam';
import type { CustomStudyTask } from '@/types/syllabus';

interface ProgressState {
  studiedServices: string[];
  bookmarkedQuestions: string[];
  customTasks: CustomStudyTask[];
  studyDates: string[];
  markStudied: (slug: string) => void;
  unmarkStudied: (slug: string) => void;
  toggleStudied: (slug: string) => void;
  toggleBookmark: (questionId: string) => void;
  addCustomTask: (title: string, domain?: ExamDomain | 'custom') => void;
  updateCustomTask: (id: string, patch: Partial<Pick<CustomStudyTask, 'title' | 'done'>>) => void;
  deleteCustomTask: (id: string) => void;
  recordStudyActivity: () => void;
  getStreak: () => number;
}

function toDateKey(iso = nowIso()): string {
  return iso.slice(0, 10);
}

function daysBetween(a: string, b: string): number {
  const ms = new Date(b).getTime() - new Date(a).getTime();
  return Math.round(ms / (24 * 60 * 60 * 1000));
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      studiedServices: [],
      bookmarkedQuestions: [],
      customTasks: [],
      studyDates: [],

      markStudied: (slug) => {
        set((state) => ({
          studiedServices: state.studiedServices.includes(slug)
            ? state.studiedServices
            : [...state.studiedServices, slug],
        }));
        get().recordStudyActivity();
      },

      unmarkStudied: (slug) => {
        set((state) => ({
          studiedServices: state.studiedServices.filter((s) => s !== slug),
        }));
      },

      toggleStudied: (slug) => {
        const studied = get().studiedServices.includes(slug);
        if (studied) get().unmarkStudied(slug);
        else get().markStudied(slug);
      },

      toggleBookmark: (questionId) => {
        set((state) => {
          const exists = state.bookmarkedQuestions.includes(questionId);
          return {
            bookmarkedQuestions: exists
              ? state.bookmarkedQuestions.filter((id) => id !== questionId)
              : [...state.bookmarkedQuestions, questionId],
          };
        });
      },

      addCustomTask: (title, domain = 'custom') => {
        const trimmed = title.trim();
        if (!trimmed) return;
        set((state) => ({
          customTasks: [
            {
              id: crypto.randomUUID(),
              title: trimmed,
              domain,
              done: false,
              createdAt: nowIso(),
            },
            ...state.customTasks,
          ],
        }));
        get().recordStudyActivity();
      },

      updateCustomTask: (id, patch) => {
        set((state) => ({
          customTasks: state.customTasks.map((task) =>
            task.id === id ? { ...task, ...patch } : task,
          ),
        }));
        if (patch.done) get().recordStudyActivity();
      },

      deleteCustomTask: (id) => {
        set((state) => ({
          customTasks: state.customTasks.filter((task) => task.id !== id),
        }));
      },

      recordStudyActivity: () => {
        const today = toDateKey();
        set((state) => ({
          studyDates: state.studyDates.includes(today)
            ? state.studyDates
            : [...state.studyDates, today].sort(),
        }));
      },

      getStreak: () => {
        const dates = [...get().studyDates].sort();
        if (dates.length === 0) return 0;

        const today = toDateKey();
        const latest = dates[dates.length - 1];
        if (!latest) return 0;

        const gapFromToday = daysBetween(latest, today);
        if (gapFromToday > 1) return 0;

        let streak = 1;
        for (let i = dates.length - 1; i > 0; i -= 1) {
          const current = dates[i];
          const prev = dates[i - 1];
          if (!current || !prev) break;
          if (daysBetween(prev, current) === 1) streak += 1;
          else break;
        }
        return streak;
      },
    }),
    {
      name: 'dva-prep-progress',
      partialize: (state) => ({
        studiedServices: state.studiedServices,
        bookmarkedQuestions: state.bookmarkedQuestions,
        customTasks: state.customTasks,
        studyDates: state.studyDates,
      }),
    },
  ),
);

export const selectStudiedServices = (s: ProgressState) => s.studiedServices;
export const selectBookmarks = (s: ProgressState) => s.bookmarkedQuestions;
export const selectCustomTasks = (s: ProgressState) => s.customTasks;
