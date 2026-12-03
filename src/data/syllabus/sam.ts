import { createService } from '@/data/syllabus/createService';

export const samSlug = 'sam';

export const samService = createService({
  slug: samSlug,
  name: 'AWS Serverless Application Model',
  domain: 'deployment',
  shortDescription:
    'Define and deploy serverless applications with concise templates and local tooling.',
  officialDocsUrl:
    'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html',
  whatIsIt:
    'SAM adds serverless resource types to CloudFormation; the SAM CLI can build, emulate, package, and deploy applications.',
  analogy: 'A modular building kit turns a short parts list into a complete blueprint.',
  capabilities: [
    'AWS::Serverless resource transform',
    'Managed policy templates',
    'Local Lambda and API testing with Docker',
    'Build and artifact packaging',
    'Traffic shifting through Lambda aliases and CodeDeploy',
  ],
  whenToUse: [
    'Build and test a Lambda API',
    'Declare Lambda event sources alongside functions',
    'Deploy a serverless stack with gradual traffic shifting',
  ],
  architectureExample:
    'A SAM template defines an API, function, Lambda alias, and rollback alarms; deployment builds artifacts before CloudFormation applies the change.',
  cannotDo: [
    'Perfectly reproduce AWS service integrations locally',
    'Bypass CloudFormation quotas',
    'Make gradual deployment work without an alias',
    'Test IAM policy enforcement faithfully in local emulation',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for serverless-first IaC and local testing workflows.',
      'Use AutoPublishAlias with DeploymentPreference for supported rollout.',
    ],
    vsAlternatives: [
      'Use plain CloudFormation for general templates without SAM abstractions.',
      'Use CDK for programmatic constructs and reuse.',
    ],
    remember: [
      'SAM uses the AWS::Serverless-2016-10-31 transform.',
      'Deployed functions still follow Lambda quotas, such as a maximum of 5 layers for ZIP-based functions.',
    ],
    traps: [
      'sam local invoke may need Docker and a realistic event payload.',
      'A successful local run is not proof of deployed permissions or connectivity.',
    ],
    verdict: 'Build and test locally, then validate the real deployed integrations.',
  },
  snippet: {
    language: 'bash',
    label: 'Build and invoke a declared Lambda function locally',
    code: `sam build
sam local invoke OrderFunction --event events/order.json`,
  },
  relatedServices: ['cloudformation', 'lambda', 'api-gateway', 'codedeploy'],
});
