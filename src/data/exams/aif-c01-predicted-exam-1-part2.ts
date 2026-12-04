import { question } from './aif-c01-predicted-exam-1-question';

export const aifC01PredictedExam1Part2 = [
  question(
    23,
    'ai-security',
    ['macie', 'discovery'],
    'An enterprise wants to discover potentially sensitive identifiers in S3 documents before admitting them to an AI corpus. Which managed service is purpose-built for this discovery?',
    [
      ['A'],
      [
        [
          'Amazon Macie',
          'Amazon Macie inspects S3 data for sensitive information; findings inform subsequent remediation and intake decisions.',
        ],
        ['Amazon Lex', 'Lex builds conversational interfaces.'],
        ['AWS Batch', 'Batch schedules computing jobs.'],
        ['Amazon Polly', 'Polly synthesizes speech.'],
      ],
    ],
    'Amazon Macie inspects S3 data for sensitive information; findings inform subsequent remediation and intake decisions.',
    ['https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html'],
  ),
  question(
    24,
    'ai-ml-fundamentals',
    ['metrics', 'precision'],
    'Reviewers can inspect only a few receipts. They ask what fraction of receipts flagged as duplicates really are duplicates. Which metric answers them?',
    [
      ['B'],
      [
        ['Accuracy', 'Accuracy includes receipts never flagged.'],
        ['Precision', 'Precision conditions on predicted positives, the receipts sent for review.'],
        ['Recall', 'Recall conditions on all actual duplicates.'],
        ['Mean absolute error', 'MAE measures numeric prediction error.'],
      ],
    ],
    'Precision conditions on predicted positives, the receipts sent for review.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality.html'],
  ),
  question(
    25,
    'foundation-models',
    ['retrieval', 'metadata'],
    'A technician selects pump revision C, but results include almost identical revision B manuals. How should the retriever use the selected revision?',
    [
      ['A'],
      [
        [
          'Filter on indexed revision metadata',
          'A metadata filter narrows candidate chunks to the specified revision before generation.',
        ],
        ['Increase the response temperature', 'This cannot restrict retrieval.'],
        ['Sort manuals by title alone', 'Similar titles do not enforce revision identity.'],
        ['Ask the model to prefer shorter results', 'Length does not identify a revision.'],
      ],
    ],
    'A metadata filter narrows candidate chunks to the specified revision before generation.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html'],
  ),
  question(
    26,
    'responsible-ai',
    ['fair', 'representation'],
    'An image description tool consistently omits mobility aids from captions. Which evaluation material would most directly reveal whether a proposed fix works?',
    [
      ['C'],
      [
        ['More landscape-only photos', 'These do not exercise the failure.'],
        [
          'Copies of only the images used for fitting',
          'This risks memorization rather than generalization.',
        ],
        [
          'Representative images of people using varied aids, with reviewed descriptions',
          'A targeted, independently labeled set tests the particular omission instead of relying on broad averages.',
        ],
        ['A list of model names', 'Model inventory cannot test behavior.'],
      ],
    ],
    'A targeted, independently labeled set tests the particular omission instead of relying on broad averages.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-fairness-and-explainability.html'],
  ),
  question(
    27,
    'foundation-models',
    ['rag', 'freshness'],
    'A supplier changes its return deadlines weekly. Which architecture lets an assistant use current deadlines without changing FM weights each week?',
    [
      ['D'],
      [
        [
          'Store deadlines only in a system diagram',
          'The model cannot access an unprovided diagram.',
        ],
        ['Increase temperature after each change', 'Sampling is not a knowledge update.'],
        ["Fine-tune once on last year's manual", 'A static model will not track revisions.'],
        [
          'Index updated policies and retrieve them at answer time',
          'Retrieval-augmented generation injects current approved policy passages into each request.',
        ],
      ],
    ],
    'Retrieval-augmented generation injects current approved policy passages into each request.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html'],
  ),
  question(
    28,
    'genai-fundamentals',
    ['tokens', 'context-budget'],
    "A long briefing and its attachments leave little room in a model's context window. Which actions preserve space for a useful response? (Select TWO.)",
    [
      ['A', 'D'],
      [
        [
          'Retrieve only pertinent passages',
          'Selecting relevant evidence and removing redundant history reduce input length while leaving room for output.',
        ],
        ['Repeat the full brief after every attachment', 'Repetition consumes more context.'],
        ['Base the budget on file count alone', 'Files can have very different token lengths.'],
        [
          'Summarize repetitive conversation history',
          'Selecting relevant evidence and removing redundant history reduce input length while leaving room for output.',
        ],
        ['Increase temperature', 'Sampling does not expand context.'],
      ],
    ],
    'Selecting relevant evidence and removing redundant history reduce input length while leaving room for output.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html'],
  ),
  question(
    29,
    'foundation-models',
    ['ground', 'grounding'],
    'A generated answer cites a meal policy but adds an unsupported reimbursement limit. Which check directly assesses support from the supplied source?',
    [
      ['B'],
      [
        ['Toxicity detection', 'A polite claim can still be unsupported.'],
        [
          'Contextual grounding',
          'A contextual grounding check evaluates whether the response is supported by reference material.',
        ],
        ['Password length validation', 'This is unrelated to source support.'],
        ['Token throughput measurement', 'Speed does not measure factual grounding.'],
      ],
    ],
    'A contextual grounding check evaluates whether the response is supported by reference material.',
    [
      'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html',
    ],
  ),
  question(
    30,
    'ai-ml-fundamentals',
    ['cluster', 'segmentation'],
    'A museum has unlabeled visitor paths and wants to discover common touring styles. Which approach should it try first?',
    [
      ['D'],
      [
        [
          'Forecast daily ticket sales',
          'This predicts a time series rather than group membership.',
        ],
        ['Generate a narrative per visitor', 'Narratives do not directly identify common groups.'],
        ['Train a supervised style classifier', 'There are no style labels.'],
        [
          'Cluster path features',
          'Clustering finds groups of similar observations without requiring examples of predefined styles.',
        ],
      ],
    ],
    'Clustering finds groups of similar observations without requiring examples of predefined styles.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/k-means.html'],
  ),
  question(
    31,
    'foundation-models',
    ['evaluation', 'retrieval-tests'],
    'A team wants separate evidence that search and answer generation both work in its RAG app. Which two checks give the clearest separation? (Select TWO.)',
    [
      ['C', 'E'],
      [
        ['Measure only the total AWS bill', 'Cost does not isolate either quality stage.'],
        [
          'Count words in the source bucket',
          'Corpus volume does not verify retrieval or faithfulness.',
        ],
        [
          'Score whether generated claims follow from supplied passages',
          'Retrieval is tested by finding expected evidence, while generation is tested by support from evidence actually supplied.',
        ],
        ['Measure only UI render time', 'Rendering is not search or answer quality.'],
        [
          'Measure whether top results contain a known supporting passage',
          'Retrieval is tested by finding expected evidence, while generation is tested by support from evidence actually supplied.',
        ],
      ],
    ],
    'Retrieval is tested by finding expected evidence, while generation is tested by support from evidence actually supplied.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    32,
    'foundation-models',
    ['chunks', 'boundaries'],
    'A benefits assistant retrieves a table entry saying “30 days” without its column header. What indexing change most directly addresses the ambiguity?',
    [
      ['D'],
      [
        ['Shorten the answer limit', 'Answer length is unrelated to the missing header.'],
        ['Remove all structural text', 'That discards precisely the needed labels.'],
        ['Raise sampling diversity', 'This cannot restore missing table context.'],
        [
          'Chunk tables so headers accompany rows',
          'Keeping the header with the relevant row preserves the relationship the answer depends on.',
        ],
      ],
    ],
    'Keeping the header with the relevant row preserves the relationship the answer depends on.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html'],
  ),
  question(
    33,
    'ai-ml-fundamentals',
    ['ml', 'baseline'],
    "A vineyard's new yield model has an MAE of 8 crates per hectare. What additional result best shows whether it improves on current practice?",
    [
      ['D'],
      [
        ["The training container's startup time", 'Startup speed does not measure yield accuracy.'],
        ['The number of weights learned', 'Model size does not establish an improvement.'],
        ['The maximum possible yield', 'A maximum gives no baseline error.'],
        [
          "The current estimator's MAE on the same holdout",
          'Comparing both methods on the same held-out vineyards isolates relative predictive value.',
        ],
      ],
    ],
    'Comparing both methods on the same held-out vineyards isolates relative predictive value.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html'],
  ),
  question(
    34,
    'genai-fundamentals',
    ['model', 'modalities'],
    "A maintenance assistant must answer questions about both a photo of a valve and the operator's typed notes. Which model property is essential?",
    [
      ['B'],
      [
        ['A high token price', 'Price says nothing about modalities.'],
        [
          'Support for image and text input',
          'The model must accept both image and text inputs for joint interpretation.',
        ],
        ['Image output only', 'Generating images does not imply it can interpret them.'],
        ['An audio-only encoder', 'Audio input does not represent the supplied photo.'],
      ],
    ],
    'The model must accept both image and text inputs for joint interpretation.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html'],
  ),
  question(
    35,
    'ai-ml-fundamentals',
    ['forecast', 'seasonality'],
    'A ferry operator expects demand to follow school terms and tides. Which evaluation most closely represents its next-month forecast?',
    [
      ['C'],
      [
        ['Shuffle all days before splitting', 'Future patterns can leak into training.'],
        [
          'Hide the timestamps but shuffle passengers',
          'Removing timestamps does not restore temporal separation.',
        ],
        [
          'Train on earlier periods and test on a later month',
          'A chronological holdout tests prediction on future observations using only information from the past.',
        ],
        ['Evaluate on the fitting period', 'This measures fit to known demand.'],
      ],
    ],
    'A chronological holdout tests prediction on future observations using only information from the past.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/deepar.html'],
  ),
  question(
    36,
    'responsible-ai',
    ['fair', 'subgroups'],
    'A captioning tool reports a low average error rate, but users with regional accents report failures. Which next evaluation is most informative?',
    [
      ['D'],
      [
        ['Count supported file extensions', 'Formats do not measure group performance.'],
        [
          'Increase only the overall test size using the dominant accent',
          'That may obscure the same disparity.',
        ],
        ['Report only inference speed', 'Latency does not diagnose transcription errors.'],
        [
          'Measure transcription error by accent on representative samples',
          'Stratified error measurements reveal disparities hidden by the aggregate.',
        ],
      ],
    ],
    'Stratified error measurements reveal disparities hidden by the aggregate.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-fairness-and-explainability.html'],
  ),
  question(
    37,
    'ai-ml-fundamentals',
    ['labels', 'annotation'],
    'Botanists disagree on the boundary between two leaf diseases. Before paying to label 80,000 photos, what should the team do?',
    [
      ['C'],
      [
        ["Increase the model's training time", 'Training cannot define the intended labels.'],
        ['Assign the first label alphabetically', 'This creates arbitrary targets.'],
        [
          'Pilot a labeling rubric and reconcile disagreements',
          'A small pilot exposes ambiguous instructions while they are inexpensive to change.',
        ],
        [
          'Move all ambiguous photos to the test set',
          'This distorts evaluation and leaves the rubric unresolved.',
        ],
      ],
    ],
    'A small pilot exposes ambiguous instructions while they are inexpensive to change.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/sms.html'],
  ),
  question(
    38,
    'genai-fundamentals',
    ['embeddings', 'similarity'],
    'A search engine should match “a place to dock” with “marina berth” despite little word overlap. What representation helps?',
    [
      ['A'],
      [
        [
          'Dense text embeddings',
          'Embeddings map semantic relationships to geometry so a nearest-neighbor search can match related phrases.',
        ],
        ['Cryptographic hashes', 'Hashes deliberately do not preserve semantic similarity.'],
        ['Alphabetical rank', 'Spelling order is not meaning.'],
        ['Document byte count', 'Length is not semantic similarity.'],
      ],
    ],
    'Embeddings map semantic relationships to geometry so a nearest-neighbor search can match related phrases.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html'],
  ),
  question(
    39,
    'genai-fundamentals',
    ['fm', 'generation'],
    'A help center replaces a search box with a tool that writes a new troubleshooting paragraph from several approved articles. What changed?',
    [
      ['D'],
      [
        ['It became a deterministic rules engine', 'Generated wording need not be fixed.'],
        ['It no longer needs source data', 'The approved articles remain its evidence.'],
        ['It switched to clustering only', 'Grouping articles does not write a response.'],
        [
          'It added conditional text generation',
          'The application now synthesizes new text from evidence instead of only returning existing records.',
        ],
      ],
    ],
    'The application now synthesizes new text from evidence instead of only returning existing records.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html'],
  ),
  question(
    40,
    'genai-fundamentals',
    ['fm', 'pretraining'],
    'A provider trains a general language model by predicting missing or subsequent tokens in a large corpus. Where do the targets come from?',
    [
      ['C'],
      [
        ['From production tool calls only', 'Pretraining can run before deployment.'],
        ['From a human scoring every next token', 'That is not required for self-supervision.'],
        [
          'From the corpus itself',
          'In self-supervised learning, the text supplies its own prediction targets rather than requiring hand-labeled task examples.',
        ],
        ["From the model's spending limit", 'A budget is not a training target.'],
      ],
    ],
    'In self-supervised learning, the text supplies its own prediction targets rather than requiring hand-labeled task examples.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html'],
  ),
  question(
    41,
    'foundation-models',
    ['tools', 'live-data'],
    'A concierge must report the current occupancy of a specific car park. Occupancy changes every minute. What should provide the number?',
    [
      ['A'],
      [
        [
          'A read-only occupancy lookup tool',
          'A tool backed by the authoritative live occupancy API supplies current state; generating a plausible number does not.',
        ],
        ['A cached paragraph from last year', 'It cannot reliably describe current occupancy.'],
        ['A style fine-tune', 'Style training does not query sensors.'],
        ['A higher repetition penalty', 'This changes decoding, not access to facts.'],
      ],
    ],
    'A tool backed by the authoritative live occupancy API supplies current state; generating a plausible number does not.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use.html'],
  ),
  question(
    42,
    'ai-ml-fundamentals',
    ['speech', 'transcription'],
    'Researchers want searchable transcripts of recorded interviews with speaker labels. Which service is the closest fit?',
    [
      ['D'],
      [
        ['Amazon Textract', 'Textract reads documents, not voices.'],
        ['Amazon Polly', 'Polly converts text into speech.'],
        ['Amazon Translate', 'Translation changes language, not audio into transcripts.'],
        [
          'Amazon Transcribe',
          'Amazon Transcribe converts recorded speech to text and supports speaker partitioning.',
        ],
      ],
    ],
    'Amazon Transcribe converts recorded speech to text and supports speaker partitioning.',
    ['https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html'],
  ),
  question(
    43,
    'foundation-models',
    ['rag', 'absence'],
    'A handbook search finds no approved guidance for a requested exception. What should the assistant do under an evidence-only answer policy?',
    [
      ['D'],
      [
        ['Treat popularity as approval', 'Frequent suggestions are not authoritative.'],
        ['Fine-tune on the unanswered query alone', 'A question is not an authoritative answer.'],
        ['Invent a likely exception', 'The policy forbids unsupported answers.'],
        [
          'State that guidance was not found and route to the owner',
          'Abstention preserves the evidence boundary when no approved passage supports a rule.',
        ],
      ],
    ],
    'Abstention preserves the evidence boundary when no approved passage supports a rule.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html'],
  ),
  question(
    44,
    'genai-fundamentals',
    ['prompt', 'hallucination'],
    'An assistant confidently names a nonexistent wine award. Which interpretation best explains this failure?',
    [
      ['C'],
      [
        ['Every named entity came from retrieval', 'Models can generate entities unaided.'],
        ['Confidence in tone verifies the claim', 'Style is not verification.'],
        [
          'Fluency is not evidence that a claim is true',
          'A fluent continuation can be statistically plausible without referring to a real event.',
        ],
        ['A longer response proves factuality', 'Extra text does not validate facts.'],
      ],
    ],
    'A fluent continuation can be statistically plausible without referring to a real event.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
];
