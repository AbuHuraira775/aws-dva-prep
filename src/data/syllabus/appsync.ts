import { createService } from '@/data/syllabus/createService';

export const appsyncSlug = 'appsync';

export const appsyncService = createService({
  slug: appsyncSlug,
  name: 'AWS AppSync',
  domain: 'development',
  shortDescription: 'Build managed GraphQL APIs with real-time subscriptions.',
  officialDocsUrl: 'https://docs.aws.amazon.com/appsync/latest/devguide/what-is-appsync.html',
  whatIsIt:
    'AppSync maps GraphQL fields to resolvers backed by data sources such as DynamoDB, Lambda, and HTTP endpoints.',
  analogy: 'A concierge fulfills each part of a detailed request from the right department.',
  capabilities: [
    'GraphQL schemas and subscriptions',
    'JavaScript and VTL resolvers',
    'Pipeline resolvers',
    'Multiple authorization modes',
    'Optional API caching',
  ],
  whenToUse: [
    'Expose data shaped by client queries',
    'Build real-time dashboards',
    'Combine data sources in a single typed API',
  ],
  architectureExample:
    'A GraphQL mutation writes an order to DynamoDB and a subscription notifies authorized client connections.',
  cannotDo: [
    'Store application records without a data source',
    'Infer per-record permissions automatically',
    'Invoke GraphQL subscriptions directly from arbitrary DynamoDB changes',
    'Replace a general REST interface when clients require REST',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for GraphQL with managed resolution and real-time updates.',
      'Use a pipeline resolver when a field needs multiple ordered steps.',
    ],
    vsAlternatives: [
      'Use API Gateway for REST or HTTP route semantics.',
      'Use Lambda for computation a resolver cannot express.',
    ],
    remember: [
      'AppSync GraphQL supports 5 authorization modes, including IAM and Cognito user pools.',
      'Verify configurable quotas for resolver complexity and request rate in AWS docs.',
    ],
    traps: [
      'A GraphQL response can include both data and errors.',
      'GraphQL subscription payloads depend on the triggering mutation selection set.',
    ],
    verdict:
      'Pick AppSync when schema-driven queries and subscriptions are first-class requirements.',
  },
  snippet: {
    language: 'bash',
    label: 'Inspect supported and configured API metadata',
    code: `aws appsync get-graphql-api --api-id "$API_ID" \\
  --query 'graphqlApi.{URLs:uris,Auth:authenticationType}'`,
  },
  relatedServices: ['dynamodb', 'lambda', 'api-gateway', 'cognito'],
});
