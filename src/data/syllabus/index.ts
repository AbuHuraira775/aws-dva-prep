import { parseSyllabusService } from '@/data/schemas';
import type { ExamDomain } from '@/types/exam';

import { lambdaService } from './lambda';
import { apiGatewayService } from './api-gateway';
import { stepFunctionsService } from './step-functions';
import { eventbridgeService } from './eventbridge';
import { sqsService } from './sqs';
import { snsService } from './sns';
import { kinesisService } from './kinesis';
import { appsyncService } from './appsync';
import { s3Service } from './s3';
import { dynamodbService } from './dynamodb';
import { rdsAuroraService } from './rds-aurora';
import { elasticacheService } from './elasticache';
import { efsService } from './efs';
import { bedrockService } from './bedrock';
import { iamService } from './iam';
import { stsService } from './sts';
import { cognitoService } from './cognito';
import { kmsService } from './kms';
import { secretsManagerService } from './secrets-manager';
import { parameterStoreService } from './parameter-store';
import { acmService } from './acm';
import { wafService } from './waf';
import { securityBestPracticesService } from './security-best-practices';
import { cloudformationService } from './cloudformation';
import { samService } from './sam';
import { cdkService } from './cdk';
import { codebuildService } from './codebuild';
import { codedeployService } from './codedeploy';
import { codepipelineService } from './codepipeline';
import { codeartifactService } from './codeartifact';
import { elasticBeanstalkService } from './elastic-beanstalk';
import { ecsService } from './ecs';
import { ecrService } from './ecr';
import { amplifyService } from './amplify';
import { appconfigService } from './appconfig';
import { cloudwatchService } from './cloudwatch';
import { xRayService } from './x-ray';
import { cloudtrailService } from './cloudtrail';
import { cloudfrontService } from './cloudfront';
import { elbService } from './elb';
import { vpcBasicsService } from './vpc-basics';

export { lambdaSlug } from './lambda';
export { apiGatewaySlug } from './api-gateway';
export { stepFunctionsSlug } from './step-functions';
export { eventbridgeSlug } from './eventbridge';
export { sqsSlug } from './sqs';
export { snsSlug } from './sns';
export { kinesisSlug } from './kinesis';
export { appsyncSlug } from './appsync';
export { s3Slug } from './s3';
export { dynamodbSlug } from './dynamodb';
export { rdsAuroraSlug } from './rds-aurora';
export { elasticacheSlug } from './elasticache';
export { efsSlug } from './efs';
export { bedrockSlug } from './bedrock';
export { iamSlug } from './iam';
export { stsSlug } from './sts';
export { cognitoSlug } from './cognito';
export { kmsSlug } from './kms';
export { secretsManagerSlug } from './secrets-manager';
export { parameterStoreSlug } from './parameter-store';
export { acmSlug } from './acm';
export { wafSlug } from './waf';
export { securityBestPracticesSlug } from './security-best-practices';
export { cloudformationSlug } from './cloudformation';
export { samSlug } from './sam';
export { cdkSlug } from './cdk';
export { codebuildSlug } from './codebuild';
export { codedeploySlug } from './codedeploy';
export { codepipelineSlug } from './codepipeline';
export { codeartifactSlug } from './codeartifact';
export { elasticBeanstalkSlug } from './elastic-beanstalk';
export { ecsSlug } from './ecs';
export { ecrSlug } from './ecr';
export { amplifySlug } from './amplify';
export { appconfigSlug } from './appconfig';
export { cloudwatchSlug } from './cloudwatch';
export { xRaySlug } from './x-ray';
export { cloudtrailSlug } from './cloudtrail';
export { cloudfrontSlug } from './cloudfront';
export { elbSlug } from './elb';
export { vpcBasicsSlug } from './vpc-basics';

