import { question } from './cb130py-exam-3-question';

const server = 'https://docs.couchbase.com/server/7.6';
const sdk = 'https://docs.couchbase.com/python-sdk/4.3';
const cloud = 'https://docs.couchbase.com/cloud';
const sql = `${server}/n1ql/n1ql-language-reference`;
const kv = `${sdk}/howtos/kv-operations.html`;
const query = `${sdk}/howtos/n1ql-queries-with-sdk.html`;
const subdoc = `${sdk}/howtos/subdocument-operations.html`;

export const cb130pyExam3Part2 = [
  question(
    21,
    'couchbase-overview',
    ['services', 'index-consistency'],
    'A normal KV get sees a new order by key. An immediate covered secondary-index SELECT with default consistency returns no row; the predicate definitely matches, and the same query returns the row shortly afterward. What explains this without assuming data loss?',
    [
      ['B'],
      [
        [
          'Covered indexes never contain newly inserted documents.',
          'The row appears as the index catches up.',
        ],
        [
          'KV read the active document while the secondary index had not yet applied its mutation.',
          'Default index scanning can use the current index state without waiting.',
        ],
        ['The KV get implicitly inserted the missing document.', 'A get does not create data.'],
        [
          'The SELECT necessarily read a different bucket.',
          'Index lag alone accounts for this sequence.',
        ],
      ],
    ],
    'The data and secondary-index access paths have different freshness behavior; coverage removes fetches, not indexing lag.',
    [query],
  ),
  question(
    22,
    'couchbase-overview',
    ['services', 'replica-placement'],
    'A production cluster uses dedicated Data and Index nodes. A capacity review claims a new index replica will also provide another promotable KV copy of every document. Why is that incorrect?',
    [
      ['D'],
      [
        [
          'Only a primary index replica can be promoted to active Data.',
          'Primary indexes are not active document partitions either.',
        ],
        [
          'Any index replica becomes a Data node after rebalance.',
          'Rebalancing does not convert an index structure into bucket data.',
        ],
        [
          'A covering index always stores a backup of every original body.',
          'Coverage applies to query expressions and is not full KV replication.',
        ],
        [
          'Index replicas duplicate an index; bucket data replicas protect document partitions.',
          'The two replication settings protect different structures and workloads.',
        ],
      ],
    ],
    'Index availability and KV data availability must be planned separately, even when both features use the word replica.',
    [
      `${server}/learn/services-and-indexes/services/services.html`,
      `${server}/learn/buckets-memory-and-storage/vbuckets.html`,
    ],
  ),
  question(
    23,
    'couchbase-overview',
    ['json', 'binary'],
    'An archive needs exact opaque file bytes, while SQL++ must filter by owner and creation date. Which design avoids parsing binary payloads as JSON and lets metadata queries avoid reading the file?',
    [
      ['A'],
      [
        [
          'Store the file as a binary document and indexed metadata in a separate JSON document referencing its key.',
          'Each access path uses an appropriate representation.',
        ],
        [
          'Set Content-Type in the binary file and index its arbitrary byte offsets as JSON fields.',
          'Arbitrary bytes do not become JSON properties.',
        ],
        ['Store only a JSON hash of the file.', 'A hash cannot reproduce the original bytes.'],
        [
          'Use the file’s CAS as the owner and creation date.',
          'CAS is an opaque version token, not searchable application metadata.',
        ],
      ],
    ],
    'KV can store opaque bytes. Model queryable attributes explicitly as JSON when they must be filtered independently.',
    [`${sdk}/howtos/transcoders-nonjson.html`, `${server}/learn/data/document-data-model.html`],
  ),
  question(
    24,
    'couchbase-overview',
    ['document-model', 'consistency'],
    'A product page changes frequently, but a completed invoice must retain the unit price charged and still link to the current product. Which representation satisfies both requirements after a price change?',
    [
      ['C'],
      [
        [
          'Store only productKey and always read its current price.',
          'The historical charge would drift when the product changes.',
        ],
        [
          'Store only the current product CAS and use it to fetch historical content by version.',
          'A CAS does not provide historical version retrieval.',
        ],
        [
          'Embed the charged price on the invoice line and also store productKey.',
          'The snapshot serves the historical fact; the reference resolves the current entity.',
        ],
        [
          'Replace past invoice prices whenever the product changes.',
          'That destroys the historical charge.',
        ],
      ],
    ],
    'A stored snapshot and a live reference can coexist because they answer different questions.',
    [`${server}/learn/data/document-data-model.html`],
  ),
  question(
    25,
    'capella-setup',
    ['credentials', 'network-access'],
    'An application moves from an office NAT to a cloud NAT. Its cluster password is also rotated. The public endpoint is unchanged and no private endpoint is used. Which two independent changes are needed before new connections can succeed? Choose two.',
    [
      ['B', 'E'],
      [
        [
          'Create a separate bucket for the new NAT.',
          'Buckets do not determine source network admission.',
        ],
        [
          'Allow the public egress IP of the new NAT.',
          'The network source visible to Capella has changed.',
        ],
        [
          'Replace the cluster hostname with the private pod IP.',
          'The pod is not the remote database endpoint.',
        ],
        [
          'Rebuild query indexes after changing the password.',
          'Index state is unrelated to SDK authentication.',
        ],
        [
          'Update the application secret to a valid database credential.',
          'Admitting the network source does not authenticate the SDK.',
        ],
      ],
    ],
    'Reachability and database identity are separate gates; fixing one alone does not satisfy the other.',
    [`${cloud}/get-started/connect.html`, `${cloud}/clusters/manage-database-users.html`],
  ),
  question(
    26,
    'capella-setup',
    ['max-ttl', 'expiry'],
    'An existing bucket has a one-hour maxTTL and its collection inherits that policy. An app writes a new session with an explicit two-hour expiry. It disappears around one hour later. Which configuration behavior explains this?',
    [
      ['A'],
      [
        [
          'The inherited maximum caps the requested lifetime.',
          'A nonzero maximum limits document expiry in its scope of effect.',
        ],
        [
          'Python converts every timedelta to one hour.',
          'SDK expiry durations are not rounded to one hour.',
        ],
        [
          'Capella measures expiry only after the first get.',
          'Expiry is set on mutation, not triggered by the first read.',
        ],
        [
          'A document with explicit expiry ignores all maximum TTL settings.',
          'A supplied TTL remains subject to the applicable cap.',
        ],
      ],
    ],
    'Check effective bucket and collection expiry policy when observed lifetimes are shorter than the client requests.',
    [`${server}/learn/data/expiration.html`],
  ),
  question(
    27,
    'capella-setup',
    ['tls', 'connection-string'],
    'A deployment allows the Capella public endpoint and has correct credentials. It substitutes a raw IP for the hostname in the provided TLS connection string, then receives a certificate name mismatch. What is the appropriate first correction?',
    [
      ['D'],
      [
        [
          'Disable certificate identity verification.',
          'That removes a security check instead of fixing the presented identity.',
        ],
        [
          'Use the Capella web console URL with https:// in Cluster.connect.',
          'The management UI is not the SDK bootstrap endpoint.',
        ],
        [
          'Give the credential bucket administration rights.',
          'Database privileges do not affect hostname verification.',
        ],
        [
          'Restore the Capella-provided couchbases:// connection string with its hostname.',
          'Use the service identity and TLS bootstrap address supplied for SDK connections.',
        ],
      ],
    ],
    'A trusted certificate chain and a matching host identity are separate from username/password authorization.',
    [`${cloud}/get-started/connect.html`, `${sdk}/howtos/managing-connections.html`],
  ),
  question(
    28,
    'capella-setup',
    ['cbimport', 'key-design'],
    'A team will rerun cbimport json after correcting source rows. Each supplier’s part number is unique only within that supplier. Both fields are stable and never contain a colon. Which key expression avoids both cross-supplier collisions and duplicate documents on reruns?',
    [
      ['C'],
      [
        ['%part%', 'Different suppliers can reuse the same part number.'],
        ['#UUID#', 'Fresh random keys will not reliably address existing rows on reruns.'],
        [
          '%supplier%:%part%',
          'The stable, delimited pair identifies a supplier’s individual part.',
        ],
        ['%supplier%', 'Every part from a supplier would share a single key.'],
      ],
    ],
    'Import keys must encode the full logical identity. A delimiter excluded from the component values prevents ambiguous concatenations.',
    [`${server}/tools/cbimport-json.html`],
  ),
  question(
    29,
    'python-sdk',
    ['mutation-state', 'scan-consistency'],
    'A worker upserts two documents and then runs an indexed SELECT. It must include its own successful writes but need not wait for all unrelated writers. Mutation tokens are available. Which two actions implement targeted read-your-own-writes consistency? Choose two.',
    [
      ['C', 'E'],
      [
        [
          'Put the document CAS values into the SQL++ ORDER BY.',
          'Sorting CAS values does not set an index consistency target.',
        ],
        [
          'Set readonly=True and use the default scan consistency.',
          'Read-only indicates query intent, not index freshness.',
        ],
        [
          'Collect both mutation results into a MutationState.',
          'The state captures the relevant mutation-token positions.',
        ],
        [
          'Run the query before the upserts and consume cached rows afterward.',
          'Those results do not depend on the new writes.',
        ],
        [
          'Supply that state with QueryOptions(consistent_with=state).',
          'This requests index progress sufficient for the recorded mutations.',
        ],
      ],
    ],
    'Use mutation state as a targeted consistency bound when the requirement concerns specific known writes.',
    [query],
  ),
  question(
    30,
    'python-sdk',
    ['raw-json', 'transcoder'],
    'A service already has serialized JSON text `{"ok":true}`. Passing it as a Python str through the default JSON transcoder stores a JSON string rather than an object. Which change retains the pre-encoded JSON as an object without a redundant decode/re-encode cycle?',
    [
      ['B'],
      [
        [
          'Use RawBinaryTranscoder and mark the data as binary.',
          'That loses the JSON representation flag needed here.',
        ],
        [
          'Write the serialized JSON with RawJSONTranscoder.',
          'It can pass already encoded JSON through with JSON flags.',
        ],
        ['Wrap the string in a Python list.', 'This creates an array whose element is a string.'],
        ['Call json.dumps on the string again.', 'This adds another layer of string encoding.'],
      ],
    ],
    'A JSON string containing JSON syntax is not the same stored value as a JSON object; use the transcoder appropriate for pre-serialized JSON.',
    [`${sdk}/howtos/transcoders-nonjson.html`],
  ),
  question(
    31,
    'python-sdk',
    ['query', 'parameters'],
    'A report builder must choose between two approved collection names and filter by a user-supplied country. Its author proposes `FROM $collection WHERE country = $country`. Which design fits SQL++ parameter rules?',
    [
      ['A'],
      [
        [
          'Map the requested collection to one of two fixed identifier strings and bind country as a value.',
          'Identifiers are statement structure; the filter operand is a bindable value.',
        ],
        [
          'Bind both placeholders as named values; identifiers and literals are interchangeable.',
          'A value parameter cannot stand in for a keyspace identifier here.',
        ],
        [
          'Interpolate the unvalidated collection and country text directly.',
          'This abandons both identifier control and value binding.',
        ],
        [
          'Put the collection name in positional parameter $1 instead.',
          'Changing parameter style does not turn a value into an identifier.',
        ],
      ],
    ],
    'Use a fixed or allowlisted statement structure with parameters for data values.',
    [query, `${sql}/identifiers.html`],
  ),
  question(
    32,
    'python-sdk',
    ['results', 'exists'],
    'A worker uses collection.exists(key).exists to decide whether to call replace. The check returns true, but replace raises DocumentNotFoundException moments later. What is the best interpretation?',
    [
      ['D'],
      [
        [
          'exists guarantees a lock, so the SDK result must be corrupt.',
          'An existence check does not lock the document.',
        ],
        [
          'replace creates absent keys and therefore cannot report this error.',
          'Replace requires an existing key.',
        ],
        [
          'The preceding check read a secondary index that needs request_plus.',
          'Collection.exists is a KV operation.',
        ],
        [
          'The key can disappear between independent calls; handle the write’s result as authoritative.',
          'Deletion or expiration can invalidate an earlier observation.',
        ],
      ],
    ],
    'A preflight observation is not a reservation. Implement business behavior around the atomic mutation’s own outcome.',
    [kv],
  ),
  question(
    33,
    'sqlplusplus',
    ['partial-index', 'optimizer'],
    'A collection mixes orders and notes. A partial index on total has WHERE kind = "order". A query seeks all records with total > 100, regardless of kind. Assuming notes can also have totals, why can the partial index alone not provide a complete answer?',
    [
      ['C'],
      [
        ['Indexes cannot store numbers over 100.', 'Numeric range predicates are supported.'],
        [
          'All partial indexes are usable only with primary-key lookups.',
          'An appropriate predicate can use a partial secondary index.',
        ],
        [
          'The query does not imply the index filter, so qualifying notes may be absent from the index.',
          'A scan over the indexed subset cannot enumerate excluded matching documents.',
        ],
        [
          'Adding ORDER BY total would make the missing notes appear.',
          'Sorting cannot add rows absent from the index.',
        ],
      ],
    ],
    'A partial index is complete for queries whose conditions guarantee membership in its indexed subset, subject to key coverage and other planning rules.',
    [`${sql}/createindex.html`],
  ),
  question(
    34,
    'sqlplusplus',
    ['pagination', 'keyset'],
    'Rows are sorted by timestamp ASC, then document key ASC. The last row on page one is (10,"k7"). Timestamps are numeric, keys are strings, and neither changes. Which predicate continues strictly after that pair?',
    [
      ['A'],
      [
        [
          'ts > 10 OR (ts = 10 AND META(r).id > "k7")',
          'This is lexicographic comparison for the two ascending terms.',
        ],
        [
          'ts > 10 AND META(r).id > "k7"',
          'This excludes later timestamps with smaller IDs and all same-time successors.',
        ],
        ['ts >= 10', 'This repeats previously returned rows at timestamp 10.'],
        ['META(r).id > "k7" regardless of ts', 'This ignores the primary sort term.'],
      ],
    ],
    'Continuation must match every ORDER BY term and its direction; the second term matters only when the first ties.',
    [`${sql}/orderby.html`, `${sql}/comparisonops.html`],
  ),
  question(
    35,
    'sqlplusplus',
    ['null', 'conditional-functions'],
    'An ETL report must replace both absent and explicitly null display names with "guest", but must retain an empty string. Which two SQL++ expressions meet this rule? Choose two.',
    [
      ['B', 'D'],
      [
        [
          'IFMISSING(displayName, "guest")',
          'An explicit null is not missing, so this alone is insufficient.',
        ],
        [
          'IFMISSINGORNULL(displayName, "guest")',
          'The fallback is used for both NULL and MISSING, not for empty strings.',
        ],
        [
          'CASE WHEN displayName = "" THEN "guest" ELSE displayName END',
          'This replaces the empty string that must be retained.',
        ],
        [
          'CASE WHEN displayName IS VALUED THEN displayName ELSE "guest" END',
          'IS VALUED accepts empty strings and rejects NULL and MISSING.',
        ],
        [
          'IFNULL(NULLIF(displayName, ""), "guest")',
          'NULLIF turns a valid empty string into null and causes an unwanted fallback.',
        ],
      ],
    ],
    'Match the predicate to the exact data states; an empty string is a present non-null value.',
    [`${sql}/condfununknown.html`, `${sql}/comparisonops.html`],
  ),
  question(
    36,
    'sqlplusplus',
    ['aggregates', 'group-by'],
    'A route has three flights with seatsSold values 0, 12, and null. Which pair is produced by `AVG(seatsSold)` and `SUM(seatsSold) / COUNT(*)` for this group?',
    [
      ['D'],
      [
        ['4 and 4', 'AVG excludes the null from its denominator.'],
        ['6 and 6', 'COUNT(*) counts the row with a null field.'],
        ['12 and 4', 'Zero contributes to the number of numeric inputs for AVG.'],
        [
          '6 and 4',
          'AVG divides 12 by two numeric values; the explicit quotient divides 12 by three rows.',
        ],
      ],
    ],
    'Aggregates need not use the same denominator. Distinguish input rows from numeric values in the group.',
    [`${sql}/aggregatefun.html`],
  ),
  question(
    37,
    'advanced-access',
    ['subdocument', 'counters'],
    'A signed JSON subdocument counter is 1. A mutate_in decrement on that path uses delta 3 and succeeds with no concurrent writer. What is the stored value, and why is binary counter behavior a poor guide here?',
    [
      ['B'],
      [
        [
          '0; all Couchbase counters clamp decrements to zero.',
          'That rule does not apply to a signed subdocument counter.',
        ],
        [
          '-2; subdocument counters support signed values.',
          'The subtraction remains in the signed numeric range.',
        ],
        [
          '3; a decrement always returns its delta as the new value.',
          'The result depends on the original value.',
        ],
        [
          '1; negative results are categorically rejected.',
          'Negative results are valid for subdocument counters.',
        ],
      ],
    ],
    'Binary KV counters and JSON subdocument counters have different numeric semantics; select the operation based on the stored representation.',
    [subdoc, kv],
  ),
  question(
    38,
    'advanced-access',
    ['cas', 'optimistic-locking'],
    'Read A returns CAS x for body {"state":"open"}. Another writer changes the state to closed and then back to open. No one deletes the document. A later replace guarded by x fails. Which explanation fits?',
    [
      ['C'],
      [
        [
          'A CAS is a deterministic hash of the JSON, so the body must differ.',
          'CAS is a version token, not a body hash.',
        ],
        [
          'Only changes to the key update CAS.',
          'Mutating document content updates its version token.',
        ],
        [
          'The intervening mutations changed the version even though the body returned to its prior value.',
          'Equality of current and earlier content does not restore the old CAS.',
        ],
        [
          'A CAS is valid only on the same Python thread.',
          'The guard checks document version, not thread affinity.',
        ],
      ],
    ],
    'CAS guards against intervening writes, including a change-and-revert cycle that body comparison might miss.',
    [`${sdk}/howtos/concurrent-document-mutations.html`],
  ),
  question(
    39,
    'advanced-access',
    ['transactions', 'ambiguous-commit'],
    'A transfer uses a multi-document transaction and the caller receives a transaction commit ambiguous error. The caller cannot tolerate a second debit. Which two statements should guide recovery? Choose two.',
    [
      ['A', 'E'],
      [
        [
          'The client cannot conclude from this error alone that the transfer failed to commit.',
          'The final commit outcome is uncertain to the caller.',
        ],
        [
          'Immediately initiate a new transfer under a freshly generated business ID.',
          'That can create a second debit if the first transfer committed.',
        ],
        [
          'Issue a compensating credit without checking the transfer.',
          'If the transfer did not commit, this creates an erroneous credit.',
        ],
        [
          'Treat every ambiguous commit as proof of a partial debit with no credit.',
          'Ambiguity about the outcome does not imply partial transaction commitment.',
        ],
        [
          'Use a stable transfer ID and transactionally recorded marker to reconcile or deduplicate subsequent attempts.',
          'A business-level identity lets recovery distinguish the intended transfer from a new one.',
        ],
      ],
    ],
    'Atomicity of the transaction and knowledge of its outcome at the client are separate properties.',
    [`${sdk}/howtos/distributed-acid-transactions-from-the-sdk.html`],
  ),
  question(
    40,
    'advanced-access',
    ['subdocument', 'path-escaping'],
    'A JSON object has a single top-level field literally named `sensor.temp` whose value is 17. There is no field named sensor. Which subdocument path selects 17?',
    [
      ['D'],
      [
        ['sensor.temp', 'The dot would traverse from sensor to its nested temp field.'],
        ['sensor[0].temp', 'This assumes an array field called sensor.'],
        ['`sensor`.`temp`', 'Quoting the two pieces separately still describes a nested path.'],
        ['`sensor.temp`', 'Backticks around the entire component make its embedded dot literal.'],
      ],
    ],
    'Subdocument paths use dots for traversal. Escape special field names as a single path component.',
    [subdoc],
  ),
];
