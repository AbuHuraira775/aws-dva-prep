import { question } from './dva-c03-exam-2-question';

export const dvaC03Exam2Part2 = [
  question(
    23,
    'development',
    ['dynamodb', 'query', 'filter-expression', 'capacity'],
    'A DynamoDB table holds 40 million support tickets keyed by customerId and ticketId. An API returns only the tickets of a customer whose status is OPEN by using a Query with a FilterExpression on status. Each customer has thousands of closed tickets, and read capacity consumption is much higher than the amount of data that the API returns. What should the developer do?',
    [
      ['B'],
      [
        [
          'Replace the filter expression with a client-side filter in the application.',
          'The read cost is still incurred for every item that the Query evaluates before filtering.',
        ],
        [
          'Redesign the keys, for example with a sort key or global secondary index that starts with the status, so that the key condition selects only open tickets.',
          'Filter expressions are applied after the items are read and consumed capacity is based on the data read, so selection should be moved into the key condition.',
        ],
        [
          'Switch the Query to use ConsistentRead set to false.',
          'Eventually consistent reads halve the cost per item but still read all of the items that the filter removes.',
        ],
        [
          'Use Scan with a parallel segment for each customer.',
          'A Scan reads even more data than a Query on one partition key.',
        ],
      ],
    ],
    'DynamoDB charges for the data that a Query reads, not the data that survives a FilterExpression. Put the main selection criteria in the key condition by using sort key or index design.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.FilterExpression.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-query-scan.html',
    ],
  ),
  question(
    24,
    'security',
    ['ecr', 'cross-account', 'repository-policy'],
    'A build account pushes container images to an Amazon ECR repository. ECS tasks in a separate workload account must pull those images. The workload task execution role has ecr:GetAuthorizationToken and pull permissions in its own identity policy, but pulls fail with an access denied error. What is the best fix?',
    [
      ['A'],
      [
        [
          'Add a repository policy in the build account that allows the workload account principal to call the ECR pull actions such as BatchGetImage and GetDownloadUrlForLayer.',
          'Cross-account access to a repository needs the repository policy to trust the other account, in addition to identity policy permissions.',
        ],
        [
          'Copy the task definition to the build account and run the tasks there.',
          'This avoids the problem by changing the architecture and does not solve cross-account pulls.',
        ],
        [
          'Make the repository public so that it ignores all policies.',
          'This exposes private images to the internet.',
        ],
        [
          'Share the AWS account root credentials with the workload team.',
          'Root credentials are never an appropriate solution.',
        ],
      ],
    ],
    'ECR uses repository policies for cross-account access. The pulling principal still needs its own ecr:GetAuthorizationToken permission in its account.',
    [
      'https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policy-examples.html',
      'https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policies.html',
    ],
  ),
  question(
    25,
    'deployment',
    ['appconfig', 'lambda', 'extension'],
    'A Lambda function calls AppConfig with the AWS SDK on every invocation to read feature settings, and the team sees added latency and many API calls. They want local caching and a refresh of the configuration about once per minute without writing cache code. Which two actions should they take? (Select TWO.)',
    [
      ['A', 'D'],
      [
        [
          'Add the AWS AppConfig Lambda extension as a layer and request configuration from its local HTTP endpoint on port 2772.',
          'The extension handles sessions and caching and serves the data from a local cache, which removes remote calls from the request path.',
        ],
        [
          'Start a new configuration session on every invocation and discard the token.',
          'Starting new sessions each time increases API calls and latency.',
        ],
        [
          'Copy the configuration into a global variable once and never refresh it.',
          'The function would never pick up new configuration versions until the environment is replaced.',
        ],
        [
          'Set the extension poll interval environment variable to 60 seconds.',
          'The extension polls AppConfig on the configured interval, so updates arrive within about a minute.',
        ],
        [
          'Move the settings into the function environment variables.',
          'Environment variables change only with a function configuration update, which bypasses AppConfig deployment strategies.',
        ],
      ],
    ],
    'The AppConfig Lambda extension caches configuration locally and refreshes it on a poll interval. The function reads the cached copy over localhost.',
    [
      'https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-integration-lambda-extensions.html',
    ],
  ),
  question(
    26,
    'troubleshooting',
    ['ecs', 'elb', 'health-checks'],
    'An ECS service behind an Application Load Balancer starts new tasks that need about 90 seconds to warm up. The load balancer marks them unhealthy within a minute, and ECS stops and replaces the tasks in a repeating loop. What should the developer change?',
    [
      ['D'],
      [
        [
          'Reduce the health check interval to 5 seconds.',
          'More frequent checks mark the slow-starting tasks as unhealthy even sooner.',
        ],
        ['Lower the desired task count to 1.', 'Fewer tasks do not fix the warm-up time.'],
        [
          'Replace the Application Load Balancer with a larger instance type.',
          'Application Load Balancers have no instance size, and capacity is not the cause.',
        ],
        [
          'Set a health check grace period on the ECS service that is longer than the warm-up time.',
          'During the grace period, ECS ignores failing load balancer health checks so that the task can finish starting.',
        ],
      ],
    ],
    'The ECS service health check grace period protects slow-starting tasks from being killed before they are ready. It applies to services that use load balancers.',
    [
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-load-balancing.html',
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service_definition_parameters.html',
    ],
  ),
  question(
    27,
    'development',
    ['dynamodb', 'batch-write', 'retries'],
    'An import tool sends 25 items at a time with BatchWriteItem to a DynamoDB table. During busy periods, the response contains an UnprocessedItems map, and the tool does not retry it, so rows are missing. What should the developer do?',
    [
      ['C'],
      [
        [
          'Ignore the field because DynamoDB retries unprocessed items automatically on the server.',
          'The service returns the items to the caller, and the caller is responsible for retrying them.',
        ],
        [
          'Switch to PutItem with a larger item size.',
          'This does not address throttling and does not guarantee delivery.',
        ],
        [
          'Resubmit the items listed in UnprocessedItems by using exponential backoff with jitter.',
          'Unprocessed items are those that the service could not write, typically because of throttling, and they should be retried with delays.',
        ],
        [
          'Increase the batch size to 100 items.',
          'The limit is 25 put or delete requests per call, and larger batches are not allowed.',
        ],
      ],
    ],
    'BatchWriteItem is not atomic and can partially succeed. Always inspect UnprocessedItems and retry only those requests with backoff.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchWriteItem.html',
      'https://docs.aws.amazon.com/general/latest/gr/api-retries.html',
    ],
  ),
  question(
    28,
    'security',
    ['cognito', 'lambda-triggers', 'jwt'],
    'A web API authorizes requests based on a custom claim named tenantId in the ID token issued by an Amazon Cognito user pool. The tenant of each user is stored in a DynamoDB table. The team wants the claim to be added to every token that Cognito issues without storing it as a user attribute. What should they use?',
    [
      ['A'],
      [
        [
          'A pre token generation Lambda trigger that looks up the tenant and adds the claim.',
          'This trigger runs before token creation and can add, override, or suppress claims in the tokens.',
        ],
        [
          'A post confirmation Lambda trigger that writes the tenant into the token.',
          'This trigger runs after sign-up confirmation and cannot modify tokens that are issued later.',
        ],
        [
          'A CloudFront function that edits the token on the way to the API.',
          'Modifying a signed JWT after issuance invalidates the signature.',
        ],
        [
          'A custom message trigger.',
          'This trigger customizes email and SMS messages, not tokens.',
        ],
      ],
    ],
    'The pre token generation trigger lets you customize claims at token issuance time. Other triggers run at different points in the authentication flow.',
    [
      'https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-lambda-pre-token-generation.html',
    ],
  ),
  question(
    29,
    'deployment',
    ['ecs', 'codedeploy', 'blue-green', 'appspec'],
    'A team wants blue/green deployments for an ECS service on Fargate with traffic shifting that is controlled by AWS CodeDeploy. Which two items are required for this setup? (Select TWO.)',
    [
      ['B', 'E'],
      [
        [
          'A Network Load Balancer with no target groups.',
          'Blue/green with CodeDeploy needs target groups to switch between the original and the replacement task sets.',
        ],
        [
          'An ECS service that uses the CODE_DEPLOY deployment controller and a load balancer with two target groups.',
          'CodeDeploy shifts the listener between the blue and green target groups.',
        ],
        [
          'A cron job on a bastion host that calls the ECS update-service API.',
          'This is a manual process and does not provide CodeDeploy traffic shifting.',
        ],
        [
          'A Dockerfile HEALTHCHECK that replaces the load balancer.',
          'A container health check does not shift traffic between task sets.',
        ],
        [
          'An AppSpec file that identifies the task definition, the container name, and the container port.',
          'The AppSpec for ECS tells CodeDeploy which task definition revision to launch and where traffic should be routed.',
        ],
      ],
    ],
    'ECS blue/green with CodeDeploy needs the CODE_DEPLOY controller, two target groups with a listener, and an AppSpec that names the task definition and load-balanced container.',
    [
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-bluegreen.html',
      'https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-resources.html',
    ],
  ),
  question(
    30,
    'troubleshooting',
    ['x-ray', 'fargate', 'opentelemetry'],
    'A service on Fargate calls DynamoDB and another internal API. The developer instrumented the code with the AWS X-Ray SDK, but no traces appear in X-Ray. The task role has no X-Ray permissions and the task has only one container. What should the developer do?',
    [
      ['C'],
      [
        [
          'Enable active tracing in the Lambda console.',
          'The workload runs on Fargate, and Lambda active tracing does not apply.',
        ],
        [
          'Open inbound port 2000 on the internet-facing security group.',
          'Segments are sent from the task to the daemon locally and do not arrive from the internet.',
        ],
        [
          'Add a sidecar container that runs the X-Ray daemon or the AWS Distro for OpenTelemetry collector, and allow xray:PutTraceSegments on the task role.',
          'The SDK sends segments to a daemon or collector, which needs permission to upload them to X-Ray.',
        ],
        ['Move the application to a larger Fargate size.', 'Compute size does not produce traces.'],
      ],
    ],
    'On ECS, the application sends trace data to a local daemon or OpenTelemetry collector, which uploads it to X-Ray. The task role must permit the upload.',
    [
      'https://docs.aws.amazon.com/xray/latest/devguide/xray-daemon-ecs.html',
      'https://aws-otel.github.io/docs/getting-started/x-ray',
    ],
  ),
  question(
    31,
    'development',
    ['eventbridge-scheduler', 'lambda'],
    'After a customer places an order, the system must call a Lambda function exactly once 24 hours later to check whether the customer paid. Thousands of orders are placed per day, and the schedules should remove themselves after they run. Which solution fits best?',
    [
      ['D'],
      [
        [
          'Create one rate expression rule that runs every hour and scans all orders.',
          'This requires scanning code and runs later or earlier than exactly 24 hours after each order.',
        ],
        [
          'Start a Lambda function that sleeps for 24 hours.',
          'Lambda has a maximum timeout of 15 minutes.',
        ],
        [
          'Create a new EventBridge rule on the default bus with a cron expression for each order.',
          'The default bus has a limited number of rules and rules are not designed as a large number of one-time timers.',
        ],
        [
          'Create a one-time EventBridge Scheduler schedule at order creation, targeting the function, and set the schedule to delete after completion.',
          'Scheduler supports one-time schedules at scale and can delete a schedule after it has run.',
        ],
      ],
    ],
    'EventBridge Scheduler is built for creating very large numbers of one-time or recurring schedules. ActionAfterCompletion can remove one-time schedules automatically.',
    [
      'https://docs.aws.amazon.com/scheduler/latest/UserGuide/what-is-scheduler.html',
      'https://docs.aws.amazon.com/scheduler/latest/UserGuide/schedule-types.html',
    ],
  ),
  question(
    32,
    'security',
    ['s3', 'bucket-policy', 'tls'],
    'A compliance rule states that all access to a particular S3 bucket must use TLS. The security team wants any request over plain HTTP to be rejected at the bucket. What should the developer add?',
    [
      ['B'],
      [
        [
          'A lifecycle rule that deletes objects uploaded over HTTP.',
          'Lifecycle rules operate on object age and do not decide how requests are made.',
        ],
        [
          'A bucket policy statement that denies all S3 actions when the aws:SecureTransport condition key is false.',
          'The condition is evaluated for every request, and an explicit deny blocks requests that do not use TLS.',
        ],
        [
          'Enable S3 Transfer Acceleration on the bucket.',
          'Acceleration speeds up transfers and does not enforce encryption in transit.',
        ],
        [
          'Enable S3 Versioning on the bucket.',
          'Versioning preserves object versions and has no effect on the request protocol.',
        ],
      ],
    ],
    'A deny statement on aws:SecureTransport equals false is the standard way to require HTTPS for S3 requests.',
    [
      'https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html',
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html',
    ],
  ),
  question(
    33,
    'deployment',
    ['cdk', 'fargate', 'ecs-patterns'],
    'A developer wants to use the AWS CDK to create an ECS Fargate service behind an Application Load Balancer, together with the cluster, the VPC, the listener, and the target group, by writing as little code as possible. Which construct should the developer use?',
    [
      ['A'],
      [
        [
          'The ApplicationLoadBalancedFargateService pattern from the aws-ecs-patterns module.',
          'This higher-level construct creates the load balancer, listener, target group, service, and task definition together with sensible defaults.',
        ],
        [
          'CfnService from the L1 library with every property written by hand.',
          'L1 constructs work but they require every resource and property to be defined manually.',
        ],
        [
          'The Lambda Function construct with a container image.',
          'This creates a function and not an ECS service behind an ALB.',
        ],
        [
          'An aws-s3 Bucket construct with a website configuration.',
          'This is a storage resource and not a container service.',
        ],
      ],
    ],
    'CDK L3 pattern constructs bundle several related resources. ECS patterns are a common shortcut for load-balanced container services.',
    [
      'https://docs.aws.amazon.com/cdk/api/v2/docs/aws-cdk-lib.aws_ecs_patterns-readme.html',
      'https://docs.aws.amazon.com/cdk/v2/guide/constructs.html',
    ],
  ),
  question(
    34,
    'troubleshooting',
    ['cloudwatch', 'alarms', 'missing-data'],
    'A CloudWatch alarm watches a custom metric called PaymentFailures that the application publishes only when a failure occurs. Most of the time the alarm is in the INSUFFICIENT_DATA state, and the on-call team wants it to show OK when no failures are published. What should the developer configure?',
    [
      ['C'],
      [
        [
          'Change the statistic to Maximum.',
          'The statistic does not change how periods without data points are evaluated.',
        ],
        [
          'Reduce the alarm period to one second.',
          'Shorter periods produce even more empty periods.',
        ],
        [
          'Set the alarm treat missing data setting to notBreaching.',
          'Periods without data are then treated as within the threshold, so the alarm remains OK.',
        ],
        [
          'Delete the alarm and rely on log reading.',
          'This removes monitoring rather than fixing the configuration.',
        ],
      ],
    ],
    'For sparse metrics, choose how missing data is treated: missing, notBreaching, breaching, or ignore. notBreaching fits event-style failure counts.',
    [
      'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarms-and-missing-data',
    ],
  ),
  question(
    35,
    'development',
    ['dynamodb', 'item-size', 's3'],
    'A product catalog stores JSON documents in DynamoDB. Some documents are about 700 KB because they include long descriptions and embedded specifications, and writes fail with a ValidationException about item size. The application still needs fast lookups by product ID. Which two approaches resolve the problem? (Select TWO.)',
    [
      ['A', 'C'],
      [
        [
          'Store the large payload in S3 and keep only its key and the searchable attributes in the DynamoDB item.',
          'This keeps the item small while retaining a pointer that the application can follow.',
        ],
        [
          'Request a limit increase so that DynamoDB accepts items up to 1 MB.',
          'The maximum item size is 400 KB and it cannot be increased.',
        ],
        [
          'Compress the large attributes, for example with gzip, and store them as binary values when they then fit in the limit.',
          'Compression reduces the stored size, and binary attributes can hold the compressed data.',
        ],
        [
          'Switch the table to on-demand capacity mode.',
          'Capacity mode has no effect on the item size limit.',
        ],
        [
          'Enable a global secondary index on the description attribute.',
          'Indexes do not change the size limit of the base item.',
        ],
      ],
    ],
    'DynamoDB items are limited to 400 KB. Move large blobs to S3 or compress or split the data across multiple items.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-use-s3-too.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ServiceQuotas.html',
    ],
  ),
  question(
    36,
    'security',
    ['api-gateway', 'lambda-authorizer', 'caching'],
    'An API Gateway REST API uses a Lambda REQUEST authorizer that validates a bearer token with a remote service. Every API request invokes the authorizer, which adds latency and cost. Tokens are valid for one hour. How can the team reduce authorizer invocations while keeping authorization?',
    [
      ['D'],
      [
        [
          'Remove the authorizer and add an API key to each client.',
          'API keys identify clients for throttling and they do not validate user tokens.',
        ],
        [
          'Set the authorizer timeout to 0 seconds.',
          'This breaks authorization and does not cache decisions.',
        ],
        [
          'Disable authorization on routes that are used often.',
          'This removes protection from the busiest routes.',
        ],
        [
          'Enable authorizer result caching with a TTL and an identity source such as the Authorization header.',
          'API Gateway reuses the cached policy for matching identity values until the TTL expires, so the function runs less often.',
        ],
      ],
    ],
    'Authorizer caching is keyed by the identity sources. Make sure the returned policy covers every route that the cached identity may call, or use a broader resource ARN.',
    [
      'https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-use-lambda-authorizer.html',
    ],
  ),
  question(
    37,
    'deployment',
    ['ecr', 'tag-immutability', 'ecs'],
    'A team deploys ECS services by referencing the image tag latest. After a developer pushed a different image to the same tag, the replacement tasks ran an unexpected build and the team could not tell which build was running. The team wants reproducible deployments. What should they do?',
    [
      ['B'],
      [
        [
          'Keep the latest tag and restart the tasks more often.',
          'The tag can still point to a different image after each restart.',
        ],
        [
          'Enable tag immutability on the repository and deploy by unique tags or image digests, such as the commit ID.',
          'Immutable tags cannot be reused, and a unique tag or digest always resolves to the same image.',
        ],
        [
          'Delete the repository after every release.',
          'This destroys the artifacts needed for rollback.',
        ],
        [
          'Store the images in a public repository so that anyone can verify them.',
          'Public visibility does not make tags immutable.',
        ],
      ],
    ],
    'Mutable tags make deployments non-reproducible. Use immutable tags or digests so that a task definition revision always refers to a specific image.',
    [
      'https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html',
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html',
    ],
  ),
  question(
    38,
    'troubleshooting',
    ['lambda', 'vpc', 'dynamodb', 'vpc-endpoints'],
    'A Lambda function is attached to private subnets without a NAT gateway so that it can reach an RDS database. The same function also calls DynamoDB, and those calls time out. What is the most cost-effective fix?',
    [
      ['A'],
      [
        [
          'Create a gateway VPC endpoint for DynamoDB and add it to the route tables of the subnets.',
          'A gateway endpoint gives private subnets a route to DynamoDB with no NAT charge.',
        ],
        [
          'Increase the function timeout to 15 minutes.',
          'A longer timeout waits longer for a connection that has no network path.',
        ],
        [
          'Remove the function from the VPC and delete the RDS connection.',
          'This breaks access to the database.',
        ],
        [
          'Create an internet gateway and attach it to the private subnets.',
          'Lambda functions in a VPC do not get public IP addresses, so an internet gateway alone does not provide access.',
        ],
      ],
    ],
    'A function in a VPC needs a network path to every service that it calls. Gateway endpoints exist for DynamoDB and S3, and interface endpoints cover many other services.',
    [
      'https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-ddb.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html',
    ],
  ),
  question(
    39,
    'development',
    ['eventbridge', 'input-transformer'],
    'An EventBridge rule sends order events to a Lambda function, but a legacy target expects a small JSON document with only the fields orderId and customerEmail. The team does not want to change the event producer or write a transformation function. What should they use?',
    [
      ['C'],
      [
        [
          'A dead-letter queue on the target.',
          'A dead-letter queue stores undeliverable events and does not change their shape.',
        ],
        [
          'An event archive on the bus.',
          'Archives store events for replay and do not transform them.',
        ],
        [
          'An input transformer on the rule target that maps fields from the event to a new JSON template.',
          'Input transformers extract values with JSON paths and build the payload that the target receives.',
        ],
        [
          'A schema registry discovery job.',
          'Schema discovery documents event structure and does not rewrite events.',
        ],
      ],
    ],
    'Target input can be the full event, a part of the event, a constant, or a transformed template. This removes the need for glue code between bus and target.',
    ['https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-transform-target-input.html'],
  ),
  question(
    40,
    'security',
    ['iam', 'permissions-boundary'],
    'A platform team lets application developers create IAM roles for their own Lambda functions. The platform team must make sure that no developer-created role can ever have more permissions than a defined set, even if the developer attaches AdministratorAccess to it. Which IAM feature should be used?',
    [
      ['D'],
      [
        [
          'A resource-based policy on each role.',
          'Resource policies do not cap the permissions that a role can use.',
        ],
        [
          'An inline policy that allows iam:*.',
          'This grants more power and does not create a ceiling.',
        ],
        [
          'IAM Access Analyzer unused access findings only.',
          'Findings are reports and do not prevent over-permissioned roles.',
        ],
        [
          'Permissions boundaries that are required on any role the developers create, enforced through a condition on iam:CreateRole.',
          'A permissions boundary sets the maximum permissions of a role, so broader attached policies are ignored beyond the boundary.',
        ],
      ],
    ],
    'Permissions boundaries delegate role creation safely. The effective permissions are the intersection of the identity policies and the boundary.',
    ['https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html'],
  ),
  question(
    41,
    'deployment',
    ['fargate', 'efs', 'task-definition', 'cloudwatch-logs'],
    'A Fargate task definition for a content-processing service must mount a shared persistent file system that several tasks read and write at the same time, and the container output must be available in CloudWatch Logs. Which two settings are required in the task definition? (Select TWO.)',
    [
      ['B', 'D'],
      [
        [
          'A host path bind mount to a path on the underlying Fargate instance.',
          'Fargate tasks do not offer persistent host paths that are shared across tasks.',
        ],
        [
          'An Amazon EFS volume definition, with a mount point in the container definition that refers to it.',
          'EFS provides a shared network file system that Fargate tasks can mount.',
        ],
        [
          'An S3 bucket named as a volume in the container mount points.',
          'S3 buckets cannot be mounted as a volume in an ECS task definition.',
        ],
        [
          'A log configuration that uses the awslogs driver with a log group and Region.',
          'The awslogs driver sends the stdout and stderr streams of the container to CloudWatch Logs.',
        ],
        [
          'The CloudWatch agent installed on the Fargate host operating system.',
          'You cannot access or install software on Fargate hosts.',
        ],
      ],
    ],
    'Fargate supports EFS volumes for shared persistent storage, and the awslogs log driver for application logs. Remember that the execution role needs permissions to create log streams.',
    [
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/efs-volumes.html',
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_awslogs.html',
    ],
  ),
  question(
    42,
    'development',
    ['dynamodb', 'gsi', 'consistency'],
    'An application writes an item to a DynamoDB table and immediately queries a global secondary index by using ConsistentRead set to true to find the new item. The call fails with a validation error. What explains this behavior and what should the developer do?',
    [
      ['A'],
      [
        [
          'Global secondary indexes support only eventually consistent reads, so query the base table for strongly consistent reads or tolerate a short delay.',
          'GSIs are updated asynchronously, so strongly consistent reads are not available on them.',
        ],
        [
          'Strongly consistent reads require DynamoDB Accelerator in front of every index.',
          'DAX passes strongly consistent reads through to DynamoDB and does not create them.',
        ],
        [
          'ConsistentRead is available only for Scan operations.',
          'Query on the base table and on local secondary indexes supports consistent reads.',
        ],
        [
          'The table needs to be converted to on-demand capacity mode first.',
          'Capacity mode does not influence read consistency.',
        ],
      ],
    ],
    'Strong consistency is available on the base table and local secondary indexes, but not on global secondary indexes or streams-based reads.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html',
    ],
  ),
  question(
    43,
    'development',
    ['sqs', 'fifo', 'message-group-id'],
    'An order-processing system must process events for each customer in the order that they were sent, but events for different customers can be processed in parallel. The team plans to use Amazon SQS. How should the developer configure it?',
    [
      ['B'],
      [
        [
          'A standard queue with a visibility timeout of zero.',
          'Standard queues provide best-effort ordering and a zero visibility timeout causes duplicate processing.',
        ],
        [
          'A FIFO queue where the customer ID is used as the message group ID.',
          'FIFO preserves order within a message group and allows different groups to be processed concurrently.',
        ],
        [
          'A FIFO queue where every message uses the same message group ID.',
          'This serializes all messages and removes the parallelism across customers.',
        ],
        [
          'A standard queue and a delay of 15 minutes on all messages.',
          'Delays do not guarantee ordering.',
        ],
      ],
    ],
    'FIFO queues order messages within each message group. Choose a group key such as customer ID to balance ordering and throughput.',
    [
      'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagegroupid-property.html',
      'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues.html',
    ],
  ),
  question(
    44,
    'security',
    ['eks-basics', 'pod-identity', 'irsa', 'iam'],
    'Pods in an Amazon EKS cluster must call DynamoDB. The security team does not want the pods to use the permissions of the worker node role because that would give every pod on the node the same access. Which approach provides least-privilege AWS permissions per workload?',
    [
      ['C'],
      [
        [
          'Attach DynamoDB full access to the node instance role.',
          'All pods on the node would share this broad access.',
        ],
        [
          'Store an IAM user access key in a Kubernetes ConfigMap.',
          'ConfigMaps are not encrypted secrets and long-lived keys are risky.',
        ],
        [
          'Associate an IAM role with the Kubernetes service account used by the pods, by using EKS Pod Identity or IAM roles for service accounts.',
          'The pods that use the service account receive temporary credentials for that role only.',
        ],
        [
          'Open the DynamoDB table to the cluster security group.',
          'DynamoDB authorization is not based on security groups.',
        ],
      ],
    ],
    'EKS Pod Identity and IAM roles for service accounts both give pod-level IAM permissions. They avoid sharing the node role among all workloads.',
    [
      'https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html',
      'https://docs.aws.amazon.com/eks/latest/userguide/iam-roles-for-service-accounts.html',
    ],
  ),
];
