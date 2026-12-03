import { question } from './dva-c02-exam-2-question';

export const dvaC02Exam2Part3 = [
  question(
    45,
    'development',
    ['dynamodb', 'lambda'],
    'A loyalty service stores customer balances in DynamoDB and must support frequent add-points updates without lost increments under concurrent requests. Conditional overwrites of a stored total keep failing during peak hours. Which approach is MOST correct for concurrent numeric increments?',
    [
      ['B'],
      [
        [
          'Read the item, add in the application, then PutItem with no condition.',
          'Lost updates remain possible when two writers read the same starting value.',
        ],
        [
          'Use UpdateItem with an ADD expression against the numeric attribute.',
          'Atomic counter updates apply the increment server-side without a read-modify-write race.',
        ],
        [
          'Enable DynamoDB Streams and recompute balances asynchronously.',
          'Streams help integration patterns but do not make the primary write atomic by themselves.',
        ],
        [
          'Switch the table to eventual consistency reads before each PutItem.',
          'Read consistency does not prevent concurrent overwrite of a computed total.',
        ],
      ],
    ],
    'Prefer atomic UpdateItem expressions for counters and keep event processing idempotent.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html#WorkingWithItems.AtomicCounters',
    ],
  ),
  question(
    46,
    'security',
    ['cognito', 'api-gateway'],
    'A mobile app authenticates with Amazon Cognito user pools. An API Gateway HTTP API must authorize callers with Cognito JWTs and reject tokens issued for a different app client. Which configuration BEST enforces this?',
    [
      ['A'],
      [
        [
          'Configure a JWT authorizer that trusts the user pool issuer and validates audience against the intended app client ID.',
          'Issuer plus audience checks bind the token to the expected client.',
        ],
        [
          'Pass the access token to Lambda and only check that the sub claim exists.',
          'Presence of sub does not prove the token was minted for this API client.',
        ],
        [
          'Enable API Gateway IAM authorization and map Cognito groups to IAM policies.',
          'IAM auth is a different model than validating Cognito user-pool JWTs on an HTTP API.',
        ],
        [
          'Store refresh tokens in API Gateway stage variables and compare them on each request.',
          'Stage variables are not a token validation mechanism.',
        ],
      ],
    ],
    'Validate issuer, signature, expiry, and audience for Cognito JWT authorizers.',
    ['https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-jwt-authorizer.html'],
  ),
  question(
    47,
    'deployment',
    ['codepipeline', 'codebuild'],
    'A pipeline builds a frontend bundle in CodeBuild and must publish versioned artifacts that later stages can redeploy without rebuilding. Which approach provides immutable build outputs with the LEAST operational overhead?',
    [
      ['C'],
      [
        [
          'Commit the dist folder back to the source repository after every build.',
          'Binary build output in source control creates noise and is not the pipeline artifact pattern.',
        ],
        [
          'Copy files to an EC2 instance and SSH them between stages.',
          'Unmanaged hosts add operational overhead and fragile coupling.',
        ],
        [
          'Configure CodeBuild to upload artifacts and let CodePipeline pass that artifact to deploy stages.',
          'Pipeline artifacts give later stages a fixed build output without rebuilding.',
        ],
        [
          'Publish only to a public npm registry and install in production.',
          'Public registry publishing is unnecessary risk for a private app bundle.',
        ],
      ],
    ],
    'Use pipeline artifacts so deploy actions consume the exact build that was tested.',
    [
      'https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html',
    ],
  ),
  question(
    48,
    'troubleshooting',
    ['x-ray', 'api-gateway', 'lambda'],
    'Users report intermittent 5xx errors from API Gateway to Lambda. Metrics show elevated Lambda Errors, but the team cannot see DynamoDB call latency correlated with failures. Which change MOST improves root-cause analysis with the least code churn?',
    [
      ['B'],
      [
        [
          'Increase API Gateway logging to ERROR only.',
          'Gateway logs alone will not show DynamoDB latency inside the function.',
        ],
        [
          'Enable active tracing on API Gateway and Lambda and instrument AWS SDK clients with X-Ray.',
          'End-to-end traces connect the gateway request to Lambda and AWS SDK subsegments.',
        ],
        [
          'Replace DynamoDB with ElastiCache immediately.',
          'Changing architecture is not required to diagnose the latency path.',
        ],
        [
          'Disable concurrent executions so only one request runs at a time.',
          'Serialization may hide symptoms but does not provide tracing insight.',
        ],
      ],
    ],
    'Tracing across API Gateway, Lambda, and SDK clients reveals where time is spent.',
    ['https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html'],
  ),
  question(
    49,
    'security',
    ['kms', 's3'],
    'An application writes sensitive exports to S3 using SSE-KMS with a customer managed key. Auditors require that only a specific application role can decrypt objects even if another principal has s3:GetObject. Which control BEST enforces this?',
    [
      ['D'],
      [
        [
          'Disable bucket ACLs and rely on object ownership alone.',
          'Ownership settings do not replace KMS decrypt authorization.',
        ],
        [
          'Make the bucket public and encrypt with AES256.',
          'Public access and SSE-S3 weaken the confidentiality goal.',
        ],
        [
          'Grant s3:GetObject to everyone in the account and rely on CloudTrail.',
          'Detection is not prevention of unauthorized decrypt.',
        ],
        [
          'Use a key policy that allows kms:Decrypt only for the application role so S3 access without KMS permission fails.',
          'SSE-KMS ciphertext requires authorized Decrypt on the CMK in addition to S3 read permission.',
        ],
      ],
    ],
    'For SSE-KMS, both S3 permissions and KMS key policy matter.',
    ['https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html'],
  ),
  question(
    50,
    'deployment',
    ['codedeploy', 'ecs'],
    'An ECS service behind an Application Load Balancer must shift traffic gradually to a replacement task set and automatically roll back if a CloudWatch alarm fires. Which CodeDeploy configuration matches this requirement?',
    [
      ['A'],
      [
        [
          'Blue/green deployment with canary or linear traffic shifting and the alarm attached to the deployment group.',
          'ECS blue/green with traffic shifting and alarms supports gradual rollout and rollback.',
        ],
        [
          'In-place rolling update with a minimum healthy percent of 0.',
          'That is not the CodeDeploy blue/green ALB traffic-shifting model described.',
        ],
        [
          'All-at-once replacement without an ALB target group pair.',
          'Without controlled shifting and alarm hooks, the stated rollback behavior is missing.',
        ],
        [
          'SSH into tasks and restart containers one by one.',
          'Manual restarts are high operational overhead and not CodeDeploy-managed.',
        ],
      ],
    ],
    'ECS CodeDeploy blue/green uses replacement task sets and load balancer target groups.',
    ['https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-steps-ecs.html'],
  ),
  question(
    51,
    'development',
    ['sqs', 'sns'],
    'A billing platform must notify three independent downstream systems whenever an invoice is finalized. Each consumer needs its own retry isolation, and a slow consumer must not block the others. Which design is MOST appropriate?',
    [
      ['C'],
      [
        [
          'Send one SQS message and have all systems long-poll the same queue.',
          'Competing consumers on one queue split work; they do not each receive a copy.',
        ],
        [
          'Invoke three Lambda functions synchronously from the publisher.',
          'Synchronous fan-out couples availability and increases publisher latency.',
        ],
        [
          'Publish to SNS and subscribe an SQS queue per consumer.',
          'Each queue gets its own copy and retries independently.',
        ],
        [
          'Write the event to a DynamoDB table and rely on eventual readers.',
          'Ad-hoc table polling adds operational overhead compared with managed pub/sub fan-out.',
        ],
      ],
    ],
    'SNS-to-SQS fan-out provides per-subscriber buffers and isolation.',
    ['https://docs.aws.amazon.com/sns/latest/dg/sns-sqs-as-subscriber.html'],
  ),
  question(
    52,
    'security',
    ['secrets-manager', 'lambda'],
    'A Lambda function needs a rotating database password. The team wants automatic rotation with auditability and minimal custom servers. Which option BEST fits?',
    [
      ['B'],
      [
        [
          'Store the password in plain text in an environment variable and rotate manually monthly.',
          'Plain env vars lack managed rotation and increase secret sprawl risk.',
        ],
        [
          'Store the credential in AWS Secrets Manager and enable rotation.',
          'Secrets Manager is designed for secret lifecycle and rotation workflows.',
        ],
        [
          'Commit an encrypted file to the application repository and decrypt at runtime.',
          'Secrets in source control remain hard to rotate and audit cleanly.',
        ],
        [
          'Place the password in a public S3 object with SSE-S3.',
          'Public object storage is inappropriate for database credentials.',
        ],
      ],
    ],
    'Secrets Manager with rotation is the standard managed path on the DVA exam.',
    ['https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html'],
  ),
  question(
    53,
    'deployment',
    ['cloudformation', 'iam'],
    'A CloudFormation stack must create a Lambda function that can read a specific DynamoDB table. Security requires least privilege and infrastructure-defined permissions. Which approach is BEST?',
    [
      ['A'],
      [
        [
          'Define an IAM role in the template with a policy scoped to the table ARN and attach it as the function execution role.',
          'Infrastructure-as-code least privilege keeps permissions reviewable with the stack.',
        ],
        [
          'Use the account AdministratorAccess role for all functions.',
          'Admin roles violate least privilege.',
        ],
        [
          'Embed long-lived access keys in the function code.',
          'Static keys are an anti-pattern compared with execution roles.',
        ],
        [
          'Grant the function star permissions on all resources.',
          'Broad permissions are not least privilege.',
        ],
      ],
    ],
    'Prefer execution roles declared in CloudFormation with resource-scoped policies.',
    ['https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html'],
  ),
  question(
    54,
    'troubleshooting',
    ['cloudwatch', 'lambda'],
    'After a deployment, a Lambda function p99 duration doubles and concurrent executions climb toward the account limit. Logs show longer cold starts after a dependency update. Which TWO actions together BEST mitigate user impact quickly? (Select TWO.)',
    [
      ['A', 'C'],
      [
        [
          'Configure provisioned concurrency on the aliased production version used by the API.',
          'Provisioned concurrency keeps execution environments initialized for that version/alias.',
        ],
        [
          'Delete the CloudWatch log group to reduce logging overhead.',
          'Removing logs hurts operability and is not a cold-start fix.',
        ],
        [
          'Reduce package size and initialize heavy clients outside the handler where safe, then redeploy.',
          'Smaller artifacts and reused clients shorten initialization paths.',
        ],
        [
          'Set reserved concurrency to 1 for the function.',
          'Extreme reservation increases throttling rather than fixing cold starts.',
        ],
        [
          'Disable asynchronous invocation destinations.',
          'Destinations do not address synchronous API cold-start latency.',
        ],
      ],
    ],
    'Combine initialization improvements with provisioned concurrency on the production alias.',
    ['https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html'],
  ),
  question(
    55,
    'security',
    ['iam', 'sts'],
    'A developer workstation role must deploy to a staging account for only 1 hour at a time, with actions attributable in CloudTrail. Which design BEST meets this?',
    [
      ['C'],
      [
        [
          'Create long-lived IAM users in the staging account for each developer.',
          'Long-lived users increase key management risk and are harder to time-box.',
        ],
        [
          'Share the staging account root credentials during releases.',
          'Root credential sharing is never appropriate.',
        ],
        [
          'Allow developers to AssumeRole into a staging deployment role with a 1-hour max session duration and unique role session names.',
          'STS sessions are time-bounded and session names improve attribution.',
        ],
        [
          'Disable CloudTrail to reduce noise during deployments.',
          'Disabling audit logging conflicts with attribution requirements.',
        ],
      ],
    ],
    'Cross-account AssumeRole with short sessions is the standard temporary privilege pattern.',
    ['https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use.html'],
  ),
  question(
    56,
    'development',
    ['api-gateway', 'lambda'],
    'A public REST API must validate request bodies against a schema before invoking Lambda to avoid wasting compute on malformed input. Which feature provides this with the LEAST custom code?',
    [
      ['B'],
      [
        [
          'Validate only inside Lambda and return 400.',
          'This still invokes Lambda for every malformed request.',
        ],
        [
          'Enable request validation on the API Gateway method with a model/schema.',
          'API Gateway can reject invalid requests before integration invocation.',
        ],
        [
          'Put an SQS queue in front of Lambda and parse messages later.',
          'Queuing changes the interaction model and still needs validation somewhere.',
        ],
        [
          'Use a CloudFront function to call DynamoDB for schema lookup.',
          'Unnecessary complexity compared with native API Gateway request validation.',
        ],
      ],
    ],
    'API Gateway request validation is the low-code gate before integration.',
    [
      'https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-request-validation.html',
    ],
  ),
  question(
    57,
    'deployment',
    ['sam', 'lambda'],
    'Using AWS SAM, a team wants each successful deploy to publish a new Lambda version and point a stable alias used by API Gateway. Which SAM capability BEST supports this?',
    [
      ['A'],
      [
        [
          'Set AutoPublishAlias on the function so SAM publishes versions and updates the alias.',
          'AutoPublishAlias automates version publish and alias update patterns.',
        ],
        [
          'Always leave API Gateway pointed at $LATEST.',
          '$LATEST skips immutable versioning benefits needed for controlled rollouts.',
        ],
        [
          'Hand-edit alias weights in the console after every CI run.',
          'Manual console steps increase operational overhead and drift.',
        ],
        [
          'Disable versioning to simplify rollbacks.',
          'Disabling versions removes the rollback unit traffic shifting relies on.',
        ],
      ],
    ],
    'SAM AutoPublishAlias pairs well with deployment preferences for traffic shifting.',
    [
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-resource-function.html',
    ],
  ),
  question(
    58,
    'security',
    ['parameter-store', 'kms'],
    'Feature flags are non-secret JSON documents under 4 KB that many functions read frequently. Credentials for a payment vendor must be rotated. Which combination is MOST appropriate?',
    [
      ['B'],
      [
        [
          'Store both feature flags and payment credentials in Secrets Manager with rotation enabled for both.',
          'Rotation for non-secret flags adds cost and complexity without benefit.',
        ],
        [
          'Store feature flags in Parameter Store and payment credentials in Secrets Manager with rotation.',
          'Parameter Store fits hierarchical config; Secrets Manager fits rotating credentials.',
        ],
        [
          'Store both in Lambda environment variables and never rotate.',
          'Does not meet rotation needs for payment credentials.',
        ],
        [
          'Store both in a public Parameter Store parameter.',
          'Public parameters are unsuitable for vendor credentials.',
        ],
      ],
    ],
    'Use Parameter Store for config and Secrets Manager when rotation matters.',
    [
      'https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html',
    ],
  ),
  question(
    59,
    'development',
    ['step-functions', 'lambda'],
    'An order workflow must run three enrichment Lambda calls in parallel, then continue only when all succeed, with retries per enrichment. Which service design is BEST?',
    [
      ['C'],
      [
        [
          'Invoke the three functions sequentially inside one Lambda.',
          'Sequential code loses parallel speed and mixes retry policies.',
        ],
        [
          'Use SQS with three messages and no orchestrator.',
          'Queues alone do not express join-after-parallel success cleanly.',
        ],
        [
          'Use AWS Step Functions with a Parallel state and per-branch retry configuration.',
          'Parallel state provides fan-out/fan-in with managed retries.',
        ],
        [
          'Trigger three EventBridge rules that write to the same S3 prefix.',
          'Event rules do not natively wait for all enrichments before continuing a single workflow.',
        ],
      ],
    ],
    'Step Functions Parallel is the orchestration answer for fan-out/fan-in.',
    [
      'https://docs.aws.amazon.com/step-functions/latest/dg/amazon-states-language-parallel-state.html',
    ],
  ),
  question(
    60,
    'deployment',
    ['elastic-beanstalk'],
    'A legacy Node.js web app on Elastic Beanstalk needs zero-downtime deployments on load-balanced environments. Which Beanstalk deployment policy BEST matches this goal?',
    [
      ['D'],
      [
        ['All at once.', 'All at once causes downtime windows on the environment instances.'],
        [
          'Terminate the environment and recreate it for every release.',
          'Full recreate increases downtime and operational overhead.',
        ],
        [
          'SSH and git pull on each instance manually.',
          'Manual instance changes bypass managed deployment health checks.',
        ],
        [
          'Rolling with additional batch or immutable so new instances serve traffic before old ones are removed.',
          'These policies keep capacity available during deployment.',
        ],
      ],
    ],
    'Beanstalk rolling with additional batch or immutable deployments are classic zero-downtime options.',
    [
      'https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html',
    ],
  ),
  question(
    61,
    'security',
    ['waf', 'cloudfront'],
    'A public API experiences credential-stuffing traffic at the edge. The team already uses CloudFront in front of API Gateway. Which control MOST directly blocks common malicious request patterns with managed rules?',
    [
      ['A'],
      [
        [
          'Associate an AWS WAF web ACL with managed rule groups to the CloudFront distribution.',
          'WAF at CloudFront filters abusive patterns before they overwhelm origin integrations.',
        ],
        [
          'Disable HTTPS on CloudFront to simplify inspection.',
          'Disabling HTTPS weakens security posture.',
        ],
        [
          'Remove authentication from the API to reduce 401 noise.',
          'Removing auth increases abuse impact.',
        ],
        [
          'Store blocked IPs only in a Lambda environment variable.',
          'Manual IP lists in env vars do not scale like WAF managed rules.',
        ],
      ],
    ],
    'AWS WAF on CloudFront is the standard edge filter for common abusive patterns.',
    ['https://docs.aws.amazon.com/waf/latest/developerguide/cloudfront-features.html'],
  ),
  question(
    62,
    'troubleshooting',
    ['cloudwatch', 'sqs', 'lambda'],
    'An SQS-triggered Lambda falls behind: ApproximateAgeOfOldestMessage grows. Which TWO checks are the MOST relevant next steps? (Select TWO.)',
    [
      ['B', 'D'],
      [
        ['Increase Kinesis shard count.', 'This backlog is on SQS, not a Kinesis stream iterator.'],
        [
          'Inspect Lambda Throttles/Errors and concurrent execution limits that could slow drain rate.',
          'Throttling or errors reduce successful deletes and extend message age.',
        ],
        [
          'Disable the dead-letter queue permanently.',
          'Removing DLQ does not fix drain rate and harms poison-pill handling.',
        ],
        [
          'Review batch size, function duration, and partial batch failure reporting configuration.',
          'Batching and failure handling strongly affect how quickly the queue drains.',
        ],
        [
          'Turn off server-side encryption on the queue.',
          'Encryption is unrelated to consumer lag in this scenario.',
        ],
      ],
    ],
    'For SQS consumers, watch message age, Lambda throttles/errors, concurrency, and batch failure behavior.',
    ['https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html'],
  ),
  question(
    63,
    'development',
    ['s3', 'lambda'],
    'A media pipeline must process object uploads, but duplicate S3 event deliveries occasionally re-run work. Which practice BEST keeps outcomes correct with LEAST operational overhead?',
    [
      ['C'],
      [
        [
          'Disable S3 event notifications and poll buckets every second with cron on EC2.',
          'Polling adds servers and lag compared with event notifications.',
        ],
        [
          'Ignore duplicates because S3 events are always exactly once.',
          'S3 event notifications can be delivered more than once.',
        ],
        [
          'Make processing idempotent using object key and version ID tracking.',
          'Idempotent handlers tolerate at-least-once delivery safely.',
        ],
        [
          'Use reserved concurrency of 1 for all buckets in the account.',
          'Extreme serialization harms throughput and is unnecessary if work is idempotent.',
        ],
      ],
    ],
    'Design for at-least-once delivery with idempotent processing keys.',
    ['https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventNotifications.html'],
  ),
  question(
    64,
    'deployment',
    ['codeartifact', 'codebuild'],
    'Multiple Node.js microservices share private libraries. Builds must resolve packages from a controlled feed rather than arbitrary public downloads each time. Which service BEST provides a managed private package repository that CodeBuild can authenticate to?',
    [
      ['A'],
      [
        ['AWS CodeArtifact', 'CodeArtifact hosts private npm packages for CI consumers.'],
        ['Amazon SQS', 'SQS is a queue, not an artifact repository.'],
        ['Amazon CloudWatch Logs', 'Logs are not a package registry.'],
        ['AWS Certificate Manager', 'ACM manages certificates, not libraries.'],
      ],
    ],
    'CodeArtifact is the managed artifact repository for private packages.',
    ['https://docs.aws.amazon.com/codeartifact/latest/ug/welcome.html'],
  ),
  question(
    65,
    'security',
    ['iam', 'lambda'],
    'A function must read objects from one prefix in a single bucket and write logs to CloudWatch. Which execution-role policy is MOST aligned with least privilege?',
    [
      ['B'],
      [
        [
          'Allow s3 star and logs star on all resources.',
          'Wildcards far exceed the required actions and resources.',
        ],
        [
          'Allow s3:GetObject on the specific prefix ARN and minimal CloudWatch Logs actions on the function log group ARN.',
          'Scoped actions and resources match the stated needs.',
        ],
        [
          'Allow iam:PassRole on all roles so the function can self-elevate.',
          'PassRole is not required for simple S3 read and logging.',
        ],
        [
          'Allow dynamodb star because the team might use DynamoDB later.',
          'Speculative permissions violate least privilege.',
        ],
      ],
    ],
    'Grant only required S3 read on the prefix and logs permissions on the function log group.',
    ['https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html'],
  ),
];
