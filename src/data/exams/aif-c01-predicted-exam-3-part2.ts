import { question } from './aif-c01-predicted-exam-3-question';

export const aifC01PredictedExam3Part2 = [
  question(
    23,
    'responsible-ai',
    ['cards', 'explanation-vs-causation'],
    'A feature attribution report gives neighborhood a large influence on an individual prediction. Which interpretation is defensible?',
    [
      ['C'],
      [
        [
          'The entire training set is unbiased',
          'One attribution does not establish dataset fairness.',
        ],
        ['The feature is automatically lawful to use', 'An explanation is not legal approval.'],
        [
          "The feature contributed to the model's prediction under the explanation method",
          "Attribution describes a model's use of a feature in context; it does not prove a real-world causal effect.",
        ],
        ['Moving homes will necessarily change the real outcome', 'Attribution is not causation.'],
      ],
    ],
    "Attribution describes a model's use of a feature in context; it does not prove a real-world causal effect.",
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html'],
  ),
  question(
    24,
    'ai-ml-fundamentals',
    ['ml', 'unsupervised-evaluation'],
    'A clustering algorithm groups museum donors without labels. Several solutions have similar internal separation scores. How should the museum choose among them?',
    [
      ['A'],
      [
        [
          'Check segment stability and whether outreach staff can act on the distinctions',
          'Internal geometry is not the entire purpose; a useful segmentation should be stable, interpretable, and actionable for the business.',
        ],
        ['Pick the run with the biggest numeric cluster ID', 'IDs are arbitrary.'],
        [
          'Treat cluster IDs as verified donor intentions',
          'IDs are learned groupings, not causal labels.',
        ],
        [
          'Choose the largest cluster count in all cases',
          'More clusters may fragment meaningful groups.',
        ],
      ],
    ],
    'Internal geometry is not the entire purpose; a useful segmentation should be stable, interpretable, and actionable for the business.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html'],
  ),
  question(
    25,
    'ai-security',
    ['kms', 'key-policy'],
    'An ingestion role has S3 read permission but cannot read approved source objects encrypted with a customer managed KMS key. What additional permission relationship should be checked?',
    [
      ['D'],
      [
        ['Whether the prompt requests plaintext', 'Prompt text cannot grant key usage.'],
        [
          'Whether the role owns the billing account',
          'Billing ownership is not decryption access.',
        ],
        ['Whether the role can create new models', 'Model creation is unrelated to S3 decryption.'],
        [
          'Whether the role is allowed to use the relevant KMS key for decryption',
          'Reading SSE-KMS data requires authorized decryption under the applicable key and IAM policies, not just S3 object permissions.',
        ],
      ],
    ],
    'Reading SSE-KMS data requires authorized decryption under the applicable key and IAM policies, not just S3 object permissions.',
    ['https://docs.aws.amazon.com/kms/latest/developerguide/overview.html'],
  ),
  question(
    26,
    'foundation-models',
    ['rag', 'conflicting-sources'],
    "The retriever returns an expired policy and its replacement. Both address the question, but the newer policy is effective only next month. What should determine today's answer?",
    [
      ['A'],
      [
        [
          "Use the approved version whose effective interval includes today's date",
          'The applicable policy depends on approved effective dates, not simply recency of upload or semantic score.',
        ],
        [
          'Let generation temperature decide which version applies',
          'Sampling is not policy precedence.',
        ],
        ['Always use the latest uploaded document', 'The latest upload may not yet be effective.'],
        ['Merge contradictory limits by averaging them', 'That invents a rule.'],
      ],
    ],
    'The applicable policy depends on approved effective dates, not simply recency of upload or semantic score.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html'],
  ),
  question(
    27,
    'ai-ml-fundamentals',
    ['metrics', 'mae'],
    'Two delivery predictions are early by 4 hours and late by 6 hours. Operations cares about magnitude, not direction. What is mean absolute error?',
    [
      ['B'],
      [
        ['1 hour', 'A signed mean allows opposite errors to cancel.'],
        ['5 hours', 'Use absolute deviations before averaging: (4 + 6)/2 = 5 hours.'],
        ['2 hours', 'This is the difference of the magnitudes.'],
        ['10 hours', 'This is the sum, not the mean.'],
      ],
    ],
    'Use absolute deviations before averaging: (4 + 6)/2 = 5 hours.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality.html'],
  ),
  question(
    28,
    'ai-ml-fundamentals',
    ['metrics', 'precision-calculation'],
    'Of 1,000 applications, a model flags 50 for manual review. Reviewers confirm 30 of those are duplicates and later find 10 more duplicates outside the queue. What is precision for the duplicate class?',
    [
      ['D'],
      [
        ['75%', '30/40 is recall, not precision.'],
        ['80%', 'This is not the fraction of correct flags.'],
        ['3%', '30/1,000 is a fraction of all applications.'],
        ['60%', 'Of the 50 predicted duplicates, 30 are true positives: 30/50 = 60%.'],
      ],
    ],
    'Of the 50 predicted duplicates, 30 are true positives: 30/50 = 60%.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality.html'],
  ),
  question(
    29,
    'genai-fundamentals',
    ['tokens', 'cost-comparison'],
    'A hypothetical model charges $2 per million input tokens and $8 per million output tokens. A trial uses 100,000 input and 50,000 output tokens. Ignoring other charges, what is the cost?',
    [
      ['A'],
      [
        ['$0.60', 'Input costs $0.20 and output costs $0.40, totaling $0.60.'],
        ['$0.20', 'This omits output charges.'],
        ['$0.30', 'This prices every token at the input rate.'],
        ['$1.20', 'This prices every token at the output rate.'],
      ],
    ],
    'Input costs $0.20 and output costs $0.40, totaling $0.60.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html'],
  ),
  question(
    30,
    'foundation-models',
    ['rerank', 'candidate-coverage'],
    'A reranker sees only the initial ten retrieval candidates. The correct source is ranked 40th by the first stage. What intervention can allow the reranker to recover it?',
    [
      ['D'],
      [
        ['Hide candidates ranked below first place', 'That reduces coverage further.'],
        [
          'Increase only the number of tokens in the final answer',
          'That does not expose the missing source.',
        ],
        [
          'Ask the reranker to cite documents outside its candidate list',
          'It has not received them.',
        ],
        [
          'Expand or improve first-stage retrieval before reranking',
          'A reranker cannot promote an unseen document; the first-stage candidate pool must include the source.',
        ],
      ],
    ],
    'A reranker cannot promote an unseen document; the first-stage candidate pool must include the source.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html'],
  ),
  question(
    31,
    'foundation-models',
    ['retrieval', 'recall-at-k'],
    'For 20 test questions, each has one known relevant passage. The retriever returns that passage in the first five results for 15 questions. What is mean recall@5 in this setup?',
    [
      ['D'],
      [
        ['0.15', 'Dividing by all 100 returned positions gives a different quantity.'],
        ['5.00', 'Five is the cutoff, not the recall.'],
        ['0.25', 'That is the miss fraction.'],
        [
          '0.75',
          'With one relevant passage per query, recall is one for each hit and zero for each miss: 15/20 = 0.75.',
        ],
      ],
    ],
    'With one relevant passage per query, recall is one for each hit and zero for each miss: 15/20 = 0.75.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html'],
  ),
  question(
    32,
    'foundation-models',
    ['guard', 'layered-guardrails'],
    'A Guardrails content filter does not block a calm, non-abusive answer containing an incorrect date. Which conclusion is best supported?',
    [
      ['C'],
      [
        [
          'Remove all evaluation because the model responded',
          'Response delivery is not evidence of quality.',
        ],
        [
          'A stronger profanity filter guarantees correct dates',
          'Profanity and factual support are unrelated.',
        ],
        [
          'Add source-grounded factual evaluation for the date requirement',
          'Content safety and factual accuracy are different dimensions. A harmless-sounding statement can still need source verification.',
        ],
        [
          'Any unblocked answer is certified correct',
          'Passing one control is not universal validation.',
        ],
      ],
    ],
    'Content safety and factual accuracy are different dimensions. A harmless-sounding statement can still need source verification.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html'],
  ),
  question(
    33,
    'genai-fundamentals',
    ['fm', 'synthetic-data'],
    'A team supplements a rare-device dataset with FM-generated fault descriptions. Why keep real independently verified cases in the final evaluation?',
    [
      ['B'],
      [
        [
          'To replace all measured outcomes with model judgments',
          'That sacrifices independent evidence.',
        ],
        [
          "To test whether gains transfer beyond the generator's patterns",
          'Synthetic examples can inherit generator assumptions and omit real failure modes, so an independent real-world test checks transfer.',
        ],
        [
          'Because generated text cannot be used in training',
          'Synthetic training data can be useful.',
        ],
        [
          'Because synthetic examples are always mislabeled',
          'Their quality varies and needs checking.',
        ],
      ],
    ],
    'Synthetic examples can inherit generator assumptions and omit real failure modes, so an independent real-world test checks transfer.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html'],
  ),
  question(
    34,
    'genai-fundamentals',
    ['evaluation', 'offline-online'],
    'An offline rubric favors model A, but users abandon sessions more often with A than B. Which evaluation addresses this discrepancy?',
    [
      ['A'],
      [
        [
          'Run a controlled pilot tracking completion, latency, and quality by variant',
          'A controlled online comparison measures actual task outcomes while controlling differences in user population and traffic.',
        ],
        [
          'Declare the offline winner correct for every user',
          'Offline metrics may not capture interaction costs.',
        ],
        [
          "Compare A's weekend traffic with B's holiday traffic without controls",
          'Confounding makes the interpretation weak.',
        ],
        ['Choose the model with longer answers', 'Length is not completion.'],
      ],
    ],
    'A controlled online comparison measures actual task outcomes while controlling differences in user population and traffic.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    35,
    'foundation-models',
    ['batch', 'mode-choice'],
    'Three supported workloads need inference: a live chat, a one-time archive labeling job, and a steady API with predictable demand. Which workload is the strongest candidate for Bedrock batch inference?',
    [
      ['B'],
      [
        [
          'Only traffic that must return each token immediately',
          'Streaming requirements favor online inference.',
        ],
        [
          'The one-time archive labeling job',
          'The archive consists of independent requests and can accept asynchronous completion rather than interactive response times.',
        ],
        [
          'The live chat waiting for each reply',
          'Interactive latency conflicts with offline batch processing.',
        ],
        ['All three solely because they share a model', 'Serving needs differ.'],
      ],
    ],
    'The archive consists of independent requests and can accept asynchronous completion rather than interactive response times.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html'],
  ),
  question(
    36,
    'ai-ml-fundamentals',
    ['ml', 'grouped-validation'],
    "A voice biomarker predicts a patient's condition over many visits. A randomly split test performs well but results collapse on first-time patients. What should the next validation design change?",
    [
      ['C'],
      [
        ['Average train and test scores', 'Averaging does not remove shared patients.'],
        [
          'Increase the number of clips from each returning patient in both splits',
          'This worsens identity leakage.',
        ],
        [
          "Assign each patient's visits exclusively to one partition",
          'Splitting by patient tests generalization to unseen individuals instead of rewarding recognition of returning patients.',
        ],
        ['Evaluate only on visits used for tuning', 'That is not independent evaluation.'],
      ],
    ],
    'Splitting by patient tests generalization to unseen individuals instead of rewarding recognition of returning patients.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html'],
  ),
  question(
    37,
    'genai-fundamentals',
    ['model', 'multimodal-evaluation'],
    'A model can accept images and text, but a team needs it to read faint serial numbers on equipment. What evidence should determine suitability?',
    [
      ['D'],
      [
        ['The mere presence of image support', 'Input support is not task accuracy.'],
        ['The number of supported chat languages', 'Languages do not measure serial recognition.'],
        ['The size of its image-generation outputs', 'Image synthesis is a different task.'],
        [
          'Measured exact-match accuracy on representative equipment photos',
          'Advertised modalities establish interface support, not accuracy on small text under deployment conditions.',
        ],
      ],
    ],
    'Advertised modalities establish interface support, not accuracy on small text under deployment conditions.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html'],
  ),
  question(
    38,
    'foundation-models',
    ['agents', 'escalation'],
    'An agent cannot resolve conflicting account details and lacks authority to change the billing record. Which behaviors respect both reliability and authority limits? (Select TWO.)',
    [
      ['B', 'E'],
      [
        [
          'Request administrator access automatically for itself',
          'The agent should not expand its own permissions.',
        ],
        [
          'Hand off the relevant evidence to an authorized reviewer through the approved channel',
          'The agent should preserve uncertainty and hand off to an authorized process rather than inventing or performing a change.',
        ],
        ['Generate a success confirmation before any approved change', 'That misrepresents state.'],
        [
          'Choose the most frequent detail and silently overwrite the record',
          'Frequency is not authority.',
        ],
        [
          'Explain that the conflict prevents a verified resolution',
          'The agent should preserve uncertainty and hand off to an authorized process rather than inventing or performing a change.',
        ],
      ],
    ],
    'The agent should preserve uncertainty and hand off to an authorized process rather than inventing or performing a change.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html'],
  ),
  question(
    39,
    'genai-fundamentals',
    ['distill', 'student-scope'],
    'A distilled router matches its teacher on known refund intents. A team wants to use it for open-ended legal drafting. What is the sound conclusion?',
    [
      ['A'],
      [
        [
          'Evaluate drafting separately before extending the intended use',
          'Distillation transfers behavior observed for the training task; success on routing does not establish broad teacher-level drafting ability.',
        ],
        [
          'Distillation guarantees every teacher capability',
          'Transfer is task- and data-dependent.',
        ],
        ['Smaller models are incapable of text generation', 'Size alone does not determine that.'],
        ['A routing score directly measures legal accuracy', 'The tasks and risks differ.'],
      ],
    ],
    'Distillation transfers behavior observed for the training task; success on routing does not establish broad teacher-level drafting ability.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html'],
  ),
  question(
    40,
    'genai-fundamentals',
    ['prompt', 'uncertainty'],
    'A model says “97% sure” about a diagnosis. No confidence calibration study exists. How should the product interpret this statement?',
    [
      ['C'],
      [
        ['As a measured 3% error rate', 'No outcome-based calibration supports that inference.'],
        ['As regulator approval', 'Model prose is not regulatory evidence.'],
        [
          'As uncalibrated generated text',
          'Generated confidence language is text, not an empirically validated probability of correctness.',
        ],
        [
          'As a substitute for clinical evaluation',
          'Safety-critical judgments need validation and appropriate oversight.',
        ],
      ],
    ],
    'Generated confidence language is text, not an empirically validated probability of correctness.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
  question(
    41,
    'genai-fundamentals',
    ['tokens', 'budget-calculation'],
    'A model permits 16,000 combined input and output tokens. Instructions and history use 4,000. The app reserves 2,000 for output. Ignoring other overhead, how much retrieved text fits?',
    [
      ['A'],
      [
        [
          '10,000 tokens',
          '16,000 minus 4,000 minus 2,000 leaves 10,000 input tokens for retrieved material.',
        ],
        ['12,000 tokens', 'This does not reserve response space.'],
        ['16,000 tokens', 'The full window is not free.'],
        ['14,000 tokens', 'This ignores existing instructions and history.'],
      ],
    ],
    '16,000 minus 4,000 minus 2,000 leaves 10,000 input tokens for retrieved material.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html'],
  ),
  question(
    42,
    'genai-fundamentals',
    ['tokens', 'latency-budget'],
    'A chat request has a small time to first token but takes too long to finish because it emits very long answers. Which change best targets completion time?',
    [
      ['A'],
      [
        [
          'Prompt for concise answers and cap output length appropriately',
          'Reducing generated length directly reduces the number of sequential decoding steps, subject to preserving answer quality.',
        ],
        ['Optimize only time to first token', 'The first token already arrives quickly.'],
        ['Increase desired answer length', 'This increases decoding work.'],
        ['Add more unrelated history', 'This adds input processing without shortening output.'],
      ],
    ],
    'Reducing generated length directly reduces the number of sequential decoding steps, subject to preserving answer quality.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html'],
  ),
  question(
    43,
    'ai-ml-fundamentals',
    ['forecast', 'backtesting'],
    'A demand team repeatedly predicts the next four weeks from the information available at each historical cutoff. Why prefer this to a single randomly sampled holdout?',
    [
      ['C'],
      [
        [
          'It eliminates the need for future monitoring',
          'Past performance does not ensure future stability.',
        ],
        ['It proves the model causes purchases', 'Forecast accuracy is not causal evidence.'],
        [
          'It tests forecasts across multiple realistic forecast origins',
          'Rolling chronological backtests represent repeated forward-looking decisions and reveal performance across different historical periods.',
        ],
        ["It allows tomorrow's actual sales into today's features", 'That would be leakage.'],
      ],
    ],
    'Rolling chronological backtests represent repeated forward-looking decisions and reveal performance across different historical periods.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/deepar.html'],
  ),
  question(
    44,
    'ai-ml-fundamentals',
    ['monitor', 'delayed-feedback'],
    "A loan model's true defaults are known only after a year. Which tasks are possible before the new cohort's labels mature? (Select TWO.)",
    [
      ['A', 'D'],
      [
        [
          'Track inference availability and latency',
          'Unlabeled production data supports input-distribution and service-health checks, not definitive outcome metrics.',
        ],
        ['Count low model scores as verified defaults', 'Predictions are not ground truth.'],
        ['Compute definitive default recall on that new cohort', 'Actual defaults are not known.'],
        [
          'Compare live feature distributions to a reference baseline',
          'Unlabeled production data supports input-distribution and service-health checks, not definitive outcome metrics.',
        ],
        [
          'Prove the new decisions are calibrated against eventual defaults',
          'Calibration requires observed outcomes.',
        ],
      ],
    ],
    'Unlabeled production data supports input-distribution and service-health checks, not definitive outcome metrics.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html'],
  ),
];
