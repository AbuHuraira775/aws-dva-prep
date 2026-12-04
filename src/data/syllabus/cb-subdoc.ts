import { createService } from '@/data/syllabus/createService';

export const cbSubdocSlug = 'cb-subdoc';

export const cbSubdocService = createService({
  slug: cbSubdocSlug,
  name: 'Sub-document reads and mutations',
  track: 'couchbase',
  domain: 'advanced-access',
  shortDescription: 'Address JSON paths and update multiple fields atomically within one document.',
  officialDocsUrl:
    'https://docs.couchbase.com/python-sdk/current/howtos/subdocument-operations.html',
  whatIsIt:
    'lookup_in retrieves selected paths without transferring the full body. mutate_in applies an ordered group of path operations atomically: a failing mutation spec rolls back the entire group.',
  analogy:
    'Amend two lines of one invoice together instead of mailing a replacement invoice back and forth.',
  capabilities: [
    'Fetch multiple paths in one call.',
    'Insert, replace, upsert, or remove a path.',
    'Append an array element without reading and rewriting the whole array.',
  ],
  whenToUse: [
    'Read one nested field from a large document.',
    'Change order status and append an audit event as one mutation.',
  ],
  architectureExample:
    'An order already contains an events array. A mutation sets state and appends an event; if events is the wrong type, neither change is committed.',
  cannotDo: [
    'One mutate_in request cannot update two document keys.',
    'A path upsert does not by default create a missing document or missing intermediate parents.',
  ],
  examVerdict: {
    chooseWhen: ['Use mutate_in when updates target known paths within one document.'],
    vsAlternatives: [
      'Use a full-document replace with CAS if the new value depends on a snapshot of the whole document.',
    ],
    remember: [
      'Access lookup_in results by spec position; distinguish a missing path from a missing document.',
    ],
    traps: [
      'Unrelated path updates avoid overwriting the whole body, but concurrent writes to the same field can still conflict logically.',
    ],
    verdict: 'Use path operations to reduce transfer and group changes within one atomic boundary.',
  },
  snippet: {
    language: 'python',
    label: 'Update two paths together, then retrieve the state',
    code: `import couchbase.subdocument as SD

orders.mutate_in("order::42", [
    SD.upsert("state", "paid"),
    SD.array_append("events", {"action": "payment_received"}),
])
result = orders.lookup_in("order::42", [SD.get("state")])
print(result.content_as[str](0))`,
  },
  relatedServices: ['cb-kv-crud', 'cb-cas-locking', 'cb-sdk-exceptions'],
});
