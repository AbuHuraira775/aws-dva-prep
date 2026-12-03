import { describe, expect, it } from 'vitest';
import { cn } from '@/lib/cn';

describe('project smoke', () => {
  it('merges class names', () => {
    const optional: string | false = false;
    expect(cn('a', optional && 'b', 'c')).toBe('a c');
  });
});
