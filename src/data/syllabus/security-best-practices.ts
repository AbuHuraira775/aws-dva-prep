import { createService } from '@/data/syllabus/createService';

export const securityBestPracticesSlug = 'security-best-practices';

export const securityBestPracticesService = createService({
  slug: securityBestPracticesSlug,
  name: 'AWS Security Best Practices',
  domain: 'security',
  shortDescription: 'Apply least privilege, short-lived access, and layered controls.',
  officialDocsUrl:
    'https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html',
  whatIsIt:
    'AWS secures the infrastructure of the cloud; customers remain responsible for their workloads and for configuring the controls exposed by each service.',
  analogy:
    'A landlord secures the building, while tenants handle their keys, belongings, and visitor policies.',
  capabilities: [
    'Root-account safeguards',
    'Federated human access',
    'Workload permissions through roles',
    'Encryption and secrets lifecycle',
    'Audit logging and permission review',
  ],
  whenToUse: [
    "Design a new workload's access model",
    'Remove stored access keys from delivery pipelines',
    'Investigate unexpected access to resources',
  ],
  architectureExample:
    'CI assumes a scoped role, a workload retrieves credentials under a separate runtime role, and CloudTrail records configured API activity.',
  cannotDo: [
    'Eliminate application authorization obligations',
    'Make encryption a substitute for access control',
    'Guarantee audit coverage without checking event selection',
    'Make long-lived access keys safe by hiding them in source',
  ],
  examVerdict: {
    chooseWhen: [
      'Use roles and scope permissions for both deployment and runtime.',
      'Enable audit and anomaly monitoring according to the risk.',
    ],
    vsAlternatives: [
      'Use IAM for access decisions, KMS for key control, and CloudTrail for API activity evidence.',
      'Use WAF and VPC controls at their respective network layers.',
    ],
    remember: [
      'CloudTrail Event History covers 90 days of regional management events.',
      'An applicable explicit deny takes precedence over an allow.',
    ],
    traps: [
      'Do not use the account root user for routine work.',
      'Not all CloudTrail data events are captured by default.',
    ],
    verdict: 'Start with identity and boundaries, then combine encryption and audit controls.',
  },
  snippet: {
    language: 'bash',
    label: 'Request the IAM credential report for an account review',
    code: `aws iam generate-credential-report
# When the report is ready, retrieve its base64-encoded contents.
aws iam get-credential-report --query Content --output text`,
  },
  relatedServices: ['iam', 'sts', 'kms', 'cloudtrail', 'secrets-manager'],
});
