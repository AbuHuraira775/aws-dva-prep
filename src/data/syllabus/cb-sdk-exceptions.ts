import { createService } from '@/data/syllabus/createService';

export const cbSdkExceptionsSlug = 'cb-sdk-exceptions';

export const cbSdkExceptionsService = createService({
  slug: cbSdkExceptionsSlug,
  name: 'Handle Python SDK exceptions',
  track: 'couchbase',
  domain: 'python-sdk',
  shortDescription:
    'Separate expected key conflicts, version conflicts, and unknown mutation outcomes.',
  officialDocsUrl: 'https://docs.couchbase.com/python-sdk/current/howtos/error-handling.html',
  whatIsIt:
    'Python SDK operations raise typed Couchbase exceptions. The exception class helps distinguish a business outcome from a configuration problem or an operation whose result is unknown.',
  analogy:
    '“Already booked” is a definite result. A dropped call after requesting a booking means you must check before booking again.',
  capabilities: [
    'Handle missing keys and duplicate inserts explicitly.',
    'Re-read and recompute after a CAS mismatch.',
    'Distinguish ambiguous from unambiguous timeouts.',
  ],
  whenToUse: [
    'Translate a missing document into an application not-found response.',
    'Reconcile an ambiguous mutation using a stable request ID.',
  ],
  architectureExample:
    'A payment worker records a unique payment ID. After an ambiguous timeout it checks whether that ID was applied before attempting another credit.',
  cannotDo: [
    'An ambiguous timeout does not prove that the server discarded the mutation.',
    'Retrying invalid credentials repeatedly will not repair an authentication failure.',
  ],
  examVerdict: {
    chooseWhen: [
      'Catch the narrow exception that your application can resolve; propagate unexpected failures.',
    ],
    vsAlternatives: ['A version conflict requires a fresh read, not a retry with the same CAS.'],
    remember: ['Use bounded retries and consider the operation’s idempotence.'],
    traps: [
      'Blindly repeating a counter increment after an ambiguous result can increment it twice.',
    ],
    verdict: 'Base recovery on what the exception proves about the operation.',
  },
  snippet: {
    language: 'python',
    label: 'Treat only a missing key as an absent order',
    code: `from couchbase.exceptions import DocumentNotFoundException

def load_order(orders, key):
    try:
        return orders.get(key).content_as[dict]
    except DocumentNotFoundException:
        return None`,
  },
  relatedServices: ['cb-kv-crud', 'cb-cas-locking', 'cb-durability-vbuckets'],
});
