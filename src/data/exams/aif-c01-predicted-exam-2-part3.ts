import { question } from './aif-c01-predicted-exam-2-question';

export const aifC01PredictedExam2Part3 = [
  question(
    45,
    'ai-security',
    ['security', 'document-intake'],
    'An internal assistant ingests policy PDFs. Which measures limit damage from inaccurate or unauthorized source changes? (Select TWO.)',
    [
      ['B', 'D'],
      [
        ['Permit anonymous overwrites for faster updates', 'This eliminates source control.'],
        [
          'Restrict who can modify the source collection',
          'Source access control limits who can change the corpus, while provenance and review help verify what gets indexed.',
        ],
        ['Suppress all revision history', 'This makes unauthorized changes harder to trace.'],
        [
          'Review source provenance and approved revisions before indexing',
          'Source access control limits who can change the corpus, while provenance and review help verify what gets indexed.',
        ],
        ['Trust any document that calls itself official', 'Self-description is not provenance.'],
      ],
    ],
    'Source access control limits who can change the corpus, while provenance and review help verify what gets indexed.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/security.html'],
  ),
  question(
    46,
    'foundation-models',
    ['rag', 'citation-review'],
    'An assistant provides citations for a multi-claim paragraph. Which tests determine whether citations actually support the response? (Select TWO.)',
    [
      ['A', 'B'],
      [
        [
          'Check for material factual claims with no supporting reference',
          'Citation quality depends on whether the cited evidence entails the claims and whether important claims are covered.',
        ],
        [
          'Check the cited passage against the claim it accompanies',
          'Citation quality depends on whether the cited evidence entails the claims and whether important claims are covered.',
        ],
        ['Accept any link to the same web domain', 'A domain match does not establish support.'],
        ['Hide passages from evaluators', 'That prevents verification.'],
        [
          'Use the number of citations as sole proof',
          'Many irrelevant citations can still be wrong.',
        ],
      ],
    ],
    'Citation quality depends on whether the cited evidence entails the claims and whether important claims are covered.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html'],
  ),
  question(
    47,
    'foundation-models',
    ['guard', 'word-filter'],
    'A brand prohibits six exact promotional phrases regardless of context. Which Guardrails feature most directly captures the explicit list?',
    [
      ['A'],
      [
        [
          'A custom word filter',
          'A custom word filter is appropriate for matching specific prohibited words or phrases.',
        ],
        ['A grounding threshold', 'Grounding tests source support.'],
        ['An action group', 'Action groups expose operations rather than lexical policies.'],
        ['Token streaming', 'Streaming is a delivery mode.'],
      ],
    ],
    'A custom word filter is appropriate for matching specific prohibited words or phrases.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html'],
  ),
  question(
    48,
    'ai-ml-fundamentals',
    ['ml', 'data-quality'],
    'A shipment dataset stores mass in mixed units and has duplicated events from retried uploads. Which preprocessing actions directly address these issues? (Select TWO.)',
    [
      ['B', 'E'],
      [
        ['Scale duplicated records up further', 'That increases the duplicate bias.'],
        [
          'Convert mass values to a documented common unit',
          'Consistent units make values comparable; deduplication stops retried events from receiving unintended extra weight.',
        ],
        ['Drop every large mass automatically', 'Large values might be legitimate.'],
        ['Tune a temperature parameter', 'Generation sampling is unrelated to input quality.'],
        [
          'Identify and deduplicate retried events by a reliable event key',
          'Consistent units make values comparable; deduplication stops retried events from receiving unintended extra weight.',
        ],
      ],
    ],
    'Consistent units make values comparable; deduplication stops retried events from receiving unintended extra weight.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html'],
  ),
  question(
    49,
    'genai-fundamentals',
    ['model', 'small-model'],
    "A small model and a large model both satisfy a routing task's quality threshold. The small model is cheaper and faster in measured trials. Which choice best fits a cost-sensitive router?",
    [
      ['D'],
      [
        ['Always deploy the largest model', 'Parameter count is not the business objective.'],
        ['Discard the quality benchmark', 'The threshold is an essential constraint.'],
        ['Train a new model from scratch before deployment', 'There is no demonstrated need.'],
        [
          'Deploy the smaller model and monitor quality',
          'Once required quality is met, measured latency and cost favor the smaller model for this bounded use case.',
        ],
      ],
    ],
    'Once required quality is met, measured latency and cost favor the smaller model for this bounded use case.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html'],
  ),
  question(
    50,
    'ai-ml-fundamentals',
    ['metrics', 'imbalance'],
    'Only one shipment in 200 is lost. A classifier that always predicts arrival is 99.5% accurate. What does this result show?',
    [
      ['B'],
      [
        ['The test set must be corrupted', 'Class imbalance explains the result.'],
        [
          'Accuracy alone hides complete failure on the rare class',
          'A majority-class prediction can achieve high accuracy with zero ability to find lost shipments.',
        ],
        ['The model detects almost all losses', 'It never predicts loss.'],
        [
          'The model is necessarily well calibrated',
          'Accuracy alone does not establish probability calibration.',
        ],
      ],
    ],
    'A majority-class prediction can achieve high accuracy with zero ability to find lost shipments.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality.html'],
  ),
  question(
    51,
    'ai-security',
    ['s3', 'source-permissions'],
    'A Bedrock knowledge base ingestion role needs to read a dedicated S3 prefix. Which permission scope is most appropriate?',
    [
      ['A'],
      [
        [
          'Required list and read access scoped to the source bucket and prefix',
          'Grant the service role only necessary bucket listing and object reads for the configured source rather than broad write or account administration.',
        ],
        [
          'Unrestricted S3 write access across the account',
          'Ingestion does not require arbitrary modification.',
        ],
        ['Public-read access on the entire bucket', 'Public exposure is unnecessary.'],
        ['AdministratorAccess on the developer account', 'This far exceeds source-reading needs.'],
      ],
    ],
    'Grant the service role only necessary bucket listing and object reads for the configured source rather than broad write or account administration.',
    ['https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html'],
  ),
  question(
    52,
    'ai-ml-fundamentals',
    ['metrics', 'recall'],
    'A wildlife detector misses many nesting birds. Biologists ask what fraction of all confirmed nests it found. Which metric should they report?',
    [
      ['A'],
      [
        [
          'Recall',
          'Recall is true positives divided by all actual positives, including missed nests.',
        ],
        ['Average inference latency', 'Latency does not count missed nests.'],
        ['Specificity', 'Specificity concerns actual negatives.'],
        ['Precision', 'Precision uses all reported nests as its denominator.'],
      ],
    ],
    'Recall is true positives divided by all actual positives, including missed nests.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality.html'],
  ),
  question(
    53,
    'ai-security',
    ['iam', 'temporary-credentials'],
    'A developer proposes embedding long-lived AWS access keys in a summarization worker on EC2. What is the preferred alternative?',
    [
      ['B'],
      [
        ['Use one permanent key across all environments', 'That expands the impact of compromise.'],
        [
          'Attach a least-privilege IAM role to the instance',
          'An EC2 instance role supplies temporary credentials without hard-coding long-lived secrets.',
        ],
        ['Put the keys in version control', 'This creates lasting exposure.'],
        ['Put the keys in a system prompt', 'That exposes credentials to the model.'],
      ],
    ],
    'An EC2 instance role supplies temporary credentials without hard-coding long-lived secrets.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/security-iam.html'],
  ),
  question(
    54,
    'ai-ml-fundamentals',
    ['nlp', 'entities'],
    'Editors need named people, places, and organizations identified in plain-text press releases. Which managed capability fits?',
    [
      ['D'],
      [
        ['Amazon Polly voices', 'They produce synthesized audio.'],
        ['Amazon Transcribe speaker labeling', 'It partitions audio speakers.'],
        ['Amazon Textract table extraction', 'It extracts document structure.'],
        [
          'Amazon Comprehend entity detection',
          'Named entity recognition marks spans and entity types in text.',
        ],
      ],
    ],
    'Named entity recognition marks spans and entity types in text.',
    ['https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html'],
  ),
  question(
    55,
    'foundation-models',
    ['ground', 'relevance'],
    'An answer accurately quotes the supplied source about vacation but the user asked about parental leave. What quality dimension failed?',
    [
      ['A'],
      [
        [
          'Relevance to the query',
          "An answer may be supported by its source yet irrelevant to the user's query.",
        ],
        [
          'Grounding solely because the quote is accurate',
          'An accurate quote may be grounded while missing the question.',
        ],
        ['Tokenization validity', 'Valid tokens can form irrelevant answers.'],
        ['Encryption at rest', 'Storage encryption does not decide relevance.'],
      ],
    ],
    "An answer may be supported by its source yet irrelevant to the user's query.",
    [
      'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html',
    ],
  ),
  question(
    56,
    'genai-fundamentals',
    ['prompt', 'audience'],
    'One briefing must be suitable for first-time volunteers rather than specialists. Which prompt change is most directly aligned?',
    [
      ['C'],
      [
        ['Remove the goal from the prompt', 'Less context makes the desired tone less clear.'],
        [
          'Increase maximum length without other guidance',
          'Length does not specify accessibility.',
        ],
        [
          'Specify the audience and ask for plain language with defined terms',
          'Specifying audience, vocabulary, and purpose gives the model concrete constraints for the target reader.',
        ],
        ['Add an unrelated example in legal jargon', 'It demonstrates the wrong style.'],
      ],
    ],
    'Specifying audience, vocabulary, and purpose gives the model concrete constraints for the target reader.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
  question(
    57,
    'genai-fundamentals',
    ['evaluation', 'pilot'],
    'A call-center assistant is entering a pilot. Which measurements jointly cover usefulness and economic viability? (Select TWO.)',
    [
      ['B', 'D'],
      [
        ['Prompt length alone as a satisfaction score', 'Length does not establish satisfaction.'],
        [
          'Fraction of cases resolved correctly with assistance',
          'A task-level success rate measures benefit; cost per successful case accounts for spend and failed interactions.',
        ],
        [
          'Alphabetical order of intent labels as productivity',
          'Ordering is not a business outcome.',
        ],
        [
          'Total inference cost per correctly resolved case',
          'A task-level success rate measures benefit; cost per successful case accounts for spend and failed interactions.',
        ],
        ['Number of model names considered as ROI', 'Inventory size does not measure returns.'],
      ],
    ],
    'A task-level success rate measures benefit; cost per successful case accounts for spend and failed interactions.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    58,
    'genai-fundamentals',
    ['distill', 'teacher-student'],
    "A team uses a capable teacher model's outputs to train a smaller model on customer support intents. What technique is this?",
    [
      ['C'],
      [
        ['Inference streaming', 'Streaming changes how responses are delivered.'],
        [
          'Retrieval indexing',
          'Indexing stores searchable content rather than training a student.',
        ],
        [
          'Model distillation',
          'Knowledge distillation transfers task behavior from a teacher to a student model.',
        ],
        ['Prompt caching', 'Caching reuses prefix computation.'],
      ],
    ],
    'Knowledge distillation transfers task behavior from a teacher to a student model.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html'],
  ),
  question(
    59,
    'genai-fundamentals',
    ['sampling', 'stop-sequences'],
    'A generative script repeatedly writes a second dialogue turn after the intended answer. The first turn always ends with a known delimiter. Which parameter can help?',
    [
      ['D'],
      [
        ['An embedding model revision', 'The issue concerns text generation.'],
        ['A larger batch size', 'Batch size does not mark the end of a turn.'],
        ['A longer context window', 'Capacity alone does not stop continuation.'],
        [
          'A stop sequence matching the turn delimiter',
          'A supported stop sequence ends generation upon the designated sequence instead of relying on an arbitrary length.',
        ],
      ],
    ],
    'A supported stop sequence ends generation upon the designated sequence instead of relying on an arbitrary length.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html'],
  ),
  question(
    60,
    'foundation-models',
    ['prompt', 'system-role'],
    "An app must provide persistent behavior instructions distinct from a customer's request on a supported Converse model. Where should it put them?",
    [
      ['D'],
      [
        ['In the output token count', 'A length is not an instruction.'],
        ['In the user ID field', 'Identity fields are not behavior instructions.'],
        ['In a billing tag only', 'Billing metadata is not model context.'],
        [
          'In the system prompt',
          'The system instruction channel conveys application-level behavior separately from user message content.',
        ],
      ],
    ],
    'The system instruction channel conveys application-level behavior separately from user message content.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
  question(
    61,
    'foundation-models',
    ['retrieval', 'hybrid-search'],
    'Engineers search supported vector storage for both part numbers and descriptions such as “fan rattles.” Which search mode can combine lexical and semantic signals?',
    [
      ['D'],
      [
        [
          'Temperature-only ranking',
          'Temperature controls generation rather than document matching.',
        ],
        ['Random passage sampling', 'It uses neither signal.'],
        ['Alphabetical document sorting', 'It ignores query relevance.'],
        [
          'Hybrid search where supported',
          'Hybrid search can combine keyword and vector matching, covering exact identifiers as well as paraphrases.',
        ],
      ],
    ],
    'Hybrid search can combine keyword and vector matching, covering exact identifiers as well as paraphrases.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html'],
  ),
  question(
    62,
    'ai-security',
    ['guard', 'policy-vs-iam'],
    'A team wants to prevent users from invoking an unapproved FM even if they bypass its chat UI. Which control addresses that requirement?',
    [
      ['B'],
      [
        [
          "Add a refusal sentence to the approved model's prompt",
          'That cannot govern a direct call to another model.',
        ],
        [
          'Restrict invocation permissions for the unapproved model',
          'AWS authorization policies control direct API access; guardrail text policies are not a substitute for invocation permissions.',
        ],
        ['Hide the model from a dropdown only', 'UI visibility is not authorization.'],
        ['Reduce the chat history limit', 'History limits do not restrict model IDs.'],
      ],
    ],
    'AWS authorization policies control direct API access; guardrail text policies are not a substitute for invocation permissions.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html'],
  ),
  question(
    63,
    'foundation-models',
    ['throughput', 'capacity'],
    'A service has predictable sustained traffic, and a supported model offers Bedrock Provisioned Throughput. What is the primary reason to evaluate it?',
    [
      ['B'],
      [
        ['Automatically improve factuality', 'Throughput is a serving characteristic.'],
        [
          'Reserve dedicated model processing capacity for the workload',
          "Provisioned Throughput allocates model capacity for more predictable throughput; it does not change the model's knowledge.",
        ],
        ["Refresh the model's training cutoff", 'Capacity is not new knowledge.'],
        [
          'Generate vector metadata for every customer',
          'Capacity allocation does not enrich data.',
        ],
      ],
    ],
    "Provisioned Throughput allocates model capacity for more predictable throughput; it does not change the model's knowledge.",
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html'],
  ),
  question(
    64,
    'responsible-ai',
    ['cards', 'limitations'],
    'An FM is evaluated only on English emails. A product lead plans to advertise “validated for every language.” What is the responsible response?',
    [
      ['A'],
      [
        [
          'Limit the claim to tested languages and evaluate new ones',
          'Claims should match available evidence, and additional language evaluation is needed before extending the validated scope.',
        ],
        [
          'Treat machine translation as proof of quality',
          'Translated tests still require appropriate review.',
        ],
        [
          'Remove evaluation details from documentation',
          'Concealing scope does not support the claim.',
        ],
        [
          'Claim universal support because the model can emit other scripts',
          'Producing text is not validation.',
        ],
      ],
    ],
    'Claims should match available evidence, and additional language evaluation is needed before extending the validated scope.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html'],
  ),
  question(
    65,
    'genai-fundamentals',
    ['custom', 'adaptation-cost'],
    'A team wants the cheapest reversible way to test a new summary format tomorrow, without changing model weights. What should it try first?',
    [
      ['A'],
      [
        [
          'Prompt engineering with format examples',
          'Prompt iteration changes instructions at invocation time without incurring a training job.',
        ],
        ['Continued pretraining', 'It changes weights and requires training.'],
        ['Training a foundation model from scratch', 'This is far more expensive.'],
        ['Building a custom tokenizer first', 'The format can be tested without doing so.'],
      ],
    ],
    'Prompt iteration changes instructions at invocation time without incurring a training job.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html'],
  ),
];
