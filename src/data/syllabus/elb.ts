import { createService } from '@/data/syllabus/createService';

export const elbSlug = 'elb';

export const elbService = createService({
  slug: elbSlug,
  name: 'Elastic Load Balancing',
  domain: 'troubleshooting',
  shortDescription: 'Distribute traffic across healthy application or network targets.',
  officialDocsUrl:
    'https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html',
  whatIsIt:
    'Elastic Load Balancing offers ALB for HTTP routing, NLB for transport-level traffic, GWLB for network appliances, and Classic Load Balancers for previous-generation workloads.',
  analogy: 'A traffic dispatcher checks which destinations are open before forwarding visitors.',
  capabilities: [
    'Health checks and target groups',
    'ALB host and path rules',
    'NLB TCP, UDP, and TLS capabilities',
    'TLS termination with supported listeners',
    'Access logging and metrics',
  ],
  whenToUse: [
    'Route HTTP to multiple ECS services',
    'Distribute TCP traffic at high scale',
    'Investigate unhealthy targets after a release',
  ],
  architectureExample:
    "An ALB routes /orders and /payments to separate ECS target groups, while each health check hits that service's readiness path.",
  cannotDo: [
    'Make an unhealthy application healthy',
    'Use NLB for ALB-style HTTP path matching',
    'Cache responses globally',
    'Replace all target security group and routing configuration',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose ALB for layer-7 HTTP routing.',
      'Choose NLB for layer-4 needs such as fixed IPs or TCP handling.',
    ],
    vsAlternatives: [
      'Use CloudFront for content delivery and caching.',
      'Use API Gateway for managed API features like usage plans on REST APIs.',
    ],
    remember: [
      'ALB operates at OSI layer 7; NLB at layer 4.',
      'An Application Load Balancer requires at least 2 Availability Zones in ordinary regional deployments.',
    ],
    traps: [
      'A target may be unhealthy because a security group blocks health checks.',
      'ALB may fail open if all registered targets in its target group are unhealthy.',
    ],
    verdict:
      'Debug listener rules, target registration, health checks, and reachability in that order.',
  },
  snippet: {
    language: 'bash',
    label: 'Read health reasons for a target group',
    code: `aws elbv2 describe-target-health --target-group-arn "$TARGET_GROUP_ARN" \\
  --query 'TargetHealthDescriptions[].{Target:Target.Id,State:TargetHealth.State,Reason:TargetHealth.Reason}'`,
  },
  relatedServices: ['ecs', 'vpc-basics', 'acm', 'cloudfront'],
});
