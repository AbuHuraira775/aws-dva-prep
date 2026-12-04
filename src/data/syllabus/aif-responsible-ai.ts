import { createService } from '@/data/syllabus/createService';

export const aifResponsibleAiSlug = 'aif-responsible-ai';

export const aifResponsibleAiService = createService({
  slug: aifResponsibleAiSlug,
  name: 'Responsible AI and fairness',
  domain: 'responsible-ai',
  track: 'aif',
  likelyDvaC03: false,
  shortDescription: 'Look for uneven impacts, test for them, and assign people to address them.',
  officialDocsUrl: 'https://aws.amazon.com/ai/responsible-ai/',
  whatIsIt:
    'Responsible AI considers who benefits, who could be harmed, and how the team will detect and address harm. Fairness, safety, privacy, explainability, veracity, transparency, controllability, and governance apply throughout the lifecycle.',
  analogy:
    'A building can meet an average walking-time target and still be inaccessible to some visitors. Check how it works for different people.',
  capabilities: [
    'Examine representation and label quality before training.',
    'Compare error rates for relevant groups rather than only reporting the overall rate.',
    'Use SageMaker Clarify to help measure bias and explain model predictions.',
  ],
  whenToUse: [
    'Evaluate a tool that prioritizes people for a service.',
    'Design an appeal process or human review for a consequential recommendation.',
  ],
  architectureExample:
    'A speech service performs well overall but misses more words in one dialect. The team checks sample sizes, reviews transcripts with affected users, improves coverage, and retests each group before release.',
  cannotDo: [
    'Prove a system fair using a single metric in every context.',
    'Remove all bias simply by omitting sensitive attributes; other features may act as proxies.',
  ],
  examVerdict: {
    chooseWhen: [
      'Investigate differences across groups and consider the consequences of false positives and false negatives.',
    ],
    vsAlternatives: [
      'Fairness asks how outcomes differ; explainability asks which factors contributed to a prediction.',
    ],
    remember: [
      'Use representative data and human oversight proportionate to impact.',
      'Recheck groups after deployment as data and usage change.',
    ],
    traps: [
      'Balanced counts do not guarantee accurate labels or equitable outcomes.',
      'A high overall score can hide a small group with very poor results.',
    ],
    verdict: 'Measure who experiences errors and make someone accountable for addressing them.',
  },
  snippet: {
    language: 'python',
    label: 'Compare missed requests among actual positives for two example groups',
    code: `groups = {"A": (10, 100), "B": (8, 20)}
for group, (missed, actual_positives) in groups.items():
    print(group, missed / actual_positives)  # A: 10%; B: 40%`,
  },
  relatedServices: ['aif-transparency', 'aif-model-evaluation', 'aif-security-governance'],
});
