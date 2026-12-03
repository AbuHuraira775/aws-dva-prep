import { createService } from '@/data/syllabus/createService';

export const elasticBeanstalkSlug = 'elastic-beanstalk';

export const elasticBeanstalkService = createService({
  slug: elasticBeanstalkSlug,
  name: 'AWS Elastic Beanstalk',
  domain: 'deployment',
  shortDescription: 'Deploy web applications on managed environment templates.',
  officialDocsUrl: 'https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html',
  whatIsIt:
    'Elastic Beanstalk provisions resources such as EC2, Auto Scaling, and a load balancer according to the selected platform and environment configuration.',
  analogy:
    'A property manager furnishes a standard storefront while the tenant supplies the business.',
  capabilities: [
    'Managed application platforms',
    'Web and worker tiers',
    'Health reporting',
    'Multiple deployment policies',
    'Saved configurations and environment cloning',
  ],
  whenToUse: [
    'Deploy a conventional web app with minimal infrastructure setup',
    'Run a managed worker tier backed by SQS',
    'Release a new environment then swap application traffic',
  ],
  architectureExample:
    'A pipeline uploads a web app version and deploys to a cloned environment; the team verifies health and swaps environment CNAMEs.',
  cannotDo: [
    'Make underlying EC2 instances serverless',
    'Treat a local instance disk as shared durable storage',
    'Provide ECS-style task scheduling for all Beanstalk platforms',
    'Control every infrastructure detail without configuration or escape hatches',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for a supported application platform with conventional hosting needs.',
      'Use immutable or blue/green techniques when release isolation matters.',
    ],
    vsAlternatives: [
      'Use ECS for container-native scheduling and task control.',
      'Use Lambda for event-driven functions with short runtimes.',
    ],
    remember: [
      'Beanstalk has 2 environment tiers: web server and worker.',
      'Application source bundles can be up to 500 MB and should not include an extra top-level parent directory.',
    ],
    traps: [
      'Keep persistent databases independent of a replaceable environment.',
      'All-at-once deployment can cause downtime.',
    ],
    verdict:
      'Pick Beanstalk when a managed app environment is more important than fine-grained container orchestration.',
  },
  snippet: {
    language: 'bash',
    label: 'Inspect environment health and deployment status',
    code: `aws elasticbeanstalk describe-environments --environment-names shop-prod \\
  --query 'Environments[0].{Status:Status,Health:Health}'`,
  },
  relatedServices: ['cloudformation', 'elb', 'ecs', 'codepipeline'],
});
