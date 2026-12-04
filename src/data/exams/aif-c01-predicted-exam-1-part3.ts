import { question } from './aif-c01-predicted-exam-1-question';

export const aifC01PredictedExam1Part3 = [
  question(
    45,
    'ai-ml-fundamentals',
    ['ocr', 'forms'],
    'A clinic needs the entries associated with printed field names on scanned registration forms. Which AWS capability directly extracts those relationships?',
    [
      ['B'],
      [
        ['Amazon Translate terminology', 'Terminology controls translations.'],
        [
          'Amazon Textract forms analysis',
          'Textract forms analysis extracts key-value pairs, not just independent lines of text.',
        ],
        ['Amazon Polly synthesis', 'Polly produces speech.'],
        ['Amazon Transcribe diarization', 'Diarization separates voices.'],
      ],
    ],
    'Textract forms analysis extracts key-value pairs, not just independent lines of text.',
    ['https://docs.aws.amazon.com/textract/latest/dg/what-is.html'],
  ),
  question(
    46,
    'ai-security',
    ['logs', 'retention'],
    'A new diagnostic setting writes raw model prompts to a log destination. Prompts can include employee complaints. What should governance assess first?',
    [
      ['D'],
      [
        ['Whether the model has more parameters', 'Model size does not secure logs.'],
        ['Whether the response is streamed', 'Streaming does not set log retention.'],
        ['Whether prompts have correct punctuation', 'Grammar is unrelated to confidentiality.'],
        [
          'Whether raw capture is needed and how logs will be protected and expired',
          'Invocation logging can create another sensitive copy that requires justified collection, access restrictions, and retention controls.',
        ],
      ],
    ],
    'Invocation logging can create another sensitive copy that requires justified collection, access restrictions, and retention controls.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html'],
  ),
  question(
    47,
    'responsible-ai',
    ['human', 'oversight'],
    'A document assistant proposes denial letters for housing assistance. Which release design best preserves accountability for adverse decisions?',
    [
      ['C'],
      [
        [
          'Use a longer system prompt as the sole reviewer',
          'A prompt is not accountable judgment.',
        ],
        ['Ask the applicant to discover errors after denial', 'This shifts the burden downstream.'],
        [
          'Require an authorized reviewer before issuing a denial',
          'A qualified decision maker should inspect evidence and own consequential decisions before letters are issued.',
        ],
        ['Send denials automatically if prose sounds confident', 'Fluency is not evidence.'],
      ],
    ],
    'A qualified decision maker should inspect evidence and own consequential decisions before letters are issued.',
    ['https://docs.aws.amazon.com/augmented-ai/latest/dg/what-is-a2i.html'],
  ),
  question(
    48,
    'genai-fundamentals',
    ['sampling', 'temperature'],
    'An editor wants markedly different slogans from repeated runs of the same brief. Which change most directly encourages variation?',
    [
      ['D'],
      [
        ['Increase the embedding dimension', 'Embedding size does not control decoding.'],
        ['Lower the output limit to one token', 'This prevents useful slogans.'],
        ['Set top-k to one', 'This constrains the model to the most likely token.'],
        [
          'Raise temperature within the supported range',
          'Higher temperature flattens the next-token distribution, increasing sampling diversity.',
        ],
      ],
    ],
    'Higher temperature flattens the next-token distribution, increasing sampling diversity.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html'],
  ),
  question(
    49,
    'foundation-models',
    ['retrieval', 'citations'],
    'A compliance researcher wants the original passage behind an answer from a Bedrock knowledge base. Which response detail should the application expose?',
    [
      ['A'],
      [
        [
          'Citations with retrieved source references',
          'RetrieveAndGenerate citations associate generated answer segments with retrieved references for inspection.',
        ],
        ['The sampling seed alone', 'A seed does not identify evidence.'],
        ['The HTTP status code alone', 'Success says nothing about evidence.'],
        ["The model's parameter count", 'This cannot locate a source passage.'],
      ],
    ],
    'RetrieveAndGenerate citations associate generated answer segments with retrieved references for inspection.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html'],
  ),
  question(
    50,
    'foundation-models',
    ['pii', 'masking'],
    'A permitted workflow should continue while obscuring recognized email addresses in text handled by a guardrail. Which action suits the requirement?',
    [
      ['A'],
      [
        [
          'Anonymize the email entity type',
          'Anonymization masks detected sensitive information rather than blocking the whole interaction.',
        ],
        ['Enable citation display', 'Citations are not a redaction mechanism.'],
        ['Block all messages containing email', 'This violates the requirement to continue.'],
        ['Raise the maximum response length', 'Length does not hide addresses.'],
      ],
    ],
    'Anonymization masks detected sensitive information rather than blocking the whole interaction.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html'],
  ),
  question(
    51,
    'responsible-ai',
    ['evaluation', 'accessibility'],
    'A voice assistant is being piloted for users with speech differences. Which actions make its assessment more inclusive? (Select TWO.)',
    [
      ['B', 'D'],
      [
        [
          'Use average response length as the only target',
          'It does not capture successful access.',
        ],
        [
          'Test a usable text alternative when speech recognition fails',
          'Evaluation should reflect intended users, and an accessible fallback should prevent exclusion when recognition fails.',
        ],
        [
          'Discard incomplete interactions from all metrics',
          'Failures may be the strongest signal of exclusion.',
        ],
        [
          'Recruit users with varied speech patterns for testing',
          'Evaluation should reflect intended users, and an accessible fallback should prevent exclusion when recognition fails.',
        ],
        ["Test only on the engineering team's voices", 'This narrows representation.'],
      ],
    ],
    'Evaluation should reflect intended users, and an accessible fallback should prevent exclusion when recognition fails.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    52,
    'responsible-ai',
    ['human', 'recourse'],
    'An automated eligibility recommendation can be wrong even after fairness testing. What user-facing feature most directly supports recourse?',
    [
      ['C'],
      [
        ['A larger logo on the notice', 'Branding does not allow appeal.'],
        ['A longer delay before notification', 'Delay supplies no corrective process.'],
        [
          'A way to challenge the result and request human review',
          'Recourse needs a reachable channel for contesting an outcome and correcting errors.',
        ],
        ['A hidden internal leaderboard', 'Users cannot use it to contest decisions.'],
      ],
    ],
    'Recourse needs a reachable channel for contesting an outcome and correcting errors.',
    ['https://docs.aws.amazon.com/augmented-ai/latest/dg/what-is-a2i.html'],
  ),
  question(
    53,
    'responsible-ai',
    ['fair', 'bias-mitigation'],
    'A historical training set underrepresents part-time employees in leadership roles. Which steps directly address the risk of reproducing that pattern? (Select TWO.)',
    [
      ['B', 'D'],
      [
        ['Select the fastest model without outcome checks', 'Speed says nothing about fairness.'],
        [
          'Examine group representation and label-generation practices',
          'Understanding representation and checking outcomes by group help reveal whether historical decisions have become a harmful signal.',
        ],
        ['Erase the evaluation set after training', 'That prevents independent checks.'],
        [
          'Evaluate outcomes by relevant cohort after mitigation',
          'Understanding representation and checking outcomes by group help reveal whether historical decisions have become a harmful signal.',
        ],
        [
          'Assume omitting employment status removes every proxy',
          'Correlated variables can remain.',
        ],
      ],
    ],
    'Understanding representation and checking outcomes by group help reveal whether historical decisions have become a harmful signal.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-fairness-and-explainability.html'],
  ),
  question(
    54,
    'responsible-ai',
    ['cards', 'disclosure'],
    'A company gives customers an FM-powered translator for informal chat, not legal contracts. Which disclosure best supports informed use?',
    [
      ['C'],
      [
        ['Publish only the product name', 'A name conveys no limitations.'],
        ['Promise accuracy for all legal terms', 'The use case is unvalidated.'],
        [
          'Describe tested uses, limitations, and when to seek review',
          'An intended-use statement plus known limits lets users judge when qualified review is needed.',
        ],
        [
          'Hide the distinction between machine and human translation',
          'That undermines transparency.',
        ],
      ],
    ],
    'An intended-use statement plus known limits lets users judge when qualified review is needed.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html'],
  ),
  question(
    55,
    'foundation-models',
    ['evaluation', 'human-rating'],
    'A poetry assistant must respect rhythm and tone. Exact string matches penalize good alternatives. Which evaluation better measures the goal?',
    [
      ['D'],
      [
        ['Use retrieval latency only', 'Latency does not measure poetry quality.'],
        ['Compare character counts only', 'Equal length does not imply equal tone.'],
        ['Require identical word order', 'Many valid poems differ in wording.'],
        [
          'Blind human ratings against a rhythm and tone rubric',
          'Qualified reviewers can apply a defined rubric to subjective properties that exact matching misses.',
        ],
      ],
    ],
    'Qualified reviewers can apply a defined rubric to subjective properties that exact matching misses.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    56,
    'foundation-models',
    ['flows', 'workflow'],
    'An editor specifies a fixed sequence: summarize, check a condition, then send one of two prompts. Which Bedrock feature directly represents this as connected steps?',
    [
      ['A'],
      [
        [
          'Bedrock Flows',
          'Bedrock Flows connects prompt and logic nodes into predefined workflows.',
        ],
        ['A text embedding alone', 'A vector cannot execute branching logic.'],
        ['A single denied topic', 'A topic filter does not implement the sequence.'],
        ['An S3 storage class', 'Storage tiers do not orchestrate prompts.'],
      ],
    ],
    'Bedrock Flows connects prompt and logic nodes into predefined workflows.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html'],
  ),
  question(
    57,
    'genai-fundamentals',
    ['evaluation', 'business-value'],
    'A pilot saves time drafting release notes, but reviewers often rewrite inaccurate claims. Which KPI best captures practical productivity?',
    [
      ['B'],
      [
        ['Input vocabulary size', 'Vocabulary is unrelated to approval time.'],
        [
          'Median staff time from draft request to approved note',
          'Total time through approval includes the editing work that raw generation speed hides.',
        ],
        ['Number of possible model providers', 'Provider count does not measure completed work.'],
        ['Generated words per second only', 'This excludes corrections.'],
      ],
    ],
    'Total time through approval includes the editing work that raw generation speed hides.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    58,
    'foundation-models',
    ['custom', 'style'],
    "Hundreds of editor-approved input/rewrite pairs capture a publication's distinctive tone. Prompt examples have plateaued. What changes a supported model's behavior using these pairs?",
    [
      ['C'],
      [
        ['Add a network endpoint', 'Networking does not train a model.'],
        ['Index only the publication dates', 'Dates do not teach rewriting behavior.'],
        [
          'Supervised fine-tuning',
          'Supervised fine-tuning learns task-specific behavior from paired examples, unlike retrieval of background facts.',
        ],
        ['Enable streaming', 'Streaming affects delivery timing.'],
      ],
    ],
    'Supervised fine-tuning learns task-specific behavior from paired examples, unlike retrieval of background facts.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html'],
  ),
  question(
    59,
    'ai-ml-fundamentals',
    ['features', 'feature-serving'],
    'A lending team needs low-latency feature lookups for applications and a feature history for training. Which Feature Store capabilities map to those needs? (Select TWO.)',
    [
      ['B', 'D'],
      [
        ['Inference recommendations for training records', 'They guide serving configuration.'],
        [
          'Offline store for historical training data',
          'An online store serves current low-latency lookups; an offline store retains historical records for analysis and training.',
        ],
        ['Model Registry for row-level feature history', 'The registry tracks model versions.'],
        [
          'Online store for live lookups',
          'An online store serves current low-latency lookups; an offline store retains historical records for analysis and training.',
        ],
        ['Ground Truth for live lookups', 'Ground Truth manages labeling.'],
      ],
    ],
    'An online store serves current low-latency lookups; an offline store retains historical records for analysis and training.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html'],
  ),
  question(
    60,
    'genai-fundamentals',
    ['sampling', 'length'],
    'Generated museum captions stop mid-sentence exactly at the configured response limit. What should the developer inspect first?',
    [
      ['D'],
      [
        ['Training batch size', 'This is not a request-time response limit.'],
        ['Embedding similarity threshold', 'This governs retrieval, not output truncation.'],
        ['Tokenizer vocabulary ordering', 'Vocabulary order does not impose this cap.'],
        [
          'Maximum output tokens',
          'The maximum output token setting can truncate a response even when its meaning is incomplete.',
        ],
      ],
    ],
    'The maximum output token setting can truncate a response even when its meaning is incomplete.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html'],
  ),
  question(
    61,
    'ai-ml-fundamentals',
    ['drift', 'input-drift'],
    'After a retailer expands to a new country, the mix of order currencies changes. Fraud outcomes arrive weeks later. What can be detected immediately?',
    [
      ['D'],
      [
        ['Proof of discrimination', 'A distribution shift alone does not establish harm.'],
        ['A measured drop in fraud recall', 'Recall requires known fraud outcomes.'],
        ['A measured rise in precision', 'Precision also requires labels.'],
        [
          'A shift in the input distribution',
          'Input distributions are observable at inference time; quality metrics that depend on fraud labels must wait.',
        ],
      ],
    ],
    'Input distributions are observable at inference time; quality metrics that depend on fraud labels must wait.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html'],
  ),
  question(
    62,
    'responsible-ai',
    ['cards', 'traceability'],
    "A governance lead wants one record explaining a model's purpose, evaluation findings, limitations, and responsible owner. What should the team maintain?",
    [
      ['D'],
      [
        ['An unannotated loss curve', 'The curve omits purpose and ownership.'],
        ['A list of instance IP addresses', 'Network inventory is not model documentation.'],
        ['Only a model filename', 'Names do not explain limitations.'],
        [
          'A versioned model card',
          'A model card documents intended use and evaluation context so stakeholders can interpret deployment decisions.',
        ],
      ],
    ],
    'A model card documents intended use and evaluation context so stakeholders can interpret deployment decisions.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html'],
  ),
  question(
    63,
    'ai-ml-fundamentals',
    ['ml', 'regression'],
    "A cold store records the actual electricity consumed by each shipment. What should a model predict to estimate next week's kWh per shipment?",
    [
      ['C'],
      [
        ['A binary label', 'Two categories cannot express arbitrary kWh.'],
        ['A generated equipment manual', 'Text is not the target variable.'],
        [
          'A continuous value',
          'The target is a measured quantity, so the task is supervised regression.',
        ],
        ['A cluster ID', 'Clusters identify groups, not measured energy.'],
      ],
    ],
    'The target is a measured quantity, so the task is supervised regression.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html'],
  ),
  question(
    64,
    'genai-fundamentals',
    ['model', 'selection'],
    'A nonprofit needs a model for generating Spanish audio descriptions from approved text. What should it establish before comparing per-request prices? (Select TWO.)',
    [
      ['C', 'D'],
      [
        [
          'Whether the model has the largest parameter count',
          'Size does not ensure the required capability.',
        ],
        ['Whether it emits image embeddings', 'The deliverable is speech.'],
        [
          'Whether the model accepts text and produces speech',
          'Required input/output modalities and quality on representative Spanish material determine whether a candidate can do the job.',
        ],
        [
          'Whether native reviewers find representative Spanish outputs intelligible',
          'Required input/output modalities and quality on representative Spanish material determine whether a candidate can do the job.',
        ],
        ['Whether it is the newest catalog entry', 'Release date is not a suitability test.'],
      ],
    ],
    'Required input/output modalities and quality on representative Spanish material determine whether a candidate can do the job.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html'],
  ),
  question(
    65,
    'foundation-models',
    ['agents', 'action-group'],
    'A Bedrock agent understands “reschedule my pickup,” but has no way to modify bookings. Which integration supplies the business operation?',
    [
      ['B'],
      [
        ['A larger embedding vector', 'An embedding does not modify a booking.'],
        [
          'An action group backed by the booking operation',
          'An action group describes available operations and enables execution via configured fulfillment or application handling.',
        ],
        ['A static FAQ chunk', 'Documentation cannot perform the transaction.'],
        ['A topic denial rule', 'A guardrail policy is not a booking backend.'],
      ],
    ],
    'An action group describes available operations and enables execution via configured fulfillment or application handling.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html'],
  ),
];
