import { question } from './cb130py-exam-2-question';

const server = 'https://docs.couchbase.com/server/7.6';
const sdk = 'https://docs.couchbase.com/python-sdk/4.3';
const cloud = 'https://docs.couchbase.com/cloud';
const kv = `${sdk}/howtos/kv-operations.html`;
const sql = `${server}/n1ql/n1ql-language-reference`;
const subdoc = `${sdk}/howtos/subdocument-operations.html`;

export const cb130pyExam2Part2 = [
  question(
    21,
    'couchbase-overview',
    ['vbuckets', 'distribution'],
    'A designer prefixes all invoice keys with invoice::. Does that prefix by itself put all invoices on the same Data node?',
    [
      ['C'],
      [
        ['Yes, text before :: is the routing key.', 'The separator is an application convention.'],
        [
          'Yes, documents in one collection always share a node.',
          'Collections can span many partitions and nodes.',
        ],
        [
          'No, placement uses a hash of the key to identify a vBucket.',
          'A common text prefix is not a placement rule.',
        ],
        [
          'No, placement is determined by the first indexed field.',
          'Secondary indexes are unrelated to KV key partitioning.',
        ],
      ],
    ],
    'A semantic prefix helps people and code identify keys; it does not create physical locality.',
    [`${server}/learn/buckets-memory-and-storage/vbuckets.html`],
  ),
  question(
    22,
    'couchbase-overview',
    ['services', 'analytics'],
    'A cluster offers the classic Analytics Service. A team wants long-running analytical joins and aggregations isolated from operational Query workloads. Which service is designed for that purpose?',
    [
      ['B'],
      [
        ['Eventing', 'Eventing runs functions in response to changes or timers.'],
        ['Analytics', 'Analytics is designed for complex analytical workloads.'],
        ['Search', 'Search specializes in search indexes and ranked retrieval.'],
        ['Data', 'The Data Service primarily owns and serves operational documents.'],
      ],
    ],
    'Use analytical processing capacity for large exploratory queries when isolation from operational requests is needed.',
    [`${server}/learn/services-and-indexes/services/services.html`],
  ),
  question(
    23,
    'couchbase-overview',
    ['document-key', 'mutability'],
    'A profile uses a member’s email as its KV key. The email will change but the profile needs a stable address. Which model avoids moving the document on each email change?',
    [
      ['D'],
      [
        ['Set a longer expiry on the email key.', 'TTL affects lifetime, not identity.'],
        [
          'Rename the key by replacing the email body field.',
          'Replacing content does not rename its document key.',
        ],
        [
          'Store the same email twice in the document body.',
          'Duplicating the attribute does not change the key design.',
        ],
        [
          'Use a stable member ID as key and store email as a mutable field.',
          'Email can change while the KV address remains the same.',
        ],
      ],
    ],
    'Choose identity separately from mutable lookup attributes. An index can support searches by email.',
    [`${server}/learn/data/document-data-model.html`],
  ),
  question(
    24,
    'couchbase-overview',
    ['services', 'eventing'],
    'A team wants server-side JavaScript to update a summary in response to document mutations without running a polling worker. Which Couchbase service provides this execution model?',
    [
      ['A'],
      [
        ['Eventing', 'Eventing functions can react to document changes.'],
        ['Index', 'Index maintains access structures, not application handlers.'],
        ['Query', 'Executing a statement is not subscribing a function to mutations.'],
        ['Search', 'Search builds and queries search indexes.'],
      ],
    ],
    'Eventing is the reactive service; indexing or querying changes how data is accessed, not how application callbacks run.',
    [`${server}/learn/services-and-indexes/services/services.html`],
  ),
  question(
    25,
    'capella-setup',
    ['network-access', 'troubleshooting'],
    'A laptop connected yesterday using a time-limited Capella allowed-IP entry. Its public IP is unchanged. The entry now shows expired and the SDK cannot reach the public endpoint. What should the administrator change?',
    [
      ['B'],
      [
        [
          'Rotate the database password only.',
          'A new password cannot open a blocked network path.',
        ],
        [
          'Renew or replace the allowed-IP entry for the laptop’s public IP.',
          'The expired rule no longer grants that source network access.',
        ],
        [
          'Recreate the inventory collection.',
          'Collections are accessed only after a connection is established.',
        ],
        [
          'Increase the SDK result batch size.',
          'Result batching has no effect on network admission.',
        ],
      ],
    ],
    'A public connection requires an active network rule independently of working credentials.',
    [`${cloud}/get-started/connect.html`],
  ),
  question(
    26,
    'capella-setup',
    ['database-access', 'scope'],
    'A support application must read all current and future collections in the support scope but none in the payroll scope of the same bucket. Where should its read permission be scoped?',
    [
      ['D'],
      [
        ['On the entire bucket.', 'That would include payroll.'],
        ['On one current support collection only.', 'That excludes other support collections.'],
        ['On the allowlisted IP address.', 'An IP rule cannot select data namespaces.'],
        [
          'On the support scope.',
          'Scope-level access covers its collections without granting sibling-scope access.',
        ],
      ],
    ],
    'Choose the narrowest common namespace whose descendants match the workload.',
    [`${cloud}/clusters/manage-database-users.html`],
  ),
  question(
    27,
    'capella-setup',
    ['bucket', 'replicas'],
    'A developer wants two replicas per active partition in a bucket. What is the minimum number of distinct Data nodes needed to place the active and both replicas on different nodes?',
    [
      ['A'],
      [
        ['Three', 'One active plus two distinct replica placements requires three Data nodes.'],
        ['Two', 'That leaves no third node for the second replica.'],
        [
          'One Data node and two Query-only nodes',
          'Query-only nodes do not host the bucket data partitions.',
        ],
        ['Four Data nodes', 'A fourth is not necessary for the stated placement.'],
      ],
    ],
    'Count the active copy in addition to the configured replicas and count only nodes that host data.',
    [`${server}/learn/buckets-memory-and-storage/vbuckets.html`],
  ),
  question(
    28,
    'capella-setup',
    ['collections', 'namespace'],
    'Two scopes, east and west, both have an orders collection. A migration is dropping east.orders. Which outcome should the team expect?',
    [
      ['C'],
      [
        [
          'Both orders collections are dropped because names match.',
          'Collection names are resolved inside a parent scope.',
        ],
        [
          'All of east is dropped, including sibling collections.',
          'Dropping a collection is narrower than dropping a scope.',
        ],
        [
          'The east collection and its data are removed; west.orders remains.',
          'The operation targets one fully qualified collection.',
        ],
        [
          'Only documents that also exist in west are removed.',
          'Dropping a collection does not compare keys across scopes.',
        ],
      ],
    ],
    'Always qualify destructive namespace operations: similarly named collections in different scopes are independent.',
    [`${server}/learn/data/scopes-and-collections.html`],
  ),
  question(
    29,
    'python-sdk',
    ['results', 'metadata'],
    'A Python get returns a GetResult for a JSON object. Which two pieces of information are available directly from that result? Choose two.',
    [
      ['B', 'E'],
      [
        ['The SQL++ index chosen for the get.', 'A key-value get does not use a SQL++ plan.'],
        ['The version token in result.cas.', 'GetResult exposes the document CAS.'],
        [
          'The passwords of roles permitted to read the object.',
          'Authentication secrets are not returned with data.',
        ],
        [
          'All previous revisions of the document.',
          'A normal get returns the current version, not a revision log.',
        ],
        [
          'The decoded JSON object via result.content_as[dict].',
          'The content accessor decodes the body in the requested representation.',
        ],
      ],
    ],
    'The SDK separates content from metadata; CAS and body can come from the same successful read.',
    [kv],
  ),
  question(
    30,
    'python-sdk',
    ['asyncio', 'acouchbase'],
    'An asyncio request handler uses the asynchronous Python SDK collection and needs a document before building its response. How should it consume the get operation?',
    [
      ['A'],
      [
        [
          'Use result = await collection.get(key).',
          'Await yields control while the asynchronous request is in flight.',
        ],
        [
          'Read collection.get(key).content_as[dict] before awaiting.',
          'The pending operation is not a completed GetResult.',
        ],
        [
          'Call time.sleep until the key is returned.',
          'Blocking sleep does not await or retrieve the operation result.',
        ],
        [
          'Start a fresh asyncio.run for each get inside the running loop.',
          'A nested event loop runner is not the appropriate way to await the SDK.',
        ],
      ],
    ],
    'Use acouchbase with normal asyncio await semantics for asynchronous KV operations.',
    [`${sdk}/howtos/concurrent-async-apis.html`],
  ),
  question(
    31,
    'python-sdk',
    ['query', 'scope'],
    'Python has a Scope object for crm.live. A query should resolve the unqualified collection name contacts relative to that scope without setting query_context manually. Which entry point fits?',
    [
      ['C'],
      [
        ['collection.get("contacts")', 'This addresses a document with that key.'],
        [
          'bucket.default_collection().get("contacts")',
          'The default collection does not run scoped statements.',
        ],
        [
          'scope.query("SELECT ... FROM contacts")',
          'A scope-level query supplies its bucket and scope as query context.',
        ],
        [
          'cluster.query("SELECT ... FROM contacts") with no context',
          'A cluster call does not infer context from an unrelated Scope object.',
        ],
      ],
    ],
    'The object on which query is called can supply namespace resolution for unqualified references.',
    [`${sdk}/howtos/n1ql-queries-with-sdk.html`],
  ),
  question(
    32,
    'python-sdk',
    ['exceptions', 'duplicates'],
    'An import uses collection.insert and wants to count duplicate keys while surfacing all other failures. Which Python SDK exception specifically identifies that collision?',
    [
      ['D'],
      [
        ['DocumentNotFoundException', 'This indicates an expected key was absent.'],
        ['TimeoutException', 'A timeout does not establish a duplicate.'],
        ['CasMismatchException', 'This indicates an optimistic version check failed.'],
        ['DocumentExistsException', 'Insert reports this when the target key already exists.'],
      ],
    ],
    'Handle the specific insert precondition failure instead of treating every database exception as a duplicate.',
    [kv, `${sdk}/howtos/error-handling.html`],
  ),
  question(
    33,
    'sqlplusplus',
    ['pagination', 'order-by'],
    'An unchanged collection has many orders with identical timestamps. A client pages with LIMIT and OFFSET. Which two choices together define a reproducible order, newest timestamp first? Choose two.',
    [
      ['A', 'D'],
      [
        ['Sort first by createdAt descending.', 'This orders distinct timestamps as required.'],
        ['Remove ORDER BY so index order decides.', 'Unspecified output order is not a contract.'],
        [
          'Increase OFFSET by a random amount on each page.',
          'Offsets do not establish row ordering.',
        ],
        [
          'Add the unique document key as a second sort key.',
          'A unique tie-breaker fixes the order within equal timestamps.',
        ],
        ['Use DISTINCT on createdAt alone.', 'This loses orders sharing a timestamp.'],
      ],
    ],
    'Pagination over an unchanged dataset is reproducible with a total sort order, not merely a timestamp that can tie.',
    [`${sql}/orderby.html`],
  ),
  question(
    34,
    'sqlplusplus',
    ['indexes', 'explain'],
    'An analyst suspects an orders query is scanning a primary index instead of idx_status. Which statement inspects the chosen plan without returning the actual matching orders?',
    [
      ['B'],
      [
        [
          'CREATE INDEX idx_status ...',
          'Creating an index does not show whether the optimizer selected it.',
        ],
        ['EXPLAIN SELECT ...', 'EXPLAIN returns the planned operators, including index scans.'],
        ['SELECT COUNT(*) ...', 'This executes an aggregate, potentially with a different plan.'],
        [
          'DROP PRIMARY INDEX ...',
          'Dropping a structure changes the environment instead of inspecting the plan.',
        ],
      ],
    ],
    'Inspect the plan before changing indexes. Look for the index name on the scan operator.',
    [`${sql}/explain.html`],
  ),
  question(
    35,
    'sqlplusplus',
    ['null', 'missing'],
    'A report must include zero-valued prices but exclude both missing prices and explicit nulls. Which SQL++ condition expresses this requirement directly?',
    [
      ['C'],
      [
        ['price IS MISSING', 'This selects only omitted fields.'],
        ['price > 0', 'This drops zero and negative values.'],
        ['price IS VALUED', 'VALUED excludes NULL and MISSING without excluding zero.'],
        ['price IS NOT MISSING', 'An explicitly null field is present and would pass.'],
      ],
    ],
    'Presence and meaningful value are distinct checks in SQL++; IS VALUED combines the relevant exclusions.',
    [`${sql}/comparisonops.html`],
  ),
  question(
    36,
    'sqlplusplus',
    ['use-keys', 'metadata'],
    'A SQL++ statement must project selected fields from documents with IDs b::7 and b::9. The document body has no key field. Which FROM modifier targets those exact IDs?',
    [
      ['A'],
      [
        ['USE KEYS ["b::7","b::9"]', 'USE KEYS supplies the document keys to the keyspace access.'],
        ['USE INDEX (b::7, b::9)', 'Index names do not specify document keys.'],
        ['LIMIT 2', 'A row limit does not identify which two documents to read.'],
        ['ORDER BY key', 'Ordering cannot create or filter a missing body key.'],
      ],
    ],
    'USE KEYS addresses metadata identities while retaining SQL++ projection capabilities.',
    [`${sql}/hints.html`],
  ),
  question(
    37,
    'advanced-access',
    ['subdocument', 'lookup-in'],
    'A shipping label needs name and zip from one large profile. Which two statements about fetching both with a single lookup_in request are true? Choose two.',
    [
      ['C', 'E'],
      [
        [
          'The lookup acquires a write lock until the label is printed.',
          'An ordinary subdocument lookup is not a lock operation.',
        ],
        ['The request may combine paths from two document keys.', 'One lookup_in targets one key.'],
        [
          'Each requested path can be retrieved by its specification index.',
          'Result positions correspond to the submitted specifications.',
        ],
        [
          'The call rewrites the selected paths on the server.',
          'Lookup specifications do not mutate the document body.',
        ],
        [
          'Unrequested large fields need not be returned.',
          'Only the requested path results must travel to the client.',
        ],
      ],
    ],
    'A multi-path lookup acts on one document and exposes separate results without transferring the full body.',
    [subdoc],
  ),
  question(
    38,
    'advanced-access',
    ['subdocument', 'create-parents'],
    'The existing document is {}. A worker wants to upsert prefs.display.theme in a single subdocument operation. Which option allows missing intermediate objects to be created?',
    [
      ['D'],
      [
        [
          'A stronger durability level',
          'Acknowledgment requirements do not affect path traversal.',
        ],
        ['A longer document expiry', 'Expiration does not create nested objects.'],
        [
          'A query context of prefs.display',
          'Query namespace resolution is unrelated to KV paths.',
        ],
        [
          'create_parents=True on the subdocument upsert specification',
          'This permits missing intermediate path components to be created.',
        ],
      ],
    ],
    'Creating the final field and creating its parent objects are different behaviors; request parent creation when needed.',
    [subdoc],
  ),
  question(
    39,
    'advanced-access',
    ['counters', 'initial-value'],
    'A Python binary counter does not exist. An increment request specifies initial=100 and delta=4. It succeeds, and then a second identical increment succeeds. What values are returned in order?',
    [
      ['B'],
      [
        ['104 then 108', 'Creation stores the initial value without adding the delta.'],
        [
          '100 then 104',
          'The initial value is used on creation; delta applies to the existing counter.',
        ],
        ['100 then 100', 'Initial is not reapplied when the key exists.'],
        ['4 then 8', 'The initial value is not ignored on creation.'],
      ],
    ],
    'Counter initialization and incrementing an existing counter are different execution paths.',
    [kv],
  ),
  question(
    40,
    'advanced-access',
    ['locking', 'unlock'],
    'A worker calls get_and_lock, then decides no change is needed. It still has the lock result and wants other writers to proceed immediately. What should it do?',
    [
      ['C'],
      [
        [
          'Remove the document.',
          'Deletion is not an appropriate way to release an unchanged item.',
        ],
        ['Issue a plain get.', 'Reading a locked item does not release the lock.'],
        [
          'Call unlock with the key and lock result’s CAS.',
          'The lock token authorizes explicit release without rewriting content.',
        ],
        [
          'Change the bucket replica count.',
          'Replica topology is unrelated to releasing a document lock.',
        ],
      ],
    ],
    'Use the CAS from the lock acquisition to release it early when no mutation is required.',
    [`${sdk}/howtos/concurrent-document-mutations.html`],
  ),
];
