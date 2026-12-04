import { createService } from '@/data/syllabus/createService';

export const cbPythonConnectSlug = 'cb-python-connect';

export const cbPythonConnectService = createService({
  slug: cbPythonConnectSlug,
  name: 'Connect with Python SDK 4.x',
  track: 'couchbase',
  domain: 'python-sdk',
  shortDescription: 'Bootstrap a reusable TLS connection and select a named collection.',
  officialDocsUrl: 'https://docs.couchbase.com/python-sdk/current/howtos/managing-connections.html',
  whatIsIt:
    'Cluster.connect takes a connection string and ClusterOptions containing an authenticator. The SDK discovers the cluster topology and routes operations using long-lived connections.',
  analogy:
    'Connect to the switchboard once and use its directory instead of calling a different operator for every request.',
  capabilities: [
    'Authenticate with Capella database credentials.',
    'Wait for readiness before serving traffic.',
    'Reuse cluster and collection handles across requests.',
  ],
  whenToUse: [
    'Bootstrap at application startup.',
    'Close the cluster when the application shuts down.',
  ],
  architectureExample:
    'A web worker reads its endpoint and secrets from the environment, initializes orders once, then handles many order lookups.',
  cannotDo: [
    'wait_until_ready does not grant authorization for every later operation.',
    'An SDK timeout does not fix a missing allowed IP or private network route.',
  ],
  examVerdict: {
    chooseWhen: ['Use the Python SDK for direct network access to an operational cluster.'],
    vsAlternatives: [
      'Database credentials are not the email and password used to sign into the Capella console.',
    ],
    remember: [
      'Use the cluster endpoint with couchbases://, then select the bucket and collection in code.',
    ],
    traps: ['Opening and closing a cluster for every operation repeats expensive bootstrap work.'],
    verdict: 'Connect once per application lifecycle and select the intended namespace explicitly.',
  },
  snippet: {
    language: 'python',
    label: 'Bootstrap a short-lived script and release its connection',
    code: `import os
from datetime import timedelta
from couchbase.auth import PasswordAuthenticator
from couchbase.cluster import Cluster
from couchbase.options import ClusterOptions

auth = PasswordAuthenticator(os.environ["CB_USER"], os.environ["CB_PASSWORD"])
cluster = Cluster.connect(os.environ["CB_URL"], ClusterOptions(auth))
try:
    cluster.wait_until_ready(timedelta(seconds=10))
    orders = cluster.bucket("shop").scope("sales").collection("orders")
    print(orders.get("order::42").content_as[dict])
finally:
    cluster.close()`,
  },
  relatedServices: ['cb-capella', 'cb-buckets-scopes', 'cb-sdk-exceptions'],
});
