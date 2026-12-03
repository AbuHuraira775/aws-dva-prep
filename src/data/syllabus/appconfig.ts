import { createService } from '@/data/syllabus/createService';

export const appconfigSlug = 'appconfig';

export const appconfigService = createService({
  slug: appconfigSlug,
  name: 'AWS AppConfig',
  domain: 'deployment',
  shortDescription: 'Validate and roll out configuration independently of code.',
  officialDocsUrl: 'https://docs.aws.amazon.com/appconfig/latest/userguide/what-is-appconfig.html',
  whatIsIt:
    'AppConfig deploys configuration profiles to environments by strategy, supports validators, and can roll back when monitored alarms trigger.',
  analogy:
    'A control room adjusts a dial gradually and reverses the change if warning lights appear.',
  capabilities: [
    'Applications, environments, and configuration profiles',
    'Hosted and supported external sources',
    'Feature flags',
    'JSON Schema and Lambda validation for supported profiles',
    'Deployment strategies and CloudWatch alarm rollback',
  ],
  whenToUse: [
    'Gradually enable a feature',
    'Change operational settings without redeploying code',
    'Reject invalid config before distributing it',
  ],
  architectureExample:
    'An ECS app polls through the AppConfig Agent; a new rate-limit setting deploys gradually and rolls back if application errors rise.',
  cannotDo: [
    'Deploy application binaries',
    'Rotate database credentials on its own',
    'Validate business semantics without suitable rules',
    'Remove the need for clients to refresh config',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for controlled rollout and automatic rollback of app settings.',
      'Use validation and monitor application outcomes.',
    ],
    vsAlternatives: [
      'Use Parameter Store for hierarchy and direct parameter retrieval.',
      'Use Secrets Manager for credential rotation.',
    ],
    remember: [
      'A configuration profile can have up to 2 validators; feature flags have service-provided validation.',
      'AppConfig Data configuration tokens are single-use and valid up to 24 hours.',
    ],
    traps: [
      'Direct data-plane polling must use the latest token returned by the service.',
      'A rollback affects config, not irreversible work caused by the old setting.',
    ],
    verdict: 'Use gradual deployment and alarms when a config change carries production risk.',
  },
  snippet: {
    language: 'bash',
    label: 'Start a gradual deployment',
    code: `aws appconfig start-deployment --application-id "$APP_ID" \\
  --environment-id "$ENV_ID" --configuration-profile-id "$PROFILE_ID" \\
  --configuration-version 3 --deployment-strategy-id AppConfig.Linear20PercentEvery6Minutes`,
  },
  relatedServices: ['parameter-store', 'secrets-manager', 'cloudwatch', 'ecs'],
});
