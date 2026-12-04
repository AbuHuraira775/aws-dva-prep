import { createService } from '@/data/syllabus/createService';

export const aifGuardrailsComplianceSlug = 'aif-guardrails-compliance';

export const aifGuardrailsComplianceService = createService({
  slug: aifGuardrailsComplianceSlug,
  name: 'Bedrock Guardrails and compliance evidence',
  domain: 'ai-security',
  track: 'aif',
  likelyDvaC03: false,
  shortDescription:
    'Separate runtime content controls from compliance obligations and audit evidence.',
  officialDocsUrl: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html',
  whatIsIt:
    'Amazon Bedrock Guardrails evaluates supported inputs and outputs against configured safeguards. Compliance is broader: the organization must identify applicable requirements, implement controls, and keep evidence that those controls operate.',
  analogy:
    'A receptionist can screen a message before delivery. The screening decision is one control, not an audit of the entire organization.',
  capabilities: [
    'Filter harmful content and block denied topics.',
    'Block or mask detected sensitive information according to policy.',
    'Use contextual grounding checks to assess support and relevance against supplied context in supported scenarios.',
  ],
  whenToUse: [
    'Prevent a retail assistant from providing investment advice.',
    'Mask detected personal information in generated replies.',
    'Provide evidence of how a content-control policy was tested and approved.',
  ],
  architectureExample:
    'A retailer tests an investment-advice restriction on both prohibited questions and legitimate refund requests. It releases a versioned guardrail, monitors interventions, and retains test results for its control owner.',
  cannotDo: [
    'Guarantee detection of all harmful content or personal information.',
    'Certify an application as legally compliant or replace identity-aware access controls.',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose Guardrails for policy checks on content.',
      'Choose AWS Artifact for AWS compliance reports and agreements; use AWS Audit Manager to help collect evidence for assessments.',
    ],
    vsAlternatives: [
      'IAM governs who may call an API. Guardrails evaluate what the request or response contains.',
    ],
    remember: [
      'Use test cases that expose both missed violations and false blocks.',
      'The customer remains responsible for its own compliance decisions.',
    ],
    traps: [
      'A grounding check compares text with a supplied source; it does not certify the source as true.',
    ],
    verdict:
      'Match the control to the question: filter content, authorize an action, or provide audit evidence.',
  },
  snippet: {
    language: 'bash',
    label: 'Evaluate example output against a configured guardrail version',
    code: `aws bedrock-runtime apply-guardrail \\
  --guardrail-identifier "$GUARDRAIL_ID" --guardrail-version 1 \\
  --source OUTPUT \\
  --content '[{"text":{"text":"Contact me at reader@example.com."}}]'`,
  },
  relatedServices: ['aif-security-governance', 'aif-bedrock', 'aif-transparency'],
});
