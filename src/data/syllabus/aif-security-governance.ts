import { createService } from '@/data/syllabus/createService';

export const aifSecurityGovernanceSlug = 'aif-security-governance';

export const aifSecurityGovernanceService = createService({
  slug: aifSecurityGovernanceSlug,
  name: 'AI security and data governance',
  domain: 'ai-security',
  track: 'aif',
  likelyDvaC03: false,
  shortDescription: 'Protect AI inputs, model access, and outputs throughout their lifecycle.',
  officialDocsUrl: 'https://docs.aws.amazon.com/bedrock/latest/userguide/security.html',
  whatIsIt:
    'AWS secures the underlying cloud infrastructure; customers remain responsible for their data, permissions, and application configuration. Governance adds ownership, provenance, allowed uses, retention, and review of AI assets.',
  analogy:
    'A locked records room protects the building, but staff still need rules for who may read each file and when copies must be destroyed.',
  capabilities: [
    'Grant least-privilege access using IAM roles and temporary credentials.',
    'Protect connections with TLS and use AWS KMS keys for supported encryption-at-rest controls.',
    'Use AWS PrivateLink for private connectivity to supported endpoints and CloudTrail for supported API activity.',
  ],
  whenToUse: [
    'Restrict which application can invoke a model.',
    'Separate sensitive source documents and prevent unauthorized retrieval.',
    'Identify who changed an AI resource configuration.',
  ],
  architectureExample:
    'An HR assistant authenticates employees and filters retrieved records by entitlement before model invocation. Its application role can invoke only approved models, and the team limits access and retention for any saved prompts or outputs.',
  cannotDo: [
    'Use encryption as a substitute for checking whether the caller is authorized.',
    'Assume an instruction inside a retrieved document is an authorized command.',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose IAM for identity and permissions, KMS for key management, and CloudTrail for API audit history.',
    ],
    vsAlternatives: [
      'Amazon Macie discovers sensitive data in S3; it does not grant model invocation permissions.',
      'Private connectivity addresses network exposure, not authorization.',
    ],
    remember: [
      'Track data origin, usage rights, and retention for training data and retrieval sources.',
      'Treat prompts, retrieved documents, and generated outputs as untrusted application data.',
    ],
    traps: ['An employee’s access to the chatbot does not imply access to every indexed document.'],
    verdict:
      'Authorize access before sending data to the model, not after it has generated an answer.',
  },
  snippet: {
    language: 'json',
    label: 'Example IAM policy allowing inference on one regional foundation model',
    code: `{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": "bedrock:InvokeModel",
    "Resource": "arn:aws:bedrock:us-east-1::foundation-model/amazon.titan-embed-text-v2:0"
  }]
}`,
  },
  relatedServices: ['aif-guardrails-compliance', 'aif-responsible-ai', 'aif-bedrock'],
});
