import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { getAllQuestions } from '@/data/exams';
import { SYLLABUS_SERVICES } from '@/data/syllabus';
import { SYLLABUS_TRACK_META } from '@/lib/domains';
import { selectSearchOpen, useUiStore } from '@/stores/uiStore';

function scoreMatch(query: string, text: string): number {
  const q = query.toLowerCase().trim();
  const t = text.toLowerCase();
  if (!q) return 0;
  if (t === q) return 100;
  if (t.startsWith(q)) return 80;
  if (t.includes(q)) return 60;
  const parts = q.split(/\s+/).filter(Boolean);
  const hits = parts.filter((p) => t.includes(p)).length;
  return hits === 0 ? 0 : (hits / parts.length) * 40;
}

export function SearchModal() {
  const open = useUiStore(selectSearchOpen);
  const setSearchOpen = useUiStore((s) => s.setSearchOpen);
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const closeSearch = () => {
    setQuery('');
    setSearchOpen(false);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (open) {
          setQuery('');
          setSearchOpen(false);
        } else {
          setSearchOpen(true);
        }
      }
      if (event.key === 'Escape') {
        setQuery('');
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setSearchOpen]);

  const results = useMemo(() => {
    if (!query.trim()) {
      return SYLLABUS_SERVICES.slice(0, 8).map((service) => ({
        type: 'service' as const,
        id: service.slug,
        title: service.name,
        subtitle: service.shortDescription,
        trackLabel: SYLLABUS_TRACK_META[service.track].label,
        href: `/syllabus/${service.slug}`,
        score: 1,
      }));
    }

    const services = SYLLABUS_SERVICES.map((service) => ({
      type: 'service' as const,
      id: service.slug,
      title: service.name,
      subtitle: service.shortDescription,
      trackLabel: SYLLABUS_TRACK_META[service.track].label,
      href: `/syllabus/${service.slug}`,
      score: Math.max(
        scoreMatch(query, service.name),
        scoreMatch(query, service.slug),
        scoreMatch(query, service.shortDescription),
        scoreMatch(query, SYLLABUS_TRACK_META[service.track].label),
      ),
    }));

    const questions = getAllQuestions()
      .map((question) => ({
        type: 'question' as const,
        id: question.id,
        title: `Q${question.number} · ${question.examId}`,
        subtitle: question.stem.slice(0, 120),
        trackLabel: '',
        href: `/exams/${question.examId}/intro`,
        score: Math.max(
          scoreMatch(query, question.stem),
          ...question.topicTags.map((tag) => scoreMatch(query, tag)),
        ),
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);

    return [...services, ...questions]
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center bg-black/60 p-4 pt-[12vh]">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="h-4 w-4 text-text-muted" aria-hidden />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services and questions…"
            className="h-12 w-full bg-transparent text-sm text-text outline-none placeholder:text-text-subtle"
            aria-label="Search query"
          />
          <button
            type="button"
            onClick={closeSearch}
            className="rounded-lg p-1 text-text-muted hover:bg-surface-hover"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <ul className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-text-muted">No matches</li>
          )}
          {results.map((item) => (
            <li key={`${item.type}-${item.id}`}>
              <button
                type="button"
                className="flex w-full flex-col rounded-xl px-3 py-2.5 text-left hover:bg-surface-hover"
                onClick={() => {
                  closeSearch();
                  navigate(item.href);
                }}
              >
                <span className="text-sm font-semibold text-text">{item.title}</span>
                <span className="line-clamp-2 text-xs text-text-muted">
                  {item.type === 'service' ? `${item.trackLabel} · ` : ''}
                  {item.subtitle}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="border-t border-border px-4 py-2 text-xs text-text-subtle">
          Tip: press Esc to close · Ctrl+K to toggle
        </div>
      </div>
    </div>
  );
}
