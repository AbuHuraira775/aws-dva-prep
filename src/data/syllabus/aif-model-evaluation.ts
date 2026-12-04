import { createService } from '@/data/syllabus/createService';

export const aifModelEvaluationSlug = 'aif-model-evaluation';

export const aifModelEvaluationService = createService({
  slug: aifModelEvaluationSlug,
  name: 'Evaluating model performance',
  domain: 'foundation-models',
  track: 'aif',
  likelyDvaC03: false,
  shortDescription:
    'Choose evaluation methods that measure the task, failure costs, and user experience.',
  officialDocsUrl: 'https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html',
  whatIsIt:
    'Model evaluation compares candidate systems on representative held-out tasks. A useful scorecard combines automatic metrics, human judgment, cost, and latency instead of assuming one public benchmark predicts production quality.',
  analogy:
    'A translation can use different words from a reference and still be excellent; a fluent mistranslation can share most of the same words.',
  capabilities: [
    'Measure precision (how many flagged items are relevant) and recall (how many relevant items were found).',
    'Use ROUGE for reference overlap in summaries and BLEU for translation overlap.',
    'Use human review or a calibrated model judge for qualities such as helpfulness and groundedness.',
  ],
  whenToUse: [
    'Compare two models on identical prompts before rollout.',
    'Determine whether a RAG failure came from missing evidence or an unsupported answer.',
  ],
  architectureExample:
    'A team samples support questions across product lines. Reviewers assess answer correctness and evidence support without seeing model names, while the team records cost and response latency per request.',
  cannotDo: [
    'Prove factual correctness through word overlap alone.',
    'Assume an evaluator model is free of bias or automatically aligned with human preferences.',
  ],
  examVerdict: {
    chooseWhen: [
      'Prioritize recall if a missed positive is expensive; prioritize precision if false alerts are expensive.',
      'Use a human rubric for subjective tone or usefulness.',
    ],
    vsAlternatives: [
      'F1 balances precision and recall; accuracy counts all correct predictions and can conceal failure on a rare class.',
    ],
    remember: [
      'Use the same evaluation set across candidates and keep it separate from training and prompt selection.',
    ],
    traps: [
      'A higher benchmark score does not establish that the model meets latency, fairness, or cost requirements.',
    ],
    verdict: 'Evaluate the actual task using metrics that penalize the mistakes that matter.',
  },
  snippet: {
    language: 'python',
    label: 'Measure relevant passages returned for one query',
    code: `relevant = {"A", "B", "C", "D"}
retrieved = {"A", "B", "X"}
hits = len(relevant & retrieved)
precision = hits / len(retrieved)  # 2/3
recall = hits / len(relevant)      # 2/4`,
  },
  relatedServices: ['aif-ml-lifecycle', 'aif-rag-fine-tuning', 'aif-responsible-ai'],
});
