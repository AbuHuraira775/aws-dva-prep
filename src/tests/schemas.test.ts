import { describe, expect, it } from 'vitest';
import { questionSchema } from '@/data/schemas';

describe('questionSchema', () => {
  it('accepts a valid single-answer question', () => {
    const result = questionSchema.safeParse({
      id: 'e1-q1',
      examId: 'e1',
      number: 1,
      domain: 'development',
      topicTags: ['lambda'],
      type: 'single',
      requiredSelections: 1,
      stem: 'A team needs a cost-effective way to run short bursty workloads without managing servers.',
      options: [
        { id: 'A', text: 'Lambda', isCorrect: true, explanation: 'Fits short bursty work.' },
        { id: 'B', text: 'Dedicated hosts', isCorrect: false, explanation: 'Too costly.' },
      ],
      overallExplanation: 'Lambda is pay-per-use.',
      referenceLinks: ['https://docs.aws.amazon.com/lambda/latest/dg/welcome.html'],
      difficulty: 'easy',
      isScored: true,
    });

    expect(result.success).toBe(true);
  });

  it('rejects single questions with multiple correct options', () => {
    const result = questionSchema.safeParse({
      id: 'e1-q2',
      examId: 'e1',
      number: 2,
      domain: 'security',
      topicTags: ['iam'],
      type: 'single',
      requiredSelections: 1,
      stem: 'Which option best enforces least privilege for an application role in production?',
      options: [
        { id: 'A', text: 'Admin', isCorrect: true, explanation: 'no' },
        { id: 'B', text: 'Scoped', isCorrect: true, explanation: 'yes' },
      ],
      overallExplanation: 'Use scoped permissions.',
      referenceLinks: ['https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html'],
      difficulty: 'medium',
      isScored: true,
    });

    expect(result.success).toBe(false);
  });
});
