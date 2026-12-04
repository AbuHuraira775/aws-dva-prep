import { describe, expect, it } from 'vitest';
import { EXAMS } from '@/data/exams';
import { DVA_DOMAIN_ORDER, getDomainOrderForSeries } from '@/lib/domains';

describe('exam content bank', () => {
  it('includes dumps and predicted exams for all courses', () => {
    expect(EXAMS).toHaveLength(18);
    expect(EXAMS.filter((exam) => exam.series === 'dva-c02' || exam.series === 'dva-c03')).toHaveLength(
      6,
    );
    expect(EXAMS.filter((exam) => exam.series === 'aif-c01')).toHaveLength(3);
    expect(EXAMS.filter((exam) => exam.series === 'aif-c01-predicted')).toHaveLength(3);
    expect(EXAMS.filter((exam) => exam.series === 'cb130py')).toHaveLength(3);
    expect(EXAMS.filter((exam) => exam.series === 'cb130py-predicted')).toHaveLength(3);
  });

  it('matches expected question counts and durations', () => {
    for (const exam of EXAMS) {
      expect(exam.questions).toHaveLength(exam.questionCount);
      if (exam.series === 'cb130py' || exam.series === 'cb130py-predicted') {
        expect(exam.questionCount).toBe(40);
        expect(exam.durationMinutes).toBe(60);
        expect(exam.passingScore).toBe(820);
      } else if (exam.series === 'aif-c01' || exam.series === 'aif-c01-predicted') {
        expect(exam.questionCount).toBe(65);
        expect(exam.durationMinutes).toBe(90);
        expect(exam.passingScore).toBe(700);
      } else {
        expect(exam.questionCount).toBe(65);
        expect(exam.durationMinutes).toBe(130);
        expect(exam.passingScore).toBe(720);
      }
    }
  });

  it('matches expected DVA domain distribution', () => {
    const expected = {
      development: 21,
      security: 17,
      deployment: 15,
      troubleshooting: 12,
    } as const;

    for (const exam of EXAMS.filter((e) => e.series === 'dva-c02' || e.series === 'dva-c03')) {
      for (const domain of DVA_DOMAIN_ORDER) {
        const count = exam.questions.filter((q) => q.domain === domain).length;
        expect(count).toBe(expected[domain as keyof typeof expected]);
      }
    }
  });

  it('keeps course questions inside their domain sets', () => {
    for (const exam of EXAMS) {
      const allowed = new Set(getDomainOrderForSeries(exam.series));
      for (const question of exam.questions) {
        expect(allowed.has(question.domain)).toBe(true);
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

  it('keeps a sensible share of multiple-response questions', () => {
    for (const exam of EXAMS) {
      const multiple = exam.questions.filter((q) => q.type === 'multiple').length;
      if (exam.series === 'cb130py' || exam.series === 'cb130py-predicted') {
        expect(multiple).toBeGreaterThanOrEqual(3);
        expect(multiple).toBeLessThanOrEqual(8);
      } else {
        expect(multiple).toBeGreaterThanOrEqual(8);
        expect(multiple).toBeLessThanOrEqual(12);
      }
    }
  });

  it('marks unscored questions only for AWS-style exams', () => {
    for (const exam of EXAMS) {
      const unscored = exam.questions.filter((q) => !q.isScored).length;
      if (exam.series === 'cb130py' || exam.series === 'cb130py-predicted') {
        expect(unscored).toBe(0);
      } else {
        expect(unscored).toBe(15);
      }
    }
  });
});
