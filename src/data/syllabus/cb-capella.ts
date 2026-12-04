import { createService } from '@/data/syllabus/createService';

export const cbCapellaSlug = 'cb-capella';

export const cbCapellaService = createService({
  slug: cbCapellaSlug,
  name: 'Prepare a Capella operational cluster',
  track: 'couchbase',
  domain: 'capella-setup',
  shortDescription: 'Separate cluster provisioning, network reachability, and database access.',
  officialDocsUrl: 'https://docs.couchbase.com/cloud/get-started/intro.html',
  whatIsIt:
    'Capella is a managed database service. Within an organization and project, an operational cluster hosts the data and exposes a connection endpoint to applications.',
  analogy:
    'A project role lets an administrator manage a building; a network route reaches the door, and a database credential opens only the assigned rooms.',
  capabilities: [
    'Deploy an operational cluster in a selected cloud region.',
    'Configure allowed client IP addresses for public access.',
    'Create database credentials with permissions for the required data.',
  ],
  whenToUse: [
    'Prepare a development cluster for a Python application.',
    'Diagnose network reachability separately from incorrect credentials or missing grants.',
  ],
  architectureExample:
    'A worker connects over TLS from an allowed egress IP and authenticates with a database credential limited to the inventory collection.',
  cannotDo: [
    'Signing into the Capella UI does not authenticate an SDK session.',
    'Adding an allowed IP does not grant document access.',
  ],
  examVerdict: {
    chooseWhen: ['Use the Connect page of the intended operational cluster for its SDK endpoint.'],
    vsAlternatives: [
      'Organization and project roles govern administration; database access credentials govern application operations.',
    ],
    remember: ['Use couchbases:// for TLS and keep credentials outside source code.'],
    traps: [
      'For a public connection, allow the client’s actual public egress IP, not its private LAN address.',
    ],
    verdict: 'Check the endpoint, network path, and database permissions independently.',
  },
  snippet: {
    language: 'bash',
    label: 'Store the SDK endpoint and username in the process environment',
    code: `export CB_URL='couchbases://<endpoint-from-capella>'
export CB_USER='inventory-reader'
# Supply CB_PASSWORD through your secret manager.`,
  },
  relatedServices: ['cb-python-connect', 'cb-buckets-scopes', 'cb-import-memory'],
});
