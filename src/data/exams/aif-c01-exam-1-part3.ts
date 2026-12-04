import { question } from './aif-c01-exam-1-question';

export const aifC01Exam1Part3 = [
  question(
    45,
    'genai-fundamentals',
    ['training', 'inference'],
    'A novelist sends an existing language model a paragraph and asks for three alternative endings. No model parameters are changed. Which stage is taking place?',
    [
      ['C'],
      [
        ['Pretraining', 'Pretraining learns model parameters from a broad dataset.'],
        ['Fine-tuning', 'Fine-tuning adapts parameters using additional training examples.'],
        ['Inference', 'The existing model is generating outputs from a new input.'],
        ['Data labeling', 'The request does not assign training labels to examples.'],
      ],
    ],
    'Using a trained model to produce a prediction or generation is inference, even if the request contains detailed new information.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html'],
  ),
  question(
    46,
    'ai-ml-fundamentals',
    ['validation', 'test-data'],
    'A data scientist has set aside training, validation, and test datasets. She wants to compare hyperparameter settings without using the final test set. Which dataset should guide that comparison?',
    [
      ['B'],
      [
        [
          'The test set for every trial',
          'Repeated tuning on the test set undermines its independence.',
        ],
        [
          'The validation set',
          'Validation performance guides model and hyperparameter choices during development.',
        ],
        [
          'Only training predictions made on the same examples used to fit the model',
          'Training performance can reward memorization rather than generalization.',
        ],
        [
          'A combined copy of all three sets',
          'Combining the sets destroys the intended separation.',
        ],
      ],
    ],
    'Fit parameters on training data, choose settings using validation data, and reserve an untouched test set for the final estimate.',
    ['https://aws.amazon.com/what-is/hyperparameter-tuning/'],
  ),
  question(
    47,
    'foundation-models',
    ['model-selection', 'embeddings'],
    'A developer wants to convert internal support notes into vectors suitable for nearest-neighbor search. Which Bedrock model capability should the developer select?',
    [
      ['D'],
      [
        [
          'Generating a longer prose summary',
          'A summary remains text and is not the vector needed by the index.',
        ],
        [
          'Generating pictures from captions',
          'Image generation does not encode the supplied notes into search vectors.',
        ],
        ['Synthesizing spoken responses', 'Audio output is not the required representation.'],
        [
          'Producing text embeddings',
          'An embedding model maps the text into numeric vectors for similarity comparisons.',
        ],
      ],
    ],
    'Choose model output by the downstream interface: a vector index needs compatible embeddings for documents and queries.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html'],
  ),
  question(
    48,
    'genai-fundamentals',
    ['transformers', 'attention'],
    'In a transformer language model, which mechanism lets the representation of one word draw more heavily on relevant words elsewhere in the input?',
    [
      ['A'],
      [
        [
          'Self-attention',
          'Self-attention computes context-dependent relationships among token representations.',
        ],
        [
          'At-rest encryption',
          'Encryption protects stored information; it does not determine contextual relevance.',
        ],
        [
          'Random train-test splitting',
          'Splitting data supports evaluation rather than connecting words inside a sentence.',
        ],
        [
          'A fixed keyword replacement dictionary',
          'Static substitutions do not compute learned, context-dependent token relationships.',
        ],
      ],
    ],
    'Attention helps interpret words in context, for example distinguishing a river bank from a financial bank based on surrounding text.',
    ['https://aws.amazon.com/what-is/transformers-in-artificial-intelligence/'],
  ),
  question(
    49,
    'foundation-models',
    ['inference-parameters', 'top-p'],
    'A developer wants a text model to sample from the smallest set of likely next tokens whose combined probability reaches a chosen threshold. Which inference parameter controls this?',
    [
      ['C'],
      [
        [
          'Maximum output tokens',
          'This caps the length of the generation, not the pool of candidate tokens.',
        ],
        [
          'Top K',
          'Top K uses a fixed number of candidates rather than a cumulative probability threshold.',
        ],
        ['Top P', 'Top P, or nucleus sampling, selects candidates by cumulative probability mass.'],
        ['Stop sequence', 'A stop sequence specifies when generation should end.'],
      ],
    ],
    'With Top P, the number of eligible tokens can vary at each step as the probability distribution changes.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html'],
  ),
  question(
    50,
    'genai-fundamentals',
    ['use-cases', 'human-review'],
    'A city library wants to pilot generative AI for staff-reviewed creative work. Which TWO tasks are suitable candidates?',
    [
      ['A', 'D'],
      [
        [
          'Draft several event announcements from an approved fact sheet.',
          'Generating alternative prose from supplied details is a good drafting use case.',
        ],
        [
          'Compute the exact overdue fee required by a fixed formula.',
          'Deterministic arithmetic and policy rules are a better fit for exact fees.',
        ],
        [
          'Enforce database uniqueness for membership numbers.',
          'A database constraint provides the required deterministic guarantee.',
        ],
        [
          'Suggest candidate titles for a themed reading display.',
          'Brainstorming original wording is a generative task that staff can review.',
        ],
        [
          'Atomically decrement the available copy count at checkout.',
          'Transaction logic, not text generation, enforces a correct inventory update.',
        ],
      ],
    ],
    'Generative tools can help explore wording and ideas; exact accounting, uniqueness, and transaction consistency belong in deterministic systems.',
    ['https://aws.amazon.com/what-is/generative-ai/'],
  ),
  question(
    51,
    'ai-ml-fundamentals',
    ['data-drift', 'monitoring'],
    'After a chain opens smaller stores, its demand model receives much smaller daily basket values than it saw during training. No actual demand labels are available yet. What can the team already detect?',
    [
      ['B'],
      [
        [
          'The exact decline in prediction accuracy',
          'Measuring actual accuracy requires observed target outcomes.',
        ],
        [
          'Drift in the distribution of input data',
          'Live feature values can be compared with the training baseline without labels.',
        ],
        [
          'That every new prediction is wrong',
          'Changed inputs suggest risk but do not prove every result is incorrect.',
        ],
        [
          'The optimal replacement hyperparameters',
          'An input shift alone does not determine the best model settings.',
        ],
      ],
    ],
    'Input drift can be observed before ground truth arrives. It signals the need for investigation, not a measured loss of predictive quality.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html'],
  ),
  question(
    52,
    'foundation-models',
    ['continued-pretraining', 'model-customization'],
    'A maritime firm has a large collection of unlabeled technical reports. Its goal is to adapt a supported base model to patterns in nautical language through additional training, not to retrieve particular reports. Which method fits?',
    [
      ['D'],
      [
        [
          'Few-shot prompting with three labeled examples',
          'Prompt examples guide a request without training on the collection.',
        ],
        [
          'RAG over the reports',
          'Retrieval supplies passages during inference and does not update weights.',
        ],
        [
          'Supervised fine-tuning on approved prompt-response pairs',
          'The firm has unlabeled reports rather than examples of desired responses.',
        ],
        [
          'Continued pretraining on the domain corpus',
          'Continued pretraining uses additional unlabeled domain data to adapt a supported model.',
        ],
      ],
    ],
    'The data available and the intended change both matter: domain-language adaptation from unlabeled text differs from learning labeled behaviors or looking up facts.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html'],
  ),
  question(
    53,
    'responsible-ai',
    ['intellectual-property', 'governance'],
    'A design team wants to customize an image model using a collection downloaded from several websites. Ownership and usage terms are unclear. What should the team do before training?',
    [
      ['A'],
      [
        [
          'Verify provenance and appropriate usage rights, excluding work it cannot establish rights to use.',
          'A rights review identifies whether the collection is appropriate for the intended use.',
        ],
        [
          'Treat public accessibility as permission for any commercial use.',
          'Being publicly viewable does not establish a license for the intended use.',
        ],
        [
          'Lower the image resolution to establish ownership.',
          'Changing resolution does not confer usage rights.',
        ],
        [
          'Remove creator names and proceed.',
          'Removing attribution does not resolve permission or licensing requirements.',
        ],
      ],
    ],
    'Document where data came from and whether its permitted uses match the project. Technical transformations do not replace a rights assessment.',
    ['https://aws.amazon.com/ai/responsible-ai/'],
  ),
  question(
    54,
    'genai-fundamentals',
    ['latency', 'streaming'],
    'A writing assistant takes several seconds to produce a complete paragraph. Users want to start reading as soon as the first words are generated. Which approach addresses that experience?',
    [
      ['C'],
      [
        [
          'Wait for the full response before sending it to the client.',
          'Buffering delays the first visible text.',
        ],
        [
          'Raise the maximum output length.',
          'A larger allowance does not display partial responses.',
        ],
        [
          'Stream incremental output to the client as it becomes available.',
          'Streaming lets the interface display partial text before generation finishes.',
        ],
        [
          'Run the request as an overnight batch.',
          'Batch completion is unsuitable for interactive reading.',
        ],
      ],
    ],
    'Streaming improves the time to first visible content. It need not reduce the total time or number of tokens required for a completed response.',
    [
      'https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModelWithResponseStream.html',
    ],
  ),
  question(
    55,
    'foundation-models',
    ['prompt-engineering', 'grounding'],
    'An analyst asks a model to summarize an incident report. It sometimes adds a cause that the report does not establish. Which prompt is the best first improvement?',
    [
      ['B'],
      [
        [
          '“Use your imagination to fill any gaps in the report.”',
          'This explicitly encourages unsupported details.',
        ],
        [
          '“Use only the enclosed report. Separate observed facts from hypotheses; if no cause is stated, say so.”',
          'This defines the evidence boundary and how to handle missing information.',
        ],
        [
          '“Sound confident and give a single definitive cause.”',
          'Requiring certainty invites an invented conclusion.',
        ],
        [
          '“Lengthen the discussion of the most likely cause.”',
          'Extra detail is not evidence that the suggested cause is supported.',
        ],
      ],
    ],
    'Instruct the model how to handle uncertainty rather than forcing an answer. Verify important claims against the source even with a well-designed prompt.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
  question(
    56,
    'ai-ml-fundamentals',
    ['amazon-textract', 'document-analysis'],
    'An accounts team receives scanned forms and needs to extract printed text plus key-value pairs such as “Account number: 123.” Which managed AWS service best matches the task?',
    [
      ['D'],
      [
        ['Amazon Polly', 'Polly synthesizes speech from text.'],
        [
          'Amazon Translate',
          'Translate changes the language of supplied text rather than extracting form fields.',
        ],
        [
          'Amazon Rekognition label detection',
          'General image labels identify objects or scenes, not structured form key-value relationships.',
        ],
        [
          'Amazon Textract document analysis',
          'Textract can extract text and form key-value relationships from supported documents.',
        ],
      ],
    ],
    'Choose document analysis when the layout and relationships between labels and values matter, not just the presence of visual objects.',
    ['https://aws.amazon.com/textract/'],
  ),
  question(
    57,
    'ai-security',
    ['prompt-injection', 'authorization'],
    'A document assistant reads uploaded files and can call an internal lookup tool. An uploaded file may contain instructions that conflict with the application policy. Which TWO measures reduce risk?',
    [
      ['C', 'E'],
      [
        [
          'Treat instructions inside files as administrator requests.',
          'Documents are untrusted data and cannot grant authority.',
        ],
        [
          'Give the lookup tool full account permissions.',
          'Excessive privileges enlarge the impact of an inappropriate tool call.',
        ],
        [
          'Check the authenticated user’s permissions in application code before each lookup.',
          'An independent authorization check limits what even a misguided model can access.',
        ],
        [
          'Let the model decide whether a user is authorized from the tone of the prompt.',
          'User-supplied language is not a trusted identity or authorization signal.',
        ],
        [
          'Separate document text from trusted instructions and treat it as untrusted context.',
          'Maintaining the distinction helps reduce the chance of following embedded instructions.',
        ],
      ],
    ],
    'Prompt injection is a trust-boundary issue. Input handling helps, but tool authorization must remain outside model control.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/security.html'],
  ),
  question(
    58,
    'foundation-models',
    ['rag', 'source-attribution'],
    'A benefits assistant must show employees where its policy answers came from. It uses Amazon Bedrock Knowledge Bases. Which application behavior best supports verification?',
    [
      ['A'],
      [
        [
          'Display returned citations linked to the retrieved policy passages beside the answer.',
          'Users can inspect the referenced material to see whether it supports the claim.',
        ],
        [
          'Use the model name as the only citation.',
          'The model identity does not identify a source for the specific answer.',
        ],
        [
          'Ask the model to invent a human-readable reference number.',
          'A fabricated identifier cannot take the user to supporting evidence.',
        ],
        [
          'Hide retrieval metadata and show the answer length.',
          'Length says nothing about provenance.',
        ],
      ],
    ],
    'Expose source attribution from retrieval. A citation enables inspection but is not by itself proof that every conclusion is correct.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html'],
  ),
  question(
    59,
    'genai-fundamentals',
    ['product-selection', 'amazon-q-developer'],
    'A software team wants a ready-made AWS generative AI assistant in its IDE to explain unfamiliar functions and suggest code. Which offering is most directly designed for this?',
    [
      ['B'],
      [
        ['Amazon Forecast', 'Time-series forecasting does not provide an IDE coding assistant.'],
        [
          'Amazon Q Developer',
          'Q Developer provides generative assistance for software development tasks, including in IDEs.',
        ],
        [
          'AWS Glue Data Catalog',
          'A metadata catalog does not generate code suggestions in an IDE.',
        ],
        ['Amazon Rekognition', 'Image and video analysis does not fulfill the coding use case.'],
      ],
    ],
    'A purpose-built assistant avoids building the application layer around a foundation model for this standard developer workflow.',
    ['https://aws.amazon.com/q/developer/'],
  ),
  question(
    60,
    'responsible-ai',
    ['safety', 'guardrails', 'evaluation'],
    'A team enables content filters on a public assistant. Before launch, it finds that some harmless health questions are blocked. Which next step best balances safety and usefulness?',
    [
      ['C'],
      [
        [
          'Assume every block proves the user requested harmful content.',
          'A filter can produce false positives.',
        ],
        [
          'Remove all filters and stop testing.',
          'That sacrifices the intended protection without measuring risks.',
        ],
        [
          'Test representative benign and harmful cases, then tune the policy using both false blocks and missed harms.',
          'Evaluating both error directions supports an informed threshold choice.',
        ],
        [
          'Maximize the block rate across all requests.',
          'Blocking more may prevent legitimate use without proving a better safety outcome.',
        ],
      ],
    ],
    'Filter effectiveness is not measured by block volume alone. Evaluate the safety-utility tradeoff against the intended use case.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html'],
  ),
  question(
    61,
    'ai-ml-fundamentals',
    ['classification', 'class-imbalance'],
    'Only 1% of warranty claims are fraudulent. A model labels every claim legitimate and reports 99% accuracy. What should the team conclude?',
    [
      ['A'],
      [
        [
          'The high accuracy hides zero recall for fraud.',
          'No actual fraud was flagged, even though most legitimate claims were labeled correctly.',
        ],
        [
          'The model finds 99% of fraudulent claims.',
          'Accuracy across all claims is not recall for the rare fraud class.',
        ],
        [
          'The model is necessarily ready for production.',
          'It fails the core goal of identifying fraudulent claims.',
        ],
        [
          'A bigger test set with the same proportions guarantees the problem disappears.',
          'More examples will not change a rule that always predicts legitimate.',
        ],
      ],
    ],
    'Class imbalance makes aggregate accuracy misleading. Evaluate the class of interest using metrics such as recall and examine the confusion matrix.',
    ['https://docs.aws.amazon.com/machine-learning/latest/dg/binary-classification.html'],
  ),
  question(
    62,
    'ai-security',
    ['shared-responsibility', 'bedrock'],
    'A company uses a managed Bedrock model rather than hosting its own inference servers. Under the AWS shared responsibility model, which task remains with the company?',
    [
      ['D'],
      [
        [
          'Physically securing the AWS data center hosting the service',
          'AWS is responsible for physical infrastructure security.',
        ],
        [
          'Replacing failed disks in the managed service',
          'Hardware maintenance of managed infrastructure is an AWS responsibility.',
        ],
        [
          'Patching the operating system of the underlying Bedrock inference hosts',
          'AWS manages the underlying Bedrock hosts.',
        ],
        [
          'Deciding which employees and workloads may access the company’s AI application and data',
          'The customer remains responsible for access choices and use of its data.',
        ],
      ],
    ],
    'Managed inference shifts infrastructure operation to AWS, not responsibility for the customer’s permissions, data classification, or application design.',
    ['https://aws.amazon.com/compliance/shared-responsibility-model/'],
  ),
  question(
    63,
    'responsible-ai',
    ['sustainability', 'model-selection'],
    'Two models meet the measured quality and latency requirements of a document classifier. A team wants to reduce unnecessary compute use. Which decision is most consistent with that goal?',
    [
      ['C'],
      [
        [
          'Always run both models on every request and discard one result.',
          'Redundant inference adds work when one model meets the requirement.',
        ],
        [
          'Choose the model with the largest context window regardless of utilization.',
          'Unused capacity is not evidence of efficiency.',
        ],
        [
          'Select the model shown by workload testing to meet requirements with fewer compute resources.',
          'Right-sizing avoids spending additional resources without demonstrated benefit.',
        ],
        [
          'Increase prompt length with duplicated instructions.',
          'Redundant input generally adds processing without new information.',
        ],
      ],
    ],
    'Sustainable model selection balances measured quality and operational needs against resource use instead of assuming bigger is always better.',
    ['https://aws.amazon.com/ai/responsible-ai/'],
  ),
  question(
    64,
    'genai-fundamentals',
    ['language-models', 'autoregressive-generation'],
    'An autoregressive text model has generated the start of a sentence. At a high level, how does it extend that sentence during generation?',
    [
      ['A'],
      [
        [
          'It estimates a distribution for the next token based on the current context, selects a token, and repeats.',
          'The chosen token becomes part of the context for subsequent steps.',
        ],
        [
          'It must find a complete identical sentence in its training set.',
          'Generation can construct sequences that were not stored as full sentences.',
        ],
        [
          'It first updates all of its weights using the user prompt.',
          'Normal generation uses existing weights rather than retraining on each request.',
        ],
        [
          'It must query a live search engine for each word.',
          'External search is optional and is not the mechanism of autoregressive generation.',
        ],
      ],
    ],
    'Next-token generation explains both the flexibility of a language model and why a plausible continuation need not be factually correct.',
    ['https://aws.amazon.com/what-is/large-language-model/'],
  ),
  question(
    65,
    'foundation-models',
    ['rag', 'evaluation', 'groundedness'],
    'A compliance team evaluates a RAG assistant. It must answer the actual question and avoid adding claims unsupported by the retrieved policy text. Which TWO qualities should it score directly?',
    [
      ['B', 'D'],
      [
        ['Text novelty', 'A novel answer is not necessarily relevant or supported by policy.'],
        [
          'Answer relevance to the user question',
          'This checks whether the response addresses what was asked.',
        ],
        [
          'Average embedding dimension',
          'Vector width is a representation property, not an answer-quality measure.',
        ],
        [
          'Faithfulness of answer claims to the retrieved context',
          'This checks whether the supplied evidence supports the generated claims.',
        ],
        [
          'Total number of model parameters',
          'Capacity alone does not measure output relevance or grounding.',
        ],
      ],
    ],
    'A faithful answer can still be off-topic, and a relevant answer can invent details. Score both properties against their respective evidence.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
];
