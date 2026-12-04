import { createService } from '@/data/syllabus/createService';

export const cbImportMemorySlug = 'cb-import-memory';

export const cbImportMemoryService = createService({
  slug: cbImportMemorySlug,
  name: 'Import data and size bucket memory',
  track: 'couchbase',
  domain: 'capella-setup',
  shortDescription:
    'Load records into the intended collection and distinguish RAM quota from disk capacity.',
  officialDocsUrl: 'https://docs.couchbase.com/server/current/tools/cbimport.html',
  whatIsIt:
    'An import maps each source record to a document key and a target collection. A persistent Couchbase bucket stores data on disk and uses its memory quota to keep frequently accessed data available in RAM.',
  analogy:
    'Disk is the stockroom and RAM is the counter. Importing more stock does not make the counter larger.',
  capabilities: [
    'Load sample data or import application records.',
    'Derive deterministic keys from a unique source field.',
    'Monitor resident data, memory pressure, and disk usage after a load.',
  ],
  whenToUse: [
    'Seed a lab with JSON records for SQL++ exercises.',
    'Plan memory for the active working set and allow capacity for replicas and overhead.',
  ],
  architectureExample:
    'A catalog import derives product::A12 from sku A12. After loading, verify that key in the products collection and compare the document count to the number of unique source keys.',
  cannotDo: [
    'A larger disk does not increase bucket RAM quota.',
    'Evicting a persisted value from memory does not delete its document from disk.',
  ],
  examVerdict: {
    chooseWhen: ['Use stable, unique keys when a repeated import should address the same records.'],
    vsAlternatives: [
      'Generating fresh IDs on every run can create duplicates instead of updating existing data.',
    ],
    remember: [
      'JSON Lines has one complete JSON value per line, not one array around all records.',
    ],
    traps: [
      'Duplicate generated keys can overwrite documents; source row count need not equal final document count.',
    ],
    verdict: 'Validate the format, key rule, and target before judging an import by its size.',
  },
  snippet: {
    language: 'bash',
    label: 'Import JSON Lines using SKU-based keys into an existing collection',
    code: `cbimport json -c "$CB_URL" -u "$CB_USER" -p "$CB_PASSWORD" \\
  -b shop -d file://products.jsonl -f lines -g 'product::%sku%' \\
  --scope-collection-exp catalog.products`,
  },
  relatedServices: ['cb-capella', 'cb-buckets-scopes', 'cb-json-keys'],
});
