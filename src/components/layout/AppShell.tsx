import { matchPath, Outlet, useLocation } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ThemeSync } from '@/components/layout/ThemeSync';
import { SearchModal } from '@/components/syllabus/SearchModal';

export function AppShell() {
  const { pathname } = useLocation();
  const examFocused = Boolean(
    matchPath({ path: '/exams/:examId/take', end: true }, pathname) ||
      matchPath({ path: '/exams/:examId/review', end: true }, pathname),
  );

  return (
    <div className={examFocused ? 'flex h-screen flex-col overflow-hidden' : 'flex min-h-screen flex-col'}>
      <ThemeSync />
      {!examFocused && <Navbar />}
      <SearchModal />
      <main className={examFocused ? 'min-h-0 flex-1 overflow-hidden' : 'flex-1'}>
        <Outlet />
      </main>
      {!examFocused && <Footer />}
    </div>
  );
}
