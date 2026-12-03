import { createService } from '@/data/syllabus/createService';

export const cloudtrailSlug = 'cloudtrail';

export const cloudtrailService = createService({
  slug: cloudtrailSlug,
  name: 'AWS CloudTrail',
  domain: 'troubleshooting',
  shortDescription: 'Audit supported AWS API activity and identify its principal.',
  officialDocsUrl:
    'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html',
  whatIsIt:
    'CloudTrail captures management and optionally selected data and other event types. Trails can deliver logs to durable storage.',
  analogy: 'A security ledger records who changed a lock, when, and through which entry point.',
  capabilities: [
    'Regional Event History',
    'Multi-Region and organization trails',
    'Data event selectors',
    'S3 and CloudWatch Logs delivery options',
    'Log file integrity validation',
  ],
  whenToUse: [
    'Identify who changed an IAM role',
    'Trace a security group change',
    'Record S3 object-level access when configured',
  ],
  architectureExample:
    'An organization trail delivers management events and selected S3 data events to a security account for investigation.',
  cannotDo: [
    'Provide application debug logs',
    'Show all data events in Event History',
    'Prevent the API changes it records',
    'Recover events that were never selected or delivered',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for actor, API action, and timestamp evidence.',
      'Enable data events explicitly where object-level auditing matters.',
    ],
    vsAlternatives: [
      'Use CloudWatch for app metrics and logs.',
      'Use X-Ray for call-chain latency.',
    ],
    remember: [
      'Event History displays 90 days of regional management events.',
      'A trail can be single- or multi-Region and record selected event classes.',
    ],
    traps: [
      'Looking up an S3 PutObject in Event History will not work because it is a data event.',
      'Inspect the right Region and account before concluding there is no record.',
    ],
    verdict: 'Decide which event classes you need before an incident occurs.',
  },
  snippet: {
    language: 'bash',
    label: 'Look for recent security group ingress changes',
    code: `aws cloudtrail lookup-events \\
  --lookup-attributes AttributeKey=EventName,AttributeValue=AuthorizeSecurityGroupIngress`,
  },
  relatedServices: ['iam', 's3', 'cloudwatch', 'security-best-practices'],
});
