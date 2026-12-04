import { question } from './aif-c01-predicted-exam-3-question';

export const aifC01PredictedExam3Part3 = [
  question(
    45,
    'foundation-models',
    ['custom', 'weights-vs-evidence'],
    'A team fine-tunes an assistant on carefully edited replies, but it still quotes obsolete daily prices. Which two needs have been conflated?',
    [
      ['D'],
      [
        [
          'Input language and output language',
          'The issue is knowledge freshness rather than translation.',
        ],
        ['Response streaming and message rendering', 'Neither creates price freshness.'],
        ['Tokenizer size and IAM session length', 'These do not explain the mismatch.'],
        [
          'Behavior customization and retrieval of current facts',
          'Learning response style from examples does not give the model access to authoritative live prices.',
        ],
      ],
    ],
    'Learning response style from examples does not give the model access to authoritative live prices.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html'],
  ),
  question(
    46,
    'ai-security',
    ['private', 'network-vs-auth'],
    'A Bedrock Runtime call through a correctly configured interface endpoint reaches the service but returns AccessDenied. What should the team examine?',
    [
      ['B'],
      [
        ["The source document's line count", 'Line count cannot cause an IAM denial.'],
        [
          "The caller's effective IAM permissions and endpoint policy",
          'Private connectivity provides a network path, not permission; IAM and endpoint policy restrictions can still deny the call.',
        ],
        ['The response sampling temperature', 'Decoding starts only after authorization.'],
        ['Embedding vector dimensions', 'Vectors do not authorize API calls.'],
      ],
    ],
    'Private connectivity provides a network path, not permission; IAM and endpoint policy restrictions can still deny the call.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html'],
  ),
  question(
    47,
    'ai-security',
    ['logs', 'cache-isolation'],
    'A support app caches final responses by normalized question text alone. Two customers ask “what is my balance?” What is the principal risk?',
    [
      ['D'],
      [
        ['An inability to tokenize the question', 'Tokenization is not the problem.'],
        ['A mandatory increase in FM parameter count', 'Caching does not alter model size.'],
        [
          'A guarantee of lower retrieval accuracy for public FAQs',
          'The demonstrated risk concerns private answers.',
        ],
        [
          'Cross-customer disclosure from an insufficiently scoped cache key',
          "Identical wording can have identity-specific answers, so a shared response cache can disclose one customer's data to another.",
        ],
      ],
    ],
    "Identical wording can have identity-specific answers, so a shared response cache can disclose one customer's data to another.",
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html'],
  ),
  question(
    48,
    'foundation-models',
    ['pii', 'masking-limit'],
    'A team masks standard PII entities in model responses but a distinctive free-text case narrative may still identify its subject. What does this show?',
    [
      ['C'],
      [
        ['All sensitive information must have been removed', 'Context can remain identifying.'],
        ['A higher output token allowance anonymizes data', 'Length is not privacy protection.'],
        [
          'Residual re-identification risk requires further controls and review',
          'Entity masking does not guarantee anonymization of combinations of contextual details.',
        ],
        [
          'The model has necessarily retrained on the case',
          'Disclosure risk is not evidence of training.',
        ],
      ],
    ],
    'Entity masking does not guarantee anonymization of combinations of contextual details.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html'],
  ),
  question(
    49,
    'genai-fundamentals',
    ['sampling', 'repeatability'],
    'A team lowers temperature to reduce variation in a supported model. Which claim is justified when it documents the change?',
    [
      ['B'],
      [
        ['All factual errors have been eliminated', 'Sampling policy is not fact checking.'],
        [
          'Outputs should generally be less diverse, subject to model behavior',
          'Lower temperature generally concentrates sampling but does not certify truth or guarantee reproducibility across model versions and serving conditions.',
        ],
        ["The model's knowledge cutoff advanced", 'Decoding does not retrain the model.'],
        [
          'Responses are guaranteed identical after any provider update',
          'Model changes can alter outputs.',
        ],
      ],
    ],
    'Lower temperature generally concentrates sampling but does not certify truth or guarantee reproducibility across model versions and serving conditions.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html'],
  ),
  question(
    50,
    'ai-security',
    ['guard', 'layered-controls'],
    'A contact-center assistant must avoid harmful generated language and stop unauthorized access to call transcripts. Which controls address the two different objectives? (Select TWO.)',
    [
      ['C', 'E'],
      [
        [
          'Use content filters as the transcript access-control list',
          'Filters cannot reliably enforce who may read a record.',
        ],
        ['Make all transcripts public so filtering is simpler', 'This abandons confidentiality.'],
        [
          'Apply and evaluate content filters for the harmful-language policy',
          'A guardrail can assess language while identity-based access control protects transcripts; neither substitutes for the other.',
        ],
        [
          'Use IAM alone to classify all violent language in outputs',
          'IAM authorizes actions rather than judging language.',
        ],
        [
          'Authorize transcript access based on authenticated identity and entitlements',
          'A guardrail can assess language while identity-based access control protects transcripts; neither substitutes for the other.',
        ],
      ],
    ],
    'A guardrail can assess language while identity-based access control protects transcripts; neither substitutes for the other.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html'],
  ),
  question(
    51,
    'ai-ml-fundamentals',
    ['ml', 'data-vs-model'],
    'A model performs poorly on both training and validation sets with similar errors. Which diagnosis fits better than classic overfitting?',
    [
      ['B'],
      [
        [
          'A guarantee that more regularization will fix it',
          'More regularization may worsen underfitting.',
        ],
        [
          'Underfitting or inadequate predictive features',
          'Poor fit even to the training set suggests insufficient signal, representation, or model capacity rather than memorization.',
        ],
        ['A proven shift in production data', 'No production comparison is supplied.'],
        [
          'Perfect memorization of training examples',
          'That would normally give low training error.',
        ],
      ],
    ],
    'Poor fit even to the training set suggests insufficient signal, representation, or model capacity rather than memorization.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html'],
  ),
  question(
    52,
    'genai-fundamentals',
    ['embeddings', 'semantic-limits'],
    "A vector search matches “replace filter every 10 hours” to “replace filter every 100 hours.” Why shouldn't the assistant treat the match as agreement?",
    [
      ['D'],
      [
        [
          'High similarity verifies numeric units and quantities',
          'Vectors are not exact fact comparators.',
        ],
        [
          'Embedding models cannot represent maintenance text',
          'They can represent it without guaranteeing factual agreement.',
        ],
        [
          'A longer vector always makes the statements interchangeable',
          'Higher dimension does not erase the difference in meaning.',
        ],
        [
          'Embedding similarity is not logical equivalence',
          'Semantic proximity can reflect a shared topic even when a critical numeric fact differs.',
        ],
      ],
    ],
    'Semantic proximity can reflect a shared topic even when a critical numeric fact differs.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html'],
  ),
  question(
    53,
    'foundation-models',
    ['evaluation', 'judge-bias'],
    'A model-based evaluator tends to favor verbose responses even when they introduce unsupported claims. Which adjustment best tests the evaluator before using it as a release gate?',
    [
      ['B'],
      [
        ['Replace correctness with output token count', 'Length is the biased signal.'],
        [
          'Compare judge scores with expert labels on concise and verbose counterexamples',
          'A human-labeled challenge set can reveal systematic judge bias and support calibration of the rubric.',
        ],
        ['Use the longest candidate as the reference every time', 'That reinforces the bias.'],
        ['Remove every disagreement from the benchmark', 'That hides the failure.'],
      ],
    ],
    'A human-labeled challenge set can reveal systematic judge bias and support calibration of the rubric.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    54,
    'foundation-models',
    ['ground', 'threshold-calibration'],
    'A stricter contextual grounding threshold blocks more unsupported answers but also rejects useful answers. How should the team choose the operating point?',
    [
      ['D'],
      [
        ['Choose the cheapest storage class', 'That does not set grounding behavior.'],
        [
          'Always choose the strictest setting without measuring utility',
          'This can make the application unusable.',
        ],
        [
          'Use successful HTTP calls as evidence of groundedness',
          'Transport success is unrelated.',
        ],
        [
          'Compare both error types across thresholds on labeled real tasks',
          "A representative labeled set permits measuring unsupported releases and erroneous blocks against the use case's costs.",
        ],
      ],
    ],
    "A representative labeled set permits measuring unsupported releases and erroneous blocks against the use case's costs.",
    [
      'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html',
    ],
  ),
  question(
    55,
    'genai-fundamentals',
    ['model', 'selection-constraints'],
    'Two candidate FMs support the business language. The system must never send customer data outside allowed Regions and must meet a response deadline under peak load. Which checks are decisive before selection? (Select TWO.)',
    [
      ['D', 'E'],
      [
        [
          'Use output length as proof of geographic compliance',
          'Length says nothing about location.',
        ],
        [
          'Compare only average latency for one idle request',
          'That does not test peak load or tail behavior.',
        ],
        [
          'Prefer the newest release regardless of routing',
          'Release date is not residency evidence.',
        ],
        [
          'Verify the chosen inference path processes data only in permitted Regions',
          'Availability in allowed locations and observed performance under realistic load test the two non-negotiable constraints.',
        ],
        [
          'Benchmark end-to-end tail latency at expected peak concurrency',
          'Availability in allowed locations and observed performance under realistic load test the two non-negotiable constraints.',
        ],
      ],
    ],
    'Availability in allowed locations and observed performance under realistic load test the two non-negotiable constraints.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html'],
  ),
  question(
    56,
    'responsible-ai',
    ['fair', 'base-rates'],
    'Two clinics have the same false-negative rate but different false-positive rates after a screening rollout. A manager claims the system is equally fair in every respect. What is the strongest response?',
    [
      ['D'],
      [
        [
          'Agree because one metric matches',
          'One matched metric cannot establish universal fairness.',
        ],
        [
          'Ignore group metrics because totals are larger',
          'Aggregate figures can hide concentrated harms.',
        ],
        [
          'Conclude all predictions are biased',
          'Differences call for contextual investigation, not a blanket claim.',
        ],
        [
          'Investigate the false-positive disparity and its consequences',
          'Parity on one metric does not establish parity on other harms, especially when false positives impose different burdens.',
        ],
      ],
    ],
    'Parity on one metric does not establish parity on other harms, especially when false positives impose different burdens.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-fairness-and-explainability.html'],
  ),
  question(
    57,
    'responsible-ai',
    ['cards', 'model-change'],
    'A provider changes a model version used in a high-impact workflow. Which steps preserve accountable operation after the change? (Select TWO.)',
    [
      ['D', 'E'],
      [
        [
          'Delete the previous evaluation so results cannot conflict',
          'That destroys traceability.',
        ],
        [
          'Assume an unchanged API means unchanged behavior',
          'A stable interface does not guarantee model equivalence.',
        ],
        [
          'Disable incident reporting until the model is familiar',
          'Monitoring is especially valuable after a change.',
        ],
        [
          'Record the version, results, and responsible release decision',
          'Version-specific evidence and an accountable release decision are needed because the new version may behave differently.',
        ],
        [
          'Re-run relevant safety and subgroup tests against the new version',
          'Version-specific evidence and an accountable release decision are needed because the new version may behave differently.',
        ],
      ],
    ],
    'Version-specific evidence and an accountable release decision are needed because the new version may behave differently.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html'],
  ),
  question(
    58,
    'genai-fundamentals',
    ['sampling', 'top-k'],
    'At one decoding step, four candidate tokens have probabilities 0.45, 0.30, 0.20, and 0.05. With top-k set to 2, which candidates can be sampled before any other filtering?',
    [
      ['A'],
      [
        [
          'Only the 0.45 and 0.30 candidates',
          'Top-k retains the two highest-probability candidates and excludes the others.',
        ],
        ['The 0.20 and 0.05 candidates', 'Those are the least likely, not the top two.'],
        ['Only the 0.45 candidate', 'That would correspond to top-k of one.'],
        [
          'All four because none has zero probability',
          'Filtering removes lower-ranked candidates.',
        ],
      ],
    ],
    'Top-k retains the two highest-probability candidates and excludes the others.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html'],
  ),
  question(
    59,
    'ai-ml-fundamentals',
    ['metrics', 'threshold-tradeoff'],
    'A leak classifier flags scores of at least 0.8. The team lowers the threshold to 0.5 without changing the model or test set. What must be true?',
    [
      ['A'],
      [
        [
          'The number flagged cannot decrease',
          'Lowering the cutoff preserves previous positives and can add more, so the count flagged cannot decrease.',
        ],
        [
          'Recall must strictly increase',
          'It can remain unchanged if no new true positives are found.',
        ],
        ['False positives must decrease', 'The newly flagged group can add false positives.'],
        ['Precision must improve', 'Additional flags can be false positives.'],
      ],
    ],
    'Lowering the cutoff preserves previous positives and can add more, so the count flagged cannot decrease.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality.html'],
  ),
  question(
    60,
    'ai-ml-fundamentals',
    ['ml', 'classification-vs-ranking'],
    'An alert model need only prioritize ten investigations per day; investigators rarely act on the rest. Which comparison is closest to the operating objective?',
    [
      ['A'],
      [
        [
          'Confirmed issues among the ten highest-ranked alerts per day',
          'Top-ten precision compares the fraction of available investigation slots used on real cases at the actual decision point.',
        ],
        ['Average score across all alerts', "This does not measure the top queue's quality."],
        ['Average text length of alerts', 'Length is not accuracy.'],
        ['Number of training epochs', 'Training duration does not measure operational yield.'],
      ],
    ],
    'Top-ten precision compares the fraction of available investigation slots used on real cases at the actual decision point.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html'],
  ),
  question(
    61,
    'responsible-ai',
    ['cards', 'transparency-boundary'],
    "An organization wants to explain a moderation decision without revealing another user's private report. What is the best balance?",
    [
      ['C'],
      [
        ["Show only the model's internal version number", 'That does not explain the decision.'],
        [
          "Publish the other user's full report by default",
          'This unnecessarily exposes personal data.',
        ],
        [
          'Give a decision-specific explanation and appeal path while withholding private third-party details',
          'Useful transparency can describe criteria, relevant evidence categories, limitations, and appeal rights without disclosing unrelated personal information.',
        ],
        ['Provide no reason or appeal at all', 'Privacy does not require total opacity.'],
      ],
    ],
    'Useful transparency can describe criteria, relevant evidence categories, limitations, and appeal rights without disclosing unrelated personal information.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html'],
  ),
  question(
    62,
    'responsible-ai',
    ['human', 'oversight-capacity'],
    'A clinical pilot calls itself human-reviewed, but reviewers receive 500 decisions per hour and cannot see source evidence. What is the most material gap?',
    [
      ['B'],
      [
        ['The model should use a more reassuring tone', 'Tone can increase overtrust.'],
        [
          'The review design does not enable informed intervention',
          'Meaningful oversight requires enough time, evidence, and authority to intervene before consequential action.',
        ],
        [
          'A model card alone will make review effective',
          'Documentation cannot supply missing review capacity.',
        ],
        ['There are too few generated words per decision', 'Length is not the constraint.'],
      ],
    ],
    'Meaningful oversight requires enough time, evidence, and authority to intervene before consequential action.',
    ['https://docs.aws.amazon.com/augmented-ai/latest/dg/what-is-a2i.html'],
  ),
  question(
    63,
    'ai-security',
    ['iam', 'retrieval-authorization'],
    'An employee can read an expense policy but not executive compensation records. Both are in a shared index. Where must enforcement occur to prevent unauthorized context from reaching the FM?',
    [
      ['B'],
      [
        ['After persisting every answer to a public cache', 'That can expose restricted content.'],
        [
          'Before retrieved content is placed into the model request',
          'The application or retrieval layer must enforce entitlements before assembling model context, not only after generation.',
        ],
        ["Only when generating the user's password", 'Passwords do not define document scope.'],
        ['Only when rendering citation links', 'Unauthorized text may already reach the FM.'],
      ],
    ],
    'The application or retrieval layer must enforce entitlements before assembling model context, not only after generation.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/security-iam.html'],
  ),
  question(
    64,
    'responsible-ai',
    ['evaluation', 'distributional-harm'],
    'A translation release improves the overall satisfaction score but worsens accessibility for a small language community. Which release decision best reflects responsible evaluation?',
    [
      ['B'],
      [
        ["Delete that language's feedback as an outlier", 'This removes relevant evidence.'],
        [
          'Investigate the subgroup regression and define a mitigation or scoped rollout',
          'Aggregate gains do not settle subgroup tradeoffs; measure the harm and mitigate or limit rollout for the affected use before declaring success.',
        ],
        [
          'Declare the new release worse on every language',
          'The evidence shows a specific regression.',
        ],
        ['Roll out universally because the mean increased', 'The mean hides subgroup harm.'],
      ],
    ],
    'Aggregate gains do not settle subgroup tradeoffs; measure the harm and mitigate or limit rollout for the affected use before declaring success.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    65,
    'ai-security',
    ['security', 'incident-response'],
    'A team discovers unauthorized documents in a production knowledge source. What should it do before restoring normal answers from that source?',
    [
      ['A'],
      [
        [
          'Restrict affected retrieval, investigate scope, and validate a corrected index',
          'Contain exposure, determine scope, and verify remediation of source and derived artifacts before returning them to service.',
        ],
        ['Delete audit evidence first', 'Evidence is needed to investigate scope.'],
        [
          'Keep serving the documents while only changing UI labels',
          'That does not contain exposure.',
        ],
        ['Raise temperature to hide exact quotations', 'Paraphrasing can still disclose content.'],
      ],
    ],
    'Contain exposure, determine scope, and verify remediation of source and derived artifacts before returning them to service.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/security.html'],
  ),
];
