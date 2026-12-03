import { createService } from '@/data/syllabus/createService';

export const parameterStoreSlug = 'parameter-store';

export const parameterStoreService = createService({
  slug: parameterStoreSlug,
  name: 'AWS Systems Manager Parameter Store',
  domain: 'security',
  shortDescription: 'Store hierarchical, versioned configuration and optional encrypted values.',
  officialDocsUrl:
    'https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html',
  whatIsIt:
    'Parameter Store holds named strings and lists and supports SecureString parameters encrypted with KMS.',
  analogy: 'A labeled filing cabinet organizes settings by application and environment.',
  capabilities: [
    'Hierarchical names',
    'String, StringList, and SecureString',
    'Versions and labels',
    'Standard and advanced tiers',
    'Advanced expiration and notification policies',
  ],
  whenToUse: [
    'Share configuration between workloads',
    'Separate production values by path',
    'Store encrypted values that do not require integrated rotation',
  ],
  architectureExample:
    'A Lambda reads /shop/prod/config/endpoint with a role scoped to that parameter, keeping deployments independent of config changes.',
  cannotDo: [
    'Automatically rotate external credentials',
    'Roll out feature flags by percentage',
    'Treat StringList as a general nested data format',
    'Make frequent remote reads free of throttling',
  ],
  examVerdict: {
    chooseWhen: [
      'Use it for hierarchical configuration or simple encrypted values.',
      'Use the advanced tier when larger values or parameter policies are required.',
    ],
    vsAlternatives: [
      'Use Secrets Manager for supported automated credential rotation.',
      'Use AppConfig for validated, gradual config deployments.',
    ],
    remember: [
      'Standard values are limited to 4 KB; advanced values to 8 KB.',
      'A parameter hierarchy supports up to 15 levels.',
    ],
    traps: [
      'With SecureString, use decryption explicitly and grant KMS access where required.',
      'Recursive path access can expose child parameters; design access around whole paths.',
    ],
    verdict:
      'Pick the tier and hierarchy deliberately, then scope permissions to the intended path.',
  },
  snippet: {
    language: 'bash',
    label: 'Read a nonsecret parameter by its full path',
    code: `aws ssm get-parameter --name /shop/prod/config/endpoint --query Parameter.Value --output text`,
  },
  relatedServices: ['secrets-manager', 'kms', 'appconfig', 'iam'],
});
