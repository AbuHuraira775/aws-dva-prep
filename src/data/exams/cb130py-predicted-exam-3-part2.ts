import { question } from './cb130py-predicted-exam-3-question';

export const cb130pyPredictedExam3Part2 = [
  question(
    21,
    'couchbase-overview',
    ['relationship-modeling', 'consistency'],
    'Two services keep mirrored membership arrays in group and user documents. Readers sometimes see only one side of a membership after an interrupted ordinary KV update. Which designs address the underlying consistency problem? Choose TWO.',
    [
      ['A', 'C'],
      [
        [
          'Represent each membership in one authoritative relationship document.',
          'That removes the need to atomically maintain two authoritative copies.',
        ],
        [
          'Increase the memory quota while keeping two independent writes.',
          'Capacity does not provide atomicity.',
        ],
        [
          'If both stored sides are authoritative, change them in one transaction.',
          'The transaction groups the required document mutations.',
        ],
        ['Give both arrays the same field name.', 'Matching field names do not couple mutations.'],
        [
          'Build an index on each array and keep the independent writes.',
          'Indexes reflect data; they do not enforce mirrored updates.',
        ],
      ],
    ],
    'Either reduce the number of authoritative facts to update or use an atomic boundary that includes all of them.',
    ['https://docs.couchbase.com/server/7.6/learn/data/document-data-model.html'],
  ),
  question(
    22,
    'couchbase-overview',
    ['xdcr', 'local-atomicity'],
    'An application relies on multi-document transactions in its source cluster. Its reporting cluster receives changes via ordinary asynchronous XDCR. What should the reporting design avoid assuming?',
    [
      ['A'],
      [
        [
          'That a remote reader sees the complete source transaction atomically as its changes arrive.',
          'Local transactional guarantees do not establish atomic visibility across ordinary XDCR.',
        ],
        [
          'That the remote data might be behind the operational cluster.',
          'Remote freshness is not guaranteed by a local commit.',
        ],
        [
          'That the clusters have independent failure modes.',
          'Separate clusters can experience distinct failures.',
        ],
        ['That asynchronous replication can lag.', 'Lag is a normal possibility to account for.'],
      ],
    ],
    'Cross-cluster propagation has its own visibility boundary. Model reporting freshness and completeness explicitly.',
    [
      'https://docs.couchbase.com/server/7.6/learn/clusters-and-availability/xdcr-overview.html',
      'https://docs.couchbase.com/python-sdk/4.3/howtos/distributed-acid-transactions-from-the-sdk.html',
    ],
  ),
  question(
    23,
    'couchbase-overview',
    ['metadata', 'identity-after-move'],
    'A migration copies a warehouse document to a new collection using the same key, then removes the original. A client still holds the old collection handle and key. What happens after a successful move?',
    [
      ['B'],
      [
        [
          'The old handle follows the copied key to the new collection.',
          'Handles do not search for moved documents.',
        ],
        [
          'The old address no longer resolves; the client must select the new collection.',
          'Identity is scoped to the collection and no forwarding record is implied.',
        ],
        [
          "The client's cluster map rewrites the collection choice on rebalance.",
          'Partition routing does not redirect logical namespace references.',
        ],
        [
          'The key is globally ambiguous and neither collection can be read.',
          'Keys can be reused across collections.',
        ],
      ],
    ],
    'Moving a logical record between collections changes its address even when the document key remains unchanged.',
    [
      'https://docs.couchbase.com/server/7.6/learn/data/scopes-and-collections.html',
      'https://docs.couchbase.com/server/7.6/learn/data/data.html',
    ],
  ),
  question(
    24,
    'couchbase-overview',
    ['index-service', 'availability'],
    'During a partial service outage the Data Service remains healthy but the only index serving a particular report is unavailable. Which operation has no dependency on that index?',
    [
      ['B'],
      [
        [
          'Executing the report plan that explicitly scans that index.',
          'This plan requires the unavailable access path.',
        ],
        [
          'Reading a known report-input document from its collection by key.',
          'Direct KV does not scan the secondary index.',
        ],
        ['Checking entries through a scan on that index.', 'The scan depends on the index.'],
        [
          'Reusing a prepared plan that still requires that index.',
          'A cached plan is not a cached set of matching documents.',
        ],
      ],
    ],
    'Separate direct data availability from the availability of the services and access paths a particular query requires.',
    ['https://docs.couchbase.com/server/7.6/learn/services-and-indexes/services/services.html'],
  ),
  question(
    25,
    'capella-setup',
    ['restore', 'isolation'],
    "A team needs to retrieve one mistakenly changed price from an older backup while leaving today's valid orders untouched. Which recovery approach best limits collateral changes?",
    [
      ['B'],
      [
        [
          'Restore the entire backup over the live dataset immediately.',
          'It may replace unrelated newer data.',
        ],
        [
          'Restore into a separate eligible target, validate the historical price, and conditionally repair the live document.',
          'This isolates backup exploration and narrows the live change.',
        ],
        [
          'Treat a replica as a historical snapshot by disconnecting it now.',
          'The bad update may already have replicated.',
        ],
        [
          'Flush the orders bucket before comparing backups.',
          'This removes live data unrelated to the price.',
        ],
      ],
    ],
    'Match recovery scope to the incident. Restoring to an isolated target allows selective reconciliation with current state.',
    ['https://docs.couchbase.com/cloud/clusters/backup-restore.html'],
  ),
  question(
    26,
    'capella-setup',
    ['permissions', 'index-management'],
    'A deployment account can run indexed SELECT statements, but CREATE INDEX fails with insufficient privileges. Its workload account must remain read-only. What should change?',
    [
      ['D'],
      [
        [
          'Grant write access to every application reader.',
          'That broadens workload rights and does not specifically target index management.',
        ],
        ['Change the CREATE INDEX statement to SELECT RAW.', 'This cannot create an index.'],
        [
          'Allow a larger public IP range.',
          'An authorization error after connection is not an IP routing failure.',
        ],
        [
          'Use a separate migration identity with index-management privileges for the target keyspace.',
          'DDL needs privileges that data readers need not hold.',
        ],
      ],
    ],
    'Separate deployment-time resource management from runtime data access and grant each identity only the required operations.',
    [
      'https://docs.couchbase.com/cloud/clusters/manage-database-users.html',
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/createindex.html',
    ],
  ),
  question(
    27,
    'capella-setup',
    ['egress', 'failover-testing'],
    'A workload runs in two availability zones with different public NAT gateways. Only one gateway address is allowed in Capella. Normal operation works, but the standby zone cannot connect after failover. What configuration addresses the actual gap?',
    [
      ['C'],
      [
        [
          'Allow only the private IP of the standby container.',
          'Its traffic is translated by the standby NAT gateway.',
        ],
        [
          "Add a replica to the application's collection.",
          'Replicas do not modify network allowlists.',
        ],
        [
          'Allow the approved public egress addresses for both intended paths.',
          'Failover changes the source seen by the public endpoint.',
        ],
        [
          'Use identical container hostnames in both zones.',
          'A source IP rule is not matched against the client hostname.',
        ],
      ],
    ],
    'Exercise each expected outbound path when validating a high-availability deployment; the primary path alone is insufficient.',
    ['https://docs.couchbase.com/cloud/clusters/allow-ip-address.html'],
  ),
  question(
    28,
    'capella-setup',
    ['resource-lifecycle', 'collection-recreation'],
    'A migration drops a Capella collection and creates a new empty collection with the same name. The release relies on a previous secondary index. Which expectation is correct?',
    [
      ['C'],
      [
        [
          'The old index still contains a valid view of the new collection.',
          'Dropping the original keyspace does not preserve its index as a live access path.',
        ],
        [
          'Copying documents back automatically recreates every former index definition.',
          'Data writes do not replay DDL.',
        ],
        [
          'Provision the required index on the new collection and verify its readiness.',
          'The recreated collection is not the old indexed dataset.',
        ],
        [
          'The first SDK get implicitly creates the missing index.',
          'KV get has no dependency on secondary index creation.',
        ],
      ],
    ],
    'Include indexes and other required resources in migration provisioning instead of assuming a reused namespace name restores them.',
    [
      'https://docs.couchbase.com/server/7.6/learn/data/scopes-and-collections.html',
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/createindex.html',
    ],
  ),
  question(
    29,
    'python-sdk',
    ['counter', 'retry-identity'],
    'A Python service uses a binary counter to assign ticket numbers. A successful increment response is lost, and it increments again to obtain a known number. Assuming no counter reset, what can the allocator promise?',
    [
      ['D'],
      [
        [
          'The retry necessarily returns the same value as the first operation.',
          'A second increment advances the counter again.',
        ],
        [
          'Both increments automatically become one transaction.',
          'Separate calls are independent mutations.',
        ],
        [
          'A gapless sequence of issued tickets under all failures.',
          'A consumed but unused number breaks gaplessness.',
        ],
        [
          'It may leave a gap; a newly returned number does not recover the possibly consumed first one.',
          'An applied counter delta is not undone by a lost response.',
        ],
      ],
    ],
    'Atomic allocation and gapless business numbering are different requirements, particularly across ambiguous outcomes.',
    [
      'https://docs.couchbase.com/python-sdk/4.3/howtos/kv-operations.html',
      'https://docs.couchbase.com/python-sdk/4.3/howtos/error-handling.html',
    ],
  ),
  question(
    30,
    'python-sdk',
    ['durability', 'mutation-result'],
    'A developer discards a successful mutation result and keeps only its CAS. Later code wants to build a MutationState for a SQL++ query. Why should the result be retained instead?',
    [
      ['B'],
      [
        [
          "CAS is the same as a query's prepared statement handle.",
          'Those serve unrelated purposes.',
        ],
        [
          "MutationState needs mutation token information, not just the document's version CAS.",
          'Tokens describe mutation positions used for query consistency.',
        ],
        [
          'The JSON payload contains the necessary index progress by default.',
          'Application data does not carry the SDK mutation token.',
        ],
        [
          'A document ID alone specifies how far index maintenance must advance.',
          'Identity is not mutation position.',
        ],
      ],
    ],
    'Preserve the SDK result from writes whose tokens will constrain later scans. CAS and mutation tokens are not interchangeable.',
    [
      'https://docs.couchbase.com/python-sdk/4.3/howtos/kv-operations.html',
      'https://docs.couchbase.com/python-sdk/4.3/howtos/n1ql-queries-with-sdk.html',
    ],
  ),
  question(
    31,
    'python-sdk',
    ['conditional-creation', 'idempotency-record'],
    'Two webhook deliveries use the same request ID. A create-only insert for the second delivery finds an existing receipt with that ID but a different payload digest. What should a robust Python service do?',
    [
      ['D'],
      [
        [
          'Repeat insert until the data becomes equal.',
          'Insert never reconciles conflicting existing content.',
        ],
        [
          'Unconditionally upsert the new receipt over the old one.',
          'This destroys evidence of the conflicting operation.',
        ],
        [
          'Assume DocumentExistsException proves the payloads are identical.',
          'It proves key existence, not content equality.',
        ],
        [
          'Treat it as an identity conflict rather than blindly returning success.',
          'The prior receipt represents different content under the same ID.',
        ],
      ],
    ],
    'An idempotency key identifies a request only under an application contract. Verify immutable request details when distinguishing replay from collision.',
    [
      'https://docs.couchbase.com/python-sdk/4.3/howtos/kv-operations.html',
      'https://docs.couchbase.com/python-sdk/4.3/howtos/error-handling.html',
    ],
  ),
  question(
    32,
    'python-sdk',
    ['codec', 'json-strings'],
    'A Python program passes json.dumps({"code": 7}) as a Python string to the default JSON transcoder instead of passing the dictionary. A later field query cannot see code. Why?',
    [
      ['D'],
      [
        [
          'SQL++ requires application-defined IDs on every nested field.',
          'Object properties are addressable without such IDs.',
        ],
        [
          'The default transcoder automatically strips all numeric properties.',
          'Numeric fields are valid JSON.',
        ],
        [
          'Every Python string is stored as a binary counter.',
          'The default JSON transcoder serializes strings as JSON strings.',
        ],
        [
          'The serialized object text is encoded again as a JSON string value.',
          'A string containing braces is not an object with properties.',
        ],
      ],
    ],
    'Either pass native structured Python data to the JSON transcoder or deliberately pass serialized JSON using the appropriate raw transcoder.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/transcoders-nonjson.html'],
  ),
  question(
    33,
    'sqlplusplus',
    ['predicate-scope', 'array-correlation'],
    'A flight must contain a single segment whose origin is LHR and destination is MAD. Which condition avoids falsely matching a flight that satisfies the two tests on different segments?',
    [
      ['B'],
      [
        [
          'Two independent ANY predicates, one on origin and one on dest.',
          'Different segments can satisfy the separate predicates.',
        ],
        [
          'ANY s IN f.segments SATISFIES s.origin = "LHR" AND s.dest = "MAD" END',
          'One binding must satisfy both tests.',
        ],
        ['ARRAY_LENGTH(f.segments) = 2', 'Length alone gives no information about endpoints.'],
        [
          'ANY s IN f.segments SATISFIES s.origin = "LHR" OR s.dest = "MAD" END',
          'This accepts a segment satisfying only one condition.',
        ],
      ],
    ],
    'Correlate predicates within one element binding whenever the same array element must supply all required values.',
    ['https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/collectionops.html'],
  ),
  question(
    34,
    'sqlplusplus',
    ['pagination', 'seek-order'],
    'An ascending feed uses ORDER BY createdAt, META(o).id. The last row on page one is (T,K). For static data with non-null timestamps, which predicate starts the next page without skipping remaining rows at T?',
    [
      ['D'],
      [
        ['createdAt > T', 'It skips later keys with timestamp T.'],
        [
          'createdAt > T AND META(o).id > K',
          'It wrongly excludes later timestamps with smaller IDs.',
        ],
        ['createdAt >= T', 'It repeats earlier rows at timestamp T.'],
        [
          'createdAt > T OR (createdAt = T AND META(o).id > K)',
          'This is the strict lexicographic successor condition.',
        ],
      ],
    ],
    'Keyset pagination must encode the complete sort tuple and its direction.',
    ['https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/orderby.html'],
  ),
  question(
    35,
    'sqlplusplus',
    ['partial-index', 'covering'],
    'A partial index on (department, salary) covers only active = TRUE employees. A query returns salary for active employees in one department. Which checks distinguish index eligibility from actual coverage? Choose TWO.',
    [
      ['A', 'E'],
      [
        [
          'Inspect EXPLAIN for the chosen index and whether a document Fetch is needed.',
          'Actual plan selection and coverage are observable in the plan.',
        ],
        [
          'Enable stronger scan consistency to make any missing fields covered.',
          'Freshness does not change stored index expressions.',
        ],
        [
          'Assume every query mentioning salary is covered.',
          'Projection alone does not establish predicate eligibility or coverage.',
        ],
        [
          'Assume a primary index lookup is always a covered salary projection.',
          'Document keys alone do not supply salary.',
        ],
        [
          'Verify the query implies the partial condition and constrains appropriate index keys.',
          'An incomplete index cannot supply excluded qualifying rows.',
        ],
      ],
    ],
    'Partial predicate compatibility, optimizer choice, and coverage are related but distinct checks.',
    [
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/createindex.html',
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/explain.html',
    ],
  ),
  question(
    36,
    'sqlplusplus',
    ['join', 'group-counts'],
    'A report left joins rooms to bookings and must show zero bookings for empty rooms. Booking.notes can be absent, but every matched booking has a document key. Which aggregate counts the matched bookings per room?',
    [
      ['A'],
      [
        [
          'COUNT(META(b).id)',
          'Every real match has an ID; the unmatched right binding contributes no valued ID.',
        ],
        ['COUNT(b.notes)', 'This misses bookings that omit notes.'],
        ['COUNT(*)', 'It counts the preserved room row even when there is no booking.'],
        ['COUNT(DISTINCT roomId)', 'This counts room identities, not matching bookings.'],
      ],
    ],
    'After an outer join, count a guaranteed valued expression from the optional side to count matches.',
    [
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/join.html',
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/aggregatefun.html',
    ],
  ),
  question(
    37,
    'advanced-access',
    ['durability', 'ambiguity-reconciliation'],
    'A durable seat reservation times out ambiguously. A supervisor suggests immediately promising the seat to a second customer. Which response accounts for the uncertain outcome?',
    [
      ['B'],
      [
        [
          "Disable durability to discover the first operation's status.",
          'A weaker new write does not reveal prior outcome.',
        ],
        [
          'Reconcile the reservation by its stable operation identity and enforce conditional allocation before reassigning it.',
          'A lost acknowledgement does not prove the seat is free.',
        ],
        [
          'Treat any timeout as a definite rollback.',
          'The first reservation might have committed.',
        ],
        [
          'Retry with a different seat key and declare the first free.',
          'Writing another key does not resolve the original.',
        ],
      ],
    ],
    'Durability describes the success acknowledgement condition. Missing that acknowledgement calls for reconciliation rather than an assumption of failure.',
    [
      'https://docs.couchbase.com/server/7.6/learn/data/durability.html',
      'https://docs.couchbase.com/python-sdk/4.3/howtos/error-handling.html',
    ],
  ),
  question(
    38,
    'advanced-access',
    ['subdocument', 'cross-key-boundary'],
    'An inventory change must decrement stock in document S and append an entry to ledger document L. Developers propose sending two mutate_in calls from one Python thread. What guarantee would still be missing?',
    [
      ['B'],
      [
        [
          'Atomicity of each individual successful mutate_in.',
          'That is already a per-document property.',
        ],
        [
          'All-or-nothing commit across S and L.',
          'Each mutate_in is atomic only within its target document.',
        ],
        [
          'The ability to run one Python instruction after another.',
          'Client sequencing does not create database atomicity.',
        ],
        [
          'The ability to address JSON paths.',
          'Both calls can address paths in their respective documents.',
        ],
      ],
    ],
    'Use a transaction for a multi-key invariant or remodel the authoritative state into a bounded single document.',
    [
      'https://docs.couchbase.com/python-sdk/4.3/howtos/subdocument-operations.html',
      'https://docs.couchbase.com/python-sdk/4.3/howtos/distributed-acid-transactions-from-the-sdk.html',
    ],
  ),
  question(
    39,
    'advanced-access',
    ['cas', 'locking', 'expiry'],
    'Worker A acquires a short document lock, pauses past its expiry, and worker B successfully edits the document. Which statements hold when A resumes? Choose TWO.',
    [
      ['A', 'B'],
      [
        [
          "A conditional replace using the old lock CAS cannot overwrite B's newer version.",
          "B's successful edit changes the CAS.",
        ],
        [
          "A's former lock does not grant continuing exclusivity.",
          'Lock ownership is bounded in time.',
        ],
        [
          "An unconditional replace by A is guaranteed to preserve B's edits.",
          'Replacing a stale full body can lose intervening changes.',
        ],
        [
          'Extending the client operation timeout retroactively extends the lock.',
          'Client timeouts do not renew server-side locks.',
        ],
        [
          "Worker B's successful edit is rolled back when A returns.",
          'An expired lock gives A no such control.',
        ],
      ],
    ],
    'Treat a delayed lock holder as stale. Read the current state and revalidate the business decision.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/concurrent-document-mutations.html'],
  ),
  question(
    40,
    'advanced-access',
    ['transactional-deduplication', 'acknowledgements'],
    'A queue consumer must debit an account once per message ID despite redelivery. Queue acknowledgements are external to Couchbase. Which ordering makes a committed debit recognizable after a crash?',
    [
      ['B'],
      [
        [
          'Acknowledge first, then attempt the debit without a receipt.',
          'A crash after acknowledgement can lose the debit.',
        ],
        [
          'In one transaction, insert the message receipt and apply the debit; acknowledge the queue only after a known commit or reconciliation.',
          'A committed receipt and debit cannot diverge, and redelivery can detect completion.',
        ],
        [
          'Debit first, acknowledge, then insert a receipt if time permits.',
          'A crash before acknowledgement can lead to a duplicate debit on redelivery.',
        ],
        [
          'Insert a receipt in one transaction, then debit separately.',
          'A crash between operations can leave a receipt for work not done.',
        ],
      ],
    ],
    'Combine the deduplication decision with the business mutation in one database transaction. Queue acknowledgement is a separate step.',
    [
      'https://docs.couchbase.com/python-sdk/4.3/howtos/distributed-acid-transactions-from-the-sdk.html',
    ],
  ),
];
