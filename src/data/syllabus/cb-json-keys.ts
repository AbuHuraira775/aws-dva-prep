import { createService } from '@/data/syllabus/createService';

export const cbJsonKeysSlug = 'cb-json-keys';

export const cbJsonKeysService = createService({
  slug: cbJsonKeysSlug,
  name: 'JSON values and document keys',
  track: 'couchbase',
  domain: 'couchbase-overview',
  shortDescription: 'Distinguish a document’s storage key from fields in its JSON body.',
  officialDocsUrl: 'https://docs.couchbase.com/server/current/learn/data/document-data-model.html',
  whatIsIt:
    'Every document has a key unique within its collection. A JSON value can contain strings, numbers, booleans, nulls, objects, and arrays. A body field named id is ordinary application data.',
  analogy:
    'The label on an envelope identifies it even when the letter inside does not repeat the label.',
  capabilities: [
    'Fetch a value without indexing its body.',
    'Read the storage key with META(alias).id in SQL++.',
    'Use the same key in two different collections.',
  ],
  whenToUse: [
    'Choose a stable key that callers can reproduce for a point lookup.',
    'Store mutable search attributes such as a display name in the body.',
  ],
  architectureExample:
    'The profiles collection stores customer::42 with an email field. Updating the email keeps customer::42 usable by existing links.',
  cannotDo: [
    'Editing an id field does not rename a document.',
    'A key prefix does not create a scope, collection, or secondary index.',
  ],
  examVerdict: {
    chooseWhen: [
      'Use insert on a deterministic key to detect a duplicate instead of overwriting it.',
    ],
    vsAlternatives: [
      'Searching by an email field is a query unless the application knows the corresponding key.',
    ],
    remember: ['An absent field is MISSING in SQL++; a present field can explicitly hold NULL.'],
    traps: ['JSON object field names and document keys are case-sensitive.'],
    verdict: 'Identify the collection and the storage key before choosing a lookup API.',
  },
  snippet: {
    language: 'python',
    label: 'Store a JSON body without duplicating the key',
    code: `profiles.insert("customer::42", {"email": "sam@example.com", "tags": ["member"]})
profile = profiles.get("customer::42").content_as[dict]`,
  },
  relatedServices: ['cb-nosql-overview', 'cb-buckets-scopes', 'cb-kv-crud'],
});
