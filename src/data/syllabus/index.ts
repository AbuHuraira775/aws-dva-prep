import { parseSyllabusService } from '@/data/schemas';
import type { ExamDomain } from '@/types/exam';
import type { SyllabusTrack } from '@/types/syllabus';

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

import { aifAiConceptsService } from './aif-ai-concepts';
import { aifMlLifecycleService } from './aif-ml-lifecycle';
import { aifUseCasesService } from './aif-use-cases';
import { aifGenaiConceptsService } from './aif-genai-concepts';
import { aifGenaiLimitsService } from './aif-genai-limits';
import { aifAwsGenaiInfraService } from './aif-aws-genai-infra';
import { aifBedrockService } from './aif-bedrock';
import { aifPromptEngineeringService } from './aif-prompt-engineering';
import { aifRagFineTuningService } from './aif-rag-fine-tuning';
import { aifModelEvaluationService } from './aif-model-evaluation';
import { aifResponsibleAiService } from './aif-responsible-ai';
import { aifTransparencyService } from './aif-transparency';
import { aifSecurityGovernanceService } from './aif-security-governance';
import { aifGuardrailsComplianceService } from './aif-guardrails-compliance';

import { cbNosqlOverviewService } from './cb-nosql-overview';
import { cbServicesService } from './cb-services';
import { cbJsonKeysService } from './cb-json-keys';
import { cbCapellaService } from './cb-capella';
import { cbBucketsScopesService } from './cb-buckets-scopes';
import { cbImportMemoryService } from './cb-import-memory';
import { cbPythonConnectService } from './cb-python-connect';
import { cbKvCrudService } from './cb-kv-crud';
import { cbSdkExceptionsService } from './cb-sdk-exceptions';
import { cbSqlplusplusService } from './cb-sqlplusplus';
import { cbIndexesService } from './cb-indexes';
import { cbQuerySdkService } from './cb-query-sdk';
import { cbSubdocService } from './cb-subdoc';
import { cbCasLockingService } from './cb-cas-locking';
import { cbDurabilityVbucketsService } from './cb-durability-vbuckets';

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
  aifAiConceptsService,
  aifMlLifecycleService,
  aifUseCasesService,
  aifGenaiConceptsService,
  aifGenaiLimitsService,
  aifAwsGenaiInfraService,
  aifBedrockService,
  aifPromptEngineeringService,
  aifRagFineTuningService,
  aifModelEvaluationService,
  aifResponsibleAiService,
  aifTransparencyService,
  aifSecurityGovernanceService,
  aifGuardrailsComplianceService,
  cbNosqlOverviewService,
  cbServicesService,
  cbJsonKeysService,
  cbCapellaService,
  cbBucketsScopesService,
  cbImportMemoryService,
  cbPythonConnectService,
  cbKvCrudService,
  cbSdkExceptionsService,
  cbSqlplusplusService,
  cbIndexesService,
  cbQuerySdkService,
  cbSubdocService,
  cbCasLockingService,
  cbDurabilityVbucketsService,
].map((service) => parseSyllabusService(service));

const servicesBySlug = new Map(SYLLABUS_SERVICES.map((service) => [service.slug, service]));

export function getServiceBySlug(slug: string) {
  return servicesBySlug.get(slug);
}

export function getServicesByTrack(track: SyllabusTrack) {
  return SYLLABUS_SERVICES.filter((service) => service.track === track);
}

export function getServicesByDomain(domain: ExamDomain, track?: SyllabusTrack) {
  return SYLLABUS_SERVICES.filter(
    (service) => service.domain === domain && (track ? service.track === track : true),
  );
}

export interface SyllabusComparisonTable {
  id: string;
  track: SyllabusTrack;
  title: string;
  columns: readonly string[];
  rows: readonly (readonly string[])[];
}

export const COMPARISON_TABLES = [
  {
    id: 'messaging',
    track: 'dva',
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
    track: 'dva',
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
    track: 'dva',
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
    track: 'dva',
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
  {
    id: 'aif-approach',
    track: 'aif',
    title: 'Build, buy, or prompt a foundation model?',
    columns: ['Approach', 'What you control', 'Ops cost', 'Choose when'],
    rows: [
      [
        'Prompt engineering',
        'Instructions, examples, tools',
        'Lowest',
        'The base model already handles the task with good prompts.',
      ],
      [
        'RAG',
        'Retrieval corpus + prompt context',
        'Medium',
        'Answers must use private or changing knowledge.',
      ],
      [
        'Fine-tuning',
        'Task-specific model behavior',
        'Higher',
        'Style, format, or domain behavior must change permanently.',
      ],
      [
        'Custom training',
        'Full model and pipeline',
        'Highest',
        'You need a specialized model and own the ML lifecycle.',
      ],
    ],
  },
  {
    id: 'aif-risk',
    track: 'aif',
    title: 'Responsible AI controls',
    columns: ['Control', 'Purpose', 'Typical AWS aid', 'Choose when'],
    rows: [
      [
        'Guardrails',
        'Filter harmful or off-policy content',
        'Amazon Bedrock Guardrails',
        'User-facing GenAI needs content and topic limits.',
      ],
      [
        'Human review',
        'Catch uncertain or high-impact outputs',
        'Workflow + audit trail',
        'Business risk is high if the model is wrong.',
      ],
      [
        'Data minimization',
        'Reduce sensitive training/prompt data',
        'IAM, encryption, redaction',
        'Prompts or corpora may include PII or secrets.',
      ],
      [
        'Explainability notes',
        'Document why a decision was trusted',
        'Evaluation reports + logging',
        'Stakeholders need transparency for compliance.',
      ],
    ],
  },
  {
    id: 'cb-data-model',
    track: 'couchbase',
    title: 'Cluster hierarchy vs. relational ideas',
    columns: ['Couchbase', 'Closest relational idea', 'Notes', 'Choose when'],
    rows: [
      [
        'Cluster',
        'Database server fleet',
        'Hosts services and buckets',
        'You need a Capella or self-managed deployment unit.',
      ],
      [
        'Bucket',
        'Database',
        'Holds scopes; memory/quota settings apply here',
        'Separate major applications or tenancy boundaries.',
      ],
      [
        'Scope',
        'Schema',
        'Logical grouping of collections',
        'Organize related collections without new buckets.',
      ],
      [
        'Collection',
        'Table',
        'Stores JSON documents with keys',
        'Group documents that share a type or access pattern.',
      ],
    ],
  },
  {
    id: 'cb-access',
    track: 'couchbase',
    title: 'KV vs SQL++ vs subdocument',
    columns: ['API', 'Strength', 'Trade-off', 'Choose when'],
    rows: [
      [
        'Key/Value',
        'Fast point lookups and mutations',
        'Needs the document key',
        'You already know the key and need low latency.',
      ],
      [
        'SQL++ / N1QL',
        'Flexible query and joins',
        'Needs indexes for performance',
        'You filter or join without knowing every key.',
      ],
      [
        'Subdocument',
        'Mutate nested fields efficiently',
        'Path must exist or be creatable',
        'You only need part of a large document.',
      ],
      [
        'CAS / locking',
        'Safe concurrent updates',
        'Retries required on conflict',
        'Multiple writers may update the same document.',
      ],
    ],
  },
] as const satisfies readonly SyllabusComparisonTable[];

export function getComparisonTables(track: SyllabusTrack) {
  return COMPARISON_TABLES.filter((table) => table.track === track);
}
