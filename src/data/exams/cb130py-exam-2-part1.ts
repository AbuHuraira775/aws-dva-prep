import { question } from './cb130py-exam-2-question';

const server = 'https://docs.couchbase.com/server/7.6';
const sdk = 'https://docs.couchbase.com/python-sdk/4.3';
const cloud = 'https://docs.couchbase.com/cloud';
const model = `${server}/learn/data/document-data-model.html`;
const kv = `${sdk}/howtos/kv-operations.html`;
const subdoc = `${sdk}/howtos/subdocument-operations.html`;
const sql = `${server}/n1ql/n1ql-language-reference`;

export const cb130pyExam2Part1 = [
  question(
    1,
    'couchbase-overview',
    ['document-model', 'references'],
    'A thousand course pages display the current name of the same instructor. Renaming the instructor should change one record, and an extra lookup is acceptable. What should the pages store?',
    [
      ['B'],
      [
        [
          'A complete instructor profile on each page.',
          'Each embedded copy would need to be updated.',
        ],
        [
          'The key of a shared instructor document.',
          'A lookup resolves the same current profile from every course.',
        ],
        [
          'The instructor name as the course document key.',
          'Several courses would collide and a rename would change identity.',
        ],
        [
          'An instructor-name index instead of any link.',
          'An index does not establish which instructor teaches a course.',
        ],
      ],
    ],
    'Reference independently updated entities; embed values when keeping a local copy is intentional.',
    [model],
  ),
  question(
    2,
    'couchbase-overview',
    ['document-key', 'metadata'],
    'A document is inserted under key order::71 with body {"id":"legacy-19"}. Which value must a direct KV removal use to remove this item?',
    [
      ['D'],
      [
        ['legacy-19', 'A body field named id is ordinary application data.'],
        ['71', 'KV does not strip application-defined prefixes.'],
        ['id', 'The name of a body property does not identify a KV item.'],
        ['order::71', 'This is the key used to store the document.'],
      ],
    ],
    'The KV key is metadata outside the JSON body. It need not match any field in the body.',
    [kv],
  ),
  question(
    3,
    'couchbase-overview',
    ['replication', 'backup'],
    'A valid remove operation accidentally deletes an invoice. Why is adding another intra-cluster replica not a substitute for keeping a backup taken before the deletion?',
    [
      ['A'],
      [
        [
          'Replication propagates the deletion too.',
          'A replica tracks changes to the active partition, including removals.',
        ],
        ['Replicas store secondary indexes only.', 'Data replicas contain document data.'],
        ['Replica documents have different keys.', 'Replication preserves document identity.'],
        ['A removal always disables replication.', 'Deletion is a normal replicated mutation.'],
      ],
    ],
    'Replicas support availability of current state. Recovering a previous state requires a suitable recovery copy.',
    [`${server}/learn/clusters-and-availability/intra-cluster-replication.html`],
  ),
  question(
    4,
    'couchbase-overview',
    ['embedding', 'atomicity'],
    'A team is considering embedding a set of checklist items inside a task. Which two observations favor embedding? Choose two.',
    [
      ['A', 'E'],
      [
        [
          'The list is small, bounded, and normally read with the task.',
          'The read pattern fits one document without unbounded growth.',
        ],
        [
          'Items must be shared independently among thousands of unrelated tasks.',
          'Independently shared entities often favor references.',
        ],
        [
          'The application appends items forever without archiving.',
          'Unbounded growth argues against one document.',
        ],
        [
          'Each item has an independent lifecycle and is rarely read with the task.',
          'This reduces the benefit of co-location.',
        ],
        [
          'Task status and checklist changes must be written atomically in one KV mutation.',
          'Combining them places the change inside one document boundary.',
        ],
      ],
    ],
    'Choose boundaries using access patterns, expected growth, and the fields that must change together.',
    [model],
  ),
  question(
    5,
    'capella-setup',
    ['network-access', 'allowed-ips'],
    'A service connects to Capella over the public internet through a NAT gateway with a fixed egress address. Which address should its team allow for that service?',
    [
      ['C'],
      [
        ['The container loopback address.', 'Loopback traffic does not leave the container host.'],
        ['The Capella endpoint IP as the client source.', 'That endpoint is the destination.'],
        [
          'The public egress IP of the NAT gateway.',
          'Capella receives the connection from that translated source.',
        ],
        ['The private pod IP behind NAT.', 'NAT replaces this address on outbound traffic.'],
      ],
    ],
    'Authorize the source address visible to the public endpoint, not the pre-translation address.',
    [`${cloud}/get-started/connect.html`],
  ),
  question(
    6,
    'capella-setup',
    ['credentials', 'authentication'],
    'A developer can sign in to the Capella management UI using company SSO. A new Python service needs a database username and password. What should the project administrator provision?',
    [
      ['A'],
      [
        [
          'A cluster database credential with the required data access.',
          'Database credentials authenticate SDK operations.',
        ],
        ['The developer’s SSO browser cookie.', 'A UI session is not an SDK database credential.'],
        [
          'An organization invitation URL.',
          'An invitation grants membership, not database authentication.',
        ],
        [
          'A management API key as the database password.',
          'Management API authentication is separate from the data connection.',
        ],
      ],
    ],
    'Capella management identities and cluster data credentials serve different interfaces.',
    [`${cloud}/clusters/manage-database-users.html`],
  ),
  question(
    7,
    'capella-setup',
    ['collections', 'provisioning'],
    'A fresh bucket contains only its defaults. The application must store sessions at app.identity.sessions. Which provisioning sequence creates that destination?',
    [
      ['D'],
      [
        ['Create bucket sessions under bucket app.', 'Buckets cannot be nested.'],
        [
          'Create collection identity, then scope sessions beneath it.',
          'The parent of a collection is a scope, not the reverse.',
        ],
        [
          'Create an index named identity.sessions on the default collection.',
          'An index is not a storage namespace.',
        ],
        [
          'Create scope identity in app, then collection sessions in identity.',
          'This builds the requested bucket.scope.collection path.',
        ],
      ],
    ],
    'The three path components are distinct namespaces; a dotted index or document key does not create them.',
    [`${server}/learn/data/scopes-and-collections.html`],
  ),
  question(
    8,
    'capella-setup',
    ['cbimport', 'document-keys'],
    'A supplier sends one JSON array containing all product objects, each with a unique, stable sku. Which two cbimport json settings make reimports address the same product keys? Choose two.',
    [
      ['B', 'D'],
      [
        ['Use the lines format.', 'The input is one array, not one object per line.'],
        ['Use the list format.', 'List format accepts a JSON array of document objects.'],
        ['Generate a fresh UUID on each import.', 'The resulting keys would not be stable.'],
        [
          'Use %sku% as the key generation expression.',
          'This uses each object’s stable sku value.',
        ],
        ['Set the bucket name to sku.', 'Changing the destination bucket does not derive keys.'],
      ],
    ],
    'The parser format describes the file; the key expression independently determines document identity.',
    [`${server}/tools/cbimport-json.html`],
  ),
  question(
    9,
    'python-sdk',
    ['replace', 'missing-key'],
    'An edit form must never recreate a customer deleted after the form was opened. Which ordinary KV write enforces the existence requirement at mutation time?',
    [
      ['B'],
      [
        ['upsert', 'Upsert can create a missing key.'],
        ['replace', 'Replace fails when the key is absent.'],
        ['insert', 'Insert requires the opposite condition: a missing key.'],
        ['exists followed by upsert', 'A deletion can occur between the check and the write.'],
      ],
    ],
    'Replace enforces existence in the operation itself. Add CAS separately if stale versions must also be rejected.',
    [kv],
  ),
  question(
    10,
    'python-sdk',
    ['expiry', 'touch'],
    'A session heartbeat knows the key of an existing document and should extend its expiry without reading or rewriting its JSON. Which collection method fits?',
    [
      ['C'],
      [
        ['get', 'A normal get does not extend expiry.'],
        ['replace', 'Replace supplies a new document body.'],
        ['touch', 'Touch sets expiry on an existing key without returning its body.'],
        ['exists', 'An existence check does not change TTL.'],
      ],
    ],
    'Use touch when only the expiration deadline changes; get_and_touch also returns content.',
    [kv],
  ),
  question(
    11,
    'python-sdk',
    ['connections', 'resource-management'],
    'A single-threaded Python worker processes thousands of records sequentially against the same cluster. It opens and closes a Cluster for every record. What change avoids repeated bootstrapping?',
    [
      ['A'],
      [
        [
          'Reuse a Cluster and collection handle for the worker lifetime.',
          'These handles can serve successive operations without reconnecting each time.',
        ],
        ['Open a second Cluster for each read.', 'This adds more connections.'],
        [
          'Create a separate database credential per record.',
          'Credentials do not cache cluster topology.',
        ],
        [
          'Replace direct gets with SQL++ statements on new Cluster instances.',
          'This still bootstraps a new client per record.',
        ],
      ],
    ],
    'Manage client lifetime around the process or worker, then release the connection at shutdown.',
    [`${sdk}/howtos/managing-connections.html`],
  ),
  question(
    12,
    'python-sdk',
    ['queries', 'positional-parameters'],
    'A Python query uses `WHERE city = $1 AND country = $2`. Which QueryOptions argument binds Paris and France in that order?',
    [
      ['D'],
      [
        [
          'named_parameters={"city":"Paris","country":"France"}',
          'The statement has ordinal placeholders, not named city and country placeholders.',
        ],
        [
          'positional_parameters=["France","Paris"]',
          'This reverses the meanings of the parameters.',
        ],
        [
          'query_context="Paris.France"',
          'A query context resolves namespaces, not predicate values.',
        ],
        [
          'positional_parameters=["Paris","France"]',
          'The first list entry corresponds to $1 and the second to $2.',
        ],
      ],
    ],
    'Positional bindings follow placeholder ordinal, independent of JSON field names.',
    [`${sdk}/howtos/n1ql-queries-with-sdk.html`],
  ),
  question(
    13,
    'sqlplusplus',
    ['select-raw', 'projection'],
    'A dropdown consumes a list of strings like ["Oslo","Lima"], not objects like [{"city":"Oslo"}]. Every office has a city string. Which query returns the required row shape?',
    [
      ['C'],
      [
        ['SELECT o.city AS name FROM offices o', 'The alias still wraps the value in an object.'],
        ['SELECT o.* FROM offices o', 'This projects all office fields.'],
        ['SELECT RAW o.city FROM offices o', 'RAW emits the field value as the row.'],
        ['SELECT o FROM offices o', 'This returns a named object containing the office.'],
      ],
    ],
    'RAW changes the projection shape; changing a field alias does not remove its wrapper.',
    [`${sql}/selectclause.html`],
  ),
  question(
    14,
    'sqlplusplus',
    ['aggregates', 'null'],
    'A collection has four documents: their score fields are 0, 5, null, and absent. With no filter, what do COUNT(*) and COUNT(score) return, respectively?',
    [
      ['A'],
      [
        ['4 and 2', 'All rows count for star, but only 0 and 5 are non-null, non-missing values.'],
        ['4 and 3', 'Explicit null does not count in COUNT(score).'],
        ['3 and 2', 'A missing property does not eliminate the document from COUNT(*).'],
        ['4 and 1', 'Numeric zero is still a value for COUNT.'],
      ],
    ],
    'COUNT(*) counts input rows. COUNT(expression) ignores NULL and MISSING, not zero.',
    [`${sql}/aggregatefun.html`],
  ),
  question(
    15,
    'sqlplusplus',
    ['group-by', 'having'],
    'An analyst groups orders by store and wants only stores with more than ten qualifying orders. Which clause filters the groups after aggregation?',
    [
      ['B'],
      [
        ['WHERE COUNT(*) > 10', 'WHERE filters input rows before grouping.'],
        ['HAVING COUNT(*) > 10', 'HAVING applies the aggregate condition to formed groups.'],
        ['LIMIT 10', 'LIMIT caps the number of output rows.'],
        ['ORDER BY COUNT(*) DESC', 'Sorting groups does not filter them.'],
      ],
    ],
    'Use WHERE for order-level qualifications and HAVING for conditions on the resulting groups.',
    [`${sql}/groupby.html`],
  ),
  question(
    16,
    'sqlplusplus',
    ['unnest', 'arrays'],
    'An order has lines [{"qty":2},{"qty":7}]. The report needs one result row per line with its quantity. Which FROM operation exposes those entries as separate bindings?',
    [
      ['D'],
      [
        ['GROUP BY o.lines', 'Grouping the array does not expand its elements.'],
        ['ORDER BY o.lines', 'Sorting leaves the row cardinality unchanged.'],
        ['SELECT DISTINCT o.lines', 'This deduplicates whole projected arrays.'],
        [
          'FROM orders o UNNEST o.lines AS line',
          'UNNEST produces a binding for each line in the array.',
        ],
      ],
    ],
    'Once unnested, line.qty refers to one line, not the order’s entire array.',
    [`${sql}/unnest.html`],
  ),
  question(
    17,
    'advanced-access',
    ['subdocument', 'path-exists'],
    'A migration should initialize prefs.theme only when the field does not exist. The document and prefs object already exist. Which subdocument specification enforces that rule?',
    [
      ['A'],
      [
        ['SD.insert("prefs.theme", "light")', 'Path insert fails if the target already exists.'],
        ['SD.upsert("prefs.theme", "light")', 'Upsert can overwrite an existing preference.'],
        ['SD.replace("prefs.theme", "light")', 'Replace requires the field to exist.'],
        ['SD.remove("prefs.theme")', 'Remove deletes a value instead of initializing it.'],
      ],
    ],
    'Document existence and path existence are separate: a mutate_in on an existing document can conditionally create a path.',
    [subdoc],
  ),
  question(
    18,
    'advanced-access',
    ['subdocument', 'arrays'],
    'A log document contains `events: ["created"]`. Two workers each add one new string and neither should replace the other worker’s addition. Which write directly adds an element at the end?',
    [
      ['C'],
      [
        ['Replace events with a new one-element array.', 'Replacement discards all prior entries.'],
        [
          'Read events and unconditionally replace the full document.',
          'Concurrent replacements may overwrite one another.',
        ],
        [
          'Use a mutate_in array_append specification on events.',
          'Append mutates the current array atomically on the server.',
        ],
        [
          'Use a subdocument insert on the path events.',
          'That path already exists; path insert does not append.',
        ],
      ],
    ],
    'An atomic append targets the array, avoiding a client-side read/modify/write race.',
    [subdoc],
  ),
  question(
    19,
    'advanced-access',
    ['transactions', 'atomicity'],
    'A transfer must debit one wallet document and credit another. If the second update fails, neither change may commit. Which mechanism supplies this boundary?',
    [
      ['D'],
      [
        [
          'A majority-durable write to each wallet.',
          'Durability of individual writes does not group commits.',
        ],
        [
          'Two mutate_in calls on different keys.',
          'Each call is atomic only within its target document.',
        ],
        ['The same expiry on both wallets.', 'Matching TTLs do not couple mutations.'],
        [
          'A multi-document transaction covering both wallet changes.',
          'The transfer can commit or abort as one logical operation.',
        ],
      ],
    ],
    'Atomicity across keys requires a transactional boundary, not a stronger acknowledgment level on independent writes.',
    [`${sdk}/howtos/distributed-acid-transactions-from-the-sdk.html`],
  ),
  question(
    20,
    'advanced-access',
    ['durability', 'persistence'],
    'A persistent bucket has one active and two replicas. A majority must receive the mutation, and the active copy must persist it to disk before success; disk persistence on a majority is not required. What is the weakest matching level?',
    [
      ['B'],
      [
        ['Majority', 'Majority alone does not require active-side disk persistence.'],
        [
          'MajorityAndPersistToActive',
          'This adds active-side persistence to majority replication.',
        ],
        ['PersistToMajority', 'This requires persistence on more copies than requested.'],
        ['No durability requirement', 'A normal acknowledgment lacks both requested guarantees.'],
      ],
    ],
    'Select the lowest durability level that satisfies both the replication and persistence conditions.',
    [`${server}/learn/data/durability.html`],
  ),
];
