import { createService } from '@/data/syllabus/createService';

export const cloudfrontSlug = 'cloudfront';

export const cloudfrontService = createService({
  slug: cloudfrontSlug,
  name: 'Amazon CloudFront',
  domain: 'troubleshooting',
  shortDescription: 'Cache and deliver content near viewers with control over origin access.',
  officialDocsUrl:
    'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html',
  whatIsIt:
    'CloudFront is a content delivery network. Cache behaviors select origins and define caching and request forwarding policies.',
  analogy:
    'Neighborhood pickup points keep common packages close and request uncommon ones from the warehouse.',
  capabilities: [
    'Edge caching and path behaviors',
    'Cache and origin request policies',
    'Origin Access Control for supported origins',
    'Signed URLs and cookies',
    'Invalidations and edge functions',
  ],
  whenToUse: [
    'Serve assets globally',
    'Restrict access to a private S3 origin',
    'Deliver restricted media to authenticated viewers',
  ],
  architectureExample:
    'CloudFront uses Origin Access Control to fetch assets from a private S3 REST endpoint; versioned names make static deployments cache-safe.',
  cannotDo: [
    'Make an S3 website endpoint work with Origin Access Control',
    "Invalidate a browser's own local cache",
    'Cache all methods as if they were GET',
    'Enforce application entitlement without a signing or authorization design',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for edge delivery or edge authorization features.',
      'Use versioned asset names for routine releases.',
    ],
    vsAlternatives: [
      'Use ALB for regional application target routing.',
      'Use an S3 origin for durable static storage, paired with CloudFront for private delivery.',
    ],
    remember: [
      'The ACM viewer certificate belongs in us-east-1.',
      'CloudFront can cache GET and HEAD and optionally OPTIONS, but not other HTTP methods.',
    ],
    traps: [
      'A cache key that ignores a required variant can serve the wrong response.',
      'A positive minimum TTL can cache even when the origin requests no caching.',
    ],
    verdict: 'Design the cache key and origin access together.',
  },
  snippet: {
    language: 'bash',
    label: 'Invalidate a path after an urgent correction',
    code: `aws cloudfront create-invalidation --distribution-id "$DISTRIBUTION_ID" \\
  --paths '/assets/config.json'`,
  },
  relatedServices: ['s3', 'acm', 'waf', 'elb'],
});
