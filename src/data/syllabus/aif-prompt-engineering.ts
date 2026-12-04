import { createService } from '@/data/syllabus/createService';

export const aifPromptEngineeringSlug = 'aif-prompt-engineering';

export const aifPromptEngineeringService = createService({
  slug: aifPromptEngineeringSlug,
  name: 'Prompt engineering',
  domain: 'foundation-models',
  track: 'aif',
  likelyDvaC03: false,
  shortDescription:
    'Steer model behavior with clear instructions, examples, context, and inference settings.',
  officialDocsUrl:
    'https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html',
  whatIsIt:
    'Prompt engineering changes the input a model sees, not its learned weights. A useful prompt specifies the task, separates source material from instructions, and defines what a valid answer looks like.',
  analogy:
    'A clear work order says what to deliver, includes the relevant paperwork, and gives a sample of the finished form.',
  capabilities: [
    'Give zero-shot instructions without examples or few-shot instructions with examples.',
    'Request a fixed format and validate the returned structure in code.',
    'Use temperature to control sampling variability and an output-token limit to bound length.',
  ],
  whenToUse: [
    'Improve a baseline without collecting a training dataset.',
    'Teach the desired label format using a few representative examples.',
  ],
  architectureExample:
    'A help desk tests two versions of a ticket-routing prompt on the same held-out tickets. It checks both the assigned category and whether the answer conforms to the expected schema.',
  cannotDo: [
    'Permanently teach a model new facts by showing examples in one request.',
    'Guarantee valid JSON or correct labels merely by requesting them.',
  ],
  examVerdict: {
    chooseWhen: [
      'Try prompt changes first when the model knows the task but responds in the wrong format.',
    ],
    vsAlternatives: [
      'Prompt examples live in the context window; fine-tuning changes weights using a training dataset.',
      'Use retrieval if the missing ingredient is up-to-date factual context.',
    ],
    remember: [
      'Use representative examples and test on different inputs.',
      'Top-p restricts sampling to tokens whose cumulative probability reaches a threshold.',
    ],
    traps: [
      'Increasing the maximum output length does not improve factual accuracy.',
      'Delimiters clarify structure; they are not a security boundary.',
    ],
    verdict: 'Specify success in the prompt, then measure it on unseen inputs.',
  },
  snippet: {
    language: 'yaml',
    label: 'Illustrative few-shot ticket-routing prompt',
    code: `prompt: |
  Return one label: billing, delivery, or other.
  Ticket: I was charged twice. Label: billing
  Ticket: My parcel has not arrived. Label: delivery
  Ticket: How can I change my password? Label:`,
  },
  relatedServices: ['aif-bedrock', 'aif-rag-fine-tuning', 'aif-model-evaluation'],
});
