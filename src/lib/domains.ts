import type { ExamDomain } from '@/types/exam';

export const DOMAIN_LABELS: Record<ExamDomain, string> = {
  development: 'Development with AWS Services',
  security: 'Security',
  deployment: 'Deployment',
  troubleshooting: 'Troubleshooting and Optimization',
};

export const DOMAIN_SHORT_LABELS: Record<ExamDomain, string> = {
  development: 'D1 Development',
  security: 'D2 Security',
  deployment: 'D3 Deployment',
  troubleshooting: 'D4 Troubleshooting',
};

/** Official DVA-C02 domain weights */
export const DOMAIN_WEIGHTS: Record<ExamDomain, number> = {
  development: 0.32,
  security: 0.26,
  deployment: 0.24,
  troubleshooting: 0.18,
};

export const DOMAIN_ORDER: ExamDomain[] = [
  'development',
  'security',
  'deployment',
  'troubleshooting',
];

export const PASSING_SCORE = 720;
export const EXAM_DURATION_MINUTES = 130;
export const EXAM_QUESTION_COUNT = 65;
