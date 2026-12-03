import { question } from './dva-c03-exam-1-question';

export const dvaC03Exam1Part3 = [
  question(
    45,
    'development',
    ['api-gateway', 'websocket', 'dynamodb'],
    'A live-auction application must let backend code push bid updates to specific connected browser clients. Clients connect and stay connected for the duration of an auction. Which design should the developer use?',
    [
      ['C'],
      [
        [
          'A REST API with a Lambda proxy integration and clients refreshing every second.',
          'Polling adds latency and unnecessary traffic.',
        ],
        [
          'An SQS queue per browser that the page polls directly.',
          'Many per-browser queues create operational overhead and expose queue access to clients.',
        ],
        [
          'An API Gateway WebSocket API that stores connection IDs in DynamoDB and posts to them with the connection management API.',
          'The backend can send messages to a specific connection ID while the socket is open.',
        ],
        [
          'An S3 bucket website that publishes a new object for every bid.',
          'Objects are not pushed to connected clients.',
        ],
      ],
    ],
    'WebSocket APIs maintain a client connection. The backend keeps connection IDs and uses the callback URL to send messages.',
    [
      'https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api.html',
      'https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-how-to-call-websocket-api-connections.html',
    ],
  ),
  question(
    46,
    'security',
    ['waf', 'api-gateway', 'rate-limiting'],
    'A public REST API stage is receiving SQL injection attempts and bursts of requests from individual IP addresses. The team wants managed protection without changing application code. Which solution should they implement?',
    [
      ['B'],
      [
        [
          'A network ACL on the subnet that hosts the API.',
          'A Regional API Gateway endpoint is not placed in the customer subnet, so a network ACL is not the control point.',
        ],
        [
          'An AWS WAF web ACL associated with the stage, using managed rule groups and a rate-based rule.',
          'WAF can inspect requests for known attack patterns and limit request rates per IP address.',
        ],
        [
          'A usage plan that throttles all API keys equally.',
          'Usage plans are keyed by API key and do not inspect request content.',
        ],
        [
          'Shield Standard alone.',
          'Standard protects against common network and transport layer attacks and does not provide request inspection rules.',
        ],
      ],
    ],
    'WAF is the layer 7 control for request inspection and IP-based rate rules. Usage plans are a metering feature for known clients.',
    [
      'https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-control-access-aws-waf.html',
      'https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based.html',
    ],
  ),
  question(
    47,
    'deployment',
    ['sam', 'policy-templates', 'least-privilege'],
    'A SAM function reads from one DynamoDB table and publishes to one SNS topic. The team wants least-privilege permissions with minimal hand-written IAM JSON. Which two choices are appropriate? (Select TWO.)',
    [
      ['B', 'C'],
      [
        [
          'Attach AdministratorAccess to the function role.',
          'This grants far more than the function needs.',
        ],
        [
          'Use the DynamoDBReadPolicy SAM policy template with the table name.',
          'The template expands to scoped read permissions for the named table.',
        ],
        [
          'Use the SNSPublishMessagePolicy SAM policy template with the topic name.',
          'The template scopes publish permission to the named topic.',
        ],
        ['Use dynamodb:* and sns:* on all resources in an inline policy.', 'This is overly broad.'],
        [
          'Attach AWSLambda_FullAccess to the function execution role.',
          'That policy manages Lambda and is not the right least-privilege access for table and topic calls.',
        ],
      ],
    ],
    'SAM policy templates, and also SAM connectors, express common least-privilege grants compactly.',
    [
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/serverless-policy-templates.html',
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/managing-permissions-connectors.html',
    ],
  ),
  question(
    48,
    'development',
    ['lambda', 'function-urls', 'response-streaming'],
    'A Node.js Lambda function generates long text from a model and the web client should start displaying output as soon as the first tokens are ready. Which configuration should the developer use?',
    [
      ['A'],
      [
        [
          'A function URL with RESPONSE_STREAM invoke mode and a handler wrapped with streamifyResponse.',
          'Response streaming sends data progressively as the function writes it.',
        ],
        [
          'A function URL with BUFFERED invoke mode and a Transfer-Encoding header set in code.',
          'Buffered mode returns the completed response and does not stream incrementally.',
        ],
        [
          'An SQS FIFO queue between the function and browser.',
          'SQS is not a browser streaming transport.',
        ],
        [
          'A larger deployment package with all output pre-generated.',
          'This does not support dynamic generation or streaming.',
        ],
      ],
    ],
    'Lambda response streaming is configured through the invoke mode, and the runtime must use the streaming handler interface.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/configuration-response-streaming.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html',
    ],
  ),
  question(
    49,
    'security',
    ['kms', 'encryption-context', 'cloudtrail'],
    'A SaaS application encrypts tenant records with a shared KMS key. Security needs each decrypt call to be limited to the correct tenant and wants the tenant identifier to appear in audit logs. Which design is best?',
    [
      ['D'],
      [
        [
          'Make the key policy allow kms:Decrypt for all authenticated application roles.',
          'This does not bind decrypt operations to a tenant.',
        ],
        [
          'Store each tenant ID in the ciphertext file name and trust it.',
          'A file name is not an authenticated KMS condition and is not in KMS audit context.',
        ],
        [
          'Disable CloudTrail logging for KMS to reduce noise.',
          'This removes the audit evidence requested.',
        ],
        [
          'Use an encryption context containing the tenant ID and add policy conditions on kms:EncryptionContext.',
          'The same context is required to decrypt, can be used in policy conditions, and is recorded in CloudTrail.',
        ],
      ],
    ],
    'Encryption context is authenticated additional data that is not secret but is visible in logs and can drive authorization conditions.',
    [
      'https://docs.aws.amazon.com/kms/latest/developerguide/encrypt_context.html',
      'https://docs.aws.amazon.com/kms/latest/developerguide/policy-conditions.html',
    ],
  ),
  question(
    50,
    'troubleshooting',
    ['eventbridge', 'lambda', 'permissions'],
    'A developer created an EventBridge rule through an infrastructure script that targets a Lambda function. Test events match the rule and the rule Invocations metric increases, but the function never runs and its metrics show no invocations. Which is the most likely cause?',
    [
      ['C'],
      [
        [
          'The rule retry policy is set too high.',
          'Retries do not explain why no invocation reaches the function at all.',
        ],
        [
          'The event bus name has uppercase letters.',
          'A naming issue would prevent the rule from matching events.',
        ],
        [
          'The function resource-based policy does not allow events.amazonaws.com to invoke it.',
          'Targets of this type need permission on the function; a failed invocation can be investigated with a target dead-letter queue.',
        ],
        ['The function uses a container image.', 'Container image functions can be targets.'],
      ],
    ],
    'When a rule matches but the target is not invoked, check target permissions, FailedInvocations metrics, and target DLQ messages.',
    [
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-troubleshooting.html',
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-dlq.html',
    ],
  ),
  question(
    51,
    'deployment',
    ['codebuild', 'caching', 'buildspec'],
    'A CodeBuild project spends several minutes downloading the same npm dependencies on every build. The team wants to shorten builds without changing the dependency versions. What should they do?',
    [
      ['A'],
      [
        [
          'Enable a CodeBuild cache and list the dependency directory in the buildspec cache paths.',
          'Cached dependencies can be restored on later builds.',
        ],
        ['Commit node_modules to the Lambda function URL.', 'A function URL is not a build cache.'],
        [
          'Reduce the build timeout so it fails faster.',
          'This does not shorten successful builds.',
        ],
        [
          'Run every build as a separate source repository.',
          'This adds complexity without caching.',
        ],
      ],
    ],
    'Build caching in CodeBuild stores selected paths in S3 or local cache for reuse by later builds.',
    [
      'https://docs.aws.amazon.com/codebuild/latest/userguide/build-caching.html',
      'https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html',
    ],
  ),
  question(
    52,
    'development',
    ['dynamodb', 'optimistic-locking'],
    'Two services update different attributes on the same DynamoDB item, and each sometimes overwrites changes made by the other because both read the item and write the whole item back. Which change prevents lost updates?',
    [
      ['B'],
      [
        [
          'Use eventually consistent reads for both services.',
          'Weaker reads make stale writes more likely.',
        ],
        [
          'Add a version attribute and use a conditional write that succeeds only if the version matches the value read, then increments it.',
          'Optimistic locking rejects stale writers, and clients can re-read and retry.',
        ],
        [
          'Increase the table provisioned throughput.',
          'Throughput does not detect write conflicts.',
        ],
        ['Add a local secondary index.', 'Indexes do not prevent overwrites of the base item.'],
      ],
    ],
    'Optimistic locking relies on a conditional check at write time, not on an application read alone.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBMapper.OptimisticLocking.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html',
    ],
  ),
  question(
    53,
    'security',
    ['iam', 'abac', 'tags'],
    'Developers on several projects share one AWS account. Each developer principal is tagged with a Project value, and project resources have the same tag key. A single IAM policy must let developers manage only the resources for their own project. Which two elements are needed? (Select TWO.)',
    [
      ['A', 'C'],
      [
        [
          'Tag the IAM principals, or use session tags from the identity provider, with the Project value.',
          'The policy needs a principal attribute to compare.',
        ],
        [
          'Write a separate policy for every project and list all resource ARNs.',
          'This does not scale and is not attribute-based.',
        ],
        [
          'Use a condition comparing aws:ResourceTag/Project with the aws:PrincipalTag/Project policy variable.',
          'This one policy works for any project whose tags match.',
        ],
        [
          'Use aws:RequestTag/Project to authorize access to existing resources.',
          'RequestTag evaluates tags supplied in a request, not tags already attached to an existing resource.',
        ],
        [
          'Use Resource set to all resources with NotAction.',
          'This broadens permissions and does not compare tags.',
        ],
      ],
    ],
    'ABAC scales by matching principal and resource tags with policy variables.',
    [
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction_attribute-based-access-control.html',
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_variables.html',
    ],
  ),
  question(
    54,
    'development',
    ['bedrock', 'knowledge-bases', 'rag'],
    'A company wants a Q&A feature that answers employee questions using internal policy PDFs stored in S3. They want managed document chunking, embedding, vector storage, and an API that retrieves relevant passages and generates a grounded answer. Which solution is most direct?',
    [
      ['D'],
      [
        [
          'Paste all PDFs into every prompt to a foundation model.',
          'Prompts have context limits, and this is costly and inefficient.',
        ],
        [
          'Fine-tune a model for every policy change.',
          'Fine-tuning is slower and does not give source retrieval for frequently changing documents.',
        ],
        [
          'Use Guardrails for Bedrock as the document store.',
          'Guardrails apply safety policies and do not store or retrieve documents.',
        ],
        [
          'Use Knowledge Bases for Amazon Bedrock with the S3 data source and the RetrieveAndGenerate API.',
          'This provides a managed retrieval-augmented generation workflow.',
        ],
      ],
    ],
    'RAG keeps proprietary data outside the model weights and retrieves relevant passages at request time.',
    [
      'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html',
      'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html',
    ],
  ),
  question(
    55,
    'troubleshooting',
    ['api-gateway', 'lambda', 'timeouts'],
    'A REST API backed by a Lambda function returns HTTP 504 with an integration timeout message when generating reports. CloudWatch shows the function runs for 45 seconds and eventually completes successfully. Clients can wait for the result later. What is the best resolution?',
    [
      ['B'],
      [
        [
          'Increase only the Lambda timeout to 15 minutes.',
          'The function already finishes, and the API integration limit still applies to the synchronous request.',
        ],
        [
          'Return HTTP 202 immediately, process the report asynchronously, and let the client fetch or receive the result later.',
          'An asynchronous pattern avoids holding the API request open for long-running work.',
        ],
        [
          'Enable CORS on the method.',
          'CORS affects browser cross-origin behavior and not integration timeouts.',
        ],
        [
          'Enable API caching and set the TTL to one hour.',
          'The first request would still time out.',
        ],
      ],
    ],
    'Long-running work should not depend on a single synchronous API request. Consider SQS, Step Functions, or EventBridge for background processing.',
    [
      'https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html',
    ],
  ),
  question(
    56,
    'deployment',
    ['cdk', 's3', 'removal-policy'],
    'A team creates short-lived preview environments with CDK. After cdk destroy, the stack deletes but an S3 bucket remains with objects in it, and the next preview with the same name fails. They want complete cleanup for non-production environments only. What should they do?',
    [
      ['C'],
      [
        [
          'Set the bucket removal policy to RETAIN in preview stacks.',
          'Retaining leaves the bucket behind.',
        ],
        [
          'Remove the bucket from the app and create it manually each time.',
          'This reduces automation.',
        ],
        [
          'Set the bucket removal policy to DESTROY and enable autoDeleteObjects for preview stacks.',
          'CDK can empty the bucket during stack deletion and allow the bucket to be removed.',
        ],
        [
          'Increase the S3 versioning retention period.',
          'This preserves objects rather than cleaning them.',
        ],
      ],
    ],
    'Stateful constructs are conservative by default. Use destructive removal settings only in disposable environments.',
    [
      'https://docs.aws.amazon.com/cdk/v2/guide/resources.html',
      'https://docs.aws.amazon.com/cdk/api/v2/docs/aws-cdk-lib.aws_s3.Bucket.html',
    ],
  ),
  question(
    57,
    'development',
    ['sns', 'filter-policy', 'fan-out'],
    'An order events SNS topic has several subscribers. The billing queue should receive only events whose eventType attribute is PAYMENT_CAPTURED, while the audit queue receives everything. The publisher should not change. Which solution meets the requirement?',
    [
      ['A'],
      [
        [
          'Add a subscription filter policy to the billing subscription.',
          'SNS evaluates the policy per subscription and delivers only matching messages.',
        ],
        [
          'Create a Lambda function that deletes unwanted messages from the billing queue.',
          'This adds code and temporarily delivers unwanted messages.',
        ],
        [
          'Create separate topics and require the publisher to publish many times.',
          'This requires publisher changes.',
        ],
        [
          'Have the billing consumer ignore events by sleeping.',
          'Consumers should not need to receive messages they will ignore.',
        ],
      ],
    ],
    'Filter policies move routing logic to subscriptions and reduce unnecessary downstream processing.',
    [
      'https://docs.aws.amazon.com/sns/latest/dg/sns-subscription-filter-policies.html',
      'https://docs.aws.amazon.com/sns/latest/dg/sns-sqs-as-subscriber.html',
    ],
  ),
  question(
    58,
    'security',
    ['cognito', 'identity-pools', 'rbac'],
    'A mobile app signs users in through a Cognito user pool and uses an identity pool for AWS credentials. Members of the Admins group should receive an IAM role with extra permissions, while everyone else gets a basic role. Which configuration should be used?',
    [
      ['D'],
      [
        [
          'Create separate identity pools and let the client choose.',
          'A client-side choice can be tampered with.',
        ],
        [
          'Share the admin role access key through app configuration.',
          'This exposes long-lived credentials.',
        ],
        ['Hide admin screens in the UI.', 'UI hiding is not authorization.'],
        [
          'Configure identity pool role mapping, using the token group or preferred role claims to choose the authenticated role.',
          'The identity pool can select roles from claims in the signed identity token.',
        ],
      ],
    ],
    'Let the identity pool choose the IAM role from trusted token claims, not from application code on the device.',
    [
      'https://docs.aws.amazon.com/cognito/latest/developerguide/role-based-access-control.html',
      'https://docs.aws.amazon.com/cognito/latest/developerguide/iam-roles.html',
    ],
  ),
  question(
    59,
    'troubleshooting',
    ['cloudtrail', 's3', 'athena'],
    'Auditors need to determine which principal calls DeleteObject on objects in a sensitive S3 bucket in the future. CloudTrail event history currently does not show object-level calls. Which two actions should the developer take? (Select TWO.)',
    [
      ['B', 'C'],
      [
        [
          'Search the default event history for DeleteObject calls.',
          'Object-level data events are not included by default.',
        ],
        [
          'Enable CloudTrail data events for the bucket.',
          'S3 object-level API activity requires data event logging.',
        ],
        [
          'Query the resulting logs, for example with CloudTrail Lake or Athena, filtering on eventName and user identity.',
          'The records identify the caller and the requested object.',
        ],
        [
          'Turn on S3 versioning and assume it records the caller.',
          'Versioning retains versions but does not identify who made the call.',
        ],
        [
          'Enable VPC Flow Logs for the bucket.',
          'Flow logs do not show S3 API calls by principal.',
        ],
      ],
    ],
    'Management events are logged by default for the trail, but S3 object-level operations are data events that must be enabled.',
    [
      'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html',
      'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference.html',
    ],
  ),
  question(
    60,
    'development',
    ['s3', 'eventbridge', 'event-filtering'],
    'An image bucket must route object-created events to a Step Functions workflow, an SQS queue, and an HTTPS API destination. Only objects under the uploads/ prefix larger than 1 MB should be routed. Which approach is most flexible?',
    [
      ['B'],
      [
        [
          'Configure only prefix-based S3 event notifications and filter size in each consumer.',
          'This delivers unwanted events and does not provide the same content filtering.',
        ],
        [
          'Turn on EventBridge notifications for the bucket and create rules with an event pattern for prefix and numeric size conditions.',
          'EventBridge can filter on event content and send to multiple supported targets.',
        ],
        ['Poll the bucket with Lambda every minute.', 'Polling is less efficient and adds delay.'],
        [
          'Use CloudTrail management events to detect uploads.',
          'Object uploads are data events and this adds complexity.',
        ],
      ],
    ],
    'S3 can send events to EventBridge, enabling rich filtering, multiple targets, retries, and archive or replay.',
    [
      'https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventBridge.html',
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-patterns.html',
    ],
  ),
  question(
    61,
    'deployment',
    ['ecs', 'auto-scaling', 'sqs'],
    'A Fargate service runs workers that process messages from an SQS queue. The team wants the number of tasks to follow queue backlog so each task has about 100 messages waiting. Which scaling approach fits?',
    [
      ['D'],
      [
        [
          'A scheduled action that sets a fixed task count every hour.',
          'A fixed schedule does not respond to backlog changes.',
        ],
        [
          'Target tracking on ECS service average memory only.',
          'Memory use may not reflect queue backlog.',
        ],
        ['Increase the SQS visibility timeout.', 'This does not change task count.'],
        [
          'Application Auto Scaling target tracking on a custom backlog-per-task metric derived from queue depth and running tasks.',
          'This scales workers toward the desired backlog per task.',
        ],
      ],
    ],
    'For queue workers, scale on work waiting per consumer instead of only resource utilization.',
    [
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html',
      'https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-target-tracking.html',
    ],
  ),
  question(
    62,
    'security',
    ['parameter-store', 'kms', 'lambda'],
    'A Lambda function reads a SecureString parameter encrypted with a customer managed KMS key using GetParameter with decryption. The call fails with an access denied error for KMS, although the role already has ssm:GetParameter on the parameter. What should the developer do?',
    [
      ['A'],
      [
        [
          'Allow kms:Decrypt on the key for the execution role, and make sure the key policy allows that use.',
          'The caller needs permission to use the key to decrypt the SecureString.',
        ],
        [
          'Change the parameter type to String and keep the secret value.',
          'This removes encryption protection.',
        ],
        [
          'Move the function into a public subnet.',
          'Networking does not fix authorization to KMS.',
        ],
        ['Increase the Lambda memory setting.', 'Memory does not affect IAM or KMS permissions.'],
      ],
    ],
    'Reading an encrypted parameter requires both the Systems Manager permission and permission to use the KMS key.',
    [
      'https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-access.html',
      'https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html',
    ],
  ),
  question(
    63,
    'troubleshooting',
    ['lambda', 'async-invocation', 'destinations'],
    'An S3 event triggers a Lambda function asynchronously. Some invocations fail after the built-in retries, and operators need the failed event plus error context to replay later. What should be configured?',
    [
      ['C'],
      [
        [
          'Only increase the function timeout.',
          'A longer timeout does not preserve failed events.',
        ],
        [
          'Search CloudWatch Logs by hand for every failure.',
          'This is manual and may not preserve the original event for replay.',
        ],
        [
          'An on-failure destination, such as an SQS queue, for the asynchronous invocation.',
          'Destinations record failed events with invocation context for later analysis or replay.',
        ],
        [
          'Invoke the function synchronously from S3.',
          'S3 notifications invoke Lambda asynchronously.',
        ],
      ],
    ],
    'Asynchronous Lambda invocations can use retries plus failure destinations. A dead-letter queue is older and records less context.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html',
    ],
  ),
  question(
    64,
    'deployment',
    ['cloudformation', 'rollback', 'troubleshooting'],
    'A CloudFormation stack update failed, and the rollback also failed. The stack is in UPDATE_ROLLBACK_FAILED because an operator manually deleted a resource that rollback needs to restore. What is the appropriate way to recover the stack?',
    [
      ['B'],
      [
        [
          'Delete the entire stack immediately.',
          'This is unnecessary and may remove other resources.',
        ],
        [
          'Fix the cause if possible, then continue the update rollback, skipping resources that cannot be restored if necessary.',
          'ContinueUpdateRollback is the operation used for this state.',
        ],
        [
          'Run another update with the same template.',
          'Stacks in this state need the rollback to complete first.',
        ],
        [
          'Detect drift and expect CloudFormation to repair it.',
          'Drift detection reports differences and does not repair them.',
        ],
      ],
    ],
    'A stack in UPDATE_ROLLBACK_FAILED needs the rollback to be continued after the blocking issue is handled.',
    [
      'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-continueupdaterollback.html',
    ],
  ),
  question(
    65,
    'security',
    ['iam', 'oidc', 'cicd'],
    'A GitHub Actions workflow deploys infrastructure to AWS. The security team wants to remove stored AWS access keys from the repository and allow only a specific repository and branch to obtain deployment permissions. Which solution should be used?',
    [
      ['D'],
      [
        [
          'Store one IAM user access key as a repository secret and rotate it annually.',
          'This keeps long-lived credentials.',
        ],
        [
          'Create a public S3 bucket containing temporary credentials.',
          'This exposes credentials to anyone.',
        ],
        ['Use root user credentials with MFA.', 'Root should not be used for deployments.'],
        [
          'Create an IAM OIDC identity provider for GitHub and an IAM role whose trust policy limits the token subject to the repository and branch.',
          'The workflow exchanges its OIDC token for temporary role credentials.',
        ],
      ],
    ],
    'OIDC federation lets CI/CD systems obtain short-lived credentials. Trust policy conditions on audience and subject limit who can assume the role.',
    [
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html',
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html',
    ],
  ),
];