export const SYLLABUS_SERVICES = [
  lambdaService,
  apiGatewayService,
  stepFunctionsService,
  eventbridgeService,
  sqsService,
  snsService,
  kinesisService,
  appsyncService,
  s3Service,
  dynamodbService,
  rdsAuroraService,
  elasticacheService,
  efsService,
  bedrockService,
  iamService,
  stsService,
  cognitoService,
  kmsService,
  secretsManagerService,
  parameterStoreService,
  acmService,
  wafService,
  securityBestPracticesService,
  cloudformationService,
  samService,
  cdkService,
  codebuildService,
  codedeployService,
  codepipelineService,
  codeartifactService,
  elasticBeanstalkService,
  ecsService,
  ecrService,
  amplifyService,
  appconfigService,
  cloudwatchService,
  xRayService,
  cloudtrailService,
  cloudfrontService,
  elbService,
  vpcBasicsService,
].map((service) => parseSyllabusService(service));

const servicesBySlug = new Map(SYLLABUS_SERVICES.map((service) => [service.slug, service]));

export function getServiceBySlug(slug: string) {
  return servicesBySlug.get(slug);
}

export function getServicesByDomain(domain: ExamDomain) {
  return SYLLABUS_SERVICES.filter((service) => service.domain === domain);
}

export interface SyllabusComparisonTable {
  id: string;
  title: string;
  columns: readonly string[];
  rows: readonly (readonly string[])[];
}

export const COMPARISON_TABLES = [
  {
    id: 'messaging',
    title: 'Queue, topic, event bus, or stream?',
    columns: ['Service', 'Delivery model', 'Ordering and replay', 'Choose when'],
    rows: [
      [
        'SQS',
        'Competing workers poll and delete',
        'Standard: best effort; FIFO: per group. No replay after deletion.',
        'Buffer jobs and absorb bursts.',
      ],
      [
        'SNS',
        'Push copies to subscribed endpoints',
        'Standard: no ordering guarantee; FIFO: per group for supported subscriptions. Optional FIFO archive/replay.',
        'Broadcast one message to many consumers.',
      ],
      [
        'EventBridge',
        'Rules match events and route to targets',
        'No ordering guarantee. Replay possible with a configured archive.',
        'Route by event content across producers and targets.',
      ],
      [
        'Kinesis Data Streams',
        'Readers track independent positions',
        'Shard-local ordering with replay within retention.',
        'Process a retained stream with multiple independent consumers.',
      ],
    ],
  },
  {
    id: 'secrets',
    title: 'Secrets Manager vs. Parameter Store',
    columns: ['Service', 'Rotation', 'Value size', 'Choose when'],
    rows: [
      [
        'Secrets Manager',
        'Managed integrations or custom Lambda rotation',
        'Up to 65,536 bytes',
        'Credentials need managed lifecycle or automated rotation.',
      ],
      [
        'Parameter Store',
        'No built-in credential rotation',
        '4 KB standard; 8 KB advanced',
        'Settings need hierarchical names and optional KMS encryption.',
      ],
    ],
  },
  {
    id: 'codedeploy-types',
    title: 'CodeDeploy by compute platform',
    columns: [
      'Compute platform',
      'Deployment type',
      'Traffic or availability controls',
      'What to remember',
    ],
    rows: [
      [
        'EC2',
        'In-place or blue/green',
        'Minimum healthy hosts; replacement fleet for blue/green',
        'The agent runs AppSpec hooks on instances.',
      ],
      [
        'On-premises',
        'In-place only',
        'Minimum healthy hosts',
        'Instances must be registered and run the agent.',
      ],
      [
        'Lambda',
        'Blue/green',
        'Canary, linear, or all-at-once alias shifting',
        'Publish distinct function versions; shift an alias.',
      ],
      [
        'ECS',
        'Blue/green',
        'Canary, linear, or all-at-once with ALB; all-at-once with NLB',
        'A replacement task set uses the alternate target group.',
      ],
    ],
  },
  {
    id: 'application-platforms',
    title: 'Elastic Beanstalk vs. ECS',
    columns: ['Platform', 'Deployment unit', 'Infrastructure control', 'Choose when'],
    rows: [
      [
        'Elastic Beanstalk',
        'Application version in an environment',
        'Platform provisions resources such as EC2 and a load balancer',
        'You want a managed application environment on a supported platform.',
      ],
      [
        'Amazon ECS',
        'Container task definition and service or standalone task',
        'Define task resources, networking, roles, and EC2 or Fargate capacity',
        'You need container-native scheduling and operational control.',
      ],
    ],
  },
] as const satisfies readonly SyllabusComparisonTable[];
