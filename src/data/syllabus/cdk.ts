import { createService } from '@/data/syllabus/createService';

export const cdkSlug = 'cdk';

export const cdkService = createService({
  slug: cdkSlug,
  name: 'AWS Cloud Development Kit',
  domain: 'deployment',
  shortDescription: 'Define infrastructure with reusable constructs in programming languages.',
  officialDocsUrl: 'https://docs.aws.amazon.com/cdk/v2/guide/home.html',
  whatIsIt:
    'The CDK synthesizes construct trees into CloudFormation templates and publishes assets through a bootstrapped deployment environment.',
  analogy:
    'An architect uses reusable modules to generate plans a construction crew already understands.',
  capabilities: [
    'Construct libraries and patterns',
    'CloudFormation synthesis',
    'Asset bundling and publishing',
    'Template assertions',
    'Diff and deployment commands',
  ],
  whenToUse: [
    'Share typed infrastructure conventions',
    'Generate similar stacks from configuration',
    'Test synthesized templates in CI',
  ],
  architectureExample:
    'An internal construct defines an encrypted queue and a DLQ; product stacks reuse it and assert corresponding resource settings.',
  cannotDo: [
    'Avoid CloudFormation deployment semantics',
    'Supply runtime values at synthesis if they exist only at deployment',
    'Remove the need for IAM permissions',
    'Guarantee every construct default meets organizational policy',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose CDK for reusable convention-driven infrastructure in code.',
      'Inspect synthesized templates for resource and permission changes.',
    ],
    vsAlternatives: [
      'Use SAM for streamlined serverless local emulation.',
      'Use raw CloudFormation when direct template control is preferred.',
    ],
    remember: [
      'L1 constructs map to CloudFormation resources; L2 and L3 provide progressively higher abstractions.',
      'Synthesized stacks are subject to the CloudFormation 500-resource template limit.',
    ],
    traps: [
      'CDK tokens often represent deploy-time values, not ordinary local strings.',
      'Bootstrap each target account and Region when the application requires deployment assets.',
    ],
    verdict: 'Treat synthesis, asset publishing, and deployment as separate stages.',
  },
  snippet: {
    language: 'bash',
    label: 'Validate a synthesized CloudFormation template',
    code: `npx aws-cdk synth OrdersStack
aws cloudformation validate-template --template-body file://cdk.out/OrdersStack.template.json`,
  },
  relatedServices: ['cloudformation', 'sam', 's3', 'ecr'],
});
