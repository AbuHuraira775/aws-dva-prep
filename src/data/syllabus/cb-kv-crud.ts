import { createService } from '@/data/syllabus/createService';

export const cbKvCrudSlug = 'cb-kv-crud';

export const cbKvCrudService = createService({
  slug: cbKvCrudSlug,
  name: 'Key-value CRUD with Python',
  track: 'couchbase',
  domain: 'python-sdk',
  shortDescription: 'Pick a key-value operation based on whether a document must already exist.',
  officialDocsUrl: 'https://docs.couchbase.com/python-sdk/current/howtos/kv-operations.html',
  whatIsIt:
    'Collection methods act on one document key. insert requires absence; replace and remove require existence; upsert creates or overwrites. get returns a result containing the value and CAS.',
  analogy:
    'Insert reserves an unused locker; replace changes an occupied locker; upsert fills it regardless of occupancy.',
  capabilities: [
    'Fetch one document directly by key.',
    'Detect a duplicate key atomically with insert.',
    'Guard replace or remove with CAS.',
  ],
  whenToUse: [
    'Create a registration only if its ID is unused.',
    'Replace an existing document without accidentally recreating a deleted one.',
  ],
  architectureExample:
    'An API inserts a new order under a client-supplied ID. A duplicate-key response is a conflict, not a reason to overwrite the previous order.',
  cannotDo: [
    'An upsert does not merge JSON fields.',
    'An exists check followed by insert is not one atomic operation.',
  ],
  examVerdict: {
    chooseWhen: ['Use get for a known collection and key without a SQL++ index.'],
    vsAlternatives: ['Use mutate_in for a field patch rather than replacing the entire body.'],
    remember: [
      'Use result.content_as[dict] to decode a JSON object; result.cas is mutation metadata.',
    ],
    traps: ['replace without CAS verifies existence but does not detect intervening changes.'],
    verdict: 'Encode the existence rule in the operation itself.',
  },
  snippet: {
    language: 'python',
    label: 'Create a new order and conditionally replace its body',
    code: `from couchbase.options import ReplaceOptions

orders.insert("order::42", {"state": "new", "total": 30})
result = orders.get("order::42")
body = result.content_as[dict]
body["state"] = "paid"
orders.replace("order::42", body, ReplaceOptions(cas=result.cas))`,
  },
  relatedServices: ['cb-sdk-exceptions', 'cb-cas-locking', 'cb-subdoc'],
});
