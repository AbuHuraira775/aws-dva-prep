export function nowIso(): string {
  return new Date().toISOString();
}

export function addMinutes(iso: string, minutes: number): string {
  const date = new Date(iso);
  date.setMinutes(date.getMinutes() + minutes);
  return date.toISOString();
}

export function addMs(iso: string, ms: number): string {
  return new Date(new Date(iso).getTime() + ms).toISOString();
}

export function msUntil(endsAt: string, now = Date.now()): number {
  return Math.max(0, new Date(endsAt).getTime() - now);
}

export function formatDuration(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatClock(ms: number): string {
  return formatDuration(ms);
}

export function elapsedMs(startedAt: string, endedAt: string): number {
  return Math.max(0, new Date(endedAt).getTime() - new Date(startedAt).getTime());
}

export type TimerUrgency = 'normal' | 'warning' | 'critical' | 'expired';

export function getTimerUrgency(remainingMs: number): TimerUrgency {
  if (remainingMs <= 0) return 'expired';
  if (remainingMs <= 5 * 60 * 1000) return 'critical';
  if (remainingMs <= 15 * 60 * 1000) return 'warning';
  return 'normal';
}
