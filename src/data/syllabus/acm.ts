import { createService } from '@/data/syllabus/createService';

export const acmSlug = 'acm';

export const acmService = createService({
  slug: acmSlug,
  name: 'AWS Certificate Manager',
  domain: 'security',
  shortDescription: 'Provision and manage TLS certificates for supported deployments.',
  officialDocsUrl: 'https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html',
  whatIsIt:
    'ACM issues and manages public certificates and can request certificates through AWS Private CA; supported AWS integrations can use them for TLS termination.',
  analogy: 'A registrar issues a business ID, and a front desk shows it when visitors connect.',
  capabilities: [
    'Public certificate requests',
    'DNS and email validation where supported',
    'Managed renewal for eligible certificates',
    'Integration with ALB, CloudFront, and API Gateway',
    'Import of externally issued certificates',
  ],
  whenToUse: [
    'Secure a custom domain on CloudFront',
    'Terminate TLS on an ALB',
    'Centralize certificate issuance and renewal workflows',
  ],
  architectureExample:
    'Request a public certificate in us-east-1, validate its DNS record, and attach it to the CloudFront distribution serving the site.',
  cannotDo: [
    'Act as a traffic filter',
    'Automatically renew externally imported certificates',
    'Attach a certificate from an arbitrary Region to a regional ALB',
    'Turn a wildcard into coverage for the apex or multiple subdomain levels',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose ACM when an AWS endpoint needs a trusted TLS certificate.',
      'Use DNS validation and retain the record to help enable renewal.',
    ],
    vsAlternatives: [
      'Use Route 53 or another DNS provider for records, not certificates.',
      'Use WAF for request filtering rather than TLS identity.',
    ],
    remember: [
      'CloudFront viewer certificates from ACM must be in us-east-1.',
      'A wildcard covers one subdomain level, not the apex.',
    ],
    traps: [
      'Regional integrations generally require a certificate in the same Region.',
      'Public certificate export depends on whether it was requested with export enabled; verify in AWS docs.',
    ],
    verdict: 'Place the certificate in the correct Region and keep validation in place.',
  },
  snippet: {
    language: 'bash',
    label: 'Request a public certificate using DNS validation',
    code: `aws acm request-certificate --region us-east-1 --domain-name app.example.com \\
  --validation-method DNS`,
  },
  relatedServices: ['cloudfront', 'elb', 'api-gateway', 'waf'],
});
