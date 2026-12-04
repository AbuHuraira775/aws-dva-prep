import { question } from './aif-c01-predicted-exam-3-question';

export const aifC01PredictedExam3Part1 = [
  question(
    1,
    'ai-security',
    ['iam', 'separation-of-duties'],
    'A team requires independent approval for production changes to a regulated model endpoint. Which design choices support separation of duties? (Select TWO.)',
    [
      ['B', 'D'],
      [
        ['Let every proposer self-approve in production', 'That removes independence.'],
        [
          'Make deployment consume only artifacts with a verified approval state',
          'Separating proposal from approval and gating deployment on recorded approval make the control enforceable.',
        ],
        [
          "Treat passing unit tests as an independent person's approval",
          'Automated tests do not supply a required independent decision.',
        ],
        [
          'Use distinct roles for proposing model versions and approving production release',
          'Separating proposal from approval and gating deployment on recorded approval make the control enforceable.',
        ],
        [
          'Use a shared administrator account for all steps',
          'Shared identity defeats separation and attribution.',
        ],
      ],
    ],
    'Separating proposal from approval and gating deployment on recorded approval make the control enforceable.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/security-iam.html'],
  ),
  question(
    2,
    'foundation-models',
    ['tools', 'validation'],
    'A model selects an approved rail fare lookup tool but supplies a station code not recognized by the booking system. What should the client do?',
    [
      ['A'],
      [
        [
          'Validate the code and request clarification or return a structured error',
          'Schema and domain validation must precede execution; an invalid code should be corrected or clarified rather than silently used.',
        ],
        [
          'Store the invented code as a new official station',
          'The model is not the data authority.',
        ],
        [
          'Execute a purchase using the nearest-looking code',
          'This changes the requested itinerary.',
        ],
        [
          'Treat tool selection as proof all arguments are valid',
          'Selection does not validate values.',
        ],
      ],
    ],
    'Schema and domain validation must precede execution; an invalid code should be corrected or clarified rather than silently used.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use.html'],
  ),
  question(
    3,
    'foundation-models',
    ['agents', 'retry-safety'],
    'A booking agent times out after submitting a reservation; the backend may already have accepted it. What integration design best prevents duplicate bookings on retry?',
    [
      ['D'],
      [
        [
          'Increase model temperature after timeout',
          'Decoding cannot establish transaction state.',
        ],
        [
          'Generate a fresh unrelated booking ID on every retry',
          'The backend may create multiple reservations.',
        ],
        ['Retrain the model on the timeout text', 'This does not reconcile the backend action.'],
        [
          'Use a backend idempotency key for the confirmed booking request',
          'A stable idempotency key lets the backend recognize repeated attempts at the same intended transaction.',
        ],
      ],
    ],
    'A stable idempotency key lets the backend recognize repeated attempts at the same intended transaction.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html'],
  ),
  question(
    4,
    'genai-fundamentals',
    ['evaluation', 'benchmark-design'],
    'A multilingual model comparison uses only machine-translated English examples. What additions would better distinguish genuine local-language quality? (Select TWO.)',
    [
      ['A', 'D'],
      [
        [
          'Have fluent reviewers assess anonymized outputs against a shared rubric',
          'Native scenarios test idiom and local context; blinded fluent reviewers reduce model-name bias and judge meaning directly.',
        ],
        [
          'Assume translation preserves all culturally specific meanings',
          'That assumption is precisely what needs testing.',
        ],
        [
          'Let every model grade only its own output without checks',
          'This can bias the comparison.',
        ],
        [
          'Include examples originally authored by target-language users',
          'Native scenarios test idiom and local context; blinded fluent reviewers reduce model-name bias and judge meaning directly.',
        ],
        ['Score by language name length', 'This is unrelated to quality.'],
      ],
    ],
    'Native scenarios test idiom and local context; blinded fluent reviewers reduce model-name bias and judge meaning directly.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    5,
    'foundation-models',
    ['rag', 'structured-lookup'],
    "A question asks for the exact sum of today's posted invoices in a ledger. What approach best supports the numeric answer?",
    [
      ['B'],
      [
        [
          "Generate a likely number from last month's narrative",
          'That is not an authoritative total.',
        ],
        [
          'Execute an authorized aggregate query and use the result in the answer',
          'An authorized structured query can compute the aggregate over all relevant rows; retrieving a few similar chunks cannot ensure completeness.',
        ],
        ['Average the outputs of several guesses', 'Averaging does not recover the ledger.'],
        [
          'Sum the first five semantically similar invoice chunks',
          'They may omit qualifying rows.',
        ],
      ],
    ],
    'An authorized structured query can compute the aggregate over all relevant rows; retrieving a few similar chunks cannot ensure completeness.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html'],
  ),
  question(
    6,
    'ai-ml-fundamentals',
    ['metrics', 'error-cost'],
    'A fleet compares two inspection models. A missed defect costs $1,000 and a needless inspection costs $10. On equivalent test sets, model X has 2 misses and 150 needless inspections; Y has 3 and 20. Which has the lower estimated cost?',
    [
      ['B'],
      [
        ['Y, at $200', 'This excludes its three missed defects.'],
        [
          'Y, at $3,200',
          "X costs $3,500 while Y costs $3,200. The lower false-positive count more than offsets Y's extra miss under the stated costs.",
        ],
        ['X, at $2,000', 'This excludes its unnecessary inspections.'],
        ['X, because it misses fewer defects', 'Misses are only one cost component.'],
      ],
    ],
    "X costs $3,500 while Y costs $3,200. The lower false-positive count more than offsets Y's extra miss under the stated costs.",
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality.html'],
  ),
  question(
    7,
    'ai-security',
    ['protect', 'data-minimization'],
    'A support assistant needs contract entitlement level, not the underlying signed contract. Which integration best applies data minimization?',
    [
      ['C'],
      [
        ['Log contracts in full for convenience', 'That creates additional sensitive copies.'],
        [
          'Increase context length until all contracts fit',
          'Technical capacity does not justify disclosure.',
        ],
        [
          'Have an authorized service return only the required entitlement value',
          'Passing the minimum authorized derived attribute avoids exposing the entire contract when the task does not require it.',
        ],
        ['Append every signed contract to each request', 'This exposes unrelated detail.'],
      ],
    ],
    'Passing the minimum authorized derived attribute avoids exposing the entire contract when the task does not require it.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html'],
  ),
  question(
    8,
    'responsible-ai',
    ['evaluation', 'reviewer-disagreement'],
    'Two experts disagree sharply when grading “helpfulness” of emergency notices. Which actions improve the validity of the evaluation? (Select TWO.)',
    [
      ['D', 'E'],
      [
        ['Discard every lower rating automatically', 'This biases the evaluation upward.'],
        ['Average only ratings from model developers', 'That narrows independent judgment.'],
        ['Replace all evidence with response length', 'Length does not resolve helpfulness.'],
        [
          'Calibrate reviewers on concrete examples and a specific rubric',
          'Operational definitions, shared examples, and adjudication distinguish ambiguous criteria from true model differences.',
        ],
        [
          'Track and adjudicate disagreements before relying on aggregate scores',
          'Operational definitions, shared examples, and adjudication distinguish ambiguous criteria from true model differences.',
        ],
      ],
    ],
    'Operational definitions, shared examples, and adjudication distinguish ambiguous criteria from true model differences.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    9,
    'ai-ml-fundamentals',
    ['ml', 'feedback-loop'],
    'A promotion model learns only from people who previously received offers. It performs poorly on people never targeted. Which limitation best explains this?',
    [
      ['C'],
      [
        [
          'A guaranteed infrastructure outage',
          'Availability does not explain the systematic coverage gap.',
        ],
        ['Too many output tokens', 'This is not a text generation limit.'],
        [
          'Selection bias in observed training outcomes',
          'Outcomes were observed under the previous offer policy, so the data does not represent everyone now scored.',
        ],
        [
          'Normalization removes all noncustomers',
          'Normalization does not inherently select recipients.',
        ],
      ],
    ],
    'Outcomes were observed under the previous offer policy, so the data does not represent everyone now scored.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html'],
  ),
  question(
    10,
    'responsible-ai',
    ['human', 'change-control'],
    'A city uses an AI assistant only for drafting notices. A department wants it to automatically determine benefit eligibility using the same model. What is the responsible next step?',
    [
      ['B'],
      [
        [
          'Remove human review because the model is unchanged',
          'The consequence of errors has increased.',
        ],
        [
          'Conduct a new use-case assessment and validate with appropriate oversight',
          'A new high-impact use changes risks, evidence needs, and oversight requirements even when model weights are unchanged.',
        ],
        [
          'Reuse draft-quality scores as eligibility validation',
          'Text quality is not decision validity.',
        ],
        ['Assume prior deployment authorizes all uses', 'Approval scope matters.'],
      ],
    ],
    'A new high-impact use changes risks, evidence needs, and oversight requirements even when model weights are unchanged.',
    ['https://docs.aws.amazon.com/augmented-ai/latest/dg/what-is-a2i.html'],
  ),
  question(
    11,
    'foundation-models',
    ['chunks', 'chunk-tradeoff'],
    'A legal assistant uses one large chunk per chapter. Results often include the relevant clause but fill the prompt with unrelated material. Which experiment most directly tests the tradeoff?',
    [
      ['A'],
      [
        [
          'Evaluate clause-sized chunks with section context attached',
          'Clause-aware chunks can retain local meaning while reducing irrelevant context; a held-out test establishes the actual effect.',
        ],
        ['Remove all section labels indiscriminately', 'This can make clauses ambiguous.'],
        ['Choose chunks only by S3 object name', 'Naming does not ensure useful boundaries.'],
        ['Increase chapter size without measuring relevance', 'That exacerbates prompt waste.'],
      ],
    ],
    'Clause-aware chunks can retain local meaning while reducing irrelevant context; a held-out test establishes the actual effect.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html'],
  ),
  question(
    12,
    'foundation-models',
    ['prompts', 'release-management'],
    'A new prompt revision breaks a previously reliable extraction workflow. The model version is unchanged. What release practice makes recovery and diagnosis easiest?',
    [
      ['C'],
      [
        ['Delete old test cases after every release', 'That hides regressions.'],
        [
          'Overwrite the only template in place without history',
          'This obscures the change and rollback path.',
        ],
        [
          'Pin a tested prompt version and retain the prior tested version',
          'Immutable prompt versions with recorded evaluations make the changed input contract traceable and support rollback.',
        ],
        [
          'Rotate encryption keys to change extraction quality',
          'Key rotation does not restore prompt behavior.',
        ],
      ],
    ],
    'Immutable prompt versions with recorded evaluations make the changed input contract traceable and support rollback.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html'],
  ),
  question(
    13,
    'foundation-models',
    ['rag', 'stage-diagnosis'],
    'A RAG answer is wrong. The exact correct passage is already in the prompt, and the answer contradicts it. Which stage should the team investigate first?',
    [
      ['C'],
      [
        ['Source ingestion permissions alone', 'The passage made it into the prompt.'],
        ['Document discovery alone', 'The passage was found and supplied.'],
        [
          'Answer generation and grounding to supplied context',
          "Retrieval supplied the evidence for this case; the generator's use of context is the immediate failure.",
        ],
        [
          'Vector storage capacity alone',
          'Capacity does not explain the contradiction in this case.',
        ],
      ],
    ],
    "Retrieval supplied the evidence for this case; the generator's use of context is the immediate failure.",
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html'],
  ),
  question(
    14,
    'ai-ml-fundamentals',
    ['drift', 'concept-drift'],
    'Both the score distribution and transaction amounts are stable after a policy change, but repayment outcomes for the same borrower profiles change. What kind of shift best describes this?',
    [
      ['A'],
      [
        [
          'Concept drift',
          'A change in the relationship between features and target is concept drift, even without a visible input shift.',
        ],
        ['Serving latency drift', 'The issue is outcomes, not response time.'],
        ['Label memorization caused by splitting', 'No split change is described.'],
        [
          'Pure input drift with unchanged relationships',
          'The changed repayment relationship is explicit.',
        ],
      ],
    ],
    'A change in the relationship between features and target is concept drift, even without a visible input shift.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html'],
  ),
  question(
    15,
    'foundation-models',
    ['evaluation', 'rag-ablation'],
    'A new retriever and a new generation prompt ship together. Quality drops. Which evaluation best isolates the effects of the two changes?',
    [
      ['A'],
      [
        [
          'Test all old/new retriever and prompt combinations on the same held-out queries',
          'Crossing old and new components on identical cases separates individual changes and potential interactions.',
        ],
        ['Increase sampling randomness during diagnosis', 'That adds variability.'],
        [
          'Test only both new components on unrelated cases',
          'This confounds component and dataset changes.',
        ],
        ['Compare only index sizes', 'Size does not measure end-to-end quality.'],
      ],
    ],
    'Crossing old and new components on identical cases separates individual changes and potential interactions.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    16,
    'foundation-models',
    ['evaluation', 'regression-gate'],
    'A smaller replacement model passes average answer-quality tests. The assistant also executes inventory operations. Which additional evaluations are essential before rollout? (Select TWO.)',
    [
      ['B', 'E'],
      [
        ['Compare only model branding', 'Brand has no bearing on the workflow contract.'],
        [
          'Test behavior under unavailable tools and rejected operations',
          'Average text scores do not cover structured tool correctness or safe behavior when the tool fails.',
        ],
        [
          'Exclude tool-using cases to reduce variance',
          'Those cases are central to the deployment.',
        ],
        ['Treat shorter responses as proof of accurate writes', 'Length does not verify actions.'],
        [
          'Verify tool selection and argument correctness on held-out tasks',
          'Average text scores do not cover structured tool correctness or safe behavior when the tool fails.',
        ],
      ],
    ],
    'Average text scores do not cover structured tool correctness or safe behavior when the tool fails.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    17,
    'genai-fundamentals',
    ['conversation', 'state-management'],
    'A long support chat needs to remember a delivery address correction while staying below context limits. What is the most reliable design?',
    [
      ['B'],
      [
        ['Always send every historical token', 'This eventually exceeds the limit.'],
        [
          'Maintain verified state outside the model and inject the current correction',
          'Application-managed state can retain the latest verified facts and supply only relevant history instead of relying on unlimited chat memory.',
        ],
        ['Assume the first address remains true forever', 'The correction invalidates it.'],
        [
          'Invoke the model with no context and ask it to remember',
          'A stateless call cannot recover omitted facts.',
        ],
      ],
    ],
    'Application-managed state can retain the latest verified facts and supply only relevant history instead of relying on unlimited chat memory.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html'],
  ),
  question(
    18,
    'ai-ml-fundamentals',
    ['ml', 'evaluation-integrity'],
    "A retailer's team fits a scaler on all records before splitting, then repeatedly adjusts its model based on the test score. Which changes address the two sources of optimistic evaluation? (Select TWO.)",
    [
      ['A', 'B'],
      [
        [
          'Fit the scaler only on training records and reuse it for later splits',
          'Fit transformations using training data alone and reserve a final untouched test set separate from iterative validation.',
        ],
        [
          'Use validation data for iteration and reserve a fresh final test set',
          'Fit transformations using training data alone and reserve a final untouched test set separate from iterative validation.',
        ],
        ['Publish the best of many test scores', 'Selection makes the reported result optimistic.'],
        ['Include outcome labels in serving features', 'That introduces another leak.'],
        [
          'Fit a separate scaler using the full test distribution',
          'This still relies on test data to choose transformations.',
        ],
      ],
    ],
    'Fit transformations using training data alone and reserve a final untouched test set separate from iterative validation.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html'],
  ),
  question(
    19,
    'ai-security',
    ['trail', 'audit-correlation'],
    'An auditor can identify the shared backend role that invoked AWS but needs to attribute a consequential action to an authenticated end user. What application evidence is needed?',
    [
      ['C'],
      [
        ['A longer model response', 'Text length does not establish identity.'],
        ['Only a screen capture of the chatbot logo', 'It proves no individual action.'],
        [
          'A correlation record linking user identity, authorization, action, and request identifier',
          'When many users share a backend role, protected application audit records must link the authenticated actor and approved action to the backend request.',
        ],
        ['A list of model vocabulary tokens', 'Vocabulary is not an audit chain.'],
      ],
    ],
    'When many users share a backend role, protected application audit records must link the authenticated actor and approved action to the backend request.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html'],
  ),
  question(
    20,
    'responsible-ai',
    ['fair', 'sample-size'],
    'A fairness dashboard shows 100% accuracy for a group represented by only two examples. What should the reviewer infer?',
    [
      ['A'],
      [
        [
          'Collect more representative examples and report the uncertainty',
          'A perfect result on two cases is highly uncertain and cannot establish reliable group performance.',
        ],
        [
          'The group is demonstrably the best served',
          'The sample is too small to support that claim.',
        ],
        ['Drop the group from all future analysis', 'That hides a coverage gap.'],
        ['Treat two correct cases as a guarantee', 'Future performance is not guaranteed.'],
      ],
    ],
    'A perfect result on two cases is highly uncertain and cannot establish reliable group performance.',
    ['https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-fairness-and-explainability.html'],
  ),
  question(
    21,
    'genai-fundamentals',
    ['evaluation', 'reference-variation'],
    'A single reference summary says “purchase declined”; a candidate says “the bank rejected the payment.” What limitation of exact-match evaluation does this illustrate?',
    [
      ['C'],
      [
        ['Different words always change factual meaning', 'Paraphrases can be equivalent.'],
        [
          'Any model with high lexical overlap is factually reliable',
          'Overlap can coexist with errors.',
        ],
        [
          'Correct paraphrases may score as wrong',
          'Multiple paraphrases can preserve meaning while having different text, so exact match can reject valid answers.',
        ],
        ['Summarization cannot be evaluated', 'Semantic criteria and human review are available.'],
      ],
    ],
    'Multiple paraphrases can preserve meaning while having different text, so exact match can reject valid answers.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html'],
  ),
  question(
    22,
    'genai-fundamentals',
    ['cache', 'prefix-invalidation'],
    'A supported prompt cache gives few hits even though each request contains the same long rubric. A unique request ID appears before it. What redesign best supports shared-prefix reuse?',
    [
      ['D'],
      [
        ['Increase the output length limit', 'This does not restore prefix identity.'],
        ['Randomize rubric wording for each call', 'That destroys the common prefix.'],
        [
          'Cache a single final score for unrelated submissions',
          'Different inputs require different scores.',
        ],
        [
          'Move constant instructions ahead of request-specific fields',
          'A unique token before the shared rubric changes the prefix; place invariant instructions first and variable content afterward.',
        ],
      ],
    ],
    'A unique token before the shared rubric changes the prefix; place invariant instructions first and variable content afterward.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html'],
  ),
];
