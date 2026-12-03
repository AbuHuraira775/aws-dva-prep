import { question } from './dva-c03-exam-2-question';

export const dvaC03Exam2Part3 = [
  question(
    45,
    'development',
    ['dynamodb', 'single-table-design', 'begins-with'],
    'A single DynamoDB table stores a customer profile item and all of that customer orders under the same partition key CUSTOMER#123. The profile item has the sort key PROFILE, and each order item has a sort key that starts with ORDER# followed by a date. The application needs the profile and the orders in a single request. What should the developer do?',
    [
      ['A'],
      [
        [
          'Run one Query on the partition key CUSTOMER#123 without a sort key condition, and sort the items in the application.',
          'A Query on the partition key returns the profile and every order item together in one call.',
        ],
        [
          'Call GetItem twice and merge the results.',
          'Two requests are not needed because the items share a partition key.',
        ],
        [
          'Run a Scan with a filter on the attribute customerId.',
          'A Scan reads the whole table and consumes far more capacity.',
        ],
        [
          'Create a global secondary index for each entity type and query all of them.',
          'This adds cost and complexity without solving the single-request requirement better than the base key.',
        ],
      ],
    ],
    'Single-table design groups related entities under one partition key so that one Query can fetch the whole item collection. Use begins_with on the sort key to fetch a subset.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-modeling-nosql.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-relational-modeling.html',
    ],
  ),
  question(
    46,
    'security',
    ['appconfig', 'iam', 'lambda'],
    'A Lambda function reads configuration directly from AppConfig by using the AWS SDK data plane API instead of the extension. The calls return AccessDeniedException. Which IAM actions should be allowed on the execution role for the configuration resources?',
    [
      ['D'],
      [
        [
          'appconfig:CreateApplication and appconfig:DeleteApplication.',
          'These are management actions and a function that only reads configuration does not need them.',
        ],
        [
          's3:GetObject on the configuration bucket.',
          'AppConfig access is not authorized through S3 permissions.',
        ],
        [
          'ssm:GetParameter on all parameters.',
          'The configuration is in AppConfig and not in Parameter Store.',
        ],
        [
          'appconfig:StartConfigurationSession and appconfig:GetLatestConfiguration.',
          'These data plane actions let a client start a session and fetch the latest configuration.',
        ],
      ],
    ],
    'Reading AppConfig data requires StartConfigurationSession and GetLatestConfiguration permissions on the relevant application, environment, and profile. The extension performs the same calls on behalf of the function.',
    [
      'https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-retrieving-the-configuration.html',
      'https://docs.aws.amazon.com/appconfig/latest/APIReference/API_appconfigdata_StartConfigurationSession.html',
    ],
  ),
  question(
    47,
    'deployment',
    ['ecs', 'application-auto-scaling', 'sqs', 'custom-metrics'],
    'An ECS service on Fargate runs workers that process messages from an SQS queue. The team wants the number of tasks to follow the queue backlog so that each task handles about 20 visible messages. Which two actions implement this? (Select TWO.)',
    [
      ['A', 'C'],
      [
        [
          'Register the ECS service desired count as a scalable target with Application Auto Scaling, with minimum and maximum capacity.',
          'Application Auto Scaling is the service that changes the desired count of an ECS service.',
        ],
        [
          'Attach an EC2 Auto Scaling group to the Fargate service.',
          'Fargate does not use EC2 Auto Scaling groups.',
        ],
        [
          'Create a target tracking scaling policy on a backlog-per-task custom metric, calculated as visible messages divided by running tasks.',
          'Target tracking adjusts capacity to keep the metric near the target value of 20.',
        ],
        [
          'Scale on the CPU of the load balancer.',
          'The workers have no load balancer, and CPU does not reflect queue depth.',
        ],
        [
          'Run a nightly scheduled action that sets a fixed task count.',
          'A fixed schedule does not react to changing backlog.',
        ],
      ],
    ],
    'Queue workers should scale on backlog per task rather than CPU alone. Publish the ratio as a custom metric and use target tracking.',
    [
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html',
      'https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-target-tracking.html',
    ],
  ),
  question(
    48,
    'troubleshooting',
    ['cloudwatch', 'container-insights', 'ecs'],
    'The operations team needs CPU, memory, network, and storage metrics for each ECS task and service, plus performance logs, without installing a monitoring agent on hosts. The workloads run on Fargate. What should they enable?',
    [
      ['B'],
      [
        [
          'AWS CloudTrail data events for ECS.',
          'CloudTrail records API activity and does not provide resource utilization metrics.',
        ],
        [
          'CloudWatch Container Insights for the ECS cluster.',
          'Container Insights collects and aggregates metrics and logs from containerized workloads, including Fargate.',
        ],
        ['VPC Flow Logs on the cluster subnets.', 'Flow logs capture network metadata only.'],
        [
          'AWS Config rules for ECS task definitions.',
          'Config evaluates resource configuration and not runtime performance.',
        ],
      ],
    ],
    'Container Insights is a cluster-level setting that provides ready-made dashboards for CPU, memory, and other metrics at the cluster, service, and task level.',
    [
      'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContainerInsights.html',
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cloudwatch-container-insights.html',
    ],
  ),
  question(
    49,
    'development',
    ['eventbridge', 'api-destinations', 'connections'],
    'When a subscription is canceled, the application publishes an event, and the event must be sent to a third-party HTTPS API that requires an API key header. The team wants EventBridge to manage the credential and retry delivery, with no custom Lambda function. What should they configure?',
    [
      ['C'],
      [
        [
          'A rule target that calls an SNS topic with an HTTP subscription and the key in the URL.',
          'This exposes the key in the URL and does not store the credential securely.',
        ],
        [
          'A scheduled rule that invokes the API every minute.',
          'A schedule does not carry the event data.',
        ],
        [
          'An EventBridge API destination with a connection that stores the API key authorization.',
          'API destinations let a rule call an HTTPS endpoint, and the connection holds the credentials in a managed secret.',
        ],
        [
          'A rule target that sends the event to the CloudWatch Logs group of the third party.',
          'The third party does not receive data through your log group.',
        ],
      ],
    ],
    'API destinations are HTTPS targets for EventBridge. A connection stores the authorization method and secrets, and invocation rate limits and retries are configurable.',
    [
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-api-destinations.html',
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-target-connection.html',
    ],
  ),
  question(
    50,
    'security',
    ['sts', 'external-id', 'cross-account'],
    'A SaaS vendor needs to read billing data in a customer AWS account by assuming an IAM role. The customer wants to protect against the confused deputy problem, so that another vendor customer cannot trick the vendor into using the role. Which control should be added to the trust policy of the role?',
    [
      ['B'],
      [
        [
          'A condition that requires the aws:CurrentTime key to be before midnight.',
          'A time condition does not identify which vendor customer the request is for.',
        ],
        [
          'A condition on sts:ExternalId that requires a unique value that the vendor has to supply when it assumes the role.',
          'The external ID is a shared identifier that the vendor must present, which prevents using the role on behalf of someone else.',
        ],
        ['A wildcard principal with no conditions.', 'Anyone could then try to assume the role.'],
        [
          'An IAM user with a password for the vendor.',
          'This uses long-lived credentials and does not address the confused deputy problem.',
        ],
      ],
    ],
    'For third-party access, create a role with the vendor account as the trusted principal and require a unique ExternalId in the trust policy.',
    [
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-user_externalid.html',
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html',
    ],
  ),
  question(
    51,
    'deployment',
    ['ecr', 'codebuild', 'docker'],
    'A CodeBuild project builds a Docker image and pushes it to a private ECR repository, but the docker push command fails with no basic auth credentials. What should be added to the build commands?',
    [
      ['A'],
      [
        [
          'A step that runs aws ecr get-login-password and pipes the result into docker login for the registry URL, and ecr:BatchCheckLayerAvailability, PutImage, and related push permissions on the build role.',
          'Docker needs a short-lived registry token from ECR, and the build role must be allowed to push.',
        ],
        [
          'A step that changes the ECR repository to public.',
          'Making the repository public is unnecessary and changes the security posture.',
        ],
        [
          'A step that sets the AWS_REGION to us-east-1 in every case.',
          'The region must match the registry, and it does not supply a credential.',
        ],
        ['A step that deletes the Dockerfile.', 'The image would not build.'],
      ],
    ],
    'Docker authenticates to ECR with a token valid for 12 hours that is obtained from get-login-password. The build role also needs ECR push permissions.',
    [
      'https://docs.aws.amazon.com/AmazonECR/latest/userguide/registry_auth.html',
      'https://docs.aws.amazon.com/codebuild/latest/userguide/sample-docker.html',
    ],
  ),
  question(
    52,
    'troubleshooting',
    ['lambda', 'dynamodb-streams', 'event-source-mapping'],
    'A Lambda function consumes a DynamoDB stream. The IteratorAge metric keeps growing, and the logs show that the function fails repeatedly on the same record, so newer records are not processed. What should the developer configure on the event source mapping?',
    [
      ['D'],
      [
        [
          'A higher reserved concurrency for the table.',
          'Tables do not have reserved concurrency, and the problem is a record that keeps failing.',
        ],
        [
          'A larger batch window of 12 hours.',
          'This delays delivery and does not remove the failing record.',
        ],
        [
          'Disable the stream and re-enable it.',
          'Doing so creates a new stream view and may lose records.',
        ],
        [
          'A maximum retry attempts or record age limit, bisect batch on function error, and an on-failure destination.',
          'These settings isolate or discard a poison record after limited retries and capture its details for later review.',
        ],
      ],
    ],
    'A stream shard is processed in order, so a failing record blocks later ones until it succeeds or expires. Configure retry limits, batch bisecting, and an on-failure destination.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html#services-dynamodb-errors',
      'https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventsourcemapping.html',
    ],
  ),
  question(
    53,
    'development',
    ['dynamodb', 'update-expression', 'atomic-counter'],
    'An inventory service sells limited stock. Many requests decrement the stock attribute of the same DynamoDB item at the same time, and the stock must never go below zero. Which two techniques should the developer combine? (Select TWO.)',
    [
      ['A', 'D'],
      [
        [
          'Use an UpdateItem with an update expression that decrements the attribute by the requested quantity.',
          'An update expression is applied atomically on the server and avoids a read-modify-write race.',
        ],
        [
          'Read the item, subtract in the application, and write the new value with PutItem.',
          'Two requests can read the same value and one decrement is lost.',
        ],
        [
          'Use a Scan before each update to double check the stock.',
          'A Scan does not prevent races and costs more capacity.',
        ],
        [
          'Add a ConditionExpression that requires the current stock to be greater than or equal to the requested quantity.',
          'The condition is evaluated atomically with the update, so oversell attempts fail with ConditionalCheckFailedException.',
        ],
        [
          'Enable DynamoDB Streams to correct negative values later.',
          'Correcting afterwards allows overselling in the meantime.',
        ],
      ],
    ],
    'Combine server-side atomic updates with condition expressions for counters and inventory. Avoid read-modify-write cycles in application code.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.UpdateExpressions.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html#WorkingWithItems.AtomicCounters',
    ],
  ),
  question(
    54,
    'security',
    ['cloudfront', 's3', 'origin-access-control'],
    'A static website is stored in an S3 bucket and served through Amazon CloudFront. The security team requires that users can reach the content only through CloudFront and that direct S3 URLs are denied. What is the recommended configuration?',
    [
      ['C'],
      [
        [
          'Make the bucket public and rely on the CloudFront cache.',
          'Anyone can read the bucket directly in this case.',
        ],
        [
          'Create an IAM user for CloudFront and put its keys in the distribution.',
          'CloudFront does not use IAM user keys for S3 origins.',
        ],
        [
          'Use an origin access control for the S3 origin and a bucket policy that allows only the CloudFront distribution service principal with a SourceArn condition.',
          'OAC signs requests to S3, and the bucket policy limits access to that specific distribution.',
        ],
        [
          'Turn off S3 Block Public Access and add a robots.txt file.',
          'A robots file is not an access control.',
        ],
      ],
    ],
    'Origin access control is the recommended method for private S3 origins. The bucket policy trusts the CloudFront service principal for a specific distribution.',
    [
      'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html',
    ],
  ),
  question(
    55,
    'deployment',
    ['sam', 'x-ray', 'api-gateway', 'lambda'],
    'A SAM template defines an API Gateway REST API and several Lambda functions. The team wants end-to-end X-Ray traces that cover both the API stage and each function, using the least configuration. Which two settings should they add? (Select TWO.)',
    [
      ['B', 'D'],
      [
        [
          'Install the X-Ray daemon process inside every Lambda function package.',
          'Lambda provides the tracing integration and a daemon is not installed by the developer.',
        ],
        [
          'Set Tracing to Active for the functions, for example in the Globals section.',
          'Active tracing makes Lambda send trace data to X-Ray, and SAM adds the required permissions.',
        ],
        [
          'Create a CloudWatch dashboard widget for X-Ray.',
          'A dashboard shows data but it does not enable trace collection.',
        ],
        [
          'Set TracingEnabled to true on the API resource or stage.',
          'This turns on X-Ray tracing for the API Gateway stage so that the request entering the API is part of the trace.',
        ],
        [
          'Open port 2000 on the Lambda security group.',
          'Lambda tracing does not use a customer-opened port.',
        ],
      ],
    ],
    'In SAM, function tracing is Active and API tracing is TracingEnabled. Instrumenting SDK clients adds downstream subsegments to the trace.',
    [
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-property-function-functionconfiguration.html',
      'https://docs.aws.amazon.com/xray/latest/devguide/xray-services-apigateway.html',
    ],
  ),
  question(
    56,
    'troubleshooting',
    ['api-gateway', 'lambda', 'timeout', 'asynchronous'],
    'A REST API in Amazon API Gateway proxies to a Lambda function that generates reports in about 45 seconds. Clients receive 504 Gateway Timeout responses even though the function eventually finishes. Which change fits the default integration limits?',
    [
      ['C'],
      [
        [
          'Increase the memory of the function to 10 GB and keep the design.',
          'More memory may reduce duration but it does not guarantee the work finishes inside the default integration timeout.',
        ],
        [
          'Add a second stage that uses the same function.',
          'A new stage does not change the integration timeout.',
        ],
        [
          'Return an immediate response such as 202 with a job ID, process the report asynchronously through SQS or Step Functions, and let the client poll or receive a callback.',
          'An asynchronous pattern is not bound by the API integration timeout of about 29 seconds.',
        ],
        [
          'Set the function timeout to 15 minutes only.',
          'The API integration timeout still ends the client request first, so the client sees an error.',
        ],
      ],
    ],
    'API Gateway REST APIs have an integration timeout that is 29 seconds by default. Long-running work should be decoupled from the request-response cycle.',
    [
      'https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html',
      'https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html',
    ],
  ),
  question(
    57,
    'development',
    ['sqs', 'long-polling', 'fargate'],
    'A containerized worker on Fargate polls an SQS queue in a tight loop with ReceiveMessage. The queue is empty most of the time, and the team sees a large number of empty receives and a high request charge. What should the developer change?',
    [
      ['A'],
      [
        [
          'Use long polling by setting WaitTimeSeconds to a value up to 20 on ReceiveMessage or on the queue.',
          'Long polling waits for messages to arrive, which reduces the number of empty responses and requests.',
        ],
        [
          'Set the visibility timeout to zero.',
          'This makes messages immediately visible again and increases duplicate work.',
        ],
        ['Delete the dead-letter queue.', 'A dead-letter queue is unrelated to polling frequency.'],
        [
          'Poll with a smaller MaxNumberOfMessages value.',
          'Fewer messages per request means more requests for the same work.',
        ],
      ],
    ],
    'Long polling is almost always preferable to short polling. It reduces cost and also returns messages from all servers of the queue more reliably.',
    [
      'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-short-and-long-polling.html',
    ],
  ),
  question(
    58,
    'security',
    ['secrets-manager', 'replication', 'disaster-recovery'],
    'An application runs in two Regions for disaster recovery. It reads a database credential from Secrets Manager in the primary Region. During a failover test, the standby Region cannot read the secret because it does not exist there. The team wants the secret kept in sync in both Regions with no custom code. What should they do?',
    [
      ['D'],
      [
        [
          'Copy the secret value into a Lambda environment variable in each Region.',
          'This stores the credential in configuration and does not keep rotated values in sync.',
        ],
        [
          'Create a second secret by hand in the standby Region and update it monthly.',
          'Manual copies can drift, particularly if the primary secret rotates.',
        ],
        [
          'Call the primary Region GetSecretValue API from the standby Region at all times.',
          'This makes the standby depend on the primary Region during a failover.',
        ],
        [
          'Configure multi-Region secret replication to the standby Region.',
          'Replica secrets are kept in sync with the primary, including rotated values, and can be read locally.',
        ],
      ],
    ],
    'Secrets Manager can replicate a secret to other Regions. A replica can be read in its Region, which supports disaster recovery designs.',
    ['https://docs.aws.amazon.com/secretsmanager/latest/userguide/replicate-secrets.html'],
  ),
  question(
    59,
    'deployment',
    ['codepipeline', 'ecs', 'imagedefinitions'],
    'A CodePipeline pipeline builds a container image and must deploy it to an existing ECS service with the standard ECS deploy action. The deploy stage fails because it cannot find the new image details. What should the build stage produce?',
    [
      ['B'],
      [
        ['A Terraform state file.', 'The ECS deploy action does not read Terraform state files.'],
        [
          'An imagedefinitions.json file that maps each container name to the new image URI, exported as a build artifact.',
          'The standard ECS action reads this file to update the container image in the task definition and the service.',
        ],
        [
          'A zipped copy of the ECR repository.',
          'The action uses an image URI and does not need a copy of the repository.',
        ],
        ['A CloudWatch dashboard JSON.', 'Dashboards are not an input to ECS deployments.'],
      ],
    ],
    'The ECS standard deploy action uses imagedefinitions.json, and the blue/green action uses an AppSpec and task definition file. Output them as artifacts from CodeBuild.',
    [
      'https://docs.aws.amazon.com/codepipeline/latest/userguide/file-reference.html#pipelines-create-image-definitions',
      'https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-ECS.html',
    ],
  ),
  question(
    60,
    'troubleshooting',
    ['elb', 'ecs', 'keep-alive', '502'],
    'Clients occasionally receive 502 Bad Gateway responses from an Application Load Balancer in front of a containerized web app on Fargate. The app server closes idle keep-alive connections after 5 seconds, while the ALB idle timeout is 60 seconds. What is the right fix?',
    [
      ['A'],
      [
        [
          'Make the keep-alive timeout of the application server longer than the idle timeout of the load balancer.',
          'If the target closes a connection that the ALB still considers open, the next request fails, so the target timeout must exceed the ALB timeout.',
        ],
        [
          'Reduce the ALB idle timeout to 1 second.',
          'This makes the mismatch worse in the other direction and breaks long requests.',
        ],
        [
          'Move the tasks to a different Availability Zone.',
          'The cause is a timeout mismatch and not a zone issue.',
        ],
        [
          'Disable HTTP keep-alive at the client only.',
          'This does not change the connection between the ALB and its target.',
        ],
      ],
    ],
    'A common cause of intermittent 502 errors is a backend that closes connections before the load balancer does. Align the timeouts so that the target closes later.',
    [
      'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html',
      'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html#connection-idle-timeout',
    ],
  ),
  question(
    61,
    'development',
    ['dynamodb', 'dax', 'caching'],
    'A product detail page reads the same popular DynamoDB items millions of times per hour. The team wants microsecond read latency for these eventually consistent reads and prefers minimal application changes. What should they use?',
    [
      ['C'],
      [
        [
          'A global secondary index on every attribute.',
          'Indexes do not cache data and do not deliver microsecond latency.',
        ],
        [
          'Strongly consistent reads on the base table.',
          'Strongly consistent reads cost more and do not lower latency to microseconds.',
        ],
        [
          'Amazon DynamoDB Accelerator (DAX), by pointing the DynamoDB client to the DAX cluster endpoint.',
          'DAX is an API-compatible in-memory cache for DynamoDB that serves cached reads in microseconds.',
        ],
        [
          'A Lambda function that writes each item to a local file.',
          'Local files are not shared or consistent across invocations.',
        ],
      ],
    ],
    'DAX fits read-heavy workloads with repeated reads of the same keys. It uses the same API, so code changes are small, and strongly consistent reads pass through to the table.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.concepts.html',
    ],
  ),
  question(
    62,
    'security',
    ['ecr', 'inspector', 'eventbridge', 'sns'],
    'The security team wants to be notified through Amazon SNS whenever a container image that is pushed to ECR has a critical vulnerability, with no polling code. Enhanced scanning is turned on for the registry. Which design should they use?',
    [
      ['D'],
      [
        [
          'A cron job on an EC2 instance that lists all images every hour.',
          'This uses polling and adds an instance to maintain.',
        ],
        [
          'A CloudWatch alarm on the number of images in the repository.',
          'The image count does not reveal vulnerabilities.',
        ],
        [
          'An S3 event notification on the ECR bucket.',
          'ECR does not expose a customer S3 bucket.',
        ],
        [
          'An EventBridge rule that matches the image scan or Amazon Inspector finding events with critical severity, and an SNS topic as the target.',
          'ECR and Inspector publish scan results as events, so a rule can route matching events directly to SNS.',
        ],
      ],
    ],
    'Scan results are available as EventBridge events. A rule with a severity filter routes only the findings that matter to a notification target.',
    [
      'https://docs.aws.amazon.com/AmazonECR/latest/userguide/ecr-eventbridge.html',
      'https://docs.aws.amazon.com/inspector/latest/user/eventbridge-integration.html',
    ],
  ),
  question(
    63,
    'deployment',
    ['fargate', 'fargate-spot', 'capacity-providers'],
    'A batch processing ECS service on Fargate can tolerate interruptions, and the team wants to reduce compute costs. They also want the container to finish its current work item when it is interrupted. Which approach should they use?',
    [
      ['B'],
      [
        [
          'Use the Fargate capacity provider only, and disable the stop timeout.',
          'Standard Fargate is more expensive, and disabling the stop timeout gives the container no time to finish.',
        ],
        [
          'Use the FARGATE_SPOT capacity provider, handle the SIGTERM signal in the container, and set a stop timeout that gives it time to finish.',
          'Fargate Spot offers a discount for interruptible work, and tasks receive SIGTERM before they are stopped.',
        ],
        [
          'Use a single Spot Fleet request managed by the developer.',
          'Fargate does not use customer-managed Spot Fleet requests.',
        ],
        [
          'Use larger tasks so that interruption cannot happen.',
          'Task size does not prevent Spot capacity from being reclaimed.',
        ],
      ],
    ],
    'FARGATE_SPOT can be reclaimed with a two-minute warning, which is sent to the task as a SIGTERM. Applications should shut down gracefully and use idempotent processing.',
    ['https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-capacity-providers.html'],
  ),
  question(
    64,
    'development',
    ['eventbridge', 'archive', 'replay'],
    'A consumer of an EventBridge custom bus had a bug and dropped the events of the last 6 hours. The team fixed the bug and wants to reprocess exactly those events through the same rules. An archive was created on the bus last week. What should the developer do?',
    [
      ['A'],
      [
        [
          'Start a replay of the archive for the 6-hour time window, with the rule as the destination.',
          'Replay sends archived events back to the bus for the selected window so that the rules process them again.',
        ],
        [
          'Ask the producer to resend all events from the start of the month.',
          'This is slow, may duplicate more data than needed, and depends on the producer.',
        ],
        ['Re-create the event bus and hope that it keeps old events.', 'A new bus has no history.'],
        ['Enable DynamoDB Streams on the bus.', 'Event buses are not DynamoDB tables.'],
      ],
    ],
    'EventBridge archives store events that match a pattern, and replays republish them for a time range. Make consumers idempotent because replayed events can be seen again.',
    [
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-archive.html',
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-replay-archived-event.html',
    ],
  ),
  question(
    65,
    'development',
    ['dynamodb', 'capacity-modes', 'on-demand'],
    'A startup launches a new feature backed by a DynamoDB table. Traffic is unknown, spikes without warning, and sometimes drops to near zero. The team does not want to manage capacity or tune auto scaling. Which capacity mode should they choose?',
    [
      ['C'],
      [
        [
          'Provisioned mode with a fixed high number of units.',
          'This wastes money when traffic is low and still throttles above the fixed level.',
        ],
        [
          'Provisioned mode with a very low number of units and no scaling.',
          'Spikes would be throttled.',
        ],
        [
          'On-demand capacity mode.',
          'On-demand accommodates unpredictable workloads and charges per request, with no capacity planning.',
        ],
        [
          'Reserved capacity with a three-year term.',
          'Reserved capacity is a pricing commitment for provisioned throughput and suits steady, predictable use.',
        ],
      ],
    ],
    'On-demand mode suits new, spiky, or unpredictable workloads. Provisioned mode with auto scaling is often cheaper for steady, predictable traffic.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html',
    ],
  ),
];
