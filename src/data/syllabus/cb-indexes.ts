import { createService } from '@/data/syllabus/createService';

export const cbIndexesSlug = 'cb-indexes';

export const cbIndexesService = createService({
  slug: cbIndexesSlug,
  name: 'Secondary indexes and query plans',
  track: 'couchbase',
  domain: 'sqlplusplus',
  shortDescription: 'Design an index for a predicate and use EXPLAIN to verify the access path.',
  officialDocsUrl:
    'https://docs.couchbase.com/server/current/n1ql/n1ql-language-reference/createindex.html',
  whatIsIt:
    'A global secondary index maps indexed expressions to document keys. A composite index orders entries by multiple expressions. A covering index also supplies all data a query needs without fetching the document.',
  analogy:
    'A catalog sorted by customer then date finds one customer’s recent orders without reading every receipt.',
  capabilities: [
    'Support equality and range predicates with suitable index keys.',
    'Limit indexed documents with a partial-index WHERE clause.',
    'Inspect scans, spans, and document fetches with EXPLAIN.',
  ],
  whenToUse: [
    'Index customerId and orderedAt for a customer-specific date-range lookup.',
    'Cover a frequently executed projection when the read benefit justifies the index size.',
  ],
  architectureExample:
    'The orders dashboard filters by customerId and a date range. An index on (customerId, orderedAt) lets the engine scan a narrower range than a primary index.',
  cannotDo: [
    'An index does not make every query faster.',
    'A partial index cannot answer a query using only that index if required matches fall outside its predicate.',
  ],
  examVerdict: {
    chooseWhen: ['Choose a selective secondary index for a repeated field-based access pattern.'],
    vsAlternatives: ['A primary index supports broad scans; a direct KV get needs neither index.'],
    remember: ['Maintaining more indexes costs memory, storage, and mutation processing.'],
    traps: [
      'Merely creating an index does not prove that the optimizer uses it; inspect the plan.',
    ],
    verdict: 'Design for the actual predicate and projection, then confirm the plan.',
  },
  snippet: {
    language: 'python',
    label: 'Create a composite index, then inspect a matching query plan',
    code: `list(cluster.query("""CREATE INDEX ix_customer_date IF NOT EXISTS
ON shop.sales.orders(customerId, orderedAt)"""))
plan = cluster.query("""EXPLAIN SELECT o.orderedAt FROM shop.sales.orders AS o
WHERE o.customerId = 'customer::7' AND o.orderedAt >= '2026-01-01'""")
print(list(plan))`,
  },
  relatedServices: ['cb-services', 'cb-sqlplusplus', 'cb-query-sdk'],
});
