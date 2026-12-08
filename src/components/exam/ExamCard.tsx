import { Link } from 'react-router-dom';
import { Clock, HelpCircle, RotateCcw, Play } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { ExamCatalogEntry } from '@/data/exams/catalog';
import { cn } from '@/lib/cn';

export type ExamCardStatus = 'not_started' | 'in_progress' | 'paused' | 'completed';

interface ExamCardProps {
  exam: ExamCatalogEntry;
  bestScore: number | null;
  attempts: number;
  status: ExamCardStatus;
}

const difficultyTone = {
  easy: 'success',
  medium: 'warning',
  hard: 'danger',
} as const;

const difficultyLabel = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
} as const;

export function ExamCard({ exam, bestScore, attempts, status }: ExamCardProps) {
  const cta =
    status === 'in_progress' || status === 'paused'
      ? 'Resume'
      : status === 'completed'
        ? 'Review / Retake'
        : 'Start';

  const href =
    status === 'in_progress' || status === 'paused'
      ? `/exams/${exam.id}/take`
      : `/exams/${exam.id}/intro`;

  return (
    <article className="card card-hover flex h-full flex-col p-5">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge tone={exam.unofficial ? 'aws' : 'primary'}>{exam.code}</Badge>
        <Badge tone={difficultyTone[exam.difficulty]}>{difficultyLabel[exam.difficulty]}</Badge>
        {exam.unofficial && <Badge tone="warning">Unofficial</Badge>}
      </div>

      <h3 className="text-lg font-semibold text-text">{exam.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">{exam.description}</p>

      <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-text-subtle">
        <div className="inline-flex items-center gap-1.5">
          {exam.questionCount} questions
          <HelpCircle className="h-3.5 w-3.5" aria-hidden />
        </div>
        <div className="inline-flex items-center gap-1.5">
          {exam.durationMinutes} min
          <Clock className="h-3.5 w-3.5" aria-hidden />
        </div>
        <div>Best score: {bestScore === null ? '—' : bestScore}</div>
        <div>Attempts: {attempts}</div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
        <span
          className={cn(
            'text-xs font-semibold uppercase tracking-wide',
            status === 'completed' && 'text-success',
            (status === 'in_progress' || status === 'paused') && 'text-warning',
            status === 'not_started' && 'text-text-subtle',
          )}
        >
          {status === 'not_started' && 'Not started'}
          {status === 'in_progress' && 'In progress'}
          {status === 'paused' && 'Paused'}
          {status === 'completed' && 'Completed'}
        </span>

        <Link to={href} className="no-underline">
          <Button
            variant={status === 'in_progress' || status === 'paused' ? 'secondary' : 'primary'}
          >
            {status === 'in_progress' ? (
              <RotateCcw className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4" />
            )}
            {cta}
          </Button>
        </Link>
      </div>
    </article>
  );
}
