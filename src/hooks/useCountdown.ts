import { useEffect, useState } from 'react';
import { formatClock, getTimerUrgency, msUntil, type TimerUrgency } from '@/lib/time';

export interface CountdownState {
  remainingMs: number;
  display: string;
  urgency: TimerUrgency;
  expired: boolean;
}

export function useCountdown(endsAt: string | null, onExpire?: () => void): CountdownState {
  const [remainingMs, setRemainingMs] = useState(() => (endsAt ? msUntil(endsAt) : 0));
  const [trackedEndsAt, setTrackedEndsAt] = useState(endsAt);

  if (endsAt !== trackedEndsAt) {
    setTrackedEndsAt(endsAt);
    setRemainingMs(endsAt ? msUntil(endsAt) : 0);
  }

  useEffect(() => {
    if (!endsAt) return;

    let expiredFired = false;

    const tick = () => {
      const next = msUntil(endsAt);
      setRemainingMs(next);
      if (next <= 0 && !expiredFired) {
        expiredFired = true;
        onExpire?.();
      }
    };

    tick();
    const id = window.setInterval(tick, 250);
    return () => window.clearInterval(id);
  }, [endsAt, onExpire]);

  const effectiveMs = endsAt ? remainingMs : 0;

  return {
    remainingMs: effectiveMs,
    display: formatClock(effectiveMs),
    urgency: getTimerUrgency(effectiveMs),
    expired: effectiveMs <= 0,
  };
}
