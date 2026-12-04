import { createService } from '@/data/syllabus/createService';

export const cbCasLockingSlug = 'cb-cas-locking';

export const cbCasLockingService = createService({
  slug: cbCasLockingSlug,
  name: 'CAS and document locking',
  track: 'couchbase',
  domain: 'advanced-access',
  shortDescription: 'Prevent lost updates with compare-and-swap or a short-lived explicit lock.',
  officialDocsUrl:
    'https://docs.couchbase.com/python-sdk/current/howtos/concurrent-document-mutations.html',
  whatIsIt:
    'CAS is an opaque token representing a document version. A mutation supplying CAS succeeds only if the stored version still matches. By contrast, get_and_lock temporarily prevents mutations that do not present the lock’s CAS.',
  analogy:
    'CAS says “approve only if this is still the draft I read.” A lock reserves that draft for a short editing window.',
  capabilities: [
    'Detect a stale read-modify-write with ReplaceOptions(cas=...).',
    'Use get_and_lock for a short exclusive mutation window.',
    'Unlock with the matching CAS or release the lock by successfully mutating with it.',
  ],
  whenToUse: [
    'Prevent two buyers from reserving the last item.',
    'Use optimistic concurrency when collisions are uncommon.',
  ],
  architectureExample:
    'Two workers read stock = 1. Only the first guarded replacement succeeds; the other must reread and see that no stock remains.',
  cannotDo: [
    'CAS does not lock a document during an ordinary get.',
    'A lock or CAS on one key does not protect another document.',
  ],
  examVerdict: {
    chooseWhen: ['Use CAS when a write depends on a value you previously read.'],
    vsAlternatives: [
      'A short explicit lock blocks competing unguarded mutations; optimistic CAS detects conflicts at write time.',
    ],
    remember: [
      'Use the token returned by the latest read, never arithmetic or ordering on CAS values.',
    ],
    traps: ['Retrying with a fresh CAS but an old computed body still risks a lost update.'],
    verdict:
      'On a version conflict, reread and reapply the business rule within a bounded retry budget.',
  },
  snippet: {
    language: 'python',
    label: 'Reserve one unit only if the current version still has stock',
    code: `from couchbase.exceptions import CasMismatchException
from couchbase.options import ReplaceOptions

for attempt in range(3):
    result = products.get("product::A12")
    item = result.content_as[dict]
    if item["stock"] < 1:
        raise ValueError("Out of stock")
    item["stock"] -= 1
    try:
        products.replace("product::A12", item, ReplaceOptions(cas=result.cas))
        break
    except CasMismatchException:
        if attempt == 2:
            raise`,
  },
  relatedServices: ['cb-kv-crud', 'cb-sdk-exceptions', 'cb-subdoc'],
});
