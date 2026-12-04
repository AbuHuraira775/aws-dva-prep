import { question } from './cb130py-exam-1-question';

const server = 'https://docs.couchbase.com/server/7.6';
const sdk = 'https://docs.couchbase.com/python-sdk/4.3';
const capella = 'https://docs.couchbase.com/cloud';

export const cb130pyExam1Part2 = [
  question(
    21,
    'couchbase-overview',
    ['services', 'search'],
    'A recipe app wants relevance-ranked matches in free-text descriptions, using language analyzers. Which service is designed for this workload?',
    [
      ['C'],
      [
        [
          'Data Service',
          'The Data Service stores documents and handles KV requests; a key lookup does not analyze prose.',
        ],
        [
          'Index Service with a primary index',
          'A primary index scans document keys rather than scoring text matches.',
        ],
        [
          'Search Service with a Search index',
          'Search analyzes text into terms and can score documents by relevance.',
        ],
        [
          'Eventing Service with a timer',
          'Timers schedule event-handler work; they do not supply a text retrieval index.',
        ],
      ],
    ],
    'For full-text relevance, define a Search index over the appropriate fields. Exact key lookups and ordinary field predicates solve different retrieval problems.',
    [`${server}/learn/services-and-indexes/services/services.html`],
  ),
  question(
    22,
    'couchbase-overview',
    ['scaling', 'rebalance'],
    'A self-managed test cluster has added a Data node to expand KV capacity. Which operation redistributes partition ownership across the new topology?',
    [
      ['A'],
      [
        [
          'Rebalance the cluster.',
          'Rebalance moves active and replica partitions to distribute data across participating nodes.',
        ],
        [
          'Flush the largest bucket.',
          'Flush removes documents; it does not redistribute existing documents.',
        ],
        [
          'Rebuild a secondary index on the new node.',
          'A secondary index does not assign ownership of Data Service partitions.',
        ],
        [
          'Rotate the application password.',
          'Credential changes affect access, not partition placement.',
        ],
      ],
    ],
    'Adding data capacity is a topology change. Rebalance places partitions across the resulting topology, without requiring the application to rekey its documents.',
    [`${server}/learn/clusters-and-availability/rebalance.html`],
  ),
  question(
    23,
    'couchbase-overview',
    ['data-types', 'keys'],
    'A service stores a JSON description and a binary thumbnail as separate Couchbase documents. Which TWO statements are true? Choose TWO.',
    [
      ['A', 'D'],
      [
        [
          'Both values can be retrieved by their respective document keys.',
          'KV operations address the stored value regardless of whether it is JSON or binary.',
        ],
        [
          'Every binary value must be converted into a JSON array before storage.',
          'Couchbase can store non-JSON binary documents.',
        ],
        [
          'Couchbase derives the document key from the first JSON field.',
          'The key is supplied separately and binary documents need no JSON fields at all.',
        ],
        [
          'SQL++ can address fields inside the JSON description without parsing image bytes.',
          'JSON objects expose named fields for queries.',
        ],
        [
          'A thumbnail automatically exposes its image dimensions as SQL++ fields.',
          'Opaque binary data is not decomposed into JSON properties.',
        ],
      ],
    ],
    'A document key and a document body are distinct. Store searchable metadata in JSON fields when the application needs field-level access.',
    [`${server}/learn/data/data.html`, `${sdk}/howtos/transcoders-nonjson.html`],
  ),
  question(
    24,
    'couchbase-overview',
    ['scaling', 'services'],
    'On a cluster with dedicated service groups, SQL++ execution is CPU-bound on Query nodes. The Data and Index nodes have spare capacity. Which change most directly adds capacity to run query plans?',
    [
      ['B'],
      [
        [
          'Increase the number of bucket replicas.',
          'Replica count affects data redundancy, not the amount of Query Service CPU.',
        ],
        [
          'Scale the Query Service group.',
          'Dedicated Query capacity can be increased independently of other service groups.',
        ],
        ['Add a Search-only node.', 'Search nodes do not execute general SQL++ query plans.'],
        [
          'Split collections into more scopes.',
          'Changing namespaces does not allocate additional query execution resources.',
        ],
      ],
    ],
    'Independent service scaling targets the measured bottleneck. If index scans rather than query execution were saturated, the relevant service group would be different.',
    [`${server}/learn/services-and-indexes/services/services.html`],
  ),
  question(
    25,
    'capella-setup',
    ['default-collection', 'namespaces'],
    'A new Capella bucket named workshop still has its automatically created scope and collection. Where does a Python write using `bucket.default_collection()` go?',
    [
      ['D'],
      [
        [
          'Into the first collection alphabetically in workshop.',
          'The default path is a specific named path, not a sort order.',
        ],
        [
          'Into workshop.inventory._default.',
          'An application scope named inventory is not the bucket default.',
        ],
        [
          'Into a collection created from the document key prefix.',
          'Key prefixes do not cause collection creation or selection.',
        ],
        [
          'Into workshop._default._default.',
          'The default collection is inside the default scope of the selected bucket.',
        ],
      ],
    ],
    'A bucket handle supplies a shortcut to its default collection. Use explicit scope and collection handles to address other paths.',
    [`${server}/learn/data/scopes-and-collections.html`],
  ),
  question(
    26,
    'capella-setup',
    ['flush', 'buckets'],
    'A disposable training bucket has flush enabled. It contains two scopes with several collections. What does flushing this bucket do?',
    [
      ['C'],
      [
        ['Deletes only expired documents.', 'Flush does not select documents by their expiry.'],
        [
          'Drops the bucket and requires a new bucket with the same name.',
          'Flush does not delete the bucket definition.',
        ],
        [
          'Removes the documents throughout the bucket while keeping the bucket.',
          'The operation is bucket-wide, not scoped to the currently selected collection.',
        ],
        [
          'Forces data from memory to disk without removing any documents.',
          'Bucket flush in this context is deletion, not a persistence request.',
        ],
      ],
    ],
    'Flush is suitable for resetting an entire disposable dataset. Do not use it to clear a single collection in a shared bucket.',
    [`${capella}/clusters/data-service/manage-buckets.html`],
  ),
  question(
    27,
    'capella-setup',
    ['credentials', 'least-privilege'],
    'A reporting job only needs to read orders from one collection. It must not change orders or administer the cluster. Which credentials should the team provision?',
    [
      ['A'],
      [
        [
          'Dedicated database credentials with read access limited to the required collection.',
          'This authorizes the application workload without granting mutation or administration rights.',
        ],
        [
          'The personal Capella organization-owner login of the developer.',
          'Management identity is distinct from application database access.',
        ],
        [
          'One shared read/write credential for all buckets.',
          'That permits more data access and operations than the job needs.',
        ],
        [
          'A network allowlist entry instead of database credentials.',
          'An allowed source address does not grant document permissions.',
        ],
      ],
    ],
    'Database access should match both the resource and the operations an application needs. Management roles and network reachability address different concerns.',
    [`${capella}/clusters/manage-database-users.html`],
  ),
  question(
    28,
    'capella-setup',
    ['collections', 'key-uniqueness'],
    'A developer creates customers and suppliers collections in the same scope. Both systems issue the identifier `42`. Can each collection contain a document keyed `42`?',
    [
      ['B'],
      [
        [
          'No, because document keys must be unique across a cluster.',
          'The uniqueness boundary is narrower than a cluster.',
        ],
        [
          'Yes, because document keys are unique within each collection.',
          'The collection is part of the address of a document.',
        ],
        [
          'Only if the bucket has one replica per collection.',
          'Replication configuration does not alter key uniqueness.',
        ],
        [
          'Only after defining a separate primary index for each key.',
          'KV keys do not depend on SQL++ primary indexes.',
        ],
      ],
    ],
    'The same key can identify different documents in different collections. Within one collection, another insert using the same key conflicts with the existing document.',
    [`${server}/learn/data/scopes-and-collections.html`],
  ),
  question(
    29,
    'python-sdk',
    ['transcoders', 'binary'],
    'An SDK client must store a PNG as its original bytes, marked as binary, without JSON or Base64 conversion. What should the developer use on the write?',
    [
      ['C'],
      [
        [
          'The default JSON transcoder with bytes converted to a list of integers.',
          'A JSON array does not retain the requested binary document representation.',
        ],
        [
          'RawJSONTranscoder with the PNG bytes.',
          'That transcoder marks the payload as JSON, but a PNG is not JSON.',
        ],
        [
          'RawBinaryTranscoder with the PNG bytes.',
          'It passes through bytes and flags the stored value as binary.',
        ],
        [
          'RawStringTranscoder after decoding the PNG as UTF-8.',
          'Arbitrary image bytes are not guaranteed to be valid text.',
        ],
      ],
    ],
    'Choose a transcoder that matches the representation, not just the Python input type. Raw binary and pre-encoded JSON bytes require different flags.',
    [`${sdk}/howtos/transcoders-nonjson.html`],
  ),
  question(
    30,
    'python-sdk',
    ['remove', 'exceptions'],
    'A cleanup job calls `collection.remove(key)`. An already absent key counts as success, but connection and permission failures must be reported. Which exception should the job handle as “already gone”?',
    [
      ['D'],
      [
        [
          'DocumentExistsException',
          'This signals a create-only operation encountering an existing document.',
        ],
        [
          'CasMismatchException',
          'A stale version token is not evidence that the document is absent.',
        ],
        [
          'Every CouchbaseException',
          'This would also hide operational failures that the job must report.',
        ],
        [
          'DocumentNotFoundException',
          'A remove for an absent document raises this specific exception.',
        ],
      ],
    ],
    'Handle the expected absence explicitly. A timeout or authorization failure does not establish that the target document was removed.',
    [`${sdk}/howtos/error-handling.html`, `${sdk}/howtos/kv-operations.html`],
  ),
  question(
    31,
    'python-sdk',
    ['upsert', 'replace'],
    'A cache refresh has computed the complete new document body. It should store that body whether the key already exists or not, in one ordinary KV call. Which method fits?',
    [
      ['B'],
      [
        ['insert', 'Insert fails if a document with that key already exists.'],
        ['upsert', 'Upsert creates a missing document or overwrites the existing body.'],
        ['replace', 'Replace fails when the key is absent.'],
        ['lookup_in', 'Lookup reads selected paths and does not store a new body.'],
      ],
    ],
    'Upsert is appropriate because the new body is complete and no existence condition is needed. It is not a field-by-field merge.',
    [`${sdk}/howtos/kv-operations.html`],
  ),
  question(
    32,
    'python-sdk',
    ['collection-handle', 'expiry'],
    'A developer must store a temporary quote under a known key in the `quotes` collection of the `sales` scope. Which TWO steps select the intended collection and request a five-minute document lifetime? Choose TWO.',
    [
      ['A', 'E'],
      [
        [
          'Obtain coll with bucket.scope("sales").collection("quotes").',
          'An explicit scope and collection select the target namespace.',
        ],
        [
          'Use bucket.default_collection() and prefix the key with sales.quotes.',
          'A prefix changes the key, not the collection handle.',
        ],
        [
          'Use UpsertOptions(timeout=timedelta(minutes=5)) as the lifetime.',
          'A timeout limits how long the client waits for the operation.',
        ],
        [
          'Set an ordinary JSON property named ttl to 300 and omit expiry.',
          'An arbitrary body property is not Couchbase expiration metadata.',
        ],
        [
          'Call coll.upsert(key, body, UpsertOptions(expiry=timedelta(minutes=5))).',
          'Expiry sets the document lifetime on the mutation.',
        ],
      ],
    ],
    'Namespace selection, client timeout, and server-side expiry are separate settings. A document lifetime belongs in the mutation options.',
    [`${sdk}/howtos/kv-operations.html`],
  ),
  question(
    33,
    'sqlplusplus',
    ['join', 'document-id'],
    'Each loan document l contains memberKey, the document ID of its borrower in members. A member body has no id field. Which ANSI JOIN condition matches loans to their borrowers?',
    [
      ['A'],
      [
        [
          'JOIN members AS m ON l.memberKey = META(m).id',
          'META(m).id exposes the document key for the member.',
        ],
        [
          'JOIN members AS m ON l.memberKey = m.id',
          'm.id reads a body field that the scenario says is absent.',
        ],
        [
          'JOIN members AS m ON META(l).id = META(m).id',
          'A loan key need not equal its borrower’s key.',
        ],
        [
          'JOIN members AS m ON l.memberKey IS NOT MISSING',
          'That predicate does not relate the loan to any particular member.',
        ],
      ],
    ],
    'SQL++ distinguishes metadata from JSON body fields. When a reference stores a document key, compare it with META(alias).id or use an appropriate key-based join.',
    [`${server}/n1ql/n1ql-language-reference/join.html`],
  ),
  question(
    34,
    'sqlplusplus',
    ['missing', 'null'],
    'Some equipment documents omit retiredAt, and others contain `"retiredAt": null`. Which predicate selects only documents that omit the field?',
    [
      ['D'],
      [
        [
          'e.retiredAt IS NULL',
          'This checks for an explicit JSON null rather than an absent field.',
        ],
        ['e.retiredAt = ""', 'An empty string is a present value, not an absent field.'],
        ['e.retiredAt IS NOT VALUED', 'This also accepts explicit null, so it is too broad.'],
        ['e.retiredAt IS MISSING', 'MISSING denotes the absence of the requested property.'],
      ],
    ],
    'A flexible JSON schema allows both absent fields and explicit nulls. Use IS MISSING when that distinction is material.',
    [`${server}/n1ql/n1ql-language-reference/datatypes.html`],
  ),
  question(
    35,
    'sqlplusplus',
    ['consistency', 'indexes'],
    'A Python client inserts a document successfully, then issues an indexed SELECT that must reflect all mutations completed before the query started. Which query setting asks the service to wait for the indexes to catch up?',
    [
      ['B'],
      [
        [
          'QueryScanConsistency.NOT_BOUNDED',
          'This permits the query to use the current index state without waiting for recent mutations.',
        ],
        [
          'QueryScanConsistency.REQUEST_PLUS',
          'Request-level consistency waits for index updates through the start of the request.',
        ],
        [
          'readonly=True',
          'This restricts the query to read-only behavior, not an index freshness level.',
        ],
        ['adhoc=False', 'Plan reuse does not change the consistency of the index scan.'],
      ],
    ],
    'KV writes and secondary-index maintenance are separate. A stronger SQL++ scan consistency can trade latency for a fresher view.',
    [`${sdk}/howtos/n1ql-queries-with-sdk.html`],
  ),
  question(
    36,
    'sqlplusplus',
    ['arrays', 'any-satisfies'],
    'A recipe document stores tags as a JSON array of strings. Which SQL++ predicate matches a recipe when at least one array element equals "vegan"?',
    [
      ['C'],
      [
        ['r.tags = "vegan"', 'This compares the entire array to a scalar string.'],
        [
          'EVERY t IN r.tags SATISFIES t = "vegan" END',
          'This tests all elements, not the existence of one matching element.',
        ],
        [
          'ANY t IN r.tags SATISFIES t = "vegan" END',
          'ANY succeeds when at least one element satisfies the predicate.',
        ],
        ['ARRAY_LENGTH(r.tags) = 1', 'Array length says nothing about the values it contains.'],
      ],
    ],
    'SQL++ can test nested arrays directly. ANY is an existential test; a recipe with both vegan and quick tags should match.',
    [`${server}/n1ql/n1ql-language-reference/collectionops.html`],
  ),
  question(
    37,
    'advanced-access',
    ['mutate-in', 'atomicity'],
    'One mutate_in request updates status and inserts an audit flag in the same document. The insert spec fails because the flag already exists. What happens to the status update?',
    [
      ['D'],
      [
        [
          'It remains committed because its spec came first.',
          'Spec order does not allow partial commit of a failed mutate_in.',
        ],
        [
          'It is committed only on replicas.',
          'Replica placement does not split a single mutation into partial outcomes.',
        ],
        [
          'It is held pending until the client removes the flag.',
          'A path error fails the request; it does not queue a deferred update.',
        ],
        [
          'It is not applied; neither change from the request commits.',
          'The mutation specs on a single document succeed or fail together.',
        ],
      ],
    ],
    'Use multi-spec mutate_in for a group of atomic changes within one document. That guarantee does not extend to separate calls against different keys.',
    [`${sdk}/howtos/subdocument-operations.html`],
  ),
  question(
    38,
    'advanced-access',
    ['pessimistic-locking', 'get-and-lock'],
    'A worker used get_and_lock for a short exclusive edit. Which TWO actions can that worker use to release the lock before its timer expires? Choose TWO.',
    [
      ['B', 'D'],
      [
        ['Issue an ordinary get for the same key.', 'A read does not release the existing lock.'],
        [
          'Call unlock with the key and the CAS returned when the lock was acquired.',
          'The lock CAS lets the holder explicitly release without changing the document.',
        ],
        [
          'Close the Python cluster connection.',
          'Closing the client is not an explicit server-side unlock operation.',
        ],
        [
          'Successfully replace the document using the CAS returned by get_and_lock.',
          'A successful mutation with the correct lock CAS unlocks the document.',
        ],
        [
          'Pass any freshly generated integer to unlock.',
          'The server requires the matching CAS, not an arbitrary number.',
        ],
      ],
    ],
    'A time-limited lock can end through explicit unlock, a successful mutation using its CAS, or timeout. Other clients can still read the document while it is locked.',
    [`${sdk}/howtos/concurrent-document-mutations.html`],
  ),
  question(
    39,
    'advanced-access',
    ['cas-mismatch', 'retry'],
    'A worker reads quantity 10, calculates 9 for a sale, and attempts a CAS-protected replace. Another worker changes the record first, causing CasMismatchException. If the sale is still valid, how should the worker retry?',
    [
      ['A'],
      [
        [
          'Read the latest document, recheck the sale, recompute the decrement, and replace with the new CAS.',
          'The update must reflect the current state and protect the newly read version.',
        ],
        [
          'Read only a fresh CAS and reuse the body containing 9.',
          'Using the old calculation can erase the intervening change.',
        ],
        [
          'Upsert the old result without CAS.',
          'An unconditional overwrite defeats the concurrency check.',
        ],
        [
          'Retry the same body and stale CAS until the timeout is reached.',
          'Waiting does not make an obsolete version token current again.',
        ],
      ],
    ],
    'A CAS conflict is a signal to repeat the read-modify-write decision, not just resend the last request. Bound retries when there is continued contention.',
    [`${sdk}/howtos/concurrent-document-mutations.html`],
  ),
  question(
    40,
    'advanced-access',
    ['durability', 'persistence'],
    'A persistent bucket has one active copy and two configured replicas on separate nodes. A successful write must already be on disk on at least two of these three copies. Which durability level requests that guarantee?',
    [
      ['C'],
      [
        ['MAJORITY', 'This guarantees a memory majority, not persistence on two disks.'],
        [
          'MAJORITY_AND_PERSIST_TO_ACTIVE',
          'It requires persistence on the active copy but not disk persistence on a majority.',
        ],
        [
          'PERSIST_TO_MAJORITY',
          'A disk majority of three copies requires persistence on at least two.',
        ],
        [
          'NONE followed by an ordinary get',
          'Reading the active value does not verify that multiple copies are on disk.',
        ],
      ],
    ],
    'Select the durability level by the required acknowledgement condition. A majority of copies in memory is a different guarantee from a majority persisted to disk.',
    [`${server}/learn/data/durability.html`],
  ),
];
