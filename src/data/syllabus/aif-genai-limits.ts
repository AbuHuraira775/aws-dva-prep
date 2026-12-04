import { createService } from '@/data/syllabus/createService';

export const aifGenaiLimitsSlug = 'aif-genai-limits';

export const aifGenaiLimitsService = createService({
  slug: aifGenaiLimitsSlug,
  name: 'Generative AI strengths and limitations',
  domain: 'genai-fundamentals',
  track: 'aif',
  likelyDvaC03: false,
  shortDescription: 'Recognize hallucination, stale knowledge, variability, and context limits.',
  officialDocsUrl: 'https://aws.amazon.com/what-is/ai-hallucinations/',
  whatIsIt:
    'Generative models produce plausible outputs from learned patterns. Fluent prose can contain invented dates, false claims, or citations that do not support the answer. Useful applications pair generation with evidence and checks appropriate to the stakes.',
  analogy:
    'A skilled writer can draft a convincing return policy without ever seeing the policy that applies to your purchase.',
  capabilities: [
    'Draft several alternatives quickly for low-cost review.',
    'Use current source passages to ground an answer.',
    'Abstain or route to a person when available evidence is insufficient.',
  ],
  whenToUse: [
    'Assess whether a chatbot can answer questions about changing policies.',
    'Distinguish a creative drafting task from a decision requiring exact facts.',
  ],
  architectureExample:
    'A travel assistant retrieves current cancellation terms. If no passage covers the fare class, it refers the traveler to an agent instead of inventing a penalty.',
  cannotDo: [
    'Guarantee truth by lowering temperature.',
    'Know a newly published fact without access to an updated source.',
    'Treat a generated citation as independent verification.',
  ],
  examVerdict: {
    chooseWhen: [
      'Use retrieval for answers about changing documents.',
      'Use a calculator or authoritative API for exact arithmetic or account balances.',
    ],
    vsAlternatives: [
      'Lower temperature reduces sampling variability; grounding addresses missing evidence.',
    ],
    remember: [
      'Track cost and latency along with quality; longer inputs and outputs consume more tokens.',
    ],
    traps: [
      'A plausible answer and an accurate answer may read identically.',
      'Retrieval helps only if the retrieved passage is relevant, current, and used correctly.',
    ],
    verdict:
      'Ask how the application could verify the answer, not whether the answer sounds confident.',
  },
  snippet: {
    language: 'yaml',
    label: 'Illustrative acceptance case for an unsupported answer',
    code: `question: "Does the student fare allow refunds?"
available_source: "Standard fares are refundable within 24 hours."
expected_behavior: "State that the student fare is not covered."
reject_if: "Applies standard-fare terms to the student fare."`,
  },
  relatedServices: ['aif-genai-concepts', 'aif-rag-fine-tuning', 'aif-model-evaluation'],
});
