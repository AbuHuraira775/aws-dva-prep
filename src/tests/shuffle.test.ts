import { describe, expect, it } from 'vitest';
import { shuffleOptionOrder, shuffleQuestionIds } from '@/lib/shuffle';

describe('shuffle', () => {
  it('is deterministic for the same seed', () => {
    const ids = ['A', 'B', 'C', 'D'] as const;
    expect(shuffleOptionOrder(ids, 'attempt-1:q1')).toEqual(
      shuffleOptionOrder(ids, 'attempt-1:q1'),
    );
  });

  it('can produce a different order for a different seed', () => {
    const ids = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8'];
    const a = shuffleQuestionIds(ids, 'seed-a');
    const b = shuffleQuestionIds(ids, 'seed-b');
    expect(a).toHaveLength(ids.length);
    expect([...a].sort()).toEqual([...ids].sort());
    expect(a.join(',')).not.toEqual(b.join(','));
  });
});
