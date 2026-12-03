import { createService } from '@/data/syllabus/createService';

export const secretsManagerSlug = 'secrets-manager';

export const secretsManagerService = createService({
  slug: secretsManagerSlug,
  name: 'AWS Secrets Manager',
  domain: 'security',
  shortDescription: 'Store sensitive values and coordinate their rotation.',
  officialDocsUrl: 'https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html',
  whatIsIt:
    'Secrets Manager stores versioned encrypted secrets, and can coordinate rotation with a supported managed integration or a Lambda function.',
  analogy:
    'A password safe maintains current and previous combinations and coordinates lock changes.',
  capabilities: [
    'Versioned secrets with staging labels',
    'KMS encryption',
    'Managed or Lambda-based rotation where supported',
    'Cross-Region replication',
    'Resource policies and CloudTrail audit integration',
  ],
  whenToUse: [
    'Rotate a database password',
    'Store third-party API tokens',
    'Distribute credentials to independently deployed workloads',
  ],
  architectureExample:
    'An ECS service retrieves the current database credential at runtime; rotation updates the database credential and promotes the new secret version.',
  cannotDo: [
    'Rotate arbitrary credentials without a supported integration or custom implementation',
    'Automatically refresh a value already injected in a running process',
    'Replace IAM workload roles',
    'Provide feature rollout strategies',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for credentials that need integrated rotation or secret lifecycle management.',
      'Cache reads with a sensible refresh interval.',
    ],
    vsAlternatives: [
      'Use Parameter Store for hierarchical configuration or encrypted values that do not need built-in rotation.',
      'Use AppConfig for controlled rollout of configuration changes.',
    ],
    remember: [
      'The secret value limit is 65,536 bytes.',
      'Scheduled deletion uses a 7–30 day recovery window unless explicitly forced without recovery.',
    ],
    traps: [
      'Never log SecretString.',
      'Verify workloads can pick up rotated credentials before retiring old values.',
    ],
    verdict: 'Pick Secrets Manager when the credential lifecycle is part of the requirement.',
  },
  snippet: {
    language: 'bash',
    label: "Check a secret's rotation configuration without fetching its value",
    code: `aws secretsmanager describe-secret --secret-id "$SECRET_ID" \\
  --query '{RotationEnabled:RotationEnabled,LastRotated:LastRotatedDate}'`,
  },
  relatedServices: ['kms', 'parameter-store', 'rds-aurora', 'appconfig'],
});
