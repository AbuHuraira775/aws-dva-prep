import { describe, expect, it } from 'vitest';
import { EXAMS } from '@/data/exams';
import { DOMAIN_ORDER } from '@/lib/domains';

describe('exam content bank', () => {
  it('includes 6 exams with 65 questions each', () => {
    expect(EXAMS).toHaveLength(6);
    for (const exam of EXAMS) {
      expect(exam.questions).toHaveLength(65);
      expect(exam.questionCount).toBe(65);
    }
  });

  it('matches expected domain distribution', () => {
    const expected = {
      development: 21,
      security: 17,
      deployment: 15,
      troubleshooting: 12,
    } as const;

    for (const exam of EXAMS) {
      for (const domain of DOMAIN_ORDER) {
        const count = exam.questions.filter((q) => q.domain === domain).length;
        expect(count).toBe(expected[domain]);
      }
    }
  });

  it('ensures every question has the right number of correct answers', () => {
    for (const exam of EXAMS) {
      for (const question of exam.questions) {
        const correct = question.options.filter((o) => o.isCorrect).length;
        expect(correct).toBe(question.requiredSelections);
        if (question.type === 'single') expect(correct).toBe(1);
        if (question.type === 'multiple') expect(correct).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it('keeps about 15% multiple-response questions', () => {
    for (const exam of EXAMS) {
      const multiple = exam.questions.filter((q) => q.type === 'multiple').length;
      expect(multiple).toBeGreaterThanOrEqual(8);
      expect(multiple).toBeLessThanOrEqual(12);
    }
  });

  it('marks exactly 15 questions as unscored', () => {
    for (const exam of EXAMS) {
      const unscored = exam.questions.filter((q) => !q.isScored).length;
      expect(unscored).toBe(15);
    }
  });
});
