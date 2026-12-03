import { createService } from '@/data/syllabus/createService';

export const dynamodbSlug = 'dynamodb';

export const dynamodbService = createService({
  slug: dynamodbSlug,
  name: 'Amazon DynamoDB',
  domain: 'development',
  shortDescription: 'Store items in a managed key-value and document database.',
  officialDocsUrl:
    'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html',
  whatIsIt:
    'DynamoDB stores items addressed by a primary key and scales around partitions and access patterns defined by keys and indexes.',
  analogy: 'A library indexes shelves by category and sorts entries on each shelf.',
  capabilities: [
    'Composite primary keys and secondary indexes',
    'Conditional operations and transactions',
    'On-demand and provisioned throughput',
    'Streams and TTL',
    'Global tables',
  ],
  whenToUse: [
    'Serve high-volume key-based lookups',
    'Enforce uniqueness or optimistic locking with conditions',
    'Track changes for asynchronous processing',
  ],
  architectureExample:
    'A checkout API writes order items under the customer partition, with a status index for fulfillment queries.',
  cannotDo: [
    'Run arbitrary relational joins',
    'Overcome hot keys through indiscriminate scans',
    'Provide strongly consistent reads on global secondary indexes',
    'Delete expired TTL items at a precise time',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it when known access patterns fit key-based reads.',
      'Use conditions to enforce invariants on concurrent writes.',
    ],
    vsAlternatives: [
      'Use Aurora for relational queries and joins.',
      'Use ElastiCache when the main need is caching data from another source.',
    ],
    remember: [
      'Maximum item size is 400 KB including attribute names; Query pages are up to 1 MB before filters.',
      'Transactions support up to 100 unique items and 4 MB of aggregate payload.',
    ],
    traps: [
      'Filter expressions do not reduce consumed read capacity.',
      'Do not confuse sparse indexes with filters on Scan.',
    ],
    verdict: 'Design partition keys, sort keys, and indexes from the access patterns first.',
  },
  snippet: {
    language: 'bash',
    label: 'Insert only when an item does not exist',
    code: `aws dynamodb put-item --table-name Orders \\
  --item '{"pk":{"S":"ORDER#42"},"status":{"S":"NEW"}}' \\
  --condition-expression 'attribute_not_exists(pk)'`,
  },
  relatedServices: ['lambda', 'rds-aurora', 'elasticache', 'kinesis'],
});
