import { question } from './cb130py-predicted-exam-1-question';

export const cb130pyPredictedExam1Part2 = [
  question(
    21,
    'couchbase-overview',
    ['partitioning', 'hot-keys'],
    'A single scoreboard document receives nearly all writes. Adding Data nodes improves other keys but barely helps this one. Why?',
    [
      ['C'],
      [
        [
          'Every node independently accepts active writes for the same key.',
          'There is an active owner per partition.',
        ],
        [
          'The JSON field count fixes the maximum number of Data nodes.',
          'Field count does not govern partition ownership.',
        ],
        [
          'The key still maps to one active partition owner at a time.',
          'More nodes distribute different partitions, not individual mutations to the same active key.',
        ],
        [
          'A primary index serializes all direct KV writes.',
          'KV writes do not pass through a primary index.',
        ],
      ],
    ],
    'Scale-out helps distributed workloads. A single shared write hotspot may need a different data model.',
    ['https://docs.couchbase.com/server/7.6/learn/buckets-memory-and-storage/vbuckets.html'],
  ),
  question(
    22,
    'couchbase-overview',
    ['availability', 'failover'],
    'A Data node becomes unavailable. A healthy replica of one affected vBucket exists. What lets ordinary SDK writes for that partition resume after failover?',
    [
      ['A'],
      [
        [
          'A surviving replica becomes active and the topology map identifies its owner.',
          'Writes can be routed to the new active partition.',
        ],
        [
          'Each client changes the keys of affected documents.',
          'The keys need not change on promotion.',
        ],
        [
          'The SDK permanently writes to every surviving node.',
          'Writes target the active partition owner.',
        ],
        [
          'A secondary index becomes a writable copy of the vBucket.',
          'Indexes are not replacement Data Service partitions.',
        ],
      ],
    ],
    'Failover can change which node owns a partition without changing how applications identify documents.',
    ['https://docs.couchbase.com/server/7.6/learn/buckets-memory-and-storage/vbuckets.html'],
  ),
  question(
    23,
    'couchbase-overview',
    ['cross-cluster', 'replication'],
    'A shop has two operational clusters in different regions. It wants document changes from the primary region copied continuously to the second cluster. Which facility matches the boundary?',
    [
      ['A'],
      [
        ['Cross Data Center Replication (XDCR).', 'It streams changes between clusters.'],
        ['A local covering index.', 'It is an access path, not a remote dataset.'],
        ['A second scope in the primary bucket.', 'A namespace is not a replication link.'],
        [
          'A second vBucket replica inside the primary cluster.',
          'Intra-cluster replicas do not target another cluster.',
        ],
      ],
    ],
    'Cluster replicas support local availability; XDCR connects separate clusters.',
    ['https://docs.couchbase.com/server/7.6/learn/clusters-and-availability/xdcr-overview.html'],
  ),
  question(
    24,
    'couchbase-overview',
    ['namespace', 'modeling'],
    'A team replaces a single collection containing type-prefixed keys with separate orders and returns collections. Which statements describe the new design? Choose TWO.',
    [
      ['A', 'C'],
      [
        [
          'An index defined on orders does not automatically index returns.',
          'Indexes target specified keyspaces.',
        ],
        [
          'Every key must lose its existing prefix.',
          'A prefix is an application convention and can remain.',
        ],
        [
          'The same literal key may now address different documents depending on the collection.',
          'Document identity includes its collection.',
        ],
        [
          'References between the collections are automatically enforced.',
          'Collections do not add foreign-key enforcement.',
        ],
        [
          'Moving the documents creates a separate Data node for returns.',
          'Namespace separation does not allocate hardware.',
        ],
      ],
    ],
    'Collections change addressing and management boundaries. Neither resource placement nor referential integrity follows automatically.',
    ['https://docs.couchbase.com/server/7.6/learn/data/scopes-and-collections.html'],
  ),
  question(
    25,
    'capella-setup',
    ['cluster-endpoint', 'environment'],
    'Staging and production have identical bucket and collection names in separate Capella clusters. A developer sees valid but unexpected production documents during a staging test. Which connection setting should be checked first?',
    [
      ['C'],
      [
        [
          'The number of fields in the staging JSON bodies.',
          'Body shape does not choose a cluster.',
        ],
        ['Whether the query uses SELECT RAW.', 'Projection does not redirect connections.'],
        [
          'The cluster hostname in the staging SDK connection string.',
          'The same namespace path resolves within the selected cluster.',
        ],
        [
          'Whether IDs contain an environment prefix.',
          'Prefixes do not choose a cluster endpoint.',
        ],
      ],
    ],
    'Verify both levels of targeting: which cluster was bootstrapped and which namespace was selected inside it.',
    ['https://docs.couchbase.com/cloud/get-started/connect.html'],
  ),
  question(
    26,
    'capella-setup',
    ['scope-lifecycle', 'collection-deletion'],
    'A disposable Capella scope contains test_orders and test_customers. Before dropping that scope, what should its owner account for?',
    [
      ['A'],
      [
        [
          'Collections and data within the scope are removed with it.',
          'Deleting the parent scope removes the contained collections.',
        ],
        [
          'The whole cluster is deleted.',
          'The operation is limited to the scope and its contents.',
        ],
        [
          'Only the scope name is hidden from the console.',
          'Dropping a scope is a database operation, not a UI preference.',
        ],
        [
          'Both collections are moved to the default scope.',
          'They are not reparented automatically.',
        ],
      ],
    ],
    'Treat a scope deletion as destructive for every collection it contains, even if the intention was to retire just one collection.',
    ['https://docs.couchbase.com/server/7.6/learn/data/scopes-and-collections.html'],
  ),
  question(
    27,
    'capella-setup',
    ['credentials', 'authorization'],
    'A service using Capella database credentials successfully reads a document but receives an authorization error on a replace of the same key. Which setup issue best explains this?',
    [
      ['D'],
      [
        [
          'The cluster hostname is a console login URL.',
          'A successful direct read is inconsistent with that diagnosis.',
        ],
        [
          'The egress IP cannot reach Capella at all.',
          'The successful read demonstrates reachability.',
        ],
        ['There is no primary index on the collection.', 'KV replace does not require one.'],
        [
          'The credential grants reads but not mutations on the target.',
          'Authentication and read authorization do not imply write authorization.',
        ],
      ],
    ],
    'Inspect effective privileges for the exact operation and resource before altering network or index settings.',
    ['https://docs.couchbase.com/cloud/clusters/manage-database-users.html'],
  ),
  question(
    28,
    'capella-setup',
    ['backup', 'logical-deletion'],
    'An approved cleanup accidentally deletes live documents from a Capella bucket and the deletion reaches all replicas. Which pre-existing resource can help recover the earlier values?',
    [
      ['D'],
      [
        ['The CAS tokens from the cleanup log alone.', 'Tokens do not contain previous bodies.'],
        [
          'The current cluster map.',
          'It identifies partition owners, not historical document versions.',
        ],
        [
          'A freshly promoted replica that already received the deletes.',
          'Promotion does not undo replicated deletions.',
        ],
        [
          'A retained backup from before the cleanup.',
          'It preserves an earlier dataset independently of current replicas.',
        ],
      ],
    ],
    'Replication makes changes available elsewhere; recovery from a logical mistake requires retained historical data.',
    [
      'https://docs.couchbase.com/cloud/clusters/data-service/manage-buckets.html',
      'https://docs.couchbase.com/cloud/clusters/backup-restore.html',
    ],
  ),
  question(
    29,
    'python-sdk',
    ['expiry', 'get-and-touch'],
    'A login handler must return a session body and renew its expiry in a single KV operation. The session must already exist. What should it call?',
    [
      ['B'],
      [
        ['get_and_lock with a session-length lock.', 'Lock time is not expiry.'],
        [
          'get_and_touch with the session key and lifetime.',
          'This retrieves the value and renews expiry together.',
        ],
        ['upsert with a new expiry and no body.', 'Upsert is not a read-and-renew operation.'],
        ['touch followed by get.', 'This uses two operations.'],
      ],
    ],
    'Use get_and_touch when both the current content and a refreshed expiry are outputs of the same logical access.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/kv-operations.html'],
  ),
  question(
    30,
    'python-sdk',
    ['query-rows', 'iteration'],
    'A Python query returns many rows and the consumer can process one at a time. Which choices avoid unnecessarily materializing the whole result in a Python list? Choose TWO.',
    [
      ['A', 'C'],
      [
        [
          'Iterate over result.rows() and process each row as it arrives.',
          'Iteration allows incremental row processing.',
        ],
        ['Append every row to a list for later iteration.', 'The list retains the entire result.'],
        [
          'Consume the row iterator once, accumulating only the needed summary.',
          'A running summary need not retain the full result.',
        ],
        [
          'Call list(result.rows()) before processing the first row.',
          'This constructs a list containing all rows.',
        ],
        [
          'Call collection.get for the SQL++ statement text.',
          'A statement is not a document key for the query results.',
        ],
      ],
    ],
    'The SDK can stream query rows. Application code determines whether the process retains them all.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/n1ql-queries-with-sdk.html'],
  ),
  question(
    31,
    'python-sdk',
    ['raw-json', 'serialization'],
    'An upstream component supplies valid UTF-8 bytes containing a complete JSON object. The writer must avoid re-encoding it but retain JSON semantics for SQL++. Which transcoder fits?',
    [
      ['D'],
      [
        ['RawBinaryTranscoder.', 'That flags the value as binary rather than JSON.'],
        [
          'Default JSON encoding after converting the bytes to a Python repr string.',
          'This stores a string representation rather than the original JSON object.',
        ],
        ['RawStringTranscoder.', 'A text flag does not describe a structured JSON document.'],
        ['RawJSONTranscoder.', 'It accepts pre-encoded JSON and marks it as JSON.'],
      ],
    ],
    'Encoding work and document flags are separate decisions. Already serialized JSON still needs the JSON flag.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/transcoders-nonjson.html'],
  ),
  question(
    32,
    'python-sdk',
    ['bootstrap', 'readiness'],
    'A worker wants a bounded startup check that its Python Cluster is ready before accepting jobs. Which SDK method is intended for this check?',
    [
      ['A'],
      [
        [
          'cluster.wait_until_ready with a timeout.',
          'It waits for SDK readiness up to a supplied deadline.',
        ],
        [
          'Set the document expiry to the startup deadline.',
          'Expiry is unrelated to bootstrap readiness.',
        ],
        [
          'collection.exists on a randomly chosen key and require True.',
          'A healthy cluster may legitimately lack that key.',
        ],
        [
          'cluster.close followed by a fixed delay.',
          'Closing releases resources instead of testing readiness.',
        ],
      ],
    ],
    'An explicit readiness check avoids treating the presence of application data as proof of connection health.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/managing-connections.html'],
  ),
  question(
    33,
    'sqlplusplus',
    ['unnest', 'array-cardinality'],
    'One shipment document has items ["pen","tape","clip"]. What does FROM shipments AS s UNNEST s.items AS i produce for this shipment before filtering?',
    [
      ['C'],
      [
        ['Six rows, one per ordered pair of different items.', 'Only one array is expanded once.'],
        ['Three new stored shipment documents.', 'A SELECT does not mutate the collection.'],
        [
          'Three rows, each pairing the shipment with one item.',
          'UNNEST expands an array into element bindings.',
        ],
        [
          'One row with i bound to the entire array.',
          'That describes projecting the array, not unnesting it.',
        ],
      ],
    ],
    'UNNEST changes the row stream available to subsequent filters, grouping, and projection.',
    ['https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/unnest.html'],
  ),
  question(
    34,
    'sqlplusplus',
    ['partial-index', 'predicate'],
    'A partial index on tickets(priority) has WHERE state = "open". Which query predicate makes the index\'s restriction compatible with finding all qualifying tickets?',
    [
      ['D'],
      [
        ['priority = "high" alone', 'Closed tickets can also qualify but are not indexed.'],
        ['state != "open" AND priority = "high"', 'These rows are outside the index.'],
        ['state = "closed" OR priority = "high"', 'This can include rows omitted by the index.'],
        [
          'state = "open" AND priority = "high"',
          'Every qualifying row satisfies the partial predicate.',
        ],
      ],
    ],
    "A partial index is usable as a complete candidate source only when the query's predicates establish its inclusion condition.",
    ['https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/createindex.html'],
  ),
  question(
    35,
    'sqlplusplus',
    ['raw-projection', 'result-shape'],
    'A Python endpoint expects a sequence of scalar email strings, not objects with an email property. Assuming email exists on every match, which projection returns this shape?',
    [
      ['D'],
      [
        ['SELECT u.* FROM users AS u', 'This returns object fields rather than one scalar value.'],
        [
          'SELECT u.email AS email FROM users AS u',
          'This produces an object with an email property per row.',
        ],
        [
          'SELECT [u.email] AS emails FROM users AS u',
          'This wraps the email in an array property.',
        ],
        ['SELECT RAW u.email FROM users AS u', 'RAW returns the value of the expression directly.'],
      ],
    ],
    'Projection controls the JSON shape of each returned row, independently of how the matching documents are found.',
    ['https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/selectclause.html'],
  ),
  question(
    36,
    'sqlplusplus',
    ['index-build', 'deferred'],
    'Two secondary indexes were created WITH {"defer_build":true}. A rollout wants to build them together after bulk loading. Which actions are appropriate? Choose TWO.',
    [
      ['A', 'E'],
      [
        [
          'Issue BUILD INDEX naming both deferred indexes on their collection.',
          'Deferred definitions need a build request.',
        ],
        [
          'Rotate cluster credentials to trigger the initial scans.',
          'Credential changes are unrelated to build scheduling.',
        ],
        [
          'Create the same named indexes a second time without defer_build.',
          'Recreating existing definitions is not the normal build operation.',
        ],
        [
          'Use a durable KV get to put both indexes online.',
          'KV operations do not start a deferred index build.',
        ],
        [
          'Check that the indexes reach online state before relying on them.',
          'Definition existence does not imply a usable index.',
        ],
      ],
    ],
    'Deferring creation separates defining an index from populating it; rollout readiness requires the populated online state.',
    [
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/build-index.html',
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/createindex.html',
    ],
  ),
  question(
    37,
    'advanced-access',
    ['ambiguity', 'idempotency'],
    'An increment of a reservation counter times out ambiguously. A retry sends the identical increment and succeeds. What risk remains?',
    [
      ['C'],
      [
        [
          'The counter can never change after a timeout.',
          'A timeout does not rule out application on the server.',
        ],
        [
          'The SDK always deduplicates increments with equal arguments.',
          'Identical arguments do not identify a unique business operation.',
        ],
        ['The counter may have advanced twice.', 'Replaying a delta is not idempotent.'],
        [
          'A successful retry proves the first call did not execute.',
          'The retry can succeed after a successful first increment.',
        ],
      ],
    ],
    'For once-only business effects, use a durable operation identity and a conditional or transactional design, not an unconditional replay of a delta.',
    [
      'https://docs.couchbase.com/python-sdk/4.3/howtos/error-handling.html',
      'https://docs.couchbase.com/python-sdk/4.3/howtos/subdocument-operations.html',
    ],
  ),
  question(
    38,
    'advanced-access',
    ['transactions', 'side-effects'],
    'A checkout transaction callback emails a receipt. A write conflict causes the SDK to rerun the callback and the transaction eventually commits. Why might the buyer receive two emails?',
    [
      ['A'],
      [
        [
          'The database attempt can be retried, but the mail service is outside the transaction.',
          'Sending mail has an external effect on each invocation.',
        ],
        [
          'Durability replicates email messages to subscribers.',
          'Database durability replicates database data.',
        ],
        [
          'A transaction callback can never be invoked more than once.',
          'The SDK may rerun it on a retryable conflict.',
        ],
        [
          'The database commits the order twice on every conflict.',
          'A retried attempt is not a second committed transaction by definition.',
        ],
      ],
    ],
    'Keep non-idempotent external effects out of retryable callbacks. A transactional outbox can record the intent for later deduplicated delivery.',
    [
      'https://docs.couchbase.com/python-sdk/4.3/howtos/distributed-acid-transactions-from-the-sdk.html',
    ],
  ),
  question(
    39,
    'advanced-access',
    ['subdocument', 'create-parents'],
    'A profile document exists but does not yet have a prefs object. A writer needs to set prefs.theme with one subdocument upsert. Which option addresses the missing parent?',
    [
      ['B'],
      [
        ['Use a longer KV timeout only.', 'Waiting longer does not change path semantics.'],
        [
          'Set create_parents=True on the path mutation spec.',
          'This allows missing intermediate containers to be created.',
        ],
        [
          'Supply the profile key as the CAS.',
          'A key is not a version token and cannot create ancestors.',
        ],
        [
          'Set a higher durability level.',
          'Acknowledgement strength cannot create a missing path.',
        ],
      ],
    ],
    'Document existence and intermediate path existence have different preconditions. Request parent creation when adding a nested path to an existing document.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/subdocument-operations.html'],
  ),
  question(
    40,
    'advanced-access',
    ['cas', 'opaque-token'],
    'An audit script subtracts the old CAS from the new CAS and labels the difference "number of edits". What should be changed?',
    [
      ['A'],
      [
        [
          'Treat CAS as opaque and maintain an explicit edit count if required.',
          'CAS supports version comparison, not calculating edit counts.',
        ],
        [
          'Divide the difference by the replica count.',
          'Replication does not define CAS arithmetic.',
        ],
        ['Decode the last byte as the author ID.', 'CAS does not expose an author field.'],
        ['Use the smaller CAS as a document key.', 'CAS is distinct from document identity.'],
      ],
    ],
    'Use CAS for equality-based concurrency checks. Track business history or revision numbers as application data.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/concurrent-document-mutations.html'],
  ),
];
