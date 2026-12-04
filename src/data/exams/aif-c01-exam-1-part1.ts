import { question } from './aif-c01-exam-1-question';

export const aifC01Exam1Part1 = [
  question(
    1,
    'ai-ml-fundamentals',
    ['ai', 'machine-learning', 'deep-learning'],
    'A factory uses a neural network with many layers to recognize scratches in product photos. Which statement correctly classifies this approach?',
    [
      ['B'],
      [
        [
          'It is AI but not machine learning.',
          'The network learns from examples, which makes it machine learning.',
        ],
        [
          'It is deep learning, a subset of machine learning within AI.',
          'Deep learning uses layered neural networks to learn representations from data.',
        ],
        [
          'It is machine learning but not AI.',
          'Machine learning falls within the broader field of AI.',
        ],
        [
          'It is necessarily generative AI.',
          'Detecting scratches is a recognition task; it need not generate new content.',
        ],
      ],
    ],
    'AI is the broad field. Machine learning learns patterns from data, and deep learning is the branch that uses multilayer neural networks.',
    ['https://aws.amazon.com/what-is/deep-learning/'],
  ),
  question(
    2,
    'genai-fundamentals',
    ['generative-ai', 'use-cases'],
    'Which feature of a travel application most directly calls for generative AI?',
    [
      ['D'],
      [
        ['Calculate the tax on a purchase.', 'A tax formula yields a deterministic result.'],
        [
          'Predict whether a traveler will cancel.',
          'A classification model can estimate this probability.',
        ],
        [
          'Group travelers by purchasing patterns.',
          'Clustering can discover such groups without generating content.',
        ],
        [
          'Draft a personalized trip description in conversational French.',
          'Writing a new passage to match a request is content generation.',
        ],
      ],
    ],
    'The distinguishing requirement is creating new text, rather than computing a value, assigning a label, or finding groups.',
    ['https://aws.amazon.com/what-is/generative-ai/'],
  ),
  question(
    3,
    'foundation-models',
    ['amazon-bedrock', 'managed-inference'],
    'A two-person team wants to compare text models from different providers through a managed AWS service without deploying inference servers. Which service fits?',
    [
      ['A'],
      [
        ['Amazon Bedrock', 'Bedrock offers managed access to a selection of foundation models.'],
        ['Amazon EC2', 'EC2 supplies compute instances; the team would manage the serving stack.'],
        [
          'Amazon Comprehend',
          'Comprehend offers specific natural language analyses rather than a catalog of generative models.',
        ],
        [
          'Amazon Lex',
          'Lex builds conversational interfaces; it is not the general model catalog requested.',
        ],
      ],
    ],
    'Bedrock lets the team invoke supported models by API while AWS manages the underlying inference infrastructure.',
    ['https://aws.amazon.com/bedrock/'],
  ),
  question(
    4,
    'ai-ml-fundamentals',
    ['supervised-learning', 'regression'],
    'Each row in a courier dataset contains parcel weight, distance, and the actual delivery time in minutes. What type of learning predicts minutes for a new parcel?',
    [
      ['C'],
      [
        ['Classification', 'Classification predicts a category such as late or on time.'],
        [
          'Clustering',
          'Clustering groups similar records without using delivery time as a target.',
        ],
        [
          'Supervised regression',
          'Recorded delivery times supply numeric target values for training.',
        ],
        ['Reinforcement learning', 'No agent is choosing actions and learning from rewards here.'],
      ],
    ],
    'A labeled historical outcome makes the problem supervised, and the continuous numeric outcome makes it regression.',
    ['https://aws.amazon.com/what-is/machine-learning/'],
  ),
  question(
    5,
    'responsible-ai',
    ['fairness', 'evaluation'],
    'A speech recognition system has a low overall word error rate. Callers with a regional accent report frequent transcription errors. What should the team measure next?',
    [
      ['B'],
      [
        [
          'Average call duration across all callers',
          'Duration alone does not measure recognition errors.',
        ],
        [
          'Word error rates on representative recordings for each accent group',
          'Disaggregated error rates can reveal a gap hidden by the overall average.',
        ],
        [
          'Total words transcribed per minute',
          'Throughput measures speed rather than correctness.',
        ],
        [
          'The number of model parameters',
          'Model size does not establish how well each group is served.',
        ],
      ],
    ],
    'A large group can dominate an aggregate metric. Comparing errors across relevant groups tests the reported disparity directly.',
    ['https://aws.amazon.com/ai/responsible-ai/'],
  ),
  question(
    6,
    'foundation-models',
    ['rag', 'knowledge-bases'],
    'A staff assistant must answer from a handbook that changes weekly. Which TWO actions are part of a retrieval-augmented generation (RAG) workflow?',
    [
      ['A', 'D'],
      [
        [
          'Maintain a searchable collection of current handbook passages.',
          'Retrieval needs a source that reflects the current handbook.',
        ],
        [
          'Retrain all model weights after each edit.',
          'RAG updates external knowledge without requiring weight updates.',
        ],
        [
          'Set temperature high to discover recent changes.',
          'Sampling variation cannot supply missing documents.',
        ],
        [
          'Include relevant retrieved passages in the request to the model.',
          'This grounds generation in information selected for the question.',
        ],
        [
          'Remove the user question before retrieval.',
          'Retrieval needs the query or a suitable representation of it to identify relevant material.',
        ],
      ],
    ],
    'RAG separates changing source material from the model weights: index the handbook, retrieve relevant text, and provide that text as context.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html'],
  ),
  question(
    7,
    'genai-fundamentals',
    ['tokenization'],
    'A team estimates the input cost of an English-language model by counting words. The estimate disagrees with the usage report, which bills by token. Why?',
    [
      ['C'],
      [
        [
          'Each sentence always counts as one token.',
          'Tokenizers typically produce many units from a sentence.',
        ],
        [
          'Whitespace is the only possible token boundary.',
          'Boundaries depend on the specific tokenizer, not just spaces.',
        ],
        [
          'A word can be split into several units by the model tokenizer.',
          'Token units may represent part of a word, punctuation, or other text.',
        ],
        [
          'Input tokens count only words missing from training.',
          'The model processes the supplied input regardless of whether a word occurred during training.',
        ],
      ],
    ],
    'Use the relevant model tokenizer or token-counting API for estimates. Words and tokens are not interchangeable units.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/count-tokens.html'],
  ),
  question(
    8,
    'ai-security',
    ['iam', 'least-privilege'],
    'A Lambda function must invoke one approved Bedrock model. It does not administer Bedrock. How should the application obtain access?',
    [
      ['A'],
      [
        [
          'Grant its execution role the required inference action on the approved model resource.',
          'The role supplies temporary credentials with permissions limited to the workload.',
        ],
        [
          'Store an administrator access key in the deployment package.',
          'This grants excessive access and embeds long-lived credentials.',
        ],
        [
          'Grant the execution role every Bedrock action on all resources.',
          'Administration and access to other resources exceed the requirement.',
        ],
        [
          'Rely solely on the caller being inside a VPC.',
          'Network location does not grant IAM authorization to invoke the model.',
        ],
      ],
    ],
    'Use a workload role and restrict allowed actions and resources to the inference path the application actually uses.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/security-iam.html'],
  ),
  question(
    9,
    'ai-ml-fundamentals',
    ['unsupervised-learning', 'clustering'],
    'A museum has visit histories but no labels for visitor interests. It wants to discover groups with similar exhibit preferences. Which approach is appropriate?',
    [
      ['D'],
      [
        [
          'Train a classifier on predefined interest labels.',
          'The required labels are unavailable, and the groups are not predefined.',
        ],
        [
          'Fit a regression model to admission price.',
          'Predicting a price does not identify similar visitors.',
        ],
        [
          'Train an agent to maximize ticket revenue.',
          'A reward-driven policy solves a different decision problem.',
        ],
        [
          'Cluster visitors using features from their visit histories.',
          'Clustering discovers groups based on similarity without labeled examples.',
        ],
      ],
    ],
    'When the objective is to discover structure rather than predict known labels, unsupervised learning is a natural fit.',
    ['https://aws.amazon.com/what-is/machine-learning/'],
  ),
  question(
    10,
    'foundation-models',
    ['prompt-engineering', 'few-shot'],
    'A dispatcher wants a model to label new messages using four internal routing codes. She includes three sample messages and their correct codes in the prompt. What technique is she using?',
    [
      ['B'],
      [
        ['Zero-shot prompting', 'Zero-shot prompts contain no worked examples.'],
        [
          'Few-shot prompting',
          'The prompt demonstrates the desired mapping using a small set of examples.',
        ],
        ['Continued pretraining', 'Continued pretraining updates weights on additional text.'],
        ['Knowledge base synchronization', 'No external document index is being refreshed.'],
      ],
    ],
    'Examples supplied at inference time guide the response in context; they do not train a persistent new model.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
  question(
    11,
    'ai-security',
    ['encryption-at-rest', 'aws-kms'],
    'Training records are stored in Amazon S3. Policy requires server-side encryption using a key whose usage permissions the organization controls through AWS KMS. What should the team configure?',
    [
      ['C'],
      [
        ['TLS for S3 requests only', 'TLS protects traffic in transit rather than stored objects.'],
        [
          'S3 Versioning',
          'Versioning preserves object versions but does not choose an encryption key.',
        ],
        [
          'SSE-KMS with a customer managed KMS key',
          'This encrypts the objects at rest and allows the organization to manage key permissions.',
        ],
        [
          'SSE-S3 with S3 managed keys',
          'This encrypts objects but does not offer a customer managed KMS key policy.',
        ],
      ],
    ],
    'Encryption at rest and control over key permissions are distinct requirements. A customer managed KMS key addresses the second as well as enabling the first.',
    ['https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html'],
  ),
  question(
    12,
    'genai-fundamentals',
    ['hallucination'],
    'A model cites a plausible journal article with a convincing title, but the journal confirms it never published the article. What does this illustrate?',
    [
      ['A'],
      [
        ['Hallucination', 'The model produced a fluent but unsupported factual claim.'],
        [
          'Data encryption',
          'Encryption transforms data for confidentiality; it does not invent citations.',
        ],
        [
          'Token truncation',
          'A length cutoff might shorten text but does not explain the fabricated reference.',
        ],
        [
          'An authorization denial',
          'A denial blocks access; the model here supplied a nonexistent source.',
        ],
      ],
    ],
    'Fluency is not evidence that a claim is true. Validate citations against authoritative sources before relying on them.',
    ['https://aws.amazon.com/what-is/retrieval-augmented-generation/'],
  ),
  question(
    13,
    'responsible-ai',
    ['human-oversight', 'transparency'],
    'A clinic is piloting an assistant that drafts patient instructions. Which TWO practices support responsible use in this high-impact setting?',
    [
      ['B', 'E'],
      [
        [
          'Publish the draft when the model uses confident language.',
          'Confident wording is not evidence of clinical correctness.',
        ],
        [
          'Have a qualified clinician approve instructions before release.',
          'Review places an accountable expert between generation and patient action.',
        ],
        [
          'Treat low response latency as evidence of medical accuracy.',
          'Latency measures speed, not validity.',
        ],
        [
          'Hide known failure cases from the staff using the tool.',
          'Withholding limitations prevents informed oversight.',
        ],
        [
          'Explain to staff which situations the assistant was not validated for.',
          'Documented limits help reviewers recognize when the tool is inappropriate.',
        ],
      ],
    ],
    'Human approval addresses the consequences of errors, while transparency about limitations helps reviewers decide when not to rely on a draft.',
    ['https://aws.amazon.com/ai/responsible-ai/'],
  ),
  question(
    14,
    'ai-ml-fundamentals',
    ['reinforcement-learning', 'rewards'],
    'A simulated robot chooses routes in a warehouse and receives rewards for safe, timely delivery. It improves its route choices by repeated interaction. Which learning method is this?',
    [
      ['C'],
      [
        ['Supervised classification', 'There is no labeled correct route for each situation.'],
        ['Unsupervised clustering', 'The robot seeks better actions rather than similar groups.'],
        [
          'Reinforcement learning',
          'An agent learns a policy from actions, environment feedback, and rewards.',
        ],
        ['Dimensionality reduction', 'Compressing features is not the stated objective.'],
      ],
    ],
    'The signal comes from the consequences of actions over time, a hallmark of reinforcement learning.',
    ['https://aws.amazon.com/what-is/reinforcement-learning/'],
  ),
  question(
    15,
    'foundation-models',
    ['fine-tuning', 'model-customization'],
    'A publisher has thousands of approved draft-to-final edits. It wants a model to consistently imitate its editing style, including on new subjects. Prompt examples alone have not met its quality target. What should it evaluate?',
    [
      ['D'],
      [
        [
          'Indexing only the latest news articles',
          'Retrieving facts does not directly train a consistent editing style.',
        ],
        [
          'Increasing the maximum output length',
          'A larger limit allows longer responses, not better stylistic alignment.',
        ],
        [
          'Removing all instructions from prompts',
          'Removing guidance does not teach the desired editing behavior.',
        ],
        [
          'Supervised fine-tuning on representative draft and approved-edit pairs',
          'The pairs demonstrate the behavior a supported model can learn during customization.',
        ],
      ],
    ],
    'Fine-tuning can adapt recurring behavior or style from examples. Evaluate on held-out drafts to check whether the adaptation generalizes.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html'],
  ),
  question(
    16,
    'responsible-ai',
    ['toxicity', 'guardrails'],
    'A game studio wants its Bedrock chat assistant to block highly abusive responses before players see them. Which control directly addresses the content risk?',
    [
      ['A'],
      [
        [
          'Apply a Bedrock Guardrails content filter for relevant harmful categories to model responses.',
          'Content filters detect configured categories of harmful text and can block responses.',
        ],
        [
          'Encrypt model responses at rest.',
          'Confidential storage does not change harmful language shown to a player.',
        ],
        [
          'Increase the output token limit.',
          'Allowing longer responses is not a content moderation mechanism.',
        ],
        [
          'Index additional game manuals.',
          'Better access to facts does not enforce a harmful-content policy.',
        ],
      ],
    ],
    'Choose controls aligned with the failure mode. Harmful-content filtering acts on response content; confidentiality and retrieval controls serve different goals.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-content-filters.html'],
  ),
  question(
    17,
    'genai-fundamentals',
    ['embeddings', 'semantic-search'],
    'A catalog search should match “a warm coat for rain” to an item described as an “insulated waterproof jacket” even with no shared keywords. What representation helps?',
    [
      ['B'],
      [
        [
          'A cryptographic hash of each phrase',
          'Small text differences radically change a hash; hash distance does not express meaning.',
        ],
        [
          'Text embeddings compared by vector similarity',
          'Embeddings can place semantically similar expressions near one another.',
        ],
        [
          'The number of characters in each description',
          'Similar length says little about product meaning.',
        ],
        [
          'An alphabetically sorted list of phrases',
          'Alphabetical order captures spelling, not semantic similarity.',
        ],
      ],
    ],
    'A text embedding encodes aspects of meaning as numbers, allowing semantic retrieval even when exact wording differs.',
    ['https://aws.amazon.com/what-is/embeddings-in-machine-learning/'],
  ),
  question(
    18,
    'ai-security',
    ['privacy', 'data-minimization'],
    'A retailer needs a model to summarize common reasons for returns. Customer names and street addresses are present in the records but are not needed for this task. What is the best preprocessing choice?',
    [
      ['D'],
      [
        [
          'Include the identifiers to make the summaries sound more specific.',
          'Specific names add exposure without advancing the aggregate task.',
        ],
        [
          'Send full records and ask the model not to mention names.',
          'The identifiers would still enter the model request.',
        ],
        [
          'Increase the context window to fit more full records.',
          'Capacity does not reduce unnecessary disclosure.',
        ],
        [
          'Remove or redact unnecessary identifiers before inference.',
          'Minimizing the submitted data reduces exposure while preserving return reasons.',
        ],
      ],
    ],
    'Exclude sensitive information at the earliest practical stage when it is not necessary to accomplish the business purpose.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html'],
  ),
  question(
    19,
    'ai-ml-fundamentals',
    ['evaluation', 'classification-metrics'],
    'An inspection model flags damaged bottles. Managers ask “What fraction of flagged bottles were damaged?” and “What fraction of all damaged bottles did we flag?” Which TWO metrics answer those questions?',
    [
      ['C', 'E'],
      [
        ['Inference latency', 'Latency measures prediction time rather than correctness.'],
        [
          'Mean absolute error',
          'This is a numeric prediction error metric, not either requested fraction.',
        ],
        [
          'Precision',
          'Precision divides true positives by all predicted positives, here all flagged bottles.',
        ],
        [
          'Accuracy',
          'Accuracy includes correctly ignored intact bottles and does not isolate either fraction.',
        ],
        [
          'Recall',
          'Recall divides true positives by all actual positives, here all damaged bottles.',
        ],
      ],
    ],
    'The difference is the denominator: precision starts from model alerts, while recall starts from known damage.',
    ['https://docs.aws.amazon.com/machine-learning/latest/dg/binary-classification.html'],
  ),
  question(
    20,
    'foundation-models',
    ['prompt-engineering', 'output-format'],
    'A support application parses a model response into two fields, issue and urgency. The model often returns a paragraph instead. Which prompt change most directly communicates the requirement?',
    [
      ['B'],
      [
        [
          'Ask for a more creative response.',
          'Creativity does not define the interface the parser expects.',
        ],
        [
          'Specify the JSON keys, allowed urgency values, and an example of a valid response.',
          'An explicit format and example show the expected structure and vocabulary.',
        ],
        [
          'Remove all field names from the instructions.',
          'Omitting the contract makes compliance harder.',
        ],
        [
          'Repeat the customer message several times.',
          'Repetition does not define the output schema.',
        ],
      ],
    ],
    'Describe the output contract explicitly. The application should still validate generated data before using it.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
  question(
    21,
    'foundation-models',
    ['model-selection', 'evaluation'],
    'Two Bedrock models meet the required language and context limits. One is cheaper per token. What is the best next step before choosing the production model?',
    [
      ['A'],
      [
        [
          'Compare output quality, latency, and cost on representative requests.',
          'A workload-specific comparison tests whether each candidate meets business requirements.',
        ],
        [
          'Pick the model with the largest parameter count.',
          'Size alone does not establish task quality or cost effectiveness.',
        ],
        [
          'Select the model with the newest release date.',
          'A newer release need not perform better on this workload.',
        ],
        [
          'Choose by token price without measuring usage or quality.',
          'Actual request cost and utility depend on workload behavior.',
        ],
      ],
    ],
    'The best fit is the model that meets the task quality and operational constraints, not necessarily the cheapest listed rate or largest model.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    22,
    'genai-fundamentals',
    ['foundation-models', 'pretraining'],
    'Why can one pretrained foundation model often support summarization, question answering, and drafting?',
    [
      ['C'],
      [
        [
          'Each prompt permanently trains a separate model.',
          'Ordinary inference uses the existing weights.',
        ],
        [
          'It looks up an exact stored answer for every request.',
          'Generation can produce novel responses to unfamiliar combinations of input.',
        ],
        [
          'Broad pretraining learns reusable patterns that prompts or adaptation can apply to different tasks.',
          'The learned representations provide a general starting point for multiple uses.',
        ],
        [
          'It has guaranteed access to all current information.',
          'A pretrained model need not have live access to current sources.',
        ],
      ],
    ],
    'A foundation model is designed to be adapted or directed toward many downstream tasks rather than trained from scratch for each one.',
    ['https://aws.amazon.com/what-is/foundation-models/'],
  ),
];
