import { createService } from '@/data/syllabus/createService';

export const wafSlug = 'waf';

export const wafService = createService({
  slug: wafSlug,
  name: 'AWS WAF',
  domain: 'security',
  shortDescription: 'Inspect web requests and enforce application-layer rules.',
  officialDocsUrl: 'https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html',
  whatIsIt:
    'AWS WAF attaches web ACLs to supported resources and applies ordered rules to HTTP requests.',
  analogy: 'A security desk checks visitors against a prioritized rulebook before entry.',
  capabilities: [
    'Managed rule groups',
    'IP sets and match statements',
    'Rate-based rules',
    'Count, block, allow, CAPTCHA, and challenge actions',
    'Logging and sampled requests',
  ],
  whenToUse: [
    'Block known malicious web request patterns',
    'Rate-limit high-volume sources',
    'Test rule impact in count mode before enforcing',
  ],
  architectureExample:
    'CloudFront applies a web ACL with managed rules and a rate rule before forwarding requests to a private origin.',
  cannotDo: [
    'Replace network firewalls or security groups',
    'Apply web ACLs directly to arbitrary TCP listeners',
    'Fix unsafe application code',
    'Guarantee exact per-client API usage quotas',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for application-layer filtering on a supported resource.',
      'Test with count and logs before blocking.',
    ],
    vsAlternatives: [
      'Use security groups for network reachability.',
      'Use API Gateway throttling for per-stage or per-client API control where supported.',
    ],
    remember: [
      'Rule priorities run from lowest numeric value to highest.',
      'For ALB and AppSync, WAF can inspect up to the first 8 KiB of a request body; other integrations differ.',
    ],
    traps: [
      'Check scope: CloudFront and regional web ACLs differ.',
      'Oversize request behavior must be configured consciously; WAF has inspection limits.',
    ],
    verdict: 'Choose WAF to inspect HTTP traffic while keeping origin and app controls.',
  },
  snippet: {
    language: 'bash',
    label: 'List CloudFront-scoped web ACLs',
    code: `aws wafv2 list-web-acls --scope CLOUDFRONT --region us-east-1`,
  },
  relatedServices: ['cloudfront', 'elb', 'api-gateway', 'security-best-practices'],
});
