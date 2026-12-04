import { question } from './aif-c01-exam-3-question';

export const aifC01Exam3Part1 = [
  question(
    1,
    'genai-fundamentals',
    ['model-selection', 'modalities'],
    'A product needs spoken replies but its preferred text generator accepts and returns only text. Its existing speech recognizer already handles user audio. What is the smallest missing capability?',
    [
      ['A'],
      [
        [
          'Text-to-speech after the generated answer',
          'It converts the text output into audio delivery.',
        ],
        [
          'Another speech recognizer after the answer',
          'Speech recognition consumes audio rather than producing it.',
        ],
        ['An image encoder before the generator', 'No images are involved.'],
        ['A wider text context window', 'More text capacity does not synthesize audio.'],
      ],
    ],
    'A multimodal product can compose specialized services without a single end-to-end multimodal model.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html'],
  ),
  question(
    2,
    'genai-fundamentals',
    ['synthetic-data', 'evaluation'],
    'A team creates synthetic customer conversations with the same model it will evaluate. Scores are high on that test set but low in production. What is the strongest next step?',
    [
      ['A'],
      [
        [
          'Validate against independently obtained representative real conversations with appropriate permissions',
          'An external distribution tests whether synthetic cases missed real behavior.',
        ],
        [
          'Train on all failed real cases and use them immediately as the final test',
          'This contaminates the evaluation.',
        ],
        [
          'Generate more conversations from the same prompt and report only that score',
          'This can reproduce the same blind spots.',
        ],
        [
          'Raise temperature in production until synthetic scores match',
          'This does not establish representativeness.',
        ],
      ],
    ],
    'Synthetic examples can complement evaluation, but they do not establish coverage of real users by themselves.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    3,
    'foundation-models',
    ['evaluation', 'rollout'],
    'A cheaper model passes offline tests. In a limited rollout it produces fewer accepted summaries despite a lower price per call. Which TWO production measurements help decide whether to expand?',
    [
      ['B', 'C'],
      [
        [
          'Only the number of models in the original shortlist',
          'Shortlist size is unrelated to rollout performance.',
        ],
        [
          'Acceptance rate by document type under comparable traffic',
          'This can reveal a hidden regression on a particular slice.',
        ],
        [
          'Accepted summaries per unit of total spend',
          'This compares cost against useful throughput.',
        ],
        [
          'Only the average length of rejected summaries',
          'This cannot establish the rate or cost of useful outcomes.',
        ],
        [
          "Only the vendor's advertised maximum token rate",
          'Maximum speed does not establish quality on this traffic.',
        ],
      ],
    ],
    'A rollout should verify both unit economics and how behavior varies across real workload segments.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    4,
    'ai-ml-fundamentals',
    ['classification', 'abstention'],
    'A triage system automatically handles high-confidence predictions and sends the rest to people. Which TWO measurements are needed to judge whether a stricter confidence cutoff helps operations?',
    [
      ['B', 'C'],
      [
        [
          'Only the number of model parameters',
          'Parameter count does not measure decisions or workload.',
        ],
        [
          'Error rate among automatically handled cases',
          'This tests quality of decisions left automated.',
        ],
        [
          'Fraction of cases routed to human review',
          'This captures the workload cost of abstention.',
        ],
        [
          'Only inference instance price without case volumes',
          'Unit price does not indicate human routing load.',
        ],
        [
          'Only accuracy on the original training set',
          'Training accuracy does not characterize the routing policy.',
        ],
      ],
    ],
    'Selective automation trades decision coverage against the reliability of the cases it handles.',
    ['https://docs.aws.amazon.com/machine-learning/latest/dg/binary-classification.html'],
  ),
  question(
    5,
    'ai-ml-fundamentals',
    ['experimentation', 'business-value'],
    "A support team first pilots AI routing with experienced agents only. Handling time falls relative to last month's all-agent average. What is the strongest next test of the claimed routing benefit?",
    [
      ['C'],
      [
        ['Attribute the entire change to routing', 'Multiple factors changed together.'],
        [
          'Compare only the quickest AI-routed case with the historical average',
          'Selecting an extreme exaggerates impact.',
        ],
        [
          'Randomize comparable cases between old and new routing during the same period and account for agent experience',
          'This reduces confounding by workforce mix and time.',
        ],
        [
          'Drop experience from the dashboard and repeat the same calculation',
          'Hiding a confounder does not remove it.',
        ],
      ],
    ],
    'An operational evaluation needs a comparable control to separate model impact from unrelated differences.',
    [
      'https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-operations-planning/splits-leakage.html',
    ],
  ),
  question(
    6,
    'ai-security',
    ['governance', 'data-residency'],
    'A company requires inference processing to remain in a single approved Region. A new cross-Region inference profile can route requests among several Regions. Which TWO checks are necessary before adopting it?',
    [
      ['B', 'D'],
      [
        [
          'Assume that encryption removes residency restrictions',
          'Encryption changes protection, not processing location.',
        ],
        [
          'Compare the routing scope against the approved boundary and choose another configuration if it exceeds it',
          'A multi-Region path may conflict with a single-Region requirement.',
        ],
        [
          "Check only the location of the user's browser",
          'The browser location does not determine service-side routing.',
        ],
        [
          'Identify all possible processing Regions for that profile',
          'The invocation endpoint alone does not define the complete processing footprint.',
        ],
        [
          'Assume that an in-Region log bucket proves in-Region inference',
          'Log storage and model execution are separate.',
        ],
      ],
    ],
    'Evaluate the full processing path, not only the API endpoint or the storage location.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html'],
  ),
  question(
    7,
    'genai-fundamentals',
    ['semantic-search', 'embeddings'],
    'Two short notices differ by one word: one permits a chemical, the other prohibits it. They are close in embedding space. What does this show?',
    [
      ['D'],
      [
        [
          'The embedding model must return identical coordinate values',
          'Close does not mean identical.',
        ],
        [
          'Cosine similarity is an authorization rule',
          'It ranks representations, not permissions.',
        ],
        ['The notices have equal legal effect', 'The negation changes the meaning of the rule.'],
        [
          'Semantic proximity is not proof of logical agreement',
          'Shared topic and vocabulary can dominate the vector similarity.',
        ],
      ],
    ],
    'Use similarity to find candidates and verify the actual decision-bearing text.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html'],
  ),
  question(
    8,
    'responsible-ai',
    ['responsible-ai', 'trade-offs'],
    'An assistant achieves a lower harmful-response rate after an update, but many more harmless requests in a minority dialect are blocked. Which launch criterion best captures both concerns?',
    [
      ['D'],
      [
        [
          'Ignore useful responses and maximize raw refusal rate',
          'Refusing everything would satisfy that objective.',
        ],
        [
          'Approve if no English harmful prompts pass',
          'That does not test benign minority-dialect requests.',
        ],
        [
          'Approve if overall blocked volume increases',
          'Volume says neither which content was blocked nor for whom.',
        ],
        [
          'Assess harmful misses and benign blocks by dialect against explicit acceptance thresholds',
          'This evaluates both harm prevention and unequal utility.',
        ],
      ],
    ],
    'Safety tuning should examine overblocking as well as missed harm across affected groups.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html'],
  ),
  question(
    9,
    'foundation-models',
    ['rag', 'retrieval-quality'],
    'A RAG assistant returns plausible but outdated rates. Both current and superseded rate sheets are indexed; their wording differs only in the numbers. Queries include an effective date. Which change most directly disambiguates the sources?',
    [
      ['D'],
      [
        [
          'Fine-tune the generator to write shorter answers',
          'Brevity does not select the applicable rate.',
        ],
        [
          'Strip date metadata to improve semantic similarity',
          'This removes the most reliable discriminator.',
        ],
        [
          'Increase semantic top-K without other changes',
          'More candidates may include more superseded rates.',
        ],
        [
          'Filter candidate chunks by validity dates before generation',
          'This excludes policies outside the requested period.',
        ],
      ],
    ],
    'When applicability is structured, constrain retrieval by that structure rather than relying solely on semantic rank.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html'],
  ),
  question(
    10,
    'ai-security',
    ['compliance', 'shared-responsibility'],
    'A company downloads a provider audit report from AWS Artifact. An executive concludes its AI application is now certified compliant. What evidence is still needed?',
    [
      ['C'],
      [
        [
          'Only a model benchmark score',
          'Prediction quality does not demonstrate control operation.',
        ],
        [
          'A second copy of the same AWS report',
          'Duplication does not assess the customer workload.',
        ],
        [
          "Evidence that the company's own configuration, data handling, and operating controls meet applicable requirements",
          'Provider evidence covers only its stated scope.',
        ],
        [
          'A longer retention period for all prompts regardless of policy',
          'Indiscriminate retention can violate requirements.',
        ],
      ],
    ],
    "A provider's attestation supports supplier due diligence but does not attest to every customer application.",
    ['https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html'],
  ),
  question(
    11,
    'ai-security',
    ['organizations', 'iam'],
    'An administrator adds an SCP that allows Bedrock operations, but a workload role has no identity-based grant and no other applicable grant. Why does invocation still fail?',
    [
      ['A'],
      [
        [
          'An SCP sets a ceiling; it does not grant permissions',
          'The caller still needs an applicable allow.',
        ],
        [
          'An SCP replaces every IAM policy with an administrator role',
          'It does not create identity privileges.',
        ],
        [
          'An allow in any SCP overrides every explicit deny',
          'Explicit denies are not overridden by a general allow.',
        ],
        ['Bedrock never evaluates role permissions', 'Bedrock APIs use AWS authorization.'],
      ],
    ],
    'Organization guardrails restrict possible access; account-level policies still need to authorize the workload.',
    ['https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html'],
  ),
  question(
    12,
    'foundation-models',
    ['model-evaluation', 'agreement'],
    "A model-based judge gives one vendor's verbose answers higher scores than equally correct concise answers. The business requires concise answers. What should the team do before adopting the judge?",
    [
      ['A'],
      [
        [
          'Calibrate the rubric and compare judge ratings with blinded expert ratings on both styles',
          'This tests whether the judge measures the business criterion.',
        ],
        ['Discard all concise examples', 'That removes the cases exposing the mismatch.'],
        [
          'Accept the ratings because all candidates used the same judge',
          'A common judge can still be systematically biased.',
        ],
        [
          'Expand every answer before judging and deploy original responses',
          'This evaluates a different artifact from production.',
        ],
      ],
    ],
    'Automated evaluation itself needs validation against representative human judgments.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    13,
    'genai-fundamentals',
    ['token-pricing', 'workload'],
    'A service cuts input tokens by 50% but output tokens stay fixed. Previously, input accounted for 20% of token charges and output for 80%. At unchanged rates and traffic, how much do total charges fall?',
    [
      ['B'],
      [
        ['40%', 'This halves the unchanged output share.'],
        ['10%', 'Halving the 20% input share saves 10% of the original total.'],
        ['50%', 'Only the input component was halved.'],
        ['20%', 'That would eliminate the entire input charge.'],
      ],
    ],
    "Weight a component's reduction by its share of total spend.",
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/count-tokens.html'],
  ),
  question(
    14,
    'foundation-models',
    ['rag', 'evaluation'],
    'Offline tests show the correct passage is retrieved for 96% of queries, but correct answers are returned only 63% of the time. Which experiment most directly isolates generation from retrieval?',
    [
      ['D'],
      [
        ['Change the embedding model and the prompt together', 'Two changes confound diagnosis.'],
        ['Evaluate only whether an index exists', 'Existence says nothing about the generator.'],
        [
          'Increase ingestion frequency and count documents',
          'Freshness is not the isolated variable in this test.',
        ],
        [
          'Supply verified supporting passages to the generator and score the resulting answers',
          'This controls evidence quality while testing answer synthesis.',
        ],
      ],
    ],
    'An oracle-context experiment helps distinguish failure to find evidence from failure to use it.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html'],
  ),
  question(
    15,
    'genai-fundamentals',
    ['evaluation', 'hallucinations'],
    'A model answers grounded questions accurately but also invents answers when the source has none. Which TWO test slices expose both sides of the desired behavior?',
    [
      ['C', 'E'],
      [
        ['Only questions copied verbatim from successful logs', 'This selects known successes.'],
        [
          'Questions scored solely by answer length',
          'Length does not test grounding or abstention.',
        ],
        [
          'Unanswerable questions with expected abstentions',
          'These test whether the system refuses unsupported answers.',
        ],
        [
          'Only prompts with no reference to the knowledge domain',
          'They cannot characterize useful in-domain answering.',
        ],
        [
          'Answerable questions with verified source evidence',
          'These test useful answers when evidence exists.',
        ],
      ],
    ],
    'An assistant should be evaluated on both answering and appropriately declining to answer.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    16,
    'ai-ml-fundamentals',
    ['sagemaker', 'capacity-planning'],
    'A synchronous model has enough capacity on average but breaches latency targets when requests arrive together. Single-request model execution time is within target. What experiment best tests whether serving capacity is the bottleneck?',
    [
      ['C'],
      [
        [
          'Retrain with more labels before measuring latency',
          'Labels address predictive quality, not serving contention.',
        ],
        [
          'Benchmark one request at a time for a longer period',
          'That misses concurrency and queueing.',
        ],
        [
          'Replay representative concurrent bursts and compare queueing and latency at different instance counts',
          'This tests the burst condition while varying serving capacity.',
        ],
        [
          'Compare model file sizes without serving traffic',
          'Size alone does not quantify burst behavior.',
        ],
      ],
    ],
    'Capacity planning should reproduce the arrival pattern, not merely match the average request rate.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html'],
  ),
  question(
    17,
    'responsible-ai',
    ['responsible-ai', 'human-oversight'],
    'Human reviewers approve almost every AI-generated denial within seconds. A separate audit finds frequent errors. Which TWO changes most directly test and improve meaningful oversight?',
    [
      ['C', 'D'],
      [
        [
          'Make approval the only available workflow action',
          'Reviewers could not correct the system.',
        ],
        [
          'Measure only the number of approvals per hour',
          'Throughput can reward superficial review.',
        ],
        [
          'Give reviewers time, source evidence, and authority to override',
          'These are conditions for substantive review.',
        ],
        [
          'Periodically compare reviewers with independent blinded expert decisions',
          'This identifies rubber-stamping and missed errors.',
        ],
        [
          'Hide all evidence so the recommendation looks simpler',
          'Reviewers need evidence to challenge a decision.',
        ],
      ],
    ],
    'A human in the workflow is not an effective safeguard unless review quality and override authority are real.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    18,
    'foundation-models',
    ['customization', 'model-selection'],
    'A legal assistant must use a stable memo style and cite statutes revised daily. Prompt examples have not met the style target. Which TWO interventions address these separate requirements?',
    [
      ['A', 'C'],
      [
        [
          'Evaluate supervised customization on approved memo examples for style',
          'Labeled examples target consistent behavior.',
        ],
        [
          'Freeze the statute index after training',
          'A frozen index cannot represent later revisions.',
        ],
        [
          'Retrieve current authoritative statute passages when answering',
          'External evidence can be updated as laws change.',
        ],
        [
          'Fine-tune nightly on unlabeled statutes as the sole freshness mechanism',
          'Weights are not a reliable versioned citation source.',
        ],
        [
          'Increase temperature until citations look diverse',
          'Variety is not current legal evidence.',
        ],
      ],
    ],
    'Behavioral adaptation and access to current facts can be addressed independently and combined.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html'],
  ),
  question(
    19,
    'foundation-models',
    ['embeddings', 'index-migration'],
    'An application is migrating to a better embedding model and must keep search available. Which deployment sequence best supports reliable comparison and rollback?',
    [
      ['D'],
      [
        [
          'Replace query embeddings first and evaluate only vector dimensions',
          'Matching dimensions do not make spaces compatible.',
        ],
        [
          'Delete the existing index before measuring the new model',
          'This removes the fallback and creates avoidable downtime.',
        ],
        [
          'Overwrite random portions of the live index while continuing to query with the old model',
          'The live search would mix incompatible representations.',
        ],
        [
          'Build a separate new index, validate it with matching query embeddings, then switch traffic',
          'The original compatible index remains usable until cutover succeeds.',
        ],
      ],
    ],
    'Treat the encoder and its indexed vectors as a compatible deployment unit.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html'],
  ),
  question(
    20,
    'ai-security',
    ['kms', 'availability'],
    'A team plans to delete a customer-managed KMS key after copying encrypted training objects into an archive without re-encrypting them. What is the key risk?',
    [
      ['C'],
      [
        [
          'Archiving automatically converts the objects to plaintext',
          'Changing storage location or class does not guarantee decryption.',
        ],
        [
          'An S3 version ID can substitute for the deleted key',
          'Version identity does not decrypt ciphertext.',
        ],
        [
          'The archive may become unreadable if it still relies on the deleted key',
          'The data remains ciphertext without a usable decryption key.',
        ],
        [
          'Deleting a KMS key deletes only IAM role names',
          'It removes key material needed for decryption.',
        ],
      ],
    ],
    'Map key dependencies and verify recoverable copies under a retained key before removing a key.',
    ['https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html'],
  ),
  question(
    21,
    'foundation-models',
    ['bedrock', 'batch-inference'],
    'A batch job summarizes independent records, and downstream systems must match results to the original records even if processing order differs. What should the application preserve?',
    [
      ['B'],
      [
        ['Only the output array position', 'Order is not a safe identity contract here.'],
        [
          'A stable record identifier with each request and result',
          'This allows reliable correlation independent of order.',
        ],
        [
          'The shared model identifier as the only join key',
          'Every record can use the same model.',
        ],
        ["Only each response's token count", 'Many records can have the same count.'],
      ],
    ],
    'Use explicit correlation identifiers when consuming asynchronous bulk inference results.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html'],
  ),
  question(
    22,
    'genai-fundamentals',
    ['multimodal', 'grounding'],
    'A photo-caption model reads a handwritten label incorrectly. A second model summarizes its caption perfectly yet repeats the wrong name. What is the most informative diagnostic?',
    [
      ['D'],
      [
        [
          'Count the number of image pixels alone',
          'Resolution by itself does not locate the pipeline failure.',
        ],
        [
          'Evaluate only whether the two models agree',
          'Agreement can preserve the upstream error.',
        ],
        [
          "Increase the text summarizer's context length",
          'The wrong caption is already present in full.',
        ],
        [
          'Evaluate visual extraction against the image separately from summarization against the caption',
          'This separates an upstream perception error from downstream text fidelity.',
        ],
      ],
    ],
    'In a chained system, fidelity to an intermediate representation is not the same as fidelity to the original source.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html'],
  ),
];
