import { createService } from '@/data/syllabus/createService';

export const eventbridgeSlug = 'eventbridge';

export const eventbridgeService = createService({
  slug: eventbridgeSlug,
  name: 'Amazon EventBridge',
  domain: 'development',
  shortDescription: 'Route events by content across loosely coupled systems.',
  officialDocsUrl: 'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html',
  whatIsIt:
    'Event buses accept events from AWS services, applications, and partners; rules match patterns and deliver matching events to targets.',
  analogy: 'A mailroom routes each letter based on fields printed on the envelope.',
  capabilities: [
    'Custom and partner buses',
    'Content-based event patterns',
    'Target input transformation',
    'Archive and replay',
    'Target retry policies and DLQs',
  ],
  whenToUse: [
    'Route domain events to different teams',
    'Integrate SaaS producer events',
    'Replay selected archived events after fixing a consumer',
  ],
  architectureExample:
    'An order event on a custom bus matches a fraud rule and a billing rule, each forwarding to its own SQS queue.',
  cannotDo: [
    'Guarantee global ordering',
    'Replace a worker queue with visibility timeouts',
    'Replay pre-archive traffic',
    'Guarantee exactly-once processing by targets',
  ],
  examVerdict: {
    chooseWhen: [
      'Use it for event routing by source, type, or data fields.',
      'Add queues when target workers need backpressure.',
    ],
    vsAlternatives: [
      'Use SNS for straightforward topic fan-out.',
      'Use Kinesis Data Streams for partition-ordered replay and independent offsets.',
    ],
    remember: [
      'Default rule target delivery policy retries for up to 24 hours and up to 185 retries.',
      'A rule can have up to 5 targets.',
    ],
    traps: [
      'Inspect PutEvents FailedEntryCount even if the request succeeds.',
      'Archive replay is not a substitute for application idempotency.',
    ],
    verdict: 'Pick an event bus for flexible matching, a queue for buffered work.',
  },
  snippet: {
    language: 'bash',
    label: 'Publish an application event to a custom bus',
    code: `aws events put-events --entries \\
  '[{"EventBusName":"orders","Source":"shop.orders","DetailType":"OrderPlaced","Detail":"{\\"orderId\\":\\"42\\"}"}]'`,
  },
  relatedServices: ['sns', 'sqs', 'kinesis', 'step-functions'],
});
