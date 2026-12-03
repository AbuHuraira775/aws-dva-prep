import { cn } from '@/lib/cn';
import { useCountdown } from '@/hooks/useCountdown';

interface ExamTimerProps {
  endsAt: string;
  onExpire: () => void;
}

export function ExamTimer({ endsAt, onExpire }: ExamTimerProps) {
  const { display, urgency } = useCountdown(endsAt, onExpire);

  return (
    <div
      className={cn(
        'rounded-xl border px-3 py-1.5 font-mono text-sm font-semibold tabular-nums',
        urgency === 'normal' && 'border-border bg-surface text-text',
        urgency === 'warning' && 'border-warning/40 bg-warning/10 text-warning',
        urgency === 'critical' && 'border-danger/40 bg-danger/10 text-danger',
        urgency === 'expired' && 'border-danger bg-danger text-white',
      )}
      aria-live="polite"
      aria-label={`Time remaining ${display}`}
    >
      {display}
    </div>
  );
}
