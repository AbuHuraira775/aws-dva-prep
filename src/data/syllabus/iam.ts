import { createService } from '@/data/syllabus/createService';

export const iamSlug = 'iam';

export const iamService = createService({
  slug: iamSlug,
  name: 'AWS Identity and Access Management',
  domain: 'security',
  shortDescription: 'Define which AWS principals can perform which actions.',
  officialDocsUrl: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html',
  whatIsIt:
    'IAM evaluates identity and resource policies, along with applicable boundaries, organization controls, and session policies, when authorizing requests.',
  analogy:
    'A building issues badges, but door rules and building-wide restrictions also determine entry.',
  capabilities: [
    'IAM roles and trust policies',
    'Identity-based policies',
    'Resource-based policies where supported',
    'Permissions boundaries',
    'Condition keys and tag-based access',
  ],
  whenToUse: [
    'Give a workload access to AWS APIs',
    'Delegate cross-account access',
    'Constrain delegated permission administration',
  ],
  architectureExample:
    'A Lambda execution role can get objects under one input prefix and write logs only to its application log groups.',
  cannotDo: [
    'Override an applicable explicit deny with an allow',
    'Grant permissions through a permissions boundary alone',
    'Replace application end-user authorization',
    'Make a role trust policy grant S3 data access',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose a workload role and scope actions, resources, and conditions.',
      'Use boundaries as guardrails for delegated role creation.',
    ],
    vsAlternatives: [
      'Use STS when obtaining temporary credential sessions.',
      'Use Cognito when managing application identities or federating app users.',
    ],
    remember: [
      'Up to 10 managed policies per role by default; verify adjustable limits in IAM docs.',
      'A role trust policy and permissions policies answer two distinct questions.',
    ],
    traps: [
      'For typical cross-account role assumption, both sides must allow it.',
      'An explicit deny wins if it applies to the request.',
    ],
    verdict: 'Identify the calling principal and distinguish trust from permissions.',
  },
  snippet: {
    language: 'bash',
    label: 'Simulate access to an object for an example role',
    code: `aws iam simulate-principal-policy --policy-source-arn "$ROLE_ARN" \\
  --action-names s3:GetObject --resource-arns "arn:aws:s3:::$BUCKET/input/order.json"`,
  },
  relatedServices: ['sts', 'lambda', 'cognito', 'security-best-practices'],
});
