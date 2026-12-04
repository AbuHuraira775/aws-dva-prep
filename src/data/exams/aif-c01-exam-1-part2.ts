import { question } from './aif-c01-exam-1-question';

export const aifC01Exam1Part2 = [
  question(
    23,
    'genai-fundamentals',
    ['multimodal', 'model-capabilities'],
    'A technician uploads a photo of a control panel and types “Which indicator is lit?” What model capability does this workflow require?',
    [
      ['D'],
      [
        [
          'Text-only summarization',
          'The answer depends on visual information not present in the question.',
        ],
        ['Text-to-speech synthesis', 'Producing audio does not interpret the panel photo.'],
        [
          'Text-to-image generation',
          'The task interprets an existing image rather than creating one.',
        ],
        [
          'Multimodal understanding of image and text inputs',
          'The model must connect the visual evidence with the written question.',
        ],
      ],
    ],
    'Check the input and output modalities separately: here the inputs are image and text, while the desired output can simply be text.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html'],
  ),
  question(
    24,
    'ai-ml-fundamentals',
    ['overfitting', 'generalization'],
    'A classifier is 99% accurate on its training images but only 68% accurate on a representative, separately labeled test set. What issue does this pattern suggest?',
    [
      ['A'],
      [
        [
          'Overfitting to the training examples',
          'A large training-to-test gap suggests the learned rules do not generalize well.',
        ],
        [
          'Underfitting both datasets equally',
          'Underfitting typically also limits performance on the training set.',
        ],
        ['High production throughput', 'Throughput measures processing volume, not test accuracy.'],
        [
          'Perfect generalization',
          'The observed drop is evidence against reliable generalization.',
        ],
      ],
    ],
    'Strong training results are insufficient. Performance on previously unseen representative data better reflects expected use.',
    ['https://aws.amazon.com/what-is/overfitting/'],
  ),
  question(
    25,
    'foundation-models',
    ['agents', 'action-groups'],
    'An airline wants a Bedrock agent to look up a booking and change a seat through its existing reservation API. Which TWO components directly enable the agent to execute these operations using Lambda?',
    [
      ['B', 'D'],
      [
        [
          'A vector store of passenger FAQs',
          'Searching FAQs can inform answers but cannot execute reservation changes.',
        ],
        [
          'An action group describing the available operations and their parameters',
          'The description tells the agent what it can request and what inputs are needed.',
        ],
        [
          'A custom tokenizer for seat numbers',
          'Tokenization does not connect the agent to the reservation system.',
        ],
        [
          'A Lambda executor that validates parameters and calls the authorized API',
          'The executor implements the operation against the system of record.',
        ],
        ['A larger maximum response length', 'Extra output capacity does not grant tool access.'],
      ],
    ],
    'An action group defines the callable interface. With Lambda execution, application code carries out the operation and must enforce business and authorization rules.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/agents-action-create.html'],
  ),
  question(
    26,
    'responsible-ai',
    ['explainability', 'feature-attribution'],
    'A credit team wants to understand which input features contributed most to a particular tabular model prediction. Which capability addresses this request?',
    [
      ['C'],
      [
        [
          'Data encryption with AWS KMS',
          'Encryption protects confidentiality, not interpretability.',
        ],
        [
          'Model endpoint auto scaling',
          'Scaling changes serving capacity rather than explaining a prediction.',
        ],
        [
          'Feature attributions with Amazon SageMaker Clarify',
          'Attributions estimate how inputs contributed to a model output.',
        ],
        [
          'A higher classification threshold',
          'Threshold changes alter decisions but do not explain their drivers.',
        ],
      ],
    ],
    'Feature attribution is an explainability technique. It describes the model behavior, not proof that an input causes the real-world outcome.',
    ['https://aws.amazon.com/sagemaker/ai/clarify/'],
  ),
  question(
    27,
    'genai-fundamentals',
    ['context-window', 'token-limits'],
    'A writer submits an entire novel to a model in one request. The service rejects the request because the input plus requested response exceeds the model limit. Which limit is involved?',
    [
      ['B'],
      [
        [
          'The number of training epochs',
          'Epochs count passes over training data, not prompt capacity.',
        ],
        [
          'The context window',
          'The model can process only a bounded token context for the request and its generation.',
        ],
        [
          'The number of vector dimensions',
          'Embedding dimensions express vector width rather than request length.',
        ],
        ['The account monthly spending target', 'A budget is not the stated token-capacity limit.'],
      ],
    ],
    'Count input tokens and reserve space for output. For long sources, select relevant sections or process them in stages.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html'],
  ),
  question(
    28,
    'foundation-models',
    ['knowledge-bases', 'chunking'],
    'A knowledge base returns long policy documents even when the answer lies in one narrow section. At ingestion, how can the team make retrieval more focused?',
    [
      ['D'],
      [
        [
          'Combine all documents into one uninterrupted passage.',
          'A single retrieval unit reduces precision and can exceed the usable context.',
        ],
        [
          'Raise the model temperature.',
          'Sampling affects generation after retrieval, not how passages are indexed.',
        ],
        [
          'Discard headings and index only file creation dates.',
          'Dates omit the policy text needed to answer questions.',
        ],
        [
          'Split documents into coherent passages and index those chunks.',
          'Passage-sized units allow retrieval of a relevant section without the rest of the document.',
        ],
      ],
    ],
    'Chunk boundaries should preserve enough surrounding context for an answer while keeping unrelated material out of retrieved results.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html'],
  ),
  question(
    29,
    'ai-ml-fundamentals',
    ['inference', 'batch-processing'],
    'A lender scores a file of 200,000 existing accounts once a month. Results are needed the next morning, and there is no interactive traffic. Which inference pattern is the natural fit?',
    [
      ['A'],
      [
        [
          'Run a batch inference job on the file.',
          'Batch processing suits large offline datasets without per-request latency requirements.',
        ],
        [
          'Keep a real-time endpoint running solely for this file all month.',
          'An always-on endpoint adds idle capacity that the task does not require.',
        ],
        [
          'Retrain the model once per account.',
          'Scoring existing accounts requires inference, not individual training runs.',
        ],
        [
          'Run predictions only when a borrower opens the app.',
          'Waiting for an interaction cannot guarantee a complete monthly file.',
        ],
      ],
    ],
    'Match inference to the arrival pattern and deadline. Here bulk processing is more appropriate than continuous interactive serving.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html'],
  ),
  question(
    30,
    'foundation-models',
    ['inference-parameters', 'temperature'],
    'A team wants less variation in short factual summaries from the same model and prompt. Which inference change should it test first?',
    [
      ['C'],
      [
        [
          'Increase the maximum token setting.',
          'Permitting longer text does not directly reduce sampling variation.',
        ],
        ['Increase temperature.', 'Higher temperature generally increases diversity.'],
        [
          'Lower temperature.',
          'Lower temperature favors more probable next tokens and usually reduces variation.',
        ],
        ['Remove the source text.', 'Removing grounding is likely to reduce factual usefulness.'],
      ],
    ],
    'Temperature influences sampling, not truth. Lower values can improve consistency but do not guarantee identical or correct responses.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html'],
  ),
  question(
    31,
    'ai-security',
    ['private-connectivity', 'vpc-endpoints'],
    'An inference service in a private subnet must call the Bedrock runtime without a NAT gateway or public internet route. What provides this connectivity?',
    [
      ['B'],
      [
        ['An Amazon S3 gateway endpoint', 'That endpoint targets S3, not the Bedrock runtime.'],
        [
          'An interface VPC endpoint for the Bedrock runtime using AWS PrivateLink',
          'The endpoint provides private connectivity from the VPC to the runtime API.',
        ],
        [
          'A customer managed KMS key',
          'A key controls cryptographic operations and does not provide a network route.',
        ],
        [
          'A CloudWatch dashboard',
          'A dashboard visualizes metrics; it is not a private API endpoint.',
        ],
      ],
    ],
    'Select the endpoint for the API the application invokes. Private connectivity complements, rather than replaces, IAM permissions.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html'],
  ),
  question(
    32,
    'genai-fundamentals',
    ['token-pricing', 'cost-optimization'],
    'A chat service pays per input and output token. Many requests repeat irrelevant conversation history, and users only need short answers. Which TWO changes directly target the billed token volume?',
    [
      ['A', 'E'],
      [
        [
          'Send only history relevant to the current request.',
          'Removing irrelevant context reduces input tokens.',
        ],
        [
          'Increase temperature for every response.',
          'Sampling diversity does not directly cap token volume.',
        ],
        [
          'Convert all prompt text to uppercase.',
          'Letter case is not a reliable token-reduction strategy.',
        ],
        [
          'Duplicate examples to strengthen the instruction.',
          'Duplicating examples adds input tokens.',
        ],
        [
          'Set a suitable maximum output length for the short answer.',
          'A suitable cap prevents unnecessarily long billed generations.',
        ],
      ],
    ],
    'Optimize both sides of token-based pricing and confirm that the shorter context and output still meet the quality target.',
    ['https://aws.amazon.com/bedrock/pricing/'],
  ),
  question(
    33,
    'responsible-ai',
    ['transparency', 'service-cards'],
    'A procurement team wants AWS documentation describing intended uses, limitations, and responsible design considerations for a supported AWS AI service. Where should it look?',
    [
      ['D'],
      [
        ['An AWS billing invoice', 'An invoice records charges rather than appropriate use cases.'],
        [
          'An IAM policy simulator result',
          'A policy simulation evaluates access decisions, not model limitations.',
        ],
        ['A service quota page', 'Operational quotas are not a guide to responsible use.'],
        [
          'The relevant AWS AI Service Card',
          'Service Cards explain intended uses, limitations, and responsible AI considerations.',
        ],
      ],
    ],
    'Service Cards support informed technology choices; the team still needs to evaluate fitness for its specific deployment.',
    ['https://aws.amazon.com/ai/responsible-ai/resources/'],
  ),
  question(
    34,
    'ai-ml-fundamentals',
    ['data-leakage', 'features'],
    'A team predicts at checkout whether an order will be returned. Its most predictive training feature is the subsequent refund approval date. What is the problem?',
    [
      ['B'],
      [
        [
          'The feature is numeric rather than categorical.',
          'Changing data type would not make future information available at checkout.',
        ],
        [
          'The feature leaks information that is unavailable at prediction time.',
          'A refund date is observed after the event the model is meant to anticipate.',
        ],
        ['The dataset has too many examples.', 'Dataset size is not the issue described.'],
        [
          'The prediction task requires reinforcement learning.',
          'Historical return labels can support supervised classification.',
        ],
      ],
    ],
    'Train with features available at the time decisions are made. Future-derived fields can produce impressive but misleading offline results.',
    [
      'https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-operations-planning/splits-leakage.html',
    ],
  ),
  question(
    35,
    'foundation-models',
    ['zero-shot', 'prompt-engineering'],
    'A product analyst asks a model, “Label this review positive, negative, or neutral. Return the label only.” She provides the review but no worked examples. Which approach is this?',
    [
      ['A'],
      [
        ['Zero-shot prompting', 'The task is specified by instruction without examples.'],
        [
          'Few-shot prompting',
          'Few-shot prompting includes demonstrations of input-output behavior.',
        ],
        ['Supervised fine-tuning', 'No training dataset or parameter update is involved.'],
        [
          'Continued pretraining',
          'Continued pretraining learns from additional domain data through training.',
        ],
      ],
    ],
    'The review to classify is the task input, not a demonstration. Zero-shot prompts may still contain detailed instructions.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
  question(
    36,
    'ai-security',
    ['audit', 'cloudtrail'],
    'An auditor needs to identify the IAM principal that changed a Bedrock guardrail configuration yesterday. Which AWS service records this kind of management API activity?',
    [
      ['C'],
      [
        [
          'Amazon Inspector',
          'Inspector identifies software vulnerabilities rather than recording configuration API callers.',
        ],
        [
          'Amazon Macie',
          'Macie discovers sensitive data in S3, not the principal behind a Bedrock management action.',
        ],
        [
          'AWS CloudTrail',
          'CloudTrail management events identify the API operation, time, and calling identity.',
        ],
        ['Amazon Translate', 'Translate performs language translation rather than API auditing.'],
      ],
    ],
    'Use the audit trail for who changed a resource. Model invocation logs serve a different purpose and are not needed to identify a configuration change.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html'],
  ),
  question(
    37,
    'genai-fundamentals',
    ['diffusion', 'image-generation'],
    'A designer uses an image generator that starts with noise and progressively removes noise, guided by a text description, to create an illustration. What model family does this describe?',
    [
      ['D'],
      [
        [
          'A decision tree',
          'Decision trees follow splits to a prediction rather than synthesizing an image by denoising.',
        ],
        ['A nearest-neighbor classifier', 'This compares examples to make a label prediction.'],
        [
          'A linear regression model',
          'Linear regression predicts a numeric outcome, not a denoising sequence.',
        ],
        [
          'A diffusion model',
          'Diffusion generation progressively denoises a representation into a sample.',
        ],
      ],
    ],
    'Denoising distinguishes this workflow from retrieving existing images or assigning image labels.',
    ['https://aws.amazon.com/what-is/stable-diffusion/'],
  ),
  question(
    38,
    'responsible-ai',
    ['fairness', 'training-data'],
    'An applicant-screening model learned from past hiring decisions. Which TWO observations are reasons to investigate potential unfairness before using it?',
    [
      ['A', 'C'],
      [
        [
          'Historical labels reflect a period when qualified applicants from one group were routinely rejected.',
          'Learning from those decisions can reproduce historical bias.',
        ],
        [
          'The training files were encrypted at rest.',
          'Confidentiality protection is not itself evidence of bias.',
        ],
        [
          'One applicant group has very few representative examples in the training data.',
          'Underrepresentation can lead to poorer estimates and performance for that group.',
        ],
        [
          'The model is hosted behind a private endpoint.',
          'Network isolation does not establish a fairness problem.',
        ],
        [
          'The prediction service uses temporary IAM credentials.',
          'Credential lifetime is an access-control matter, not an indication of biased learning.',
        ],
      ],
    ],
    'Investigate both what the labels encode and whose experiences the data represents. Removing a sensitive field alone would not resolve either concern.',
    ['https://aws.amazon.com/ai/responsible-ai/'],
  ),
  question(
    39,
    'ai-ml-fundamentals',
    ['amazon-transcribe', 'speech-to-text'],
    'A contact center needs searchable text transcripts of recorded customer calls and does not want to train a speech model. Which managed service performs the core conversion?',
    [
      ['B'],
      [
        ['Amazon Polly', 'Polly converts text to speech, the opposite direction.'],
        ['Amazon Transcribe', 'Transcribe converts speech in audio recordings into text.'],
        ['Amazon Textract', 'Textract extracts text and structured data from documents.'],
        ['Amazon Comprehend', 'Comprehend analyzes text once the audio has been transcribed.'],
      ],
    ],
    'Choose the service by its input and output: recorded speech goes in and a textual transcript comes out.',
    ['https://aws.amazon.com/transcribe/'],
  ),
  question(
    40,
    'foundation-models',
    ['rag', 'retrieval-evaluation'],
    'A RAG assistant answers the wrong shipping policy. Its top retrieved passages are all about returns, though the correct shipping page is indexed. What should the team investigate first?',
    [
      ['A'],
      [
        [
          'Retrieval relevance for shipping queries',
          'The observed failure occurs before generation: the needed evidence was not selected.',
        ],
        [
          'Whether generated sentences are too long',
          'Answer length cannot supply missing shipping evidence.',
        ],
        [
          'Whether the model temperature is too low',
          'Sampling changes do not replace irrelevant retrieved passages.',
        ],
        ['Whether the response uses Markdown', 'Presentation does not determine source selection.'],
      ],
    ],
    'Evaluate retrieval and generation separately. First confirm that representative queries return the right source passages.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html'],
  ),
  question(
    41,
    'ai-security',
    ['data-discovery', 'amazon-macie'],
    'Before allowing an S3 document collection into an AI knowledge base, a security team wants to discover potential sensitive identifiers in the objects. Which service is designed for this?',
    [
      ['D'],
      [
        [
          'AWS Config',
          'Config tracks resource configurations, not sensitive patterns inside document contents.',
        ],
        [
          'Amazon CloudWatch',
          'Operational metrics and logs do not automatically classify S3 object contents.',
        ],
        ['AWS Budgets', 'Budgets monitors usage or cost against thresholds.'],
        ['Amazon Macie', 'Macie discovers and reports sensitive data in supported S3 objects.'],
      ],
    ],
    'Sensitive data discovery helps decide which sources need exclusion or redaction before ingestion; discovery alone does not redact the source.',
    ['https://aws.amazon.com/macie/'],
  ),
  question(
    42,
    'ai-security',
    ['data-governance', 'retention'],
    'A chatbot stores interaction transcripts in S3. Company policy requires removing transcripts after 30 days from an unversioned bucket. Which control directly implements this lifecycle requirement?',
    [
      ['C'],
      [
        [
          'Require TLS when writing the transcript.',
          'Transport encryption does not expire stored data.',
        ],
        [
          'Reduce the model context window.',
          'The model context does not control how long S3 retains objects.',
        ],
        [
          'Configure an S3 Lifecycle expiration rule scoped to the transcripts.',
          'Lifecycle expiration marks eligible objects for removal after the configured age.',
        ],
        [
          'Remove the transcripts from the chat display.',
          'Changing the interface leaves the stored copy intact.',
        ],
      ],
    ],
    'Retention applies to stored copies. In an unversioned bucket, lifecycle expiration can remove eligible objects asynchronously after the retention period.',
    [
      'https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-expire-general-considerations.html',
    ],
  ),
  question(
    43,
    'foundation-models',
    ['model-evaluation', 'human-evaluation'],
    'A publisher compares two summarization models on legal articles. Which TWO steps make a human evaluation more useful?',
    [
      ['B', 'E'],
      [
        [
          'Show reviewers only each model provider name.',
          'A provider identity supplies no evidence about the quality of a summary.',
        ],
        [
          'Use representative articles held out from model and prompt development.',
          'Unseen examples test performance beyond cases used to optimize the system.',
        ],
        [
          'Select the longer summary automatically.',
          'Length alone does not measure accuracy or coverage.',
        ],
        [
          'Score only whether both models finish in the same time.',
          'Timing does not address the editorial quality of the summaries.',
        ],
        [
          'Give reviewers the source articles and a shared rubric for accuracy and coverage.',
          'Source evidence and common criteria support consistent judgments.',
        ],
      ],
    ],
    'Good evaluation needs both representative inputs and meaningful criteria. Human review is valuable when quality involves contextual judgments.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    44,
    'genai-fundamentals',
    ['productivity', 'business-metrics'],
    'A retailer pilots an assistant that drafts product descriptions for editors. Its goal is to reduce editorial effort without lowering publishable quality. Which measure best tests that goal?',
    [
      ['A'],
      [
        [
          'Compare editor time per approved description with and without the assistant, using the same acceptance rubric.',
          'This measures the business outcome while maintaining a quality baseline.',
        ],
        [
          'Count the number of model parameters.',
          'Model size does not measure editorial effort or output quality.',
        ],
        [
          'Count generated tokens regardless of acceptance.',
          'More text does not imply less editing or usable descriptions.',
        ],
        ['Compare only the model response time.', 'Fast drafts may still take longer to correct.'],
      ],
    ],
    'Assess the end-to-end human workflow rather than treating generation speed or volume as proof of business value.',
    ['https://aws.amazon.com/what-is/generative-ai/'],
  ),
];
