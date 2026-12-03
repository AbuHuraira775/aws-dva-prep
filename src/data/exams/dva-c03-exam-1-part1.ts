import { question } from './dva-c03-exam-1-question';

export const dvaC03Exam1Part1 = [
  question(
    1,
    'development',
    ['lambda', 'snapstart', 'java'],
    'A Java 21 Lambda function behind an API suffers multi-second cold starts because a dependency-injection framework initializes during the init phase. The team enables SnapStart. The init code also seeds a random number generator and opens a long-lived connection to a metadata service. After the change, different execution environments return identical random values and some requests fail on stale connections. What should the developer do?',
    [
      ['B'],
      [
        [
          'Enable SnapStart on $LATEST and move the seeding code into a static initializer.',
          'SnapStart applies to published versions, and anything created during init is captured in the snapshot and shared by restored environments.',
        ],
        [
          'Use runtime hooks to reseed and reopen connections after restore, and invoke a published version or alias.',
          'Hooks run around checkpoint and restore, so uniqueness-sensitive state and network connections can be recreated for each restored environment.',
        ],
        [
          'Increase the function memory so that snapshot restoration finishes faster.',
          'Memory can change restore speed but does not make snapshotted random state unique or reopen connections.',
        ],
        [
          'Move the seeding code and the client into a Lambda layer.',
          'Layer code is loaded during init and is also captured in the snapshot, so the same problems remain.',
        ],
      ],
    ],
    'SnapStart restores many environments from one initialized snapshot. Treat anything unique or connection-based created during init as suspect, and refresh it in an after-restore hook.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/snapstart-uniqueness.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/snapstart-runtime-hooks.html',
    ],
  ),
  question(
    2,
    'security',
    ['iam-identity-center', 'cli', 'sts'],
    'A company runs workloads in several AWS accounts and uses a corporate identity provider. Developers need AWS CLI access to the sandbox accounts with short-lived credentials, and the security team will not allow IAM users or long-lived access keys. Which approach meets these requirements?',
    [
      ['A'],
      [
        [
          'Assign IdP groups to permission sets in IAM Identity Center, then have developers run aws configure sso and aws sso login.',
          'Identity Center issues short-lived role credentials per account and permission set after browser-based sign-in.',
        ],
        [
          'Create an IAM user per developer in each account and rotate access keys monthly.',
          'IAM users with access keys are the long-lived credentials the security team prohibits.',
        ],
        [
          'Store one shared role session in Secrets Manager and distribute the secret ARN to developers.',
          'A shared session removes individual accountability and does not integrate with the IdP.',
        ],
        [
          'Create a Cognito identity pool and use its credentials from the CLI profile.',
          'Identity pools are designed for application end users rather than workforce CLI access across accounts.',
        ],
      ],
    ],
    'IAM Identity Center is the recommended workforce access path: permission sets become roles in target accounts, and the CLI caches temporary credentials after an SSO sign-in.',
    [
      'https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html',
      'https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html',
    ],
  ),
  question(
    3,
    'deployment',
    ['cdk', 'bootstrapping', 'assets'],
    'A team has a working AWS CDK v2 app that bundles Lambda code and a Docker image as assets. Deployment to a brand-new account and Region fails because the required staging resources cannot be found. Which two actions are needed? (Select TWO.)',
    [
      ['A', 'C'],
      [
        [
          'Run cdk bootstrap for the target account and Region.',
          'Bootstrapping creates the asset bucket, image repository, and deployment roles that CDK looks up by qualifier.',
        ],
        [
          'Run cdk synth with the no-staging option so assets are inlined in the template.',
          'Skipping staging is meant for local tooling and does not provide an uploaded asset store for deployment.',
        ],
        [
          'Make sure the deploying identity can assume the roles created by bootstrapping.',
          'Modern CDK deployments publish assets and deploy using the bootstrap roles, so the caller must be trusted by them.',
        ],
        [
          'Create an S3 bucket and ECR repository by hand and name them cdk-assets in the app.',
          'CDK resolves bootstrap resources by qualifier and does not discover arbitrary hand-made resources.',
        ],
        [
          'Rewrite every L2 construct as an L1 construct to avoid assets.',
          'L1 constructs still need asset content to be published when they reference local code or images.',
        ],
      ],
    ],
    'Environments that use assets must be bootstrapped, and the deploy principal must be able to use the bootstrap roles that publish assets and run CloudFormation.',
    [
      'https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping.html',
      'https://docs.aws.amazon.com/cdk/v2/guide/assets.html',
    ],
  ),
  question(
    4,
    'troubleshooting',
    ['x-ray', 'lambda', 'tracing'],
    'A Lambda function has active tracing enabled. The X-Ray service map shows the function node but no downstream node for the DynamoDB table the function reads from, even though calls succeed. Which change should the developer make?',
    [
      ['D'],
      [
        [
          'Raise the X-Ray sampling rate to 100 percent in the console.',
          'Sampling decides whether a request is traced; it does not create subsegments for uninstrumented clients.',
        ],
        [
          'Set the tracing mode to PassThrough.',
          'PassThrough only honors an upstream sampling decision and would reduce tracing, not add downstream detail.',
        ],
        [
          'Add dynamodb:DescribeTable to the execution role.',
          'The calls already succeed, and table metadata permissions do not control trace generation.',
        ],
        [
          'Instrument the AWS SDK client, for example with the Powertools Tracer or the X-Ray SDK.',
          'Wrapping the client records subsegments for downstream calls so the service map can show the table.',
        ],
      ],
    ],
    'Active tracing records the function itself. Downstream calls appear only when the SDK client or HTTP library is instrumented.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html',
      'https://docs.powertools.aws.dev/lambda/python/latest/core/tracer/',
    ],
  ),
  question(
    5,
    'development',
    ['step-functions', 'distributed-map', 's3'],
    'A nightly job must process roughly two million small JSON objects stored under an S3 prefix. The team wants up to a thousand parallel child executions, an aggregated result written back to S3, and the whole run to tolerate a small percentage of failed items. Which design fits?',
    [
      ['C'],
      [
        [
          'An inline Map state that iterates over the object list passed in the execution input.',
          'An inline Map is limited by payload size and low concurrency, so it does not suit millions of items.',
        ],
        [
          'A Parallel state with one branch per object.',
          'Parallel branches are fixed in the definition and cannot be generated for millions of objects.',
        ],
        [
          'A Distributed Map state with an S3 ItemReader, MaxConcurrency, ToleratedFailurePercentage, and a ResultWriter.',
          'Distributed Map reads items directly from S3, runs child workflow executions at high concurrency, and can tolerate and report failures.',
        ],
        [
          'A single Lambda function that loops over the prefix with a 15-minute timeout.',
          'One function cannot reliably process that volume in 15 minutes and loses per-item failure handling.',
        ],
      ],
    ],
    'Distributed Map is the Step Functions feature built for large-scale data processing with S3 inputs, child executions, failure tolerance, and result export.',
    ['https://docs.aws.amazon.com/step-functions/latest/dg/state-map-distributed.html'],
  ),
  question(
    6,
    'security',
    ['secrets-manager', 'rotation', 'rds'],
    'An application keeps a pool of database connections and reads its credentials from a Secrets Manager secret that rotates every 30 days. During each rotation, the team sees a short burst of authentication failures. Which approach reduces the failures while keeping automatic rotation?',
    [
      ['B'],
      [
        [
          'Keep single-user rotation and cache the secret in an environment variable at deployment time.',
          'A static copy guarantees stale credentials after rotation.',
        ],
        [
          'Use the alternating users rotation strategy and have the app refresh the secret and retry when authentication fails.',
          'Two users alternate, so the previous credential stays valid while clients pick up the new one.',
        ],
        [
          'Turn off rotation and extend the password length.',
          'This removes rotation instead of making it safe.',
        ],
        [
          'Move the password to a standard Systems Manager parameter and update it by hand.',
          'This removes automatic rotation and secure handling of the credential.',
        ],
      ],
    ],
    'The alternating users strategy limits the window in which the current credential stops working. Clients should still retrieve the secret again after an authentication failure.',
    [
      'https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets_strategies.html',
      'https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html',
    ],
  ),
  question(
    7,
    'development',
    ['eventbridge-pipes', 'sqs', 'step-functions'],
    'An order system places JSON messages in an SQS queue. Only messages whose body has priority set to HIGH should start a Step Functions workflow, and each started execution should include customer profile data fetched from an HTTPS API. The team wants to avoid writing polling code. Which two features should they use? (Select TWO.)',
    [
      ['A', 'C'],
      [
        [
          'A filter on the EventBridge Pipes source that matches priority HIGH.',
          'Pipes can filter source events before they reach the enrichment or target step.',
        ],
        [
          'An EventBridge rule on the default event bus that matches SQS messages.',
          'SQS messages are not delivered to the default event bus as events, so a rule cannot match them.',
        ],
        [
          'An enrichment step that calls an API destination or Lambda function to add profile data.',
          'Pipes can enrich the event before sending it to the target, without custom polling code.',
        ],
        [
          'An EventBridge Scheduler schedule that wakes up the workflow every minute.',
          'A schedule does not read or filter queue messages.',
        ],
        [
          'An input transformer on the source that calls the profile API.',
          'Transformers reshape data but do not make API calls.',
        ],
      ],
    ],
    'EventBridge Pipes connects a source to a target with optional filtering, enrichment, and transformation, and it handles the polling for supported sources.',
    [
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes.html',
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes-event-filtering.html',
    ],
  ),
  question(
    8,
    'deployment',
    ['sam', 'sam-sync', 'development-workflow'],
    'Developers iterate on a SAM application and want code changes in a development stack to reach AWS in seconds without waiting for a full CloudFormation update each time. This workflow is only for non-production stacks. Which command should they use?',
    [
      ['D'],
      [
        [
          'sam deploy with the option to skip the change set confirmation.',
          'This still performs a full CloudFormation deployment each time.',
        ],
        [
          'sam local start-api against the local Docker container.',
          'This runs locally and does not update the deployed stack.',
        ],
        [
          'sam build with the use-container option.',
          'Building does not update the deployed resources.',
        ],
        [
          'sam sync with the watch option.',
          'Sync can update supported code resources directly through service APIs and infrastructure changes through CloudFormation.',
        ],
      ],
    ],
    'sam sync is meant for fast development iteration, and the SAM documentation advises against using it for production stacks.',
    [
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/using-sam-cli-sync.html',
    ],
  ),
  question(
    9,
    'development',
    ['dynamodb', 'ttl', 'streams'],
    'A sessions table uses DynamoDB TTL to remove expired items. A downstream Lambda function must archive only items that DynamoDB removed through TTL, not items deleted by users, and it needs the full item content. What should the developer configure?',
    [
      ['C'],
      [
        [
          'A scheduled Scan that archives items whose expiry attribute is in the past.',
          'This is expensive and races with TTL deletions.',
        ],
        [
          'A stream with KEYS_ONLY and a filter on the REMOVE event name.',
          'Keys-only records lack the item content, and a REMOVE filter also matches manual deletes.',
        ],
        [
          'A stream with old images and an event source filter on the DynamoDB service principal in userIdentity.',
          'TTL deletions appear in the stream with a service identity, and old images carry the deleted item content.',
        ],
        [
          'A Lambda cron job, because TTL deletions are never recorded in streams.',
          'TTL deletions are recorded in DynamoDB Streams.',
        ],
      ],
    ],
    'TTL deletes are published to streams and can be told apart from user deletes by the user identity fields. Lambda event filtering can apply that condition before invocation.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/time-to-live-ttl-streams.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html',
    ],
  ),
  question(
    10,
    'security',
    ['api-gateway', 'cognito', 'oauth'],
    'A mobile app authenticates users with a Cognito user pool, and an API Gateway HTTP API serves its backend. Different routes must require different OAuth scopes, with no custom code for token validation. Which solution fits?',
    [
      ['A'],
      [
        [
          'A JWT authorizer using the user pool issuer and app client audience, with authorization scopes on each route.',
          'The built-in JWT authorizer validates tokens and can enforce required scopes per route.',
        ],
        [
          'A REQUEST Lambda authorizer that calls the identity provider on every request with caching disabled.',
          'This requires custom validation code and adds latency.',
        ],
        [
          'IAM authorization with SigV4 signing in the mobile app.',
          'This requires AWS credentials in the client and does not use user pool scopes.',
        ],
        [
          'An API key per scope in a usage plan.',
          'API keys identify callers for metering and are not an authorization mechanism, and HTTP APIs do not support usage plans.',
        ],
      ],
    ],
    'HTTP APIs have native JWT authorizers that check issuer, audience, expiry, and scopes without a Lambda function.',
    ['https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-jwt-authorizer.html'],
  ),
  question(
    11,
    'troubleshooting',
    ['cloudwatch', 'application-signals', 'slo'],
    'A platform team runs several microservices on Amazon ECS and wants automatically discovered service-level latency, fault, and error metrics. They also want to track a 99.9 percent availability objective for the checkout operation and drill into correlated traces, while minimizing custom instrumentation. What should they do?',
    [
      ['B'],
      [
        [
          'Publish custom metrics with PutMetricData from every service and build dashboards manually.',
          'This works but requires heavy custom code and no automatic service discovery.',
        ],
        [
          'Enable CloudWatch Application Signals for the services and create an SLO on the checkout operation.',
          'Application Signals collects service metrics and traces and supports service level objectives.',
        ],
        [
          'Enable VPC Flow Logs and query rejected connections.',
          'Flow logs show network metadata and do not measure application latency or faults.',
        ],
        [
          'Turn on CloudTrail data events for the load balancer.',
          'CloudTrail records API activity rather than application performance.',
        ],
      ],
    ],
    'Application Signals provides application-level golden metrics, service maps, and SLOs with trace correlation, using OpenTelemetry-based instrumentation.',
    [
      'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Application-Monitoring-Sections.html',
      'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html',
    ],
  ),
  question(
    12,
    'deployment',
    ['appconfig', 'feature-flags', 'lambda'],
    'A team wants to turn on a new pricing feature flag for a Lambda-based service gradually over 20 minutes, with automatic rollback if an error-rate alarm fires, and without redeploying function code. Which approach should they use?',
    [
      ['A'],
      [
        [
          'Store the flag in an AppConfig feature flag profile and deploy it with a gradual deployment strategy that monitors the alarm.',
          'AppConfig deploys configuration gradually and can roll back when a monitored alarm goes into ALARM.',
        ],
        [
          'Change a function environment variable using update-function-configuration.',
          'This is an all-at-once change with no gradual rollout or alarm-based rollback.',
        ],
        [
          'Poll a standard Parameter Store parameter from every invocation.',
          'Parameter Store has no gradual deployment strategy or alarm rollback.',
        ],
        [
          'Publish a new Lambda version with the flag compiled in and shift all traffic.',
          'This needs a code deployment and does not match the stated constraint.',
        ],
      ],
    ],
    'AppConfig separates configuration rollout from code deployment, and the Lambda extension makes retrieval and caching simple.',
    [
      'https://docs.aws.amazon.com/appconfig/latest/userguide/what-is-appconfig.html',
      'https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-deployment-strategy.html',
      'https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-integration-lambda-extensions.html',
    ],
  ),
  question(
    13,
    'development',
    ['lambda', 'powertools', 'idempotency'],
    'A payment Lambda function behind API Gateway is retried by clients when responses time out. Each request body contains a paymentId, but each HTTP request has a different request ID. The same payment must never be charged twice. What is the best implementation?',
    [
      ['B'],
      [
        [
          'Use the API Gateway request ID as the deduplication key.',
          'Each retry has a new request ID, so duplicates would not be detected.',
        ],
        [
          'Use the Powertools idempotency utility with a DynamoDB persistence layer keyed on the paymentId in the request body.',
          'Retries with the same payment return the stored result instead of running the charge again.',
        ],
        [
          'Cache processed IDs in a global variable inside the function.',
          'Execution environments do not share memory and cold starts reset it.',
        ],
        [
          'Increase the function timeout to avoid client retries.',
          'Timeouts and network errors can still cause client retries.',
        ],
      ],
    ],
    'Choose the key from the business identifier, persist records in a shared store, and give them an expiry that covers the retry window.',
    ['https://docs.powertools.aws.dev/lambda/python/latest/utilities/idempotency/'],
  ),
  question(
    14,
    'security',
    ['kms', 'envelope-encryption', 's3'],
    'An application encrypts 50 MB files on the client before uploading them to S3 and wants the key hierarchy to be protected by a KMS key. Which two steps are correct? (Select TWO.)',
    [
      ['B', 'C'],
      [
        [
          'Call kms:Encrypt directly on each 50 MB file.',
          'Direct KMS encryption is limited to small payloads, not large files.',
        ],
        [
          'Call GenerateDataKey and encrypt each file locally with the returned plaintext data key.',
          'This is envelope encryption, where bulk data is encrypted outside KMS.',
        ],
        [
          'Store the encrypted data key with the ciphertext and call Decrypt on it when reading.',
          'Only an authorized caller can use KMS to recover the plaintext data key.',
        ],
        [
          'Store the plaintext data key in the object metadata for faster reads.',
          'Storing it beside the ciphertext defeats the protection.',
        ],
        [
          'Export the KMS key material and use it as the file encryption key.',
          'KMS keys do not allow exporting their key material.',
        ],
      ],
    ],
    'Envelope encryption keeps the plaintext data key in memory only long enough to encrypt or decrypt, while KMS protects the wrapped key.',
    [
      'https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#enveloping',
      'https://docs.aws.amazon.com/kms/latest/APIReference/API_GenerateDataKey.html',
    ],
  ),
  question(
    15,
    'development',
    ['appsync', 'graphql', 'subscriptions'],
    'A collaborative reading app needs to push new comments to readers in real time, but each client should receive only comments for the article it is currently viewing. The backend uses AWS AppSync. Which design is best?',
    [
      ['A'],
      [
        [
          'A GraphQL subscription linked to the addComment mutation that takes an articleId argument.',
          'AppSync can deliver mutation results over WebSockets to subscribers whose arguments match.',
        ],
        [
          'A query that every client polls once per second.',
          'Polling wastes requests and increases latency.',
        ],
        [
          'A subscription to all comments with filtering only in the client.',
          'This sends unneeded data to every client.',
        ],
        [
          'An SQS queue per reader polled by the browser.',
          'Browsers should not poll many queues, and this adds operational overhead.',
        ],
      ],
    ],
    'AppSync subscriptions are triggered by mutations, and argument-based filtering controls which clients receive each event.',
    ['https://docs.aws.amazon.com/appsync/latest/devguide/aws-appsync-real-time-data.html'],
  ),
  question(
    16,
    'deployment',
    ['ecs', 'fargate', 'iam'],
    'A Fargate task pulls its image from a private ECR repository, receives a database password through the secrets setting in its container definition, and later uploads files to S3 from application code. Which IAM role configuration is correct?',
    [
      ['C'],
      [
        [
          'Use only the task role for image pull, secret injection, and S3 upload.',
          'The agent actions that pull images and inject secrets use the execution role.',
        ],
        [
          'Use only the task execution role for all three actions.',
          'Application code receives credentials from the task role.',
        ],
        [
          'Grant ECR pull and secret read to the execution role and S3 write to the task role.',
          'The execution role supports agent-level actions, and the task role supports application API calls.',
        ],
        [
          'Embed a long-lived IAM user key in the container image for S3.',
          'Embedded keys are unsafe and unnecessary with task roles.',
        ],
      ],
    ],
    'Remember the split: the execution role helps ECS start the task, and the task role is what the code inside the container assumes.',
    [
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html',
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html',
    ],
  ),
  question(
    17,
    'security',
    ['ecr', 'inspector', 'image-scanning'],
    'A company wants every container image pushed to Amazon ECR to be scanned for vulnerabilities, wants images rescanned when new CVEs are published, and wants to prevent a release tag from being overwritten by another push. Which combination meets these requirements?',
    [
      ['D'],
      [
        [
          'Basic scanning only and a lifecycle policy that expires old images.',
          'Lifecycle policies manage cleanup and do not rescan or make tags immutable.',
        ],
        [
          'Cross-Region replication and repository KMS encryption.',
          'Neither provides continuous vulnerability scanning or tag immutability.',
        ],
        [
          'A Lambda function that deletes images with a vulnerable tag every night.',
          'This is custom, destructive, and does not stop overwrites.',
        ],
        [
          'Enhanced scanning with Amazon Inspector and tag immutability on the repository.',
          'Enhanced scanning supports continuous scanning, and immutability blocks reusing an existing tag.',
        ],
      ],
    ],
    'Registry-level enhanced scanning integrates with Inspector for ongoing detection, while immutable tags protect release references.',
    [
      'https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html',
      'https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html',
    ],
  ),
  question(
    18,
    'development',
    ['bedrock', 'converse-api', 'lambda'],
    'A Lambda function calls Amazon Bedrock to summarize support tickets. The team expects to compare several foundation models and wants to avoid writing a different request and response body format for each provider. Which API should the function use?',
    [
      ['B'],
      [
        [
          'InvokeModel with each model native JSON request body.',
          'Native bodies differ between model families, so code must change per model.',
        ],
        [
          'The Converse API with a unified message structure.',
          'Converse provides a consistent request and response format for supported models.',
        ],
        [
          'The Bedrock management API ListFoundationModels.',
          'This only lists models and does not run inference.',
        ],
        [
          'A custom model import job for every comparison.',
          'Model import is for bringing in your own weights and is unnecessary here.',
        ],
      ],
    ],
    'Converse is the simplest developer interface for chat-style use cases, and it also supports tool use and streaming variants for supported models.',
    [
      'https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html',
      'https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html',
    ],
  ),
  question(
    19,
    'troubleshooting',
    ['lambda', 'concurrency', 'sqs'],
    'An SQS-triggered Lambda function scales up during backlogs and consumes most of the account concurrency, causing throttles for an unrelated checkout function in the same Region. Which two changes best protect the checkout function? (Select TWO.)',
    [
      ['A', 'C'],
      [
        [
          'Set a maximum concurrency on the SQS event source mapping.',
          'This caps how many concurrent invocations the queue consumer can use.',
        ],
        [
          'Increase the consumer function timeout.',
          'A longer timeout can hold concurrency longer, not reduce competition.',
        ],
        [
          'Configure reserved concurrency for the checkout function.',
          'Reserved concurrency guarantees capacity for it, and other functions cannot use that portion.',
        ],
        [
          'Enable SnapStart on the consumer.',
          'SnapStart reduces startup latency and does not limit concurrency.',
        ],
        [
          'Raise the queue visibility timeout to the maximum.',
          'It affects redelivery timing and does not limit concurrent invocations.',
        ],
      ],
    ],
    'Control the noisy consumer at the event source and reserve capacity for critical functions.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html',
    ],
  ),
  question(
    20,
    'development',
    ['eventbridge-scheduler', 'lambda'],
    'A subscription product must send a reminder exactly 30 days after each user signs up. There may be millions of pending reminders, each should run once at its own timestamp, and completed schedules should not be left behind. Which solution is best?',
    [
      ['C'],
      [
        [
          'Create one EventBridge rule with a cron expression per user.',
          'Rules are not intended for millions of one-time per-user timers and have quotas.',
        ],
        [
          'Send each reminder to SQS with a 30-day delay.',
          'SQS message delay is limited to 15 minutes.',
        ],
        [
          'Create a one-time EventBridge Scheduler schedule per user and set it to delete after completion.',
          'Scheduler supports one-time at expressions at large scale and can delete schedules after they run.',
        ],
        [
          'Poll a table every second with Lambda for due reminders.',
          'This is wasteful and harder to scale than a managed scheduler.',
        ],
      ],
    ],
    'EventBridge Scheduler is the purpose-built service for per-item future invocations. Add a dead-letter queue and retry policy for target failures.',
    [
      'https://docs.aws.amazon.com/scheduler/latest/UserGuide/what-is-scheduler.html',
      'https://docs.aws.amazon.com/scheduler/latest/UserGuide/schedule-types.html',
      'https://docs.aws.amazon.com/scheduler/latest/UserGuide/managing-schedule-dlq.html',
    ],
  ),
  question(
    21,
    'deployment',
    ['cdk', 'cdk-pipelines', 'codepipeline'],
    'A team wants a pipeline defined in CDK code that deploys the application to a staging account, requires approval, then deploys to production. They also want the pipeline to update itself when the pipeline definition changes. Which approach should they use?',
    [
      ['A'],
      [
        [
          'CDK Pipelines with application stages and a manual approval step.',
          'CDK Pipelines creates a CodePipeline that can self-mutate and deploy stages across environments.',
        ],
        [
          'Run cdk deploy manually from a laptop for each account.',
          'This is not a controlled pipeline and does not self-update.',
        ],
        [
          'A hand-written CloudFormation template for each stage with no source control.',
          'This loses the CDK abstraction and review workflow.',
        ],
        [
          'Store compiled templates in S3 and have testers upload them.',
          'This is manual and error-prone.',
        ],
      ],
    ],
    'CDK Pipelines is the CDK-native continuous delivery construct. Cross-account deployment requires bootstrapped environments trusting the pipeline account.',
    ['https://docs.aws.amazon.com/cdk/v2/guide/cdk_pipeline.html'],
  ),
  question(
    22,
    'security',
    ['ecs', 'secrets-manager', 'iam'],
    'A containerized API on ECS Fargate needs a database password from Secrets Manager as an environment variable. The password must not appear in the task definition text, and the code should not call Secrets Manager. What should the developer configure?',
    [
      ['D'],
      [
        [
          'Put the password in the environment block of the container definition.',
          'The plaintext value would be visible in the task definition.',
        ],
        [
          'Grant GetSecretValue to the task role and fetch it at startup.',
          'This requires application code, and injection by ECS uses the execution role.',
        ],
        [
          'Bake the password into the image at build time.',
          'Anyone with image access could read it, and rotation would require a rebuild.',
        ],
        [
          'Use the secrets setting with the secret ARN as valueFrom and allow secretsmanager:GetSecretValue on the execution role.',
          'ECS retrieves the value and injects it when starting the container.',
        ],
      ],
    ],
    'Reference secrets by ARN in the container definition so ECS injects the value without plaintext in the task definition.',
    [
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar-secrets-manager.html',
    ],
  ),
];
