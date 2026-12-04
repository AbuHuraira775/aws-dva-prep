import { question } from './aif-c01-predicted-exam-2-question';

export const aifC01PredictedExam2Part1 = [
  question(
    1,
    'responsible-ai',
    ['cards', 'explainability'],
    'A credit union must explain which measured inputs influenced a prediction. Which capability is most relevant?',
    [
      ['B'],
      [
        ['A raw model checksum', 'It identifies the artifact, not feature influence.'],
        [
          'Feature attribution using SageMaker Clarify',
          'Feature attribution estimates the contribution of inputs to a prediction without claiming causation.',
        ],
        ['An output length limit', 'This controls generated length.'],
        ['Increasing instance size', 'Compute capacity is unrelated to explanation.'],
      ],
    ],
    'Feature attribution estimates the contribution of inputs to a prediction without claiming causation.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html'],
  ),
  question(
    2,
    'responsible-ai',
    ['human', 'automation-bias'],
    'Reviewers approve nearly all generated safety summaries without comparing source reports. Which change most directly counters automation bias?',
    [
      ['A'],
      [
        [
          'Show source evidence and require reviewers to verify critical claims',
          'Requiring evidence checks for material claims makes review substantive instead of a rubber stamp.',
        ],
        ["Increase the assistant's confidence language", 'This may strengthen overreliance.'],
        ['Hide model errors from training sessions', 'Reviewers need to recognize failure modes.'],
        ['Make approval the only available action', 'Reviewers need to reject or correct drafts.'],
      ],
    ],
    'Requiring evidence checks for material claims makes review substantive instead of a rubber stamp.',
    ['https://docs.aws.amazon.com/augmented-ai/latest/dg/what-is-a2i.html'],
  ),
  question(
    3,
    'ai-security',
    ['logs', 'access-review'],
    'A regulated team retains model invocation logs for troubleshooting. Which controls best protect the resulting sensitive dataset? (Select TWO.)',
    [
      ['A', 'E'],
      [
        [
          'Limit log access to authorized operational roles',
          'Sensitive logs require restricted authorized access and a bounded retention lifecycle, independent of serving permissions.',
        ],
        [
          'Allow every inference user to browse every transcript',
          'Invocation rights do not imply log-reading rights.',
        ],
        ['Post all payloads to a shared public dashboard', 'This exposes sensitive material.'],
        ['Treat logging as anonymization', 'Logging copies data; it does not de-identify it.'],
        [
          'Apply a retention and disposal policy matching the data classification',
          'Sensitive logs require restricted authorized access and a bounded retention lifecycle, independent of serving permissions.',
        ],
      ],
    ],
    'Sensitive logs require restricted authorized access and a bounded retention lifecycle, independent of serving permissions.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html'],
  ),
  question(
    4,
    'responsible-ai',
    ['fair', 'inclusive-data'],
    'A visual inspection app will be used under both dim warehouse lighting and bright outdoor light. Which measures improve robustness for both populations of images? (Select TWO.)',
    [
      ['A', 'C'],
      [
        [
          'Report defect detection performance separately by lighting condition',
          'Data collection and disaggregated evaluation must cover both deployment conditions.',
        ],
        ['Test only in the easiest environment', 'This hides differences.'],
        [
          'Include representative labeled samples from both lighting conditions',
          'Data collection and disaggregated evaluation must cover both deployment conditions.',
        ],
        ['Apply one enhancement only to passing examples', 'That biases evaluation.'],
        [
          'Replace evaluation labels with image brightness',
          'Brightness is not defect ground truth.',
        ],
      ],
    ],
    'Data collection and disaggregated evaluation must cover both deployment conditions.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-fairness-and-explainability.html'],
  ),
  question(
    5,
    'genai-fundamentals',
    ['embeddings', 'representation'],
    'A team stores a numeric vector per product description for similarity search. What should it expect the vector to represent?',
    [
      ['D'],
      [
        [
          'A reversible encryption of the description',
          'Embeddings are not a secure encryption scheme.',
        ],
        ['An authoritative product identifier', 'Similar products may have similar vectors.'],
        ['An alphabetically sorted word list', 'Dense vectors are not word lists.'],
        [
          'A learned representation of semantic features',
          'Embedding dimensions collectively encode features useful for comparing meaning; they are not a human-readable summary.',
        ],
      ],
    ],
    'Embedding dimensions collectively encode features useful for comparing meaning; they are not a human-readable summary.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html'],
  ),
  question(
    6,
    'foundation-models',
    ['embeddings', 'compatible-space'],
    'A developer wants to query an existing semantic index using a different embedding model with the same vector length. What must be verified?',
    [
      ['D'],
      [
        ['Only that document titles match', 'Titles do not establish vector compatibility.'],
        ['Only that the models share a provider', 'One provider can train incompatible encoders.'],
        ['Only that both vectors are stored as bytes', 'Serialization is insufficient.'],
        [
          'Queries and documents are embedded in a compatible space',
          'Equal dimensions do not imply aligned semantic coordinate spaces; using a consistent model for documents and queries avoids invalid comparisons.',
        ],
      ],
    ],
    'Equal dimensions do not imply aligned semantic coordinate spaces; using a consistent model for documents and queries avoids invalid comparisons.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html'],
  ),
  question(
    7,
    'foundation-models',
    ['prompts', 'variables'],
    'A sales team maintains one approved email template and varies customer name and product each call. What Prompt Management mechanism avoids separate prompt copies?',
    [
      ['D'],
      [
        ['One customized model per customer', 'That is unnecessary for substitution.'],
        ['One tokenizer per product', 'Tokenizers do not manage prompt templates.'],
        ['One guardrail per name', 'Guardrails are not template slots.'],
        [
          'Template variables',
          'Input variables parameterize an approved template at invocation time.',
        ],
      ],
    ],
    'Input variables parameterize an approved template at invocation time.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html'],
  ),
  question(
    8,
    'genai-fundamentals',
    ['sampling', 'top-p'],
    'A storyteller limits sampling to the smallest token set whose cumulative probability reaches a threshold. Which inference parameter is being adjusted?',
    [
      ['C'],
      [
        ['Top-k', 'Top-k limits the number of candidates rather than cumulative mass.'],
        ['Embedding dimension', 'This determines vector size.'],
        [
          'Top-p',
          'Top-p, or nucleus sampling, selects a variable-size candidate set by cumulative probability.',
        ],
        ['Maximum output tokens', 'This limits response length.'],
      ],
    ],
    'Top-p, or nucleus sampling, selects a variable-size candidate set by cumulative probability.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html'],
  ),
  question(
    9,
    'foundation-models',
    ['agents', 'approval'],
    'A purchasing assistant can place orders as well as suggest items. Which measures directly reduce accidental purchases without disabling suggestions? (Select TWO.)',
    [
      ['B', 'D'],
      [
        [
          'Treat model-generated order IDs as payment approval',
          'Generated text is not authorization.',
        ],
        [
          'Require confirmation of the exact order before submission',
          'Separate read and write authority, and obtain confirmation of consequential details before committing an order.',
        ],
        [
          'Merge recommendations and purchases into an indistinguishable action',
          'This makes mistakes harder to prevent.',
        ],
        [
          'Restrict write actions to the authorized purchasing scope',
          'Separate read and write authority, and obtain confirmation of consequential details before committing an order.',
        ],
        [
          'Use higher temperature for the final order',
          'More variation does not protect transactions.',
        ],
      ],
    ],
    'Separate read and write authority, and obtain confirmation of consequential details before committing an order.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html'],
  ),
  question(
    10,
    'foundation-models',
    ['rag', 'ingestion'],
    'An S3-backed knowledge base answers from a superseded FAQ after its source file was replaced. What should the operator check first?',
    [
      ['A'],
      [
        [
          'Whether a successful ingestion sync processed the updated file',
          'A data source sync processes changed source material into the knowledge base index.',
        ],
        ['Whether the FM was pretrained overnight', 'Document updates do not require pretraining.'],
        [
          'Whether embeddings are displayed to the user',
          'Displaying vectors does not update them.',
        ],
        ['Whether the chat font was refreshed', 'The browser font does not control retrieval.'],
      ],
    ],
    'A data source sync processes changed source material into the knowledge base index.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html'],
  ),
  question(
    11,
    'ai-security',
    ['protect', 'deletion'],
    'A customer deletes a source record and expects the assistant to forget all copies. Which follow-up is most important?',
    [
      ['B'],
      [
        ['Rename the customer in the UI', 'Renaming does not implement deletion.'],
        [
          'Verify deletion propagation to indexes and retained copies under policy',
          'Deletion must account for derived stores such as indexed chunks and any retained logs according to the applicable policy.',
        ],
        ['Change the model temperature', 'That does not remove stored content.'],
        ['Delete only the on-screen answer', 'The source-derived copies remain.'],
      ],
    ],
    'Deletion must account for derived stores such as indexed chunks and any retained logs according to the applicable policy.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html'],
  ),
  question(
    12,
    'genai-fundamentals',
    ['tokens', 'context-window'],
    'A model rejects a prompt containing an entire quarterly archive even though the expected answer is one sentence. What limit is most relevant?',
    [
      ['D'],
      [
        ['Number of approved human reviewers', 'This is unrelated to request size.'],
        ['Dashboard refresh rate', 'The rejection occurs at model invocation.'],
        ['Vector index capacity', 'The archive was passed directly to inference.'],
        [
          'Model context window',
          'The input and planned output must fit the applicable context limits, independent of how brief the desired answer is.',
        ],
      ],
    ],
    'The input and planned output must fit the applicable context limits, independent of how brief the desired answer is.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html'],
  ),
  question(
    13,
    'genai-fundamentals',
    ['fm', 'training-cutoff'],
    "A general model answers last month's election question incorrectly without tools. Which limitation is most relevant?",
    [
      ['B'],
      [
        [
          'The result must be absent from every data source',
          'External authoritative sources may have it.',
        ],
        [
          'Static training knowledge may predate the result',
          "A pretrained model's internal knowledge is not a live news feed and need not include recent events.",
        ],
        ['Longer answers always refresh training data', 'Generation does not update weights.'],
        ['Models cannot process place names', 'The issue is freshness, not place recognition.'],
      ],
    ],
    "A pretrained model's internal knowledge is not a live news feed and need not include recent events.",
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html'],
  ),
  question(
    14,
    'foundation-models',
    ['pii', 'custom-pattern'],
    'An organization uses a distinctive internal case ID format not covered by standard PII types. It wants a guardrail to mask matching text. What should it configure?',
    [
      ['D'],
      [
        [
          'A topical description of customer support',
          'A topic definition does not precisely match identifier syntax.',
        ],
        ['A maximum completion length', 'Length does not detect IDs.'],
        ['A larger vector index', 'An index is not a redaction rule.'],
        [
          'A custom regex sensitive information filter with anonymization',
          'Sensitive information filters support custom regular expressions for recognizable organization-specific formats.',
        ],
      ],
    ],
    'Sensitive information filters support custom regular expressions for recognizable organization-specific formats.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html'],
  ),
  question(
    15,
    'foundation-models',
    ['agents', 'knowledge-vs-actions'],
    'A bot must explain warranty terms and submit approved service requests. Which architecture cleanly separates these capabilities?',
    [
      ['B'],
      [
        [
          'Use the action group as a vector database',
          'Actions and content retrieval serve different purposes.',
        ],
        [
          'Use a knowledge base for terms and an action group for submissions',
          'Retrieval supplies documentary knowledge; a controlled action integration performs a real business operation.',
        ],
        [
          'Generate a confirmation number without calling the backend',
          'That does not create a service request.',
        ],
        ['Use only a PDF of the submission API', 'A reference cannot execute a request.'],
      ],
    ],
    'Retrieval supplies documentary knowledge; a controlled action integration performs a real business operation.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html'],
  ),
  question(
    16,
    'responsible-ai',
    ['human', 'feedback'],
    'Citizens flag misleading municipal chatbot answers. Which program elements make feedback actionable rather than cosmetic? (Select TWO.)',
    [
      ['C', 'D'],
      [
        [
          'Automatically treat every report as ground truth',
          'Reported issues require verification.',
        ],
        ['Count reports but never review examples', 'Counting alone will not correct mistakes.'],
        [
          'Add confirmed failure cases to subsequent evaluations',
          'A reviewed correction process and regression tests turn reports into accountable improvements.',
        ],
        [
          'Assign an owner to triage and resolve reports',
          'A reviewed correction process and regression tests turn reports into accountable improvements.',
        ],
        [
          'Delete reports before identifying recurring patterns',
          'This prevents learning from failures.',
        ],
      ],
    ],
    'A reviewed correction process and regression tests turn reports into accountable improvements.',
    ['https://docs.aws.amazon.com/augmented-ai/latest/dg/what-is-a2i.html'],
  ),
  question(
    17,
    'ai-security',
    ['trail', 'events-vs-content'],
    'A compliance analyst has CloudTrail management events but no model invocation payload logs. Which claim is justified?',
    [
      ['A'],
      [
        [
          'Recorded management calls can be attributed without reconstructing all prompt text',
          "Management audit records can establish recorded configuration activity but are not a transcript of every user's prompt and answer.",
        ],
        ['Every private document is now public', 'Logging status does not establish disclosure.'],
        [
          'CloudTrail necessarily stores every generated paragraph',
          'Management events are not prompt-response logging.',
        ],
        ['No audit evidence exists at all', 'Management events still provide evidence.'],
      ],
    ],
    "Management audit records can establish recorded configuration activity but are not a transcript of every user's prompt and answer.",
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html'],
  ),
  question(
    18,
    'foundation-models',
    ['chunks', 'overlap'],
    'A splitter cuts a two-sentence definition at a chunk boundary, so neither returned passage contains the complete definition. What targeted change should be evaluated?',
    [
      ['C'],
      [
        ['Drop every other sentence', 'This removes context.'],
        [
          'Increase maximum response length only',
          'Longer output cannot supply missing source text.',
        ],
        [
          'Introduce and evaluate overlap between adjacent chunks',
          'Moderate overlap can preserve neighboring context across boundaries, though it may increase redundancy.',
        ],
        ['Turn off the text parser', 'Parsing is still necessary.'],
      ],
    ],
    'Moderate overlap can preserve neighboring context across boundaries, though it may increase redundancy.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html'],
  ),
  question(
    19,
    'ai-ml-fundamentals',
    ['ml', 'model-selection'],
    'A team compares five demand models on a validation set and chooses the best. Which data should estimate final generalization?',
    [
      ['D'],
      [
        ["The best model's own training set", 'Training performance can be optimistic.'],
        ['Only records with the lowest residuals', 'This biases the estimate toward successes.'],
        ['The validation set used for all choices', 'Selection can adapt to its noise.'],
        [
          'An independent test set',
          'A separate untouched test set avoids reporting performance on data that influenced model selection.',
        ],
      ],
    ],
    'A separate untouched test set avoids reporting performance on data that influenced model selection.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html'],
  ),
  question(
    20,
    'ai-ml-fundamentals',
    ['ml', 'learning-paradigms'],
    'A simulator lets a warehouse robot try routes and assigns rewards for timely deliveries minus collisions. What distinguishes this training method?',
    [
      ['D'],
      [
        ['Grouping similar shelves', 'Clustering does not optimize the delivery policy.'],
        ['Retrieving fixed routes from a manual', 'Retrieval does not learn from outcomes.'],
        [
          'Predicting human route labels for every step',
          'The stated feedback is a reward, not a labeled action.',
        ],
        [
          'Learning a policy from rewards',
          'Reinforcement learning uses reward feedback to learn a policy for sequential decisions.',
        ],
      ],
    ],
    'Reinforcement learning uses reward feedback to learn a policy for sequential decisions.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html'],
  ),
  question(
    21,
    'foundation-models',
    ['custom', 'domain-language'],
    'A provider has a large unlabeled corpus of specialist maintenance prose and wants a supported model to learn its terminology through further training. Which approach uses this corpus without input-output labels?',
    [
      ['C'],
      [
        ['A model invocation log', 'Logging does not teach terminology.'],
        [
          'Few-shot prompting exclusively',
          'It does not train on the whole corpus or update weights.',
        ],
        [
          'Continued pretraining',
          'Continued pretraining updates weights on domain text; supervised instruction tuning normally needs paired examples.',
        ],
        ['A query-time metadata filter', 'Filtering retrieval is not training.'],
      ],
    ],
    'Continued pretraining updates weights on domain text; supervised instruction tuning normally needs paired examples.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html'],
  ),
  question(
    22,
    'genai-fundamentals',
    ['prompt', 'negative-instructions'],
    "An instruction “don't be verbose” produces inconsistent briefings. Which revision gives the most testable requirement?",
    [
      ['D'],
      [
        ['Ignore all format guidance', 'This removes the desired constraint.'],
        ['Think about brevity', 'This does not specify a visible result.'],
        ['Be better', 'This has no measurable criterion.'],
        [
          'Write exactly three bullets, each covering one decision',
          'A positive, observable output constraint is easier to follow and evaluate than an ambiguous prohibition.',
        ],
      ],
    ],
    'A positive, observable output constraint is easier to follow and evaluate than an ambiguous prohibition.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
];
