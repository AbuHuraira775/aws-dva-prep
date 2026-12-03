import { createService } from '@/data/syllabus/createService';

export const efsSlug = 'efs';

export const efsService = createService({
  slug: efsSlug,
  name: 'Amazon EFS',
  domain: 'development',
  shortDescription: 'Mount a managed elastic NFS file system from multiple workloads.',
  officialDocsUrl: 'https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html',
  whatIsIt: 'EFS exposes a common filesystem to supported Linux clients through VPC mount targets.',
  analogy: 'A shared workshop cabinet lets multiple teams open and modify the same files.',
  capabilities: [
    'NFSv4 access',
    'Regional and One Zone options',
    'Access points with enforced identities and root directories',
    'Lifecycle storage classes',
    'Concurrent clients across compute services',
  ],
  whenToUse: [
    'Share assets across ECS tasks',
    'Give a Lambda function access to large shared model files',
    'Migrate a Linux application that expects a shared POSIX path',
  ],
  architectureExample:
    'Lambda functions connect through VPC subnets to EFS mount targets, and an access point scopes the application directory.',
  cannotDo: [
    'Replace an object API or relational database',
    'Provide SMB shares for Windows clients',
    'Expose a private mount target directly to the internet',
    'Eliminate application-level file coordination',
  ],
  examVerdict: {
    chooseWhen: [
      'Use it when several clients need ordinary paths and file operations.',
      'Use an access point to isolate applications sharing a file system.',
    ],
    vsAlternatives: [
      'Use S3 for objects and lifecycle-heavy storage.',
      'Use EBS for block storage attached to EC2 workloads.',
    ],
    remember: [
      'NFS uses TCP port 2049; EFS supports NFSv4.0 and 4.1.',
      'Lambda requires an EFS access point and a local mount path under /mnt/.',
    ],
    traps: [
      'Check the mount target security group and VPC DNS before debugging file permissions.',
      'One Zone storage is not multi-AZ storage.',
    ],
    verdict: 'Choose EFS when sharing a filesystem, not merely when sharing data.',
  },
  snippet: {
    language: 'bash',
    label: 'Find network mount targets for an EFS file system',
    code: `aws efs describe-mount-targets --file-system-id "$FILE_SYSTEM_ID"`,
  },
  relatedServices: ['lambda', 'ecs', 's3', 'vpc-basics'],
});
