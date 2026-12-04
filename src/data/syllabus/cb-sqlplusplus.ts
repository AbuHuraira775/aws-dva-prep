import { createService } from '@/data/syllabus/createService';

export const cbSqlplusplusSlug = 'cb-sqlplusplus';

export const cbSqlplusplusService = createService({
  slug: cbSqlplusplusSlug,
  name: 'SQL++ for JSON',
  track: 'couchbase',
  domain: 'sqlplusplus',
  shortDescription: 'Filter, project, and expand nested JSON without flattening stored documents.',
  officialDocsUrl:
    'https://docs.couchbase.com/server/current/n1ql/n1ql-language-reference/index.html',
  whatIsIt:
    'SQL++ extends familiar SQL with paths, arrays, and a distinction between NULL and MISSING. SELECT can return projected JSON objects or, with RAW, a single expression per row.',
  analogy: 'Read each receipt once, then unfold its line items into individual report rows.',
  capabilities: [
    'Address nested fields with dot notation.',
    'UNNEST an array to produce a row per element.',
    'Group and aggregate across matching documents.',
  ],
  whenToUse: [
    'Find orders by customer ID when the order keys are unknown.',
    'Report units sold by SKU across embedded line items.',
  ],
  architectureExample:
    'A reporting job filters orders by customer, unnests lines, then sums quantity by SKU. The order documents keep their original nested structure.',
  cannotDo: [
    'An equality comparison with NULL does not test for a missing field.',
    'LIMIT alone does not impose a predictable ordering.',
  ],
  examVerdict: {
    chooseWhen: [
      'Use ANY ... SATISFIES to test whether an array has a match without expanding it into rows.',
    ],
    vsAlternatives: ['Use UNNEST when each matching array element must appear as a separate row.'],
    remember: ['Use IS MISSING for an absent field and IS NULL for an explicitly null value.'],
    traps: ['SELECT * and SELECT RAW alias do not produce the same result shape.'],
    verdict: 'Match the projection and array operation to the required result shape.',
  },
  snippet: {
    language: 'python',
    label: 'Return one result per SKU for a customer’s purchased lines',
    code: `from couchbase.options import QueryOptions

statement = """SELECT line.sku, SUM(line.quantity) AS units
FROM shop.sales.orders AS o UNNEST o.lines AS line
WHERE o.customerId = $customer
GROUP BY line.sku ORDER BY line.sku"""
for row in cluster.query(statement, QueryOptions(named_parameters={"customer": "customer::7"})):
    print(row["sku"], row["units"])`,
  },
  relatedServices: ['cb-json-keys', 'cb-indexes', 'cb-query-sdk'],
});
