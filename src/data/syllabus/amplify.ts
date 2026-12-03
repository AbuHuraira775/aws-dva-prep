import { createService } from '@/data/syllabus/createService';

export const amplifySlug = 'amplify';

export const amplifyService = createService({
  slug: amplifySlug,
  name: 'AWS Amplify',
  domain: 'deployment',
  shortDescription: 'Develop and continuously deploy web apps with optional AWS backends.',
  officialDocsUrl: 'https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html',
  whatIsIt:
    'Amplify combines managed web hosting and build workflows with developer tools and libraries for features such as authentication and data access.',
  analogy: 'A storefront toolkit assembles and publishes the shop while you implement the product.',
  capabilities: [
    'Git-connected build and deploy',
    'Branch and pull request previews',
    'Custom domains and managed HTTPS',
    'Static and supported server-rendered hosting',
    'Backend development integrations',
  ],
  whenToUse: [
    'Publish a React frontend from a Git branch',
    'Preview web changes before merge',
    'Connect an app to Cognito or an application data API',
  ],
  architectureExample:
    'Amplify Hosting builds a checkout frontend from main; the client signs users in through Cognito and calls an authorized API.',
  cannotDo: [
    "Replace the application's authorization rules",
    'Support every SSR framework or version',
    'Keep secrets hidden if bundled into client JavaScript',
    'Host arbitrary long-running container services',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for managed web frontend delivery and optional backend integration.',
      'Use previews to validate changes before promoting branches.',
    ],
    vsAlternatives: [
      'Use S3 and CloudFront for a custom static hosting design.',
      'Use ECS for controlled container hosting.',
    ],
    remember: [
      'Verify quotas for your Amplify plan and hosting generation.',
      'The current Amplify hosting compute quota lists 2,048 MB of memory and a 60-second timeout per invocation.',
    ],
    traps: [
      'Browser-exposed build variables are not secrets.',
      'An SPA needs appropriate rewrite rules for deep links.',
    ],
    verdict:
      'Choose frontend delivery first, then evaluate backend and SSR requirements separately.',
  },
  snippet: {
    language: 'bash',
    label: 'List configured branch environments',
    code: `aws amplify list-branches --app-id "$APP_ID" \\
  --query 'branches[].{Branch:branchName,Stage:stage}'`,
  },
  relatedServices: ['cognito', 'appsync', 'cloudfront', 'ecs'],
});
