import { createService } from '@/data/syllabus/createService';

export const sqsSlug = 'sqs';

export const sqsService = createService({
  slug: sqsSlug,
  name: 'Amazon SQS',
  domain: 'development',
  shortDescription: 'Buffer work between independent producers and consumers.',
  officialDocsUrl:
    'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html',
  whatIsIt:
    'SQS stores messages until a consumer receives and deletes them or their retention expires. Visibility timeouts hide in-flight work temporarily.',
  analogy: 'A work tray lets employees claim jobs and return unfinished ones.',
  capabilities: [
    'Standard and FIFO queues',
    'Long polling',
    'Visibility timeout changes',
    'Dead-letter queues and redrive',
    'Batch send, receive, and delete',
  ],
  whenToUse: [
    'Absorb bursts before a slower backend',
    'Retry background jobs',
    'Preserve order per entity with FIFO groups',
  ],
  architectureExample:
    'An SNS topic fans out order events to separate SQS queues; each Lambda consumer scales at its own rate.',
  cannotDo: [
    'Broadcast one queue message to all workers',
    'Guarantee ordering on standard queues',
    'Keep an acknowledged message for replay',
    'Make external side effects exactly once',
  ],
  examVerdict: {
    chooseWhen: [
      'Use standard queues for scalable distributed work.',
      'Use FIFO for ordered processing within a message group.',
    ],
    vsAlternatives: [
      'Use SNS to fan out copies.',
      'Use Kinesis to retain a log for independently progressing readers.',
    ],
    remember: [
      'Current maximum message size is 1 MiB; older material may cite the historical 256 KiB limit.',
      'Retention is 4 days by default, up to 14 days; visibility is 30 seconds by default, up to 12 hours.',
      'Long polling is up to 20 seconds; FIFO deduplication interval is 5 minutes.',
    ],
    traps: [
      'A visibility timeout that expires mid-job can cause duplicate work.',
      'Delete only after successful processing; FIFO deduplication is not end-to-end idempotency.',
    ],
    verdict: 'Choose SQS to buffer work, then tune visibility and redrive around worker behavior.',
  },
  snippet: {
    language: 'bash',
    label: 'Long poll ten messages from a queue',
    code: `aws sqs receive-message --queue-url "$QUEUE_URL" \\
  --wait-time-seconds 20 --max-number-of-messages 10`,
  },
  relatedServices: ['sns', 'lambda', 'eventbridge', 'kinesis'],
});
