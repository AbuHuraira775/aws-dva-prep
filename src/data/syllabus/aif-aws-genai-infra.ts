import { createService } from '@/data/syllabus/createService';

export const aifAwsGenaiInfraSlug = 'aif-aws-genai-infra';

export const aifAwsGenaiInfraService = createService({
  slug: aifAwsGenaiInfraSlug,
  name: 'AWS infrastructure for generative AI',
  domain: 'genai-fundamentals',
  track: 'aif',
  likelyDvaC03: false,
  shortDescription:
    'Choose between a ready-made assistant, a model API, and managed or custom compute.',
  officialDocsUrl: 'https://aws.amazon.com/generative-ai/',
  whatIsIt:
    'AWS offers generative AI at different levels of control. Amazon Q Developer assists with development tasks, Amazon Bedrock exposes foundation models through managed APIs, and SageMaker AI or EC2 gives teams more control over training and hosting.',
  analogy:
    'Hiring a driver, renting a car, and building a vehicle can all get you somewhere. The difference is which decisions and operating costs you take on.',
  capabilities: [
    'Call models through Bedrock without selecting an instance type.',
    'Use SageMaker AI to train or deploy a model with a chosen runtime.',
    'Use AWS Trainium accelerators for training and AWS Inferentia for inference on supported workloads.',
  ],
  whenToUse: [
    'Select a service for an application team that does not want to manage model servers.',
    'Compare deployment options for a team with custom model weights and latency targets.',
  ],
  architectureExample:
    'A team prototypes summarization with Bedrock on-demand inference. Before committing to capacity, it measures request volume, input and output tokens, response latency, and quality on representative summaries.',
  cannotDo: [
    'Infer the cheapest option from model size alone.',
    'Assume every model, accelerator, or throughput option is available in every Region.',
  ],
  examVerdict: {
    chooseWhen: [
      'Use Amazon Q Developer for an existing coding assistant.',
      'Choose Bedrock for building an application on a managed model API.',
    ],
    vsAlternatives: [
      'Choose SageMaker AI for custom training and deployment control; choose EC2 when direct instance-level responsibility is required.',
    ],
    remember: [
      'Training updates model weights. Inference uses existing weights to serve predictions.',
      'Compare on-demand usage against provisioned capacity for steady workloads.',
    ],
    traps: ['Buying a faster accelerator does not correct a poor prompt or an unsuitable model.'],
    verdict:
      'Select the least operational responsibility that still meets the workload requirements.',
  },
  snippet: {
    language: 'python',
    label: 'Estimate per-request token charges with illustrative rates',
    code: `def request_cost(input_tokens, output_tokens, input_per_1k, output_per_1k):
    return (input_tokens * input_per_1k + output_tokens * output_per_1k) / 1000

# Substitute the selected model's regional rates.
print(request_cost(2000, 500, 0.001, 0.004))`,
  },
  relatedServices: ['aif-bedrock', 'aif-genai-concepts', 'aif-model-evaluation'],
});
