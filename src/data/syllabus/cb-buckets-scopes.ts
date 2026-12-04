import { createService } from '@/data/syllabus/createService';

export const cbBucketsScopesSlug = 'cb-buckets-scopes';

export const cbBucketsScopesService = createService({
  slug: cbBucketsScopesSlug,
  name: 'Buckets, scopes, and collections',
  track: 'couchbase',
  domain: 'capella-setup',
  shortDescription: 'Address a collection and choose the right boundary for settings and access.',
  officialDocsUrl:
    'https://docs.couchbase.com/server/current/learn/data/scopes-and-collections.html',
  whatIsIt:
    'A cluster contains buckets. Each bucket contains scopes, and each scope contains collections. A collection, not a bucket or scope alone, is the namespace for a document key.',
  analogy:
    'A library branch sets its storage budget; rooms group shelves; each shelf has its own catalog of items.',
  capabilities: [
    'Set storage-related policies such as replica count at the bucket level.',
    'Group related collections into a named scope.',
    'Grant data access at the collection level.',
  ],
  whenToUse: [
    'Group orders and customers under one sales scope.',
    'Use different buckets when workloads require separate bucket-level configuration.',
  ],
  architectureExample:
    'The shop bucket contains sales.orders and catalog.products. The checkout service can read products and write orders without write access to the catalog.',
  cannotDo: [
    'A scope does not have its own bucket RAM quota.',
    'Opening a named collection handle in the SDK does not create that collection.',
  ],
  examVerdict: {
    chooseWhen: ['Select bucket, then scope, then collection for named-collection KV access.'],
    vsAlternatives: [
      'bucket.default_collection() targets _default._default, not the application’s named collection.',
    ],
    remember: ['Qualify SQL++ keyspaces as bucket.scope.collection when no query context is set.'],
    traps: [
      'Looking up the right key in the wrong collection does not find the intended document.',
    ],
    verdict: 'Treat the collection path as part of the document address.',
  },
  snippet: {
    language: 'python',
    label: 'Address a named collection on an existing cluster',
    code: `bucket = cluster.bucket("shop")
orders = bucket.scope("sales").collection("orders")
order = orders.get("order::42").content_as[dict]`,
  },
  relatedServices: ['cb-capella', 'cb-json-keys', 'cb-python-connect'],
});
