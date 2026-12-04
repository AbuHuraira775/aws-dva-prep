import type { ExamDomain, ExamSeries } from '@/types/exam';
import type { SyllabusTrack } from '@/types/syllabus';

export const DOMAIN_LABELS: Record<ExamDomain, string> = {
  development: 'Development with AWS Services',
  security: 'Security',
  deployment: 'Deployment',
  troubleshooting: 'Troubleshooting and Optimization',
  'ai-ml-fundamentals': 'Fundamentals of AI and ML',
  'genai-fundamentals': 'Fundamentals of GenAI',
  'foundation-models': 'Applications of Foundation Models',
  'responsible-ai': 'Guidelines for Responsible AI',
  'ai-security': 'Security, Compliance, and Governance for AI',
  'couchbase-overview': 'Couchbase Overview',
  'capella-setup': 'Getting and Setting Up Capella',
  'python-sdk': 'Python SDK Data Access',
  sqlplusplus: 'SQL++ / N1QL Querying',
  'advanced-access': 'Advanced Access Patterns',
};

export const DOMAIN_SHORT_LABELS: Record<ExamDomain, string> = {
  development: 'D1 Development',
  security: 'D2 Security',
  deployment: 'D3 Deployment',
  troubleshooting: 'D4 Troubleshooting',
  'ai-ml-fundamentals': 'D1 AI/ML',
  'genai-fundamentals': 'D2 GenAI',
  'foundation-models': 'D3 Foundation Models',
  'responsible-ai': 'D4 Responsible AI',
  'ai-security': 'D5 AI Security',
  'couchbase-overview': 'D1 Overview',
  'capella-setup': 'D2 Capella',
  'python-sdk': 'D3 Python SDK',
  sqlplusplus: 'D4 SQL++',
  'advanced-access': 'D5 Advanced',
};

/** Official DVA-C02 domain weights (also used for DVA-C03 practice). */
export const DOMAIN_WEIGHTS: Record<ExamDomain, number> = {
  development: 0.32,
  security: 0.26,
  deployment: 0.24,
  troubleshooting: 0.18,
  'ai-ml-fundamentals': 0.2,
  'genai-fundamentals': 0.24,
  'foundation-models': 0.28,
  'responsible-ai': 0.14,
  'ai-security': 0.14,
  'couchbase-overview': 0.2,
  'capella-setup': 0.2,
  'python-sdk': 0.2,
  sqlplusplus: 0.2,
  'advanced-access': 0.2,
};

export const DVA_DOMAIN_ORDER: ExamDomain[] = [
  'development',
  'security',
  'deployment',
  'troubleshooting',
];

/** @deprecated Prefer DVA_DOMAIN_ORDER or getDomainOrderForSeries */
export const DOMAIN_ORDER = DVA_DOMAIN_ORDER;

export const AIF_DOMAIN_ORDER: ExamDomain[] = [
  'ai-ml-fundamentals',
  'genai-fundamentals',
  'foundation-models',
  'responsible-ai',
  'ai-security',
];

export const COUCHBASE_DOMAIN_ORDER: ExamDomain[] = [
  'couchbase-overview',
  'capella-setup',
  'python-sdk',
  'sqlplusplus',
  'advanced-access',
];

export function getDomainOrderForSeries(series: ExamSeries): ExamDomain[] {
  switch (series) {
    case 'aif-c01':
    case 'aif-c01-predicted':
      return AIF_DOMAIN_ORDER;
    case 'cb130py':
    case 'cb130py-predicted':
      return COUCHBASE_DOMAIN_ORDER;
    case 'dva-c02':
    case 'dva-c03':
    default:
      return DVA_DOMAIN_ORDER;
  }
}

export function getDomainOrderForTrack(track: SyllabusTrack): ExamDomain[] {
  switch (track) {
    case 'aif':
      return AIF_DOMAIN_ORDER;
    case 'couchbase':
      return COUCHBASE_DOMAIN_ORDER;
    case 'dva':
    default:
      return DVA_DOMAIN_ORDER;
  }
}

export const SYLLABUS_TRACK_META: Record<
  SyllabusTrack,
  { label: string; provider: string; blurb: string }
> = {
  dva: {
    label: 'AWS DVA',
    provider: 'AWS',
    blurb: 'Developer Associate services, domains, and comparison sheets.',
  },
  aif: {
    label: 'AWS AIF-C01',
    provider: 'AWS',
    blurb: 'AI Practitioner fundamentals, GenAI, Bedrock, and responsible AI.',
  },
  couchbase: {
    label: 'CB130py',
    provider: 'Couchbase',
    blurb: 'Capella, Python SDK, SQL++, CAS, and durability topics.',
  },
};

export const PASSING_SCORE = 720;
export const AIF_PASSING_SCORE = 700;
export const COUCHBASE_PASSING_SCORE = 820;
export const EXAM_DURATION_MINUTES = 130;
export const EXAM_QUESTION_COUNT = 65;

export function getDefaultPassingScore(series: ExamSeries): number {
  switch (series) {
    case 'aif-c01':
    case 'aif-c01-predicted':
      return AIF_PASSING_SCORE;
    case 'cb130py':
    case 'cb130py-predicted':
      return COUCHBASE_PASSING_SCORE;
    default:
      return PASSING_SCORE;
  }
}
