import { question } from './dva-c02-exam-2-question';

export const dvaC02Exam2Part2 = [
  question(
    23,
    'troubleshooting',
    ['cloudwatch', 'api-gateway', 'lambda'],
    'A flash sale API sees 429 responses during bursts. For the same time window, API Gateway access logs identify the failures as gateway throttles, and Lambda reports no Throttles. Which change most directly addresses the limiting layer if the backend has spare capacity?',
    [
      ['B'],
      [
        [
          'Increase Lambda reserved concurrency.',
          'The requests are rejected at API Gateway before they reach Lambda.',
        ],
        [
          'Inspect applicable API Gateway throttling limits and raise the route or stage target if the account limit has headroom.',
          'The gateway token bucket is rejecting bursts, so adjust the binding limit at that layer.',
        ],
        [
          'Increase API Gateway’s Lambda integration timeout.',
          'Longer integration timeouts do not increase the number of requests the gateway admits.',
        ],
        [
          'Configure a larger asynchronous Lambda retry count.',
          'This API is synchronously invoked and the throttled calls never reach Lambda.',
        ],
      ],
    ],
    'Diagnose the source of a 429 before tuning capacity. Route or stage settings cannot override API Gateway’s regional account limit.',
    [
      'https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html',
    ],
  ),
  question(
    24,
    'security',
    ['api-gateway', 'cognito'],
    'A billing HTTP API uses a Cognito user pool, and the team wants API Gateway to authorize payment creation without calling Lambda first. Tokens from other app clients in the same pool must be rejected, and an accepted token must contain the payments/write permission. Which two configurations meet these requirements? (Select TWO.)',
    [
      ['A', 'C'],
      [
        [
          'Configure a JWT authorizer with the user pool issuer and the intended app client’s audience identifier.',
          'The authorizer verifies issuer and checks aud, or client_id when aud is absent.',
        ],
        [
          'Set the authorizer issuer to the Cognito identity pool ARN.',
          'A user pool token’s issuer is its user pool issuer URL, not an identity pool ARN.',
        ],
        [
          'Require the payments/write authorization scope on the payment creation route.',
          'API Gateway checks the token’s scope claim before invoking the integration.',
        ],
        [
          'Check payments/write in the HTTP response mapping.',
          'Response processing happens after backend invocation and does not authorize requests.',
        ],
        [
          'Permit any client ID from the pool and require only a valid token signature.',
          'A valid signature does not establish that the token belongs to the intended app client.',
        ],
      ],
    ],
    'Issuer and audience identify the trusted token source and client. A route scope independently enforces the permission associated with the operation.',
    ['https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-jwt-authorizer.html'],
  ),
  question(
    25,
    'security',
    ['s3', 'iam'],
    'A help desk allows external customers to upload one diagnostic archive per ticket without creating AWS identities. The bucket must remain private, and S3 itself must enforce both the chosen object key and an upload size between 1 byte and 10 MiB. Which approach should the ticket service use?',
    [
      ['D'],
      [
        ['Return a presigned GET URL for the ticket key.', 'A GET URL cannot authorize an upload.'],
        [
          'Make the ticket prefix writable and have browser JavaScript validate the size.',
          'Clients can bypass validation, and unrestricted writes violate the private upload requirement.',
        ],
        [
          'Return a generic presigned PUT URL and enforce the size only in the upload page.',
          'Client-side size validation is not enforced by S3.',
        ],
        [
          'Generate a presigned POST with an exact key condition and a content-length-range policy condition.',
          'S3 evaluates both conditions on the signed form upload.',
        ],
      ],
    ],
    'A presigned POST policy can constrain key and content length at S3. Keep expiration short and use a unique key per ticket to limit reuse impact.',
    ['https://docs.aws.amazon.com/AmazonS3/latest/API/sigv4-HTTPPOSTConstructPolicy.html'],
  ),
  question(
    26,
    'troubleshooting',
    ['lambda', 'vpc-basics', 'secrets-manager'],
    'A Lambda function was attached to private subnets to reach Aurora and now times out when calling the public Secrets Manager service endpoint. The subnets have no NAT path, and the network team wants secret retrieval to remain private. What should the developer configure?',
    [
      ['A'],
      [
        [
          'Create a Secrets Manager interface VPC endpoint with private DNS and allow HTTPS from the Lambda security group in the endpoint security group.',
          'The SDK’s regional endpoint name resolves to privately reachable endpoint interfaces.',
        ],
        [
          'Move the function to public subnets that route to an internet gateway.',
          'Lambda-managed interfaces do not get public IPs, so this alone does not provide public endpoint access.',
        ],
        [
          'Create a Secrets Manager gateway VPC endpoint and add it to the route tables.',
          'Secrets Manager uses an interface endpoint, not a gateway endpoint.',
        ],
        [
          'Increase the SDK connection timeout and retry count.',
          'Increasing retries does not create a network path.',
        ],
      ],
    ],
    'A VPC-attached Lambda follows the VPC’s network paths. An interface endpoint provides private service connectivity; IAM authorization still applies.',
    [
      'https://docs.aws.amazon.com/secretsmanager/latest/userguide/vpc-endpoint-overview.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html',
    ],
  ),
  question(
    27,
    'development',
    ['sns', 'sqs'],
    'A claims service publishes JSON messages to an SNS topic that already fans out to audit and settlement queues. The settlement queue should now receive only events whose nested payment currency is EUR, and publishers must not change their messages. How should the developer implement this?',
    [
      ['C'],
      [
        [
          'Add an SNS topic access policy that conditions Publish on the currency in the JSON document.',
          'A topic policy authorizes publishing; it is not per-subscriber content filtering.',
        ],
        [
          'Set the filter policy on the audit subscription so settlement inherits it.',
          'An SNS filter applies only to the subscription on which it is configured.',
        ],
        [
          'Set a nested filter policy on the settlement subscription and set FilterPolicyScope to MessageBody.',
          'SNS evaluates the JSON payload against the policy before delivering to the settlement queue.',
        ],
        [
          'Set a nested filter policy with FilterPolicyScope left at MessageAttributes.',
          'SNS would inspect message attributes, but the currency exists only in the body.',
        ],
      ],
    ],
    'SNS message body filtering lets subscribers route on fields in JSON without changing publisher behavior or the other subscriptions.',
    [
      'https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering-scope.html',
      'https://docs.aws.amazon.com/sns/latest/dg/subscription-filter-policy-constraints.html',
    ],
  ),
  question(
    28,
    'security',
    ['kms', 'dynamodb'],
    'An enrollment service encrypts a sensitive field with AWS KMS before storing it in DynamoDB. All tenants share one symmetric key, and the service wants ciphertext moved to another tenant’s record to fail decryption under that recipient’s tenant ID. Which change achieves this?',
    [
      ['B'],
      [
        [
          'Store the tenant ID in a DynamoDB tag on the table.',
          'Table tags are not authenticated with the encrypted field.',
        ],
        [
          'Pass the authenticated tenant ID as KMS encryption context during encryption and require the same context at decryption.',
          'KMS authenticates the context; ciphertext encrypted for a different tenant fails with the supplied context.',
        ],
        [
          'Attach the tenant ID to the KMS key alias used to look up the same key.',
          'An alias is a reference to a key, not authenticated data associated with ciphertext.',
        ],
        [
          'Rotate KMS key material after every tenant migration.',
          'Rotation does not bind existing ciphertext to any tenant ID.',
        ],
      ],
    ],
    'Use a trusted, nonsecret tenant identifier as additional authenticated data. Do not copy the expected tenant context from the untrusted ciphertext record.',
    ['https://docs.aws.amazon.com/kms/latest/developerguide/encrypt_context.html'],
  ),
  question(
    29,
    'development',
    ['step-functions', 's3', 'lambda'],
    'A Standard Step Functions workflow must read a large S3 CSV manifest and convert the referenced records with Lambda. Manifest size exceeds the state payload limit if read into the parent execution, and the downstream conversion API can handle at most 40 simultaneous calls from the workflow. Which two choices should the developer make? (Select TWO.)',
    [
      ['C', 'D'],
      [
        [
          'Read the full CSV into state input and use an Inline Map.',
          'The parent payload limit applies before the Inline Map can start.',
        ],
        [
          'Raise the state machine’s execution timeout instead of controlling parallelism.',
          'A longer timeout does not prevent too many simultaneous calls.',
        ],
        [
          'Use a Distributed Map with an S3 CSV ItemReader.',
          'Step Functions can read the manifest directly from S3 instead of loading it into the parent payload.',
        ],
        [
          'Set MaxConcurrency to 40 and make one synchronous downstream call per child at a time.',
          'The Map Run caps simultaneous child executions, limiting this workflow to at most 40 concurrent calls.',
        ],
        [
          'Set MaxConcurrency to 0 so Distributed Map adapts to the downstream limit.',
          'Zero lets Step Functions use available concurrency; it does not apply the specified downstream limit.',
        ],
      ],
    ],
    'Distributed Map handles large S3-backed datasets, and explicit concurrency limits protect a constrained downstream when each child has at most one call in flight.',
    [
      'https://docs.aws.amazon.com/step-functions/latest/dg/state-map-distributed.html',
      'https://docs.aws.amazon.com/step-functions/latest/dg/input-output-itemreader.html',
    ],
  ),
  question(
    30,
    'deployment',
    ['codepipeline', 'cloudformation'],
    'A pipeline currently sends a payment stack template directly to production CloudFormation. Governance requires an operator to approve the exact proposed resource changes before CloudFormation applies them. Which pipeline action sequence should the team use?',
    [
      ['A'],
      [
        [
          'Create a named CloudFormation change set, require manual approval with a link to the change set, and execute that change set.',
          'The operator reviews the specific proposal that the last action will execute.',
        ],
        [
          'Approve the source commit, then use a create-or-update stack action.',
          'Reviewing the commit does not expose CloudFormation’s planned replacements or other computed changes.',
        ],
        [
          'Create a change set, execute it, and then require manual approval.',
          'Approval comes after production changes are already applied.',
        ],
        [
          'Validate the template syntax, require approval, and then create a new change set for immediate execution.',
          'The approved item is template validity, not the particular change set that is applied.',
        ],
      ],
    ],
    'Separate planning from execution and gate the latter on approval. The execution action should target the reviewed change set on the intended stack.',
    [
      'https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-CloudFormation.html',
      'https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html',
    ],
  ),
  question(
    31,
    'security',
    ['ecs', 'iam', 's3'],
    'An ECS Fargate service can pull its ECR image and write container logs, but its application fails to read a private S3 configuration object. The team must grant the SDK inside the container only read access to that object. Which update is appropriate?',
    [
      ['B'],
      [
        [
          'Attach s3:GetObject to the task execution role only.',
          'The ECS agent uses that role for startup operations; application SDK calls use task role credentials.',
        ],
        [
          'Assign a task role with s3:GetObject on the configuration object ARN.',
          'ECS delivers task role credentials to the application, scoped by the role’s policy.',
        ],
        [
          'Grant s3:ListBucket on the configuration bucket to the task role.',
          'ListBucket does not authorize fetching the object.',
        ],
        [
          'Grant the ECS service-linked role read access to the object.',
          'The ECS service-linked role does not provide SDK credentials inside the container.',
        ],
      ],
    ],
    'Separate the application task role from the task execution role. Grant access on the object resource to the role that actually signs the SDK request.',
    [
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html',
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html',
    ],
  ),
  question(
    32,
    'troubleshooting',
    ['x-ray', 'lambda', 'dynamodb'],
    'A Lambda checkout function has active X-Ray tracing enabled, and its traces show the function segment but no DynamoDB dependency calls. The function uses a supported AWS SDK, and the team needs per-call latency in the traces. What should the developer do?',
    [
      ['D'],
      [
        [
          'Increase X-Ray sampling to 100%.',
          'Sampling affects how many traces are collected, not which SDK operations appear in a sampled trace.',
        ],
        [
          'Add DynamoDB read latency as a CloudWatch dashboard widget.',
          'Service-level metrics do not add dependency timing to individual traces.',
        ],
        [
          'Give the DynamoDB table permission to call xray:PutTraceSegments.',
          'The application needs to instrument the outgoing client calls, not grant the table a trace-writing permission.',
        ],
        [
          'Instrument the DynamoDB SDK client in the function so it emits downstream trace spans.',
          'Client instrumentation adds the DynamoDB call timing to each sampled invocation trace.',
        ],
      ],
    ],
    'Active Lambda tracing creates invocation-level trace data. SDK client instrumentation provides dependency-level detail; for new instrumentation use supported OpenTelemetry instrumentation with X-Ray export.',
    ['https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html'],
  ),
  question(
    33,
    'development',
    ['dynamodb', 'api-gateway'],
    'A conversation API reads a DynamoDB table keyed by conversation ID and message timestamp. It applies a server-side filter for hidden messages, so a Query can return no visible messages even when there are more candidates to read. What should the API use to decide whether to expose a next-page token?',
    [
      ['A'],
      [
        [
          'Return an opaque token carrying LastEvaluatedKey when it is present, even if the filtered page is empty.',
          'The continuation key reflects progress through evaluated items, not the number that matched the filter.',
        ],
        [
          'Return a token only if Count equals the requested page size.',
          'Post-read filtering can make Count small or zero even with unread items.',
        ],
        [
          'Use the timestamp of the last returned visible item as the only cursor.',
          'An empty filtered page has no such item and cannot advance this cursor.',
        ],
        [
          'Use a strongly consistent Query so Count becomes a reliable continuation signal.',
          'Read consistency does not change how Query evaluates limits or filters.',
        ],
      ],
    ],
    'DynamoDB applies the filter after reading a page. Resume with ExclusiveStartKey derived from LastEvaluatedKey until the key is absent.',
    ['https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.Pagination.html'],
  ),
  question(
    34,
    'deployment',
    ['appconfig', 'cloudwatch'],
    'A personalization service reads feature flags from AWS AppConfig and caches them using the agent. Operations wants to release a flag gradually and restore the previous configuration if a CloudWatch checkout-error alarm activates during the rollout or bake time, without rolling back application code. What should the team configure?',
    [
      ['C'],
      [
        [
          'Enable Lambda weighted alias routing between two versions that read the same AppConfig flag.',
          'Alias routing changes code version traffic but both versions still read the same configuration.',
        ],
        [
          'Store the new flag directly in a shared SSM parameter and periodically read it.',
          'A direct parameter update does not provide staged rollout or monitored rollback.',
        ],
        [
          'Use an AppConfig deployment strategy with a gradual rollout and bake time, and attach the alarm as an environment monitor.',
          'AppConfig monitors the deployment and can roll back the configuration version on alarm.',
        ],
        [
          'Enable an AppConfig validator and use an all-at-once rollout.',
          'A validator checks configuration suitability before rollout, not production health afterward.',
        ],
      ],
    ],
    'AppConfig deployment strategies control config rollout independently of code. An environment monitor ties rollout and bake-time rollback to CloudWatch alarms.',
    [
      'https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-deployment-strategy.html',
      'https://docs.aws.amazon.com/appconfig/latest/userguide/monitoring-deployments.html',
    ],
  ),
  question(
    35,
    'development',
    ['api-gateway', 'lambda', 'sqs', 'dynamodb'],
    'A lab offers an HTTP endpoint that starts an analysis taking up to eight minutes. Clients need an immediate acknowledgment and a way to check the outcome using a stable job ID; the system must absorb occasional request bursts. Which design meets the requirements?',
    [
      ['B'],
      [
        [
          'Increase the API integration timeout to eight minutes and return the result directly.',
          'This does not acknowledge the request promptly or decouple bursts from processing.',
        ],
        [
          'Have the submission handler enqueue work, return HTTP 202 after successful enqueue with a job ID, and expose a status endpoint backed by DynamoDB.',
          'The queue buffers bursts, and the worker records status and results against the job ID.',
        ],
        [
          'Invoke the worker asynchronously and expose the Lambda invocation status code as the final analysis outcome.',
          'Asynchronous invocation acceptance gives no eventual application result.',
        ],
        [
          'Return HTTP 200 immediately and continue the analysis in an unawaited task in the submission Lambda.',
          'The execution environment can freeze after the response, so background work is not durable.',
        ],
      ],
    ],
    'A durable queue separates acknowledgement from processing. Persist results by job ID and make worker updates safe to repeat when deliveries retry.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html',
    ],
  ),
  question(
    36,
    'development',
    ['sqs', 'lambda'],
    'A payment worker receives account mutations from several producers and must process them in the order SQS accepts them for each account. Independent accounts should run in parallel, and a producer retry after an uncertain send should use SQS deduplication within its deduplication interval. Which two settings meet these requirements? (Select TWO.)',
    [
      ['A', 'E'],
      [
        [
          'Use a FIFO queue and set MessageGroupId to the account ID.',
          'FIFO ordering applies within each account group while other groups can progress independently.',
        ],
        [
          'Set MessageGroupId to one constant value for all accounts.',
          'A shared group serializes unrelated accounts and limits concurrency.',
        ],
        [
          'Set MessageGroupId to a new random value for each mutation.',
          'Mutations for one account are not ordered relative to other groups.',
        ],
        [
          'Set MessageDeduplicationId to the account ID for every mutation.',
          'Different mutations for the same account could be treated as duplicates.',
        ],
        [
          'Set MessageDeduplicationId to a stable, unique ID for the mutation, reusing it for send retries.',
          'SQS suppresses repeat sends with that ID in its deduplication interval.',
        ],
      ],
    ],
    'Message group IDs define ordering boundaries; deduplication IDs define which sends represent the same change. The consumer must still account for redelivery.',
    [
      'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagegroupid-property.html',
      'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagededuplicationid-property.html',
    ],
  ),
  question(
    37,
    'deployment',
    ['cdk', 'cloudformation'],
    'A CDK refactor moves a production DynamoDB table into a new construct without intending to change the underlying table. The synthesized template now gives the table a new CloudFormation logical ID, and the change set shows a remove and an add. How can the developer deploy the refactor without either operation?',
    [
      ['D'],
      [
        [
          'Set the table’s removal policy to RETAIN and deploy the remove and add.',
          'Retention may preserve the old table but CloudFormation still treats the new logical ID as a distinct resource.',
        ],
        [
          'Give the resource the same physical table name and allow both operations.',
          'The add can conflict with the existing named table; physical naming alone does not preserve stack identity.',
        ],
        [
          'Deploy without reviewing the change set because CDK reconciles resource IDs at runtime.',
          'CloudFormation identifies existing resources by logical ID, regardless of intent in the CDK source.',
        ],
        [
          'Preserve the deployed logical ID, for example by overriding the generated ID, and verify the synthesized diff before deploying.',
          'Keeping the same logical ID lets CloudFormation continue managing the existing resource.',
        ],
      ],
    ],
    'CDK construct path changes can alter logical IDs. Preserving the established logical ID prevents a code-only reorganization from becoming a resource remove-and-add.',
    ['https://docs.aws.amazon.com/cdk/v2/guide/identifiers.html'],
  ),
  question(
    38,
    'security',
    ['iam', 'sts'],
    'An application assumes a shared export role whose identity policy can read exports for every branch office in the same AWS account. The application wants to restrict each temporary session to the chosen branch’s prefix without creating a role per branch; the bucket policy does not directly grant sessions access. Which option fits?',
    [
      ['A'],
      [
        [
          'Pass a session policy to AssumeRole allowing reads only for the chosen branch prefix.',
          'The intersection of the role’s identity permissions and session policy limits the session to that prefix.',
        ],
        [
          'Set RoleSessionName to the branch prefix without changing any policy.',
          'The session name alone imposes no access restrictions.',
        ],
        [
          'Choose a shorter session duration for the branch session.',
          'Duration controls how long credentials are valid, not what objects they allow.',
        ],
        [
          'Put an Allow for only that prefix into a second identity policy and attach it to the shared role.',
          'Another Allow does not narrow broader Allows already on the role.',
        ],
      ],
    ],
    'A session policy is a restrictive ceiling on the role’s identity-based permissions for an individual assumption, not a way to grant additional permissions.',
    ['https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#policies_session'],
  ),
  question(
    39,
    'troubleshooting',
    ['lambda', 'sqs', 'cloudwatch'],
    'An SQS-backed Lambda event source mapping was recently configured with maximum concurrency set to 20. The function has reserved concurrency of 10, no other event sources, and the queue age and Lambda Throttles increase during peak periods. The database is sized for at most 10 simultaneous workers. Which change addresses the mismatch without exceeding the database limit?',
    [
      ['C'],
      [
        [
          'Increase function reserved concurrency to 20 and keep the mapping unchanged.',
          'This would permit more than 10 simultaneous workers and exceed the database constraint.',
        ],
        [
          'Set the mapping’s batch size to 10 and leave both concurrency limits unchanged.',
          'Batch size does not cap the number of concurrent invocations.',
        ],
        [
          'Reduce the mapping’s maximum concurrency to 10 while keeping function reserved concurrency at 10.',
          'The mapping no longer tries to drive more workers than the function can accept.',
        ],
        [
          'Raise the SQS maximum receives to defer dead-lettering.',
          'This changes failure handling but not the concurrency mismatch.',
        ],
      ],
    ],
    'Set an SQS mapping’s concurrency cap at or below available reserved concurrency. If arrivals still exceed what 10 workers can process, queue age can rise even after throttles stop.',
    ['https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html'],
  ),
  question(
    40,
    'development',
    ['lambda', 'eventbridge'],
    'An EventBridge rule successfully hands adjustment events to Lambda for asynchronous processing. Some events fail inside the function even after Lambda retries, and operations needs each discarded invocation’s request payload and execution context for review. Where should the developer configure delivery of the failure record?',
    [
      ['B'],
      [
        [
          'Configure only an EventBridge target dead-letter queue for Lambda delivery failures.',
          'That queue covers failures delivering to Lambda, not processing errors after Lambda accepts the event.',
        ],
        [
          'Configure an on-failure destination for Lambda asynchronous invocations.',
          'It receives an invocation record with the request and response context when Lambda discards the event.',
        ],
        [
          'Set maximum retry attempts on the EventBridge rule to zero.',
          'This does not capture function execution failures after successful delivery.',
        ],
        [
          'Use only the Lambda asynchronous dead-letter queue and expect it to include the full response payload.',
          'A Lambda dead-letter queue receives the event with limited error attributes, not the full destination invocation record.',
        ],
      ],
    ],
    'EventBridge target delivery and Lambda asynchronous execution are separate failure boundaries. Use a Lambda on-failure destination to capture processing failures with invocation context.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html',
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-retry-policy.html',
    ],
  ),
  question(
    41,
    'deployment',
    ['ecs', 'ecr', 'codepipeline'],
    'An existing CodePipeline uses the standard Amazon ECS deploy action for a rolling deployment. CodeBuild successfully pushes an image, but ECS deploy fails because it cannot find the file that maps the new image to the task container. What should CodeBuild include in its output artifact?',
    [
      ['D'],
      [
        [
          'An appspec.yaml file with the production listener and target groups.',
          'The standard ECS action does not consume an AppSpec file; it is used for CodeDeploy-style deployments.',
        ],
        [
          'An imageDetail.json file containing the image URI only.',
          'That file is used by other action types, not as the container mapping for the standard ECS deploy action.',
        ],
        [
          'A Dockerfile with the ECR repository URI as its FROM image.',
          'The deploy action does not build an image or infer container replacements from a Dockerfile.',
        ],
        [
          'An imagedefinitions.json file with the existing container definition name and the new image URI.',
          'The standard ECS deploy action uses this mapping to register a revision for the service.',
        ],
      ],
    ],
    'An image in ECR is insufficient by itself. The standard deployment action needs an image definitions artifact that names the ECS container to update.',
    [
      'https://docs.aws.amazon.com/codepipeline/latest/userguide/file-reference.html',
      'https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-ECS.html',
    ],
  ),
  question(
    42,
    'troubleshooting',
    ['cloudwatch', 'lambda'],
    'A Lambda log group contains JSON application records with level and warehouse fields written into each log event. During an incident the on-call developer needs a one-time count of error events by warehouse in the last 30 minutes, with no change to application code or monitoring configuration. Which approach is appropriate?',
    [
      ['A'],
      [
        [
          'Run a CloudWatch Logs Insights query over the time range to filter error events and aggregate counts by warehouse.',
          'Logs Insights can filter and aggregate existing log data on demand.',
        ],
        [
          'Create a CloudWatch Logs metric filter now and query the preceding 30 minutes of the resulting metric.',
          'New metric filters do not generate metrics from previously ingested events.',
        ],
        [
          'Look up the Lambda Errors metric with a warehouse dimension.',
          'Lambda’s built-in Errors metric does not classify structured application logs by a custom field.',
        ],
        [
          'Create a log subscription to a new aggregation Lambda and wait for it to replay the prior events.',
          'A new subscription receives newly ingested logs, not the historical interval.',
        ],
      ],
    ],
    'Use Logs Insights for historical analysis of already-ingested events. Metric filters are useful for ongoing measurements but are not retroactive.',
    [
      'https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html',
      'https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/MonitoringLogData.html',
    ],
  ),
  question(
    43,
    'security',
    ['iam', 'sqs', 'lambda'],
    'A developer can create a Lambda function and test it through the console, but a deployment is denied when assigning the approved execution role. The new function must receive messages from a standard SQS queue that has no customer managed KMS key, and the queue policy introduces no additional restriction. Which two permission changes address the separate identities involved? (Select TWO.)',
    [
      ['B', 'D'],
      [
        [
          'Grant the developer sqs:ReceiveMessage on the queue.',
          'The event source uses the function execution role, not the developer identity.',
        ],
        [
          'Grant the deployer iam:PassRole on the execution role scoped for use by Lambda.',
          'The deployer needs permission to pass that role to Lambda.',
        ],
        [
          'Grant iam:PassRole to the Lambda function execution role.',
          'The execution role is not the identity that assigns itself to the function.',
        ],
        [
          'Grant the execution role sqs:ReceiveMessage, sqs:DeleteMessage, and sqs:GetQueueAttributes on the queue.',
          'The execution role provides the permissions used by Lambda to poll and acknowledge queue messages.',
        ],
        [
          'Add lambda:InvokeFunction for SQS to the function resource policy.',
          'A Lambda event source mapping polls SQS; SQS does not push directly to the function.',
        ],
      ],
    ],
    'Passing a role is a deployment operation by the deployer. Polling SQS is a runtime operation authorized by the function execution role.',
    [
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_passrole.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html',
    ],
  ),
  question(
    44,
    'development',
    ['dynamodb', 'lambda', 'eventbridge'],
    'A listing service must publish an event whenever a DynamoDB listing update commits, even if the request handler crashes after the write. Events can be delivered at least once, but no event should describe a listing update that failed to commit. Which design minimizes application changes and avoids relying on the request handler to complete both operations?',
    [
      ['C'],
      [
        [
          'Publish the EventBridge event first and then write the DynamoDB update.',
          'If the update fails, consumers can receive an event for an uncommitted change.',
        ],
        [
          'Write the listing and publish the event sequentially in the same handler.',
          'The handler can still crash between the successful write and publish.',
        ],
        [
          'Enable DynamoDB Streams and use a Lambda event source mapping to publish events from committed change records.',
          'The stream captures the committed modification independently of the original handler.',
        ],
        [
          'Begin a DynamoDB transaction and call PutEvents inside the transaction.',
          'DynamoDB transactions cannot atomically include an EventBridge API call.',
        ],
      ],
    ],
    'Use the stream as change data capture. Handle retries and failed stream records, and let downstream consumers tolerate duplicate publishes.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html',
    ],
  ),
];
