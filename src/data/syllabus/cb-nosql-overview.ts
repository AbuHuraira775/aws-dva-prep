import { createService } from '@/data/syllabus/createService';

export const cbNosqlOverviewSlug = 'cb-nosql-overview';

export const cbNosqlOverviewService = createService({
  slug: cbNosqlOverviewSlug,
  name: 'Modeling with JSON documents',
  track: 'couchbase',
  domain: 'couchbase-overview',
  shortDescription:
    'Choose document boundaries around what an application reads and writes together.',
  officialDocsUrl: 'https://docs.couchbase.com/server/current/learn/data/document-data-model.html',
  whatIsIt:
    'Couchbase stores values under document keys. JSON documents can have different fields in the same collection, and a single document mutation is atomic.',
  analogy:
    'An order receipt keeps a snapshot of its line items together, but refers to the customer by ID rather than copying the whole customer profile.',
  capabilities: [
    'Embed objects and arrays that are usually read together.',
    'Reference independently updated entities by key.',
    'Read by key or query JSON fields with SQL++.',
  ],
  whenToUse: [
    'Embed a bounded list of order lines fetched with the order.',
    'Keep shared or independently growing data in separate documents.',
  ],
  architectureExample:
    'Checkout saves the price paid on each order line; changing tomorrow’s catalog price should not rewrite yesterday’s receipt.',
  cannotDo: [
    'A stored ID does not enforce a foreign key.',
    'Changing a shared entity does not automatically update embedded copies.',
  ],
  examVerdict: {
    chooseWhen: ['Embed when one read and one atomic update match the business operation.'],
    vsAlternatives: ['Reference a product when many orders need its current catalog information.'],
    remember: ['Flexible schema still requires an application contract for field names and types.'],
    traps: ['An unbounded history array can outgrow a useful document boundary.'],
    verdict: 'Start with access and update patterns, not one document per relational table.',
  },
  snippet: {
    language: 'json',
    label: 'Order document: reference the customer, embed the purchased lines',
    code: `{"customerId":"customer::7","lines":[{"sku":"A12","quantity":2,"unitPricePaid":15}]}`,
  },
  relatedServices: ['cb-json-keys', 'cb-kv-crud', 'cb-sqlplusplus'],
});
