import { question } from './aif-c01-predicted-exam-1-question';

export const aifC01PredictedExam1Part1 = [
  question(
    1,
    'genai-fundamentals',
    ['tokens', 'billing'],
    'Two prompts contain the same number of characters but incur different input token counts. What is the likely reason?',
    [
      ['A'],
      [
        [
          'The sequences split differently under the tokenizer',
          'Tokenizers encode subword units and punctuation; character counts need not map one-to-one to tokens.',
        ],
        ['Each document is a single token', 'Documents usually contain many tokens.'],
        ['Characters always equal tokens', 'Token boundaries vary.'],
        [
          'Cost depends only on output length',
          'Many inference offerings charge for input tokens too.',
        ],
      ],
    ],
    'Tokenizers encode subword units and punctuation; character counts need not map one-to-one to tokens.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html'],
  ),
  question(
    2,
    'genai-fundamentals',
    ['stream', 'perceived-latency'],
    'A typing assistant can tolerate the same total generation time but wants readers to see useful text sooner. Which change fits?',
    [
      ['A'],
      [
        [
          'Stream generated output to the client',
          'Streaming delivers partial output before the full response is complete.',
        ],
        ['Increase the maximum answer length', 'This may increase completion time.'],
        ['Wait for the entire answer before rendering', 'This hides early tokens.'],
        ['Build a larger vector index', 'Index size does not expose partial generation.'],
      ],
    ],
    'Streaming delivers partial output before the full response is complete.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference-api.html'],
  ),
  question(
    3,
    'ai-security',
    ['kms', 'key-control'],
    'A security policy requires customer-controlled encryption keys for a supported AI resource. What should the team configure?',
    [
      ['A'],
      [
        [
          'A customer managed AWS KMS key with scoped key permissions',
          'A customer managed KMS key lets the customer set key policies and manage the key lifecycle for supported resources.',
        ],
        ['Base64 encoding of prompt strings', 'Encoding is not encryption.'],
        ['A denylist of sensitive topics', 'Topic filtering is not key management.'],
        ['A longer access token lifetime', 'Credential lifetime does not encrypt data.'],
      ],
    ],
    'A customer managed KMS key lets the customer set key policies and manage the key lifecycle for supported resources.',
    ['https://docs.aws.amazon.com/kms/latest/developerguide/overview.html'],
  ),
  question(
    4,
    'ai-ml-fundamentals',
    ['ml', 'overfit'],
    "A learner's training error keeps falling while validation error starts climbing. Which intervention directly targets this pattern?",
    [
      ['D'],
      [
        ['Train until training error reaches zero', 'This may worsen generalization.'],
        ['Report only training error', 'Changing the report does not fix overfitting.'],
        ['Move validation records into training', 'This removes an independent check.'],
        [
          'Use validation-based early stopping',
          'Stopping at the best validation checkpoint limits fitting of training-specific noise.',
        ],
      ],
    ],
    'Stopping at the best validation checkpoint limits fitting of training-specific noise.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html'],
  ),
  question(
    5,
    'ai-security',
    ['iam', 'tenant-isolation'],
    "A hosted assistant searches tenant-specific manuals. Which choices enforce isolation beyond the model's instructions? (Select TWO.)",
    [
      ['C', 'E'],
      [
        [
          'Accept tenant IDs solely from free-form user prompts',
          'Users do not grant themselves authorization.',
        ],
        ['Present all manuals and hide citations', 'Hiding sources is not isolation.'],
        [
          'Restrict retrieval to documents authorized for that tenant',
          'Authorization must be derived from trusted identity and applied before the model receives source content.',
        ],
        [
          'Rely exclusively on a polite refusal template',
          'The model could still receive unauthorized data.',
        ],
        [
          'Derive the tenant from authenticated application identity',
          'Authorization must be derived from trusted identity and applied before the model receives source content.',
        ],
      ],
    ],
    'Authorization must be derived from trusted identity and applied before the model receives source content.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/security-iam.html'],
  ),
  question(
    6,
    'ai-security',
    ['private', 'networking'],
    'A workload in a VPC must call Bedrock Runtime without traversing the public internet. Which network integration should it use?',
    [
      ['A'],
      [
        [
          'An interface endpoint for Bedrock Runtime',
          'An interface VPC endpoint using AWS PrivateLink provides private service connectivity.',
        ],
        ['A larger subnet mask', 'Address capacity does not provide private service access.'],
        [
          'A public NAT gateway alone',
          'NAT alone does not make the destination a private service endpoint.',
        ],
        ['A model card', 'Documentation is not connectivity.'],
      ],
    ],
    'An interface VPC endpoint using AWS PrivateLink provides private service connectivity.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html'],
  ),
  question(
    7,
    'foundation-models',
    ['prompt', 'structured-output'],
    'An FM extracts invoice fields into JSON consumed by another service. Which measures improve reliability at the integration boundary? (Select TWO.)',
    [
      ['A', 'E'],
      [
        [
          'Give the expected keys and value types in the prompt',
          'A stated contract guides generation, and application validation prevents malformed or invalid results from silently propagating.',
        ],
        ['Rely on a low temperature as a parser', 'Sampling controls do not validate schemas.'],
        [
          'Treat syntactically valid text as a paid invoice',
          'Text alone does not confirm payment or fields.',
        ],
        ['Discard the original invoice immediately', 'This makes checking extraction harder.'],
        [
          'Validate output against the schema before use',
          'A stated contract guides generation, and application validation prevents malformed or invalid results from silently propagating.',
        ],
      ],
    ],
    'A stated contract guides generation, and application validation prevents malformed or invalid results from silently propagating.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
  question(
    8,
    'ai-security',
    ['security', 'shared-responsibility'],
    'A company uses managed Bedrock inference and assumes AWS will decide which employees may read its HR knowledge base. Who owns this business access decision?',
    [
      ['A'],
      [
        [
          'The customer operating the HR application',
          'AWS secures managed infrastructure; the customer must define and enforce access to its application data.',
        ],
        [
          'The model determines entitlements from wording',
          'Generation is not an access authority.',
        ],
        ['Every employee with network reach', 'Reachability does not imply authorization.'],
        [
          'The embedding provider for every query',
          'Embedding providers do not own HR entitlements.',
        ],
      ],
    ],
    'AWS secures managed infrastructure; the customer must define and enforce access to its application data.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/security.html'],
  ),
  question(
    9,
    'genai-fundamentals',
    ['conversation', 'context'],
    'A chat service sends only the latest user utterance to a stateless inference call. Why does “use the second one” fail?',
    [
      ['B'],
      [
        ['Temperature must exceed one', 'Sampling cannot restore absent history.'],
        [
          'The caller must supply relevant prior turns',
          'The request omits the earlier list that gives the reference its meaning.',
        ],
        ['The response must be streamed', 'Streaming changes delivery, not context.'],
        ['The FM must be retrained after every turn', 'Request context is sufficient.'],
      ],
    ],
    'The request omits the earlier list that gives the reference its meaning.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html'],
  ),
  question(
    10,
    'foundation-models',
    ['prompt', 'zero-shot'],
    'An analyst wants to try mapping ticket text to three named categories without labeled examples or training. What is the simplest first experiment?',
    [
      ['B'],
      [
        ['Run a fine-tuning job immediately', 'Fine-tuning needs training data.'],
        [
          'Specify the classes and output contract in the prompt',
          'An explicit task, allowed labels, and output format permit a zero-shot trial before collecting examples.',
        ],
        [
          'Create an independent vector index per ticket',
          'That adds infrastructure without defining the task.',
        ],
        ['Randomize the category definitions', 'Unstable definitions make results inconsistent.'],
      ],
    ],
    'An explicit task, allowed labels, and output format permit a zero-shot trial before collecting examples.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
  question(
    11,
    'genai-fundamentals',
    ['prompt', 'few-shot'],
    "A librarian's prompt includes three catalog descriptions paired with preferred subject headings before a new description. Which technique is this?",
    [
      ['A'],
      [
        [
          'Few-shot prompting',
          'Example input-output pairs in the request demonstrate the task without updating model weights.',
        ],
        ['Reinforcement learning', 'No reward-based training loop is described.'],
        ['Zero-shot prompting', 'Examples are present.'],
        ['Continued pretraining', 'That updates weights using a corpus.'],
      ],
    ],
    'Example input-output pairs in the request demonstrate the task without updating model weights.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
  question(
    12,
    'foundation-models',
    ['guard', 'denied-topics'],
    'A tutoring service allows general financial literacy but must decline personalized investment recommendations. What Bedrock Guardrails control best expresses this boundary?',
    [
      ['D'],
      [
        ['Remove output limits', 'Longer answers are not safer.'],
        ['Block every occurrence of “money”', 'This also blocks permitted education.'],
        ['Use a higher temperature', 'Sampling is not a topic policy.'],
        [
          'Define personalized investment advice as a denied topic',
          'A denied topic with a definition and examples captures a semantic subject boundary rather than a fixed word list.',
        ],
      ],
    ],
    'A denied topic with a definition and examples captures a semantic subject boundary rather than a fixed word list.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html'],
  ),
  question(
    13,
    'ai-security',
    ['trail', 'audit'],
    'An auditor asks which role changed a Bedrock guardrail and when. Which evidence source should the team consult first?',
    [
      ['C'],
      [
        ['The current guardrail name alone', 'Current state does not establish change history.'],
        ['A vector similarity score', 'Search scores are not an audit trail.'],
        [
          'AWS CloudTrail events',
          'CloudTrail records management API activity and caller identity, which can attribute configuration changes.',
        ],
        [
          "A model's token probability distribution",
          'Probabilities do not identify administrators.',
        ],
      ],
    ],
    'CloudTrail records management API activity and caller identity, which can attribute configuration changes.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html'],
  ),
  question(
    14,
    'ai-security',
    ['protect', 'minimization'],
    'A sentiment classifier needs feedback text but not account numbers. Which controls reduce unnecessary exposure? (Select TWO.)',
    [
      ['A', 'C'],
      [
        [
          'Strip account numbers before submitting feedback',
          'Removing unnecessary identifiers before inference and restricting retained copies both reduce exposure across the data lifecycle.',
        ],
        ['Return all raw comments to every user', 'This expands exposure.'],
        [
          'Restrict access to any retained feedback',
          'Removing unnecessary identifiers before inference and restricting retained copies both reduce exposure across the data lifecycle.',
        ],
        ['Keep indefinite debug copies by default', 'Unbounded retention increases exposure.'],
        ['Put account numbers in the system prompt instead', 'They would still be submitted.'],
      ],
    ],
    'Removing unnecessary identifiers before inference and restricting retained copies both reduce exposure across the data lifecycle.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html'],
  ),
  question(
    15,
    'responsible-ai',
    ['fm', 'provenance'],
    'A designer wants to train on illustrations collected online. What must be established before including them in a commercial dataset?',
    [
      ['C'],
      [
        ['Whether a crawler can download them', 'Access is not a license.'],
        ['Whether the model can memorize them', 'Memorization is not authorization.'],
        [
          'Rights and permitted uses for the illustrations',
          'Public visibility is not permission; provenance and applicable licenses determine authorized use.',
        ],
        ['Whether all files have the same resolution', 'Resolution does not convey rights.'],
      ],
    ],
    'Public visibility is not permission; provenance and applicable licenses determine authorized use.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html'],
  ),
  question(
    16,
    'genai-fundamentals',
    ['cache', 'shared-prefix'],
    'Many requests to a supported Bedrock model begin with the same long rubric and end with different essays. What should the team investigate to reduce repeated prefix processing?',
    [
      ['A'],
      [
        [
          'Prompt caching at the shared rubric boundary',
          "Prompt caching can reuse eligible shared prefix computation without caching each essay's final grade.",
        ],
        ['Fine-tuning separately per essay', 'This increases work and changes the task.'],
        ['Caching one grade for all essays', 'The essay affects the result.'],
        ['Making every rubric unique', 'That eliminates shared-prefix reuse.'],
      ],
    ],
    "Prompt caching can reuse eligible shared prefix computation without caching each essay's final grade.",
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html'],
  ),
  question(
    17,
    'ai-security',
    ['iam', 'least-privilege'],
    "An internal summarizer only invokes one approved Bedrock model. Which authorization design best limits its application's permissions?",
    [
      ['A'],
      [
        [
          'Grant only required invocation permissions on approved resources',
          'A scoped runtime role grants the inference actions and resources needed without unrelated administration rights.',
        ],
        ['Attach administrator access', 'This grants unrelated capabilities.'],
        [
          "Share a developer's personal credentials",
          'Shared credentials weaken attribution and control.',
        ],
        [
          'Give the app permission to change IAM policies',
          'The summarizer does not administer access.',
        ],
      ],
    ],
    'A scoped runtime role grants the inference actions and resources needed without unrelated administration rights.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/security-iam.html'],
  ),
  question(
    18,
    'ai-ml-fundamentals',
    ['ml', 'split'],
    'Several images of each antique appear in a valuation dataset. Which choices yield a more credible evaluation of performance on unseen antiques? (Select TWO.)',
    [
      ['B', 'E'],
      [
        ['Split individual photos independently', 'Near-identical views may cross splits.'],
        [
          'Reserve test objects until model selection is complete',
          "Keeping an object's views together prevents memorization across splits, while untouched test objects support a final estimate.",
        ],
        ['Tune against test errors each epoch', 'That adapts the model to the test data.'],
        ['Duplicate rare photos into every split', 'Shared copies inflate measured performance.'],
        [
          'Keep all views of each object in one split',
          "Keeping an object's views together prevents memorization across splits, while untouched test objects support a final estimate.",
        ],
      ],
    ],
    "Keeping an object's views together prevents memorization across splits, while untouched test objects support a final estimate.",
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html'],
  ),
  question(
    19,
    'genai-fundamentals',
    ['batch', 'asynchronous'],
    'A team categorizes a backlog of 300,000 blurbs with no interactive deadline. Which Bedrock inference mode is designed for this pattern on supported models?',
    [
      ['C'],
      [
        [
          'A knowledge base sync',
          'Synchronization indexes content, not arbitrary classification jobs.',
        ],
        [
          'A single endless chat conversation',
          'This mixes independent items and consumes context.',
        ],
        [
          'Batch inference',
          'Batch inference processes many independent requests asynchronously without requiring an interactive session per item.',
        ],
        ['Token streaming to a UI', 'Nobody is waiting for partial output.'],
      ],
    ],
    'Batch inference processes many independent requests asynchronously without requiring an interactive session per item.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html'],
  ),
  question(
    20,
    'foundation-models',
    ['prompts', 'versions'],
    'Two product teams inadvertently use different revisions of their shared underwriting summary prompt. Which Bedrock capability supports controlled reuse?',
    [
      ['B'],
      [
        [
          'Knowledge base ingestion logs',
          'These track document ingestion rather than template releases.',
        ],
        [
          'Versioned prompts in Prompt Management',
          'Prompt Management supports storing and versioning prompts so callers can refer to a reviewed revision.',
        ],
        ['Random sampling seeds', 'Seeds do not identify a template.'],
        ['CloudWatch billing alarms', 'Alarms do not store prompt revisions.'],
      ],
    ],
    'Prompt Management supports storing and versioning prompts so callers can refer to a reviewed revision.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html'],
  ),
  question(
    21,
    'ai-ml-fundamentals',
    ['ml', 'leakage'],
    'A claims model scores new submissions. Its best training feature is the final payout entered after adjudication. Why exclude it?',
    [
      ['D'],
      [
        ['It reduces storage costs', 'Storage is not the validity issue.'],
        ['It has a numeric type', 'Numeric inputs are valid.'],
        ['It requires normalization', 'Rescaling cannot make future information available.'],
        [
          'It leaks the outcome into training',
          'Payout is unavailable when the prediction must be made, so validation using it leaks future information.',
        ],
      ],
    ],
    'Payout is unavailable when the prediction must be made, so validation using it leaks future information.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html'],
  ),
  question(
    22,
    'foundation-models',
    ['rerank', 'relevance'],
    'Initial retrieval finds twenty plausible safety paragraphs. Only a few can fit the prompt. Which step can prioritize query-specific relevance among the candidates?',
    [
      ['D'],
      [
        ['Rebuild the FM tokenizer', 'Tokenization does not rank the passages for this query.'],
        ['Sample five passages uniformly', 'Random selection ignores relevance.'],
        ['Encrypt the vector index again', 'Encryption is not a relevance score.'],
        [
          'Rerank candidate passages',
          'A reranking model reorders retrieved candidates by how well each fits the particular query.',
        ],
      ],
    ],
    'A reranking model reorders retrieved candidates by how well each fits the particular query.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html'],
  ),
];
