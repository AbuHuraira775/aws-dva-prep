import { describe, expect, it } from 'vitest';
import { addMinutes, formatDuration, getTimerUrgency, msUntil } from '@/lib/time';

describe('time utilities', () => {
  it('adds minutes to an ISO timestamp', () => {
    expect(addMinutes('2026-01-01T00:00:00.000Z', 130)).toBe('2026-01-01T02:10:00.000Z');
  });

  it('computes remaining ms from endsAt', () => {
    const endsAt = '2026-01-01T01:00:00.000Z';
    const now = Date.parse('2026-01-01T00:30:00.000Z');
    expect(msUntil(endsAt, now)).toBe(30 * 60 * 1000);
    expect(msUntil(endsAt, Date.parse('2026-01-01T02:00:00.000Z'))).toBe(0);
  });

  it('formats durations', () => {
    expect(formatDuration(65_000)).toBe('01:05');
    expect(formatDuration(3_661_000)).toBe('1:01:01');
  });

  it('sets timer urgency thresholds', () => {
    expect(getTimerUrgency(20 * 60 * 1000)).toBe('normal');
    expect(getTimerUrgency(15 * 60 * 1000)).toBe('warning');
    expect(getTimerUrgency(5 * 60 * 1000)).toBe('critical');
    expect(getTimerUrgency(0)).toBe('expired');
  });
});
