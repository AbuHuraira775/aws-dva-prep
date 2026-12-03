import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { Logo } from '@/components/layout/Logo';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { selectMobileNavOpen, selectTheme, useUiStore } from '@/stores/uiStore';

const navItems = [
  { to: '/exams', label: 'Exams' },
  { to: '/syllabus', label: 'Syllabus' },
  { to: '/study', label: 'Study' },
  { to: '/history', label: 'History' },
] as const;

export function Navbar() {
  const theme = useUiStore(selectTheme);
  const mobileNavOpen = useUiStore(selectMobileNavOpen);
  const toggleTheme = useUiStore((s) => s.toggleTheme);
  const setMobileNavOpen = useUiStore((s) => s.setMobileNavOpen);
  const setSearchOpen = useUiStore((s) => s.setSearchOpen);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-2 text-sm font-medium text-text-muted no-underline transition-colors duration-200 hover:text-text',
                    isActive && 'bg-primary-soft text-primary hover:text-primary',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="hidden items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-sm text-text-muted transition-colors duration-200 hover:border-border-strong hover:text-text sm:inline-flex"
            aria-label="Open search"
          >
            <Search className="h-4 w-4" aria-hidden />
            <span>Search…</span>
            <kbd className="ml-2 rounded border border-border bg-bg px-1.5 py-0.5 font-mono text-[10px] text-text-subtle">
              Ctrl K
            </kbd>
          </button>

          <Button
            variant="ghost"
            className="px-2.5"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          <Button
            variant="primary"
            className="hidden sm:inline-flex"
            onClick={() => navigate('/exams')}
          >
            Start Exam
          </Button>

          <Button
            variant="ghost"
            className="px-2.5 md:hidden"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            aria-expanded={mobileNavOpen}
            aria-controls="mobile-nav"
            aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileNavOpen && (
        <nav
          id="mobile-nav"
          className="border-t border-border bg-bg px-4 py-3 md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileNavOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-2.5 text-sm font-medium text-text-muted no-underline',
                    isActive && 'bg-primary-soft text-primary',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <button
              type="button"
              className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm text-text-muted"
              onClick={() => {
                setMobileNavOpen(false);
                setSearchOpen(true);
              }}
            >
              <Search className="h-4 w-4" />
              Search
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
