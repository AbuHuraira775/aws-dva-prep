import { createService } from '@/data/syllabus/createService';

export const stepFunctionsSlug = 'step-functions';

export const stepFunctionsService = createService({
  slug: stepFunctionsSlug,
  name: 'AWS Step Functions',
  domain: 'development',
  shortDescription: 'Orchestrate multi-step applications with state machines.',
  officialDocsUrl: 'https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html',
  whatIsIt:
    'Step Functions executes Amazon States Language definitions that coordinate tasks, branches, waits, and error recovery.',
  analogy: 'A checklist with a dispatcher who records progress and routes exceptions.',
  capabilities: [
    'Standard and Express workflows',
    'AWS SDK and optimized integrations',
    'Retry and Catch handlers',
    'Parallel and Map states',
    'Standard callback and job-run integration patterns where supported',
  ],
  whenToUse: [
    'Coordinate order fulfillment',
    'Run compensating tasks after partial failure',
    'Fan out data processing',
  ],
  architectureExample:
    'An order state machine reserves inventory, charges a payment service, and releases inventory in a Catch branch when payment fails.',
  cannotDo: [
    'Provide an application database',
    'Guarantee task side effects are idempotent',
    'Run callback tasks in Express workflows',
    'Pass unlimited data between states',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose Standard for durable long-running workflows or callbacks.',
      'Choose Express for short high-rate workflows whose tasks suit its execution semantics.',
    ],
    vsAlternatives: [
      'Use EventBridge for event routing without centralized workflow state.',
      'Use SQS when buffering is sufficient.',
    ],
    remember: [
      'Standard execution can last up to 1 year; Express up to 5 minutes.',
      'State and execution input or output is limited to 256 KiB UTF-8.',
    ],
    traps: [
      'Retry policies can repeat an external side effect.',
      'Use S3 references for large task inputs.',
    ],
    verdict:
      'Choose an orchestrator when progress, branching, and recovery are part of the design.',
  },
  snippet: {
    language: 'bash',
    label: 'Start a workflow execution',
    code: `aws stepfunctions start-execution --state-machine-arn "$STATE_MACHINE_ARN" \\
  --input '{"orderId":"42"}'`,
  },
  relatedServices: ['lambda', 'eventbridge', 'sqs', 's3'],
});
