import { createService } from '@/data/syllabus/createService';

export const cloudwatchSlug = 'cloudwatch';

export const cloudwatchService = createService({
  slug: cloudwatchSlug,
  name: 'Amazon CloudWatch',
  domain: 'troubleshooting',
  shortDescription: 'Monitor metrics, application logs, and alarm conditions.',
  officialDocsUrl:
    'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html',
  whatIsIt:
    'CloudWatch collects telemetry and lets operators query it, visualize it, and trigger actions when monitored values cross a threshold.',
  analogy: 'A dashboard shows vital signs, an incident diary, and alarms.',
  capabilities: [
    'Service and custom metrics',
    'CloudWatch Logs and Logs Insights',
    'Metric and composite alarms',
    'Dashboards and metric math',
    'Embedded Metric Format and agents',
  ],
  whenToUse: [
    'Investigate application errors',
    'Alarm on a sustained latency threshold',
    'Correlate a deployment with a spike in failures',
  ],
  architectureExample:
    'An ECS app writes structured logs; CloudWatch dashboards correlate ALB latency and 5xx metrics, and an alarm triggers an SNS notice.',
  cannotDo: [
    'Collect every custom application signal without instrumentation',
    'Provide full AWS API audit trails',
    'Follow distributed requests from raw metrics alone',
    'Keep all metric data at original granularity indefinitely',
  ],
  examVerdict: {
    chooseWhen: [
      'Use metrics for detection and logs for investigation.',
      'Choose composite alarms to reduce noisy notifications.',
    ],
    vsAlternatives: [
      'Use CloudTrail to identify the actor behind an AWS API change.',
      'Use X-Ray or OpenTelemetry traces to identify time spent in a downstream component.',
    ],
    remember: [
      'Standard custom metrics have 60-second resolution; high-resolution metrics can use 1-second storage resolution.',
      'CloudWatch retains one-minute metric data at that resolution for 15 days; longer retention uses rollups.',
    ],
    traps: [
      'Set missing-data treatment according to the signal.',
      'EC2 guest memory metrics require an agent or another explicit publisher.',
    ],
    verdict: 'Use the right telemetry signal before choosing an alarm or query.',
  },
  snippet: {
    language: 'bash',
    label: 'Read error statistics for a Lambda function',
    code: `aws cloudwatch get-metric-statistics --namespace AWS/Lambda --metric-name Errors \\
  --dimensions Name=FunctionName,Value=order-handler --statistics Sum \\
  --period 300 --start-time "$START_UTC" --end-time "$END_UTC"`,
  },
  relatedServices: ['x-ray', 'cloudtrail', 'sns', 'ecs'],
});
