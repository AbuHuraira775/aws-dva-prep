import { question } from './dva-c03-exam-1-question';

export const dvaC03Exam1Part2 = [
  question(
    23,
    'development',
    ['dynamodb', 'conditional-writes'],
    'A flash-sale service stores remaining stock for each product in a DynamoDB item. Many Lambda invocations may try to purchase the same product concurrently, and stock must never drop below zero. Which implementation is correct?',
    [
      ['B'],
      [
        [
          'Read the item with GetItem, subtract in code, then write it back with PutItem.',
          'Two concurrent requests can read the same value and overwrite each other.',
        ],
        [
          'Use UpdateItem to decrement stock with a condition that stock is at least the requested quantity, and handle ConditionalCheckFailedException.',
          'The check and the update occur atomically in DynamoDB, so oversells are rejected.',
        ],
        [
          'Use a strongly consistent GetItem before every PutItem.',
          'Consistent reads do not prevent a race between the read and the later write.',
        ],
        [
          'Increase the table write capacity to avoid concurrent updates.',
          'Capacity does not serialize or validate conflicting updates.',
        ],
      ],
    ],
    'Condition expressions let DynamoDB enforce business rules atomically at write time. The application should treat a failed condition as a normal business outcome.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html',
    ],
  ),
  question(
    24,
    'security',
    ['iam-identity-center', 'abac', 'permission-sets'],
    'A company gives contractors read-only access to one AWS account through IAM Identity Center. Sessions must last no longer than 8 hours, and policies must be able to restrict access based on a department attribute that comes from the external identity provider. Which two actions meet these requirements? (Select TWO.)',
    [
      ['A', 'C'],
      [
        [
          'Create a permission set with an 8-hour session duration and assign the contractor group to the target account.',
          'Permission sets control the role created in the account and its session duration.',
        ],
        [
          'Create an IAM user for every contractor in the target account.',
          'This bypasses the workforce identity provider.',
        ],
        [
          'Enable attributes for access control and use aws:PrincipalTag in permission policies.',
          'Identity Center can map IdP attributes to session tags used by ABAC policies.',
        ],
        [
          'Edit the trust policy of the reserved SSO role in the account to add each contractor.',
          'Roles created by Identity Center are managed by the service, and manual edits can be overwritten.',
        ],
        [
          'Share one set of credentials among all contractors for audit simplicity.',
          'Shared credentials prevent individual accountability.',
        ],
      ],
    ],
    'Use permission sets for access and session duration, and pass identity attributes as session tags when policies need attribute-based decisions.',
    [
      'https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html',
      'https://docs.aws.amazon.com/singlesignon/latest/userguide/abac.html',
    ],
  ),
  question(
    25,
    'troubleshooting',
    ['step-functions', 'resultpath', 'debugging'],
    'A Standard Step Functions workflow runs a Lambda Task state named ChargeCard with no ResultPath. The next state, SendReceipt, fails with a States.Runtime error stating that the path $.orderId cannot be found. Execution history shows ChargeCard succeeded. What is the cause and fix?',
    [
      ['D'],
      [
        [
          'The Lambda function timed out; increase TimeoutSeconds on SendReceipt.',
          'ChargeCard succeeded, and the failure is a missing path.',
        ],
        [
          'The workflow type is Standard; change it to Express.',
          'The workflow type does not change how task output replaces input.',
        ],
        [
          'The IAM role lacks lambda:InvokeFunction; add the permission.',
          'A permission problem would fail ChargeCard, not path resolution in the next state.',
        ],
        [
          'Without ResultPath, the task result replaces the state input; set ResultPath to a field such as $.charge to merge the result.',
          'The original order data is preserved when the task output is placed under a separate path.',
        ],
      ],
    ],
    'By default, a state output replaces the original input. ResultPath, OutputPath, and JSONata variables are the ways to preserve and shape workflow data.',
    [
      'https://docs.aws.amazon.com/step-functions/latest/dg/input-output-resultpath.html',
      'https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html',
    ],
  ),
  question(
    26,
    'deployment',
    ['ecs', 'codedeploy', 'blue-green'],
    'A containerized API on ECS behind an Application Load Balancer needs deployments with no downtime. The team wants to validate the new task set through a test listener before production traffic moves, and to shift traffic back quickly if validation fails. Which deployment approach fits?',
    [
      ['A'],
      [
        [
          'A CodeDeploy blue/green deployment with production and test listeners and a validation lifecycle hook.',
          'CodeDeploy provisions a replacement task set, allows test traffic, and can shift or roll back traffic.',
        ],
        [
          'A rolling update with minimumHealthyPercent set to 100.',
          'Rolling updates replace tasks in place and do not provide a pre-shift test listener.',
        ],
        ['Stopping all tasks and starting new tasks with the new image.', 'This causes downtime.'],
        [
          'Updating the service desired count to zero and then back to the original value.',
          'This is an outage rather than a validated deployment.',
        ],
      ],
    ],
    'Blue/green deployments keep the old version available until validation succeeds, which also gives a fast rollback path.',
    [
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-bluegreen.html',
      'https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html',
    ],
  ),
  question(
    27,
    'development',
    ['api-gateway', 'usage-plans', 'api-keys'],
    'A company exposes a REST API to partners and must give each partner a different monthly request quota and a different steady-state throttle. Partners authenticate separately with a Lambda authorizer. Which design implements the quota and throttle requirements?',
    [
      ['B'],
      [
        [
          'Create a separate stage and custom domain for every partner.',
          'This is operationally heavy and does not provide metered quotas by itself.',
        ],
        [
          'Create usage plans with quota and throttle settings, associate partner API keys with them, and require API keys on the methods.',
          'Usage plans enforce per-key quota and throttle limits for REST APIs.',
        ],
        [
          'Use an AWS WAF rate-based rule keyed on source IP address.',
          'IP-based limits do not correspond to partner contracts or monthly quotas.',
        ],
        [
          'Use the default route throttle of an HTTP API and give partners the same limit.',
          'HTTP API default throttling cannot represent different monthly partner quotas, and HTTP APIs do not support usage plans.',
        ],
      ],
    ],
    'Usage plans handle metering and throttling for REST APIs. API keys are for identification and limiting, so keep a real authorizer for authentication.',
    [
      'https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html',
    ],
  ),
  question(
    28,
    'security',
    ['lambda', 'resource-policy', 'eventbridge'],
    'A Lambda function in account A must be invokable by exactly one EventBridge rule. The team wants to ensure that a rule in another account or a different rule cannot invoke it by naming the function as a target. Which configuration is best?',
    [
      ['C'],
      [
        [
          'Add a resource-based policy statement for events.amazonaws.com with no condition.',
          'Without a condition, the service principal could invoke the function on behalf of other rules.',
        ],
        [
          'Give the EventBridge rule a role that has lambda:InvokeFunction and remove the function policy.',
          'Lambda uses a resource-based policy for EventBridge invocation permission.',
        ],
        [
          'Add a resource-based policy statement for events.amazonaws.com with a SourceArn condition set to the specific rule ARN.',
          'The condition limits the service principal to invocations coming from that rule.',
        ],
        [
          'Place the function in a VPC and block internet access.',
          'Network placement does not control which service principals can invoke the function.',
        ],
      ],
    ],
    'Use SourceArn or SourceAccount conditions on service principals to avoid the confused deputy problem.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html',
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html',
    ],
  ),
  question(
    29,
    'development',
    ['kinesis', 'lambda', 'enhanced-fan-out'],
    'A Lambda function consumes a four-shard Kinesis data stream, and IteratorAge keeps growing. The function is CPU-bound, records for the same partition key must stay in order, and three other applications read the same stream. Which two changes help? (Select TWO.)',
    [
      ['A', 'C'],
      [
        [
          'Increase the ParallelizationFactor on the event source mapping.',
          'It allows multiple concurrent batches per shard while preserving order for each partition key.',
        ],
        [
          'Set BisectBatchOnFunctionError to true.',
          'It helps isolate failing records and does not speed up normal processing.',
        ],
        [
          'Register the Lambda event source mapping as an enhanced fan-out consumer.',
          'A dedicated consumer gets its own read throughput instead of sharing it with other readers.',
        ],
        [
          'Increase the stream retention period to 365 days.',
          'Retention preserves data longer and does not reduce lag.',
        ],
        [
          'Change the starting position to LATEST.',
          'This skips existing records and risks data loss.',
        ],
      ],
    ],
    'For stream lag, consider both processing parallelism and read throughput sharing. Neither of them should break per-key ordering.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html',
      'https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html',
    ],
  ),
  question(
    30,
    'troubleshooting',
    ['dynamodb', 'throttling', 'sdk'],
    'A batch import uses BatchWriteItem against a DynamoDB table. The application sometimes receives a successful response whose UnprocessedItems element is not empty, and some records never appear in the table. What should the developer do?',
    [
      ['A'],
      [
        [
          'Retry only the unprocessed items with exponential backoff and jitter.',
          'Unprocessed items are not written, and a throttled batch should be retried with controlled backoff.',
        ],
        [
          'Ignore the field because a successful HTTP response means all items were stored.',
          'A successful response can still contain unprocessed items.',
        ],
        [
          'Switch to a Scan operation to write the missing records.',
          'Scan reads data and does not write items.',
        ],
        [
          'Resubmit the entire batch immediately in a tight loop.',
          'This can worsen throttling and rewrite items that already succeeded.',
        ],
      ],
    ],
    'Batch operations can partially succeed. Always inspect and retry unprocessed items.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchWriteItem.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Programming.Errors.html',
    ],
  ),
  question(
    31,
    'deployment',
    ['cdk', 'aspects', 'governance'],
    'An organization wants every S3 bucket in a CDK application, including those created inside shared third-party constructs, to have server-side encryption and an enforce-SSL policy. The checks must run during synthesis without editing each construct. Which CDK feature is appropriate?',
    [
      ['C'],
      [
        [
          'A cdk.context.json file with encryption defaults.',
          'Context stores lookups and feature flags, not arbitrary enforcement logic for every construct.',
        ],
        [
          'A CloudFormation outputs section that lists unencrypted buckets.',
          'Outputs do not modify or validate resources.',
        ],
        [
          'An Aspect that visits the construct tree and applies or validates settings on bucket constructs.',
          'Aspects traverse constructs during synthesis, which suits cross-cutting checks and modifications.',
        ],
        [
          'A manual review checklist before each deployment.',
          'Manual review is not enforced automatically in code.',
        ],
      ],
    ],
    'Aspects are a CDK mechanism for applying an operation to all constructs in a scope.',
    ['https://docs.aws.amazon.com/cdk/v2/guide/aspects.html'],
  ),
  question(
    32,
    'development',
    ['step-functions', 'task-token', 'sdk-integrations'],
    'A Step Functions Standard workflow sends an approval request to an external ticketing system and must pause until the system calls back, which may take several days. The workflow should resume with the approver decision and fail if no answer arrives within seven days. Which design should be used?',
    [
      ['D'],
      [
        [
          'A Wait state for seven days followed by a Lambda poll.',
          'This does not resume when approval arrives and always waits the full time.',
        ],
        [
          'An Express workflow with a Lambda loop checking a database every second.',
          'Express workflows are short-lived and do not support the wait-for-callback pattern.',
        ],
        [
          'A Parallel state that runs two Lambda functions until one returns.',
          'It does not model an external callback.',
        ],
        [
          'A Task state using the wait-for-task-token integration pattern, with a TimeoutSeconds value and a callback using SendTaskSuccess or SendTaskFailure.',
          'The workflow pauses on the token until the external system responds or the timeout elapses.',
        ],
      ],
    ],
    'Callback tasks pass a unique token to the external system. Always set a timeout so waiting executions do not remain open forever.',
    [
      'https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html',
      'https://docs.aws.amazon.com/step-functions/latest/dg/supported-services-awssdk.html',
    ],
  ),
  question(
    33,
    'security',
    ['cognito', 'lambda-triggers', 'jwt'],
    'A multi-tenant application looks up each user tenant ID in DynamoDB at sign-in and wants it available as a custom claim in the tokens issued by a Cognito user pool. Which solution should be used?',
    [
      ['B'],
      [
        [
          'A post confirmation Lambda trigger.',
          'It runs after registration confirmation and cannot modify the tokens issued at each sign-in.',
        ],
        [
          'A pre token generation Lambda trigger that adds the claim.',
          'This trigger runs before token issuance and can add or override claims.',
        ],
        ['A custom message Lambda trigger.', 'It customizes messages such as verification emails.'],
        [
          'A define auth challenge Lambda trigger.',
          'It orchestrates custom authentication challenges and is not the usual place to add token claims.',
        ],
      ],
    ],
    'Use the pre token generation trigger for claim customization, and use the newer event version when access token customization is needed.',
    [
      'https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-lambda-pre-token-generation.html',
    ],
  ),
  question(
    34,
    'deployment',
    ['sam', 'codedeploy', 'lambda-hooks'],
    'A SAM application uses a Lambda alias with gradual deployments. Before any production traffic reaches the new function version, a validation function must invoke it with test events and stop the rollout if the test fails. Which setting should the team add?',
    [
      ['A'],
      [
        [
          'A pre-traffic hook function in the DeploymentPreference configuration that reports success or failure to CodeDeploy.',
          'The hook runs before traffic shifts and its status determines whether the deployment continues.',
        ],
        [
          'A post-traffic hook only, because it runs before traffic shifts.',
          'A post-traffic hook runs after traffic has shifted.',
        ],
        [
          'An API Gateway stage variable pointing to the new version.',
          'This does not validate before shifting and bypasses CodeDeploy.',
        ],
        [
          'A CloudWatch dashboard widget that displays test results.',
          'A dashboard does not stop a deployment.',
        ],
      ],
    ],
    'Lambda deployment hooks run in CodeDeploy lifecycle events and must report their status back to the service.',
    [
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/automating-updates-to-serverless-apps.html',
      'https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html',
    ],
  ),
  question(
    35,
    'troubleshooting',
    ['opentelemetry', 'adot', 'lambda'],
    'A developer instrumented a Python Lambda function with the OpenTelemetry API and SDK packages, but no traces appear in AWS X-Ray. The function has no collector or exporter configured. Which change should make traces visible with the least custom code?',
    [
      ['C'],
      [
        [
          'Increase the function timeout to ten minutes.',
          'A longer timeout does not configure telemetry export.',
        ],
        ['Disable active tracing so only OpenTelemetry is used.', 'This does not add an exporter.'],
        [
          'Add the AWS Distro for OpenTelemetry Lambda layer, configure its wrapper, and grant the role permission to send trace data.',
          'The layer provides the collector and exporter path to X-Ray.',
        ],
        [
          'Write each span to CloudWatch Logs as plain text and expect X-Ray to import it.',
          'X-Ray does not automatically parse arbitrary log text into traces.',
        ],
      ],
    ],
    'OpenTelemetry instrumentation needs an exporter path. On Lambda, the ADOT layer packages a collector and optional auto-instrumentation.',
    [
      'https://aws-otel.github.io/docs/getting-started/lambda',
      'https://docs.aws.amazon.com/xray/latest/devguide/xray-instrumenting-your-app.html',
    ],
  ),
  question(
    36,
    'development',
    ['lambda', 'container-images', 'ecr'],
    'A data science team has a Lambda function whose Python dependencies total about 3 GB unzipped. The function code is otherwise standard and uses a standard runtime interface. Which packaging option should the developer choose?',
    [
      ['B'],
      [
        [
          'A .zip deployment package with several layers.',
          'Function code plus layers has a combined unzipped size limit far below 3 GB.',
        ],
        [
          'A container image stored in Amazon ECR in the same Region.',
          'Container images support up to 10 GB and are deployed from ECR.',
        ],
        [
          'A .zip file referenced from S3 at invocation time.',
          'The unzipped size limit still applies to the package.',
        ],
        [
          'Environment variables containing the dependency contents.',
          'Environment variables have a very small size limit and are not for dependencies.',
        ],
      ],
    ],
    'Large dependency sets are a common reason to package a function as a container image.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/images-create.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html',
    ],
  ),
  question(
    37,
    'security',
    ['s3', 'presigned-urls', 'sts'],
    'A Lambda function generates S3 presigned GET URLs with a 12-hour expiration. Users report access denied errors about one hour after receiving some URLs. The function uses its execution role credentials. What is the best fix?',
    [
      ['D'],
      [
        [
          'Increase the S3 bucket default object retention period.',
          'Retention does not affect URL validity.',
        ],
        [
          'Disable SSL for the bucket so signatures last longer.',
          'This is unsafe and unrelated to signature expiry.',
        ],
        [
          'Add public-read ACLs to the objects.',
          'This removes access control to avoid the problem.',
        ],
        [
          'Generate URLs on demand with a short expiration that fits within the credential lifetime.',
          'A presigned URL created from temporary credentials stops working when those credentials expire.',
        ],
      ],
    ],
    'A presigned URL cannot outlive the temporary credentials used to create it. Create it close to when it is needed and keep it short.',
    ['https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html'],
  ),
  question(
    38,
    'development',
    ['sqs', 'fifo', 'lambda'],
    'An order-processing system must process events for the same customer strictly in order, but events for different customers should be processed in parallel by a Lambda function. Producers can retry sends after timeouts. Which two design choices should be used? (Select TWO.)',
    [
      ['A', 'D'],
      [
        [
          'Use an SQS FIFO queue and set MessageGroupId to the customer ID.',
          'Ordering is preserved within a message group, and different groups can be processed concurrently.',
        ],
        ['Use a standard queue with long polling.', 'Standard queues do not guarantee ordering.'],
        [
          'Use a FIFO queue with the same MessageGroupId for every message.',
          'This serializes all customers and removes useful parallelism.',
        ],
        [
          'Provide a MessageDeduplicationId or enable content-based deduplication.',
          'It prevents duplicate messages from producer retries within the deduplication interval.',
        ],
        [
          'Set a per-message delay on each FIFO message.',
          'Per-message delay is not supported for FIFO queues.',
        ],
      ],
    ],
    'FIFO ordering is scoped by message group, and deduplication protects against producer retries.',
    [
      'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-understanding-logic.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html',
    ],
  ),
  question(
    39,
    'deployment',
    ['cloudformation', 'deletionpolicy', 'rds'],
    'A CloudFormation template defines a production Amazon RDS instance. The team needs a final snapshot if the stack is deleted, and also a snapshot of the old database if an update replaces the resource. Which settings should be added to the resource?',
    [
      ['C'],
      [
        [
          'DeletionPolicy Delete and UpdateReplacePolicy Delete.',
          'Both settings would remove the database without keeping a snapshot.',
        ],
        [
          'Only Metadata with a comment about snapshots.',
          'Metadata is not an instruction to CloudFormation.',
        ],
        [
          'DeletionPolicy Snapshot and UpdateReplacePolicy Snapshot.',
          'These policies create a snapshot on deletion and when a replacement removes the old resource.',
        ],
        [
          'Only DependsOn pointing to another snapshot resource.',
          'DependsOn controls ordering and does not retain data.',
        ],
      ],
    ],
    'DeletionPolicy applies when a resource is deleted from the stack or the stack is deleted, while UpdateReplacePolicy applies to replacement during update.',
    [
      'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html',
      'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-updatereplacepolicy.html',
    ],
  ),
  question(
    40,
    'troubleshooting',
    ['lambda', 'ecr', 'container-images'],
    'A developer tries to create a Lambda function from a container image stored in an ECR repository in another AWS account. The creation fails with an error that Lambda does not have permission to access the image. Which change resolves the issue?',
    [
      ['A'],
      [
        [
          'Add a repository policy that allows the Lambda service principal ecr:BatchGetImage and ecr:GetDownloadUrlForLayer, and ensure the creator has ECR permissions.',
          'Lambda must be able to retrieve the image on behalf of the function, and the caller needs rights to the image.',
        ],
        [
          'Add ecr:* to the function execution role only.',
          'The execution role is for runtime calls and not for the Lambda service retrieving the image.',
        ],
        ['Increase function memory to 10 GB.', 'Memory settings do not grant repository access.'],
        [
          'Create an S3 gateway endpoint.',
          'An S3 endpoint does not give Lambda repository permissions.',
        ],
      ],
    ],
    'For container image functions, repository permissions matter for the Lambda service and for the principal creating or updating the function.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/images-create.html',
      'https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policies.html',
    ],
  ),
  question(
    41,
    'security',
    ['secrets-manager', 'multi-region', 'kms'],
    'An application in us-east-1 reads a database credential from Secrets Manager. A disaster recovery environment in eu-west-1 must read the same credential and receive rotated values without a manual copy step. Which approach is best?',
    [
      ['B'],
      [
        [
          'Export the secret to a plaintext file and upload it to S3 in eu-west-1.',
          'This exposes a sensitive value and has no rotation synchronization.',
        ],
        [
          'Configure secret replication to eu-west-1 and choose a KMS key there.',
          'Replica secrets are kept in sync with the primary, including rotated values.',
        ],
        [
          'Create an unrelated secret manually in eu-west-1.',
          'The values can drift and rotation would need separate management.',
        ],
        [
          'Store the credential as a Lambda environment variable in both Regions.',
          'This weakens central rotation and secret management.',
        ],
      ],
    ],
    'Multi-Region secret replication is designed for DR and local-latency reads, with each replica encrypted by a KMS key in its Region.',
    [
      'https://docs.aws.amazon.com/secretsmanager/latest/userguide/create-manage-multi-region-secrets.html',
    ],
  ),
  question(
    42,
    'development',
    ['dynamodb', 'query', 'pagination'],
    'A service queries an Orders table for all orders for one customer using the Query API. The response contains fewer items than the developer knows exist, there is no error, and the response includes a LastEvaluatedKey. What should the developer do?',
    [
      ['C'],
      [
        [
          'Switch to eventually consistent reads to get a larger page.',
          'Consistency does not change the 1 MB page behavior.',
        ],
        [
          'Replace the Query with a Scan using the same filter.',
          'A Scan reads more data and is less efficient.',
        ],
        [
          'Continue calling Query with ExclusiveStartKey set to the previous LastEvaluatedKey until it is absent.',
          'Query results are paginated, and the key indicates there is more data to read.',
        ],
        [
          'Increase the provisioned read capacity for the table.',
          'Capacity does not remove pagination.',
        ],
      ],
    ],
    'A Query response stops after 1 MB of read data or at the Limit parameter. Use the SDK paginator or manual loop.',
    ['https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.Pagination.html'],
  ),
  question(
    43,
    'deployment',
    ['appconfig', 'validators', 'json-schema'],
    'A team stores application settings in AWS AppConfig. A recent deployment contained a typo that made a numeric timeout field a string, and the application failed to start. They want invalid configuration rejected before AppConfig starts a deployment. Which feature should they use?',
    [
      ['D'],
      [
        [
          'A longer bake time after the deployment.',
          'Bake time monitors after deployment starts and does not reject invalid data beforehand.',
        ],
        [
          'A higher CloudWatch alarm evaluation period.',
          'Alarms do not validate configuration before deployment.',
        ],
        ['A larger configuration profile size limit.', 'Size does not validate field types.'],
        [
          'A JSON Schema validator, and optionally a Lambda validator, on the configuration profile.',
          'Validators check data when creating a configuration version and before deployment.',
        ],
      ],
    ],
    'Use validators for syntax and semantic checks, then gradual deployments and alarms for runtime safety.',
    [
      'https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-configuration-and-profile-validators.html',
    ],
  ),
  question(
    44,
    'troubleshooting',
    ['cloudwatch', 'embedded-metric-format', 'lambda'],
    'A Lambda function calls PutMetricData about 20 times per invocation to emit business metrics. The function now has increased latency and occasional throttling errors from CloudWatch. Which change reduces the problem with the least architectural change?',
    [
      ['A'],
      [
        [
          'Emit the metrics as Embedded Metric Format log lines, for example with Powertools Metrics.',
          'CloudWatch extracts metrics from structured logs asynchronously, avoiding synchronous API calls.',
        ],
        [
          'Call PutMetricData from a larger number of threads.',
          'This increases API pressure and still adds latency.',
        ],
        [
          'Disable the function logs.',
          'The function would lose diagnostics and this would not solve the metric emission design.',
        ],
        [
          'Replace metrics with a text file on the function ephemeral storage.',
          'Metrics would not reach CloudWatch.',
        ],
      ],
    ],
    'Embedded Metric Format is a good fit for Lambda because the metric data travels through the logging pipeline.',
    [
      'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html',
      'https://docs.powertools.aws.dev/lambda/python/latest/core/metrics/',
    ],
  ),
];
