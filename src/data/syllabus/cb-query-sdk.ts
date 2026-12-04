import { createService } from '@/data/syllabus/createService';

export const cbQuerySdkSlug = 'cb-query-sdk';

export const cbQuerySdkService = createService({
  slug: cbQuerySdkSlug,
  name: 'Run SQL++ with the Python SDK',
  track: 'couchbase',
  domain: 'sqlplusplus',
  shortDescription: 'Bind values, iterate results, and choose index consistency for each query.',
  officialDocsUrl:
    'https://docs.couchbase.com/python-sdk/current/howtos/n1ql-queries-with-sdk.html',
  whatIsIt:
    'Cluster.query and Scope.query return iterable query results. A scope supplies the context for collection names. QueryOptions passes values, consistency settings, and other execution options separately from the statement.',
  analogy: 'A parameterized query is a form with fixed questions and separate blanks for answers.',
  capabilities: [
    'Bind named or positional values without string concatenation.',
    'Iterate rows and handle errors during iteration.',
    'Use request_plus for index freshness or a mutation state to wait for specific writes.',
  ],
  whenToUse: [
    'Run a field-based search from a Python endpoint.',
    'Ensure an indexed query reflects a preceding mutation.',
  ],
  architectureExample:
    'After updating an order, a dashboard can pass that mutation’s state for read-your-own-writes instead of waiting for all prior mutations.',
  cannotDo: [
    'Value parameters do not substitute collection names or SQL++ keywords.',
    'The default index scan consistency does not guarantee visibility of the latest mutation.',
  ],
  examVerdict: {
    chooseWhen: [
      'Use request_plus when the query should wait for indexes to catch up to the request.',
    ],
    vsAlternatives: [
      'If the caller already knows the document key, a KV get avoids secondary-index lag.',
    ],
    remember: ['Use $name in SQL++ but name without the dollar sign in named_parameters.'],
    traps: ['Stronger scan consistency can add latency; it is not the same as write durability.'],
    verdict: 'Bind values and choose consistency according to the reader’s freshness requirement.',
  },
  snippet: {
    language: 'python',
    label: 'Query the orders collection relative to the sales scope',
    code: `from couchbase.n1ql import QueryScanConsistency
from couchbase.options import QueryOptions

sales = cluster.bucket("shop").scope("sales")
rows = sales.query(
    "SELECT RAW META(o).id FROM orders AS o WHERE o.state = $state",
    QueryOptions(named_parameters={"state": "paid"},
                 scan_consistency=QueryScanConsistency.REQUEST_PLUS),
)
for order_id in rows:
    print(order_id)`,
  },
  relatedServices: ['cb-sqlplusplus', 'cb-indexes', 'cb-python-connect'],
});
