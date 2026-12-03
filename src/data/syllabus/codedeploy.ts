import { createService } from '@/data/syllabus/createService';

export const codedeploySlug = 'codedeploy';

export const codedeployService = createService({
  slug: codedeploySlug,
  name: 'AWS CodeDeploy',
  domain: 'deployment',
  shortDescription: 'Automate deployments with traffic control and lifecycle hooks.',
  officialDocsUrl: 'https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html',
  whatIsIt:
    'CodeDeploy rolls revisions into EC2/on-premises workloads, Lambda aliases, or ECS services according to an AppSpec and deployment configuration.',
  analogy:
    'A release conductor brings new performers onstage in rehearsed steps and can revert the show.',
  capabilities: [
    'EC2/on-premises AppSpec hooks',
    'EC2 in-place and EC2 blue/green deployment',
    'Lambda alias traffic shifting',
    'ECS blue/green target groups',
    'Alarm-triggered stop and rollback',
  ],
  whenToUse: [
    'Roll out a revision across EC2 instances',
    'Canary-test a new Lambda version',
    'Validate a new ECS task set before rerouting traffic',
  ],
  architectureExample:
    'SAM publishes a checkout Lambda version; CodeDeploy directs 10 percent of alias traffic to it and rolls back if a CloudWatch error alarm fires.',
  cannotDo: [
    'Compile or test source before producing a revision',
    'Run an in-place CodeDeploy deployment to Lambda or ECS',
    'Run the CodeDeploy agent on Lambda or ECS tasks',
    'Undo arbitrary persisted data changes on application rollback',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it when a supported target needs controlled rollout and rollback.',
      'Ensure lifecycle validation and CloudWatch alarms detect bad releases.',
    ],
    vsAlternatives: [
      'Use CodeBuild to build the revision.',
      'Use CloudFormation to manage the supporting infrastructure.',
    ],
    remember: [
      'EC2 supports in-place and blue/green; on-premises instances support in-place only.',
      'Lambda and ECS CodeDeploy deployments use blue/green and support all-at-once, linear, or canary traffic shifting where compatible.',
    ],
    traps: [
      'A Lambda release needs version and alias metadata.',
      'EC2/on-premises deployments need the agent; Lambda and ECS do not.',
    ],
    verdict: 'Match deployment type and hooks to the compute platform.',
  },
  snippet: {
    language: 'bash',
    label: 'Check a deployment outcome',
    code: `aws deploy get-deployment --deployment-id "$DEPLOYMENT_ID" \\
  --query 'deploymentInfo.{Status:status,Error:errorInformation}'`,
  },
  relatedServices: ['codepipeline', 'codebuild', 'ecs', 'lambda', 'cloudwatch'],
});
