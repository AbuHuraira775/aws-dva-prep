import { createService } from '@/data/syllabus/createService';

export const elasticacheSlug = 'elasticache';

export const elasticacheService = createService({
  slug: elasticacheSlug,
  name: 'Amazon ElastiCache',
  domain: 'development',
  shortDescription: 'Serve frequently accessed data from managed in-memory engines.',
  officialDocsUrl: 'https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html',
  whatIsIt:
    'ElastiCache runs Valkey, Redis OSS, or Memcached so applications can avoid repeated expensive calls to a database or service.',
  analogy: 'A countertop holds the most-used supplies; the warehouse remains the source of truth.',
  capabilities: [
    'Serverless and node-based options',
    'TTL and eviction',
    'Valkey and Redis OSS replication and failover options',
    'Sharding with supported configurations',
    'CloudWatch metrics',
  ],
  whenToUse: [
    'Reduce database load with cache-aside',
    'Keep shared short-lived sessions',
    'Implement fast counters with an engine supporting atomic increments',
  ],
  architectureExample:
    'An API checks ElastiCache before querying Aurora and caches results with a TTL; writes invalidate affected cache keys.',
  cannotDo: [
    'Act as an SQL query engine',
    'Invalidate application keys automatically on database updates',
    'Guarantee cache entries survive eviction',
    'Make Memcached implement Valkey replication features',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for sub-millisecond in-memory access where the data model fits.',
      'Choose a replicated engine configuration when failover matters.',
    ],
    vsAlternatives: [
      'Use DynamoDB as a primary datastore.',
      'Consider DAX for DynamoDB-native eventually consistent read caching.',
    ],
    remember: [
      'Provisioned replication groups support up to 5 read replicas per shard.',
      'Verify node, shard, and serverless capacity limits for the chosen engine and Region in AWS docs.',
    ],
    traps: [
      'TTL alone does not ensure freshness after writes.',
      'Apply jitter or request coalescing to reduce cache stampedes.',
    ],
    verdict: 'Design the miss path and consistency policy before adding the cache.',
  },
  snippet: {
    language: 'bash',
    label: 'List cache replication groups',
    code: `aws elasticache describe-replication-groups \\
  --query 'ReplicationGroups[].{Id:ReplicationGroupId,Status:Status}'`,
  },
  relatedServices: ['rds-aurora', 'dynamodb', 'cloudwatch', 'vpc-basics'],
});
