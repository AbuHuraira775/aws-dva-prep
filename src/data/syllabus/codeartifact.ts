import { createService } from '@/data/syllabus/createService';

export const codeartifactSlug = 'codeartifact';

export const codeartifactService = createService({
  slug: codeartifactSlug,
  name: 'AWS CodeArtifact',
  domain: 'deployment',
  shortDescription: 'Store and proxy software dependencies in private repositories.',
  officialDocsUrl: 'https://docs.aws.amazon.com/codeartifact/latest/ug/welcome.html',
  whatIsIt:
    'CodeArtifact organizes packages into repositories under domains and can use upstream repositories or public external connections to resolve dependencies.',
  analogy:
    'A company parts counter stocks approved internal components and can order from outside suppliers.',
  capabilities: [
    'Private repositories and domains',
    'Upstream relationships',
    'Public package registry connections',
    'Short-lived authorization tokens',
    'Repository and domain resource policies',
  ],
  whenToUse: [
    'Publish internal libraries',
    'Centralize build dependency access',
    'Cache versions fetched from public registries',
  ],
  architectureExample:
    'CodeBuild authenticates to CodeArtifact with its IAM role and resolves dependencies from an internal npm repository.',
  cannotDo: [
    'Store OCI container images as a container registry',
    'Build or deploy packages itself',
    'Automatically establish package trust',
    'Prevent credential leaks if a client saves a token into source',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for supported package manager formats.',
      'Use controlled upstreams and origin controls to reduce dependency confusion risk.',
    ],
    vsAlternatives: [
      'Use ECR for images.',
      'Use S3 for general files rather than package resolution.',
    ],
    remember: [
      'Authorization tokens default to 12 hours and normally support 15 minutes to 12 hours.',
      'With assumed roles, duration 0 can align token expiry with the remaining role session.',
    ],
    traps: [
      'Fetching a token requires both CodeArtifact and STS permissions.',
      'Do not commit package-manager configuration containing tokens.',
    ],
    verdict: 'Keep dependency resolution and package publication governed by separate permissions.',
  },
  snippet: {
    language: 'bash',
    label: 'Authenticate npm for a short build session',
    code: `aws codeartifact login --tool npm --domain shop --repository npm \\
  --duration-seconds 900`,
  },
  relatedServices: ['codebuild', 'ecr', 'iam', 'sts'],
});
