import { createService } from '@/data/syllabus/createService';

export const aifMlLifecycleSlug = 'aif-ml-lifecycle';

export const aifMlLifecycleService = createService({
  slug: aifMlLifecycleSlug,
  name: 'The machine learning lifecycle',
  domain: 'ai-ml-fundamentals',
  track: 'aif',
  likelyDvaC03: false,
  shortDescription: 'Move from a measurable business problem to a monitored prediction service.',
  officialDocsUrl: 'https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html',
  whatIsIt:
    'An ML project defines success, prepares representative data, trains and evaluates candidate models, then deploys and monitors the selected model. Production evidence feeds the next iteration.',
  analogy:
    'A student practices with homework, adjusts using mock exams, and takes an unseen final. Rehearsing the final would inflate the score.',
  capabilities: [
    'Engineer features and fit preprocessing using training data.',
    'Use validation data to select hyperparameters, then test on untouched data.',
    'Compare production inputs or outcomes with a baseline to detect drift.',
  ],
  whenToUse: [
    'Measure whether a model beats the current business process.',
    'Investigate why a previously useful predictor now misses its target.',
  ],
  architectureExample:
    'A retailer trains a demand predictor in Amazon SageMaker AI. It holds out recent weeks for testing, runs nightly batch inference, and compares forecasts with actual sales when those become available.',
  cannotDo: [
    'Guarantee future performance using a historical test alone.',
    'Measure prediction error without observed outcomes or another reference.',
  ],
  examVerdict: {
    chooseWhen: [
      'Use real-time inference when a caller must wait for one prediction.',
      'Use batch inference for scheduled predictions over many records.',
    ],
    vsAlternatives: [
      'Model parameters are learned during training; hyperparameters such as learning rate are selected outside that fitting step.',
    ],
    remember: [
      'Track both a technical metric such as absolute error and the business outcome such as stockouts.',
    ],
    traps: [
      'For time series, a random split can let future information influence the past.',
      'A change in input distribution warrants investigation; it does not prove accuracy declined.',
    ],
    verdict: 'Keep evaluation independent and make monitoring part of deployment.',
  },
  snippet: {
    language: 'python',
    label: 'Split 100 weekly observations in chronological order',
    code: `weeks = list(range(1, 101))
train, validation, test = weeks[:70], weeks[70:85], weeks[85:]
assert max(train) < min(validation) < min(test)`,
  },
  relatedServices: ['aif-ai-concepts', 'aif-model-evaluation', 'aif-responsible-ai'],
});
