import { question } from './dva-c03-exam-2-question';

export const dvaC03Exam2Part1 = [
  question(
    1,
    'development',
    ['dynamodb', 'conditional-writes', 'optimistic-locking'],
    "Two support agents can open the same ticket record in a web console and save edits at nearly the same time. The tickets are stored in a DynamoDB table, and the team must make sure that one agent cannot silently overwrite the other agent's changes. The solution should not use a separate locking service. What should the developer do?",
    [
      ['C'],
      [
        [
          'Switch the table to strongly consistent reads and read the item again right before every write.',
          'A read followed by a write still leaves a gap in which another writer can change the item, so overwrites remain possible.',
        ],
        [
          'Enable DynamoDB Streams and have a Lambda function undo the older write.',
          'Streams are asynchronous and cannot prevent a conflicting write from being committed first.',
        ],
        [
          'Store a version number on each item and write with a condition expression that requires the version to match the value that was read, then increment it.',
          'A conditional write is evaluated atomically, so a stale writer receives ConditionalCheckFailedException and can reload and retry.',
        ],
        [
          'Wrap each update in a transaction that contains only a single Put operation without conditions.',
          'A transaction without a condition check still overwrites the item regardless of what changed after the read.',
        ],
      ],
    ],
    'Optimistic locking in DynamoDB uses a version attribute plus a ConditionExpression on the write. The failed condition tells the stale client to refresh and try again.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBMapper.OptimisticLocking.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html',
    ],
  ),
  question(
    2,
    'security',
    ['ecs', 'iam', 'task-role'],
    'A containerized application on Amazon ECS with the Fargate launch type must read objects from an S3 bucket by using the AWS SDK. The security team requires that only this service can read the bucket and that no access keys are placed in the image or in environment variables. Where should the S3 permissions be granted?',
    [
      ['B'],
      [
        [
          'In the task execution role, because the ECS agent uses it for every call that the container makes.',
          'The execution role is used by ECS to pull images and write logs on behalf of the task, not by the application code.',
        ],
        [
          'In an IAM role that is set as the task role in the task definition, which the SDK in the container uses automatically.',
          'The task role credentials are delivered to the container through the container credentials endpoint, and the SDK credential chain finds them.',
        ],
        [
          'In an IAM user whose access keys are stored in the Dockerfile as build arguments.',
          'Keys baked into an image are long-lived credentials, which the requirement prohibits.',
        ],
        [
          'In the instance profile of the underlying host, because Fargate tasks inherit it.',
          'Fargate has no customer-managed hosts, so there is no instance profile to inherit.',
        ],
      ],
    ],
    'The task role is for application permissions, while the task execution role is for ECS agent actions such as pulling from ECR and sending logs. Separating them keeps the application least-privileged.',
    [
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html',
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html',
    ],
  ),
  question(
    3,
    'deployment',
    ['ecr', 'lifecycle-policy', 'image-scanning'],
    'A team pushes a new container image to an Amazon ECR repository on every commit, and the repository now holds thousands of untagged images. The team wants old untagged images to be removed automatically and wants every newly pushed image to be checked for known vulnerabilities. Which two actions meet these requirements? (Select TWO.)',
    [
      ['A', 'D'],
      [
        [
          'Add a lifecycle policy rule that expires untagged images older than a set number of days.',
          'ECR lifecycle policies evaluate image age and tag status and remove matching images automatically.',
        ],
        [
          'Create an S3 lifecycle rule on the bucket that backs the ECR repository.',
          'ECR storage is managed by the service and is not exposed as a customer S3 bucket.',
        ],
        [
          'Run a nightly Lambda function that calls DescribeImages and deletes untagged images by hand.',
          'This works but replaces a built-in feature with custom code that must be maintained.',
        ],
        [
          'Turn on scan on push for the repository, or enable enhanced scanning for the registry.',
          'Scanning on push runs a vulnerability check for each new image without any extra pipeline step.',
        ],
        [
          'Enable tag immutability to remove older images and scan them.',
          'Tag immutability prevents tags from being overwritten but it does not delete images or scan them.',
        ],
      ],
    ],
    'Lifecycle policies handle cleanup, and scan on push or enhanced scanning handles vulnerability detection. Both are repository or registry settings that need no custom code.',
    [
      'https://docs.aws.amazon.com/AmazonECR/latest/userguide/LifecyclePolicies.html',
      'https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html',
    ],
  ),
  question(
    4,
    'troubleshooting',
    ['ecs', 'fargate', 'ecr', 'vpc-endpoints'],
    'A new Fargate service is launched in private subnets that have no NAT gateway and no internet gateway route. Tasks keep stopping with the message CannotPullContainerError when they try to pull an image from Amazon ECR. The image exists and the task execution role is correct. What should the developer do to fix the problem?',
    [
      ['D'],
      [
        [
          'Add ecr:* to the task role.',
          'The pull is performed with the task execution role by the ECS agent, and permissions are not the failure here.',
        ],
        [
          'Assign a public IP address to the tasks while they stay in the private subnets.',
          'Public addresses are not usable from subnets that have no route to an internet gateway.',
        ],
        [
          'Increase the task CPU and memory settings.',
          'Resource size does not influence whether a registry endpoint can be reached.',
        ],
        [
          'Create interface VPC endpoints for ecr.api and ecr.dkr, plus an S3 gateway endpoint for image layers, or provide a NAT route.',
          'Image pulls need to reach the ECR API, the ECR registry, and the S3 location that stores layers.',
        ],
      ],
    ],
    'Private subnets must reach ECR API, ECR Docker registry, and S3 for layers, either through a NAT path or through VPC endpoints. CloudWatch Logs may also need an endpoint if the task logs with awslogs.',
    [
      'https://docs.aws.amazon.com/AmazonECR/latest/userguide/vpc-endpoints.html',
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_cannot_pull_image.html',
    ],
  ),
  question(
    5,
    'development',
    ['dynamodb', 'transactions'],
    'A loyalty program stores each member balance as a separate DynamoDB item. When a member transfers points to another member, the debit and the credit must both succeed or both fail, and the debit must be rejected if the sender balance is too low. Which API call should the developer use?',
    [
      ['A'],
      [
        [
          'TransactWriteItems with an Update that has a balance condition for the sender and an Update for the receiver.',
          'Transactions are all-or-nothing, and a condition inside the transaction cancels the whole operation when it is not met.',
        ],
        [
          'BatchWriteItem with two PutItem requests.',
          'Batch writes are not atomic, so one request can succeed while the other fails.',
        ],
        [
          'Two UpdateItem calls in sequence, with a retry loop if the second one fails.',
          'A crash between the calls leaves the points debited but not credited.',
        ],
        [
          'A Query on the sender followed by a single PutItem on the receiver.',
          'This does not update the sender item and has no atomic guarantee.',
        ],
      ],
    ],
    'TransactWriteItems provides ACID behavior across up to 100 items. Use ConditionExpression inside it to enforce business rules such as a minimum balance.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_TransactWriteItems.html',
    ],
  ),
  question(
    6,
    'security',
    ['kms', 'envelope-encryption', 'encryption-sdk'],
    'An application must encrypt customer documents of about 50 MB each before it writes them to storage. The encryption key must be a KMS key that the security team controls. A developer notices that the KMS Encrypt API rejects the documents. What is the recommended approach?',
    [
      ['C'],
      [
        [
          'Split each document into 4 KB chunks and call Encrypt on each chunk.',
          'This creates a large number of KMS calls and is expensive and slow compared to envelope encryption.',
        ],
        [
          'Request a quota increase so that Encrypt accepts 50 MB payloads.',
          'The direct Encrypt payload limit is a fixed limit of 4 KB and cannot be raised.',
        ],
        [
          'Call GenerateDataKey, encrypt the document locally with the plaintext data key, and store the encrypted data key beside the ciphertext.',
          'Envelope encryption protects large data with a data key, and KMS protects the data key.',
        ],
        [
          'Use the KMS key as a symmetric key directly in the application and download the key material.',
          'KMS does not allow the key material of KMS keys to be exported.',
        ],
      ],
    ],
    'Envelope encryption keeps large payloads out of KMS while keeping the root key in KMS. The AWS Encryption SDK implements this pattern for you.',
    [
      'https://docs.aws.amazon.com/kms/latest/developerguide/kms-cryptography.html#enveloping',
      'https://docs.aws.amazon.com/kms/latest/APIReference/API_GenerateDataKey.html',
    ],
  ),
  question(
    7,
    'deployment',
    ['appconfig', 'validators', 'json-schema'],
    'A team stores application settings in AWS AppConfig. A typo in a numeric setting recently caused an outage after a deployment. The team wants AppConfig to reject any configuration that has a wrong data type or a missing required field before it is rolled out. What should the team configure?',
    [
      ['B'],
      [
        [
          'A CloudWatch alarm that notifies the team after the deployment has started.',
          'An alarm detects problems after rollout starts and does not stop invalid data from being deployed.',
        ],
        [
          'A JSON Schema validator on the configuration profile.',
          'AppConfig runs validators when a configuration version is created and before deployment, and it rejects data that does not match the schema.',
        ],
        [
          'A larger bake time on the deployment strategy.',
          'Bake time delays completion of the monitoring window but does not check the data format.',
        ],
        [
          'A second environment that mirrors production.',
          'A second environment can help with testing but it does not enforce validation of data on its own.',
        ],
      ],
    ],
    'AppConfig supports JSON Schema and Lambda validators. A JSON Schema validator is the lowest-effort way to guard types and required fields.',
    [
      'https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-configuration-and-profile.html#appconfig-creating-configuration-and-profile-validators',
    ],
  ),
  question(
    8,
    'troubleshooting',
    ['cloudwatch', 'logs-insights', 'lambda'],
    'A Lambda function writes one JSON log line per request, and each line has the fields route, statusCode, and durationMs. Customers report slow responses for the checkout route during the last hour. The developer needs the 95th percentile duration per route, with minimal setup. What should the developer do?',
    [
      ['A'],
      [
        [
          'Run a CloudWatch Logs Insights query on the log group that filters the last hour and uses stats pct(durationMs, 95) by route.',
          'Logs Insights automatically discovers JSON fields and can aggregate percentiles by field.',
        ],
        [
          'Export all logs to S3 and write a script that sorts the values.',
          'This is a heavy approach for a quick question about recent data.',
        ],
        [
          'Create a metric alarm on the Invocations metric.',
          'Invocation count does not show latency by route.',
        ],
        [
          'Enable VPC Flow Logs for the function.',
          'Flow logs record network metadata and do not contain application durations.',
        ],
      ],
    ],
    'Logs Insights is the quickest way to analyze structured logs ad hoc. For ongoing visibility, consider embedded metric format or metric filters.',
    [
      'https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html',
      'https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html',
    ],
  ),
  question(
    9,
    'development',
    ['eventbridge', 'event-patterns'],
    'An e-commerce service publishes custom events to an EventBridge event bus. A fraud-review service must receive only events whose detail-type is OrderPlaced and whose detail.total is greater than 500, and the team does not want to write filtering code. What should the developer create?',
    [
      ['D'],
      [
        [
          'A rule with a pattern on detail-type only, and filtering of the total inside the target.',
          'This delivers every OrderPlaced event and moves the filtering into custom code, which is not what is wanted.',
        ],
        [
          'A scheduled rule that runs every minute and scans the order table.',
          'A schedule does not react to individual events and it requires scanning code.',
        ],
        [
          'An SNS topic with a subscription filter that EventBridge writes to.',
          'This adds a service and does not remove the need to express a numeric filter on the event.',
        ],
        [
          'A rule whose event pattern matches detail-type OrderPlaced and uses a numeric condition greater than 500 on detail.total.',
          'EventBridge patterns support numeric matching, so the bus can filter before the target is invoked.',
        ],
      ],
    ],
    'Event patterns support exact, prefix, numeric, exists, and anything-but matching. Filtering at the rule reduces cost and code.',
    [
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-patterns.html',
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-create-pattern-operators.html',
    ],
  ),
  question(
    10,
    'security',
    ['cognito', 'identity-pools', 's3', 'iam-policy-variables'],
    'A mobile app signs users in through an Amazon Cognito user pool. Each signed-in user must be able to upload and read files only under their own prefix in a shared S3 bucket, and the app should call S3 directly with temporary credentials. How can this be done with the least custom code?',
    [
      ['B'],
      [
        [
          'Give all users the same IAM role that allows full access to the bucket.',
          'A shared full-access role does not separate users from each other.',
        ],
        [
          'Add a Cognito identity pool that exchanges the user pool token for credentials, and use an IAM role policy with the cognito-identity.amazonaws.com:sub policy variable in the S3 resource ARN.',
          'The identity pool issues scoped temporary credentials, and the variable resolves to the caller identity so each user is limited to a prefix.',
        ],
        [
          'Embed one set of IAM user access keys in the app and check the user name in the client code.',
          'Embedded keys are extractable, and client-side checks cannot be trusted.',
        ],
        [
          'Make the bucket public and rely on unguessable object names.',
          'Public access removes access control entirely.',
        ],
      ],
    ],
    'User pools authenticate and issue tokens. Identity pools turn those tokens into AWS credentials, and IAM policy variables restrict each identity to its own data.',
    [
      'https://docs.aws.amazon.com/cognito/latest/developerguide/iam-roles.html',
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_variables.html',
    ],
  ),
  question(
    11,
    'deployment',
    ['ecs', 'deployment-circuit-breaker', 'rollback'],
    'An ECS service uses the rolling update deployment type. A new task definition revision has a bug that makes the containers exit during start-up, and the service keeps launching replacement tasks that fail. The team wants ECS to stop the failed deployment and return to the last healthy revision automatically. What should they enable?',
    [
      ['C'],
      [
        [
          'A lifecycle hook in the Dockerfile that restarts the container.',
          'Restarting the same bad image does not roll back the service.',
        ],
        [
          'A larger value for the desired task count.',
          'Running more copies of a failing task does not recover the service.',
        ],
        [
          'The deployment circuit breaker with rollback on the ECS service.',
          'The circuit breaker detects repeated failure to reach a steady state and can roll back to the previous deployment.',
        ],
        [
          'A scheduled task that deletes the service every hour.',
          'Deleting the service causes an outage and does not restore a prior revision.',
        ],
      ],
    ],
    'The ECS deployment circuit breaker treats a deployment as failed after repeated task launch failures. With rollback enabled, the service returns to the last successful deployment.',
    ['https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html'],
  ),
  question(
    12,
    'troubleshooting',
    ['dynamodb', 'hot-partition', 'throttling'],
    'A DynamoDB table uses the date (for example 2026-12-03) as the partition key for an event ingestion workload. Provisioned capacity is far above the average consumption, yet writes are throttled during the day. CloudWatch shows that most traffic goes to a small number of keys. What is the best fix?',
    [
      ['A'],
      [
        [
          'Change the key design so that writes are spread across many partition key values, for example by adding a suffix shard or using a higher-cardinality attribute.',
          'Throughput is limited per partition, so a hot key throttles even when table-level capacity is high.',
        ],
        [
          'Double the table provisioned capacity again.',
          'Extra capacity does not help when the traffic concentrates on one partition key.',
        ],
        [
          'Move the table to the DynamoDB Standard-Infrequent Access table class.',
          'The table class changes storage and request pricing and does not affect distribution of traffic.',
        ],
        ['Turn on DynamoDB Streams.', 'Streams do not alter write distribution.'],
      ],
    ],
    'Choose partition keys with many distinct values and even access. Write sharding is a common method when a natural key is hot.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-sharding.html',
    ],
  ),
  question(
    13,
    'development',
    ['dynamodb', 'single-table-design', 'gsi', 'sparse-index'],
    'A single DynamoDB table stores orders with the partition key customerId. The application must (1) list a customer orders placed within a date range and (2) show a dashboard of all orders that are currently in the OPEN state across all customers without scanning the table. Which two design choices support these access patterns? (Select TWO.)',
    [
      ['B', 'D'],
      [
        [
          'Use the order status as the sort key of the base table.',
          'A status sort key cannot support a date range query for one customer.',
        ],
        [
          'Use a sort key that starts with the ISO order date so that a Query can use a BETWEEN key condition.',
          'ISO dates sort lexicographically, which makes range queries efficient within the customer partition.',
        ],
        [
          'Run a Scan with a filter expression on the status attribute every time the dashboard loads.',
          'A Scan reads the entire table and charges for all items that it reads, even if the filter removes them.',
        ],
        [
          'Create a sparse global secondary index that is keyed on an attribute that exists only on OPEN orders.',
          'Only items that have the index key attributes appear in the index, so the dashboard can query a small set of open orders.',
        ],
        [
          'Create a local secondary index on status after the table exists.',
          'Local secondary indexes can only be created when the table is created and share the same partition key.',
        ],
      ],
    ],
    'Design sort keys for range queries and use sparse GSIs for subsets such as open items. Remove the index attribute when an order closes so that it drops out of the index.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-indexes-general-sparse-indexes.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-sort-keys.html',
    ],
  ),
  question(
    14,
    'security',
    ['ecs', 'secrets-manager', 'task-definition'],
    'A container in an ECS task needs a database password at start-up. The password is stored in AWS Secrets Manager. The team wants the value injected as an environment variable at launch without writing it into the task definition and without adding SDK code to the container. What should they do?',
    [
      ['C'],
      [
        [
          'Put the password in plain text in the environment section of the task definition.',
          'Plain text values are visible to anyone who can describe the task definition.',
        ],
        [
          'Create the secret in a public S3 bucket and download it in the entry point script.',
          'A public bucket exposes the secret.',
        ],
        [
          'Reference the secret ARN in the secrets section of the container definition, and allow secretsmanager:GetSecretValue on the task execution role.',
          'ECS retrieves the value when the task starts and injects it into the container as an environment variable.',
        ],
        [
          'Grant secretsmanager:GetSecretValue to the task role only and leave the task definition unchanged.',
          'Without a secrets reference, nothing injects the value, and ECS retrieves injected secrets using the execution role.',
        ],
      ],
    ],
    'ECS secret injection uses the secrets block with valueFrom and requires permissions on the task execution role. The application code does not call Secrets Manager.',
    [
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar-secrets-manager.html',
    ],
  ),
  question(
    15,
    'deployment',
    ['eks-basics', 'iam', 'access-entries', 'kubectl'],
    'A CI/CD pipeline runs under an IAM role and must run kubectl commands to deploy manifests to an existing Amazon EKS cluster. The role currently gets Unauthorized from the cluster API. What is the recommended way to grant it access?',
    [
      ['D'],
      [
        [
          'Attach AdministratorAccess to the role and retry.',
          'IAM policies alone do not grant Kubernetes API permissions, and administrator access is excessive.',
        ],
        [
          'Create a Kubernetes service account with the same name as the role.',
          'Names do not link an IAM role to Kubernetes identities.',
        ],
        [
          'Add the role ARN to the Fargate profile selectors.',
          'Fargate profiles decide where pods run and do not authorize API calls.',
        ],
        [
          'Create an EKS access entry for the role and associate an access policy or Kubernetes group with the needed scope.',
          'Access entries map IAM principals to Kubernetes permissions and are the current way to manage cluster access.',
        ],
      ],
    ],
    'IAM authenticates the caller to EKS, while Kubernetes RBAC or EKS access policies authorize it. Access entries link the two without editing the aws-auth config map by hand.',
    [
      'https://docs.aws.amazon.com/eks/latest/userguide/access-entries.html',
      'https://docs.aws.amazon.com/eks/latest/userguide/create-kubeconfig.html',
    ],
  ),
  question(
    16,
    'troubleshooting',
    ['eventbridge', 'lambda', 'resource-policy'],
    'A developer creates an EventBridge rule with the AWS CLI and sets a Lambda function as the target. The TriggeredRules metric shows that events match, but the function is never invoked, and the FailedInvocations metric increases. What is the most likely cause?',
    [
      ['B'],
      [
        [
          'The function memory is too low.',
          'Memory affects execution, but the function is never even invoked.',
        ],
        [
          'The function has no resource-based policy that allows events.amazonaws.com to invoke it.',
          'When a rule is created outside the console, the invoke permission must be added to the function policy explicitly.',
        ],
        [
          'The event bus is in a different Availability Zone.',
          'Event buses are Regional and do not use Availability Zones in this way.',
        ],
        [
          'The rule must use a schedule expression instead of an event pattern.',
          'Event patterns are valid and the rule already matches.',
        ],
      ],
    ],
    'Rules match events, but the target service must allow EventBridge to call it. For Lambda this is a resource-based policy, and for many other targets it is an IAM role.',
    [
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-troubleshooting.html',
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-use-resource-based.html',
    ],
  ),
  question(
    17,
    'development',
    ['eventbridge', 'cross-account', 'event-bus'],
    'A partner team in account B must send events to a custom event bus in account A. The events should reach consumers in account A through rules on that bus. Which two steps are required? (Select TWO.)',
    [
      ['A', 'E'],
      [
        [
          'Attach a resource-based policy to the event bus in account A that allows account B to call events:PutEvents.',
          'The receiving bus must explicitly trust the sender before it accepts events.',
        ],
        [
          'Share the Lambda execution role of account A with account B.',
          'Sharing a consumer role does not authorize event publishing.',
        ],
        [
          'Create an SQS queue in account B and subscribe account A to it.',
          'This changes the architecture and does not deliver events to the bus.',
        ],
        [
          'Copy all rules from account A into account B.',
          'Rules in the receiving account process events on the bus and need not be copied.',
        ],
        [
          'In account B, create a rule with the account A event bus ARN as the target and an IAM role that can put events there.',
          'A rule in the sending account forwards matching events to the bus in another account with a role that EventBridge assumes.',
        ],
      ],
    ],
    'Cross-account delivery needs both sides: a bus policy that permits the sender and a rule in the sender account that targets the remote bus.',
    ['https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-account.html'],
  ),
  question(
    18,
    'security',
    ['parameter-store', 'kms', 'securestring'],
    'An application reads a SecureString parameter from AWS Systems Manager Parameter Store that is encrypted with a customer managed KMS key. The call GetParameter with WithDecryption set to true fails with an AccessDeniedException on kms:Decrypt, although the role already has ssm:GetParameter. What should be done?',
    [
      ['A'],
      [
        [
          'Allow kms:Decrypt on the customer managed key for the role, using the key policy or an identity policy together with the key policy that permits it.',
          'Decrypting a SecureString requires permission to use the KMS key in addition to permission to read the parameter.',
        ],
        [
          'Change the parameter type to String so that decryption is skipped.',
          'This removes encryption protection for the secret.',
        ],
        [
          'Increase the Parameter Store throughput setting.',
          'Throughput settings affect rate limits, not authorization.',
        ],
        ['Add ssm:PutParameter to the role.', 'Write permission is unrelated to a failed decrypt.'],
      ],
    ],
    'SecureString parameters need two permission layers: Parameter Store access and use of the KMS key that encrypts the value.',
    [
      'https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-access.html',
      'https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html',
    ],
  ),
  question(
    19,
    'deployment',
    ['codedeploy', 'lambda', 'canary', 'alarms'],
    'A team deploys a new version of a Lambda function through AWS CodeDeploy. They want 10 percent of traffic to reach the new version for 5 minutes, then all traffic if healthy, with an automatic rollback if the error alarm triggers. Which deployment configuration is appropriate?',
    [
      ['C'],
      [
        [
          'AllAtOnce with a CloudWatch alarm only.',
          'AllAtOnce shifts all traffic immediately, so there is no initial canary window.',
        ],
        [
          'Linear10PercentEvery10Minutes with no alarms.',
          'Linear shifting is gradual, but the requirement is for a single canary step and rollback on alarms.',
        ],
        [
          'Canary10Percent5Minutes with the error alarm attached to the deployment group.',
          'This shifts 10 percent first, waits 5 minutes, and then shifts the rest, rolling back if the alarm fires.',
        ],
        [
          'In-place deployment of the .zip file with a restart.',
          'In-place deployment is for EC2 or on-premises instances and not for Lambda traffic shifting.',
        ],
      ],
    ],
    'Lambda deployments in CodeDeploy shift alias traffic between versions. Canary, linear, and all-at-once configurations are available, and alarms or hooks can stop the rollout.',
    [
      'https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html',
      'https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html',
    ],
  ),
  question(
    20,
    'development',
    ['cloudwatch', 'embedded-metric-format', 'lambda'],
    'A Lambda function handles thousands of requests per minute and must publish custom business metrics such as itemsProcessed to CloudWatch. The developer wants to avoid adding a synchronous PutMetricData call to every invocation. What approach should be used?',
    [
      ['B'],
      [
        [
          'Call PutMetricData in a loop after every item that is processed.',
          'This adds latency and API calls and can hit API throttling.',
        ],
        [
          'Write log lines in the CloudWatch embedded metric format so that CloudWatch extracts the metrics from the logs.',
          'EMF lets the function emit metrics through its log output, with no extra API call in the request path.',
        ],
        [
          'Store the numbers in S3 objects and read them in the console.',
          'S3 objects are not CloudWatch metrics.',
        ],
        [
          'Enable detailed monitoring on the Lambda function.',
          'Lambda publishes standard metrics only, and detailed monitoring does not create custom business metrics.',
        ],
      ],
    ],
    'Embedded metric format is an efficient way to publish high-cardinality custom metrics from Lambda and containers. Powertools for AWS Lambda has a Metrics utility that writes it for you.',
    [
      'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html',
      'https://docs.powertools.aws.dev/lambda/python/latest/core/metrics/',
    ],
  ),
  question(
    21,
    'development',
    ['lambda', 'sqs', 'partial-batch-response'],
    'A Lambda function processes batches of 10 messages from an SQS standard queue. When one message in a batch fails, the whole batch returns to the queue, and the nine successful messages get processed again. How can the developer avoid reprocessing the successful messages?',
    [
      ['D'],
      [
        [
          'Set the batch size to 1 and keep the same code.',
          'This avoids duplicates inside a batch but removes batching efficiency and is not necessary.',
        ],
        [
          'Delete the queue and use SNS.',
          'Switching services does not address partial failures in the consumer.',
        ],
        [
          'Catch all errors and return success from the handler.',
          'Failed messages would be deleted and lost.',
        ],
        [
          'Enable ReportBatchItemFailures on the event source mapping and return the failed message IDs in batchItemFailures.',
          'Lambda returns only the listed messages to the queue and deletes the rest.',
        ],
      ],
    ],
    'Partial batch responses let SQS-triggered functions report which records failed. Combine them with a dead-letter queue to catch poison messages.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html#services-sqs-batchfailurereporting',
    ],
  ),
  question(
    22,
    'security',
    ['iam', 's3', 'cross-account', 'bucket-policy'],
    'A Lambda function in account A must read objects from an S3 bucket in account B. The execution role in account A already allows s3:GetObject on the bucket ARN, but the function still receives AccessDenied. What must be added?',
    [
      ['C'],
      [
        [
          'An inline policy for the bucket in account A only.',
          'The identity policy is already present, and the bucket owner must also allow the cross-account principal.',
        ],
        [
          'A KMS alias in account A with the same name as the bucket.',
          'Aliases are not an authorization mechanism for S3.',
        ],
        [
          'A bucket policy in account B that allows the execution role of account A to call s3:GetObject.',
          'For cross-account access, both the identity policy and the resource policy must allow the action.',
        ],
        [
          'A VPC peering connection between the two accounts.',
          'S3 authorization is not controlled by peering.',
        ],
      ],
    ],
    'For same-account access, either an identity or a resource policy can grant access. For cross-account access, both sides must allow the request.',
    [
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies-cross-account-resource-access.html',
      'https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-walkthroughs-managing-access-example2.html',
    ],
  ),
];
