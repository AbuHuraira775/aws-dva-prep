import { cn } from '@/lib/cn';
import { useCountdown } from '@/hooks/useCountdown';
import { formatClock, getTimerUrgency } from '@/lib/time';

interface ExamTimerProps {
  endsAt: string;
  onExpire: () => void;
  paused?: boolean;
  remainingMsWhenPaused?: number | null;
}

export function ExamTimer({
  endsAt,
  onExpire,
  paused = false,
  remainingMsWhenPaused = null,
}: ExamTimerProps) {
  const { display, urgency, remainingMs } = useCountdown(paused ? null : endsAt, onExpire);
  const frozenMs = remainingMsWhenPaused ?? remainingMs;
  const shown = paused ? formatClock(frozenMs) : display;
  const shownUrgency = paused ? getTimerUrgency(frozenMs) : urgency;

  return (
    <div
      className={cn(
        'rounded-xl border px-3 py-1.5 font-mono text-sm font-semibold tabular-nums',
        shownUrgency === 'normal' && 'border-border bg-surface text-text',
        shownUrgency === 'warning' && 'border-warning/40 bg-warning/10 text-warning',
        shownUrgency === 'critical' && 'border-danger/40 bg-danger/10 text-danger',
        shownUrgency === 'expired' && 'border-danger bg-danger text-white',
        paused && 'opacity-80',
      )}
      aria-live="polite"
      aria-label={paused ? `Timer paused at ${shown}` : `Time remaining ${shown}`}
    >
      {paused ? `Paused ${shown}` : shown}
    </div>
  );
}
