import { Link } from 'react-router-dom';
import { ScoreTrendChart } from '@/components/charts/ScoreTrendChart';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { getExamCatalogEntry } from '@/data/exams/catalog';
import { formatDuration } from '@/lib/time';
import { selectAttempts, useHistoryStore } from '@/stores/historyStore';

export function HistoryPage() {
  const attempts = useHistoryStore(selectAttempts);
  const clearHistory = useHistoryStore((s) => s.clearHistory);

  const passRate =
    attempts.length === 0
      ? 0
      : Math.round((attempts.filter((a) => a.passed).length / attempts.length) * 100);
  const average =
    attempts.length === 0
      ? 0
      : Math.round(attempts.reduce((sum, a) => sum + a.scaledScore, 0) / attempts.length);

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="primary" className="mb-3">
            History
          </Badge>
          <h1 className="text-3xl font-bold sm:text-4xl">Attempt history</h1>
          <p className="mt-2 text-text-muted">
            Track scaled scores over time and reopen any score report.
          </p>
        </div>
        {attempts.length > 0 && (
          <Button variant="ghost" onClick={() => clearHistory()}>
            Clear history
          </Button>
        )}
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="card p-4">
          <div className="text-xs uppercase tracking-wide text-text-subtle">Attempts</div>
          <div className="mt-1 font-display text-3xl font-bold text-primary">{attempts.length}</div>
        </div>
        <div className="card p-4">
          <div className="text-xs uppercase tracking-wide text-text-subtle">Average score</div>
          <div className="mt-1 font-display text-3xl font-bold text-text">{average || '—'}</div>
        </div>
        <div className="card p-4">
          <div className="text-xs uppercase tracking-wide text-text-subtle">Pass rate</div>
          <div className="mt-1 font-display text-3xl font-bold text-success">{passRate}%</div>
        </div>
      </div>

      <div className="card mb-8 p-5">
        <h2 className="mb-4 text-lg font-semibold">Score trend</h2>
        <ScoreTrendChart attempts={attempts} />
      </div>

      <div className="card overflow-hidden">
        <div className="border-b border-border px-5 py-4">
          <h2 className="text-lg font-semibold">All attempts</h2>
        </div>
        {attempts.length === 0 ? (
          <div className="px-5 py-12 text-center text-sm text-text-muted">
            No attempts yet.{' '}
            <Link to="/exams" className="font-medium">
              Start an exam
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {attempts.map((attempt) => {
              const exam = getExamCatalogEntry(attempt.examId);
              return (
                <li
                  key={attempt.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
                >
                  <div>
                    <div className="font-semibold text-text">{exam?.title ?? attempt.examId}</div>
                    <div className="mt-1 text-sm text-text-muted">
                      {new Date(attempt.submittedAt).toLocaleString()} ·{' '}
                      {formatDuration(attempt.durationMs)}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge tone={attempt.passed ? 'success' : 'danger'}>
                      {attempt.scaledScore} · {attempt.passed ? 'PASS' : 'FAIL'}
                    </Badge>
                    <Link to={`/results/${attempt.id}`} className="no-underline">
                      <Button variant="secondary" className="px-3 py-1.5">
                        Open report
                      </Button>
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
