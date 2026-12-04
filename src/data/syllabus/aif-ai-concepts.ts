import { createService } from '@/data/syllabus/createService';

export const aifAiConceptsSlug = 'aif-ai-concepts';

export const aifAiConceptsService = createService({
  slug: aifAiConceptsSlug,
  name: 'AI and machine learning concepts',
  domain: 'ai-ml-fundamentals',
  track: 'aif',
  likelyDvaC03: false,
  shortDescription: 'Recognize how a system learns and what kind of output it predicts.',
  officialDocsUrl: 'https://aws.amazon.com/what-is/machine-learning/',
  whatIsIt:
    'AI is the broad field of building systems that perform tasks such as reasoning and perception. Machine learning (ML) learns patterns from examples; deep learning is ML that uses multilayer neural networks.',
  analogy:
    'A rule book tells a sorter exactly what to do. Labeled examples let the sorter learn what normally belongs in each bin.',
  capabilities: [
    'Supervised learning predicts a known target from input features.',
    'Unsupervised learning discovers structure without target labels.',
    'Reinforcement learning learns a policy from actions and rewards.',
  ],
  whenToUse: [
    'Classify messages as spam or legitimate.',
    'Predict a numerical delivery time.',
    'Group shoppers by similar purchasing behavior without predefined segments.',
  ],
  architectureExample:
    'Train a delivery-time model on past orders using distance and departure hour as features and actual minutes as the label. At checkout, inference uses only features already known.',
  cannotDo: [
    'Infer causality from correlation alone.',
    'Learn a supervised target that is never observed or labeled.',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose classification for a category and regression for a numeric quantity.',
      'Choose clustering when the groups themselves are unknown.',
    ],
    vsAlternatives: [
      'Use explicit rules for an exact, stable policy such as a tax bracket.',
      'Choose reinforcement learning for sequential decisions with reward feedback.',
    ],
    remember: ['Training fits parameters; inference applies them to new inputs.'],
    traps: [
      'A numeric class ID is still a category.',
      'Giving the model a feature available only after delivery leaks the answer.',
    ],
    verdict: 'Identify the target and the feedback available before naming the learning method.',
  },
  snippet: {
    language: 'yaml',
    label: 'Identify features and label in a supervised training example',
    code: `features:
  distance_km: 8
  departure_hour: 17
label:
  actual_minutes: 31
task: regression`,
  },
  relatedServices: ['aif-ml-lifecycle', 'aif-use-cases', 'aif-genai-concepts'],
});
