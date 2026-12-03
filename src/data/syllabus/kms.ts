import { createService } from '@/data/syllabus/createService';

export const kmsSlug = 'kms';

export const kmsService = createService({
  slug: kmsSlug,
  name: 'AWS Key Management Service',
  domain: 'security',
  shortDescription: 'Control cryptographic keys and authorized use of those keys.',
  officialDocsUrl: 'https://docs.aws.amazon.com/kms/latest/developerguide/overview.html',
  whatIsIt:
    'KMS protects key material and brokers cryptographic operations. Services often use envelope encryption with a data key protected by a KMS key.',
  analogy: 'A vault protects the master key while individual lockboxes use separate keys.',
  capabilities: [
    'Symmetric and asymmetric KMS keys',
    'Key policies and grants',
    'Envelope encryption data-key generation',
    'Rotation for supported customer-managed keys',
    'Multi-Region key options',
  ],
  whenToUse: [
    'Control encryption for S3, EBS, or secrets',
    'Encrypt large application data using data keys',
    'Audit authorized cryptographic use',
  ],
  architectureExample:
    'An uploader encrypts objects using S3 SSE-KMS; the bucket policy controls object access and the key policy controls permitted key use.',
  cannotDo: [
    'Encrypt an arbitrarily large file directly with Encrypt',
    'Export the plaintext material of standard KMS-generated keys',
    'Rotate already stored ciphertext merely by rotating key material',
    'Replace authorization to the protected S3 object or secret',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose KMS for managed key control and encryption integrations.',
      'Use a customer-managed key when explicit key policy control is required.',
    ],
    vsAlternatives: [
      'Use Secrets Manager to manage secret values and rotation.',
      'Use the AWS Encryption SDK for client-side envelope encryption of large data.',
    ],
    remember: [
      'Symmetric Encrypt accepts up to 4,096 bytes of plaintext.',
      'Scheduled key deletion has a 7–30 day waiting period.',
    ],
    traps: [
      'IAM permissions must be effective under the KMS key policy.',
      'Dropping the encryption context used at encryption can break decryption.',
    ],
    verdict: 'Use KMS for the keys, not as bulk data storage.',
  },
  snippet: {
    language: 'bash',
    label: "Inspect a key's state and origin",
    code: `aws kms describe-key --key-id "$KEY_ARN" --query 'KeyMetadata.{State:KeyState,Origin:Origin}'`,
  },
  relatedServices: ['s3', 'secrets-manager', 'parameter-store', 'cloudtrail'],
});
