import { createService } from '@/data/syllabus/createService';

export const aifBedrockSlug = 'aif-bedrock';

export const aifBedrockService = createService({
  slug: aifBedrockSlug,
  name: 'Amazon Bedrock',
  domain: 'foundation-models',
  track: 'aif',
  likelyDvaC03: false,
  shortDescription:
    'Build applications with managed foundation models and select the right Bedrock feature.',
  officialDocsUrl: 'https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html',
  whatIsIt:
    'Amazon Bedrock provides managed access to foundation models from AWS and other providers. Teams can choose a model, run inference, ground responses in their data, and orchestrate applications without operating model servers.',
  analogy:
    'A library gives you access to several authors. Its catalog helps find references; a research assistant can also take authorized actions on your behalf.',
  capabilities: [
    'Compare models by supported modality, quality, latency, context size, and cost.',
    'Use Knowledge Bases to retrieve evidence from connected data.',
    'Use Agents to orchestrate model decisions, retrieval, and actions.',
    'Apply Guardrails to evaluate content against configured policies.',
  ],
  whenToUse: [
    'Add a conversational interface to an existing application.',
    'Use approved documents to answer customer questions.',
    'Coordinate a multi-step task with an authorized business API.',
  ],
  architectureExample:
    'A service agent retrieves warranty terms from a knowledge base. An action group calls an order API for shipment status; the API still checks that the caller may view that order.',
  cannotDo: [
    'Read private business records without an application integration and permissions.',
    'Guarantee that every model supports the same features or input types.',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose Knowledge Bases for document-grounded answers.',
      'Choose Agents when the model must decide which actions or information sources a task requires.',
    ],
    vsAlternatives: [
      'Use direct inference for a single summarization request; an agent adds unnecessary orchestration.',
      'SageMaker AI offers more control over custom training infrastructure.',
    ],
    remember: [
      'Bedrock Runtime handles inference; the Bedrock control plane handles tasks such as listing models.',
    ],
    traps: ['A guardrail is a content policy, not authorization for an action group.'],
    verdict:
      'First distinguish generation, retrieval, action orchestration, and content filtering.',
  },
  snippet: {
    language: 'bash',
    label: 'Discover text-output foundation models in one Region',
    code: `aws bedrock list-foundation-models \\
  --region us-east-1 --by-output-modality TEXT \\
  --query 'modelSummaries[].modelId'`,
  },
  relatedServices: ['aif-aws-genai-infra', 'aif-rag-fine-tuning', 'aif-guardrails-compliance'],
});
