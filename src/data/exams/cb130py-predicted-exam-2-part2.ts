import { question } from './cb130py-predicted-exam-2-question';

export const cb130pyPredictedExam2Part2 = [
  question(
    21,
    'couchbase-overview',
    ['denormalization', 'read-model'],
    'A catalog listing copies seller ratings into many product documents to avoid a join. Which consequence should its designers plan for?',
    [
      ['C'],
      [
        ['The database prohibits the duplicated field.', 'Document bodies can repeat values.'],
        [
          'A higher durability level updates the copies automatically.',
          'Durability does not propagate business-level changes between keys.',
        ],
        [
          'Seller rating updates may leave stale copies until the read model is refreshed.',
          'Duplication introduces a synchronization obligation.',
        ],
        [
          'Each copy becomes a reference that reads the current seller value automatically.',
          'A copied scalar is not a live reference.',
        ],
      ],
    ],
    'Denormalization can reduce read cost while increasing write fan-out and the need for a freshness policy.',
    ['https://docs.couchbase.com/server/7.6/learn/data/document-data-model.html'],
  ),
  question(
    22,
    'couchbase-overview',
    ['workload-isolation', 'bucket-vs-collection'],
    'Two datasets require separate bucket-level memory quota configurations. They currently occupy separate collections in one bucket. What resource boundary should the team consider?',
    [
      ['C'],
      [
        [
          'Two database usernames accessing the bucket.',
          'Credentials regulate access, not per-bucket resource allocation.',
        ],
        [
          'Two more scopes inside the same bucket.',
          'Scopes do not independently set bucket memory quotas.',
        ],
        [
          'Separate buckets configured with the required quotas.',
          'The relevant quota is configured for a bucket.',
        ],
        ['Two prefixes in the same collection.', 'Key naming does not allocate memory quotas.'],
      ],
    ],
    'Use collections and scopes for logical organization; use the configuration boundary that actually owns the setting.',
    ['https://docs.couchbase.com/server/7.6/learn/data/scopes-and-collections.html'],
  ),
  question(
    23,
    'couchbase-overview',
    ['direct-access', 'predicate-discovery'],
    'A service knows only a customer\'s city and needs every matching document key. Why can\'t an ordinary collection.get("Paris") answer that question?',
    [
      ['A'],
      [
        [
          'KV get interprets Paris as one exact key, not a predicate over city fields.',
          'A field-based discovery operation needs an appropriate query or index.',
        ],
        ['Every collection has exactly one key per city.', 'No such uniqueness rule is implied.'],
        [
          'The city field must be in the default collection.',
          'Named collections also support querying.',
        ],
        ['KV cannot read JSON documents.', 'KV can retrieve JSON by key.'],
      ],
    ],
    'Decide whether the caller already knows the identity or must discover records using their content.',
    ['https://docs.couchbase.com/server/7.6/learn/services-and-indexes/services/services.html'],
  ),
  question(
    24,
    'couchbase-overview',
    ['replication', 'durability-boundaries'],
    'A local cluster accepts a durable write and asynchronously replicates to a remote cluster through XDCR. What does the local success establish about the remote cluster at that instant?',
    [
      ['A'],
      [
        [
          'It does not by itself establish that the remote cluster has received the change.',
          'The durability acknowledgement is local to the source cluster.',
        ],
        [
          'The remote copy has become a backup of all prior versions.',
          'Replication streams changes rather than retaining every version for restore.',
        ],
        [
          'Every remote replica must have persisted the change.',
          'Remote persistence is not part of the local acknowledgement.',
        ],
        [
          'The remote cluster now owns the source vBucket.',
          'Cross-cluster replication does not transfer local ownership.',
        ],
      ],
    ],
    'Evaluate local durability and cross-cluster replication lag as separate properties.',
    [
      'https://docs.couchbase.com/server/7.6/learn/clusters-and-availability/xdcr-overview.html',
      'https://docs.couchbase.com/server/7.6/learn/data/durability.html',
    ],
  ),
  question(
    25,
    'capella-setup',
    ['environment', 'secret-distribution'],
    'A CI job needs SDK access to a Capella test cluster. The operations team also uses a management API key for infrastructure automation. What should the CI database client authenticate with?',
    [
      ['D'],
      [
        [
          'The SDK connection string alone.',
          'An endpoint identifies where to connect, not who is connecting.',
        ],
        [
          "The project's display name as a bearer token.",
          'A name identifies a project but is not a credential.',
        ],
        [
          'The infrastructure management API key as its database password.',
          "A control-plane API key is not the application's database credential.",
        ],
        [
          "Database access credentials provisioned for the job's database operations.",
          'SDK data access uses a database identity.',
        ],
      ],
    ],
    'Keep database access credentials distinct from control-plane secrets and distribute only what the workload uses.',
    [
      'https://docs.couchbase.com/cloud/clusters/manage-database-users.html',
      'https://docs.couchbase.com/cloud/get-started/connect.html',
    ],
  ),
  question(
    26,
    'capella-setup',
    ['import', 'stable-keys'],
    'A staging import generates fresh UUID document keys each time it loads the same product feed. After a repeat import, every SKU appears twice. Which change to the key strategy addresses this?',
    [
      ['A'],
      [
        [
          "Derive a deterministic key from the feed's unique stable SKU for each product.",
          'Repeated loads then target the same identity.',
        ],
        [
          'Generate longer random UUIDs for the second import.',
          'That still creates different keys.',
        ],
        [
          'Move successive imports into different scopes but query all scopes together.',
          'That preserves duplicate logical products rather than reconciling identity.',
        ],
        [
          'Index the SKU after each import but keep new random keys.',
          'A secondary index does not merge documents.',
        ],
      ],
    ],
    'Stable source identifiers make replayed imports address the same documents; the chosen write mode then determines update or conflict behavior.',
    ['https://docs.couchbase.com/server/7.6/learn/data/data.html'],
  ),
  question(
    27,
    'capella-setup',
    ['tls', 'certificate-validation'],
    'An SDK connection to Capella fails certificate validation after a company proxy begins intercepting TLS. What should be investigated before changing database permissions?',
    [
      ['D'],
      [
        [
          'Whether the bucket has two replicas.',
          'Replica placement cannot authenticate a TLS peer.',
        ],
        [
          'Whether the application can insert into the target collection.',
          'A privilege check occurs after a secure connection is established.',
        ],
        [
          'Whether a default primary index is online.',
          'TLS negotiation does not use a query index.',
        ],
        [
          'The hostname, certificate chain, and trusted connection path presented to the SDK.',
          'These determine whether the peer can be authenticated over TLS.',
        ],
      ],
    ],
    'Fix the trust path or network routing; an authorization change cannot repair a certificate validation failure.',
    [
      'https://docs.couchbase.com/python-sdk/4.3/howtos/managing-connections.html',
      'https://docs.couchbase.com/cloud/get-started/connect.html',
    ],
  ),
  question(
    28,
    'capella-setup',
    ['namespace', 'case-sensitivity'],
    'The deployment manifest declares a collection named LineItems, but the Python application opens lineitems in the same scope. The intended collection exists. What should the operator correct?',
    [
      ['B'],
      [
        [
          'Add a JSON field named lineitems to each document.',
          'Body fields do not resolve collection handles.',
        ],
        [
          'Use the exact case of the provisioned collection name.',
          'Namespace identifiers are case-sensitive.',
        ],
        [
          'Increase the replica count so aliases are synchronized.',
          'Replication does not create alternate spellings.',
        ],
        [
          'Use lineitems as the document key for every lookup.',
          'A key cannot substitute for selecting the right collection.',
        ],
      ],
    ],
    'Match configured bucket, scope, and collection identifiers exactly when wiring application handles.',
    ['https://docs.couchbase.com/server/7.6/learn/data/scopes-and-collections.html'],
  ),
  question(
    29,
    'python-sdk',
    ['query-plans', 'prepared'],
    'An endpoint repeatedly executes one parameterized SQL++ statement with different customer IDs. Which QueryOptions setting requests prepared-plan reuse rather than treating every execution as ad hoc?',
    [
      ['C'],
      [
        ['readonly=True', 'This restricts the request to read-only behavior.'],
        ['scan_consistency=REQUEST_PLUS', 'This controls index freshness, not plan reuse.'],
        ['adhoc=False', 'The SDK can use a prepared statement for repeat executions.'],
        ['metrics=True', 'Metrics describe execution; they do not enable preparation.'],
      ],
    ],
    'Bind changing values as parameters and request preparation for a repeatedly executed statement with stable text.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/n1ql-queries-with-sdk.html'],
  ),
  question(
    30,
    'python-sdk',
    ['subdocument', 'result-order'],
    'A Python lookup_in uses specs [SD.get("unit"), SD.get("price")]. Both fields exist. Which result accessor retrieves the second path as a float?',
    [
      ['C'],
      [
        ['result.content_as[float](2)', 'Index two would be a third spec.'],
        ['result.cas / 100', 'CAS is version metadata and not a returned field value.'],
        [
          'result.content_as[float](1)',
          'Spec positions are zero-based and follow the submitted order.',
        ],
        [
          'result.content_as[float]("price")',
          'The Python subdocument result accessor takes a spec index.',
        ],
      ],
    ],
    'Associate each subdocument result with the position of its operation in the spec list.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/subdocument-operations.html'],
  ),
  question(
    31,
    'python-sdk',
    ['query-errors', 'streaming'],
    'A synchronous Python endpoint wraps only cluster.query(...) in a try block, then iterates rows outside it. A server-side error appears uncaught during iteration. What should change?',
    [
      ['C'],
      [
        [
          'Catch exceptions only when creating the authenticator.',
          'That does not enclose query execution or row retrieval.',
        ],
        [
          'Check whether the QueryResult object is truthy and skip iteration.',
          'Object creation alone does not establish successful completion.',
        ],
        [
          'Include consumption of the rows inside the query error-handling boundary.',
          'Streaming errors may surface during iteration.',
        ],
        ['Set readonly=True to suppress all query failures.', 'Read-only queries can still fail.'],
      ],
    ],
    'Treat obtaining and consuming the result stream as parts of the same fallible operation.',
    [
      'https://docs.couchbase.com/python-sdk/4.3/howtos/n1ql-queries-with-sdk.html',
      'https://docs.couchbase.com/python-sdk/4.3/howtos/error-handling.html',
    ],
  ),
  question(
    32,
    'python-sdk',
    ['asyncio', 'await'],
    "A service uses the Python SDK's asyncio collection API. It assigns r = coll.get(key) then tries r.content_as[dict] immediately. What is missing?",
    [
      ['D'],
      [
        ['Call r.rows() first.', 'KV get does not return a SQL++ row stream.'],
        ['Await the document key string.', 'The key is input data, not the operation.'],
        [
          'Convert the awaitable to a dictionary with dict(r).',
          'Conversion does not complete asynchronous I/O.',
        ],
        [
          'Await the get operation to obtain the GetResult.',
          'The asynchronous call returns an awaitable rather than the completed result.',
        ],
      ],
    ],
    'Handle asynchronous operations according to the API actually in use; the synchronous and asyncio interfaces have different call semantics.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/concurrent-async-apis.html'],
  ),
  question(
    33,
    'sqlplusplus',
    ['nest', 'join-shape'],
    'A UI wants one row per author with an array of matching book documents instead of one row per author-book pair. Authors with no books must also appear. Which SQL++ construct directly models this relationship?',
    [
      ['D'],
      [
        [
          'CROSS JOIN books and apply LIMIT 1.',
          'This neither groups the correct matches nor preserves every author.',
        ],
        [
          'INNER JOIN books with no aggregation.',
          'It produces individual pairs and drops unmatched authors.',
        ],
        ['UNNEST the author ID.', 'A scalar ID is not a collection of matching books.'],
        [
          'LEFT NEST books using the author-book match condition.',
          'NEST groups matches into an array and the left form preserves authors.',
        ],
      ],
    ],
    'NEST and JOIN can express related matches but expose them in different row shapes.',
    ['https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/nest.html'],
  ),
  question(
    34,
    'sqlplusplus',
    ['sorting', 'pagination'],
    'A static collection of flights is paged by departureTime, which is not unique. Every flight also has a unique, immutable numeric sequence. Which tie-breakers would each independently give a total order? Choose TWO.',
    [
      ['B', 'D'],
      [
        ['Use OFFSET without ORDER BY.', 'Offset selects positions in an unspecified order.'],
        [
          'Add META(f).id as a final ORDER BY term.',
          'Document keys uniquely break ties in one collection.',
        ],
        ['Order by departureTime twice.', 'Repeating the same term leaves the same ties.'],
        [
          'Add the flight sequence as the final ORDER BY term.',
          'The unique sequence distinguishes flights sharing the same departure time.',
        ],
        ['Use a different LIMIT for every page.', 'Page size does not order tied rows.'],
      ],
    ],
    'When page boundaries matter, define a total order. Concurrent writes are a separate pagination concern.',
    [
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/orderby.html',
      'https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/offset.html',
    ],
  ),
  question(
    35,
    'sqlplusplus',
    ['union', 'duplicates'],
    'Two SELECT RAW statements return carrier codes. The audit needs to keep repeated codes, including those appearing in both streams. Which set operator combines the streams as requested?',
    [
      ['B'],
      [
        ['UNION', 'The default union removes duplicates.'],
        ['UNION ALL', 'It concatenates results without removing duplicates.'],
        ['EXCEPT', 'It excludes matches from the second input.'],
        ['INTERSECT', 'It returns common values rather than all input rows.'],
      ],
    ],
    'Choose between bag and set semantics deliberately; duplicate removal can both change results and require additional work.',
    ['https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/union.html'],
  ),
  question(
    36,
    'sqlplusplus',
    ['index-order', 'leading-missing'],
    'A standard secondary index has optional field nickname as its leading key and does not specify INCLUDE MISSING. Why might it be incomplete for a report that must include users who omit nickname?',
    [
      ['D'],
      [
        [
          'A missing nickname is stored in the index as an empty string.',
          'Absent fields are distinct from present strings.',
        ],
        [
          'Every secondary index contains all document keys regardless of its key expressions.',
          'Secondary index entries depend on their definition.',
        ],
        [
          'The index deletes documents without nicknames.',
          'Index membership does not control storage.',
        ],
        [
          'Documents missing the leading index key are normally excluded.',
          'The index need not have entries for those users.',
        ],
      ],
    ],
    'Check the leading key and inclusion rules before relying on an index to enumerate an entire collection.',
    ['https://docs.couchbase.com/server/7.6/n1ql/n1ql-language-reference/createindex.html'],
  ),
  question(
    37,
    'advanced-access',
    ['locks', 'read-behavior'],
    'A worker holds a document lock obtained with get_and_lock. A second worker only needs to read the existing body. Which behavior should it expect from an ordinary get?',
    [
      ['B'],
      [
        [
          'The get must wait until expiry in all cases.',
          'Reads can proceed while the lock is held.',
        ],
        [
          "The body remains readable, but the read does not give the second worker the lock holder's usable CAS.",
          'A document lock protects mutations, not confidentiality.',
        ],
        [
          'The read acquires the same exclusive lock automatically.',
          'A normal get does not transfer ownership.',
        ],
        ['The get deletes the lock to allow access.', 'A read does not unlock the document.'],
      ],
    ],
    'Use document locks for short exclusive mutations, not to hide data from readers.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/concurrent-document-mutations.html'],
  ),
  question(
    38,
    'advanced-access',
    ['subdocument', 'path-type'],
    'A legacy document stores preferences as the string "none". A writer upserts preferences.theme with create_parents=True. What should the migration account for?',
    [
      ['C'],
      [
        [
          'The SDK silently converts the string into an object and preserves its contents.',
          'The path mutation does not define such a conversion.',
        ],
        [
          'All nested paths are stored as independent documents.',
          'Paths identify components of the original JSON value.',
        ],
        [
          'An existing scalar cannot be traversed as an object; normalize the incompatible parent first.',
          'Parent creation fills absent containers, not incompatible existing values.',
        ],
        [
          'A higher durability level converts the field.',
          'Durability governs acknowledgement, not JSON types.',
        ],
      ],
    ],
    'Handle shape conflicts explicitly when deploying nested writes against mixed historical schemas.',
    ['https://docs.couchbase.com/python-sdk/4.3/howtos/subdocument-operations.html'],
  ),
  question(
    39,
    'advanced-access',
    ['durability', 'copy-count'],
    'A persistent bucket has one active copy and one configured replica. Both are healthy. For a Majority write, how many copies must acknowledge in memory?',
    [
      ['A'],
      [
        [
          'Two, because a majority of two is two.',
          'A strict majority must exceed half of the configured copies.',
        ],
        [
          'One, because a replica is optional for Majority.',
          'The configured active and replica set determines the majority.',
        ],
        [
          'Zero if the key already exists.',
          'Existing documents are subject to the same requested acknowledgement level.',
        ],
        [
          'Three, because majority always means three acknowledgements.',
          'The threshold depends on the number of copies.',
        ],
      ],
    ],
    'A smaller replica count does not necessarily allow a majority write to tolerate the loss of one copy.',
    ['https://docs.couchbase.com/server/7.6/learn/data/durability.html'],
  ),
  question(
    40,
    'advanced-access',
    ['cas', 'idempotent-intent'],
    'A conditional replace times out ambiguously. A later get shows a different CAS from the one originally read. Which two interpretations remain possible without a business operation marker? Choose TWO.',
    [
      ['C', 'D'],
      [
        [
          'A changed CAS proves the original replace failed.',
          'It is also compatible with success.',
        ],
        [
          'A changed CAS proves the original replace was the last writer.',
          'The token does not encode operation identity for the caller.',
        ],
        [
          'The original replace succeeded and changed the CAS.',
          'A successful mutation changes the version.',
        ],
        [
          "Another writer changed the document, regardless of the original replace's outcome.",
          'The new token does not identify which operation produced it.',
        ],
        ['The difference between CAS values identifies the writer.', 'CAS tokens are opaque.'],
      ],
    ],
    'Version change is evidence of mutation, not evidence that a specific business request committed.',
    [
      'https://docs.couchbase.com/python-sdk/4.3/howtos/concurrent-document-mutations.html',
      'https://docs.couchbase.com/python-sdk/4.3/howtos/error-handling.html',
    ],
  ),
];
