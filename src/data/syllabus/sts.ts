import { createService } from '@/data/syllabus/createService';

export const stsSlug = 'sts';

export const stsService = createService({
  slug: stsSlug,
  name: 'AWS Security Token Service',
  domain: 'security',
  shortDescription: 'Obtain short-lived credentials for AWS requests.',
  officialDocsUrl: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp.html',
  whatIsIt:
    'STS issues session credentials consisting of an access key ID, secret access key, session token, and expiration.',
  analogy: 'A visitor desk issues a badge that expires and only opens approved doors.',
  capabilities: [
    'AssumeRole sessions',
    'Web identity federation',
    'SAML federation',
    'Session policies and tags',
    'Regional endpoints',
  ],
  whenToUse: [
    'Run CI jobs without stored access keys',
    'Access resources in another account via a role',
    'Turn an approved federated identity into AWS credentials',
  ],
  architectureExample:
    'A CI runner exchanges an OIDC token for a role session whose trust conditions restrict the accepted repository.',
  cannotDo: [
    'Create IAM roles or policies',
    'Make expired credentials usable',
    'Widen a role through an inline session policy',
    'Store arbitrary application secrets',
  ],
  examVerdict: {
    chooseWhen: [
      'Prefer temporary role sessions for cross-account and federated access.',
      'Use trust-policy conditions for the intended identity provider and audience.',
    ],
    vsAlternatives: [
      'IAM defines roles and policies; STS issues credentials for sessions.',
      'Cognito user pools issue app tokens, not AWS API credentials by themselves.',
    ],
    remember: [
      "AssumeRole sessions have a 15-minute minimum and use the role's configured maximum, between 1 and 12 hours.",
      'Role chaining is limited to 1 hour.',
    ],
    traps: [
      'Temporary credentials require the session token.',
      'Use an external ID for appropriate third-party cross-account access; it does not replace least privilege.',
    ],
    verdict: 'Define who may assume the role before distributing any credentials.',
  },
  snippet: {
    language: 'bash',
    label: 'Assume a permitted role without printing its credentials',
    code: `aws sts assume-role --role-arn "$ROLE_ARN" --role-session-name deployment \\
  --query 'AssumedRoleUser.Arn' --output text`,
  },
  relatedServices: ['iam', 'cognito', 'codepipeline', 'security-best-practices'],
});
