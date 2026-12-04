import { question } from './aif-c01-exam-3-question';

export const aifC01Exam3Part3 = [
  question(
    45,
    'foundation-models',
    ['guardrails', 'grounding'],
    'A grounding check compares an answer with supplied reference text. The reference itself contains a withdrawn safety limit. What failure can still pass a grounding test?',
    [
      ['C'],
      [
        [
          'An answer must always be legally current if grounded',
          'Grounding is relative to the supplied evidence.',
        ],
        [
          'The check proves authorship of the original document',
          'Attribution of authorship is a different question.',
        ],
        [
          'An answer that accurately repeats the outdated limit',
          'It is supported by the supplied text despite being wrong for current use.',
        ],
        [
          'The check automatically replaces the source with a newer version',
          'A grounding check is not a source synchronization system.',
        ],
      ],
    ],
    'Source governance and freshness remain necessary even when output is faithful to retrieved context.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html'],
  ),
  question(
    46,
    'foundation-models',
    ['rag', 'search-strategy'],
    'Maintenance queries mix exact fault codes such as FX-104 and natural-language descriptions that share few words with manuals. Which retrieval strategy is worth testing first?',
    [
      ['D'],
      [
        ['Use only exact sentence matching', 'Paraphrased descriptions would be missed.'],
        [
          'Increase answer temperature before retrieving',
          'Generation settings do not rank source documents.',
        ],
        [
          'Remove fault codes before indexing',
          'That destroys the strongest signal for code queries.',
        ],
        [
          'Hybrid lexical and semantic search on a supported store',
          'Lexical matching helps exact codes and vectors help paraphrases.',
        ],
      ],
    ],
    'Different query signals can be complementary; evaluate the combination on both query types.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html'],
  ),
  question(
    47,
    'ai-ml-fundamentals',
    ['model-quality', 'delayed-labels'],
    "A fraud model's confirmed-fraud labels arrive 45 days after prediction. Yesterday's cases appear 99.9% legitimate because unresolved cases default to negative. Which monitoring design avoids misleading quality claims?",
    [
      ['A'],
      [
        [
          'Evaluate mature cohorts after labels resolve and report input drift separately in the interim',
          'This separates confirmed outcomes from immediate proxies.',
        ],
        [
          "Use yesterday's accuracy as the primary launch gate",
          'Most labels are not yet reliable.',
        ],
        [
          "Replace every missing label with the model's own prediction",
          'This measures self-agreement, not correctness.',
        ],
        [
          'Treat all unresolved cases as correct negatives indefinitely',
          'That systematically inflates apparent performance.',
        ],
      ],
    ],
    'Make label maturity explicit when calculating supervised production metrics.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html'],
  ),
  question(
    48,
    'ai-ml-fundamentals',
    ['evaluation', 'split-design'],
    'A model will score first-time customers of partner stores that already send data. Historical data contains repeat visits. Which TWO choices best match evaluation to that deployment?',
    [
      ['A', 'D'],
      [
        [
          'Ensure the holdout represents the partner stores expected at launch',
          'The store mix must match the intended population.',
        ],
        [
          'Test solely on stores outside the partner network',
          'This tests a different store population.',
        ],
        [
          'Split every transaction independently to maximize overlap',
          'Repeat customers would cross the boundary.',
        ],
        [
          'Keep all visits by one customer in a single partition',
          'This avoids recognizing a returning evaluation customer from training.',
        ],
        [
          'Fit customer-level aggregates using all future visits before splitting',
          'Future information would be unavailable on a first visit.',
        ],
      ],
    ],
    'Match both the unit of independence and the target population to the deployment.',
    [
      'https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-operations-planning/splits-leakage.html',
    ],
  ),
  question(
    49,
    'genai-fundamentals',
    ['prompt-engineering', 'complex-tasks'],
    'A model asked to classify, extract, translate, and summarize in one call produces inconsistent results. Each stage has its own accuracy target. Which change best supports diagnosis?',
    [
      ['A'],
      [
        [
          'Separate the stages with defined intermediate outputs and evaluate each stage',
          'This exposes where quality first degrades.',
        ],
        [
          "Measure only the final response's grammar",
          'Grammar does not assess classification or extraction.',
        ],
        [
          'Repeat the original request until an acceptable answer appears',
          'Selection hides the underlying failure rate.',
        ],
        [
          'Increase the maximum length without observing intermediate results',
          'This does not isolate a failing task.',
        ],
      ],
    ],
    'Decomposition enables stage-specific evaluation, though it may add latency and cost.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
  question(
    50,
    'responsible-ai',
    ['fairness', 'metrics'],
    'Two demographic groups have equal loan approval rates but equally qualified applicants in one group are rejected more often. Which conclusion is justified?',
    [
      ['B'],
      [
        [
          'The stated observations are mathematically impossible',
          'Different base rates and error patterns can produce both.',
        ],
        [
          'Approval-rate parity can coexist with unequal true-positive rates',
          'The metrics condition on different populations.',
        ],
        [
          'Equal approval rates prove all fairness criteria are met',
          'One aggregate outcome does not establish error-rate parity.',
        ],
        [
          'True-positive rates can be measured without qualification labels',
          'A trusted outcome or qualification label is needed.',
        ],
      ],
    ],
    'Choose fairness measures that correspond to the particular harm, and document what each measure does not establish.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-post-training-bias.html'],
  ),
  question(
    51,
    'foundation-models',
    ['rag', 'model-context'],
    "A retriever finds twelve useful passages but only six fit the generator's input budget. The most relevant evidence often ranks seventh. Which change best uses the fixed budget?",
    [
      ['C'],
      [
        ["Send all twelve and ignore the model's input limit", 'The request cannot reliably fit.'],
        ['Sort solely by original document creation time', 'Recency is not necessarily relevance.'],
        [
          'Rerank candidates by relevance before selecting passages that fit',
          'Reranking can promote useful evidence into the supplied context.',
        ],
        ['Increase the requested answer length', 'That leaves less space for supplied context.'],
      ],
    ],
    'Candidate retrieval and final context selection can use different ranking stages.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html'],
  ),
  question(
    52,
    'foundation-models',
    ['fine-tuning', 'evaluation'],
    'A custom model repeats training-style examples well but fails on unfamiliar topics that require the same response convention. Which test best evaluates whether it learned a transferable convention?',
    [
      ['C'],
      [
        [
          'Evaluate only training prompts with punctuation changed',
          'Near duplicates provide weak evidence of transfer.',
        ],
        [
          'Measure only whether answers mention a training example',
          'That rewards memorization rather than the desired behavior.',
        ],
        [
          'Use held-out topics with the expected convention independently specified',
          'This tests behavior beyond rehearsed subject matter.',
        ],
        [
          'Ask the trainer to show the lowest training loss',
          'Loss on training data is not a novel-topic test.',
        ],
      ],
    ],
    'Design the holdout around the type of novelty the model will face in production.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html'],
  ),
  question(
    53,
    'ai-ml-fundamentals',
    ['validation', 'forecasting'],
    'A weather-based demand model is evaluated using observed weather for each future delivery date. In production only a forecast issued the night before is available. What change makes the backtest realistic?',
    [
      ['A'],
      [
        [
          'Use archived forecasts as issued before each prediction cutoff',
          'This recreates the input available at decision time.',
        ],
        [
          'Use final observed weather but shift the target column name',
          'Renaming the target does not fix feature availability.',
        ],
        [
          'Use the latest revised forecast regardless of issue time',
          'Revisions after the cutoff would still leak information.',
        ],
        [
          'Keep observed weather and evaluate a larger test period',
          'More days do not remove look-ahead information.',
        ],
      ],
    ],
    'For time-dependent features, preserve the version available at prediction time, not just the date the feature describes.',
    [
      'https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-operations-planning/splits-leakage.html',
    ],
  ),
  question(
    54,
    'foundation-models',
    ['bedrock', 'provisioned-throughput'],
    'A buyer wants reserved capacity because traffic is predictable. Before purchasing, which TWO checks are most relevant to technical and economic fit?',
    [
      ['D', 'E'],
      [
        [
          'Assume one model unit always serves the same requests per second for any prompt',
          'Throughput depends on workload and model characteristics.',
        ],
        ['Compare only model release dates', 'Release date is not a capacity plan.'],
        [
          'Use maximum context length as the only utilization estimate',
          'A capacity need cannot be inferred from that limit alone.',
        ],
        [
          'Verify the chosen model and deployment configuration support Provisioned Throughput',
          'Availability depends on the target configuration.',
        ],
        [
          'Estimate required capacity and utilization over the purchase period from realistic workloads',
          'Idle or undersized reservations can undermine value.',
        ],
      ],
    ],
    'A reservation must be supported for the model and sized against expected token demand and commitment terms.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html'],
  ),
  question(
    55,
    'responsible-ai',
    ['governance', 'model-updates'],
    'An AI vendor changes the underlying model version. The app code and prompt are unchanged. Why should the owner repeat its risk evaluation?',
    [
      ['A'],
      [
        [
          'The model change can alter accuracy, refusal behavior, and fairness on the same inputs',
          'Risk evidence is tied to the evaluated configuration.',
        ],
        [
          'Previous human approval permanently transfers to every later version',
          'It does not establish future behavior.',
        ],
        [
          'A stable prompt guarantees identical outputs across models',
          'Different weights can produce different outputs.',
        ],
        ['Version changes affect only infrastructure price', 'Behavior can also change.'],
      ],
    ],
    'Version governance includes revalidating materially changed dependencies, even when application code stays fixed.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html'],
  ),
  question(
    56,
    'ai-ml-fundamentals',
    ['monitoring', 'concept-drift'],
    'Input distributions remain stable, but a change in reimbursement policy alters which claims are approved for the same inputs. Verified production error rises. What changed most directly?',
    [
      ['D'],
      [
        ['Only the distribution of input values', 'The observed input mix is stable.'],
        ['Only the number of inference servers', 'Capacity does not redefine an approval.'],
        ['Only the evaluation sample size', 'The policy explicitly changes target outcomes.'],
        [
          'The relationship between inputs and the target',
          'The decision rule being predicted has shifted.',
        ],
      ],
    ],
    'Concept drift can degrade a model even when feature-distribution monitors remain quiet.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html'],
  ),
  question(
    57,
    'ai-security',
    ['logging', 'data-minimization'],
    'A team needs latency and token-count trends but its policy prohibits storing raw client prompts. Which observability design best fits?',
    [
      ['B'],
      [
        [
          'Store raw prompts under hashed object names',
          'The content remains raw even if the filename is obscured.',
        ],
        [
          'Collect the necessary metrics and avoid payload capture in logging destinations',
          'The purpose can be met without retaining prompt text.',
        ],
        [
          'Encrypt raw logs and retain them indefinitely',
          'Encryption does not satisfy a prohibition on storing raw prompts.',
        ],
        [
          'Enable full payload logging and use a shorter dashboard time range',
          'Dashboard filtering does not erase stored payloads.',
        ],
      ],
    ],
    'Select telemetry fields to meet the operational need while respecting the content collection constraint.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html'],
  ),
  question(
    58,
    'foundation-models',
    ['agents', 'tool-use'],
    'An agent proposes a tool call to issue a refund. The tool returns a timeout and the payment API may already have processed the request. Which application behavior best avoids duplicate refunds?',
    [
      ['C'],
      [
        [
          'Ask the model to infer whether payment succeeded from its wording',
          'Only the payment system has authoritative state.',
        ],
        [
          'Let the model retry with a new transaction identifier each time',
          'A new identifier can trigger a second refund.',
        ],
        [
          'Reconcile the operation by its stable request identifier before any retry',
          'This verifies the side effect and supports idempotent handling.',
        ],
        [
          'Interpret a timeout as proof no money moved',
          'The response may have been lost after processing.',
        ],
      ],
    ],
    'Agent orchestration must account for ambiguous external outcomes, just like any transactional integration.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html'],
  ),
  question(
    59,
    'genai-fundamentals',
    ['sampling', 'diversity'],
    'A writer raises temperature, but the model is also configured with top-K = 1. Assuming ordinary top-K sampling, why might the next-token choices remain unchanged?',
    [
      ['C'],
      [
        [
          'Top-K controls only the maximum number of sentences',
          'It limits candidate tokens per step.',
        ],
        [
          'Higher temperature always reduces the context window',
          'Temperature does not set context capacity.',
        ],
        [
          'Only the highest-ranked candidate is available to sample',
          'Redistributing probability cannot introduce a second eligible candidate.',
        ],
        [
          'Temperature modifies the text tokenizer rather than probabilities',
          'Temperature changes sampling probabilities.',
        ],
      ],
    ],
    'Sampling controls interact: diversity cannot emerge from a single eligible candidate at a given step.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html'],
  ),
  question(
    60,
    'responsible-ai',
    ['fairness', 'intersectionality'],
    'Overall error rates look similar by age and separately by language. Complaints concentrate among older speakers of one language. What analysis should follow?',
    [
      ['C'],
      [
        ['Test only the largest language group', 'That may exclude the affected population.'],
        [
          'Dismiss complaints because each marginal metric passed',
          'Those metrics do not characterize the intersection.',
        ],
        [
          'Evaluate the age-language intersection with sufficient representative samples',
          'Marginal group averages may hide an intersectional disparity.',
        ],
        [
          'Average the age and language summaries together',
          'Another aggregate can still mask the subgroup.',
        ],
      ],
    ],
    'Slice selection should reflect how harms can concentrate across overlapping characteristics.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-detect-data-bias.html'],
  ),
  question(
    61,
    'ai-ml-fundamentals',
    ['classification', 'base-rate'],
    'A team measures 90% recall and a 5% false-positive rate at a fixed threshold. If defect prevalence falls sharply and both rates stay unchanged, what happens to the precision of defect alerts?',
    [
      ['D'],
      [
        [
          'It must equal 95% because specificity is 95%',
          'Specificity conditions on actual negatives, not predicted positives.',
        ],
        [
          'It rises because defects are rarer',
          'Rarity reduces the proportion of true positives among alerts at fixed rates.',
        ],
        [
          'It stays at 90% because recall is fixed',
          'Precision and recall have different denominators.',
        ],
        [
          'It falls because a larger share of alerts come from nondefective items',
          'True positives become scarcer relative to false positives.',
        ],
      ],
    ],
    'Alert usefulness depends on the underlying prevalence as well as classifier operating characteristics.',
    ['https://docs.aws.amazon.com/machine-learning/latest/dg/binary-classification.html'],
  ),
  question(
    62,
    'responsible-ai',
    ['transparency', 'accountability'],
    'A benefits assistant gives an adverse recommendation. A local explanation identifies influential inputs, but one input was recorded incorrectly. What additional governance mechanism matters most to the affected person?',
    [
      ['A'],
      [
        [
          'A documented correction and reconsideration process',
          'It enables a bad input and resulting decision to be addressed.',
        ],
        [
          'A longer list of feature contributions alone',
          'More explanation does not correct the record.',
        ],
        ['A larger training corpus alone', "That does not fix this person's incorrect data."],
        ['A dashboard showing average latency', 'Response speed does not provide recourse.'],
      ],
    ],
    'Explainability helps identify issues; accountability also requires a way to resolve them.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html'],
  ),
  question(
    63,
    'ai-ml-fundamentals',
    ['classification', 'recall'],
    'An early-warning classifier correctly flags 36 of 40 true failures. Of 60 alerts in total, 24 are false alarms. Management requires at least 85% recall and at least 65% precision. Does it qualify?',
    [
      ['A'],
      [
        [
          'No; it meets recall but misses precision',
          'Recall is 36/40 = 90%, while precision is 36/60 = 60%.',
        ],
        [
          'Yes; 90% recall satisfies both conditions',
          'The precision requirement must be assessed separately.',
        ],
        ['No; it meets precision but misses recall', 'This reverses the denominators.'],
        [
          'Yes; false alarms should be excluded when computing precision',
          'False alarms are part of the predicted-positive set.',
        ],
      ],
    ],
    'Use actual failures as the denominator for recall and all alerts as the denominator for precision.',
    ['https://docs.aws.amazon.com/machine-learning/latest/dg/binary-classification.html'],
  ),
  question(
    64,
    'foundation-models',
    ['chunking', 'structured-data'],
    'A policy PDF contains tables: column headings and rows land in different chunks. The right numeric row is retrieved but values are attached to the wrong categories. What ingestion change addresses the root cause?',
    [
      ['B'],
      [
        ['Remove numeric tokens from the index', 'That discards the values users need.'],
        [
          'Keep headings with their rows when constructing chunks',
          'The local context preserves the mapping from column to value.',
        ],
        ['Shrink all chunks to a single table cell', 'Cells lose still more structural context.'],
        ["Raise the generator's temperature", 'Sampling cannot restore omitted headings reliably.'],
      ],
    ],
    'Choose chunk boundaries that preserve the structure required to interpret the retrieved facts.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html'],
  ),
  question(
    65,
    'genai-fundamentals',
    ['bedrock', 'prompt-caching'],
    'A supported model receives a long stable policy prefix followed by different short requests at close intervals. What does prompt caching target?',
    [
      ['C'],
      [
        ['Elimination of output token processing', 'The model still generates each response.'],
        [
          'Reuse of one final answer for all requests',
          'Different suffixes can still require different outputs.',
        ],
        [
          'Repeated processing of the common input prefix',
          'A cacheable shared prefix can be reused across requests.',
        ],
        [
          'Permanent incorporation of the prefix into model weights',
          'Caching does not train a model.',
        ],
      ],
    ],
    "Prompt caching reuses input work under the model's cache rules; it is not an answer database.",
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html'],
  ),
];
