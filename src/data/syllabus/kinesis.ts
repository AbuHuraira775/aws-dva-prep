import { createService } from '@/data/syllabus/createService';

export const kinesisSlug = 'kinesis';

export const kinesisService = createService({
  slug: kinesisSlug,
  name: 'Amazon Kinesis Data Streams',
  domain: 'development',
  shortDescription: 'Ingest and replay partitioned streams of records.',
  officialDocsUrl: 'https://docs.aws.amazon.com/streams/latest/dev/introduction.html',
  whatIsIt:
    'Kinesis Data Streams retains records in shards. Consumers track their own positions; partition keys determine shard placement.',
  analogy:
    'A conveyor belt has separate lanes, and each observer tracks its own progress along a lane.',
  capabilities: [
    'On-demand and provisioned capacity',
    'Partition-key routing',
    'Independent consumers and replay',
    'Dedicated enhanced fan-out throughput',
    'Lambda and Kinesis Client Library integrations',
  ],
  whenToUse: [
    'Ingest continuous clickstream traffic',
    'Run multiple computations on the same event history',
    'Preserve shard-local order while streaming account events',
  ],
  architectureExample:
    'An application writes account events using account ID as the partition key; a Lambda and an analytics consumer read independently.',
  cannotDo: [
    'Guarantee order across shards',
    'Delete individual processed records',
    'Unskew a poor partition key automatically',
    'Perform transformations without a consumer',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for a durable streaming log with independent readers.',
      'Use carefully distributed partition keys to avoid hot shards.',
    ],
    vsAlternatives: [
      'Use SQS for competing workers with ack/delete.',
      'Use Amazon Data Firehose for managed stream delivery to destinations such as S3.',
    ],
    remember: [
      'Retention defaults to 24 hours and can be increased up to 365 days.',
      'Enhanced fan-out provides dedicated read throughput of up to 2 MB/s per shard per consumer.',
    ],
    traps: [
      'An uneven partition key can throttle writes even with spare aggregate capacity.',
      'Retries and partial PutRecords failures can affect producer ordering; consumers must account for duplicates.',
    ],
    verdict: 'Choose a stream when replay and multiple independent readers matter.',
  },
  snippet: {
    language: 'typescript',
    label: 'Write one record with the v3 client',
    code: `import { KinesisClient, PutRecordCommand } from '@aws-sdk/client-kinesis';
await new KinesisClient({}).send(new PutRecordCommand({
  StreamName: 'orders',
  PartitionKey: 'account-42',
  Data: new TextEncoder().encode(JSON.stringify({ orderId: '42' })),
}));`,
  },
  relatedServices: ['lambda', 'sqs', 'eventbridge', 's3'],
});
