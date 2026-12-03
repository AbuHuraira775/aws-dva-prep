import { createService } from '@/data/syllabus/createService';

export const rdsAuroraSlug = 'rds-aurora';

export const rdsAuroraService = createService({
  slug: rdsAuroraSlug,
  name: 'Amazon RDS and Aurora',
  domain: 'development',
  shortDescription: 'Run managed relational database engines and Aurora clusters.',
  officialDocsUrl:
    'https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html',
  whatIsIt:
    'RDS manages relational database infrastructure; Aurora uses distributed cluster storage with separate compute instances compatible with MySQL or PostgreSQL.',
  analogy:
    'A managed archive looks after the building and backups while teams still organize their records.',
  capabilities: [
    'SQL transactions and joins',
    'Automated backups and point-in-time recovery',
    'Writer and reader endpoints in Aurora',
    'Read replicas and failover',
    'RDS Proxy connection pooling for supported engines',
  ],
  whenToUse: [
    'Maintain relational constraints',
    'Scale reporting reads with replicas',
    'Pool database connections from bursty functions',
  ],
  architectureExample:
    'A Lambda connects to an Aurora writer through RDS Proxy; a reporting app uses an Aurora reader endpoint.',
  cannotDo: [
    'Eliminate the need for query and index tuning',
    'Make every replica read immediately reflect a write',
    'Use arbitrary database engines in Aurora',
    'Make in-flight transactions survive failover unchanged',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for SQL, constraints, or multi-table transactions.',
      'Choose Aurora when cluster failover and read scaling fit the workload.',
    ],
    vsAlternatives: [
      'Use DynamoDB for predictable key-based access at scale.',
      'Use ElastiCache for low-latency cached reads.',
    ],
    remember: [
      'An Aurora cluster supports up to 15 Aurora Replicas.',
      'Aurora automated backup retention can be configured from 1 to 35 days.',
    ],
    traps: [
      'Classic RDS Multi-AZ DB instance standby is not a read replica; Multi-AZ DB clusters have readable instances.',
      'Pool connections instead of assuming Lambda concurrency maps safely to database capacity.',
    ],
    verdict:
      'Start with the relational requirement; distinguish replication for availability from replication for read scale.',
  },
  snippet: {
    language: 'bash',
    label: 'Inspect Aurora writer and reader endpoints',
    code: `aws rds describe-db-clusters --db-cluster-identifier orders \\
  --query 'DBClusters[0].{Writer:Endpoint,Reader:ReaderEndpoint}'`,
  },
  relatedServices: ['dynamodb', 'elasticache', 'lambda', 'secrets-manager'],
});
