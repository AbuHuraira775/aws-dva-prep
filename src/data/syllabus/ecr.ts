import { createService } from '@/data/syllabus/createService';

export const ecrSlug = 'ecr';

export const ecrService = createService({
  slug: ecrSlug,
  name: 'Amazon Elastic Container Registry',
  domain: 'deployment',
  shortDescription: 'Store and distribute OCI container images.',
  officialDocsUrl: 'https://docs.aws.amazon.com/AmazonECR/latest/userguide/what-is-ecr.html',
  whatIsIt:
    'ECR stores repositories of image layers and manifests for deployments such as ECS, EKS, and Lambda container images.',
  analogy: 'A secure warehouse catalogs package versions and ships them to runtimes.',
  capabilities: [
    'Private and public repositories',
    'IAM authentication and repository policies',
    'Tag mutability controls',
    'Lifecycle policies',
    'Basic and enhanced scanning options',
  ],
  whenToUse: [
    'Publish a build image for ECS',
    'Pin production deployments to immutable content',
    'Expire old development images',
  ],
  architectureExample:
    'CodeBuild pushes an image, the release uses its digest, and the ECS execution role authenticates to pull it.',
  cannotDo: [
    'Run or schedule containers',
    'Automatically rebuild an image after finding vulnerabilities',
    'Make a mutable tag reproducible',
    'Replace workload IAM permissions',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it as the registry for AWS container deployments.',
      'Pin a digest or enforce your tagging policy for repeatability.',
    ],
    vsAlternatives: ['Use ECS to run images.', 'Use CodeArtifact for application package formats.'],
    remember: [
      'Docker registry authorization tokens remain valid for 12 hours.',
      'Lambda container images have a separate 10 GB uncompressed limit.',
    ],
    traps: [
      'Authenticating Docker does not grant repository actions not allowed by IAM.',
      'Review lifecycle expiry policies to protect images used for rollback.',
    ],
    verdict: 'ECR holds images; build, scan remediation, and rollout belong elsewhere.',
  },
  snippet: {
    language: 'bash',
    label: 'List tagged images and their digests',
    code: `aws ecr describe-images --repository-name shop-api --filter tagStatus=TAGGED \\
  --query 'imageDetails[].{Tags:imageTags,Digest:imageDigest}'`,
  },
  relatedServices: ['ecs', 'codebuild', 'codeartifact', 'lambda'],
});
