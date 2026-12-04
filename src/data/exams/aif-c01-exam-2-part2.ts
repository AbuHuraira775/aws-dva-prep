import { question } from './aif-c01-exam-2-question';

export const aifC01Exam2Part2 = [
  question(
    23,
    'ai-security',
    ['s3', 'versioning'],
    'A data curator accidentally overwrites a training object. The team wants an S3 feature to retain previous revisions of future uploads under the same key. Which feature fits?',
    [
      ['D'],
      [
        ['S3 default encryption', 'Encryption protects contents but is not version history.'],
        ['S3 Transfer Acceleration', 'It changes transfer routing, not revision retention.'],
        [
          'S3 event notifications alone',
          'An event signals a change but does not retain prior bytes.',
        ],
        ['S3 Versioning', 'Versioned buckets retain distinct versions of an object.'],
      ],
    ],
    'Versioning supports recovery of prior object contents when enabled before the overwrite.',
    ['https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html'],
  ),
  question(
    24,
    'ai-security',
    ['privatelink', 'iam'],
    'A team routes Bedrock traffic through a VPC interface endpoint. Does that by itself authorize an application role to invoke a model?',
    [
      ['C'],
      [
        [
          'No; private connectivity makes invocation impossible',
          'PrivateLink provides a supported private network path.',
        ],
        [
          'Yes; all endpoints confer model invocation permissions',
          'An endpoint does not grant the caller an identity permission.',
        ],
        [
          'No; the caller still needs appropriate IAM authorization',
          'Private routing and service authorization solve different problems.',
        ],
        [
          'Yes; the subnet CIDR replaces the role',
          'Network location does not substitute for API authorization.',
        ],
      ],
    ],
    'A request needs both a reachable network path and authorization for the requested action.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html'],
  ),
  question(
    25,
    'responsible-ai',
    ['guardrails', 'oversight'],
    'A moderation filter blocks clearly harmful text but users can still receive inaccurate travel visa advice. What should the product owner infer?',
    [
      ['C'],
      [
        [
          'The filter must be removed to improve factuality',
          'Removing moderation does not add a factual source.',
        ],
        [
          'Visa accuracy can be measured by response length',
          'Length does not verify eligibility rules.',
        ],
        [
          'Harmful-content filtering is not factual verification',
          'The advice requires separate checks against authoritative rules.',
        ],
        ['Passing moderation certifies accuracy', 'Content category checks do not prove truth.'],
      ],
    ],
    'Safety dimensions differ; a polite and policy-compliant response can still be factually wrong.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html'],
  ),
  question(
    26,
    'responsible-ai',
    ['responsible-ai', 'human-review'],
    'A generated training manual must be readable by technicians with varied literacy levels. Which evaluation most directly tests accessibility for the audience?',
    [
      ['A'],
      [
        [
          'Ask representative technicians to perform tasks using the manual and record comprehension problems',
          'Task testing checks whether real users can act on the instructions.',
        ],
        ['Count only the number of pages', 'Length is not comprehension.'],
        [
          'Score only spelling accuracy',
          'Correct spelling does not guarantee accessible instructions.',
        ],
        [
          'Ask only the model vendor to rate its writing',
          'Vendor opinion is not evidence from the intended audience.',
        ],
      ],
    ],
    'Accessible communication is a user outcome and should be tested with the people relying on it.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    27,
    'genai-fundamentals',
    ['generation', 'top-k'],
    'A supported text model should sample only from the five most likely next tokens at each step. Which setting directly expresses that rule?',
    [
      ['C'],
      [
        [
          'Set top-P to five percent',
          'Top-P selects by cumulative probability, not a fixed count.',
        ],
        [
          'Set temperature to five',
          'Temperature reshapes probabilities but does not fix a candidate count.',
        ],
        ['Set top-K to five', 'Top-K restricts the candidate count per step.'],
        ['Set maximum output tokens to five', 'That caps response length, not candidate count.'],
      ],
    ],
    'Top-K is a candidate-count cutoff; the resulting answer may still contain many tokens.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html'],
  ),
  question(
    28,
    'foundation-models',
    ['bedrock', 'batch-inference'],
    'Each night a retailer summarizes 70,000 independent descriptions. No result is needed interactively. Which Bedrock approach is designed for this workload on a supported model?',
    [
      ['C'],
      [
        ['Return each token to a waiting browser', 'No user is waiting for partial output.'],
        [
          'Start a model customization job nightly',
          'Summarization is inference, not weight training.',
        ],
        [
          'Submit a batch inference job with input records in S3',
          'The job processes many independent requests offline.',
        ],
        ['Maintain a chat session per product', 'The inputs do not require dialogue state.'],
      ],
    ],
    'Offline bulk processing can trade interactive immediacy for operational efficiency.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html'],
  ),
  question(
    29,
    'foundation-models',
    ['embeddings', 'model-selection'],
    'A team indexed descriptions with embedding model X. It plans to embed queries with unrelated model Y of the same output dimension. Why is this risky?',
    [
      ['A'],
      [
        [
          'Equal dimensions do not imply compatible vector spaces',
          'Coordinates learned by different models can represent different features.',
        ],
        [
          'Equal dimensions guarantee identical nearest neighbors',
          'Vector lengths alone do not align representations.',
        ],
        ['Embedding models cannot process short queries', 'Short query text is a common input.'],
        [
          'A query must always contain every indexed word',
          'Semantic search does not require exact word overlap.',
        ],
      ],
    ],
    'Use compatible document and query encoders; a change often requires re-embedding the collection.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html'],
  ),
  question(
    30,
    'ai-ml-fundamentals',
    ['preprocessing', 'validation'],
    'A team standardizes features before training and needs an honest holdout score. Which TWO actions are appropriate?',
    [
      ['C', 'D'],
      [
        [
          'Duplicate minority training examples into the test set',
          'Shared examples compromise independence.',
        ],
        [
          'Fit scaling separately on every holdout request',
          'The production transformation would change per example.',
        ],
        [
          "Apply the training partition's scaling parameters to the holdout",
          'This matches transformation of future observations.',
        ],
        [
          'Calculate scaling statistics from the training partition',
          'Holdout values must not influence fitting.',
        ],
        [
          'Choose the best of many models using final test results',
          'This turns the test set into a selection set.',
        ],
      ],
    ],
    'Fit preprocessing using training data, then reuse the fitted transformation unchanged on independent data.',
    [
      'https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-operations-planning/splits-leakage.html',
    ],
  ),
  question(
    31,
    'ai-ml-fundamentals',
    ['classification', 'labels'],
    'An insurer assigns each new ticket exactly one of six departments. Historical tickets include the department that resolved each one. How should the team frame training?',
    [
      ['B'],
      [
        [
          'Regression on the department number',
          'Department identifiers have no meaningful numeric distance.',
        ],
        [
          'Supervised multiclass classification',
          'The recorded department supplies one categorical target per example.',
        ],
        [
          'Clustering without labels',
          'This ignores the known destination the team wants to predict.',
        ],
        ['Binary classification', 'There are six possible target values, not two.'],
      ],
    ],
    'The target is a known category; its numeric or text encoding does not change the learning task.',
    ['https://docs.aws.amazon.com/machine-learning/latest/dg/multiclass-classification.html'],
  ),
  question(
    32,
    'foundation-models',
    ['guardrails', 'denied-topics'],
    'A bank assistant should decline investment recommendations even when the language is polite and nonviolent. Which guardrail feature best expresses this business restriction?',
    [
      ['A'],
      [
        ['A denied topic describing investment advice', 'It identifies an out-of-scope subject.'],
        ['A violence filter alone', 'The forbidden topic is not necessarily violent.'],
        ['A shorter maximum output length', 'Brief advice can still violate policy.'],
        ['A profanity word list alone', 'Investment advice need not contain profanity.'],
      ],
    ],
    'Topic restrictions capture disallowed subjects that generic harmful-content categories need not cover.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html'],
  ),
  question(
    33,
    'responsible-ai',
    ['governance', 'model-lifecycle'],
    'A regional sales model will be reused to make credit decisions. Which TWO steps are appropriate before approval?',
    [
      ['A', 'B'],
      [
        [
          "Reassess the model's intended use and risks for lending",
          'The consequences and regulated context have changed.',
        ],
        [
          'Evaluate performance and fairness on representative lending data',
          'Sales performance does not validate credit decisions.',
        ],
        [
          'Carry over approval automatically because the model weights are unchanged',
          'Approval depends on use as well as weights.',
        ],
        [
          'Use sales revenue as the sole lending acceptance metric',
          'It does not evaluate credit decision quality or fairness.',
        ],
        [
          'Delete previous evaluation history',
          'History is useful evidence of scope and limitations.',
        ],
      ],
    ],
    "A model's approval is contextual; changing the decision and affected population requires fresh evidence.",
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html'],
  ),
  question(
    34,
    'responsible-ai',
    ['fairness', 'proxies'],
    'A hiring team drops postcode from training, but commuting distance and school district remain. Why might geographic bias persist?',
    [
      ['B'],
      [
        [
          'Bias exists only when a protected attribute is explicitly named',
          'Indirect signals can affect outcomes.',
        ],
        [
          'Correlated features can act as proxies',
          'Other variables may encode much of the removed information.',
        ],
        [
          'Geographic bias can occur only in generated text',
          'Predictive models can also produce unequal outcomes.',
        ],
        [
          'Removing one feature always removes all correlated signals',
          'That assertion ignores dependencies among features.',
        ],
      ],
    ],
    'Evaluate outcomes empirically rather than assuming a sensitive signal disappeared with one column.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-detect-data-bias.html'],
  ),
  question(
    35,
    'responsible-ai',
    ['explainability', 'feature-attribution'],
    "A local explanation assigns strong importance to a customer's account age. Which conclusion is justified?",
    [
      ['C'],
      [
        [
          'Making the customer older would certainly change the outcome',
          'Attribution is not proof of a causal intervention.',
        ],
        [
          'The model has passed a fairness audit',
          'A feature contribution does not establish fairness.',
        ],
        [
          'Account age contributed to this prediction under the explanation method',
          'Local attribution describes an example, not causation.',
        ],
        [
          'Account age is the most important feature for every customer',
          'A local result does not establish global behavior.',
        ],
      ],
    ],
    'Explanations can aid investigation without proving causal relationships or acceptable group outcomes.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-model-explainability.html'],
  ),
  question(
    36,
    'ai-ml-fundamentals',
    ['inference', 'asynchronous'],
    'A custom SageMaker model processes large inspection files. Users submit one file at a time, can wait for an S3 result, and do not want to schedule batch jobs. Which option fits?',
    [
      ['C'],
      [
        ['A training job per uploaded file', 'No new parameters need to be learned.'],
        [
          'A synchronous request from the browser that waits for completion',
          'The requirements favor decoupled long-running requests.',
        ],
        ['Asynchronous Inference', 'It queues submitted requests and delivers results to S3.'],
        [
          'Batch Transform on a fixed weekly schedule',
          'This adds a schedule the users do not want.',
        ],
      ],
    ],
    'Queued asynchronous serving suits individual requests whose outputs need not be returned in the original call.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html'],
  ),
  question(
    37,
    'foundation-models',
    ['metadata', 'rag'],
    'Policy files for several countries use nearly identical language. Each chunk has a country code and requests always include the relevant country. What improves geographic precision at retrieval time?',
    [
      ['C'],
      [
        ['Sort all passages by character count', 'Length is unrelated to jurisdiction.'],
        [
          'Increase model temperature',
          'Temperature affects generation, not retrieval eligibility.',
        ],
        [
          'Filter on the country metadata',
          'The filter narrows candidates to the required jurisdiction.',
        ],
        [
          'Retrieve globally and ask for a longer answer',
          'Length does not exclude other countries.',
        ],
      ],
    ],
    'Structured constraints are good candidates for metadata filters before generation.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html'],
  ),
  question(
    38,
    'ai-ml-fundamentals',
    ['sagemaker', 'inference'],
    'A mobile app must return a custom fraud score during checkout. Requests arrive continuously and the latency budget excludes cold starts. Which deployment fits best?',
    [
      ['C'],
      [
        [
          'Serverless inference with no provisioned concurrency',
          'An idle endpoint can incur cold starts.',
        ],
        ['A nightly batch transform job', 'Results would not be ready during checkout.'],
        [
          'A continuously running real-time endpoint',
          'Warm instances handle synchronous requests.',
        ],
        [
          'An asynchronous endpoint that queues results in S3',
          'The caller needs a synchronous answer.',
        ],
      ],
    ],
    'An always-warm online serving path exchanges ongoing capacity cost for predictable availability.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html'],
  ),
  question(
    39,
    'ai-security',
    ['s3', 'kms'],
    'A training job has s3:GetObject on encrypted training objects but receives a KMS access denial. Which permission should the team investigate for reads of SSE-KMS data?',
    [
      ['A'],
      [
        [
          'kms:Decrypt on the key protecting the objects',
          'Reading encrypted object data requires authorized decryption.',
        ],
        ['bedrock:InvokeModel', 'Model inference permission is unrelated to S3 decryption.'],
        ['s3:PutObjectAcl only', 'Changing ACLs does not authorize KMS decryption.'],
        ['kms:ScheduleKeyDeletion', 'Deleting the key would jeopardize access.'],
      ],
    ],
    'S3 data access and access to the encryption key are separate authorization checks.',
    ['https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html'],
  ),
  question(
    40,
    'genai-fundamentals',
    ['tokens', 'context'],
    'A bilingual chatbot receives equally long messages measured in characters. The same model reports different input token counts. What is the best explanation?',
    [
      ['D'],
      [
        [
          'Every Unicode character always maps to exactly one token',
          'Character counts are not universally token counts.',
        ],
        [
          'Billing always doubles for non-English messages',
          'There is no general two-times language multiplier.',
        ],
        [
          'Output temperature changed the input tokens',
          'Sampling settings do not tokenize the supplied text.',
        ],
        [
          'Its tokenizer segments the two strings differently',
          'Token boundaries depend on the input and tokenizer.',
        ],
      ],
    ],
    'Estimate token usage with the tokenizer or counting API appropriate for the selected model.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/count-tokens.html'],
  ),
  question(
    41,
    'foundation-models',
    ['customization', 'rag'],
    'A firm must remove an obsolete product fact from the source consulted by a chatbot. Why is putting that fact only in fine-tuning examples a poor inventory strategy?',
    [
      ['D'],
      [
        [
          'Fine-tuning provides one addressable database row per fact',
          'Learned parameters are not a fact table.',
        ],
        [
          'A custom model always fetches current inventory automatically',
          'External access requires an integration.',
        ],
        [
          'Fine-tuning forbids using a separate search system',
          'Customization and retrieval can coexist.',
        ],
        [
          'Weights do not provide an editable fact record',
          'A retrieval source can instead be updated and synchronized.',
        ],
      ],
    ],
    'Use maintainable external records when facts need targeted updates or removal.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html'],
  ),
  question(
    42,
    'genai-fundamentals',
    ['conversation', 'context'],
    'A developer uses the Bedrock Converse API in a stateless backend. Follow-up questions lose references to earlier messages. What should the backend supply?',
    [
      ['C'],
      [
        [
          'The name of the previous model deployment only',
          'A model ID does not contain user dialogue.',
        ],
        ['Only the same AWS request ID', 'A request ID is not a conversation history.'],
        [
          'Relevant prior messages with the new turn',
          'Conversation context must be provided on subsequent calls.',
        ],
        ['An increased sampling temperature', 'Randomness cannot recover missing context.'],
      ],
    ],
    'The application is responsible for preserving the turns needed to understand a follow-up.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html'],
  ),
  question(
    43,
    'genai-fundamentals',
    ['embeddings', 'similarity'],
    'A music archive embeds written track descriptions. What is the intended meaning of a high cosine similarity between two description vectors?',
    [
      ['B'],
      [
        [
          'Their descriptions contain the same number of tokens',
          'Token count is not what cosine compares.',
        ],
        [
          'Their directions are close in the embedding space',
          'Directional similarity can signal related meaning.',
        ],
        [
          'The longer description has a higher factual accuracy',
          'Vector angle is not a factuality measure.',
        ],
        ['They must name the same recording', 'Similarity does not prove identity.'],
      ],
    ],
    'Similarity is a ranking signal that applications should test on representative search examples.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html'],
  ),
  question(
    44,
    'responsible-ai',
    ['fairness', 'representation'],
    'A handwriting recognition dataset contains almost exclusively right-handed samples. Which change most directly improves representation before training?',
    [
      ['A'],
      [
        [
          'Collect representative left-handed samples from the intended population',
          'This addresses the missing data coverage.',
        ],
        [
          'Remove handedness labels and keep all the same images',
          'Omitting a field does not fill the coverage gap.',
        ],
        [
          'Raise the prediction threshold for everyone',
          'This changes decisions, not training representation.',
        ],
        ['Duplicate right-handed records', 'This reinforces the existing mix.'],
      ],
    ],
    'Representation is about whose examples are present, not simply which demographic fields are included.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-detect-data-bias.html'],
  ),
];
