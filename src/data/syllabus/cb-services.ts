import { createService } from '@/data/syllabus/createService';

export const cbServicesSlug = 'cb-services';

export const cbServicesService = createService({
  slug: cbServicesSlug,
  name: 'Couchbase operational services',
  track: 'couchbase',
  domain: 'couchbase-overview',
  shortDescription: 'Trace a request through Data, Query, Index, and Search.',
  officialDocsUrl:
    'https://docs.couchbase.com/server/current/learn/services-and-indexes/services/services.html',
  whatIsIt:
    'Couchbase separates workloads into services. The Data Service owns documents; Query plans SQL++ statements, often scanning an index maintained by the Index Service before fetching document bodies.',
  analogy: 'A catalog clerk finds matching shelf locations; the shelves themselves hold the books.',
  capabilities: [
    'Data serves direct key-value operations.',
    'Index maintains global secondary indexes for SQL++.',
    'Search maintains specialized indexes for text matching and relevance.',
  ],
  whenToUse: [
    'Read one known ID using Data.',
    'Use Query for predicates, joins, and aggregations.',
    'Use Search for full-text relevance.',
  ],
  architectureExample:
    'A booking API fetches a flight by key, lists flights by airport through a SQL++ index, and searches hotel descriptions through Search.',
  cannotDo: [
    'A secondary index is not the authoritative document store.',
    'A key-value get does not accept a SQL++ predicate.',
  ],
  examVerdict: {
    chooseWhen: ['Identify whether the input is a key, a structured predicate, or search text.'],
    vsAlternatives: ['A known key does not require the Query or Index Service.'],
    remember: [
      'The Query Service executes the statement; the Index Service maintains the access path.',
    ],
    traps: [
      'A successful KV read does not prove a secondary index has processed the latest mutation.',
    ],
    verdict: 'Match the operation to the service, not just to the kind of data stored.',
  },
  snippet: {
    language: 'python',
    label: 'Direct a known-key lookup to Data using an existing collection handle',
    code: `flight = collection.get("flight::217").content_as[dict]
print(flight["destination"])`,
  },
  relatedServices: ['cb-kv-crud', 'cb-indexes', 'cb-sqlplusplus'],
});
