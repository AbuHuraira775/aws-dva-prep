import { createService } from '@/data/syllabus/createService';

export const lambdaSlug = 'lambda';

export const lambdaService = createService({
  slug: lambdaSlug,
  name: 'AWS Lambda',
  domain: 'development',
  shortDescription: 'Run event-driven functions without managing servers.',
  officialDocsUrl: 'https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html',
  whatIsIt:
    'Lambda creates execution environments on demand, invokes your handler, and manages runtime capacity subject to concurrency quotas.',
  analogy: 'A restaurant calls in cooks when orders arrive; each shift has a time limit.',
  capabilities: [
    'Managed runtimes and container images',
    'Synchronous and asynchronous invocation',
    'Polling event source mappings',
    'Versions and aliases',
    'Reserved and provisioned concurrency',
  ],
  whenToUse: ['Handle API requests', 'React to object uploads', 'Consume queued work in batches'],
  architectureExample:
    'API Gateway invokes a function that conditionally writes an order to DynamoDB; an SQS worker processes fulfillment independently.',
  cannotDo: [
    'Run a single invocation beyond its timeout',
    'Guarantee warm environments at all times',
    'Persist local files reliably across invocations',
    'Provide exactly-once side effects',
  ],
  examVerdict: {
    chooseWhen: [
      'Pick it for short, reactive workloads.',
      'Use provisioned concurrency if initialization latency must be predictable.',
    ],
    vsAlternatives: [
      'Use ECS for long-running services or jobs.',
      'Use Step Functions for orchestration rather than one polling function.',
    ],
    remember: [
      'Current Event Function timeout is up to 1,800 seconds (30 minutes); older prep material cites 900 seconds (15 minutes). Memory is up to 10,240 MB.',
      'Standard buffered synchronous payloads are limited to 6 MB each for request and response; async payloads to 1 MB. Managed Instances and streamed responses have separate limits.',
    ],
    traps: [
      'Reserved concurrency caps and guarantees capacity allocation, but does not preinitialize environments.',
      'Queue and stream retries are governed by the event source mapping, not by Lambda async invocation settings.',
    ],
    verdict: 'Identify the invocation model before choosing retry and concurrency settings.',
  },
  snippet: {
    language: 'bash',
    label: 'Invoke a function synchronously with AWS CLI',
    code: `aws lambda invoke --function-name order-handler \\
  --cli-binary-format raw-in-base64-out \\
  --payload '{"orderId":"42"}' response.json`,
  },
  relatedServices: ['api-gateway', 'sqs', 'dynamodb', 'step-functions'],
});
