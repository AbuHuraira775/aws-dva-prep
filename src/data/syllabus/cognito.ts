import { createService } from '@/data/syllabus/createService';

export const cognitoSlug = 'cognito';

export const cognitoService = createService({
  slug: cognitoSlug,
  name: 'Amazon Cognito',
  domain: 'security',
  shortDescription:
    'Authenticate application users and optionally federate them to AWS credentials.',
  officialDocsUrl:
    'https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html',
  whatIsIt:
    'User pools implement user directories and issue tokens. Identity pools exchange supported identities for temporary AWS credentials through configured IAM roles.',
  analogy:
    'One desk issues a membership card; a second desk exchanges it for a temporary facilities pass.',
  capabilities: [
    'User registration and sign-in',
    'OAuth 2.0 and OIDC flows',
    'Federation with external identity providers',
    'MFA and Lambda triggers',
    'Identity pool role mapping',
  ],
  whenToUse: [
    'Add sign-in to a web or mobile application',
    'Authorize an API with user-pool access tokens',
    'Grant app users limited direct AWS access',
  ],
  architectureExample:
    'A browser signs in with authorization code plus PKCE; an API Gateway JWT authorizer checks access-token scopes.',
  cannotDo: [
    'Make user-pool JWTs usable as AWS SigV4 credentials',
    'Replace record-level authorization in application code',
    'Keep a client secret safe in a public browser app',
    "Update a token already issued when a user's groups change",
  ],
  examVerdict: {
    chooseWhen: [
      'Choose user pools for app authentication.',
      'Add identity pools only when the client needs AWS credentials.',
    ],
    vsAlternatives: [
      'Use IAM and STS for workload access.',
      'Use API Gateway authorizers to enforce API access based on tokens.',
    ],
    remember: [
      'Access and ID token validity are configurable from 5 minutes to 1 day.',
      'Refresh token validity is configurable from 60 minutes to 10 years.',
    ],
    traps: [
      'Do not treat an ID token as an API access token.',
      'Validate issuer, token use, and client or audience as appropriate.',
    ],
    verdict: 'Separate proof of identity, API authorization, and temporary AWS credentials.',
  },
  snippet: {
    language: 'bash',
    label: "Inspect an app client's enabled OAuth flows",
    code: `aws cognito-idp describe-user-pool-client --user-pool-id "$POOL_ID" \\
  --client-id "$CLIENT_ID" --query 'UserPoolClient.AllowedOAuthFlows'`,
  },
  relatedServices: ['iam', 'sts', 'api-gateway', 'appsync'],
});
