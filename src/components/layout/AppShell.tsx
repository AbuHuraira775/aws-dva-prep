import { Outlet } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ThemeSync } from '@/components/layout/ThemeSync';
import { SearchModal } from '@/components/syllabus/SearchModal';

export function AppShell() {
  return (
    <div className="flex min-h-screen flex-col">
      <ThemeSync />
      <Navbar />
      <SearchModal />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
