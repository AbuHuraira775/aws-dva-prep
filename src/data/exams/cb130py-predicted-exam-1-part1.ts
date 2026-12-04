import { question } from './cb130py-predicted-exam-1-question';

export const cb130pyPredictedExam1Part1 = [
  question(
    1,
    'couchbase-overview',
    ['document-boundaries', 'atomicity'],
    'A baggage tracker must never expose a bag location from one scan with the timestamp of a different scan. Both fields are always read together. Which layout makes an ordinary KV replacement sufficient?',
    [
      ['A'],
      [
        [
          'Store the location and timestamp in one document per bag.',
          'Both fields change in the same document mutation.',
        ],
        [
          'Create a composite index over the two documents.',
          'An access path does not define a mutation boundary.',
        ],
        ['Give two documents identical expiry times.', 'Expiry does not couple their writes.'],
        [
          'Use separate collections with the same bag key.',
          'The collection names make these two different documents.',
        ],
      ],
    ],
    'One document is the atomic unit of an ordinary KV mutation. Choose its boundary around values that must change together.',
    ['https://docs.couchbase.com/server/7.6/learn/data/document-data-model.html'],
  ),
  question(
    2,
    'couchbase-overview',
    ['references', 'fanout'],
    'Ten thousand route documents refer to one depot whose phone number changes regularly. Dispatchers must see the current number without rewriting routes. What should the routes contain?',
    [
      ['D'],
      [
        ['The CAS of the depot instead of its key.', 'A version token cannot address the depot.'],
        [
          'An expiry time equal to the contact update interval.',
          'Expiry removes data instead of synchronizing it.',
        ],
        ['A full copy of the depot contact details.', 'Every copy would need to be updated.'],
        [
          'A reference to a single depot document.',
          'Updating that record changes the authoritative value.',
        ],
      ],
    ],
    'References trade an extra lookup or join for a single place to maintain a shared, changing fact.',
    ['https://docs.couchbase.com/server/7.6/learn/data/document-data-model.html'],
  ),
  question(
    3,
    'couchbase-overview',
    ['identity', 'metadata'],
    'An order body has a field called id. A worker replaces its value from 17 to 29 without changing the KV key. Where can the updated document be retrieved?',
    [
      ['B'],
      [
        [
          'Only through SQL++ until the next rebalance.',
          'The mutation does not invalidate KV addressing.',
        ],
        ['At its original KV key.', 'Replacing body fields does not rename a document.'],
        ['At both keys until the index catches up.', 'No key alias was created.'],
        ['Only at key 29.', 'A body property is not used to rekey the document.'],
      ],
    ],
    'The key belongs to document metadata; an application-controlled JSON field named id remains just a field.',
    ['https://docs.couchbase.com/server/7.6/learn/data/data.html'],
  ),
  question(
    4,
    'couchbase-overview',
    ['service-choice', 'change-processing'],
    'A team wants server-side JavaScript to update a derived collection when source documents change, without each Python writer invoking the handler. Which service is designed for this?',
    [
      ['C'],
      [
        ['Query Service alone.', 'Executing a statement is not a subscription to later mutations.'],
        [
          'Search Service.',
          'Its indexing pipeline is for search rather than application callbacks.',
        ],
        ['Eventing Service.', 'Eventing handlers can react to document mutations.'],
        ['Index Service.', 'It maintains indexes, not arbitrary JavaScript handlers.'],
      ],
    ],
    'Eventing supports asynchronous reactions to mutations. It is not a guarantee that a derived write commits atomically with the source.',
    ['https://docs.couchbase.com/server/7.6/learn/services-and-indexes/services/services.html'],
  ),
  question(
    5,
    'capella-setup',
    ['credential-rotation', 'rollout'],
    'Two application versions must overlap during a Capella database credential rotation. Which actions allow a staged switch without intentionally interrupting the old version? Choose TWO.',
    [
      ['A', 'D'],
      [
        [
          'Create a second database credential with the required permissions.',
          'Both versions can authenticate during rollout.',
        ],
        [
          'Delete the old credential before testing the replacement.',
          'Running instances may need to reconnect.',
        ],
        [
          "Give the new version the human project owner's password.",
          'Management identity is not a substitute for application credentials.',
        ],
        [
          'Verify the new deployment before retiring the old credential.',
          'This avoids revoking access from instances that still depend on it.',
        ],
        [
          'Replace the connection string with the console URL.',
          'The console is not the database endpoint.',
        ],
      ],
    ],
    'Rotate independent application credentials in stages. Revoke the old credential once all consumers have moved.',
    ['https://docs.couchbase.com/cloud/clusters/manage-database-users.html'],
  ),
  question(
    6,
    'capella-setup',
    ['network', 'egress'],
    "A CI runner connects to public Capella through a NAT gateway with a fixed public address. Its local address is 10.1.4.7. Which address belongs on the cluster's allowed IP list?",
    [
      ['D'],
      [
        [
          '10.1.4.7 only.',
          'This private address is translated before the connection reaches Capella.',
        ],
        ["The developer's home IP.", 'It is not the egress path for this runner.'],
        [
          "The Capella endpoint's own public address.",
          'The list restricts incoming client sources.',
        ],
        [
          "The gateway's public egress address.",
          'This is the source address visible to the public endpoint.',
        ],
      ],
    ],
    "Determine where the connecting process exits the network. The apparent source may differ from the host's local address.",
    ['https://docs.couchbase.com/cloud/clusters/allow-ip-address.html'],
  ),
  question(
    7,
    'capella-setup',
    ['data-explorer', 'namespaces'],
    'In Capella a developer creates a new scope named billing in an existing bucket. Before inserting invoices into billing.invoices, which namespace resource must exist?',
    [
      ['B'],
      [
        ['A primary index named invoices.', 'An index does not create its target collection.'],
        [
          'An invoices collection inside billing.',
          'Documents live in collections, including inside user-created scopes.',
        ],
        ['A second bucket named billing.', 'Billing is already the chosen scope.'],
        [
          'A document named invoices inside the scope itself.',
          'Scopes cannot hold documents directly.',
        ],
      ],
    ],
    'Creating a scope creates a namespace for collections, not a document destination with an automatically inferred name.',
    ['https://docs.couchbase.com/server/7.6/learn/data/scopes-and-collections.html'],
  ),
  question(
    8,
    'capella-setup',
    ['bucket-expiry', 'retention'],
    'A Capella bucket enforces a positive maximum TTL and its collection inherits that setting. A writer requests a document expiry longer than that maximum. What should the application expect?',
    [
      ['C'],
      [
        [
          'The write implicitly disables the maximum for future writes.',
          'Mutations do not reconfigure the bucket.',
        ],
        ['The whole collection expires at once.', 'Expiry applies to individual documents.'],
        [
          'The effective lifetime is capped by the maximum.',
          'A positive maximum limits per-document expiry.',
        ],
        [
          'The document survives for the requested longer time.',
          'Document options do not override the upper bound.',
        ],
      ],
    ],
    'A maximum TTL is a retention constraint on documents. Inspect inherited expiry settings before promising a longer lifetime.',
    ['https://docs.couchbase.com/cloud/clusters/data-service/manage-buckets.html'],
  ),
  question(
    9,
    'python-sdk',
    ['expiry', 'touch'],
    'A session heartbeat knows the key of a live session. It needs to extend the expiry without reading or rewriting the JSON payload. Which collection operation fits?',
    [
      ['A'],
      [
        ['touch with the new expiry.', 'Touch updates the expiry of an existing document.'],
        ['insert with the original key.', 'Create-only insert fails on the existing session.'],
        ['get without options.', 'An ordinary read does not extend expiry.'],
        ['replace with an empty dictionary.', 'This also replaces the session body.'],
      ],
    ],
    'Use touch when the server should update expiry metadata and the client does not need the value back.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/kv-operations.html'],
  ),
  question(
    10,
    'python-sdk',
    ['exists', 'result'],
    'A dashboard only needs a present/absent indicator for a known collection key. It is not making a later write conditional on this read. Which Python SDK expression returns that indicator?',
    [
      ['B'],
      [
        ['coll.exists(key).content_as[dict]', 'An ExistsResult does not carry the document body.'],
        [
          'coll.exists(key).exists',
          'The result exposes an existence flag without retrieving the body.',
        ],
        ['coll.get(key).cas == key', 'A CAS token is not the document key or an existence flag.'],
        ['coll.insert(key, {}).success', 'Insert would change the dataset if the key were absent.'],
      ],
    ],
    'The existence check describes one instant. It is useful for reporting, not as a race-free reservation.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/kv-operations.html'],
  ),
  question(
    11,
    'python-sdk',
    ['timeouts', 'ambiguity'],
    'A Python process times out waiting for an insert acknowledgement after sending it. Which conclusion is justified by an AmbiguousTimeoutException alone?',
    [
      ['B'],
      [
        [
          'The server definitely discarded the request.',
          'A missing acknowledgement is not proof of failure.',
        ],
        [
          'The client cannot tell whether the insert took effect.',
          'The response may have been lost after the server applied the operation.',
        ],
        [
          'The database credentials have expired.',
          'A timeout does not identify an authentication problem.',
        ],
        [
          'The server definitely committed the insert.',
          'An ambiguous error is not proof of success either.',
        ],
      ],
    ],
    'Reconcile an ambiguous mutation using application identifiers and state before deciding whether to repeat it.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/error-handling.html'],
  ),
  question(
    12,
    'python-sdk',
    ['connection-reuse', 'lifecycle'],
    'A long-lived Python web process connects to the same Capella cluster with the same credentials for every request. Which lifecycle avoids repeated bootstrapping?',
    [
      ['B'],
      [
        [
          'Close the Cluster immediately after obtaining a collection handle.',
          'The handle depends on its underlying cluster connection.',
        ],
        [
          'Keep a Cluster for the process and close it during shutdown.',
          'Reusing the connection allows requests to use existing SDK resources.',
        ],
        [
          'Open and close a Cluster around every KV get.',
          'This repeatedly pays connection setup costs.',
        ],
        [
          'Keep the cluster hostname but reconstruct the Cluster for each row.',
          'Caching a string does not reuse a connection.',
        ],
      ],
    ],
    'Initialize SDK resources for the lifetime of the consuming application rather than using a connection as a one-operation object.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/managing-connections.html'],
  ),
  question(
    13,
    'sqlplusplus',
    ['left-join', 'optional-reference'],
    'Every repair ticket must appear in a report, including unassigned tickets. Only tickets with a matching engineer should show engineer details. Which join preserves this requirement?',
    [
      ['A'],
      [
        [
          'tickets AS t LEFT JOIN engineers AS e ON t.engineerCode = e.code',
          'The left input survives even without a match.',
        ],
        [
          'tickets AS t INNER JOIN engineers AS e ON t.engineerCode = e.code',
          'Unassigned tickets disappear.',
        ],
        [
          'tickets AS t JOIN engineers AS e ON TRUE',
          'This pairs unrelated records and does not model assignment.',
        ],
        [
          'engineers AS e LEFT JOIN tickets AS t ON t.engineerCode = e.code',
          'This preserves engineers rather than tickets.',
        ],
      ],
    ],
    'The preserved side of a left join must be the population the report promises to keep.',
    ['https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/join.html'],
  ),
  question(
    14,
    'sqlplusplus',
    ['join-cardinality', 'duplicates'],
    "A SQL++ inner join matches one parcel's routeCode against route documents. Three route documents have that code. With no grouping, DISTINCT, or other filters, how many rows come from this parcel?",
    [
      ['B'],
      [
        ['Zero.', 'Multiple matches do not invalidate an ordinary join.'],
        ['Three.', 'Each matching pair contributes one row.'],
        ['One.', 'A join key is not necessarily unique.'],
        ['Four.', 'An inner join adds no extra unmatched row.'],
      ],
    ],
    'Predict join cardinality using matching pairs, not the number of input records on one side.',
    ['https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/join.html'],
  ),
  question(
    15,
    'sqlplusplus',
    ['covering-index', 'fetch'],
    'A plan for a customer list uses an index on (zone, surname) and no document Fetch. The query now also projects biography, which is not indexed. What generally changes if the same index is used?',
    [
      ['C'],
      [
        [
          'SQL++ must return MISSING for every biography.',
          'The field can still be obtained from the document.',
        ],
        [
          'The predicate on zone becomes invalid.',
          'Changing projection does not invalidate the filter.',
        ],
        [
          'Matching documents must be fetched to obtain biography.',
          'The index no longer supplies all required values.',
        ],
        [
          'The index automatically starts storing biography.',
          'Index definitions do not grow when projections change.',
        ],
      ],
    ],
    'An index can remain useful for filtering after it stops covering a query.',
    [
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/explain.html',
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/createindex.html',
    ],
  ),
  question(
    16,
    'sqlplusplus',
    ['grouping', 'aggregates'],
    'A report needs one row per station and only stations with more than ten readings. Which clauses implement that requirement?',
    [
      ['A'],
      [
        [
          'GROUP BY r.station HAVING COUNT(*) > 10',
          'Grouping creates station groups; HAVING filters their counts.',
        ],
        [
          'GROUP BY META(r).id HAVING COUNT(*) > 10',
          "Grouping by unique document key does not group a station's readings.",
        ],
        [
          'ORDER BY r.station LIMIT 10',
          'Sorting and truncating do not count readings per station.',
        ],
        [
          'WHERE COUNT(*) > 10 GROUP BY r.station',
          'WHERE filters input rows before group counts are available.',
        ],
      ],
    ],
    'Use WHERE for individual reading predicates and HAVING for conditions on computed groups.',
    [
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/groupby.html',
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/aggregatefun.html',
    ],
  ),
  question(
    17,
    'advanced-access',
    ['subdocument', 'path-preconditions'],
    'A device enrollment document already exists. The first worker to record a top-level activationCode should win; later workers should not overwrite it. Which subdocument spec fits?',
    [
      ['A'],
      [
        ['SD.insert("activationCode", code)', 'Insert fails if the path already exists.'],
        [
          'SD.array_append("activationCode", code)',
          'An array append models a list, not one write-once scalar.',
        ],
        [
          'SD.replace("activationCode", code)',
          'Replace requires the field to exist and changes it.',
        ],
        ['SD.upsert("activationCode", code)', 'Upsert can overwrite an earlier code.'],
      ],
    ],
    'A path insertion gives an atomic absence precondition inside an existing document.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/subdocument-operations.html'],
  ),
  question(
    18,
    'advanced-access',
    ['transaction-context', 'retries'],
    'A Python transaction reserves a seat and writes a reservation under another key. Which practices keep both database changes within the SDK-managed attempt? Choose TWO.',
    [
      ['B', 'C'],
      [
        [
          'Catch every failure and return normally to force rollback.',
          'Normal return is not an abort instruction.',
        ],
        [
          "Use the callback's transaction context for both document mutations.",
          "The context tracks the attempt's staged work.",
        ],
        [
          'Let a failure that should abort the reservation propagate out of the callback.',
          'A callback must not report normal completion after intentionally abandoning required work.',
        ],
        [
          'Call ordinary collection.upsert for the reservation inside the callback.',
          'Being inside the function does not enlist an ordinary KV call.',
        ],
        [
          'Commit each mutation with a separate transactions.run call.',
          'Those are independent transactions.',
        ],
      ],
    ],
    'The transaction boundary is the managed attempt. Stage related operations through its context and let the runner handle commit or rollback.',
    [
      'https://docs.couchbase.com/python-sdk/4.3/howtos/distributed-acid-transactions-from-the-sdk.html',
    ],
  ),
  question(
    19,
    'advanced-access',
    ['durability', 'active-persistence'],
    'Battery-backed storage policy requires the active node to have persisted a successful write, plus in-memory acknowledgement by a majority. Disk persistence on a majority is not required. What is the least demanding level meeting both?',
    [
      ['D'],
      [
        ['PersistToMajority.', 'This adds a stronger disk requirement than requested.'],
        ['Majority.', 'A memory majority alone does not require active persistence.'],
        ['None.', 'Ordinary acknowledgement supplies neither requested guarantee.'],
        ['MajorityAndPersistToActive.', 'It adds active persistence to majority acknowledgement.'],
      ],
    ],
    'Choose the weakest level that meets the explicit persistence and replication contract.',
    ['https://docs.couchbase.com/server/7.6/learn/data/durability.html'],
  ),
  question(
    20,
    'advanced-access',
    ['cas', 'conditional-delete'],
    'An operator previews a draft, then confirms deletion after a delay. A modified draft must be preserved. Which operation enforces that rule without a check/delete race?',
    [
      ['B'],
      [
        [
          'Remove by key if the preview JSON contains a revision label.',
          'A local condition alone is not checked at mutation time.',
        ],
        [
          'Remove the key with the CAS returned by the preview read.',
          'The server checks the version as part of the delete.',
        ],
        [
          'Get it again and immediately remove it without CAS.',
          'A concurrent write can still occur between calls.',
        ],
        [
          'Use a durable remove without CAS.',
          'Durability does not protect against intervening edits.',
        ],
      ],
    ],
    'CAS can guard a deletion as well as a replacement. A stale preview must trigger a new decision.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/concurrent-document-mutations.html'],
  ),
];
