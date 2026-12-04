import { createService } from '@/data/syllabus/createService';

export const cbDurabilityVbucketsSlug = 'cb-durability-vbuckets';

export const cbDurabilityVbucketsService = createService({
  slug: cbDurabilityVbucketsSlug,
  name: 'Durable writes, replicas, and vBuckets',
  track: 'couchbase',
  domain: 'advanced-access',
  shortDescription:
    'Relate a key’s partition and replicas to the acknowledgement of a durable write.',
  officialDocsUrl: 'https://docs.couchbase.com/server/current/learn/data/durability.html',
  whatIsIt:
    'Couchbase hashes a key to a logical partition called a vBucket. The SDK uses the cluster map to reach the active copy. Replica vBuckets on other nodes can take over after failover; durability controls what must happen before a write is acknowledged.',
  analogy:
    'A receipt can mean “a quorum has the update” or “a quorum has saved it to disk.” These are different promises.',
  capabilities: [
    'Majority requires a majority of configured copies to acknowledge the mutation in memory.',
    'MajorityAndPersistToActive adds persistence on the active node.',
    'PersistToMajority requires persistence on a majority of copies.',
  ],
  whenToUse: [
    'Request stronger acknowledgement for a critical order mutation.',
    'Explain why a write cannot meet its durability requirement when too few copies are available.',
  ],
  architectureExample:
    'With one active and one replica, a majority requires both copies. If the replica is unavailable, the active alone cannot meet that requirement under the same topology.',
  cannotDo: [
    'Durability does not make secondary indexes immediately current.',
    'Replication is not a historical backup: a legitimate delete is replicated too.',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose the least costly durability level that satisfies the required memory and disk guarantees.',
    ],
    vsAlternatives: [
      'CAS checks the version you changed; durability checks how widely the accepted mutation was acknowledged.',
    ],
    remember: [
      'Majority counts the active copy as well as replicas; it does not mean all replicas in every topology.',
    ],
    traps: [
      'A timeout on a durable mutation can be ambiguous. Reconcile before repeating a non-idempotent operation.',
    ],
    verdict: 'Separate key placement, survival of a mutation, and freshness of a query result.',
  },
  snippet: {
    language: 'python',
    label: 'Require majority acknowledgement when inserting an order',
    code: `from couchbase.durability import DurabilityLevel, ServerDurability
from couchbase.options import InsertOptions

durability = ServerDurability(DurabilityLevel.MAJORITY)
orders.insert("order::42", {"state": "new"}, InsertOptions(durability=durability))`,
  },
  relatedServices: ['cb-services', 'cb-cas-locking', 'cb-sdk-exceptions', 'cb-query-sdk'],
});
