import { createService } from '@/data/syllabus/createService';

export const codebuildSlug = 'codebuild';

export const codebuildService = createService({
  slug: codebuildSlug,
  name: 'AWS CodeBuild',
  domain: 'deployment',
  shortDescription: 'Compile, test, and package source in managed build environments.',
  officialDocsUrl: 'https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html',
  whatIsIt:
    'CodeBuild executes buildspec commands in managed or custom images using a project service role.',
  analogy: 'A temporary workbench arrives with defined tools and disappears when the job finishes.',
  capabilities: [
    'Buildspec phases and artifacts',
    'Managed and custom build images',
    'Environment variables and sensitive value integrations',
    'Caching and batch builds',
    'CloudWatch Logs integration',
  ],
  whenToUse: [
    'Test pull requests',
    'Package deployment artifacts',
    'Build and push container images',
  ],
  architectureExample:
    'A pipeline feeds source to CodeBuild, which runs tests and writes a build artifact for deployment.',
  cannotDo: [
    'Automatically orchestrate a complete release pipeline',
    'Deploy every artifact simply by building it',
    'Persist all local state between builds',
    'Make plaintext environment values secure',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for managed execution of test and packaging jobs.',
      'Use a buildspec to version the steps alongside source.',
    ],
    vsAlternatives: [
      'Use CodePipeline to coordinate stages.',
      'Use CodeDeploy to roll revisions into supported compute targets.',
    ],
    remember: [
      'The buildspec recommended schema is version 0.2.',
      'Build timeout is configurable from 5 to 2,160 minutes; verify project-specific quotas.',
    ],
    traps: [
      'Some Docker build configurations require privileged mode; only enable when needed.',
      'Build commands use the project role, not the identity that started the build.',
    ],
    verdict: 'Use a reproducible build image and a narrowly scoped service role.',
  },
  snippet: {
    language: 'bash',
    label: 'Start a managed build',
    code: `aws codebuild start-build --project-name shop-ci --query 'build.id' --output text`,
  },
  relatedServices: ['codepipeline', 'codedeploy', 'ecr', 'cloudwatch'],
});
