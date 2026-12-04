import { question } from './cb130py-exam-1-question';

const server = 'https://docs.couchbase.com/server/7.6';
const sdk = 'https://docs.couchbase.com/python-sdk/4.3';
const capella = 'https://docs.couchbase.com/cloud';

export const cb130pyExam1Part1 = [
  question(
    1,
    'couchbase-overview',
    ['json', 'schema'],
    'A catalog stores books and bicycles in one collection. Only books have an ISBN. What does Couchbase require before the application can save a book with this new field?',
    [
      ['C'],
      [
        [
          'Add a nullable ISBN column to the collection.',
          'Collections do not define a fixed set of columns.',
        ],
        [
          'Create an index on ISBN before inserting the book.',
          'Indexes support access patterns; they do not declare permitted fields.',
        ],
        [
          'No collection schema change; include ISBN in the book document.',
          'Documents in a collection can have different sets of JSON fields.',
        ],
        [
          'Set ISBN to null on each bicycle first.',
          'Missing fields are valid and need not be backfilled.',
        ],
      ],
    ],
    'A document describes its own fields. An application can still validate its own schema, but changing one document shape does not require migrating every document.',
    [`${server}/learn/data/data.html`],
  ),
  question(
    2,
    'couchbase-overview',
    ['kv', 'document-id'],
    'A boarding pass contains the exact document key for a reservation. The gate app needs the entire reservation and is already connected to the right collection. Which read needs neither a query nor an index scan?',
    [
      ['B'],
      [
        [
          'Search for the passenger name.',
          'This searches document content and may match several reservations.',
        ],
        [
          'Get the reservation by its document key.',
          'A key-value get addresses the document directly within its collection.',
        ],
        [
          'Build a secondary index on the reservation number and scan it.',
          'An index scan adds an unnecessary step when the key is known.',
        ],
        [
          'List every document and compare its ID locally.',
          'This reads unrelated documents instead of addressing the reservation.',
        ],
      ],
    ],
    'Use the KV interface for a known key. Use a query or search when you need to discover matching documents from their contents.',
    [`${sdk}/howtos/kv-operations.html`],
  ),
  question(
    3,
    'couchbase-overview',
    ['services', 'index'],
    'A cluster runs both Query and Index services. Which responsibility belongs to the Index Service?',
    [
      ['D'],
      [
        [
          'Parse a SQL++ SELECT statement and choose its execution plan.',
          'The Query Service plans SQL++ statements.',
        ],
        [
          'Serve application KV get requests for active documents.',
          'The Data Service handles direct KV access.',
        ],
        [
          'Execute JavaScript functions on document changes.',
          'That is a role of the Eventing Service.',
        ],
        [
          'Maintain global secondary indexes and serve index scans.',
          'The Index Service maintains the structures that Query can scan.',
        ],
      ],
    ],
    'Executing a query and maintaining its secondary indexes are separate jobs. The Query Service can request scans from the Index Service.',
    [`${server}/learn/services-and-indexes/services/services.html`],
  ),
  question(
    4,
    'couchbase-overview',
    ['document-model', 'embedding'],
    'A purchase receipt must preserve the shipping address as it was at checkout. The address is small and always displayed with the receipt. Which model best meets those requirements in a single document read?',
    [
      ['A'],
      [
        [
          'Embed a snapshot of the shipping address in the receipt.',
          'The snapshot is read with the receipt and is independent of later profile changes.',
        ],
        [
          'Store only the current customer profile ID in the receipt.',
          'A reference requires another lookup and points to potentially changed data.',
        ],
        [
          'Join each receipt to the latest address at display time.',
          'The current address may not be the address used for that shipment.',
        ],
        [
          'Keep the address only in a secondary index on the profile.',
          'An index follows the profile data rather than preserving receipt history.',
        ],
      ],
    ],
    'Choose embedding when related data is read together and should share the lifetime of the parent. Copying an address is intentional when the copy records a historical fact.',
    [`${server}/learn/data/document-data-model.html`],
  ),
  question(
    5,
    'capella-setup',
    ['free-tier', 'connection'],
    'A learner has a running free-tier Capella operational cluster. Its public endpoint is reachable from approved IPs only, and the learner has not configured application access. What TWO changes are needed before a laptop SDK client can read a collection? Choose TWO.',
    [
      ['B', 'E'],
      [
        [
          'Invite the Python script as a Capella organization owner.',
          'Organization membership is for managing Capella, not authenticating SDK connections.',
        ],
        [
          'Allow the public egress IP address used by the laptop.',
          'Capella checks the source IP of a public connection against its allowed list.',
        ],
        [
          'Create a primary index on the target collection.',
          'A direct KV read does not require a query index.',
        ],
        ['Enable bucket flush.', 'Flush is a data-removal feature, not a connectivity setting.'],
        [
          'Create database access credentials with permission to read the collection.',
          'The SDK needs database credentials authorized for the requested resource.',
        ],
      ],
    ],
    'Network access and database authorization are separate. A Capella console login alone satisfies neither requirement for an application connecting to a restricted public endpoint.',
    [`${capella}/get-started/connect.html`],
  ),
  question(
    6,
    'capella-setup',
    ['namespace', 'collections'],
    'In the path `travel.inventory.airports`, travel is a Capella bucket and airports holds the documents. Which description of inventory is correct?',
    [
      ['A'],
      [
        [
          'It is the scope that groups collections within travel.',
          'A scope is the namespace immediately between a bucket and its collections.',
        ],
        [
          'It is a collection nested inside airports.',
          'Collections contain documents, not other collections.',
        ],
        [
          'It is the cluster that contains travel.',
          'The cluster is outside the bucket, not between bucket and collection.',
        ],
        [
          'It is a field required on every airport document.',
          'Namespace components do not impose fields on document bodies.',
        ],
      ],
    ],
    'The data hierarchy is cluster → bucket → scope → collection → document. Collection names only need to be unique within their scope.',
    [`${server}/learn/data/scopes-and-collections.html`],
  ),
  question(
    7,
    'capella-setup',
    ['replicas', 'availability'],
    'A bucket has one replica configured and enough Data nodes for replica placement. For a given active vBucket, what does one replica mean?',
    [
      ['D'],
      [
        [
          'There is one copy in total, the active vBucket.',
          'The replica count excludes the active copy.',
        ],
        [
          'Every Data node stores a full copy of the bucket.',
          'Replication operates on partitions, not a full bucket on every node.',
        ],
        [
          'A daily historical snapshot is retained.',
          'Replica maintenance is not point-in-time backup.',
        ],
        [
          'There is one additional copy of the partition on another Data node.',
          'The active and its replica are placed on separate nodes.',
        ],
      ],
    ],
    'Replicas support availability when an active partition is lost. Because mutations propagate to replicas, they do not replace backups.',
    [`${server}/learn/buckets-memory-and-storage/vbuckets.html`],
  ),
  question(
    8,
    'capella-setup',
    ['cbimport', 'json-lines'],
    'An export file contains one complete JSON object per line, not a JSON array. Each object has a unique sku field. Which cbimport JSON settings load this format and use sku values as document keys?',
    [
      ['C'],
      [
        [
          'Use list format and generate keys from %sku%.',
          'List format expects the objects inside a JSON array.',
        ],
        [
          'Use lines format and generate a fresh UUID for each document.',
          'UUIDs would not preserve the SKU-based key scheme.',
        ],
        [
          'Use lines format and generate keys with the expression %sku%.',
          'Lines format parses one object per line, and %sku% substitutes that field value.',
        ],
        [
          'Use list format and omit any key-generation setting.',
          'An array parser is wrong for this input and does not derive keys from sku.',
        ],
      ],
    ],
    'The JSON input layout and the document key rule are independent import settings. A field in the JSON body does not automatically become the Couchbase key.',
    [`${server}/tools/cbimport-json.html`],
  ),
  question(
    9,
    'python-sdk',
    ['connection', 'tls'],
    'A Python 4.3 client has a Capella operational cluster hostname, database username, and password. Which combination is appropriate for a TLS connection?',
    [
      ['B'],
      [
        [
          'An https:// connection string passed to collection.get().',
          'A KV get takes a document key, not an HTTPS connection string.',
        ],
        [
          'A couchbases:// connection string and ClusterOptions with a PasswordAuthenticator.',
          'The secure scheme selects TLS and the authenticator supplies database credentials.',
        ],
        [
          'A couchbase:// connection string with the password supplied as the bucket name.',
          'The plain scheme does not select TLS and a bucket name is not an authenticator.',
        ],
        [
          'A Capella console URL passed to PasswordAuthenticator as its only argument.',
          'The console URL is not the SDK endpoint and does not provide database credentials.',
        ],
      ],
    ],
    'Initialize the cluster with its SDK endpoint and database credentials, then obtain bucket, scope, and collection handles from the cluster.',
    [`${sdk}/howtos/managing-connections.html`],
  ),
  question(
    10,
    'python-sdk',
    ['insert', 'exceptions'],
    'A ticket allocator must create `ticket::260` only if no ticket with that ID exists. A duplicate request must leave the existing document untouched. Which operation enforces this without a check-then-write race?',
    [
      ['D'],
      [
        ['upsert(key, body)', 'Upsert overwrites an existing document.'],
        ['replace(key, body)', 'Replace requires the document to exist and changes it.'],
        [
          'get(key) followed by upsert(key, body) if the get reports not found',
          'Another writer can create the key between the two calls.',
        ],
        [
          'insert(key, body)',
          'Insert checks absence as part of the mutation and fails with DocumentExistsException on a duplicate.',
        ],
      ],
    ],
    'Choose the KV operation whose existence precondition matches the requirement. Insert is create-only; upsert is create-or-overwrite.',
    [`${sdk}/howtos/kv-operations.html`],
  ),
  question(
    11,
    'python-sdk',
    ['get', 'deserialization'],
    'A collection stores a JSON object with a `city` field. After `r = collection.get(key)` with the default transcoder, how should Python code access the decoded city?',
    [
      ['A'],
      [
        [
          'r.content_as[dict]["city"]',
          'The GetResult content accessor provides the decoded dictionary.',
        ],
        ['r.cas["city"]', 'CAS is an opaque version token, not document content.'],
        ['r.rows()[0]["city"]', 'rows() is associated with query results, not a KV GetResult.'],
        [
          'collection.get("city").content_as[str]',
          'That requests a different document whose key is literally city.',
        ],
      ],
    ],
    'The document key identifies the value to retrieve. Access the value through GetResult.content_as; metadata such as CAS is available separately.',
    [`${sdk}/howtos/kv-operations.html`],
  ),
  question(
    12,
    'python-sdk',
    ['configuration-profiles', 'timeouts'],
    'A developer in a distant region wants to try the Python SDK 4.3 preset for high-latency development connections. Which option applies that preset before connecting?',
    [
      ['C'],
      [
        [
          'Call cluster.bucket("wan_development").',
          'A bucket name selects data; it does not configure timeouts.',
        ],
        [
          'Set the query scan consistency to REQUEST_PLUS.',
          'Scan consistency controls index freshness rather than network timeout defaults.',
        ],
        [
          'Call options.apply_profile("wan_development") on ClusterOptions.',
          'This profile adjusts SDK settings such as timeouts for WAN development.',
        ],
        [
          'Supply "wan_development" as the database password.',
          'Credentials authenticate the user and do not select SDK profiles.',
        ],
      ],
    ],
    'Apply the profile to the options used for the cluster connection. It can accommodate latency but does not fix a blocked network route or invalid credentials.',
    [`${sdk}/ref/client-settings.html`],
  ),
  question(
    13,
    'sqlplusplus',
    ['n1ql', 'projection'],
    'A developer sees older training labeled N1QL and wants to return just the names of open shops. Which SQL++ statement projects only the name field for matching documents?',
    [
      ['D'],
      [
        [
          'SELECT s.* FROM shops AS s WHERE s.open = TRUE;',
          'The wildcard projects all fields of each matching shop.',
        ],
        [
          'SELECT s.name FROM shops AS s;',
          'It projects the right field but does not filter closed shops.',
        ],
        [
          'SELECT s.open FROM shops AS s WHERE s.name IS NOT MISSING;',
          'This returns a status rather than the name and does not test whether the shop is open.',
        ],
        [
          'SELECT s.name FROM shops AS s WHERE s.open = TRUE;',
          'The projection selects name and the predicate selects open shops.',
        ],
      ],
    ],
    'Couchbase SQL++, formerly called N1QL, uses SELECT for the output and WHERE for filtering JSON documents.',
    [`${server}/n1ql/n1ql-language-reference/selectintro.html`],
  ),
  question(
    14,
    'sqlplusplus',
    ['identifiers', 'backticks'],
    'A bucket is named `field-notes`, its scope is `lab`, and its collection is `samples`. Which FROM expression addresses the collection without treating the hyphen as syntax?',
    [
      ['B'],
      [
        [
          "FROM 'field-notes.lab.samples'",
          'Single quotes form a string literal, not a qualified collection identifier.',
        ],
        [
          'FROM `field-notes`.lab.samples',
          'Backticks escape the bucket identifier, with dots still separating the namespace components.',
        ],
        [
          'FROM `field-notes.lab.samples`',
          'Quoting the entire path makes it a single identifier rather than three components.',
        ],
        [
          'FROM field.notes.lab.samples',
          'Replacing a hyphen with a dot changes the name and the path structure.',
        ],
      ],
    ],
    'Escape individual identifiers that contain special characters or conflict with keywords. Leave the structural separators outside the backticks.',
    [`${server}/n1ql/n1ql-language-reference/identifiers.html`],
  ),
  question(
    15,
    'sqlplusplus',
    ['named-parameters', 'query-options'],
    'A Python query contains `WHERE r.region = $region` and the input string is in variable chosen. Which QueryOptions argument binds the named value correctly?',
    [
      ['A'],
      [
        [
          'named_parameters={"region": chosen}',
          'The dictionary key omits the dollar sign used by the SQL++ placeholder.',
        ],
        [
          'positional_parameters=[chosen]',
          'Positional values correspond to positional placeholders, not the named $region.',
        ],
        [
          'named_parameters={"chosen": "region"}',
          'The parameter name must match region and the bound value must come from the variable.',
        ],
        [
          'query_context=chosen',
          'Query context provides namespace resolution, not predicate values.',
        ],
      ],
    ],
    'Keep the query text fixed and pass changing values as parameters. This avoids quoting data as part of the statement.',
    [`${sdk}/howtos/n1ql-queries-with-sdk.html`],
  ),
  question(
    16,
    'sqlplusplus',
    ['secondary-index', 'explain'],
    'A query filters a large invoices collection on `customerId`. Which TWO actions help build and verify a targeted secondary-index access path? Choose TWO.',
    [
      ['C', 'E'],
      [
        [
          'Create a primary index and assume it is ordered by customerId.',
          'Primary indexes are keyed by document ID, not arbitrary fields.',
        ],
        [
          'Set the KV timeout to the expected query runtime.',
          'A client timeout neither creates an index nor identifies the plan.',
        ],
        [
          'Create a secondary index with customerId as its leading key.',
          'The equality predicate can constrain a scan on that indexed expression.',
        ],
        [
          'Use SELECT * to force a covering index scan.',
          'Selecting every field does not force coverage and commonly requires document fetches.',
        ],
        [
          'Run EXPLAIN on the query and inspect the chosen scan and index.',
          'EXPLAIN shows the access plan the optimizer selects.',
        ],
      ],
    ],
    'Design indexes around predicates, then inspect the plan; merely creating an index does not prove that the optimizer uses it.',
    [
      `${server}/n1ql/n1ql-language-reference/createindex.html`,
      `${server}/n1ql/n1ql-language-reference/explain.html`,
    ],
  ),
  question(
    17,
    'advanced-access',
    ['subdocuments', 'lookup-in'],
    'A profile contains a large activity array. A caller with the profile key needs only the `preferences.locale` value. Which KV operation returns that path without transferring the entire profile?',
    [
      ['B'],
      [
        [
          'get("preferences.locale")',
          'get interprets its argument as a document key, not a path inside another document.',
        ],
        [
          'lookup_in(profile_key, [SD.get("preferences.locale")])',
          'A subdocument lookup reads the specified path inside the keyed document.',
        ],
        [
          'get_and_lock(profile_key, lock_time)',
          'Locking retrieves the document and adds a lock that a read does not require.',
        ],
        [
          'replace(profile_key, {"preferences.locale": None})',
          'Replace writes a new document body instead of reading the path.',
        ],
      ],
    ],
    'SD denotes couchbase.subdocument. Use lookup_in for path reads and mutate_in for path writes, always supplying the document key separately.',
    [`${sdk}/howtos/subdocument-operations.html`],
  ),
  question(
    18,
    'advanced-access',
    ['cas', 'optimistic-locking'],
    'Two clerks read the same stock record and compute new balances. What should each clerk pass with replace so that a later write cannot silently overwrite a change based on the same original version?',
    [
      ['C'],
      [
        [
          'The number of fields in the original body.',
          'Two different document versions can have the same number of fields.',
        ],
        [
          'A CAS value generated from the local timestamp.',
          'CAS is generated by Couchbase; a client timestamp is not its version token.',
        ],
        [
          'The CAS returned by that clerk’s original get.',
          'The replace succeeds only if the stored version still matches the version used for the calculation.',
        ],
        [
          'The document key repeated as a durability option.',
          'The key addresses the document; it does not identify a particular version.',
        ],
      ],
    ],
    'A read does not lock a document. Supplying its CAS to the subsequent mutation turns replace into a conditional update.',
    [`${sdk}/howtos/concurrent-document-mutations.html`],
  ),
  question(
    19,
    'advanced-access',
    ['durability', 'majority'],
    'A write must be acknowledged in memory by a majority of the active and configured replica copies, but the caller does not require a disk-persistence guarantee. Which synchronous durability level specifies exactly that?',
    [
      ['A'],
      [
        [
          'MAJORITY',
          'This requests a memory acknowledgement from a majority without specifying disk persistence.',
        ],
        ['NONE', 'An ordinary acknowledgement does not require a majority.'],
        ['MAJORITY_AND_PERSIST_TO_ACTIVE', 'This also requires persistence on the active node.'],
        ['PERSIST_TO_MAJORITY', 'This additionally requires disk persistence on a majority.'],
      ],
    ],
    'Durability levels express what must happen before success is reported. Replicas being configured does not by itself make every write wait for a majority.',
    [`${sdk}/howtos/kv-operations.html`],
  ),
  question(
    20,
    'advanced-access',
    ['vbuckets', 'routing'],
    'A connected Python client knows a document key and has the current cluster map. How is a normal KV upsert routed?',
    [
      ['D'],
      [
        [
          'It is broadcast to every Data node; the fastest node becomes active.',
          'Active ownership is assigned per vBucket rather than elected per write.',
        ],
        [
          'The Query Service chooses a node from a secondary index.',
          'KV routing does not require SQL++ or a secondary index.',
        ],
        [
          'The JSON field names determine a Search partition.',
          'Document body fields do not choose the KV partition.',
        ],
        [
          'The key maps to a vBucket and the map identifies its active Data node.',
          'The client can route the operation to the owner of the active partition.',
        ],
      ],
    ],
    'Logical partitions separate key placement from physical nodes. After a topology change, updated partition ownership guides the SDK to the right node.',
    [`${server}/learn/buckets-memory-and-storage/vbuckets.html`],
  ),
];
