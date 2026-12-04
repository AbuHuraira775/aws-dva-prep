import { question } from './aif-c01-exam-3-question';

export const aifC01Exam3Part2 = [
  question(
    23,
    'ai-ml-fundamentals',
    ['model-selection', 'test-contamination'],
    'A team compared 80 models using its final test set and selected the best. Its score is now reported as unbiased. What is the most defensible next step?',
    [
      ['C'],
      [
        [
          'Average the 80 test scores and report that for the winner',
          'The mean does not evaluate the selected model.',
        ],
        [
          'Rename the used test set to production validation',
          'A label change does not restore independence.',
        ],
        [
          'Evaluate the frozen selection on a fresh independent test set',
          'The old test set indirectly guided selection.',
        ],
        [
          'Train the winner on the test data and score it there again',
          'This would introduce direct reuse.',
        ],
      ],
    ],
    'Repeated selection on a test set turns it into a validation resource; final evidence needs new independent data.',
    [
      'https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-operations-planning/splits-leakage.html',
    ],
  ),
  question(
    24,
    'genai-fundamentals',
    ['context-window', 'token-budget'],
    'A model supports 32,000 combined input and output tokens. System instructions and history use 7,000; the request uses 2,000; the answer must have room for 3,000. Ignoring overhead, how much retrieved text can fit?',
    [
      ['C'],
      [
        ['29,000 tokens', 'This reserves only the output allowance.'],
        ['25,000 tokens', 'This omits both the current request and the answer allowance.'],
        ['20,000 tokens', '32,000 minus 7,000 minus 2,000 minus 3,000 leaves 20,000.'],
        ['23,000 tokens', 'This leaves no room for the required answer.'],
      ],
    ],
    'Budget for every component of the input and reserve the required output capacity.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/count-tokens.html'],
  ),
  question(
    25,
    'ai-security',
    ['lineage', 'governance'],
    'An auditor must trace a deployed SageMaker model back to the exact training data artifact and training job. Which evidence most directly supports that request?',
    [
      ['D'],
      [
        [
          'A single confusion matrix for the model',
          'Performance does not identify training inputs.',
        ],
        [
          'Only the current endpoint URL',
          'It identifies a serving interface, not historical dependencies.',
        ],
        [
          "A model's generated description of how it was trained",
          'Generated prose is not authoritative provenance.',
        ],
        [
          'Lineage records linking versioned artifacts, actions, and the model',
          'They capture provenance across the ML workflow.',
        ],
      ],
    ],
    'Traceability needs recorded relationships and artifact identities, not an inference about provenance after deployment.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html'],
  ),
  question(
    26,
    'foundation-models',
    ['bedrock', 'evaluation-design'],
    'A prompt revision reduces hallucinations but starts refusing many straightforward questions. Which selection rule best reflects a product requirement for both safety and usefulness?',
    [
      ['C'],
      [
        ['Average response length across all cases', 'Length does not measure either requirement.'],
        ['Select solely by the fewest unsupported claims', 'Refusing everything could win.'],
        [
          'Require both an unsupported-claim ceiling and a minimum answer rate on answerable cases',
          'Separate gates prevent blanket refusal from appearing optimal.',
        ],
        [
          'Select solely by the highest answer rate',
          'An answer-everything model may invent facts.',
        ],
      ],
    ],
    'Pair a risk measure with a coverage measure when a system can avoid errors simply by abstaining.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    27,
    'foundation-models',
    ['prompt-caching', 'cost'],
    'A team prepends a unique request ID to an otherwise identical long cacheable instruction block. Repeated-prefix cache hits are poor. Which redesign is most appropriate if the ID is only for tracing?',
    [
      ['B'],
      [
        ['Increase the output token limit', 'Output allowance does not restore a prefix match.'],
        [
          'Keep the stable instructions first and carry tracing metadata outside that shared prefix',
          'A varying leading token sequence defeats exact-prefix reuse.',
        ],
        [
          'Use the same trace ID for every user request',
          'This sacrifices traceability unnecessarily.',
        ],
        ['Place a random nonce before the request ID', 'This makes the prefix more variable.'],
      ],
    ],
    'Order cacheable shared context before per-request variation and keep nonprompt metadata separate when possible.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html'],
  ),
  question(
    28,
    'genai-fundamentals',
    ['generative-ai', 'pilot'],
    'An assistant produces plausible answers in a demo. Which TWO pilot measurements best show whether it can replace part of a manual catalog-enrichment workflow?',
    [
      ['B', 'C'],
      [
        [
          'The longest answer observed during the demo',
          'An extreme length is not workflow success.',
        ],
        [
          'End-to-end cost per accepted record including review and retries',
          'This evaluates the economics of useful output.',
        ],
        [
          'Fraction of representative outputs accepted without material correction',
          'Acceptance measures usable work, not just fluency.',
        ],
        ["The model's parameter count alone", 'Scale does not establish operational benefit.'],
        [
          'The total number of prompts the team considered writing',
          'This does not measure production results.',
        ],
      ],
    ],
    'Evaluate the business unit of work, including corrections and failed attempts.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    29,
    'genai-fundamentals',
    ['tokenization', 'multilingual'],
    'Two candidate models have the same price per million input tokens but use different tokenizers. A workload is mostly source code and Japanese comments. Which comparison is most useful?',
    [
      ['C'],
      [
        ['Select the model with the longer name', 'A name conveys no tokenization cost.'],
        [
          'Estimate both from a fixed English words-to-tokens ratio',
          'That ignores language, code, and tokenizer differences.',
        ],
        [
          "Measure each tokenizer's token counts on representative requests",
          'Identical token prices need not imply identical costs per request.',
        ],
        [
          'Assume equal byte length implies equal token counts',
          'Token boundaries vary across models.',
        ],
      ],
    ],
    "Compare cost per unit of useful work using the models' actual tokenization behavior.",
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/count-tokens.html'],
  ),
  question(
    30,
    'responsible-ai',
    ['fairness', 'sample-size'],
    'A safety report lists 100% success for a language group represented by only two tests. Which interpretation is most responsible?',
    [
      ['B'],
      [
        [
          'Remove the language from reporting to avoid uncertainty',
          'That would conceal a coverage gap.',
        ],
        [
          'The evidence is too sparse to establish reliable group performance',
          'Two successes leave substantial uncertainty.',
        ],
        [
          'The model is certified for that language',
          'Perfect observed accuracy is not a robust estimate here.',
        ],
        [
          'Pool all languages and treat the overall rate as proof for each',
          'A pooled rate can hide subgroup failures.',
        ],
      ],
    ],
    'Report sample counts and uncertainty, then collect enough representative examples for a meaningful assessment.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-detect-data-bias.html'],
  ),
  question(
    31,
    'genai-fundamentals',
    ['model-selection', 'trade-offs'],
    'Model P costs $0.02 per reply with 20% requiring a $1 human rewrite. Model Q costs $0.05 with 5% requiring the same rewrite. Other costs and quality after review are equal. Which minimizes expected cost per reply?',
    [
      ['D'],
      [
        ['Q at $1.05', 'Only 5% of replies incur the rewrite cost.'],
        [
          'P at $0.22 because its inference is cheaper',
          'The calculation is right but $0.22 exceeds $0.10.',
        ],
        ['P at $0.02', 'This ignores its $0.20 expected rewrite cost.'],
        ['Q at $0.10', 'The expected rewrite cost is $0.05, added to $0.05 inference.'],
      ],
    ],
    'Model economics should include downstream intervention, not just the inference line item.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    32,
    'genai-fundamentals',
    ['generation', 'reproducibility'],
    'A team sets temperature very low and claims its generated regulatory summaries are now factually certified. What is wrong with this conclusion?',
    [
      ['D'],
      [
        [
          'Temperature always bypasses system instructions',
          'It affects sampling, not instruction routing.',
        ],
        [
          'Low temperature verifies every sentence against legislation',
          'Sampling includes no such verification step.',
        ],
        [
          'A repeated answer is necessarily in the training data verbatim',
          'Repetition does not prove memorization.',
        ],
        [
          'Lower sampling variability can consistently reproduce an incorrect statement',
          'Consistency is distinct from verification.',
        ],
      ],
    ],
    'Decoding parameters change how outputs are selected, not whether evidence supports a claim.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html'],
  ),
  question(
    33,
    'ai-security',
    ['agents', 'least-privilege'],
    'A read-only inventory assistant may query stock but must never modify orders, even if a model proposes a write operation. Which TWO controls provide independent enforcement?',
    [
      ['B', 'C'],
      [
        [
          'Hide write results from the UI after the action',
          'The unauthorized side effect would already have occurred.',
        ],
        [
          'Give the execution identity only the required read permissions',
          'The downstream service can reject unauthorized writes.',
        ],
        [
          'Expose only approved read operations through the tool interface and validate requests server-side',
          'The application constrains what the model can request.',
        ],
        [
          "Rely solely on the phrase 'never write' in the system prompt",
          'Text instructions are not an access-control boundary.',
        ],
        [
          'Place an administrator credential in the prompt to simplify reads',
          'This exposes unnecessary privilege.',
        ],
      ],
    ],
    'Constrain both the callable interface and its underlying identity so safety does not depend on model compliance.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/security-iam.html'],
  ),
  question(
    34,
    'responsible-ai',
    ['model-cards', 'scope'],
    'A clinical documentation assistant is explicitly not validated for diagnosis. A second team proposes diagnostic use because clinicians like its notes. What is the right governance decision?',
    [
      ['C'],
      [
        [
          'Remove the limitation from the card before deployment',
          'Editing documentation cannot create validation evidence.',
        ],
        [
          'Allow diagnostic use whenever an answer sounds cautious',
          'Tone does not verify diagnostic accuracy.',
        ],
        [
          'Treat diagnosis as a new use requiring appropriate evaluation and approval',
          'User satisfaction with notes is not diagnostic evidence.',
        ],
        [
          'Approve diagnosis automatically because both tasks are clinical',
          'Shared domain does not establish fitness for another task.',
        ],
      ],
    ],
    'Intended use is a substantive boundary; a materially different decision needs its own evidence.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html'],
  ),
  question(
    35,
    'ai-security',
    ['cloudtrail', 'logging'],
    'An investigator needs to know who edited a Bedrock configuration and whether a particular prompt contained an account number. Which statement distinguishes the evidence sources?',
    [
      ['A'],
      [
        [
          'Management events can identify the configuration change; prompt content requires appropriately captured payload evidence',
          'Control-plane audit history and request bodies have different coverage.',
        ],
        [
          'Token-count metrics reveal the exact digits in the prompt',
          'Counts do not reconstruct content.',
        ],
        [
          'The prompt can always be recovered later by enabling invocation logging after the fact',
          'Logging is not retroactive.',
        ],
        [
          'A management event for the edit necessarily includes all past prompts',
          'The edit event does not archive unrelated payloads.',
        ],
      ],
    ],
    'Do not promise historical payload recovery from API audit records or from logging enabled after an incident.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html'],
  ),
  question(
    36,
    'ai-security',
    ['iam', 'authorization', 'rag'],
    'A shared search assistant serves two subsidiaries with confidential manuals. Both use the same model. Where should document entitlement be enforced?',
    [
      ['D'],
      [
        [
          'Only in CSS that hides citation links',
          'Hidden links do not protect generated text or payloads.',
        ],
        [
          'By giving both subsidiaries the same role without filtering',
          'That removes the required separation.',
        ],
        [
          'Only in a prompt telling the model not to quote the other subsidiary',
          'The model would still receive unauthorized material.',
        ],
        [
          'In trusted application or retrieval authorization before passages enter model context',
          'Unauthorized passages should not be exposed to generation.',
        ],
      ],
    ],
    'Use an authenticated identity and enforce authorization before retrieval results cross a trust boundary.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/security-iam.html'],
  ),
  question(
    37,
    'responsible-ai',
    ['responsible-ai', 'uncertainty'],
    "A clinic considers showing patients a generated answer's self-reported confidence as a calibrated probability. What evidence should it require first?",
    [
      ['D'],
      [
        [
          'Accept any score repeated across two prompts',
          'Consistency is not empirical probability validation.',
        ],
        [
          'Verify only that scores fall between zero and one hundred',
          'A valid range does not imply reliable meaning.',
        ],
        [
          'Check whether the model consistently adds a percent sign',
          'Formatting is not calibration.',
        ],
        [
          'Compare the reported levels with observed correctness on representative, expert-labeled cases',
          'This tests whether the numbers correspond to actual correctness frequencies.',
        ],
      ],
    ],
    'A fluent confidence statement is generated text unless its interpretation is independently validated.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    38,
    'ai-ml-fundamentals',
    ['evaluation', 'calibration'],
    "A payment model's 0.8 score is displayed as an 80% chance of recovery. Among a large representative group scored near 0.8, only 55% recover. Which property is in question?",
    [
      ['D'],
      [
        ['Inference throughput', 'Request capacity says nothing about probability validity.'],
        [
          'Response serialization',
          'The numeric score arrives successfully but has a questionable interpretation.',
        ],
        ['Feature dimensionality', 'The number of inputs is not the measured issue.'],
        ['Probability calibration', 'Predicted probabilities disagree with observed frequencies.'],
      ],
    ],
    'A model can rank cases well even if its scores cannot be interpreted as accurate probabilities.',
    ['https://docs.aws.amazon.com/machine-learning/latest/dg/binary-classification.html'],
  ),
  question(
    39,
    'genai-fundamentals',
    ['generative-ai', 'latency'],
    "A streaming assistant's first token now arrives sooner, but users must wait until a complete JSON document is validated before acting. Which metric best reflects user benefit?",
    [
      ['A'],
      [
        [
          'Time from submission to the first valid complete document',
          'The application cannot use partial output.',
        ],
        ['Number of chunks in the stream', 'Chunk count is not completion time.'],
        ["The generating model's context capacity", 'Capacity is not observed user latency.'],
        ['Time to first token alone', "An early token does not enable the user's action."],
      ],
    ],
    'Choose a latency measure tied to the first point at which the result is usable.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    40,
    'foundation-models',
    ['prompt-engineering', 'structured-output'],
    'A model returns valid JSON for insurance intake but sometimes places a policy number in the date field. Which validation is missing?',
    [
      ['A'],
      [
        [
          'Field-level checks for expected types, formats, and business constraints',
          'Syntactic validity does not establish semantic correctness.',
        ],
        ['Only a maximum response length', 'Length does not validate field meaning.'],
        ['Only a check that braces balance', 'That checks even less than JSON parsing.'],
        [
          'A check that the model used a code fence',
          'Presentation is unrelated to field correctness.',
        ],
      ],
    ],
    "Structured generation should be validated against the application's contract, not just a JSON parser.",
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html'],
  ),
  question(
    41,
    'genai-fundamentals',
    ['generative-ai', 'workflow-design'],
    'A question-answering service must report current account balances to the cent. It has a read-only authenticated balance API. Which design best handles accuracy and freshness?',
    [
      ['C'],
      [
        [
          'Train weekly on screenshots of account balances',
          'Weights would quickly become stale and are not an account ledger.',
        ],
        [
          'Ask the model for three estimates and take their median',
          'A median of guesses is not a transaction record.',
        ],
        [
          'Fetch the authorized balance at request time and render the numeric value directly',
          'The ledger remains the authoritative source of the exact amount.',
        ],
        [
          "Retrieve a semantically similar customer's balance",
          'Similarity is not account identity or authorization.',
        ],
      ],
    ],
    'Do not infer an exact mutable value when it can be obtained from the relevant system of record.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/inference.html'],
  ),
  question(
    42,
    'ai-ml-fundamentals',
    ['ground-truth', 'label-quality'],
    'Three reviewers label support cases. They agree on routine cases but disagree systematically on a newly introduced escalation category. What should the team do before increasing labeling throughput?',
    [
      ['C'],
      [
        ['Add more GPUs to training', 'Compute cannot resolve an undefined label policy.'],
        [
          'Duplicate each disputed example with all conflicting targets',
          'This preserves the ambiguity as noisy supervision.',
        ],
        [
          'Review disputed examples, clarify the category boundary, and relabel affected cases',
          'This addresses systematic ambiguity before scaling it.',
        ],
        [
          'Drop every case belonging to the new category',
          'The model still needs that production category.',
        ],
      ],
    ],
    'When disagreement clusters around a concept, refine the labeling definition rather than simply accumulating labels.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/sms.html'],
  ),
  question(
    43,
    'foundation-models',
    ['agents', 'control-flow'],
    'A claims process has a legally mandated, fixed sequence of checks. A foundation model is useful only to summarize the final decision. Which architecture best preserves the required order?',
    [
      ['B'],
      [
        [
          'Ask an autonomous agent to choose the next check each time',
          'Dynamic planning needlessly weakens an invariant.',
        ],
        [
          'Implement checks in deterministic workflow logic and call the model for the summary',
          'The execution order is enforced independently of generated prose.',
        ],
        [
          'List the checks in a prompt and assume execution occurred',
          'Describing actions does not prove execution.',
        ],
        [
          'Have the model invent equivalent checks for difficult cases',
          'Equivalent-sounding text is not the mandated process.',
        ],
      ],
    ],
    'Use ordinary orchestration for fixed rules; reserve generative capability for the task that benefits from it.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html'],
  ),
  question(
    44,
    'ai-ml-fundamentals',
    ['classification', 'business-cost'],
    'For 1,000 inspections, threshold X yields 5 missed defects and 80 false alarms; Y yields 8 missed defects and 30 false alarms. A miss costs $100 and a false alarm $4. Which choice minimizes these costs?',
    [
      ['C'],
      [
        ['Y, because it makes fewer total errors', 'Error count ignores unequal costs.'],
        ['X, costing $500', 'This calculation omits the false alarms.'],
        ['X, costing $820', 'Five misses cost $500 and 80 false alarms cost $320.'],
        ['Y, costing $920', 'That total is correct but exceeds the cost at X.'],
      ],
    ],
    'Translate each type of error into the business loss before selecting an operating point.',
    ['https://docs.aws.amazon.com/machine-learning/latest/dg/binary-classification.html'],
  ),
];
