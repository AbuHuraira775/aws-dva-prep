import { createService } from '@/data/syllabus/createService';

export const codepipelineSlug = 'codepipeline';

export const codepipelineService = createService({
  slug: codepipelineSlug,
  name: 'AWS CodePipeline',
  domain: 'deployment',
  shortDescription: 'Coordinate continuous delivery from source to production.',
  officialDocsUrl: 'https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html',
  whatIsIt:
    'CodePipeline moves artifacts through ordered stages; actions integrate source providers, build services, approvals, deployment services, and custom providers.',
  analogy: 'A release assembly line passes signed-off packages from one station to the next.',
  capabilities: [
    'Ordered stages and action run orders',
    'Artifacts in an S3 artifact store',
    'Manual approvals',
    'Integrated source, build, and deploy providers',
    'Multiple execution modes on supported pipeline types',
  ],
  whenToUse: [
    'Connect repository changes to tests and deployment',
    'Add production approvals',
    'Coordinate releases across accounts or Regions',
  ],
  architectureExample:
    'A source revision triggers CodeBuild; after a manual approval, CodeDeploy shifts traffic to the new revision.',
  cannotDo: [
    'Compile source without a build action',
    'Host deployed application code',
    'Remove cross-account artifact and role configuration',
    'Make failed downstream deployments roll back universally',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it to orchestrate an auditable release workflow.',
      'Use separate action roles and encrypted artifact stores for cross-account flows.',
    ],
    vsAlternatives: [
      'Use CodeBuild for command execution.',
      'Use CodeDeploy for application rollout, not pipeline coordination.',
    ],
    remember: [
      'Pipelines need at least 2 stages; the first stage must include a source action and can contain only source actions.',
      'Manual approval expires after 7 days.',
    ],
    traps: [
      'Actions sharing a run order can run in parallel.',
      'A cross-Region action needs a regional artifact store; cross-account access also needs compatible bucket/key policies.',
    ],
    verdict: 'Think in artifacts, roles, and explicit promotion steps.',
  },
  snippet: {
    language: 'bash',
    label: 'Start a pipeline and print its execution ID',
    code: `aws codepipeline start-pipeline-execution --name shop-release \\
  --query pipelineExecutionId --output text`,
  },
  relatedServices: ['codebuild', 'codedeploy', 'cloudformation', 's3'],
});
