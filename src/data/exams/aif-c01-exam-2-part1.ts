import { question } from './aif-c01-exam-2-question';

export const aifC01Exam2Part1 = [
  question(
    1,
    'foundation-models',
    ['fine-tuning', 'datasets'],
    'A company prepares supervised fine-tuning data for a supported instruction model. Which TWO items belong in a high-quality training pair?',
    [
      ['B', 'D'],
      [
        [
          'The IAM secret key used by the trainer',
          'A credential is not a training target or input requirement.',
        ],
        [
          'An input representative of a production request',
          'The model needs examples of the tasks it will receive.',
        ],
        ['A random output from an unrelated task', 'Unrelated targets teach the wrong behavior.'],
        [
          'A reviewed target response in the desired form',
          'The target supplies the behavior to learn.',
        ],
        [
          "The production endpoint's average CPU utilization",
          'Fleet telemetry is not a desired answer.',
        ],
      ],
    ],
    'Supervised customization maps representative inputs to curated expected outputs.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html'],
  ),
  question(
    2,
    'foundation-models',
    ['guardrails', 'pii'],
    'A developer wants phone numbers in assistant responses replaced with a placeholder instead of rejecting an otherwise useful reply. Which Bedrock guardrail setting fits?',
    [
      ['D'],
      [
        ['Increase top-K', 'Sampling has no explicit masking behavior.'],
        [
          'Block the entire request whenever any topic is detected',
          'This discards the useful answer.',
        ],
        [
          'Add telephone support as a denied topic',
          'Discussion of phones is not the same as a phone number.',
        ],
        [
          'Configure a sensitive information filter to anonymize the supported entity',
          'Anonymization masks detected values while retaining other text.',
        ],
      ],
    ],
    'Sensitive information policies distinguish masking detected values from blocking the interaction.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html'],
  ),
  question(
    3,
    'genai-fundamentals',
    ['summarization', 'validation'],
    'A summarizer occasionally changes unit symbols in lab notes. The original measurements must be reproduced verbatim. What should the team do before displaying a summary?',
    [
      ['A'],
      [
        [
          'Check generated measurements against the source and reject mismatches',
          'A source comparison tests the strict requirement.',
        ],
        ['Increase sampling randomness', 'More variation cannot enforce exact copying.'],
        ['Accept every output below the token cap', 'Length is unrelated to numeric fidelity.'],
        ['Check whether the summary sounds scientific', 'Fluency does not verify units.'],
      ],
    ],
    'Use a deterministic check for exact values when an error would defeat the task.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
  question(
    4,
    'foundation-models',
    ['prompt-engineering', 'examples'],
    'A team supplies examples of refund decisions in a prompt. All examples are approvals, but production also includes denials. Which improvement should it test?',
    [
      ['C'],
      [
        [
          'Remove the task instructions and keep approvals only',
          'The label space becomes less clear.',
        ],
        ['Set a higher output token ceiling', 'Answer length does not show how to handle denials.'],
        [
          'Include representative approvals and denials with their expected outputs',
          'This demonstrates both behaviors required by the task.',
        ],
        [
          'Repeat the approval example many more times',
          'Repetition increases the one-sided signal.',
        ],
      ],
    ],
    'Examples should illustrate the range of decisions the model must make.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
  question(
    5,
    'foundation-models',
    ['knowledge-bases', 'ingestion'],
    "An S3-backed knowledge base still returns last month's timetable after the source object was replaced. The team has not synchronized the data source. What should it do first?",
    [
      ['B'],
      [
        [
          'Retrain the text generator on all timetables',
          'The stale component is the retrieval index.',
        ],
        [
          'Run a data source sync and confirm ingestion succeeded',
          'The index must incorporate source changes.',
        ],
        ['Add a second chat turn', 'Another turn does not update the data source.'],
        ['Increase the response temperature', 'Sampling cannot refresh indexed content.'],
      ],
    ],
    'Changing an object and updating the search index are separate operations.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html'],
  ),
  question(
    6,
    'genai-fundamentals',
    ['model-selection', 'latency'],
    'An app reports average completion time of two seconds, but users complain about very slow responses during busy periods. Which metric best exposes the problem?',
    [
      ['D'],
      [
        [
          'Average prompt length alone',
          'Length can affect latency but does not measure user wait time.',
        ],
        ['Monthly mean token price', 'Price is not response latency.'],
        ['Training loss of the base model', 'Training fit does not measure live delays.'],
        [
          '95th-percentile end-to-end response latency during busy periods',
          'A high percentile reveals slower requests hidden by the mean.',
        ],
      ],
    ],
    'Measure tail latency in the traffic conditions where users experience delays.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    7,
    'foundation-models',
    ['chunking', 'rag'],
    'Sentences referring to the previous paragraph lose their meaning when chunks are split. What should the team test while keeping chunks reasonably small?',
    [
      ['B'],
      [
        ['Split into single words without overlap', 'This discards even more context.'],
        ['Overlap adjacent chunks', 'Shared boundary text can preserve local references.'],
        [
          'Store only the source filename in each chunk',
          'The filename does not preserve the missing paragraph.',
        ],
        [
          "Increase the model's output limit only",
          'It cannot restore context absent from retrieval.',
        ],
      ],
    ],
    'Chunk overlap trades some duplication and storage for better continuity at boundaries.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html'],
  ),
  question(
    8,
    'foundation-models',
    ['prompt-design', 'versioning'],
    'A team changes its Bedrock prompt weekly. Which TWO practices make a regression traceable to a particular change?',
    [
      ['C', 'D'],
      [
        [
          'Retain only the highest-rated generated answer',
          'One selected answer cannot characterize the release.',
        ],
        [
          'Overwrite the last production template without history',
          'This removes comparison evidence.',
        ],
        [
          'Version the prompt template used for each release',
          'A specific artifact can be linked to the behavior.',
        ],
        [
          'Record the model and inference settings with each evaluation',
          'These settings can otherwise confound comparisons.',
        ],
        ['Change the evaluation criteria every run', 'Inconsistent scoring obscures regressions.'],
      ],
    ],
    'Traceability depends on reproducible configurations and identifiable prompt versions.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
  question(
    9,
    'genai-fundamentals',
    ['prompt-design', 'context'],
    'A model expands internal acronyms incorrectly when drafting release notes. The acronyms have stable, approved definitions. What is a low-effort first intervention?',
    [
      ['A'],
      [
        [
          'Include the applicable definitions in the prompt',
          'Explicit meanings disambiguate the terms.',
        ],
        [
          'Ask for a higher confidence score',
          'Self-reported confidence is not a source of definitions.',
        ],
        [
          'Switch the response language every turn',
          'Changing languages does not identify internal meanings.',
        ],
        ['Increase the maximum response length', 'Length does not supply missing definitions.'],
      ],
    ],
    'Small, stable pieces of missing context can often be supplied directly without customization.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
  question(
    10,
    'ai-ml-fundamentals',
    ['classification', 'thresholds'],
    'A screening model flags cases above a risk threshold. Investigators want to catch more true cases and can review more alerts. What adjustment should the team test first?',
    [
      ['A'],
      [
        [
          'Lower the positive decision threshold',
          'More cases qualify, potentially increasing recall and false positives.',
        ],
        [
          'Round the model score before measuring recall',
          'Rounding is not a targeted recall adjustment.',
        ],
        ['Raise the positive decision threshold', 'A stricter cutoff can miss more true cases.'],
        [
          'Drop all low-confidence cases from evaluation',
          'Removing cases hides the effects of the threshold.',
        ],
      ],
    ],
    'The operating threshold controls the trade-off between missed positives and review workload.',
    ['https://docs.aws.amazon.com/machine-learning/latest/dg/binary-classification.html'],
  ),
  question(
    11,
    'genai-fundamentals',
    ['evaluation', 'cost'],
    'An insurer pilots generative email replies. Which TWO observations directly help estimate its ongoing model inference bill under token pricing?',
    [
      ['A', 'C'],
      [
        ['The expected monthly number of generated replies', 'Volume scales total usage.'],
        [
          'The number of reviewers assigned to the pilot',
          'Staffing alone does not determine billed inference.',
        ],
        [
          'The distribution of input and output token counts per reply',
          'These determine per-request usage at the respective rates.',
        ],
        ['The number of archived model cards', 'Documentation count does not determine tokens.'],
        [
          "The service team's preferred confidence threshold by itself",
          'A threshold alone supplies neither request volume nor token counts.',
        ],
      ],
    ],
    'Usage-based inference costs depend on how often the model runs and the billable work in each run.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    12,
    'ai-ml-fundamentals',
    ['ground-truth', 'data-labeling'],
    'A team needs labeled regions showing rust in bridge photographs. Which TWO inputs should it give its human labeling workforce?',
    [
      ['A', 'C'],
      [
        [
          'Written rules for outlining visible rust',
          'Shared boundaries reduce inconsistent annotations.',
        ],
        ['Production endpoint utilization charts', 'Utilization does not establish image labels.'],
        [
          'Examples distinguishing rust from dirt',
          'Borderline examples help workers apply the rules consistently.',
        ],
        ['Only the image file sizes', 'File size does not describe the target region.'],
        [
          'The final test score as the label for each image',
          'One aggregate number cannot locate rust.',
        ],
      ],
    ],
    'Instructions and examples translate a business concept into a reproducible labeling task.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/sms.html'],
  ),
  question(
    13,
    'ai-ml-fundamentals',
    ['validation', 'time-series'],
    'A shop evaluates next-week sales forecasts. Which split most closely simulates how staff will actually use the model?',
    [
      ['A'],
      [
        [
          'Train on earlier weeks and evaluate on later weeks',
          'Only the past is available when forecasting the future.',
        ],
        ['Evaluate on the weeks used for training', 'That measures fit to known examples.'],
        [
          'Randomly shuffle all sales rows',
          'Later sales patterns can leak into earlier forecasts.',
        ],
        [
          'Train on alternating days from every week',
          'This permits training on days after some evaluation dates.',
        ],
      ],
    ],
    'Preserve temporal order when evaluating a forecast that will be made at a specific point in time.',
    [
      'https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-operations-planning/splits-leakage.html',
    ],
  ),
  question(
    14,
    'ai-ml-fundamentals',
    ['evaluation', 'baseline'],
    'A hospital predicts appointment no-shows. Before funding a complex model, leadership wants evidence it improves on an existing reminder rule. What is the fairest comparison?',
    [
      ['A'],
      [
        [
          'Evaluate the model and rule on the same held-out appointments using the same cost measure',
          'Matched cases and objectives isolate the difference between methods.',
        ],
        ['Use the model only on easy cases for the trial', 'Selection would bias the comparison.'],
        [
          "Compare training accuracy with last year's reminder count",
          'These measure different quantities.',
        ],
        ['Compare the parameter counts of the model and rule', 'Complexity is not business value.'],
      ],
    ],
    'A baseline is useful when it competes on the same representative cases under the same success criterion.',
    ['https://docs.aws.amazon.com/machine-learning/latest/dg/binary-classification.html'],
  ),
  question(
    15,
    'genai-fundamentals',
    ['multimodal', 'model-selection'],
    'A vendor advertises a model that accepts pictures and text and returns text. Which TWO features are supported by the stated modalities alone?',
    [
      ['B', 'D'],
      [
        ['Transcribe an uploaded audio recording directly', 'Audio input is not stated.'],
        [
          'Answer a typed question about a supplied photograph in text',
          'Both inputs and the requested output fit the specification.',
        ],
        ['Produce a new product photograph', 'Image output is not stated.'],
        [
          'Compose a text caption from a product image',
          'An image input can be mapped to text output.',
        ],
        ['Read the caption aloud in a synthetic voice', 'Audio output is not stated.'],
      ],
    ],
    "A model's input and output modalities are separate constraints; accepting images does not imply generating them.",
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html'],
  ),
  question(
    16,
    'genai-fundamentals',
    ['tokens', 'pricing'],
    'A service bills $2 per million input tokens and $6 per million output tokens. A job uses 2 million input and 0.5 million output tokens. Ignoring other charges, what is the cost?',
    [
      ['C'],
      [
        ['$8', 'Adding the unit prices ignores actual token volumes.'],
        ['$5', 'This treats the entire volume at the input rate.'],
        ['$7', 'Input costs $4 and output costs $3.'],
        ['$15', 'This treats the entire volume at the output rate.'],
      ],
    ],
    'Apply each rate to its respective token count before adding the two charges.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/count-tokens.html'],
  ),
  question(
    17,
    'genai-fundamentals',
    ['inference', 'training'],
    'An application sends an approved glossary with every translation request to a pretrained model. What happens to model weights as a direct consequence of this prompt?',
    [
      ['B'],
      [
        [
          'They are retrained after every generated sentence',
          'Generation does not require a training loop.',
        ],
        [
          'They remain unchanged during ordinary inference',
          'The glossary conditions this request without training weights.',
        ],
        ['They permanently acquire the glossary', 'Prompt context is not a weight update.'],
        [
          'They are replaced with a vector database',
          'Retrieval storage and model weights are different components.',
        ],
      ],
    ],
    'Supplying context is an inference-time intervention, so later requests need their own context.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html'],
  ),
  question(
    18,
    'ai-security',
    ['artifact', 'compliance'],
    "An auditor requests AWS's independent compliance reports for a review of the cloud provider. Which service should the compliance team consult?",
    [
      ['D'],
      [
        [
          'AWS IAM Access Analyzer',
          'It analyzes access rather than distributing compliance reports.',
        ],
        [
          'Amazon Bedrock Knowledge Bases',
          'A knowledge base is not the authoritative report portal.',
        ],
        ['Amazon CloudWatch Logs', 'Application logs are not provider audit reports.'],
        ['AWS Artifact', 'It provides on-demand access to AWS compliance reports and agreements.'],
      ],
    ],
    "Provider evidence and the customer's own compliance evidence are different deliverables.",
    ['https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html'],
  ),
  question(
    19,
    'foundation-models',
    ['rag', 'evaluation'],
    'An evaluator has labeled which policy passages are relevant to each query. Which TWO measurements assess the retriever before a generator is called?',
    [
      ['A', 'D'],
      [
        ['Fraction of known relevant passages returned', 'This measures retrieval recall.'],
        ['Grammatical fluency of the final answer', 'No answer has been generated yet.'],
        ['Seconds until the first generated token', 'This includes a generation step.'],
        ['Fraction of returned passages that are relevant', 'This measures retrieval precision.'],
        ['Tone of the final assistant reply', 'Tone belongs to generated output.'],
      ],
    ],
    'Retrieval can be evaluated independently by comparing returned passages with relevance labels.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    20,
    'genai-fundamentals',
    ['evaluation', 'generative-ai'],
    'A subtitle editor compares paraphrases against one reference. Several good paraphrases use entirely different wording. Why might an exact string-match metric be misleading?',
    [
      ['A'],
      [
        [
          'It rejects meaning-preserving alternatives',
          'Multiple strings can satisfy the same communication goal.',
        ],
        ['It rewards all long answers', 'Exact equality does not automatically reward length.'],
        [
          'It checks sensitive content instead of similarity',
          'Exact matching simply compares strings.',
        ],
        ['It is usable only with image outputs', 'String matching applies to text.'],
      ],
    ],
    'Use a meaning- or rubric-based judgment when acceptable answers are not uniquely worded.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    21,
    'genai-fundamentals',
    ['automation', 'use-cases'],
    'A tax service already has an authoritative table and a deterministic formula. It wants exact payable amounts and friendly explanations. Which allocation fits these requirements?',
    [
      ['D'],
      [
        ['Generate the amount from a creative prompt', 'Sampling does not enforce the tax rule.'],
        ['Replace the formula with text embeddings', 'Similarity does not calculate tax.'],
        [
          'Average amounts from several generations',
          'Consensus is not an authoritative calculation.',
        ],
        [
          'Calculate with the formula and generate prose from its result',
          'Deterministic arithmetic preserves the authoritative amount.',
        ],
      ],
    ],
    'Reserve generation for flexible language and keep exact business rules in conventional code.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html'],
  ),
  question(
    22,
    'ai-ml-fundamentals',
    ['monitoring', 'ground-truth'],
    'A parcel model predicts next-day arrival. Actual delivery dates become available after one week. What should the team combine with logged predictions to monitor model quality?',
    [
      ['A'],
      [
        [
          'The eventual delivery outcomes matched by shipment ID',
          'Matched ground truth enables error measurement.',
        ],
        ['Only the number of predictions per hour', 'Volume measures traffic, not correctness.'],
        [
          'Training-set labels from unrelated parcels',
          'They do not correspond to production predictions.',
        ],
        ['Only average CPU utilization', 'Compute load cannot verify a delivery prediction.'],
      ],
    ],
    'Monitoring prediction quality requires eventual outcomes for the specific examples that were scored.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html'],
  ),
];
