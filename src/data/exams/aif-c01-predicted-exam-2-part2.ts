import { question } from './aif-c01-predicted-exam-2-question';

export const aifC01PredictedExam2Part2 = [
  question(
    23,
    'ai-ml-fundamentals',
    ['features', 'training-serving-skew'],
    'A churn model was trained using revenue in dollars, but the live API supplies cents. What failed?',
    [
      ['B'],
      [
        ['The choice of output language', 'The problem is numeric scale.'],
        [
          'Consistency of feature transformations',
          'Training-serving skew arises when live features are produced differently from their training counterparts.',
        ],
        ['The number of predicted classes', 'Changing classes will not repair the unit mismatch.'],
        [
          'Availability of supervised labels',
          'The observed mismatch is independent of label count.',
        ],
      ],
    ],
    'Training-serving skew arises when live features are produced differently from their training counterparts.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html'],
  ),
  question(
    24,
    'genai-fundamentals',
    ['evaluation', 'latency'],
    'A voice agent feels sluggish before it starts speaking although it finishes answers quickly. Which model-serving metric most directly measures the initial delay?',
    [
      ['D'],
      [
        ['Answer factuality score', 'Quality and response timing are different.'],
        ['Number of documents indexed', 'Corpus size is not a direct latency measurement.'],
        ['Total training duration', 'Training is not on the serving path.'],
        [
          'Time to first token',
          'Time to first token isolates the wait until generation starts arriving rather than total completion time.',
        ],
      ],
    ],
    'Time to first token isolates the wait until generation starts arriving rather than total completion time.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    25,
    'foundation-models',
    ['flows', 'conditional-routing'],
    'A product description workflow should send incomplete drafts to a revision node and complete drafts to publication review. What kind of flow node selects the path?',
    [
      ['A'],
      [
        [
          'A condition node',
          'A condition node routes flow execution according to the evaluated condition.',
        ],
        ['A ciphertext blob', 'Encryption is unrelated to branching.'],
        ['An embedding vector', 'A vector is data, not a path selector.'],
        ['A stop token', 'It ends generation rather than choosing a workflow branch.'],
      ],
    ],
    'A condition node routes flow execution according to the evaluated condition.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html'],
  ),
  question(
    26,
    'ai-security',
    ['protect', 'residency'],
    'A contract requires inference processing to remain within approved geographic locations. Before enabling cross-Region inference, what must be verified?',
    [
      ['A'],
      [
        [
          'Every possible destination Region meets the contract',
          'The routing destinations permitted by the selected inference profile must satisfy location restrictions.',
        ],
        ['The request is short enough', 'Token length is irrelevant to residency.'],
        [
          'The prompt contains the name of the desired city',
          'Prompt text is not a residency control.',
        ],
        [
          'The user interface displays the home Region',
          'UI labels do not restrict service routing.',
        ],
      ],
    ],
    'The routing destinations permitted by the selected inference profile must satisfy location restrictions.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html'],
  ),
  question(
    27,
    'ai-ml-fundamentals',
    ['vision', 'objects'],
    'An archive needs general objects and scenes labeled in ordinary photos without training its own model. Which service is the closest fit?',
    [
      ['C'],
      [
        ['Amazon Textract expense analysis', 'Expense extraction targets receipts and invoices.'],
        ['Amazon Transcribe', 'Transcribe handles speech.'],
        [
          'Amazon Rekognition Image',
          'Amazon Rekognition Image provides pretrained label detection for objects and scenes.',
        ],
        ['Amazon Translate', 'Translation changes text language.'],
      ],
    ],
    'Amazon Rekognition Image provides pretrained label detection for objects and scenes.',
    ['https://docs.aws.amazon.com/rekognition/latest/dg/what-is.html'],
  ),
  question(
    28,
    'genai-fundamentals',
    ['fm', 'non-generative'],
    'A team proposes sending every problem to an LLM. Which requirements are better served directly by deterministic application logic? (Select TWO.)',
    [
      ['B', 'C'],
      [
        ['Draft a friendly announcement in varied language', 'This is a natural generation task.'],
        [
          'Reject strings that do not match a defined identifier pattern',
          'Exact rules and arithmetic are straightforward to implement and test without probabilistic text generation.',
        ],
        [
          'Apply a fixed published tax formula',
          'Exact rules and arithmetic are straightforward to implement and test without probabilistic text generation.',
        ],
        ['Create alternate story endings', 'New narrative content suits generation.'],
        ['Compose product descriptions in a chosen tone', 'This also calls for text generation.'],
      ],
    ],
    'Exact rules and arithmetic are straightforward to implement and test without probabilistic text generation.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html'],
  ),
  question(
    29,
    'responsible-ai',
    ['fair', 'thresholds'],
    'A screening system has similar overall accuracy for two populations. Stakeholders specifically worry that qualified people are missed in one group. What should be compared?',
    [
      ['A'],
      [
        [
          'False-negative rate by group',
          'False-negative rates measure missed qualified applicants within each actual qualified group.',
        ],
        ['Average document length alone', 'This does not measure missed qualified applicants.'],
        ['Overall accuracy once more', 'Aggregate accuracy can mask this particular error.'],
        ['Number of model versions deployed', 'Version count is not an outcome metric.'],
      ],
    ],
    'False-negative rates measure missed qualified applicants within each actual qualified group.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-fairness-and-explainability.html'],
  ),
  question(
    30,
    'genai-fundamentals',
    ['model', 'text-to-image'],
    'A furniture maker wants new mood-board images from written descriptions and does not need to classify existing photos. Which model family fits?',
    [
      ['B'],
      [
        ['Speech recognition', 'Recognition outputs transcripts.'],
        [
          'Text-to-image generation',
          'An image generation model synthesizes visual content conditioned on text.',
        ],
        ['Text embedding', 'Embeddings encode text as vectors.'],
        ['Image classification', 'Classification returns labels for existing images.'],
      ],
    ],
    'An image generation model synthesizes visual content conditioned on text.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html'],
  ),
  question(
    31,
    'responsible-ai',
    ['evaluation', 'sustainability'],
    'A catalog classifier meets its quality target with both a small and a large model. A sustainability review asks for the most defensible next step. What should the team do?',
    [
      ['D'],
      [
        [
          'Remove all quality checks to save compute',
          'Without quality checks the outputs are not equivalent.',
        ],
        ['Assume the most parameters always minimize energy', 'That assumption is unsupported.'],
        ['Compare only logo colors', 'Branding is not resource measurement.'],
        [
          'Benchmark resource use per accepted classification under realistic load',
          'Compare resource use at equivalent workload and acceptable quality instead of equating size alone with total impact.',
        ],
      ],
    ],
    'Compare resource use at equivalent workload and acceptable quality instead of equating size alone with total impact.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    32,
    'ai-ml-fundamentals',
    ['ml', 'inference'],
    'A frozen defect detector scores each new photo while its parameters stay fixed. Which lifecycle phase is running?',
    [
      ['A'],
      [
        [
          'Inference',
          'Applying learned parameters to new inputs is inference; it is not another training iteration.',
        ],
        ['Data annotation', 'The detector is predicting rather than creating verified labels.'],
        ['Pretraining', 'Pretraining learns model parameters.'],
        ['Hyperparameter search', 'No candidate configurations are compared.'],
      ],
    ],
    'Applying learned parameters to new inputs is inference; it is not another training iteration.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html'],
  ),
  question(
    33,
    'responsible-ai',
    ['fair', 'proxy'],
    'A hiring team removes protected attributes but its model still favors applicants from certain neighborhoods. Why is disparity still possible?',
    [
      ['C'],
      [
        [
          'All regional differences prove intentional discrimination',
          'A difference requires investigation, not an assumption of intent.',
        ],
        ['Fairness only matters during training', 'Deployment outcomes can reveal disparities.'],
        [
          'Postal and related features can encode correlated information',
          'Remaining features may act as proxies for protected characteristics, so omitting an explicit attribute is insufficient.',
        ],
        ['Removing a column mathematically guarantees fairness', 'Correlated signals can remain.'],
      ],
    ],
    'Remaining features may act as proxies for protected characteristics, so omitting an explicit attribute is insufficient.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-fairness-and-explainability.html'],
  ),
  question(
    34,
    'ai-security',
    ['registry', 'approval-record'],
    'A regulated team wants an explicit approval state for trained model versions before a deployment workflow releases them. Which SageMaker capability fits?',
    [
      ['B'],
      [
        ['A bigger instance family', 'Capacity does not record approval.'],
        [
          'SageMaker Model Registry',
          'Model Registry supports versioned model packages and approval status that a deployment process can check.',
        ],
        ['A standalone token counter', 'Counting tokens does not approve artifacts.'],
        ['Amazon Polly lexicons', 'Lexicons manage pronunciation.'],
      ],
    ],
    'Model Registry supports versioned model packages and approval status that a deployment process can check.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html'],
  ),
  question(
    35,
    'ai-ml-fundamentals',
    ['ml', 'hyperparameters'],
    'A practitioner sets the learning rate before fitting a neural network. How does it differ from a learned weight?',
    [
      ['D'],
      [
        ['It is a feature extracted from each record', 'Learning rate is training configuration.'],
        ['It is a validation label', 'Labels are expected outcomes.'],
        ['It is an output class', 'Classes are prediction targets.'],
        [
          'It is a hyperparameter',
          'The learning rate controls the optimization process, whereas training adjusts weights using data.',
        ],
      ],
    ],
    'The learning rate controls the optimization process, whereas training adjusts weights using data.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html'],
  ),
  question(
    36,
    'foundation-models',
    ['guard', 'apply-guardrail'],
    'A company already uses a non-Bedrock inference endpoint but wants to evaluate text with Bedrock Guardrails separately. Which operation supports this design?',
    [
      ['A'],
      [
        [
          'ApplyGuardrail',
          'The ApplyGuardrail API can assess supplied content independently of where it was generated.',
        ],
        ['Retrieve', 'Retrieve searches a knowledge base.'],
        ['ListFoundationModels', 'Listing models does not assess text.'],
        ['CreateModelCustomizationJob', 'Model customization does not screen individual messages.'],
      ],
    ],
    'The ApplyGuardrail API can assess supplied content independently of where it was generated.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html'],
  ),
  question(
    37,
    'ai-ml-fundamentals',
    ['classification', 'binary-classification'],
    'A utilities team needs the probability that a meter will fail in the next 30 days. It has records labeled failed or did not fail. Which learning task matches these labels?',
    [
      ['C'],
      [
        [
          'Regression on days until failure',
          'The target provided is a yes/no outcome, not time remaining.',
        ],
        ['Text summarization', 'No narrative output is needed.'],
        [
          'Binary classification',
          'The target is membership in one of two classes, even when the output is a probability.',
        ],
        ['Unsupervised clustering', 'The labels directly support supervision.'],
      ],
    ],
    'The target is membership in one of two classes, even when the output is a probability.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost.html'],
  ),
  question(
    38,
    'responsible-ai',
    ['human', 'synthetic-media'],
    'A tourism campaign releases realistic synthetic audio of a historical figure. Which practice helps listeners understand what they are hearing?',
    [
      ['B'],
      [
        ['Label it as original archive audio', 'That misrepresents provenance.'],
        [
          'Disclose that the voice is AI-generated',
          'Clear labeling distinguishes generated speech from an authentic historical recording.',
        ],
        ['Increase audio bitrate', 'Audio quality does not disclose origin.'],
        ['Discard the generation record', 'This reduces traceability.'],
      ],
    ],
    'Clear labeling distinguishes generated speech from an authentic historical recording.',
    ['https://docs.aws.amazon.com/augmented-ai/latest/dg/what-is-a2i.html'],
  ),
  question(
    39,
    'foundation-models',
    ['tools', 'tool-result'],
    'A model requests a weather function through the Converse API. The application uses client-side tools. What should happen next?',
    [
      ['A'],
      [
        [
          'Run the authorized lookup and send a tool result in the conversation',
          'The client executes the allowed tool and returns its result so the model can complete the answer with real data.',
        ],
        ['Treat the tool request as the weather reading', 'A requested call is not a result.'],
        ['Train the model on the API name', 'Training does not perform the lookup.'],
        [
          'End the conversation before obtaining any data',
          'This cannot answer using current weather.',
        ],
      ],
    ],
    'The client executes the allowed tool and returns its result so the model can complete the answer with real data.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use.html'],
  ),
  question(
    40,
    'ai-ml-fundamentals',
    ['monitor', 'production-monitoring'],
    'A delivered-parcel estimator runs for several months. Which monitoring signals separately address operational health and predictive quality? (Select TWO.)',
    [
      ['C', 'D'],
      [
        [
          'Use training set size as a live latency metric',
          'Dataset size is not measured service response time.',
        ],
        [
          'Count registry entries as the sole quality metric',
          'Version count does not measure accuracy.',
        ],
        [
          'Compare predictions with actual delivery times once known',
          'Service latency measures serving health, while errors against subsequently observed outcomes measure predictive performance.',
        ],
        [
          'Monitor endpoint latency against the service objective',
          'Service latency measures serving health, while errors against subsequently observed outcomes measure predictive performance.',
        ],
        [
          'Treat a successful HTTP status as proof of accurate predictions',
          'Transport success does not imply correctness.',
        ],
      ],
    ],
    'Service latency measures serving health, while errors against subsequently observed outcomes measure predictive performance.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html'],
  ),
  question(
    41,
    'genai-fundamentals',
    ['fm', 'foundation-models'],
    'A publisher uses the same pretrained model for headline writing, translation, and dialogue through instructions. What property makes it a foundation model use case?',
    [
      ['D'],
      [
        ['A requirement to hold one model per prompt', 'The example reuses one model.'],
        [
          'Exclusive reliance on structured tables',
          'Foundation models can use multiple data types.',
        ],
        [
          'A guarantee that all tasks are equally accurate',
          'Each target task still needs evaluation.',
        ],
        [
          'Reuse of a broadly pretrained model across tasks',
          'Broad pretraining supports adaptation to many downstream tasks rather than training a separate task-specific learner from scratch.',
        ],
      ],
    ],
    'Broad pretraining supports adaptation to many downstream tasks rather than training a separate task-specific learner from scratch.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html'],
  ),
  question(
    42,
    'genai-fundamentals',
    ['batch', 'online-inference'],
    'A patient portal must reply while a user waits; a separate nightly report can finish by morning. Which task most clearly requires synchronous inference?',
    [
      ['A'],
      [
        [
          'Answering the active portal user',
          'The interactive portal request has an immediate response deadline, unlike the offline report.',
        ],
        ['Producing the nightly report', 'The deadline allows offline processing.'],
        ['Recomputing historical summaries for research', 'No interactive wait is specified.'],
        ["Preparing next month's archive index", 'This can be asynchronous.'],
      ],
    ],
    'The interactive portal request has an immediate response deadline, unlike the offline report.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html'],
  ),
  question(
    43,
    'ai-ml-fundamentals',
    ['translate', 'localization'],
    'A help desk needs existing German support messages rendered in Portuguese, preserving their meaning. Which specialized service fits?',
    [
      ['C'],
      [
        ['Amazon Comprehend sentiment', 'Sentiment classification does not translate the message.'],
        ['Amazon Polly', 'Speech synthesis is not written translation.'],
        [
          'Amazon Translate',
          'Amazon Translate performs machine translation between supported languages.',
        ],
        ['Amazon Textract', 'Text extraction does not change languages.'],
      ],
    ],
    'Amazon Translate performs machine translation between supported languages.',
    ['https://docs.aws.amazon.com/translate/latest/dg/what-is.html'],
  ),
  question(
    44,
    'foundation-models',
    ['evaluation', 'task-fit'],
    'A team compares two FMs for transforming clinical shorthand into plain language. Which dataset is most useful for selecting the model?',
    [
      ['A'],
      [
        [
          'Representative de-identified shorthand paired with reviewed explanations',
          'Held-out representative examples reviewed for meaning preservation measure the intended transformation in its deployment context.',
        ],
        ['A generic list of famous quotes', 'It does not represent clinical shorthand.'],
        ["The candidates' marketing claims", 'Claims are not observed task outcomes.'],
        ['Only examples used to tune the prompts', 'They provide an optimistic estimate.'],
      ],
    ],
    'Held-out representative examples reviewed for meaning preservation measure the intended transformation in its deployment context.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
];
