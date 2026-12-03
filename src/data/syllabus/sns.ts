import { createService } from '@/data/syllabus/createService';

export const snsSlug = 'sns';

export const snsService = createService({
  slug: snsSlug,
  name: 'Amazon SNS',
  domain: 'development',
  shortDescription: 'Push a published message to multiple subscribers.',
  officialDocsUrl: 'https://docs.aws.amazon.com/sns/latest/dg/welcome.html',
  whatIsIt:
    'SNS delivers topic messages to subscribed endpoints. Subscription filter policies control which messages selected subscribers receive.',
  analogy: 'A public-address system sends one announcement to many listening rooms.',
  capabilities: [
    'Standard and FIFO topics',
    'Delivery to SQS and other supported endpoints',
    'Attribute or body filtering',
    'Delivery status logging for supported endpoints',
    'Subscription dead-letter queues',
  ],
  whenToUse: [
    'Fan out an order notification to independent teams',
    'Push alarms to email recipients',
    'Copy ordered events to FIFO queues',
  ],
  architectureExample:
    'An order publisher sends to SNS; billing and fulfillment each consume from their own subscribed queues.',
  cannotDo: [
    'Provide SQS-style visibility timeouts',
    'Expose all topic types to all endpoint types',
    'Provide arbitrary event-bus rule chains',
    'Make subscriber business actions exactly once',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for topic-based push and fan-out.',
      'Pair it with SQS for independent buffering.',
    ],
    vsAlternatives: [
      'Use EventBridge for richer routing across heterogeneous event sources.',
      'Use SQS alone for competing workers.',
    ],
    remember: [
      'Typical non-SMS publish maximum is 256 KiB.',
      'FIFO topic deduplication interval is 5 minutes; order is scoped to the message group.',
    ],
    traps: [
      'Some subscription protocols require confirmation.',
      'An SQS subscription requires a queue policy allowing publication from the topic.',
    ],
    verdict:
      'Use one topic for distribution and one queue per independently retrying consumer group.',
  },
  snippet: {
    language: 'bash',
    label: 'Publish a message to a standard topic',
    code: `aws sns publish --topic-arn "$TOPIC_ARN" --message '{"orderId":"42"}'`,
  },
  relatedServices: ['sqs', 'eventbridge', 'lambda', 'cloudwatch'],
});
