import { question } from './cb130py-exam-3-question';

const server = 'https://docs.couchbase.com/server/7.6';
const sdk = 'https://docs.couchbase.com/python-sdk/4.3';
const cloud = 'https://docs.couchbase.com/cloud';
const model = `${server}/learn/data/document-data-model.html`;
const sql = `${server}/n1ql/n1ql-language-reference`;
const kv = `${sdk}/howtos/kv-operations.html`;
const txn = `${sdk}/howtos/distributed-acid-transactions-from-the-sdk.html`;

export const cb130pyExam3Part1 = [
  question(
    1,
    'couchbase-overview',
    ['document-model', 'contention'],
    'A telemetry collector stores every reading from one factory in one growing array under key factory::1. After adding Data nodes, that factory still has a hot key. Which redesign can distribute its writes while bounding individual record size?',
    [
      ['D'],
      [
        [
          'Add replicas of factory::1 and send ordinary writes to any replica.',
          'Normal KV writes target the active partition.',
        ],
        [
          'Create an array index over the readings.',
          'An index does not split a source document’s write traffic.',
        ],
        [
          'Use a longer key for the unchanged single document.',
          'One document still has one active owner at a time.',
        ],
        [
          'Write readings as separately keyed documents and index factory/time for retrieval.',
          'Distinct keys can map to different partitions and each reading stays bounded.',
        ],
      ],
    ],
    'Scaling a cluster can spread partitions but cannot turn one document into multiple independently writable keys.',
    [model, `${server}/learn/buckets-memory-and-storage/vbuckets.html`],
  ),
  question(
    2,
    'couchbase-overview',
    ['data-model', 'identity'],
    'Two feeds assign the same numeric customer IDs. An app must fetch by (feed, customer ID) in one known collection, without an index, and preserve both records. What key design meets all three conditions?',
    [
      ['B'],
      [
        [
          'Use only the numeric ID, with feed stored in the body.',
          'Two inserts collide before any body fields are considered.',
        ],
        [
          'Encode the pair unambiguously into the document key.',
          'The pair is unique and the caller can derive the key directly.',
        ],
        [
          'Use random UUIDs and a secondary index on feed and customer ID.',
          'This requires discovering the key through an index.',
        ],
        [
          'Use the numeric ID and choose a different secondary index for each feed.',
          'Indexes do not create independent key namespaces.',
        ],
      ],
    ],
    'Design a deterministic key around the known unique identity. Encode component boundaries so two different pairs cannot produce the same key.',
    [model, kv],
  ),
  question(
    3,
    'couchbase-overview',
    ['services', 'availability'],
    'All Query nodes are offline; Data nodes and their active partitions are healthy. A connected SDK has a current topology. Which two operations can still be served without the Query Service? Choose two.',
    [
      ['A', 'D'],
      [
        [
          'KV replace of an existing document by key.',
          'The Data Service serves the mutation directly.',
        ],
        [
          'A SQL++ SELECT with USE KEYS.',
          'Even a key-directed SQL++ plan needs Query to execute the statement.',
        ],
        ['EXPLAIN of a SELECT statement.', 'Query performs SQL++ planning.'],
        [
          'A lookup_in against known paths of a known document key.',
          'Subdocument lookups are KV requests.',
        ],
        [
          'A parameterized SELECT whose plan was prepared earlier.',
          'A prepared plan still requires a Query node to execute it.',
        ],
      ],
    ],
    'A statement may avoid index scans yet still need Query. Direct KV and subdocument operations use a different service path.',
    [
      `${server}/learn/services-and-indexes/services/services.html`,
      `${sdk}/howtos/subdocument-operations.html`,
    ],
  ),
  question(
    4,
    'couchbase-overview',
    ['replication', 'failover'],
    'A bucket has one replica on a different node. An active node fails, and failover promotes its replica for an affected partition. Before replacement replicas are built, which description is accurate?',
    [
      ['C'],
      [
        [
          'The promoted copy remains read-only until a backup completes.',
          'Promotion gives it the active role.',
        ],
        [
          'Failover doubles the number of copies for this partition.',
          'Promotion changes ownership; it does not create a new copy.',
        ],
        [
          'The promoted copy can accept writes, but redundancy for this partition is reduced.',
          'The former active is unavailable, leaving fewer live copies.',
        ],
        [
          'The partition must move to a Query node for writes.',
          'Only Data nodes host the partition.',
        ],
      ],
    ],
    'Restoring an active owner and restoring the desired number of replicas are distinct recovery steps.',
    [`${server}/learn/clusters-and-availability/failover.html`],
  ),
  question(
    5,
    'capella-setup',
    ['credentials', 'rotation'],
    'Workers authenticate to Capella with a shared credential that must be retired. They deploy gradually, and new connections must continue throughout rotation. What sequence avoids a window with no valid credential for old workers?',
    [
      ['A'],
      [
        [
          'Create a second least-privilege credential, roll workers to it, verify reconnects, then revoke the old one.',
          'Overlapping valid credentials allow a gradual cutover.',
        ],
        [
          'Revoke the old credential first, then begin deployment.',
          'Old workers cannot establish fresh connections during the rollout.',
        ],
        [
          'Replace the database password with a Capella UI session token.',
          'A UI token is not a database password.',
        ],
        [
          'Delete and recreate the bucket with the same name.',
          'Namespace recreation does not implement credential rotation.',
        ],
      ],
    ],
    'Treat network reachability and database identity separately. Verify clients can authenticate with the replacement before retiring the old identity.',
    [`${cloud}/clusters/manage-database-users.html`],
  ),
  question(
    6,
    'capella-setup',
    ['import', 'key-collisions'],
    'A load into an empty collection contains 10,000 rows but only 9,500 distinct nonempty sku values. Every row imports successfully with cbimport json using %sku% as the key. How many live documents should be expected immediately after import, absent other writers or TTL?',
    [
      ['C'],
      [
        [
          '10,000, because each successful input line creates a new key.',
          'Several lines resolve to an already used key.',
        ],
        ['500, because only repeated keys survive.', 'Unique keys survive too.'],
        [
          '9,500, because rows sharing a generated key address the same document.',
          'The final collection can contain one document per distinct generated key.',
        ],
        [
          'The import must fail on the first repeated sku.',
          'cbimport can overwrite a document with the same key.',
        ],
      ],
    ],
    'Successful row processing is not a distinct-document count. Verify key uniqueness when designing an import mapping.',
    [`${server}/tools/cbimport-json.html`],
  ),
  question(
    7,
    'capella-setup',
    ['rbac', 'query-privileges'],
    'A credential can issue KV gets on a collection. A fully qualified SELECT on the same collection reaches Query but returns an explicit authorization error. An administrator confirms the needed index is online. What is the narrowest relevant change?',
    [
      ['D'],
      [
        [
          'Rebuild the online index using a different name.',
          'That does not change statement authorization.',
        ],
        [
          'Extend the public IP rule.',
          'The request already reached the service and received an authorization response.',
        ],
        [
          'Grant cluster administration.',
          'Administrative access is broader than a read query needs.',
        ],
        [
          'Grant the credential the required Query Select privilege on the target collection.',
          'KV read and SQL++ select privileges are distinct.',
        ],
      ],
    ],
    'Use the failure stage to distinguish network, authentication, statement privileges, and indexing.',
    [`${server}/learn/security/roles.html`, `${cloud}/clusters/manage-database-users.html`],
  ),
  question(
    8,
    'capella-setup',
    ['namespace', 'import-validation'],
    'An import to shop.stage.products reports success. A UI check sees the SKU there. Python reads the same SKU from shop.live.products and receives DocumentNotFoundException. No replication or copy between scopes is configured. Which fix addresses the evidence?',
    [
      ['B'],
      [
        [
          'Enable request_plus for the ordinary collection.get.',
          'KV gets do not consult a SQL++ index.',
        ],
        [
          'Use the stage collection handle or load the intended data into live.',
          'The successful import and failing get address different namespaces.',
        ],
        [
          'Increase the number of Data replicas.',
          'Replicas preserve namespace identity; they do not copy between scopes.',
        ],
        [
          'Select an index on the sku body field for the get.',
          'Direct KV gets cannot be redirected by a secondary index.',
        ],
      ],
    ],
    'A document key is scoped to its collection. Identical collection names under different scopes are not aliases.',
    [`${server}/learn/data/scopes-and-collections.html`],
  ),
  question(
    9,
    'python-sdk',
    ['timeouts', 'idempotency'],
    'A counter increment times out ambiguously after dispatch. The caller must not double-count the event, and other workers increment the same counter. What can safely be concluded before any reconciliation?',
    [
      ['C'],
      [
        [
          'The server rolled back the increment.',
          'Ambiguity means the client does not know the outcome.',
        ],
        [
          'Repeating the increment is safe because the same delta is supplied.',
          'Applying the same delta twice changes the value twice.',
        ],
        [
          'The increment may have applied; a blind replay cannot ensure exactly-once counting.',
          'A lost response is compatible with a committed increment.',
        ],
        [
          'Reading the counter once proves whether this specific increment applied.',
          'Other writers can produce the same observed value.',
        ],
      ],
    ],
    'Use operation identity or another reconciliation mechanism when retrying non-idempotent work after an unknown outcome.',
    [`${sdk}/howtos/error-handling.html`],
  ),
  question(
    10,
    'python-sdk',
    ['expiry', 'preserve-expiry'],
    'A session already expires at noon. At 11:55 the app must replace its body but keep that exact deadline without first reading its TTL. The bucket has no enforced maxTTL. Which replacement option expresses the requirement?',
    [
      ['A'],
      [
        [
          'ReplaceOptions(preserve_expiry=True)',
          'This carries the existing expiry through the mutation.',
        ],
        [
          'ReplaceOptions(expiry=timedelta(hours=1))',
          'This sets a new relative lifetime instead of preserving noon.',
        ],
        [
          'Replace the document with no expiry option and assume ordinary replacement preserves TTL.',
          'Without preservation, a normal full replacement can clear the existing expiry.',
        ],
        ['Touch for one hour after replacement.', 'That creates a different deadline.'],
      ],
    ],
    'TTL belongs to document metadata. Preserving it differs from computing a new relative TTL or omitting the option.',
    [kv],
  ),
  question(
    11,
    'python-sdk',
    ['query', 'result-iteration'],
    'A synchronous Python worker wraps only `result = cluster.query(stmt)` in try/except and iterates `result.rows()` outside it. A bad statement escapes the handler during iteration. Which change correctly covers execution errors?',
    [
      ['B'],
      [
        [
          'Call rows() twice and handle errors only on the second pass.',
          'A result stream is not a replayable execution.',
        ],
        [
          'Keep both query creation and row consumption inside the exception boundary.',
          'Lazy execution or streaming may surface failures while consuming results.',
        ],
        [
          'Set readonly=True to force eager evaluation.',
          'Read-only mode does not turn a stream into an eager list.',
        ],
        [
          'Catch DocumentNotFoundException around collection.get instead.',
          'That is a different API and operation.',
        ],
      ],
    ],
    'Protect the work that consumes the stream, not just the call that constructs the query result.',
    [`${sdk}/howtos/n1ql-queries-with-sdk.html`],
  ),
  question(
    12,
    'python-sdk',
    ['replica-reads', 'consistency'],
    'The application accepts stale data for a catalog preview but requires the latest acknowledged change for checkout. Both use a known key and the active node is healthy. Which design matches these different guarantees?',
    [
      ['D'],
      [
        [
          'Use get_any_replica for both because it always returns the latest CAS.',
          'A replica response need not reflect the latest active mutation.',
        ],
        [
          'Use query scan consistency on the replica get.',
          'SQL++ scan consistency does not configure KV replica reads.',
        ],
        [
          'Use get_all_replicas and take the first result for checkout.',
          'The first reply need not come from the active copy.',
        ],
        [
          'Permit replica reads for preview and use a normal active KV get for checkout.',
          'This reserves potentially stale reads for the tolerant path.',
        ],
      ],
    ],
    'Replica availability is useful, but a response from a replica does not by itself prove it has caught up.',
    [kv],
  ),
  question(
    13,
    'sqlplusplus',
    ['outer-join', 'where'],
    'A report must list every customer, paired only with their paid orders if any. A LEFT JOIN on customer ID followed by WHERE o.status = "paid" drops customers with no paid order. What change preserves them?',
    [
      ['B'],
      [
        ['Change LEFT JOIN to INNER JOIN.', 'An inner join discards unmatched customers.'],
        [
          'Move the paid-status predicate into the LEFT JOIN ON condition.',
          'It restricts matching right rows while retaining left rows with no match.',
        ],
        ['Keep WHERE and add ORDER BY customer ID.', 'Sorting cannot restore filtered rows.'],
        ['Keep WHERE and add DISTINCT.', 'Deduplication does not reverse filtering.'],
      ],
    ],
    'A condition on the optional side applied after a left join can reject precisely the unmatched rows the report needs.',
    [`${sql}/join.html`],
  ),
  question(
    14,
    'sqlplusplus',
    ['array-quantifiers', 'empty-array'],
    'For a document with tags = [], evaluate `EVERY t IN tags SATISFIES t = "ok" END` and `ANY AND EVERY t IN tags SATISFIES t = "ok" END`, in that order.',
    [
      ['C'],
      [
        ['False, false', 'EVERY is true when no element violates the condition.'],
        ['True, true', 'ANY AND EVERY also requires at least one element.'],
        [
          'True, false',
          'Universal satisfaction is vacuous for an empty array, but nonempty universal satisfaction is not.',
        ],
        ['Missing, null', 'The input is a present array, not MISSING or NULL.'],
      ],
    ],
    'Use ANY AND EVERY when an empty array must not pass a requirement that all its elements satisfy a predicate.',
    [`${sql}/collectionops.html`],
  ),
  question(
    15,
    'sqlplusplus',
    ['aggregates', 'unnest'],
    'A single order has two qualifying lines. After UNNEST, a group contains both rows from that order. Which aggregate counts contributing orders once per distinct document, irrespective of how many lines qualified?',
    [
      ['A'],
      [
        ['COUNT(DISTINCT META(o).id)', 'Rows from the same source document have the same key.'],
        ['COUNT(*)', 'This counts the expanded line rows.'],
        ['COUNT(line.qty)', 'This counts non-null quantities, not distinct orders.'],
        ['SUM(DISTINCT line.qty)', 'Distinct quantities are neither order identities nor a count.'],
      ],
    ],
    'Choose the identity of the entity being counted. UNNEST changes row granularity from order to order-line.',
    [`${sql}/unnest.html`, `${sql}/aggregatefun.html`],
  ),
  question(
    16,
    'sqlplusplus',
    ['covering-index', 'explain'],
    'A query filters on region and projects email. Index ix(region,email) is selected and EXPLAIN shows covers for both fields with no Fetch operator. What can be inferred about this plan?',
    [
      ['D'],
      [
        [
          'All possible queries on the collection will avoid Fetch.',
          'Coverage depends on the expressions a particular query needs.',
        ],
        [
          'The index is automatically unique on email.',
          'Covering a projection implies no uniqueness constraint.',
        ],
        ['No index scan occurs.', 'The plan reads the index to obtain its covered values.'],
        [
          'The index provides the values required without fetching document bodies.',
          'The covered plan can evaluate and project using index entries.',
        ],
      ],
    ],
    'A covering index is relative to the query: adding an unindexed projected field can introduce a document fetch.',
    [`${server}/indexes/covering-indexes.html`],
  ),
  question(
    17,
    'advanced-access',
    ['transactions', 'retries'],
    'A Python transaction callback updates an invoice and sends a payment notification to an external API. A transient conflict makes the SDK retry the callback before it finally commits. Why can two notifications be sent?',
    [
      ['C'],
      [
        [
          'Durability replicas independently invoke the callback.',
          'Replica acknowledgment does not invoke application code.',
        ],
        [
          'SQL++ emits one notification per index entry.',
          'The external call originates in Python, not in an index scan.',
        ],
        [
          'The callback can execute more than once, and its external call is outside database rollback.',
          'Retrying an attempt can repeat nontransactional side effects.',
        ],
        [
          'A successful transaction commits all previous failed attempts.',
          'Only a successful attempt commits its transactional changes.',
        ],
      ],
    ],
    'Record intent transactionally, then dispatch idempotently; do not assume arbitrary external effects participate in the Couchbase transaction.',
    [txn],
  ),
  question(
    18,
    'advanced-access',
    ['subdocument', 'path-mismatch'],
    'A document contains {"prefs":"legacy"}. A migration calls a subdocument upsert on prefs.theme with create_parents=True. Why is failing with a path mismatch reasonable?',
    [
      ['A'],
      [
        [
          'prefs already exists as a scalar; creating missing parents does not convert it to an object.',
          'The operation cannot traverse the string as an object.',
        ],
        [
          'create_parents forces the root to be an array.',
          'Parent creation follows the requested path structure.',
        ],
        ['Every nested update requires a SQL++ index.', 'Subdocument mutations are KV operations.'],
        [
          'An upsert can never create a missing terminal field.',
          'It can create the field when the path is traversable.',
        ],
      ],
    ],
    'Missing parents and incompatible existing parents are different cases. Migrate the incompatible value deliberately.',
    [`${sdk}/howtos/subdocument-operations.html`],
  ),
  question(
    19,
    'advanced-access',
    ['durability', 'quorum'],
    'A bucket configures two replicas per active partition. For one partition, both replicas are unavailable but the active is online. No topology change occurs. Can a new write receive a successful Majority durability acknowledgment in this state?',
    [
      ['D'],
      [
        [
          'Yes, because the active is a majority of currently reachable copies.',
          'The required quorum is not recalculated as one solely because replicas cannot respond.',
        ],
        [
          'Yes, if the active persists the mutation twice.',
          'Two local persistence events are not two distinct copies.',
        ],
        ['Yes, if the caller uses CAS.', 'CAS protects version matching, not replication.'],
        [
          'No; an active alone cannot form the required two-of-three majority.',
          'At least one replica must also participate for this configuration.',
        ],
      ],
    ],
    'Quorum is a count of configured copies, not repeated acknowledgments from the only reachable node.',
    [`${server}/learn/data/durability.html`],
  ),
  question(
    20,
    'advanced-access',
    ['transactions', 'isolation'],
    'Inside a Python transaction callback, a developer needs to reread a document the attempt just replaced before commit. Which API should the callback use to see its own staged mutation?',
    [
      ['B'],
      [
        [
          'An independent collection.get on another Cluster object.',
          'An external reader is not part of this transaction attempt.',
        ],
        [
          'The attempt context’s get on the same collection and key.',
          'The transactional read participates in the attempt and sees its staged changes.',
        ],
        [
          'An ordinary replica get.',
          'Replica reads are not a transactional read-your-own-write mechanism.',
        ],
        [
          'A standalone query with a larger client timeout.',
          'Timeout does not join that query to the attempt.',
        ],
      ],
    ],
    'Use the transaction context for operations that must participate in one attempt; ordinary calls do not inherit it.',
    [txn],
  ),
];
