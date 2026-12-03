import { createService } from '@/data/syllabus/createService';

export const s3Slug = 's3';

export const s3Service = createService({
  slug: s3Slug,
  name: 'Amazon S3',
  domain: 'development',
  shortDescription: 'Store and retrieve objects by key in a bucket.',
  officialDocsUrl: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html',
  whatIsIt:
    'S3 is durable object storage with versioning, lifecycle management, encryption, and strong read-after-write consistency for object operations.',
  analogy: 'A warehouse stores sealed packages, each with a labeled shelf address.',
  capabilities: [
    'Storage classes and lifecycle rules',
    'Versioning and replication',
    'Multipart uploads',
    'Presigned URLs',
    'Object event notifications',
  ],
  whenToUse: [
    'Serve or distribute static assets',
    'Store backups and analytics inputs',
    'Let clients upload directly without permanent credentials',
  ],
  architectureExample:
    'A browser uploads via a presigned URL; an object notification puts processing work onto SQS.',
  cannotDo: [
    'Provide general-purpose POSIX file semantics',
    'Update an arbitrary byte range in a general-purpose bucket object',
    'Guarantee exactly-once ordered notifications',
    'Make a website endpoint support HTTPS natively',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for durable blobs and artifact storage.',
      'Choose multipart upload for large or unreliable transfers.',
    ],
    vsAlternatives: [
      'Use EFS for shared file-system semantics.',
      'Use CloudFront for edge caching and HTTPS in front of a private REST origin.',
    ],
    remember: [
      'A single PUT supports up to 5 GB; use multipart upload for larger objects.',
      'Multipart allows up to 10,000 parts and a maximum object size of 48.8 TiB per the current S3 quota docs.',
    ],
    traps: [
      "Presigned URLs inherit the creator's permissions and may expire when temporary credentials expire.",
      'Multipart ETags are not necessarily full-object MD5 checksums.',
    ],
    verdict: 'Use object keys as identifiers and store queryable metadata elsewhere when needed.',
  },
  snippet: {
    language: 'bash',
    label: 'Upload an encrypted object with CLI',
    code: `aws s3api put-object --bucket "$BUCKET" --key assets/logo.png \\
  --body logo.png --server-side-encryption aws:kms --ssekms-key-id "$KEY_ARN"`,
  },
  relatedServices: ['cloudfront', 'efs', 'sqs', 'kms'],
});
