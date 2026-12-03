import { createService } from '@/data/syllabus/createService';

export const bedrockSlug = 'bedrock';

export const bedrockService = createService({
  slug: bedrockSlug,
  name: 'Amazon Bedrock',
  domain: 'development',
  shortDescription: 'Build generative AI features using managed foundation models.',
  likelyDvaC03: true,
  officialDocsUrl: 'https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html',
  whatIsIt:
    'Bedrock exposes managed foundation model inference and optional components for retrieval, agents, and content controls. This is a potential DVA-C03 topic, not a confirmed exam objective.',
  analogy: 'A managed reference desk offers multiple expert assistants and an approved library.',
  capabilities: [
    'Foundation model inference',
    'Converse API for supported chat models',
    'Knowledge Bases for retrieval-augmented generation',
    'Agent orchestration',
    'Guardrails and supported model evaluation',
  ],
  whenToUse: [
    'Summarize application documents',
    'Answer questions grounded in organizational sources',
    'Generate drafts with human review',
  ],
  architectureExample:
    'An authenticated API invokes a Bedrock model with retrieved product documentation and returns an answer with source references.',
  cannotDo: [
    'Guarantee factual output',
    'Support every model in every Region',
    'Guarantee guardrails will catch every bad output',
    'Replace authorization for underlying documents',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose managed inference when you need foundation models without hosting them.',
      'Use Knowledge Bases when answers need organization-specific context.',
    ],
    vsAlternatives: [
      'Use SageMaker AI when you need more control over model training and hosting.',
      'Use deterministic code or rules when output correctness is mandatory.',
    ],
    remember: [
      'Token and request quotas vary by model, Region, and throughput mode; verify in AWS docs.',
      "Converse distinguishes maxTokens (output) from the model's total context window.",
    ],
    traps: [
      'Model IDs and access differ by Region and may require an inference profile.',
      'Do not expose sensitive retrieved data to callers without authorization.',
    ],
    verdict: 'Identify the model, access mode, and application controls before shipping inference.',
  },
  snippet: {
    language: 'typescript',
    label: 'Send a chat request to a supported model',
    code: `import { BedrockRuntimeClient, ConverseCommand } from '@aws-sdk/client-bedrock-runtime';
const response = await new BedrockRuntimeClient({}).send(new ConverseCommand({
  modelId: process.env.BEDROCK_MODEL_ID,
  messages: [{ role: 'user', content: [{ text: 'Summarize what an SQS DLQ is.' }] }],
  inferenceConfig: { maxTokens: 200 },
}));`,
  },
  relatedServices: ['lambda', 's3', 'iam', 'cloudwatch'],
});
