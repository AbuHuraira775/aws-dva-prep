import { createService } from '@/data/syllabus/createService';

export const xRaySlug = 'x-ray';

export const xRayService = createService({
  slug: xRaySlug,
  name: 'AWS X-Ray',
  domain: 'troubleshooting',
  shortDescription: 'Trace requests across instrumented components.',
  officialDocsUrl: 'https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html',
  whatIsIt:
    'X-Ray receives trace data, models service dependencies, and helps locate latency, errors, and downstream faults.',
  analogy: 'A parcel tracker shows time spent at each handoff, not just the final delivery time.',
  capabilities: [
    'Trace IDs and propagation',
    'Trace segments and subsegments',
    'Service dependency maps',
    'Sampling rules',
    'Indexed annotations for filtering',
  ],
  whenToUse: [
    'Find a slow downstream dependency',
    'Compare error traces across service versions',
    'Follow a sampled request through a microservice chain',
  ],
  architectureExample:
    'An instrumented API and Lambda propagate trace context, allowing one trace to identify a slow database call.',
  cannotDo: [
    'Record every request if sampling drops it',
    'Reveal uninstrumented calls in complete detail',
    'Replace CloudTrail audit logs',
    'Index arbitrary segment metadata for filtering',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose distributed traces when the problem spans multiple components.',
      'Use AWS Distro for OpenTelemetry for new instrumentation where supported.',
    ],
    vsAlternatives: [
      'Use CloudWatch metrics for fleet-level detection.',
      'Use application logs for exact messages and local execution details.',
    ],
    remember: [
      'X-Ray trace data is retained for 30 days.',
      'Trace segment documents have a 64 KB size limit.',
    ],
    traps: [
      'Annotations are indexed; metadata is not.',
      'Check propagation and sampling before assuming missing spans mean the call never happened.',
    ],
    verdict: 'Start from an anomalous request and trace where its time or failure originated.',
  },
  snippet: {
    language: 'bash',
    label: 'Find faulted traces within a recent time range',
    code: `aws xray get-trace-summaries --start-time "$START_UTC" --end-time "$END_UTC" \\
  --filter-expression 'fault'`,
  },
  relatedServices: ['cloudwatch', 'lambda', 'api-gateway', 'ecs'],
});
