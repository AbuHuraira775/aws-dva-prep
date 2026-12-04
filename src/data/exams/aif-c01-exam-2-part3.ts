import { question } from './aif-c01-exam-2-question';

export const aifC01Exam2Part3 = [
  question(
    45,
    'ai-ml-fundamentals',
    ['comprehend', 'entities'],
    'A newsroom wants a managed API to identify people, organizations, and places mentioned in articles, without generating a summary. Which capability fits?',
    [
      ['C'],
      [
        [
          'An image embedding endpoint',
          'It produces image representations rather than typed text spans.',
        ],
        ['Amazon Transcribe transcription', 'It converts audio into text.'],
        [
          'Amazon Comprehend entity recognition',
          'It returns mentions and entity categories in text.',
        ],
        ['Amazon Polly speech synthesis', 'It converts text to speech.'],
      ],
    ],
    'Entity extraction labels spans of existing text rather than generating new narrative.',
    ['https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html'],
  ),
  question(
    46,
    'ai-security',
    ['bedrock', 'logging'],
    'Operations enables full Bedrock model invocation logging for debugging. Why should access to the destination be restricted?',
    [
      ['A'],
      [
        [
          'Invocation records can include model inputs and outputs',
          'They may contain sensitive application content.',
        ],
        [
          'CloudTrail automatically anonymizes all destination content',
          'CloudTrail is not a payload sanitization layer.',
        ],
        [
          'Any caller permitted to invoke a model must read every log',
          'Invocation and log access serve different purposes.',
        ],
        [
          'The destination contains only service health counters',
          'Invocation logging can capture payloads, not just counters.',
        ],
      ],
    ],
    'Treat detailed invocation logs as potentially sensitive data with their own access and retention controls.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html'],
  ),
  question(
    47,
    'genai-fundamentals',
    ['foundation-models', 'capabilities'],
    'A regional firm wants to prototype a translator using a general-purpose foundation model before collecting task-specific training pairs. What makes this feasible?',
    [
      ['C'],
      [
        [
          'The model is guaranteed to know every regional idiom',
          'Local terminology still needs evaluation.',
        ],
        [
          'The model retrieves an official dictionary on every request by default',
          'External retrieval requires a configured mechanism.',
        ],
        [
          'Pretraining can produce transferable language capabilities',
          'The model can perform some tasks through prompting alone.',
        ],
        [
          'User prompts automatically label a new training corpus',
          'Inference is not a supervised data pipeline.',
        ],
      ],
    ],
    'Pretraining can lower the barrier to a prototype; it does not remove the need for local quality checks.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html'],
  ),
  question(
    48,
    'ai-ml-fundamentals',
    ['datasets', 'duplicates'],
    'A wildlife team trains on video frames. Accuracy appears unusually high when adjacent frames from one recording appear in training and testing. What is the best correction?',
    [
      ['C'],
      [
        [
          'Shuffle individual frames more thoroughly',
          'Shuffling does not prevent overlap by recording.',
        ],
        ['Increase the frame extraction rate', 'More near-duplicates amplify the problem.'],
        [
          'Split by recording before assigning frames',
          'Closely related examples stay on one side of the split.',
        ],
        ['Remove timestamps but keep the split', 'Visual near-duplicates still cross the split.'],
      ],
    ],
    'Evaluation should measure performance on new recordings, not recognition of adjacent frames.',
    [
      'https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-operations-planning/splits-leakage.html',
    ],
  ),
  question(
    49,
    'responsible-ai',
    ['responsible-ai', 'robustness'],
    'A voice interface works in a quiet office but fails in a station concourse. What should a prelaunch robustness test include?',
    [
      ['C'],
      [
        [
          'Only more recordings from the quiet office',
          'This does not reproduce the failure condition.',
        ],
        ['Only measurements of model file size', 'Size does not measure noise tolerance.'],
        [
          'Representative background noise at the expected operating levels',
          'It tests a realistic environmental variation.',
        ],
        ['Only written transcripts with no audio', 'These bypass the affected input channel.'],
      ],
    ],
    'Robustness concerns performance under plausible changes in the conditions of use.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    50,
    'foundation-models',
    ['evaluation', 'benchmarks'],
    'A new text model scores better on a public English benchmark. The workload is Thai support chat. What evidence should determine whether to switch?',
    [
      ['D'],
      [
        ['Only the maximum prompt size', 'Capacity is not evidence of answer quality.'],
        ['Only the public English ranking', 'It does not establish Thai support quality.'],
        ['Only the release date', 'Newer does not guarantee fitness for the workload.'],
        [
          'A comparison on representative Thai support conversations',
          'The task and language match production.',
        ],
      ],
    ],
    'A relevant evaluation set tests whether a general benchmark advantage transfers to the intended deployment.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    51,
    'ai-security',
    ['iam', 'credentials'],
    'A developer puts a long-lived AWS access key in a browser bundle to invoke a paid AI feature. Which redesign keeps the application credential out of the bundle?',
    [
      ['B'],
      [
        ['Put the key in the system prompt', 'Prompt text is not a secret store.'],
        [
          'Have an authenticated backend invoke the model using its workload role',
          'The browser receives the application result, not a reusable backend key.',
        ],
        ['Store the same key in a hidden form field', 'The client receives the field.'],
        [
          'Obfuscate the key with a different JavaScript variable name',
          'Bundled secrets remain recoverable.',
        ],
      ],
    ],
    'Use workload credentials on a trusted service boundary and authorize clients separately.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/security-iam.html'],
  ),
  question(
    52,
    'ai-security',
    ['privacy', 'data-classification'],
    'A team wants to place confidential meeting transcripts in a new AI workflow. Which TWO checks directly establish whether this use is permitted under company policy?',
    [
      ['B', 'E'],
      [
        [
          'Choose the model with the most parameters',
          'Capacity is not permission to process confidential data.',
        ],
        [
          "Identify the transcripts' data classification and allowed uses",
          'Classification determines applicable handling rules.',
        ],
        ['Measure average output length only', 'Token count does not assess policy compliance.'],
        [
          'Assume encryption alone approves every use',
          'Encryption is one control, not a usage authorization.',
        ],
        [
          'Verify the selected service, Region, and retention configuration meet those rules',
          'The design must satisfy actual restrictions.',
        ],
      ],
    ],
    'Map data requirements to the actual processing environment before submitting sensitive material.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html'],
  ),
  question(
    53,
    'foundation-models',
    ['bedrock', 'rag'],
    'A benefits search must return passages and scores to a custom UI without paying for generated answers. Which Bedrock Knowledge Bases operation fits?',
    [
      ['A'],
      [
        ['Retrieve', 'It returns relevant source chunks without generating a response.'],
        ['RetrieveAndGenerate', 'It adds a generation step the UI does not need.'],
        ['StartIngestionJob', 'Ingestion updates the index rather than serving a search.'],
        [
          'InvokeModelWithResponseStream',
          'Streaming a generation is not a knowledge-base retrieval request.',
        ],
      ],
    ],
    'Choose the retrieval-only operation when the caller wants search results rather than a synthesized answer.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html'],
  ),
  question(
    54,
    'ai-security',
    ['cloudtrail', 'governance'],
    'A team needs a history of changes to model-access roles, including who edited an IAM policy. What should it examine?',
    [
      ['B'],
      [
        ['The vector search index', 'It stores searchable content, not IAM event history.'],
        ['CloudTrail management events', 'These record IAM API activity and caller identities.'],
        ["The text model's conversation context", 'It does not track control-plane changes.'],
        ['A confusion matrix', 'This summarizes prediction outcomes.'],
      ],
    ],
    'Audit configuration actions via API activity records, separate from model behavior telemetry.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html'],
  ),
  question(
    55,
    'ai-security',
    ['organizations', 'governance'],
    'A central security team must set a maximum permissions boundary across member accounts, preventing a disallowed AI service even if an account administrator grants access. Which control fits?',
    [
      ['B'],
      [
        ['A CloudWatch dashboard', 'Visibility does not prevent a call.'],
        [
          'An AWS Organizations service control policy',
          'An SCP can restrict available permissions in member accounts.',
        ],
        ['A model card', 'Documentation is not an authorization boundary.'],
        ['A Bedrock system prompt', 'Text instructions cannot restrict AWS API authorization.'],
      ],
    ],
    'Organization-level guardrails limit what account-level IAM grants can achieve.',
    ['https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html'],
  ),
  question(
    56,
    'responsible-ai',
    ['transparency', 'accountability'],
    'A tenant receives an automated housing recommendation. Which TWO user-facing measures most directly improve transparency and recourse?',
    [
      ['A', 'E'],
      [
        [
          'Disclose the role and limitations of the automated recommendation',
          'People can understand how the system participates.',
        ],
        ['Treat every score as a binding decision', 'This removes meaningful review.'],
        ['Conceal automation to avoid confusing users', 'Concealment reduces transparency.'],
        [
          "Publish every tenant's raw training record",
          'This compromises privacy without providing appropriate recourse.',
        ],
        [
          'Provide a route to challenge a result with a human reviewer',
          'Recourse lets affected people seek correction.',
        ],
      ],
    ],
    'Transparency tells people how AI is used; recourse gives them a practical way to contest its effects.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html'],
  ),
  question(
    57,
    'foundation-models',
    ['agents', 'confirmation'],
    'An agent can cancel hotel bookings. Policy requires guests to approve the exact booking before it is canceled. Where should confirmation be enforced?',
    [
      ['A'],
      [
        [
          'Before invoking the cancellation operation',
          'The irreversible effect must wait for an explicit approval.',
        ],
        ['Only during knowledge-base ingestion', 'Ingestion is unrelated to an individual action.'],
        [
          'After the booking system acknowledges cancellation',
          'This is too late to prevent the change.',
        ],
        [
          'In a weekly report of canceled bookings',
          'A report provides retrospective visibility, not approval.',
        ],
      ],
    ],
    'Put human confirmation at the boundary between a proposal and the external side effect.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html'],
  ),
  question(
    58,
    'genai-fundamentals',
    ['generation', 'stop-sequences'],
    'A legacy parser expects a generated record to end at a known delimiter. Which inference control can stop generation when the delimiter occurs?',
    [
      ['C'],
      [
        ['A larger context window', 'This expands capacity without enforcing a boundary.'],
        ['A new embedding dimension', 'Embedding size does not terminate text generation.'],
        ['A stop sequence', 'A matching sequence signals termination.'],
        ['A higher top-P', 'This modifies token selection rather than termination.'],
      ],
    ],
    'Stop sequences identify textual boundaries, unlike a length cap that may cut through a record.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html'],
  ),
  question(
    59,
    'foundation-models',
    ['bedrock', 'capacity'],
    'A team has predictable sustained traffic to a supported Bedrock model and needs reserved model capacity. Which purchasing option should it evaluate?',
    [
      ['D'],
      [
        ['Prompt engineering', 'Wording changes do not reserve serving capacity.'],
        ['On-demand inference only', 'This does not purchase dedicated model capacity.'],
        [
          'Batch inference only',
          'Batching changes processing mode, not the stated reservation objective.',
        ],
        [
          'Provisioned Throughput',
          'It allocates purchased model capacity for supported configurations.',
        ],
      ],
    ],
    'Predictable demand and a capacity requirement justify comparing provisioned and on-demand economics.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html'],
  ),
  question(
    60,
    'foundation-models',
    ['prompt-design', 'delimiters'],
    'A summarizer confuses a pasted example report with the actual report to summarize. What should the prompt author try first?',
    [
      ['B'],
      [
        [
          'Embed both reports into a single number',
          'One number would not carry the full text required for summarization.',
        ],
        [
          'Give examples and current input distinct labeled boundaries',
          'This clarifies the role of each text block.',
        ],
        ['Put both reports under one unlabeled heading', 'That preserves the ambiguity.'],
        ['Increase the temperature', 'Randomness does not clarify which document is current.'],
      ],
    ],
    'Clear separation of instructions, demonstrations, and current input helps the model interpret their roles.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
  question(
    61,
    'ai-ml-fundamentals',
    ['classification', 'confusion-matrix'],
    'A classifier flags 80 reimbursements. Auditors confirm 60 are policy violations and 20 are allowed. What is precision for the violation class?',
    [
      ['D'],
      [
        [
          'It cannot be calculated without knowing missed violations',
          'Missed violations are needed for recall, not precision.',
        ],
        ['25%', 'This is the fraction of alerts that were incorrect.'],
        ['80%', 'Eighty is the alert count, not the percentage correct.'],
        ['75%', 'Sixty of the eighty positive predictions are correct.'],
      ],
    ],
    'Precision divides true positive predictions by all positive predictions: 60 / 80.',
    ['https://docs.aws.amazon.com/machine-learning/latest/dg/binary-classification.html'],
  ),
  question(
    62,
    'ai-ml-fundamentals',
    ['polly', 'speech'],
    'A transit authority has approved alert text and needs audio in a selectable synthetic voice. Which service should the authority use?',
    [
      ['D'],
      [
        ['Amazon Transcribe', 'Transcription goes from audio to text.'],
        ['Amazon Textract', 'Textract extracts text and structure from documents.'],
        ['Amazon Comprehend', 'Text analysis does not produce a spoken recording.'],
        ['Amazon Polly', 'Polly synthesizes speech from text.'],
      ],
    ],
    'The key requirement is text-to-speech, not speech recognition or document extraction.',
    ['https://docs.aws.amazon.com/polly/latest/dg/what-is.html'],
  ),
  question(
    63,
    'genai-fundamentals',
    ['generation', 'length'],
    'Generated catalog blurbs stop mid-sentence. The response metadata reports the configured maximum token count was reached. Which change most directly addresses this cause?',
    [
      ['C'],
      [
        [
          'Increase the nearest-neighbor count',
          'More retrieved documents do not extend output allowance.',
        ],
        [
          'Remove examples from the evaluation set',
          "Evaluation size does not affect a live request's cap.",
        ],
        [
          'Allow a larger output budget within the model limit',
          'The reported stop reason identifies a length cap.',
        ],
        ['Reduce the temperature to zero', 'Sampling changes do not raise the output ceiling.'],
      ],
    ],
    'Check the termination reason before changing unrelated prompt or retrieval settings.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html'],
  ),
  question(
    64,
    'responsible-ai',
    ['model-cards', 'governance'],
    'A team hands a trained model to another division. What document should capture its training context, intended use, evaluation results, and limitations in SageMaker?',
    [
      ['D'],
      [
        ['A deployment endpoint name', 'An identifier is not documentation of limitations.'],
        ['An instance utilization alarm', 'It reports an operational condition only.'],
        ['A prompt transcript', 'One interaction cannot document the trained model.'],
        ['A model card', 'It records standardized governance information about a model.'],
      ],
    ],
    'Model cards help downstream owners decide whether a model is appropriate for a new use.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html'],
  ),
  question(
    65,
    'foundation-models',
    ['agents', 'orchestration'],
    'An assistant receives a goal, finds a free meeting time, and then books it. What distinguishes an agent from a single plain text completion here?',
    [
      ['A'],
      [
        [
          'It coordinates tool calls and uses their results to complete the task',
          'The workflow needs external state and an action.',
        ],
        [
          'It stores every conversation in model weights',
          'Agents do not require continual retraining.',
        ],
        ['It always uses a larger context window', 'Window size does not supply orchestration.'],
        [
          'It generates a longer confirmation message',
          'Response length is unrelated to booking a meeting.',
        ],
      ],
    ],
    'An agent can plan steps and interact with tools; prose alone does not create a booking.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html'],
  ),
];
