import { question } from './cb130py-predicted-exam-3-question';

export const cb130pyPredictedExam3Part1 = [
  question(
    1,
    'couchbase-overview',
    ['document-boundaries', 'invariants'],
    'A seat map currently stores one document per seat. Booking a pair must reserve both seats or neither. Which redesign can enforce the invariant using one CAS-guarded KV replace and no multi-document transaction?',
    [
      ['B'],
      [
        [
          'Read both CAS tokens and send two consecutive conditional replaces.',
          'The first can succeed and the second fail.',
        ],
        [
          "Store the pair's authoritative seat states together in a bounded document.",
          'One conditional mutation can test the version and replace both states.',
        ],
        [
          'Keep the seats separate but give their keys the same prefix.',
          'Key affinity does not combine atomic boundaries.',
        ],
        [
          'Store each seat in a separate collection using the same key.',
          'These remain distinct documents.',
        ],
      ],
    ],
    'Ordinary KV atomicity follows document identity, not naming conventions or proximity in a client program.',
    [
      'https://docs.couchbase.com/server/7.6/learn/data/document-data-model.html',
      'https://docs.couchbase.com/python-sdk/4.3/howtos/distributed-acid-transactions-from-the-sdk.html',
    ],
  ),
  question(
    2,
    'couchbase-overview',
    ['partitioning', 'key-distribution'],
    'A team proposes scanning keys with prefix tenant17:: on just one Data node because all tenant keys begin alike. Which assumption makes that optimization unsafe?',
    [
      ['B'],
      [
        [
          'Each collection has exactly one active vBucket.',
          "A collection's keys are not restricted to one partition.",
        ],
        [
          'The partition is determined from the document key, not by treating its prefix as a routing directive.',
          'Different full keys with the same prefix can map to different partitions.',
        ],
        [
          'All prefixed keys are stored only in replica partitions.',
          'A prefix does not choose active versus replica placement.',
        ],
        [
          'The Query Service assigns a Data node per tenant string.',
          'KV key placement is not controlled by query parsing.',
        ],
      ],
    ],
    'Use supported lookup or query mechanisms instead of inferring physical placement from human-readable key conventions.',
    ['https://docs.couchbase.com/server/7.6/learn/buckets-memory-and-storage/vbuckets.html'],
  ),
  question(
    3,
    'couchbase-overview',
    ['index-lag', 'data-path'],
    'A direct KV read shows a product as discontinued. An immediate unbounded secondary-index scan still lists it among active products. No other writers are present. Which architecture property explains this?',
    [
      ['D'],
      [
        [
          'An index scan always synchronizes all prior mutations first.',
          'Unbounded scans do not require such a wait.',
        ],
        [
          'A successful KV get permanently prevents further index updates.',
          'Reads do not freeze indexes.',
        ],
        [
          'The KV API writes to a different database when SQL++ is enabled.',
          'Both interfaces can access the same collection.',
        ],
        [
          'Secondary-index maintenance can lag behind the committed KV mutation.',
          'The scan can see an earlier index state.',
        ],
      ],
    ],
    'An index and its source documents have different update paths. Choose query consistency to match freshness needs.',
    [
      'https://docs.couchbase.com/server/7.6/learn/services-and-indexes/services/services.html',
      'https://docs.couchbase.com/python-sdk/4.3/howtos/n1ql-queries-with-sdk.html',
    ],
  ),
  question(
    4,
    'couchbase-overview',
    ['replication', 'capacity'],
    'A bucket has two configured replicas and all copies are placed. Ignoring compression, metadata, indexes, and overhead, how much aggregate document payload do 50 GB of active data and its replicas represent?',
    [
      ['A'],
      [
        ['About 150 GB.', 'There is one active copy plus two additional copies.'],
        ['About 50 GB.', 'That counts only the active copy.'],
        [
          'About 25 GB.',
          'Partitioning spreads data but does not reduce the logical payload per complete copy.',
        ],
        ['About 100 GB.', 'That accounts for just one additional complete copy.'],
      ],
    ],
    'Estimate replication payload across nodes using active plus replica copies; real capacity planning must add storage and service overheads.',
    ['https://docs.couchbase.com/server/7.6/learn/buckets-memory-and-storage/vbuckets.html'],
  ),
  question(
    5,
    'capella-setup',
    ['ttl', 'inheritance'],
    'A collection inherits a bucket maximum TTL of one day. The team inserts archival documents into it without setting an expiry and expects them to last indefinitely. Which configuration mismatch matters?',
    [
      ['D'],
      [
        [
          'The collection name must be archive to disable bucket defaults.',
          'Names do not override TTL settings.',
        ],
        [
          'Archival IDs containing dates are parsed as expiry timestamps.',
          'The ID format does not automatically set retention.',
        ],
        [
          'An SDK timeout shorter than a day removes archived documents.',
          'Timeout limits client waiting.',
        ],
        [
          'The inherited positive maximum TTL also supplies expiry for documents without an explicit lifetime.',
          'Omitting per-document expiry does not exempt archival records.',
        ],
      ],
    ],
    'Check the effective TTL policy of the target collection, including inherited defaults, before using it as permanent storage.',
    ['https://docs.couchbase.com/cloud/clusters/data-service/manage-buckets.html'],
  ),
  question(
    6,
    'capella-setup',
    ['dual-environment', 'least-privilege'],
    'Blue and green environments use separate Capella clusters. Blue credentials must not be required by green. Which checks distinguish a valid green rollout from accidentally reading blue? Choose TWO.',
    [
      ['A', 'D'],
      [
        [
          'Verify the deployed database secret grants the intended access on green.',
          'The credential and privileges must match the target deployment.',
        ],
        [
          "Reuse the console's organization-owner session to infer SDK identity.",
          'Console membership does not prove which credential the process uses.',
        ],
        [
          'Verify only that the connection string begins with couchbases://.',
          'TLS alone does not distinguish environments.',
        ],
        [
          'Verify the SDK endpoint belongs to the green cluster.',
          'Identical bucket names can exist on different clusters.',
        ],
        [
          'Verify only that the body has the expected schema.',
          'Both environments may use the same schema.',
        ],
      ],
    ],
    'Validate both the physical endpoint and the database identity; a successful read of familiar-looking data does not establish environment isolation.',
    [
      'https://docs.couchbase.com/cloud/clusters/manage-database-users.html',
      'https://docs.couchbase.com/cloud/get-started/connect.html',
    ],
  ),
  question(
    7,
    'capella-setup',
    ['credential-scope', 'collections'],
    'A service can read orders in the sales scope. After a migration it receives permission denied only for sales.refunds, which definitely exists. The team confirms the old credential was limited to the orders collection. What is the narrowest fix?',
    [
      ['D'],
      [
        [
          'Give all users read/write access to the entire cluster.',
          'That exceeds the resource and operation needed.',
        ],
        [
          'Rename refund document keys to begin with orders::.',
          'Key prefixes do not change collection authorization.',
        ],
        [
          'Grant organization ownership to the operator running the deployment.',
          "A human management role does not grant the service's data access.",
        ],
        [
          'Grant the needed read permission on refunds to the service credential.',
          'The existing collection-specific grant does not cover the new resource.',
        ],
      ],
    ],
    'Verify effective grants whenever a data migration changes the resource path, even if the scope name stays the same.',
    ['https://docs.couchbase.com/cloud/clusters/manage-database-users.html'],
  ),
  question(
    8,
    'capella-setup',
    ['backup', 'retention-window'],
    'A Capella backup schedule retains daily backups for seven days only. A silent application bug is found after twelve days, and all retained backups already include the bad change. What limitation has the team encountered?',
    [
      ['A'],
      [
        [
          'The recovery window is shorter than the detection delay.',
          'No retained recovery point predates the change.',
        ],
        [
          'A higher durability setting would restore the missing days.',
          'Durability protects writes, not indefinite historical retention.',
        ],
        [
          'Daily backups cannot contain JSON documents.',
          'The failure concerns retention, not document format.',
        ],
        [
          'A primary index would recreate an older backup.',
          'Indexes are not historical backup storage.',
        ],
      ],
    ],
    'Match backup retention to the time it may take to discover corruption, not just how frequently backups are taken.',
    ['https://docs.couchbase.com/cloud/clusters/backup-restore.html'],
  ),
  question(
    9,
    'python-sdk',
    ['mutation-state', 'query-consistency'],
    'A Python process needs an indexed query to include its own recent writes, without requesting catch-up for every unrelated write completed before query start. Which input is best suited to this requirement?',
    [
      ['A'],
      [
        [
          'Pass a MutationState built from the relevant mutation results via consistent_with.',
          'The supplied tokens express the required lower bound for those mutations.',
        ],
        [
          'Pass the document bodies as positional parameters with no predicates.',
          'Parameter values do not set an index consistency bound.',
        ],
        [
          'Set readonly=True with no consistency option.',
          'Read-only does not constrain index freshness.',
        ],
        [
          'Set adhoc=False and discard all mutation results.',
          "Prepared plans do not capture the writer's mutation state.",
        ],
      ],
    ],
    'Mutation tokens connect known writes to a later scan. Waiting for those tokens is narrower than requesting general request-level consistency.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/n1ql-queries-with-sdk.html'],
  ),
  question(
    10,
    'python-sdk',
    ['transaction-result', 'commit-ambiguity'],
    'A Python transaction raises TransactionCommitAmbiguous. A caller wants to retry the entire money transfer with a new request ID. Which interpretation should guide its decision?',
    [
      ['B'],
      [
        [
          'The SDK guarantees every ambiguous commit rolled back.',
          'The exception specifically indicates uncertainty.',
        ],
        [
          'The original transfer may have committed; reconcile using its original business identifier.',
          'An ambiguous commit does not establish a safe new transfer.',
        ],
        [
          'Only the debit must have committed.',
          'Commit ambiguity does not imply a known partial transactional commit.',
        ],
        [
          'A new request ID lets the database recognize the duplicate automatically.',
          'A different identifier defeats simple identity-based deduplication.',
        ],
      ],
    ],
    'Handle commit uncertainty separately from a definite transaction failure, especially for non-idempotent operations.',
    [
      'https://docs.couchbase.com/python-sdk/4.3/howtos/distributed-acid-transactions-from-the-sdk.html',
    ],
  ),
  question(
    11,
    'python-sdk',
    ['readonly', 'query-options'],
    'A Python reporting endpoint issues a query with readonly=True. A developer changes the statement to UPDATE but leaves the option unchanged. What is the intended effect of the option?',
    [
      ['B'],
      [
        ['Allow the update if the index is current.', 'Consistency is a separate property.'],
        [
          'Reject a request that attempts to modify data.',
          'Read-only is a constraint on what the query may do.',
        ],
        ['Apply changes only on replicas.', 'Read-only does not select a replica-write mode.'],
        [
          'Run the UPDATE but discard only its RETURNING rows.',
          'Read-only is not a result projection setting.',
        ],
      ],
    ],
    'Read-only query mode restricts statement behavior. It does not replace database permissions or control index lag.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/n1ql-queries-with-sdk.html'],
  ),
  question(
    12,
    'python-sdk',
    ['sdk-health', 'diagnostics'],
    "A production incident responder wants both the SDK's current view of connections without new network probes and a separate active reachability test. Which pair matches these needs? Choose TWO.",
    [
      ['B', 'C'],
      [
        [
          "Use wait_until_ready to retrieve a missing document's contents.",
          'Readiness does not retrieve application data.',
        ],
        [
          'Use diagnostics for the connection snapshot.',
          'Diagnostics reports SDK connection state without actively pinging endpoints.',
        ],
        ['Use ping for active service probes.', 'Ping performs network checks against services.'],
        [
          'Use diagnostics as proof that a future operation cannot time out.',
          'A snapshot cannot guarantee future availability.',
        ],
        [
          'Use a SQL++ EXPLAIN plan as a probe of all configured SDK services.',
          'Query planning does not exercise all service connections.',
        ],
      ],
    ],
    'Distinguish a passive view of known endpoints from an active check that generates network traffic.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/health-check.html'],
  ),
  question(
    13,
    'sqlplusplus',
    ['anti-join', 'metadata'],
    'An audit lists accounts with no matching policy. The plan uses accounts AS a LEFT JOIN policies AS p ON a.policyCode = p.code. Policy documents may omit description. Which post-join filter correctly detects absence of a match?',
    [
      ['D'],
      [
        ['p.description IS NULL', 'A matched policy may explicitly set its description to null.'],
        ['a.policyCode IS MISSING', 'This misses accounts that store a dangling policy reference.'],
        ['p.description IS MISSING', 'This also accepts matched policies without a description.'],
        [
          'META(p).id IS MISSING',
          'A matched policy has a document key even when description is absent.',
        ],
      ],
    ],
    'Test a property guaranteed by the presence of a right-side document, not an optional field in its body.',
    [
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/join.html',
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/datatypes.html',
    ],
  ),
  question(
    14,
    'sqlplusplus',
    ['array-index', 'matching-predicate'],
    'Tasks contain assignees as an array of objects. A query tests ANY a IN t.assignees SATISFIES a.email = $e END. Which index expression is designed to index the individual compared values?',
    [
      ['A'],
      [
        [
          'DISTINCT ARRAY a.email FOR a IN assignees END',
          'This produces an array index over assignee email elements.',
        ],
        ['ARRAY_LENGTH(assignees)', 'Cardinality cannot identify which email occurs.'],
        ['LOWER(ownerEmail)', "The owner's email is a different field."],
        ['META().id', "Task document IDs do not encode each assignee's email."],
      ],
    ],
    'Match the element expression and array traversal of the predicate to the array index definition.',
    ['https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/indexing-arrays.html'],
  ),
  question(
    15,
    'sqlplusplus',
    ['grouping', 'join-multiplication'],
    'A receipt worth 30 has two matching tag documents. A report joins receipts to tags and sums receipt.total. This receipt contributes 60. The report only needs to know whether a receipt has any matching tag. What is the sound fix?',
    [
      ['A'],
      [
        [
          'Count each receipt once after testing for the existence of a match, then sum totals.',
          'It preserves receipt-level multiplicity.',
        ],
        [
          'Divide the sum by two for all receipts.',
          'Other receipts can have different match counts.',
        ],
        [
          'Use ORDER BY receipt.total before summing.',
          'Ordering does not eliminate repeated rows.',
        ],
        [
          'Use SUM(DISTINCT receipt.total) for every group.',
          'Two different receipts can legitimately have the same total.',
        ],
      ],
    ],
    'Choose the aggregation grain before joining. Deduplicating numeric values is not equivalent to deduplicating receipt identities.',
    [
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/join.html',
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/aggregatefun.html',
    ],
  ),
  question(
    16,
    'sqlplusplus',
    ['missing', 'null', 'array-expansion'],
    'A LEFT UNNEST over an empty readings array preserves one parent row. For that parent, what do COUNT(*) and COUNT(r) yield when r is the unnest element alias?',
    [
      ['C'],
      [
        ['0 and 0.', 'LEFT UNNEST retains the parent row.'],
        ['0 and 1.', 'A counted element cannot arise from an empty array in this case.'],
        ['1 and 0.', 'The preserved row exists but there is no valued element.'],
        ['1 and 1.', 'COUNT(r) does not count a missing element.'],
      ],
    ],
    'Outer expansion preserves parents, so count the element expression rather than rows when measuring actual elements.',
    [
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/unnest.html',
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/aggregatefun.html',
    ],
  ),
  question(
    17,
    'advanced-access',
    ['transaction-invariant', 'conditional-write'],
    'Two workers each move five units between the same source and destination inventory documents. A transaction callback captured the source quantity before entering transactions.run. Why is that unsafe on a retry?',
    [
      ['B'],
      [
        [
          'Transaction callbacks cannot read documents.',
          'Context reads are central to transactional decisions.',
        ],
        [
          'An attempt can rerun after contention; read and revalidate the balance through the current context.',
          'A captured value may no longer reflect the state being updated.',
        ],
        [
          'Transaction retries always run in another cluster.',
          'Retry does not imply a different endpoint.',
        ],
        [
          'A captured Python integer prevents all writes from committing.',
          'Its type is not the underlying problem.',
        ],
      ],
    ],
    'Compute each decision from transactional reads belonging to the current attempt rather than carrying mutable state across attempts.',
    [
      'https://docs.couchbase.com/python-sdk/4.3/howtos/distributed-acid-transactions-from-the-sdk.html',
    ],
  ),
  question(
    18,
    'advanced-access',
    ['durability', 'cas-orthogonality'],
    "A publisher's update must fail if based on a stale review, and successful updates must satisfy majority acknowledgement. Which combination supplies both properties on a supported persistent bucket?",
    [
      ['D'],
      [
        [
          'Unconditional upsert with PersistToMajority.',
          'Strong persistence does not check the reviewed version.',
        ],
        [
          'A Majority write followed by comparing old and new CAS locally.',
          'A comparison after mutation cannot prevent a stale overwrite.',
        ],
        [
          'Conditional replace with CAS and no durability requirement.',
          'The CAS precondition alone does not request majority acknowledgement.',
        ],
        [
          "Conditional replace with the review's CAS and Majority durability.",
          'Version validation and durability address separate requirements on the same mutation.',
        ],
      ],
    ],
    'Choose conditionality for who may write and durability for when success may be acknowledged.',
    [
      'https://docs.couchbase.com/server/7.6/learn/data/durability.html',
      'https://docs.couchbase.com/python-sdk/4.3/howtos/concurrent-document-mutations.html',
    ],
  ),
  question(
    19,
    'advanced-access',
    ['path-escaping', 'literal-field'],
    'A JSON object contains a top-level property named sensor.v2, including the dot. A subdocument read of sensor.v2 unexpectedly looks for nested fields. Which path denotes the literal top-level property?',
    [
      ['C'],
      [
        ['sensor[2].v', 'This addresses an array element and then its field.'],
        ['sensor/v2', 'A slash is not the dot-escape syntax for subdocument paths.'],
        [
          '`sensor.v2` with backticks surrounding the whole component.',
          'Escaping makes the dot part of a single field name.',
        ],
        ['sensor.v2 with no escaping.', 'The dot separates two path components.'],
      ],
    ],
    'Separate the JSON field name from the subdocument path grammar. Escape special characters in field names.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/subdocument-operations.html'],
  ),
  question(
    20,
    'advanced-access',
    ['transaction-outbox', 'idempotent-consumer'],
    'A transaction inserts a paid invoice and an outbox event with a stable event ID. A relay publishes the event, crashes before marking it sent, and restarts. Which property is still needed for a once-only downstream effect?',
    [
      ['B'],
      [
        [
          'Give each publish attempt a new unrelated event ID.',
          'That makes recognizing redelivery harder.',
        ],
        [
          'Make the consumer deduplicate or apply the event idempotently by its stable ID.',
          'The relay may publish the committed event again.',
        ],
        [
          'Assume the database transaction committed the broker acknowledgement as well.',
          'The external broker operation was not part of that transaction.',
        ],
        [
          'Use a stronger invoice durability level to prevent relay crashes.',
          'Database durability cannot control relay execution.',
        ],
      ],
    ],
    'Atomic outbox insertion prevents losing the intent to publish. It does not remove all duplicate delivery windows.',
    [
      'https://docs.couchbase.com/python-sdk/4.3/howtos/distributed-acid-transactions-from-the-sdk.html',
    ],
  ),
];
