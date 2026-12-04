import { question } from './cb130py-predicted-exam-2-question';

export const cb130pyPredictedExam2Part1 = [
  question(
    1,
    'couchbase-overview',
    ['bounded-growth', 'document-design'],
    'A sensor reports indefinitely. Its document contains an ever-growing readings array, and almost all reads ask for one hour of readings. Which change bounds document growth while keeping related readings together?',
    [
      ['C'],
      [
        [
          'Use a longer document key for the sensor.',
          'Key length does not control growth of the value.',
        ],
        [
          'Increase the replica count for the readings document.',
          'Replica count does not bound its size.',
        ],
        [
          'Partition readings into bounded time-window documents per sensor.',
          'Hourly or smaller windows align storage and reads without one unbounded array.',
        ],
        [
          'Append readings to a second array in the same document.',
          'The total document still grows indefinitely.',
        ],
      ],
    ],
    'Design document boundaries around access frequency and growth as well as logical relationships.',
    ['https://docs.couchbase.com/server/7.6/learn/data/document-data-model.html'],
  ),
  question(
    2,
    'couchbase-overview',
    ['service-boundaries', 'analytics'],
    'Analysts repeatedly scan and aggregate large operational datasets; interactive KV latency is the priority. Which service is designed for large analytical queries rather than direct application key lookups?',
    [
      ['C'],
      [
        [
          'Data Service alone.',
          'It provides operational data access, not a dedicated analytical execution engine.',
        ],
        ['Eventing Service.', 'Change handlers are not an analytical query engine.'],
        ['Analytics Service.', 'It targets complex analytical workloads.'],
        [
          'Index Service alone.',
          'Maintaining secondary indexes is not executing analytical reports.',
        ],
      ],
    ],
    'Separating analytical execution from operational access can reduce competition for application resources.',
    ['https://docs.couchbase.com/server/7.6/learn/services-and-indexes/services/services.html'],
  ),
  question(
    3,
    'couchbase-overview',
    ['key-design', 'uniqueness'],
    'Two unrelated parcel carriers both issue tracking number 500. Their parcels must share one collection, and the carrier plus tracking number uniquely identifies a parcel. Which key avoids collisions and remains derivable?',
    [
      ['A'],
      [
        [
          'An unambiguous encoding of carrier and tracking number together.',
          'The key represents the composite identity supplied at lookup.',
        ],
        ['Carrier name alone.', 'All parcels for a carrier would collide.'],
        [
          'The current number of stored documents.',
          'Concurrent writes or removals make this an unreliable allocator.',
        ],
        ['Tracking number alone.', 'Both parcels would have the same key.'],
      ],
    ],
    'A derived key should encode the complete stable business identity. Use escaping or length framing if components can contain separators.',
    ['https://docs.couchbase.com/server/7.6/learn/data/data.html'],
  ),
  question(
    4,
    'couchbase-overview',
    ['schema-evolution', 'missing-fields'],
    "An app adds an optional temperatureUnit field to new readings. It must keep reading old documents with no field. Which statements follow from Couchbase's document model? Choose TWO.",
    [
      ['A', 'B'],
      [
        [
          'Old documents do not automatically acquire the new field.',
          'Adding a field in one document does not migrate others.',
        ],
        [
          'Readers can supply an application-defined default for the absent field.',
          'Consumers may explicitly handle mixed shapes.',
        ],
        [
          'The SDK rewrites all old documents on first read.',
          'Ordinary reads do not perform schema migrations.',
        ],
        [
          'A missing field always means the writer stored JSON null.',
          'Absence and explicit null are distinct.',
        ],
        [
          'The new field must be declared in a primary index before writes succeed.',
          'Indexes are not column declarations.',
        ],
      ],
    ],
    'Schema flexibility allows old and new representations to coexist; the application must decide how to interpret them.',
    [
      'https://docs.couchbase.com/server/7.6/learn/data/data.html',
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/datatypes.html',
    ],
  ),
  question(
    5,
    'capella-setup',
    ['temporary-access', 'allowlist'],
    "A contractor's SDK worked yesterday. Its public egress IP and database password are unchanged, but its time-limited Capella allowed IP entry expired overnight. What directly restores that network permission?",
    [
      ['D'],
      [
        [
          'Give the database user broader collection privileges.',
          'Privileges do not reopen an expired network rule.',
        ],
        ['Build a primary index on the target bucket.', 'Indexes do not admit client connections.'],
        ['Reset the document CAS values.', 'CAS has no role in network admission.'],
        [
          'Renew or recreate the approved entry for that egress IP.',
          'The network access window has ended.',
        ],
      ],
    ],
    'Treat allowed IP lifetime separately from credential lifetime when diagnosing a connectivity regression.',
    ['https://docs.couchbase.com/cloud/clusters/allow-ip-address.html'],
  ),
  question(
    6,
    'capella-setup',
    ['access-boundaries', 'scope'],
    "A tenant importer may modify collections in tenantA but must not touch the parallel tenantB scope. Which provisioning design uses Capella's database authorization boundary?",
    [
      ['B'],
      [
        [
          'Share the cluster administrator credential but hide tenantB in the UI.',
          'UI visibility does not restrict SDK calls.',
        ],
        [
          'Grant the importer the required privileges limited to tenantA resources.',
          'Resource-scoped permissions are enforced by the database.',
        ],
        [
          'Grant access to both and add tenantA to all document keys.',
          'A naming convention does not revoke permissions.',
        ],
        ['Use a longer TTL in tenantB.', 'Expiry does not enforce who can change documents.'],
      ],
    ],
    'Scope application credentials to the resources their holders are allowed to operate on.',
    [
      'https://docs.couchbase.com/cloud/clusters/manage-database-users.html',
      'https://docs.couchbase.com/server/7.6/learn/data/scopes-and-collections.html',
    ],
  ),
  question(
    7,
    'capella-setup',
    ['bootstrap', 'dns'],
    'A deployment copies a Capella SDK endpoint into a container. DNS resolution for the provided hostname fails before authentication begins. Which investigation addresses the observed failure?',
    [
      ['A'],
      [
        [
          "Check that the container's resolver can resolve the Capella endpoint and required DNS records.",
          'The client needs reachable addresses before it can authenticate.',
        ],
        [
          'Grant Query Select privileges first.',
          'A database role is not involved in name resolution.',
        ],
        [
          'Create a collection with the name of the hostname.',
          'Namespace creation cannot create external DNS records.',
        ],
        ["Disable expiry on the application's bucket.", 'Document retention does not affect DNS.'],
      ],
    ],
    'Diagnose connection setup in order: endpoint and DNS, network and TLS, then database authentication and authorization.',
    [
      'https://docs.couchbase.com/cloud/get-started/connect.html',
      'https://docs.couchbase.com/python-sdk/4.3/howtos/managing-connections.html',
    ],
  ),
  question(
    8,
    'capella-setup',
    ['backup', 'restore-readiness'],
    'A release changes the JSON layout in a Capella collection. The team requires a tested recovery path to the pre-release state. Which two preparations directly address that requirement? Choose TWO.',
    [
      ['A', 'D'],
      [
        [
          'Confirm a usable pre-release backup is retained.',
          'Recovery requires a historical point before the migration.',
        ],
        [
          'Rely only on increased replica count during migration.',
          'Replicas normally receive the migration too.',
        ],
        ['Record only the current document IDs.', 'IDs cannot reconstruct the old bodies.'],
        [
          'Rehearse the restore and validate recovered documents in an isolated target.',
          'A rehearsal tests permissions, timing, and data usability.',
        ],
        ['Set the query timeout longer than the migration.', 'That does not preserve old data.'],
      ],
    ],
    'Retention and restore verification solve different problems: having a recovery point and knowing it can actually be used.',
    ['https://docs.couchbase.com/cloud/clusters/backup-restore.html'],
  ),
  question(
    9,
    'python-sdk',
    ['expiry', 'preserve-expiry'],
    'Replacing the body of a temporary offer must leave its existing expiration deadline unchanged. The SDK and server support preserve-expiry. Which mutation option states that intent?',
    [
      ['B'],
      [
        [
          'ReplaceOptions(expiry=timedelta(hours=1))',
          'That sets a new lifetime measured from the mutation.',
        ],
        [
          'ReplaceOptions(preserve_expiry=True)',
          'The existing expiry is retained rather than recomputed.',
        ],
        ['An expiry string added to the JSON body', 'An arbitrary field is not expiry metadata.'],
        [
          'ReplaceOptions(timeout=timedelta(hours=1))',
          'Timeout governs client waiting, not document retention.',
        ],
      ],
    ],
    'Preserving the current deadline differs from resetting the original duration on each edit.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/kv-operations.html'],
  ),
  question(
    10,
    'python-sdk',
    ['counter', 'initialization'],
    'A binary counter key does not exist. A client increments it with delta 3 and specifies initial value 10. What value is stored on this creation?',
    [
      ['A'],
      [
        ['10.', 'On creation the counter is set to the initial value.'],
        ['3.', 'An explicit initial value determines creation.'],
        ['0.', 'A missing key with an initial value can be created with that value.'],
        ['13.', 'The delta applies to an existing counter, not in addition to initialization.'],
      ],
    ],
    'Distinguish the counter creation branch from later increments to avoid off-by-one allocation errors.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/kv-operations.html'],
  ),
  question(
    11,
    'python-sdk',
    ['positional-parameters', 'binding'],
    'A Python query reads WHERE price BETWEEN $1 AND $2. low is 20 and high is 80. Which QueryOptions binding matches the placeholders?',
    [
      ['B'],
      [
        [
          'named_parameters={"low": low, "high": high}',
          'These names do not appear in the statement.',
        ],
        [
          'positional_parameters=[low, high]',
          'The first list entry supplies $1 and the second supplies $2.',
        ],
        ['positional_parameters=[high, low]', 'This reverses the intended bounds.'],
        [
          'positional_parameters=[[low, high]]',
          'This supplies one array argument rather than two scalar arguments.',
        ],
      ],
    ],
    'Parameter numbering starts at one in the statement; the SDK takes a Python list in placeholder order.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/n1ql-queries-with-sdk.html'],
  ),
  question(
    12,
    'python-sdk',
    ['scope-query', 'query-context'],
    'Two scopes contain an alerts collection. A reusable SQL++ statement refers to alerts without qualifying the path. How can the caller intentionally run it in the west scope?',
    [
      ['B'],
      [
        ['Set adhoc=False only.', 'Plan reuse is not namespace selection.'],
        [
          'Invoke query on the west Scope handle.',
          "Scope-level query supplies that scope's query context.",
        ],
        [
          'Call cluster.bucket("west") regardless of the actual bucket.',
          'A scope name is not necessarily a bucket name.',
        ],
        [
          'Use a named parameter called west in an unused predicate.',
          'Value binding does not establish a namespace.',
        ],
      ],
    ],
    'Use scope context or a fully qualified keyspace to avoid relying on ambiguous collection names.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/n1ql-queries-with-sdk.html'],
  ),
  question(
    13,
    'sqlplusplus',
    ['outer-join', 'filter-placement'],
    'Every class should appear in a report alongside only its active tutors. A left join currently ends with WHERE t.active = TRUE, so classes without active tutors disappear. Which rewrite fixes it?',
    [
      ['B'],
      [
        [
          'Use DISTINCT on the existing query.',
          'Deduplication does not restore rows already filtered out.',
        ],
        [
          'Move t.active = TRUE into the ON condition of the LEFT JOIN.',
          'This limits tutor matches without filtering out unmatched classes.',
        ],
        [
          'Reverse the sort order before applying WHERE.',
          'Ordering cannot change which rows satisfy the predicate.',
        ],
        [
          'Change LEFT JOIN to INNER JOIN and keep WHERE.',
          'An inner join cannot preserve classes without matches.',
        ],
      ],
    ],
    'A condition on the optional side can null-reject outer rows in WHERE. Apply match restrictions in ON when the left population must survive.',
    ['https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/join.html'],
  ),
  question(
    14,
    'sqlplusplus',
    ['lookup-join', 'keys'],
    'A package document p holds carrierKey, which is exactly a carrier document ID. A developer chooses the lookup JOIN syntax rather than an ANSI equality join. What belongs on the right?',
    [
      ['B'],
      [
        [
          'JOIN carriers AS c ON p.carrierKey',
          'An ANSI condition must express the match; a key string alone is not that comparison.',
        ],
        [
          'JOIN carriers AS c ON KEYS p.carrierKey',
          'The lookup expression evaluates to the key in the right-hand collection.',
        ],
        [
          'JOIN carriers AS c ON KEYS c.displayName',
          'The lookup keys must be available from the left input.',
        ],
        [
          'JOIN carriers AS c ON KEYS META(p).id',
          'This uses the package key rather than its carrier reference.',
        ],
      ],
    ],
    'In a lookup join the left input supplies actual document keys for retrieval from the right keyspace.',
    ['https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/join.html'],
  ),
  question(
    15,
    'sqlplusplus',
    ['functional-index', 'expression'],
    'A query matches WHERE LOWER(c.city) = $normalizedCity. Which secondary index most directly indexes the compared value?',
    [
      ['A'],
      [
        [
          'An index with leading key LOWER(city).',
          'Its indexed expression matches the normalized predicate.',
        ],
        ['An index on UPPER(country).', 'Both the source field and expression differ.'],
        ['An index with leading key LENGTH(city).', 'Length loses the characters being compared.'],
        [
          'An index on the parameter value alone.',
          'A constant parameter does not index cities from the collection.',
        ],
      ],
    ],
    'Design expression indexes against the expressions used in predicates, not merely a related field or function.',
    ['https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/createindex.html'],
  ),
  question(
    16,
    'sqlplusplus',
    ['aggregate', 'nulls'],
    'Three documents have amounts 0, null, and MISSING respectively. With no filters, what are COUNT(*) and COUNT(amount)?',
    [
      ['B'],
      [
        ['2 and 1.', 'The document missing amount is still an input row.'],
        [
          '3 and 1.',
          'COUNT(*) counts rows; COUNT(expression) counts valued results, including zero.',
        ],
        ['3 and 2.', 'An explicit null is not counted by COUNT(amount).'],
        ['3 and 0.', 'Zero is a value and is counted.'],
      ],
    ],
    'Row counts and counts of valued expressions answer different questions on heterogeneous JSON.',
    ['https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/aggregatefun.html'],
  ),
  question(
    17,
    'advanced-access',
    ['transactional-read', 'staged-changes'],
    'A Python transaction inserts a booking then needs to read it during the same attempt, before commit. Which read belongs in that workflow?',
    [
      ['A'],
      [
        [
          'Use the attempt context to get the booking.',
          'The context can read its own staged changes.',
        ],
        [
          'Start a second independent transaction solely to read the uncommitted insert.',
          'Other transactions should not depend on uncommitted data.',
        ],
        [
          'Wait for a secondary index before reading it transactionally.',
          'A transactional KV read by key does not depend on an index.',
        ],
        [
          'Use an ordinary collection.get and assume success proves commit.',
          'Ordinary KV operations are outside the attempt.',
        ],
      ],
    ],
    'Read-your-own-writes inside an attempt is supplied by the transaction context, not by arbitrary external readers.',
    [
      'https://docs.couchbase.com/python-sdk/4.3/howtos/distributed-acid-transactions-from-the-sdk.html',
    ],
  ),
  question(
    18,
    'advanced-access',
    ['durability', 'unavailable-replicas'],
    "A write's required durability cannot be satisfied by the available topology. Which response preserves a business contract that requires that exact level?",
    [
      ['C'],
      [
        [
          'Reduce the client timeout until success is reported.',
          'A shorter wait does not create missing copies.',
        ],
        [
          'Perform a normal get and label it a majority acknowledgement.',
          'Reading one value does not verify the required write acknowledgement.',
        ],
        [
          'Report the failure or retry when the required level can be met.',
          'The application must not acknowledge success without the promised durability.',
        ],
        [
          'Retry with no durability and report equivalent success.',
          'This silently weakens the contract.',
        ],
      ],
    ],
    'When the required topology is unavailable, choose backpressure or failure rather than substituting a weaker guarantee.',
    ['https://docs.couchbase.com/server/7.6/learn/data/durability.html'],
  ),
  question(
    19,
    'advanced-access',
    ['concurrent-arrays', 'atomic-append'],
    'Two workers independently add different events to an existing array in one document. Ordering between the two events does not matter. Which operation avoids dropping one event through stale whole-document replacement?',
    [
      ['A'],
      [
        [
          'Each worker issues a subdocument array_append mutation.',
          'The server appends to the then-current array.',
        ],
        [
          'Each worker replaces the whole array with its own single event.',
          'This discards the other elements.',
        ],
        [
          'Each worker sets a longer timeout on a stale full-document upsert.',
          'A longer wait does not provide concurrency control.',
        ],
        [
          'Both workers read the initial array and upsert their own copies.',
          'The later upsert can overwrite the earlier append.',
        ],
      ],
    ],
    'For independent path-level deltas, server-side subdocument operations avoid a client read-modify-write race.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/subdocument-operations.html'],
  ),
  question(
    20,
    'advanced-access',
    ['transactions', 'atomicity-boundary'],
    'A job moves a credit between documents A and B. Which properties distinguish a successful database transaction from two ordinary durable replaces? Choose TWO.',
    [
      ['B', 'D'],
      [
        [
          'Transaction success permanently prevents later edits to A and B.',
          'Later transactions or ordinary writes may still change them.',
        ],
        ['Both balance changes are committed as one logical unit.', 'Atomicity groups the writes.'],
        [
          'The SDK may charge an external payment gateway exactly once inside any retryable callback.',
          'External effects are outside database transaction control.',
        ],
        [
          'The SDK can rerun a conflicted transaction attempt using newly read state.',
          'The managed callback is designed for retry.',
        ],
        [
          'Each durable replace automatically rolls back the other on failure.',
          'Durability applies to an individual acknowledged mutation.',
        ],
      ],
    ],
    'Durability protects committed changes; transaction atomicity and retry handling address a different, cross-document problem.',
    [
      'https://docs.couchbase.com/python-sdk/4.3/howtos/distributed-acid-transactions-from-the-sdk.html',
    ],
  ),
];
