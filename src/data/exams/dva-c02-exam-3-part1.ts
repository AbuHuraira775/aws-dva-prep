import type { Exam3Item } from './dva-c02-exam-3';

export const exam3Part1: Exam3Item[] = [
  [
    1,
    'development',
    ['dynamodb'],
    'A ferry operator stores bookings under PK = ROUTE#date and SK = BOOKING#id. The boarding desk needs the next 20 unchecked bookings across all departures, sorted by departure time; the result can lag slightly. Checked bookings make up 99.7% of the table. The status transition is already a single UpdateItem. Which design keeps read and index storage costs lowest without a scheduled reconciliation job?',
    ['C'],
    [
      [
        'Query each route partition with a status FilterExpression and merge the results.',
        'DynamoDB reads the matching key range before applying the filter. It also cannot return globally ordered results across those partitions with one Query.',
      ],
      [
        'Create a GSI keyed by status and departure time and index both statuses.',
        'Query would use the status key efficiently, but checked bookings would still occupy index storage and generate index writes.',
      ],
      [
        'Create a GSI using attributes populated only on unchecked bookings. Remove both index key attributes in the status update.',
        'Only items with the GSI key attributes appear in the sparse index. A Query on the unchecked key can stop after the first 20 sort-key matches.',
      ],
      [
        'Create an LSI keyed by departure time and request strong consistency.',
        'An LSI retains the table partition key, so it cannot produce a cross-route boarding list. Strong reads do not solve the access pattern.',
      ],
    ],
    'Model the subset as index membership and use the sort key to order it. The status and membership attributes change in the same base-table update; the GSI reflects that update asynchronously.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-indexes-general-sparse-indexes.html',
    ],
  ],
  [
    2,
    'security',
    ['iam', 'sts'],
    'An IAM role calls AssumeRole into an account that belongs to the same AWS organization. The caller policy and target trust already allow the call, but CloudTrail shows a permissions-boundary implicit denial on the caller. The application requires the target session to read one bucket. Which change restores access without relaxing the caller role’s ability to assume other roles?',
    ['B'],
    [
      [
        'Add s3:GetObject to the caller permissions boundary.',
        'The denied request is sts:AssumeRole. The target session, not the caller, needs the bucket read permission.',
      ],
      [
        'Allow sts:AssumeRole for the specific target role ARN in the caller boundary and retain the existing policies.',
        'The caller needs both its identity permission and boundary allowance for the assume operation; the specific ARN preserves the boundary for other roles.',
      ],
      [
        'Add s3:GetObject to the target role’s trust policy.',
        'A trust policy controls who can assume the role. The session’s S3 permissions come from permission policies and applicable resource controls.',
      ],
      [
        'Send a session policy granting sts:AssumeRole in the original call.',
        'An optional session policy constrains the credentials returned by STS. It cannot grant the original caller permission to request them.',
      ],
    ],
    'Evaluate the AssumeRole request using the caller’s effective permissions first. Then evaluate the S3 request using the resulting target-role session and the bucket’s applicable controls.',
    [
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html',
      'https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html',
    ],
  ],
  [
    3,
    'deployment',
    ['sam', 'codedeploy', 'lambda'],
    'A museum’s SAM-managed Lambda function serves ticket purchases through API Gateway. Releases must send 10% of production traffic to the new version for five minutes and automatically roll back on a new-version error-rate alarm. The stage must continue invoking one stable ARN. Which two changes implement this? (Select TWO.)',
    ['A', 'D'],
    [
      [
        'Set AutoPublishAlias and configure the API integration to invoke that alias.',
        'SAM publishes immutable versions and tracks them behind the alias, which gives the integration a stable ARN.',
      ],
      [
        'Point the integration at $LATEST and enable DeploymentPreference.',
        '$LATEST is unqualified mutable code and does not participate in alias traffic weighting.',
      ],
      [
        'Use a pre-traffic hook as the only error-rate control.',
        'A pre-traffic hook can run a smoke check, but it does not watch production outcomes during the five-minute canary.',
      ],
      [
        'Set DeploymentPreference to Canary10Percent5Minutes and attach the CloudWatch alarm.',
        'SAM provisions CodeDeploy resources to shift alias traffic and roll back when a configured alarm enters ALARM during deployment.',
      ],
      [
        'Set a CloudFormation stack policy denying updates to the alias.',
        'A stack policy that blocks alias changes obstructs deployment rather than providing canary routing or alarm-based rollback.',
      ],
    ],
    'SAM uses a published version and stable alias as the routing surface; CodeDeploy controls the traffic shift and deployment alarms.',
    [
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/automating-updates-to-serverless-apps.html',
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-property-function-deploymentpreference.html',
    ],
  ],
  [
    4,
    'troubleshooting',
    ['cloudwatch', 'api-gateway'],
    'During a ten-minute incident, a Regional REST API reports rising p99 Latency while p99 IntegrationLatency stays low. Frontend measurements independently show that the extra time is inside API Gateway. A Lambda REQUEST authorizer has caching disabled. Which next step directly tests whether the authorizer is adding the delay?',
    ['D'],
    [
      [
        'Subtract the p99 IntegrationLatency value from p99 Latency to obtain p99 authorizer time.',
        'Percentiles from different request distributions cannot be subtracted to calculate an individual component percentile; the gap can also include other gateway work.',
      ],
      [
        'Increase the backend integration timeout and check whether Latency falls.',
        'The backend timing is already low, and increasing a time limit does not isolate time in the authorizer.',
      ],
      [
        'Measure SQS ApproximateAgeOfOldestMessage for the backend worker.',
        'Queue age concerns work after enqueueing. It does not show how long API Gateway spent authorizing a request.',
      ],
      [
        'Include $context.authorizer.latency and the request identifier in REST API access logs and inspect slow requests.',
        'The per-request authorizer timing can be compared with the same request’s gateway and integration timings.',
      ],
    ],
    'Use per-request timing instead of subtracting separately aggregated percentiles. Access logs can isolate authorization from backend processing.',
    [
      'https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-variables-for-access-logging.html',
    ],
  ],
  [
    5,
    'development',
    ['sqs', 'lambda'],
    'A payroll Lambda handler consumes an SQS standard queue in batches. One message fails validation; nine others have already committed independent side effects. The queue redrive policy should quarantine only the failed message after its receive limit. What change avoids Lambda retrying the nine successful records as part of this failure, while preserving normal at-least-once safeguards?',
    ['B'],
    [
      [
        'Throw an exception containing the failed message ID.',
        'An unhandled exception fails the complete invocation batch regardless of the ID in the error.',
      ],
      [
        'Enable ReportBatchItemFailures and return the failed message’s messageId in batchItemFailures without throwing.',
        'The event source mapping retries the reported item and removes successful items. Handlers should still be idempotent because independent duplicates remain possible.',
      ],
      [
        'Enable BisectBatchOnFunctionError on the SQS mapping.',
        'Batch bisection applies to supported stream sources, not SQS event source mappings.',
      ],
      [
        'Set the visibility timeout to one second and let the redrive policy identify the faulty item.',
        'Visibility timeout applies to received messages generally and does not let Lambda acknowledge only the successful records. Too short a timeout can also introduce concurrent deliveries.',
      ],
    ],
    'A partial batch response changes the unit of retry without discarding the queue’s receive-based redrive behavior.',
    ['https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html'],
  ],
  [
    6,
    'security',
    ['s3', 'kms', 'iam'],
    'An analytics role in Account B must download objects from an Account A bucket with Bucket owner enforced enabled. The objects were all encrypted using an Account A customer managed KMS key. Neither account currently grants cross-account access. Which two coordinated changes are needed for direct GetObject calls by the Account B role? (Select TWO.)',
    ['B', 'E'],
    [
      [
        'Grant the role access through individual object ACLs.',
        'Bucket owner enforced disables ACLs. Access must come from policies, and ACLs would not grant KMS access either.',
      ],
      [
        'Allow s3:GetObject for the object prefix in both the bucket policy and the Account B role’s identity policy.',
        'Direct cross-account S3 access requires permission on both sides; a prefix-scoped object ARN keeps access limited.',
      ],
      [
        'Grant kms:GenerateDataKey instead of kms:Decrypt in Account B.',
        'GenerateDataKey is used for writing encrypted data; it does not let this reader decrypt existing SSE-KMS objects.',
      ],
      [
        'Replace the customer managed key with the AWS managed aws/s3 key for future writes.',
        'That would not change the key for existing objects, and an AWS managed KMS key is not a solution for sharing SSE-KMS objects across accounts.',
      ],
      [
        'Allow kms:Decrypt for the role in the KMS key policy and allow kms:Decrypt on that key in the Account B role’s identity policy.',
        'Cross-account use of the KMS key requires authorization from the key-owning account and delegation through the external role’s IAM policy.',
      ],
    ],
    'S3 and KMS each evaluate cross-account authorization. Passing the bucket authorization check alone is not enough to read SSE-KMS data.',
    [
      'https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html',
      'https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html',
    ],
  ],
  [
    7,
    'deployment',
    ['cloudformation'],
    'A CloudFormation stack owns an orders DynamoDB table with an explicit name. A template change replaces its primary key, so the team plans to give the replacement table a new name. After the update succeeds, the old physical table must remain available for backfill and manual deletion. Which change specifically protects the old table during replacement?',
    ['C'],
    [
      [
        'Set DeletionPolicy to Retain without an UpdateReplacePolicy.',
        'DeletionPolicy applies to stack deletion or removal from the template, not disposal of the old physical resource during an update replacement.',
      ],
      [
        'Enable termination protection for the stack.',
        'Termination protection blocks deleting the stack, not replacing resources during a stack update.',
      ],
      [
        'Set UpdateReplacePolicy to Retain on the table resource before replacement.',
        'CloudFormation creates the replacement and leaves the original resource intact outside stack management.',
      ],
      [
        'Set UpdateReplacePolicy to Snapshot on the table.',
        'Snapshot only applies to resource types that support this CloudFormation action. For an unsupported type it falls back to Delete; it does not leave the old table in place.',
      ],
    ],
    'Review a change set to identify replacements. UpdateReplacePolicy governs disposal of the old physical resource after replacement; it does not migrate any data.',
    [
      'https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-updatereplacepolicy.html',
    ],
  ],
  [
    8,
    'troubleshooting',
    ['cloudwatch', 'lambda'],
    'A Lambda exporter must graph elapsed time when a job runs, but it can legitimately be idle all day. Operators also need an alert when the schedule stops invoking the exporter, even while the latency series is quiet. They know that one separate scheduled heartbeat should arrive every minute. What alarm design keeps these signals independent?',
    ['A'],
    [
      [
        'Publish one heartbeat datum each expected minute, alarm on missing heartbeat data as breaching, and evaluate latency separately.',
        'Silence is unhealthy for the heartbeat but expected for sparse latency. Separate alarms can apply different missing-data semantics.',
      ],
      [
        'Alarm on missing latency data as breaching and let it double as the schedule alarm.',
        'A valid interval with no jobs produces no latency datum, so normal idle periods can look like a schedule failure.',
      ],
      [
        'Configure both alarms to treat missing data as notBreaching.',
        'That keeps a sparse latency alarm quiet, but a stopped heartbeat also stays quiet.',
      ],
      [
        'Compute heartbeat health from the minimum reported latency value.',
        'A latency statistic says nothing about whether an expected schedule invocation was absent.',
      ],
    ],
    'Emit a dense liveness signal and a separate sparse performance signal. Explicitly decide whether absence is healthy for each metric.',
    ['https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html'],
  ],
  [
    9,
    'development',
    ['dynamodb'],
    'A credits service atomically inserts a ledger entry and subtracts a balance with TransactWriteItems. A worker can lose the response and retry immediately, or replay the same event a day later. Each business event has a stable ID. A duplicate must never debit twice, and ordinary new events must still succeed. Which two protections address these two retry windows? (Select TWO.)',
    ['A', 'C'],
    [
      [
        'Reuse a stable ClientRequestToken with identical transaction parameters for immediate retries.',
        'Identical requests with the same token are idempotent during DynamoDB’s ten-minute token window.',
      ],
      [
        'Set ReturnConsumedCapacity to TOTAL on the transaction.',
        'Capacity reporting does not deduplicate requests or preserve event identity.',
      ],
      [
        'Use the event ID as the ledger entry key and require attribute_not_exists on its transactional Put.',
        'A later replay collides with the existing immutable entry. The conditional failure aborts the transaction, including the debit.',
      ],
      [
        'Generate a new ClientRequestToken for each delivery attempt.',
        'A new token identifies a new transaction request and cannot resolve ambiguity about the earlier response.',
      ],
      [
        'Require only that the balance is greater than or equal to the debit.',
        'That prevents an overdraft but permits a duplicate debit if sufficient balance remains.',
      ],
    ],
    'Use short-lived API idempotency for uncertain immediate responses and a durable business key for later replay. Keep the durable entry for as long as replay is possible.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_TransactWriteItems.html',
    ],
  ],
  [
    10,
    'security',
    ['iam', 's3'],
    'Within the same account, a bucket policy must allow a specific application role to export reports. The role’s permissions boundary deliberately omits one S3 read operation. There are no explicit denies, SCP constraints, or session policies. Which Principal choice allows the resource policy to grant the role access without bypassing that boundary omission?',
    ['D'],
    [
      [
        'Grant permission directly to the assumed-role session ARN observed in CloudTrail.',
        'Permissions granted directly to a same-account role session are not limited by an implicit deny in the role permissions boundary.',
      ],
      [
        'Use Principal "*" with an aws:PrincipalArn condition matching the IAM role ARN.',
        'A wildcard Principal grant filtered with that condition is not limited by a boundary’s implicit deny in the same way a direct role-ARN grant is.',
      ],
      [
        'Grant to the IAM account principal and rely on the role having no identity policy for the export.',
        'An account principal delegates authority to the account; the role still needs an identity-based grant. This will not directly grant the intended export.',
      ],
      [
        'Specify the IAM role ARN directly in the bucket policy Principal.',
        'A grant to the role principal is still constrained by an implicit deny in its permissions boundary, unlike a direct session grant.',
      ],
    ],
    'A role ARN and the ARN of an STS session created from that role are different resource-policy principals. The distinction matters for implicit denies in same-account grants.',
    [
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html',
    ],
  ],
  [
    11,
    'deployment',
    ['ecs', 'elb'],
    'A rolling Fargate service update keeps killing newly started tasks. Logs show the application consistently starts serving health checks after 70 seconds, but the service scheduler starts replacing tasks around 40 seconds. Old tasks are healthy, replacement capacity is available, and the ALB health check path is correct. Which change addresses the cause without reducing steady-state health checking?',
    ['B'],
    [
      [
        'Increase the ALB deregistration delay to 120 seconds.',
        'Deregistration delay drains existing connections when a target is removed. It does not defer the scheduler’s reaction to initial failed checks.',
      ],
      [
        'Set the ECS service healthCheckGracePeriodSeconds above the observed startup time, with a small buffer.',
        'The ECS service scheduler ignores unhealthy checks for the startup grace period. ALB health checks still run and determine target routing.',
      ],
      [
        'Set the ECS minimumHealthyPercent to zero.',
        'That allows fewer healthy tasks during deployment and does not protect a starting task from early replacement.',
      ],
      [
        'Raise the ALB idle timeout above 70 seconds.',
        'The idle timeout concerns client and target connections, not the grace period for service health checks.',
      ],
    ],
    'Give starting tasks time to initialize without relaxing the health check applied to established targets.',
    [
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service_definition_parameters.html',
    ],
  ],
  [
    12,
    'troubleshooting',
    ['x-ray', 'lambda'],
    'A REST API and its Lambda integration both emit X-Ray traces. During intermittent slow calls, the Lambda function segment is long, but the trace does not show whether an external HTTPS tax quote or local invoice rendering consumed the time. The team needs that breakdown on future sampled requests with minimal code changes. What should it add?',
    ['C'],
    [
      [
        'Include the vendor name as an X-Ray annotation without creating any subsegments.',
        'Annotations make traces searchable; a vendor-name annotation does not measure call duration.',
      ],
      [
        'Enable a higher X-Ray sampling rate only.',
        'More executions may be traced, but the missing downstream timing will still be missing.',
      ],
      [
        'Instrument the outgoing HTTP request to produce a timed subsegment and use a custom timed subsegment for local rendering.',
        'Subsegments add duration and outcome information for the exact operations the Lambda segment currently combines.',
      ],
      [
        'Add more service-map filters based on API response status.',
        'Filters narrow existing trace data; they do not split an uninstrumented Lambda segment into work intervals.',
      ],
    ],
    'A segment identifies execution at the service boundary. Application-side instrumentation adds timed subsegments at the boundaries that matter for diagnosis.',
    ['https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html'],
  ],
  [
    13,
    'development',
    ['api-gateway', 'lambda'],
    'A Lambda proxy integration behind a Regional REST API returns a PNG thumbnail. Lambda logs show that decoding the emitted base64 string yields the exact PNG, but a fixed HTTP client gets ASCII base64. The client always sends Accept: image/avif,image/png and cannot change the header. What change makes API Gateway send binary PNG bytes?',
    ['D'],
    [
      [
        'Set Content-Type to image/png and leave isBase64Encoded false.',
        'Content-Type describes the payload but does not tell API Gateway to decode a base64 body.',
      ],
      [
        'Configure only image/png as a binary media type and return it ahead of image/avif in the response headers.',
        'REST API Gateway uses the first media type in the request Accept header for the binary response decision. Response header order cannot change it.',
      ],
      [
        'Return a byte array in the Lambda proxy body and remove response headers.',
        'The proxy response expects a string body, so a raw byte array is not a valid proxy response.',
      ],
      [
        'Add image/avif to the REST API binary media types, redeploy, and return a base64 body with isBase64Encoded true and Content-Type image/png.',
        'The registered first Accept media type lets API Gateway decode the flagged response; Content-Type still identifies the actual image as PNG.',
      ],
    ],
    'For REST API Lambda proxy responses, distinguish payload encoding, actual response media type, and the first Accept value used for the binary decision.',
    ['https://docs.aws.amazon.com/apigateway/latest/developerguide/lambda-proxy-binary-media.html'],
  ],
  [
    14,
    'security',
    ['cognito', 'iam', 's3'],
    'A field-inspection app authenticates users with a Cognito user pool and currently uploads files through an API. It must now upload directly to S3 using the AWS SDK, with each signed-in user limited to their own identity-specific prefix. The team does not want to operate a credential broker. Which design satisfies the requirement?',
    ['A'],
    [
      [
        'Federate the user pool to a Cognito identity pool and scope the authenticated role’s S3 resource to a prefix using the identity ID policy variable.',
        'The identity pool exchanges the login for temporary AWS credentials, and the role policy can restrict each session to its own prefix.',
      ],
      [
        'Use the user pool ID token as the Authorization value for an S3 PutObject request.',
        'S3 API requests using IAM authorization need AWS signing credentials; a user pool JWT alone is not a SigV4 credential.',
      ],
      [
        'Put a long-lived IAM access key in the app and use a user pool group to hide unrelated prefixes.',
        'A distributed access key can be extracted, and hiding prefixes in the UI is not a service-side authorization control.',
      ],
      [
        'Attach an IAM role to the user pool app client and use its client secret to sign S3 requests.',
        'A user pool app client and secret implement user authentication flows; they do not vend AWS credentials for S3.',
      ],
    ],
    'The user pool establishes application identity; the identity pool turns federation into temporary AWS credentials. Use the identity pool identity ID, not an assumed equivalence with the user pool subject.',
    [
      'https://docs.aws.amazon.com/cognito/latest/developerguide/iam-roles.html',
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_s3_cognito-bucket.html',
    ],
  ],
  [
    15,
    'deployment',
    ['codepipeline', 'codebuild', 'ecr', 'ecs'],
    'A release pipeline builds a container once in CodeBuild and promotes it from test to production through CodePipeline after approval. ECR garbage collection retains released images, but developers may reassign the friendly RC tag. Production must run exactly the bytes tested. What should the deployment artifacts carry?',
    ['C'],
    [
      [
        'The Git commit hash, with a command that rebuilds the container in each environment.',
        'A commit hash identifies source. Rebuilding can pick up different dependencies or base image contents.',
      ],
      [
        'The ECR repository URI and the friendly RC tag.',
        'A mutable tag can resolve to a different image after the test has run.',
      ],
      [
        'A digest-qualified ECR image URI captured at build time and used by both environments.',
        'The manifest digest identifies the published content, so changing a tag does not change what the deploy stages pull.',
      ],
      [
        'Only the original source ZIP, plus a manual approval immediately before production builds it.',
        'Approval does not pin transitive build inputs or establish that a second build matches what passed the tests.',
      ],
    ],
    'Promote a built artifact’s immutable identity, not merely the source revision or a mutable pointer to an artifact.',
    [
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html',
      'https://docs.aws.amazon.com/codepipeline/latest/userguide/file-reference.html',
    ],
  ],
  [
    16,
    'troubleshooting',
    ['dynamodb', 'cloudwatch'],
    'A DynamoDB table reports low aggregate consumption but PutItem occasionally throttles for a flash-sale tenant. Each throttled request has one hot tenant ID, and the table also has a GSI projected from the written items. The developer needs to determine whether the table or GSI rejected the writes and identify the busiest keys on that resource. Which two actions provide the evidence? (Select TWO.)',
    ['B', 'E'],
    [
      [
        'Inspect only the table’s ConsumedWriteCapacityUnits sum.',
        'A table total averages over work distributed across keys and does not identify a responsible index or a hot key.',
      ],
      [
        'Capture ThrottlingReasons from the SDK exception, including the reason and resource ARN.',
        'The response distinguishes table from index throttling and specifies whether the limiting condition is key-range throughput or another cause.',
      ],
      [
        'Inspect DynamoDB table-management events in CloudTrail event history.',
        'Management events reveal control-plane actions, not per-key write heat or the throttle reason returned for a data request.',
      ],
      [
        'Increase table write capacity immediately and use improvement as proof that the table caused it.',
        'Changing capacity before diagnosis cannot isolate index backpressure from table limits, and uneven partition demand may persist.',
      ],
      [
        'Enable Contributor Insights on the implicated table or GSI and inspect the top accessed and throttled keys.',
        'Contributor Insights is scoped to the resource and surfaces the keys contributing most to access and throttling.',
      ],
    ],
    'Find the limiting resource from the exception before investigating key distribution. A GSI can throttle base-table writes even when table-level consumption looks healthy.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/throttling-diagnosing-workflow.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/contributorinsights.html',
    ],
  ],
  [
    17,
    'development',
    ['step-functions', 'lambda'],
    'An equipment return workflow waits up to three days for a technician to confirm a serial number. The workflow resumes only on that external confirmation and must preserve its state if Lambda invocations restart. There are thousands of daily cases. Which approach avoids paying for repeated status polling and minimizes orchestration code?',
    ['B'],
    [
      [
        'Run a synchronous Express workflow that invokes a Lambda function and waits three days.',
        'Express executions run for at most five minutes and do not support the callback integration pattern.',
      ],
      [
        'Use a Standard workflow task with .waitForTaskToken, and have a trusted callback handler call SendTaskSuccess after confirmation.',
        'The managed workflow waits durably for the callback without recurring polling or holding open a Lambda invocation.',
      ],
      [
        'Invoke a Lambda function whose timeout is set to three days.',
        'Lambda invocations have a maximum duration of 15 minutes.',
      ],
      [
        'Use a Standard workflow loop that checks a database every minute.',
        'It can work, but generates recurring state transitions and DB calls when there is no new information.',
      ],
    ],
    'Long event-driven waits fit Standard workflow callbacks. Pass the token only to trusted workflow components and set a timeout appropriate to the business deadline.',
    [
      'https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html',
      'https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html',
    ],
  ],
  [
    18,
    'security',
    ['secrets-manager', 'lambda'],
    'A rarely invoked Lambda function uses a private RDS database. Database credentials rotate in Secrets Manager every week, but an execution environment can be reused after rotation. The function can detect an authentication failure before running any SQL. How should it keep retrieval costs low without letting a stale password cause a persistent outage?',
    ['D'],
    [
      [
        'Bake the secret into a Lambda layer and republish the layer quarterly.',
        'The layer would contain a static credential and would not follow weekly rotations.',
      ],
      [
        'Pass a CloudFormation dynamic reference into an environment variable and rely on Secrets Manager to update the variable automatically.',
        'A dynamic reference resolves during deployment; rotating the secret does not automatically reconfigure the Lambda environment variable.',
      ],
      [
        'Retrieve AWSCURRENT at initialization and keep that value until the execution environment is replaced.',
        'A warm environment can survive a rotation and continue opening new connections with old credentials.',
      ],
      [
        'Cache AWSCURRENT with a bounded lifetime and, on authentication failure, invalidate it, fetch AWSCURRENT directly, and retry opening the connection once.',
        'Caching reduces retrieval calls; refreshing after an authentication rejection recovers from rotation without retrying already executed SQL.',
      ],
    ],
    'Cache a rotating value only as an optimization. On a confirmed pre-query auth rejection, bypass the cache, fetch the current version, and retry only the connection.',
    [
      'https://docs.aws.amazon.com/secretsmanager/latest/userguide/best-practices.html',
      'https://docs.aws.amazon.com/secretsmanager/latest/userguide/whats-in-a-secret.html',
    ],
  ],
  [
    19,
    'deployment',
    ['elastic-beanstalk', 'elb'],
    'An Elastic Beanstalk service has four web instances, all needed during business hours. An update with a bad runtime setting must be rejected before old instances are removed. A second full batch of four instances is available, but creating and maintaining a separately managed environment is not desired. Which deployment policy meets these constraints?',
    ['A'],
    [
      [
        'Immutable deployment.',
        'Beanstalk launches the new application on a fresh fleet in a temporary Auto Scaling group. Old instances remain in service until the new fleet passes health checks.',
      ],
      [
        'Rolling deployment with one instance per batch.',
        'A batch is taken out of service for its update; remaining capacity alone is below the stated requirement.',
      ],
      [
        'Rolling with additional batch.',
        'It preserves capacity but rolls subsequent batches onto existing instances. It does not require the entire replacement fleet to pass health checks before it updates old instances.',
      ],
      [
        'All at once.',
        'It updates the existing fleet together, making failure and downtime affect all capacity at once.',
      ],
    ],
    'Immutable deployment uses temporary extra capacity to validate a replacement fleet without maintaining a separate blue/green environment.',
    [
      'https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html',
    ],
  ],
  [
    20,
    'development',
    ['eventbridge', 'sqs'],
    'An EventBridge rule delivers order events to SQS. A schema fix in the queue consumer must reprocess a three-hour range of events that were delivered and deleted successfully nine days ago. The matching EventBridge archive was enabled before the incident and retains 30 days. Other rules on the source bus should not run during recovery. What is the lowest-operations recovery?',
    ['C'],
    [
      [
        'Redrive the rule target’s dead-letter queue for the three-hour range.',
        'A target DLQ captures failed deliveries, not events already delivered successfully and consumed.',
      ],
      [
        'Increase the queue retention period and use ReceiveMessage to revisit the interval.',
        'Queue retention does not resurrect deleted messages.',
      ],
      [
        'Start an archive replay for the event time range, targeting the source event bus and filtering to the order rule.',
        'A replay reintroduces archived events to their source bus and supports restricting delivery to specific rules.',
      ],
      [
        'Create a new event bus and replay directly to its SQS target.',
        'An EventBridge archive can replay only to its source bus. A replay destination is not an SQS queue.',
      ],
    ],
    'Archives cover retained historical events whether or not delivery failed. Limit the replay by interval and rule, and make the repaired consumer safe for reprocessed events.',
    [
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-archive.html',
      'https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_ReplayDestination.html',
    ],
  ],
  [
    21,
    'security',
    ['kms', 's3'],
    'A media team has an S3 bucket with SSE-KMS enabled. Its key policy limits S3-mediated decrypt requests to the original object-prefix ARN in kms:EncryptionContext:aws:s3:arn. After enabling S3 Bucket Keys on new objects, S3 authorization still passes but new reads fail at KMS while old reads work. What explains this difference?',
    ['B'],
    [
      [
        'Bucket Keys replace SSE-KMS with SSE-S3 on new objects.',
        'Bucket Keys reduce KMS requests for SSE-KMS; they do not switch encryption modes.',
      ],
      [
        'With S3 Bucket Keys, the default KMS encryption context uses the bucket ARN rather than the individual object ARN.',
        'A prefix-scoped object ARN condition no longer matches. Keep object-level restrictions in S3 permissions and revise the KMS context scope if using Bucket Keys.',
      ],
      [
        'KMS encryption context is sent only on writes, never during reads.',
        'KMS decryption checks the same cryptographic context; a policy may also constrain it.',
      ],
      [
        'Enabling Bucket Keys automatically changes the bucket to a different KMS key.',
        'Bucket Keys do not inherently replace the configured SSE-KMS key; the context change accounts for new-versus-old behavior.',
      ],
    ],
    'S3 Bucket Keys change the granularity of the default encryption context. A policy design that uses the object ARN at KMS cannot assume that context remains unchanged.',
    [
      'https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html',
      'https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-key.html',
    ],
  ],
  [
    22,
    'development',
    ['sqs', 'lambda'],
    'A reservation processor reads an SQS FIFO queue. Operations for a given reservation must be applied in order, but unrelated reservations should progress independently. Lambda uses partial batch responses. Which two actions preserve order and enable concurrency across independent reservations? (Select TWO.)',
    ['C', 'E'],
    [
      [
        'Give all reservations the same MessageGroupId.',
        'This preserves global ordering but needlessly serializes independent reservations.',
      ],
      [
        'Set MessageGroupId to a unique event ID for every operation.',
        'Independent groups can advance concurrently, so successive operations on one reservation could be processed out of order.',
      ],
      [
        'Set MessageGroupId to the reservation ID.',
        'SQS FIFO serializes delivery within a reservation group while allowing work on separate groups to proceed concurrently.',
      ],
      [
        'Continue processing the batch past a failure and report only the record that failed.',
        'A later same-group operation could complete before the failed operation is retried, violating the business ordering requirement.',
      ],
      [
        'Stop processing at the first failure and report the failed and all unprocessed records in batchItemFailures.',
        'This follows the FIFO partial-batch handling guidance and avoids acknowledging later work ahead of a failed record.',
      ],
    ],
    'A FIFO queue provides ordering within groups. The consumer must also avoid committing later work after an earlier operation in the sequence has failed.',
    [
      'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagegroupid-property.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html',
    ],
  ],
];
