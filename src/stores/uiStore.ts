import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SyllabusTrack } from '@/types/syllabus';

export type ThemeMode = 'dark' | 'light';

interface UiState {
  theme: ThemeMode;
  syllabusTrack: SyllabusTrack;
  sidebarOpen: boolean;
  mobileNavOpen: boolean;
  searchOpen: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setSyllabusTrack: (track: SyllabusTrack) => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  setMobileNavOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      syllabusTrack: 'dva',
      sidebarOpen: true,
      mobileNavOpen: false,
      searchOpen: false,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set({ theme: get().theme === 'dark' ? 'light' : 'dark' }),
      setSyllabusTrack: (syllabusTrack) => set({ syllabusTrack }),
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
      toggleSidebar: () => set({ sidebarOpen: !get().sidebarOpen }),
      setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
      setSearchOpen: (searchOpen) => set({ searchOpen }),
    }),
    {
      name: 'dva-prep-ui-v3',
      partialize: (state) => ({
        theme: state.theme,
        sidebarOpen: state.sidebarOpen,
        syllabusTrack: state.syllabusTrack,
      }),
    },
  ),
);

export const selectTheme = (s: UiState) => s.theme;
export const selectSyllabusTrack = (s: UiState) => s.syllabusTrack;
export const selectSidebarOpen = (s: UiState) => s.sidebarOpen;
export const selectMobileNavOpen = (s: UiState) => s.mobileNavOpen;
export const selectSearchOpen = (s: UiState) => s.searchOpen;
