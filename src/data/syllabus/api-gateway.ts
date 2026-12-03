import { createService } from '@/data/syllabus/createService';

export const apiGatewaySlug = 'api-gateway';

export const apiGatewayService = createService({
  slug: apiGatewaySlug,
  name: 'Amazon API Gateway',
  domain: 'development',
  shortDescription: 'Publish, secure, and monitor HTTP, REST, and WebSocket APIs.',
  officialDocsUrl: 'https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html',
  whatIsIt:
    'API Gateway matches incoming traffic to routes or methods and invokes backend integrations such as Lambda, AWS services, or HTTP endpoints.',
  analogy: 'A receptionist checks credentials and directs each visitor to the right team.',
  capabilities: [
    'HTTP and REST API types',
    'WebSocket route handling',
    'Authorizers and IAM authorization',
    'Throttling and stages',
    'REST API request validation and optional stage caching',
  ],
  whenToUse: [
    'Expose a Lambda-backed API',
    'Apply API-level authentication and throttling',
    'Maintain client WebSocket connections',
  ],
  architectureExample:
    'An HTTP API validates a Cognito access token using a JWT authorizer before invoking an orders Lambda.',
  cannotDo: [
    'Execute business logic without an integration',
    'Make usage-plan API keys a security boundary',
    'Offer REST API usage plans on HTTP APIs',
    'Make throttling a hard spending cap',
  ],
  examVerdict: {
    chooseWhen: [
      'Pick HTTP APIs for straightforward JWT-protected endpoints.',
      'Pick REST APIs for API keys, usage plans, or private API endpoints.',
    ],
    vsAlternatives: [
      'Use ALB when the main need is distributing traffic among HTTP targets.',
      'Use AppSync when clients query a GraphQL schema.',
    ],
    remember: [
      'REST APIs and HTTP APIs have a 10 MB payload limit; integration limits may be lower.',
      'HTTP API integration timeout is up to 30 seconds; some REST API types support quota increases beyond 29 seconds.',
    ],
    traps: [
      'API keys track usage and are not authentication.',
      'Lambda proxy responses must conform to the configured payload format.',
    ],
    verdict: 'Select the API type by feature requirements, then check integration limits.',
  },
  snippet: {
    language: 'bash',
    label: 'List HTTP and WebSocket APIs',
    code: `aws apigatewayv2 get-apis --query 'Items[].{Name:Name,Type:ProtocolType}'`,
  },
  relatedServices: ['lambda', 'cognito', 'appsync', 'elb'],
});
