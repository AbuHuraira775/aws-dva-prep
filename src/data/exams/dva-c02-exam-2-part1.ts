import { question } from './dva-c02-exam-2-question';

export const dvaC02Exam2Part1 = [
  question(
    1,
    'development',
    ['lambda', 'sqs', 'dynamodb'],
    'A ticket exchange uses a standard SQS queue and Lambda to apply seat reservations to DynamoDB. A batch can contain a malformed reservation alongside valid ones, and the business requires that successful records not be retried just because a neighboring record failed. Which change meets this requirement while preserving retries for failed records?',
    [
      ['C'],
      [
        [
          'Catch record errors and return success for the batch.',
          'The event source mapping deletes all messages, including failures.',
        ],
        [
          'Raise the queue visibility timeout and continue throwing on the first failure.',
          'Visibility timeout changes timing, not which records are retried.',
        ],
        [
          'Enable ReportBatchItemFailures and return the message IDs of failed records.',
          'The mapping can delete successful records while failed records become visible again.',
        ],
        [
          'Enable a queue dead-letter policy and continue throwing on the first failure.',
          'A dead-letter queue limits retries but does not isolate a record within a batch.',
        ],
      ],
    ],
    'Partial batch responses narrow retries within an invocation. Keep the writes idempotent because standard SQS can independently redeliver a successful message.',
    ['https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html'],
  ),
  question(
    2,
    'security',
    ['iam', 'sts', 's3'],
    'A SaaS reconciliation worker assumes a read role in each customer’s AWS account. Customers share their role ARNs with the worker, and the design must prevent one customer from tricking it into assuming another customer’s role. What should the onboarding workflow configure?',
    [
      ['B'],
      [
        [
          'Use the customer’s AWS account ID as the role session name.',
          'A session name is useful for audit attribution but does not bind assumption to the provider’s customer record.',
        ],
        [
          'Generate a unique external ID per customer and require it in the target role’s trust policy.',
          'The worker supplies the external ID associated with its authenticated customer, mitigating the confused deputy problem.',
        ],
        [
          'Set aws:SourceAccount to the customer account on the worker’s S3 identity policy.',
          'It does not enforce the third-party STS role assumption boundary.',
        ],
        [
          'Require an MFA-authenticated API call from the worker on each reconciliation run.',
          'MFA would authenticate the worker but would not identify which customer authorized the operation.',
        ],
      ],
    ],
    'The vendor chooses and binds the external ID to the customer record; the customer’s trust policy checks that value when the vendor assumes the role.',
    ['https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html'],
  ),
  question(
    3,
    'deployment',
    ['sam', 'lambda', 'codedeploy', 'cloudwatch'],
    'A parcel-rating API is deployed with AWS SAM, and API Gateway already invokes a Lambda alias. The next revision should initially receive 10% of production traffic and automatically roll back when a production error alarm enters ALARM during the deployment. Which two actions should the team take? (Select TWO.)',
    [
      ['A', 'D'],
      [
        [
          'Set AutoPublishAlias to the existing production alias name.',
          'SAM publishes versions and manages the stable alias used for weighted traffic shifting.',
        ],
        [
          'Configure API Gateway to invoke $LATEST during the bake period.',
          '$LATEST bypasses the version routing controlled by the alias.',
        ],
        [
          'Set provisioned concurrency to 10 on the new version.',
          'Provisioned concurrency reserves capacity but is not a traffic weight.',
        ],
        [
          'Set DeploymentPreference to a Lambda canary configuration and list the CloudWatch alarm.',
          'SAM uses CodeDeploy to shift alias traffic and monitor the alarm during rollout.',
        ],
        [
          'Create a CloudWatch dashboard displaying both versions’ error rates.',
          'A dashboard does not instruct CodeDeploy to roll back.',
        ],
      ],
    ],
    'A stable alias is the routing point; a SAM deployment preference configures CodeDeploy’s traffic schedule and alarm-driven rollback.',
    [
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/automating-updates-to-serverless-apps.html',
    ],
  ),
  question(
    4,
    'troubleshooting',
    ['api-gateway', 'lambda', 'cloudwatch'],
    'After an update to a REST API’s Lambda proxy integration, API Gateway returns 502 for successful inventory lookups. The function logs show that it returns a status code and puts a JavaScript object directly in the response body field. Which change should resolve the failures without changing the API contract?',
    [
      ['D'],
      [
        [
          'Increase the Lambda timeout to match the API integration timeout.',
          'The function returns normally, so a longer timeout does not correct its response format.',
        ],
        [
          'Add a default 200 integration response in API Gateway.',
          'The proxy integration expects the Lambda proxy response envelope rather than a custom integration response mapping.',
        ],
        [
          'Base64-encode the envelope and omit isBase64Encoded.',
          'The integration still needs a correctly shaped envelope; the JSON body does not require binary encoding.',
        ],
        [
          'Serialize the object to a JSON string in body and keep numeric statusCode.',
          'This yields the required proxy response shape while preserving the JSON HTTP payload.',
        ],
      ],
    ],
    'A successful Lambda invocation can still become an API Gateway 502 if its proxy response violates the format. The body field must be a string.',
    [
      'https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html',
    ],
  ),
  question(
    5,
    'development',
    ['dynamodb'],
    'A repair scheduling service stores open and closed work orders in DynamoDB. Technicians need to list only open orders for a depot in due-date order, and the new access pattern may tolerate eventual consistency. Which design keeps index writes low when most orders are closed?',
    [
      ['A'],
      [
        [
          'Create a GSI keyed by open-depot and due date, and populate its key attributes only on open orders.',
          'Only orders that have the index key attributes appear in this sparse index.',
        ],
        [
          'Create an LSI on due date and filter out closed orders.',
          'This indexes orders beyond the open subset and filtering occurs after reading the matching keys.',
        ],
        [
          'Scan the table with a filter on depot and state.',
          'A filter does not reduce the scan read cost or sort the result by due date.',
        ],
        [
          'Create a GSI on due date with all order attributes projected, and filter by depot and state.',
          'Closed orders generate index writes, and the key does not support a depot-scoped query.',
        ],
      ],
    ],
    'Sparse indexes are useful when a small, meaningful subset is queried often. Remove an index key attribute on closure to remove the item from the index.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-indexes-general-sparse-indexes.html',
    ],
  ),
  question(
    6,
    'security',
    ['cognito', 'iam', 's3'],
    'A field-inspection app already authenticates technicians with a Cognito user pool. The mobile SDK must upload photos directly to S3 using temporary AWS credentials, and each user must be restricted to their own upload prefix. Which design meets both requirements?',
    [
      ['C'],
      [
        [
          'Use the Cognito access token as the Authorization header on S3 PUT requests.',
          'S3 does not directly turn a user pool access token into IAM authorization.',
        ],
        [
          'Issue a shared IAM user access key and rotate it in a new app version.',
          'A shared static key is neither temporary nor isolated by user.',
        ],
        [
          'Federate the user pool through a Cognito identity pool and scope the authenticated role with the identity ID policy variable.',
          'The identity pool produces temporary credentials, and the role policy restricts the key prefix per identity.',
        ],
        [
          'Allow PUT on the whole bucket to the authenticated identity pool role and derive the correct prefix in the app.',
          'A modified client can bypass an application-side prefix check.',
        ],
      ],
    ],
    'User pools authenticate users; identity pools can exchange federated identity tokens for AWS credentials. Enforce each prefix in the IAM policy.',
    ['https://docs.aws.amazon.com/cognito/latest/developerguide/iam-roles.html'],
  ),
  question(
    7,
    'development',
    ['sqs', 'lambda', 'dynamodb'],
    'A returns application consumes a standard SQS queue with Lambda and can receive duplicate delivery. Processing a return changes a DynamoDB balance and stores an audit event, and a duplicate must not apply either change again. Which two design choices protect this operation? (Select TWO.)',
    [
      ['B', 'E'],
      [
        [
          'Key the deduplication marker by Lambda request ID.',
          'Each invocation gets a distinct request ID, so a repeated event would miss the existing marker.',
        ],
        [
          'Assign a stable return event ID before publishing and reuse it across producer retries.',
          'The business event ID remains the same across delivery attempts or duplicate sends.',
        ],
        [
          'Read the deduplication marker with a strongly consistent read before performing ordinary writes.',
          'A read alone cannot prevent concurrent processors from observing the marker as absent.',
        ],
        [
          'Store an in-memory cache of recently processed event IDs in each Lambda environment.',
          'Different execution environments and cold starts do not share that cache.',
        ],
        [
          'Conditionally create the event marker and write the balance and audit changes in one DynamoDB transaction.',
          'Concurrent duplicates cannot create the same marker, and a failed transaction commits none of the effects.',
        ],
      ],
    ],
    'A stable business ID defines sameness; an atomic conditional transaction makes the marker and side effects succeed or fail together.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transactions.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html',
    ],
  ),
  question(
    8,
    'deployment',
    ['cloudformation'],
    'A CloudFormation update moves a billing database into a different subnet group. The team wants to see whether CloudFormation plans to replace resources before applying the update, without modifying the running stack. What should the developer do?',
    [
      ['D'],
      [
        [
          'Run drift detection against the existing stack.',
          'Drift detection compares actual state with deployed configuration, not the effects of a proposed template.',
        ],
        [
          'Validate the new template with ValidateTemplate.',
          'Template validation does not calculate the changes to the current stack.',
        ],
        [
          'Apply the update and inspect events while it is in progress.',
          'This changes the running stack before the team can review the deployment plan.',
        ],
        [
          'Create a change set with the new template and review its replacement indicators before execution.',
          'Creating the change set previews planned changes without applying them.',
        ],
      ],
    ],
    'Review a change set for replacements and for any conditional replacement that needs more investigation before execution.',
    [
      'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html',
    ],
  ),
  question(
    9,
    'development',
    ['s3', 'lambda'],
    'A microscopy application uploads multi-gigabyte images over intermittent network links. It needs to retry individual failed chunks, and the image-processing Lambda must be invoked only once the object is assembled, with at-least-once delivery acceptable. What should the developer implement?',
    [
      ['B'],
      [
        [
          'Upload each chunk as a separate S3 object and consume every ObjectCreated event.',
          'Chunk events occur before the image is assembled and require a separate reassembly mechanism.',
        ],
        [
          'Use S3 multipart upload and subscribe to s3:ObjectCreated:CompleteMultipartUpload.',
          'Failed parts can be retried independently and the completion event occurs when S3 creates the object.',
        ],
        [
          'Use one PUT with S3 Transfer Acceleration and subscribe to s3:ObjectCreated:Put.',
          'Acceleration does not make a single PUT resumable by chunk.',
        ],
        [
          'Use multipart upload and subscribe only to s3:ObjectCreated:Put.',
          'The complete multipart operation has a distinct object-created event type.',
        ],
      ],
    ],
    'Multipart upload allows retries per part; S3 creates the final object only on successful completion. The processing code should still handle duplicate notifications.',
    [
      'https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html',
      'https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-event-types-and-destinations.html',
    ],
  ),
  question(
    10,
    'troubleshooting',
    ['dynamodb', 'cloudwatch'],
    'A DynamoDB on-demand table has ample aggregate throughput, but requests to write the same match ID on a live scoreboard intermittently throttle. The reported throttling reason is TableWriteKeyRangeThroughputExceeded. Which change addresses the root cause while preserving per-update writes?',
    [
      ['C'],
      [
        [
          'Enable strongly consistent reads for the scoreboard.',
          'Read consistency does not increase throughput for a hot write key range.',
        ],
        [
          'Set a higher account-level on-demand quota.',
          'The reason identifies a key-range limit rather than an account quota.',
        ],
        [
          'Distribute each match’s writes across multiple partition-key suffixes and aggregate across them when reading.',
          'Write sharding changes the key distribution so the single key range is no longer the sole destination.',
        ],
        [
          'Split the table into a read replica and a writer using global tables.',
          'Replication does not spread writes for a hot key within the Region.',
        ],
      ],
    ],
    'A hot key range can throttle independently of table-wide capacity. Write sharding can spread traffic, at the cost of a read fan-out or separate aggregation.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-sharding.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/throttling-diagnosing-workflow.html',
    ],
  ),
  question(
    11,
    'deployment',
    ['ecs', 'ecr'],
    'A team deploys nightly builds to Amazon ECS by republishing the same image tag in ECR. An audit needs to identify the exact image tested in staging and deploy that same artifact to production, even if a newer build finishes before promotion. What should the pipeline promote?',
    [
      ['A'],
      [
        [
          'Record the tested image digest and reference it in the production ECS task definition.',
          'The digest references exact image content regardless of later tag updates.',
        ],
        [
          'Deploy the nightly tag with forceNewDeployment enabled.',
          'A new deployment may resolve the tag to a newer build.',
        ],
        [
          'Copy the current value of the nightly tag into a release tag during promotion.',
          'Resolving the mutable tag after testing can select different content.',
        ],
        [
          'Reuse the staging task definition’s image string containing the nightly tag.',
          'Reusing a mutable image reference does not prove that the two deployments use the same digest.',
        ],
      ],
    ],
    'Promote a digest captured from the tested build, not a mutable name that may have moved during approval.',
    ['https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html'],
  ),
  question(
    12,
    'security',
    ['kms', 's3', 'iam'],
    'A processing role in account B reads source objects from an S3 bucket in account A. Cross-account S3 access is already verified for unencrypted objects, but GetObject fails for source objects encrypted with account A’s customer managed KMS key. Neither account currently grants the processing role KMS access. Which two changes are needed? (Select TWO.)',
    [
      ['B', 'D'],
      [
        [
          'Grant s3:GetObject again in the key policy.',
          'S3 actions are not the KMS permissions needed to decrypt the data key.',
        ],
        [
          'Allow the account B role to use kms:Decrypt in the customer managed key’s policy in account A.',
          'The key-owning account must authorize cross-account access.',
        ],
        [
          'Give the role kms:GenerateDataKey only.',
          'Reading existing encrypted S3 objects requires Decrypt, not only GenerateDataKey.',
        ],
        [
          'Allow kms:Decrypt on the account A key ARN in the role’s IAM policy in account B.',
          'The role’s own account must also authorize the cross-account KMS operation.',
        ],
        [
          'Change bucket default encryption to SSE-S3.',
          'Default encryption changes do not reencrypt existing objects.',
        ],
      ],
    ],
    'Cross-account KMS access uses authorization on both sides. Reading an SSE-KMS object requires both S3 object access and permission to use the specific key for decryption.',
    [
      'https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html',
      'https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html',
    ],
  ),
  question(
    13,
    'development',
    ['eventbridge', 'sqs'],
    'Warehouse applications publish stock, shipment, and return events to an EventBridge bus. A fraud team needs only return events above a numeric amount, with a durable buffer in front of its worker and no code running solely to filter events. What should it configure?',
    [
      ['D'],
      [
        [
          'Create one broad rule and add an input transformer that outputs only the return amount.',
          'Input transformers reshape matched events but cannot decide whether to match them.',
        ],
        [
          'Send all events to the worker’s SQS queue and delete nonmatching events in the worker.',
          'This adds unnecessary queue traffic and makes the worker perform the filtering.',
        ],
        [
          'Configure an SQS redrive policy with the fraud amount as a threshold.',
          'A redrive policy uses receives before dead-lettering, not event content.',
        ],
        [
          'Create an EventBridge rule matching the return detail type and numeric amount, with an authorized SQS queue target.',
          'The event pattern filters at routing time, and the queue buffers matching events.',
        ],
      ],
    ],
    'Match routing metadata and numeric detail values in the EventBridge event pattern. Allow the rule to send to its queue via the queue resource policy.',
    [
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-create-pattern-operators.html',
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-use-resource-based.html',
    ],
  ),
  question(
    14,
    'troubleshooting',
    ['cloudfront', 's3', 'iam'],
    'After moving a document portal from an S3 website endpoint to an S3 REST origin, CloudFront returns 403 for objects that exist. Direct anonymous access is intentionally blocked, the bucket and distribution are owned by the same account, and the objects are not KMS-encrypted. Which change correctly restores access through CloudFront only?',
    [
      ['B'],
      [
        [
          'Switch back to the S3 website origin and attach an origin access control.',
          'Origin access control cannot protect an S3 website endpoint configured as a custom origin.',
        ],
        [
          'Attach an origin access control with request signing and allow the CloudFront service principal scoped to the distribution ARN in the bucket policy.',
          'The private REST origin accepts the signed requests for that distribution.',
        ],
        [
          'Add a viewer signed URL and make no change to origin authorization.',
          'Viewer authorization does not grant CloudFront access to a private origin.',
        ],
        [
          'Add public read permission on the object prefix and use HTTPS for viewer requests.',
          'HTTPS does not prevent clients from bypassing CloudFront to read publicly accessible objects.',
        ],
      ],
    ],
    'Viewer-to-CloudFront access and CloudFront-to-S3 access are independent. OAC authorizes the private origin path without opening the bucket.',
    [
      'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html',
    ],
  ),
  question(
    15,
    'development',
    ['step-functions', 'sns'],
    'A warranty workflow creates a review case and waits up to three days for an inspector to approve it. The review application can call an AWS API when the inspector responds, and no compute should run just to wait for the outcome. Which approach should the developer use?',
    [
      ['C'],
      [
        [
          'Use an Express workflow that loops on the review status until the case is approved.',
          'Express execution duration is too short for this wait, and polling is unnecessary.',
        ],
        [
          'Invoke a Lambda function synchronously and keep it open until the inspector responds.',
          'A Lambda invocation cannot remain open for days.',
        ],
        [
          'Use a Standard workflow task with .waitForTaskToken and have the review backend return the token with SendTaskSuccess or SendTaskFailure.',
          'The state waits without a running worker and resumes on callback.',
        ],
        [
          'Publish an SNS event with the review ID and configure a fixed three-day Wait state before always continuing.',
          'A fixed wait does not resume as soon as the inspector responds or carry the result back.',
        ],
      ],
    ],
    'A Standard workflow callback task pauses until an authorized backend returns the task token or the task times out.',
    ['https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html'],
  ),
  question(
    16,
    'troubleshooting',
    ['cloudtrail', 's3'],
    'An S3 artifact object disappeared, but the team can find only bucket policy changes in CloudTrail Event history. S3 server access logging was not enabled, and no trail was collecting data events when the incident happened. What should the team configure to attribute future API-driven object deletions?',
    [
      ['A'],
      [
        [
          'Enable S3 object-level data event logging for the bucket with a CloudTrail trail or event data store.',
          'DeleteObject is an object data event and can be captured going forward.',
        ],
        [
          'Increase CloudTrail Event history retention for management events.',
          'Object deletions do not appear in management Event history.',
        ],
        [
          'Enable S3 versioning and inspect DeleteMarker ownership.',
          'Versioning helps recovery but is not a substitute for an API caller audit log.',
        ],
        [
          'Enable write management events only for the S3 service.',
          'Writes to objects are data events, even though bucket changes are management events.',
        ],
      ],
    ],
    'CloudTrail management events cover bucket-level administration. Configure scoped object data events for future attribution; enabling them does not backfill the incident.',
    ['https://docs.aws.amazon.com/AmazonS3/latest/userguide/cloudtrail-logging-s3-info.html'],
  ),
  question(
    17,
    'development',
    ['sqs', 'lambda'],
    'A thumbnail service polls an SQS standard queue from a container worker. The queue is often empty, and a small fraction of jobs outlast the initial visibility timeout even though the worker is healthy. The team wants fewer empty responses and fewer duplicate renders during long jobs without setting a long timeout for every message. Which two changes should it make? (Select TWO.)',
    [
      ['C', 'E'],
      [
        [
          'Set MaxNumberOfMessages to 1.',
          'A smaller batch size does not reduce empty polling or extend message visibility.',
        ],
        [
          'Delete each message immediately after receiving it.',
          'A worker failure would lose the work rather than allowing retry.',
        ],
        [
          'Set ReceiveMessage WaitTimeSeconds to enable long polling and use a longer HTTP client timeout.',
          'Long polling waits for available messages and reduces empty receive calls.',
        ],
        [
          'Configure a queue delay longer than the median render time.',
          'Queue delay controls initial visibility, not how long a received message stays hidden.',
        ],
        [
          'Extend visibility for in-progress slow jobs with ChangeMessageVisibility and delete only after completion.',
          'Per-message extensions protect long jobs while preserving retry after a crash.',
        ],
      ],
    ],
    'Long polling optimizes receives; a per-message visibility heartbeat reduces early redelivery during processing. Neither removes the need for idempotent processing.',
    [
      'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-short-and-long-polling.html',
      'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html',
    ],
  ),
  question(
    18,
    'deployment',
    ['elastic-beanstalk', 'elb'],
    'An Elastic Beanstalk service handles long-lived client connections, and replacement capacity must be healthy before users move to it. The team wants two independent environments for final verification and the ability to redirect new connections to the old environment if necessary. Which deployment approach fits?',
    [
      ['B'],
      [
        [
          'Use a rolling deployment in the existing environment with a smaller batch size.',
          'Rolling updates replace the fleet in stages but do not maintain a second independent environment.',
        ],
        [
          'Deploy to a separate environment, verify it, and swap the environment URLs while keeping the original environment alive.',
          'Two environments support independent testing and a reverse URL swap for new DNS resolutions.',
        ],
        [
          'Use an all-at-once deployment in the existing environment.',
          'This changes the active fleet and does not provide an independently verified target.',
        ],
        [
          'Use immutable deployment in the existing environment and terminate the original instances after health checks.',
          'This uses temporary new capacity but does not retain a separate environment for reversing the cutover.',
        ],
      ],
    ],
    'Blue/green deployment retains a verified fallback environment. A URL swap affects new DNS resolutions; existing connections and cached DNS do not shift instantly.',
    ['https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.CNAMESwap.html'],
  ),
  question(
    19,
    'security',
    ['secrets-manager', 'lambda', 'rds-aurora'],
    'A Lambda invoice service uses a password for an Aurora database. Security requires scheduled credential rotation, and new Lambda invocations must pick up the rotated password without a function deployment. Which solution meets the requirement?',
    [
      ['D'],
      [
        [
          'Inject the current secret value into a Lambda environment variable using a CloudFormation dynamic reference.',
          'Rotation does not update the resolved Lambda configuration without a resource update.',
        ],
        [
          'Use an encrypted environment variable and enable rotation of its KMS key.',
          'Rotating the encryption key does not rotate the database password.',
        ],
        [
          'Store the password in an SSM SecureString and set its expiration policy.',
          'Expiration does not change the credential in the database; it eventually removes the parameter.',
        ],
        [
          'Configure Secrets Manager rotation and retrieve AWSCURRENT at runtime using the execution role with a bounded cache and refresh on authentication failure.',
          'Runtime retrieval and refresh let the function pick up rotated credentials without redeployment.',
        ],
      ],
    ],
    'Store a reference rather than a resolved secret in function configuration, and make the cache refreshable so warm environments can recover after rotation.',
    [
      'https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/with-secrets-manager.html',
    ],
  ),
  question(
    20,
    'development',
    ['api-gateway', 'dynamodb'],
    'An API issues one-time booking codes stored in DynamoDB. Each redemption needs to atomically verify existence, expiration, and non-redemption before marking the code used; expired items remain in the table for some time. What should its Lambda integration do?',
    [
      ['A'],
      [
        [
          'Issue a conditional UpdateItem that checks existence, a future expiry timestamp, and the absence of the redemption attribute.',
          'The conditions and update run atomically; an expired item cannot be redeemed even if TTL has not removed it.',
        ],
        [
          'Read the code strongly consistently, validate it, and make an unconditional update.',
          'Two concurrent calls can both read the unused state before either writes.',
        ],
        [
          'Configure TTL and redeem any code that is still present in the table.',
          'TTL removal is asynchronous and is not an authorization check.',
        ],
        [
          'Use a conditional update that checks only that the redemption attribute is absent.',
          'It can accept an expired item and may create an item for a nonexistent code.',
        ],
      ],
    ],
    'Use a condition expression at the write boundary for the business invariants. DynamoDB TTL is an asynchronous cleanup mechanism.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html',
    ],
  ),
  question(
    21,
    'development',
    ['kinesis', 'lambda'],
    'A metro telemetry pipeline stores events in a Kinesis data stream. A new latency-sensitive Lambda consumer must read the same events without sharing per-shard read throughput with two existing audit consumers. Which configuration meets the requirement?',
    [
      ['C'],
      [
        [
          'Increase Lambda reserved concurrency for the new consumer.',
          'Concurrency does not move stream reads onto dedicated throughput.',
        ],
        [
          'Increase stream retention to seven days.',
          'Retention changes replay history, not read isolation.',
        ],
        [
          'Register an enhanced fan-out consumer and use its consumer ARN for the Lambda event source mapping.',
          'Enhanced fan-out provides dedicated per-shard throughput for the registered consumer.',
        ],
        [
          'Increase ParallelizationFactor on a standard stream event source mapping.',
          'Processing more batches in parallel does not isolate the stream read channel.',
        ],
      ],
    ],
    'Enhanced fan-out isolates each registered consumer’s read throughput without creating a separate copy of the underlying stream.',
    [
      'https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html',
    ],
  ),
  question(
    22,
    'deployment',
    ['codebuild', 'codeartifact'],
    'A CodeBuild project installs dependencies from a private CodeArtifact repository for each build. Developers can install locally using a short-lived token, but the build must authenticate without storing a token in source or relying on a developer identity. How should the build authenticate?',
    [
      ['D'],
      [
        [
          'Add the developer’s authorization token to a CodeBuild environment variable.',
          'The token expires and is not tied to the build service role.',
        ],
        [
          'Grant CodeBuild s3:GetObject on the artifact output bucket and use that bucket URL to fetch packages.',
          'Build output permissions do not authorize a CodeArtifact repository.',
        ],
        [
          'Put a personal access token in the package-manager configuration used by all environments.',
          'This introduces a persistent shared credential and is not a CodeArtifact authorization flow.',
        ],
        [
          'Allow the build role the needed CodeArtifact permissions and sts:GetServiceBearerToken, and obtain a fresh token during the build.',
          'The build authenticates with its own role and receives a short-lived repository credential.',
        ],
      ],
    ],
    'Use role-based authorization to generate a CodeArtifact token at build time. Repository read permissions are still required to fetch packages.',
    [
      'https://docs.aws.amazon.com/codeartifact/latest/ug/tokens-authentication.html',
      'https://docs.aws.amazon.com/codeartifact/latest/ug/using-npm-packages-in-codebuild.html',
    ],
  ),
];
