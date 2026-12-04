import { createService } from '@/data/syllabus/createService';

export const aifTransparencySlug = 'aif-transparency';

export const aifTransparencyService = createService({
  slug: aifTransparencySlug,
  name: 'Transparency and explainability',
  domain: 'responsible-ai',
  track: 'aif',
  likelyDvaC03: false,
  shortDescription: 'Distinguish documenting a system from explaining an individual prediction.',
  officialDocsUrl: 'https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html',
  whatIsIt:
    'Transparency communicates a system’s purpose, evaluation, and limits. Explainability helps people understand factors behind model behavior. A global explanation describes overall patterns; a local explanation considers one prediction.',
  analogy:
    'A vehicle manual describes where the vehicle can operate safely; a diagnostic report explains what contributed to one warning light.',
  capabilities: [
    'Document intended use, evaluation conditions, model version, and limitations in a SageMaker Model Card.',
    'Consult AWS AI Service Cards for intended uses and limitations of covered AWS AI services.',
    'Use feature attribution to investigate influential inputs in a prediction.',
  ],
  whenToUse: [
    'Provide an auditor with the evidence behind a model release.',
    'Explain why one case was flagged or identify patterns across many cases.',
  ],
  architectureExample:
    'A team registers a churn model with a versioned model card. Analysts review global feature importance for the portfolio and inspect local attributions when a particular account receives a surprising score.',
  cannotDo: [
    'Prove a feature causes an outcome just because its attribution is large.',
    'Substitute a generated explanation for evidence about how the system actually behaved.',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose a model card for lifecycle documentation and intended use.',
      'Choose local feature attribution for a question about a specific prediction.',
    ],
    vsAlternatives: [
      'A service card describes a provider service; a model card records the team’s own model context and evaluations.',
      'Audit logs record activity, not the meaning or rationale of a prediction.',
    ],
    remember: [
      'Match detail to the audience: an end user needs a usable explanation, not just a list of model parameters.',
    ],
    traps: ['Explaining a biased prediction does not make it fair.'],
    verdict:
      'First identify whether the requester needs system documentation, overall behavior, or a case-specific explanation.',
  },
  snippet: {
    language: 'yaml',
    label: 'Illustrative model-card entry for a forecast',
    code: `version: "2.1"
intended_use: "Estimate weekly demand for established stores"
excluded_use: "New stores without sales history"
evaluation: "Held-out winter weeks; report error per region"
owner: "Demand planning team"`,
  },
  relatedServices: ['aif-responsible-ai', 'aif-model-evaluation', 'aif-security-governance'],
});
