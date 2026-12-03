import { createService } from '@/data/syllabus/createService';

export const cloudformationSlug = 'cloudformation';

export const cloudformationService = createService({
  slug: cloudformationSlug,
  name: 'AWS CloudFormation',
  domain: 'deployment',
  shortDescription: 'Provision and update infrastructure from declarative templates.',
  officialDocsUrl: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html',
  whatIsIt:
    'CloudFormation turns templates into stacks whose resources are created, updated, or removed as a unit.',
  analogy: 'A building manager compares a blueprint with the property and coordinates the work.',
  capabilities: [
    'JSON and YAML templates',
    'Parameters, conditions, and outputs',
    'Change sets',
    'Stack policies and deletion policies',
    'Drift detection for supported resource types',
  ],
  whenToUse: [
    'Create reproducible environments',
    'Preview infrastructure changes',
    'Manage dependencies between AWS resources',
  ],
  architectureExample:
    'A pipeline creates and reviews a change set before updating an API stack containing Lambda, IAM roles, and alarms.',
  cannotDo: [
    'Detect drift for every resource property',
    'Treat a change set as a guarantee the update will succeed',
    'Roll back external side effects from arbitrary custom code',
    'Compile application source by itself',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for auditable AWS infrastructure updates.',
      'Use a change set to spot replacements before execution.',
    ],
    vsAlternatives: [
      'Use SAM for concise serverless resource definitions.',
      'Use CDK to synthesize templates from higher-level constructs.',
    ],
    remember: [
      'A template can contain up to 500 resources.',
      'Templates passed directly in API requests are limited to 51,200 bytes; S3 templates can be up to 1 MB.',
    ],
    traps: [
      'Replacement can mean deletion of old data unless retention is planned.',
      'Named IAM resources require CAPABILITY_NAMED_IAM acknowledgement.',
    ],
    verdict: 'Review replacements, retention, and permissions before applying the stack.',
  },
  snippet: {
    language: 'bash',
    label: 'Preview a stack update without applying it',
    code: `aws cloudformation create-change-set --stack-name shop \\
  --change-set-name preview --change-set-type UPDATE \\
  --template-body file://template.yaml --capabilities CAPABILITY_NAMED_IAM`,
  },
  relatedServices: ['sam', 'cdk', 'codepipeline', 'iam'],
});
