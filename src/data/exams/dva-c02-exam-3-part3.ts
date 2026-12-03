import type { Exam3Item } from './dva-c02-exam-3';

export const exam3Part3: Exam3Item[] = [
  [
    45,
    'development',
    ['dynamodb'],
    'DynamoDB stores 30 KB user profiles that change a few times per hour. A navigation service frequently needs just three attributes from the projected profile list, and eventual consistency is acceptable. It queries by an existing, well-distributed partition key and can use the same key on a new index. Which design lowers read capacity consumption without a separate synchronization worker?',
    ['D'],
    [
      [
        'Add ProjectionExpression for the three attributes to the existing base-table Query.',
        'ProjectionExpression reduces bytes returned, not the read units based on the size of the base-table items read.',
      ],
      [
        'Use a GSI with projection type ALL and return only the three attributes.',
        'The index items still contain the full profiles, so requesting fewer fields does not avoid reading large index items.',
      ],
      [
        'Create a separate compact table and keep it current through DynamoDB Streams and Lambda.',
        'This can lower reads but needs a synchronization worker, delivery handling, and another table.',
      ],
      [
        'Create a GSI with the required key and an INCLUDE projection for the small attributes, and query it eventually consistently.',
        'DynamoDB measures an index read using index item sizes. The index maintains its compact projection automatically when the table changes.',
      ],
    ],
    'Response projection and index projection solve different problems. A compact GSI can reduce units for frequent list reads at the cost of index storage and writes.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ProjectionExpressions.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html',
    ],
  ],
  [
    46,
    'security',
    ['api-gateway', 'lambda', 'iam'],
    'A REST API uses a cached REQUEST Lambda authorizer. A user calls GET /inventory and gets an Allow policy limited to that method ARN. The same bearer token then gets an unexpected 403 on POST /reservations even though the user is authorized for it. Most traffic hits the same method repeatedly. Which fix keeps useful caching without widening the authorizer’s grants?',
    ['B'],
    [
      [
        'Change the cached policy to allow all methods for any authenticated user.',
        'That would remove the observed 403 by granting methods that some users must not be allowed to invoke.',
      ],
      [
        'Include the route resource path and HTTP method context in the cache identity sources along with the bearer token.',
        'This scopes cached policies to the token and method resource; repeated requests for that scope can reuse the narrow policy.',
      ],
      [
        'Decrease the cache TTL to a few seconds while keeping the token as the only cache key.',
        'Calls within that period can still reuse a cached policy for an unrelated method.',
      ],
      [
        'Add an API key to the usage plan for that user and retain the same cache configuration.',
        'An API key identifies API usage but does not expand the authorization policy returned by the Lambda authorizer.',
      ],
    ],
    'A cached policy must cover everything sharing its cache key. For a method-specific policy, use identity sources that distinguish the method and resource; include any finer-grained identity context if decisions differ within a route.',
    [
      'https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-use-lambda-authorizer.html',
    ],
  ],
  [
    47,
    'deployment',
    ['ecs', 'elb', 'codedeploy'],
    'An ECS service uses the CodeDeploy blue/green deployment controller behind an Application Load Balancer. A private QA runner must exercise the replacement task set before any production traffic moves. Both task sets need distinct target groups, and the production listener must keep targeting the old tasks during this check. Which configuration is appropriate?',
    ['C'],
    [
      [
        'Route the production listener to both target groups before starting QA.',
        'That exposes replacement tasks to production before validation.',
      ],
      [
        'Have QA call a task IP chosen from the replacement task set and configure only one target group.',
        'The deployment requires two target groups, and a task-IP check does not exercise the load-balanced validation path.',
      ],
      [
        'Configure a separate restricted test listener on the same ALB and validate the replacement via AfterAllowTestTraffic before production traffic shifting.',
        'The test listener can route to the replacement target group while production still reaches the original tasks. A failing lifecycle validation can stop the deployment.',
      ],
      [
        'Run the validation in AfterAllowTraffic, with no test listener.',
        'At this hook, production traffic has already moved to the replacement, which violates the release gate.',
      ],
    ],
    'Test and production listeners serve different traffic at different deployment stages. Run the test once the green test route is ready but before the production route shifts.',
    [
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-bluegreen.html',
      'https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html',
    ],
  ],
  [
    48,
    'troubleshooting',
    ['cloudwatch', 'api-gateway'],
    'A tenant-scoped bug affects a few requests a day. Structured CloudWatch Logs already include tenant IDs and route names. Support needs to search a specific tenant over the last hour, while operations needs a low-cost alarm on failures for a small fixed set of critical routes. There are 100,000 tenants. Which two changes satisfy these distinct needs? (Select TWO.)',
    ['A', 'E'],
    [
      [
        'Use Logs Insights to query tenantId in the selected log groups over the shortest useful time window.',
        'The detailed ID remains available for targeted investigation without creating a metric time series per tenant. A bounded query limits scanning.',
      ],
      [
        'Emit a custom metric dimensioned by tenantId, requestId, and route for every request.',
        'Each distinct dimension combination forms a separate time series. Request IDs and tenant IDs cause very high cardinality and cost.',
      ],
      [
        'Put a CloudWatch alarm directly on each unique tenant ID found in the logs.',
        'Per-tenant alarms do not provide the desired bounded route monitoring and require substantial ongoing management.',
      ],
      [
        'Drop tenantId from logs and add it only as a dashboard title.',
        'A dashboard label cannot recover the request-to-tenant correlation needed for incident investigations.',
      ],
      [
        'Publish error count and request count metrics with bounded route identifiers as dimensions, and alarm on each critical route’s error signal.',
        'A fixed route vocabulary bounds the number of custom metric time series while preserving the required alarm breakdown.',
      ],
    ],
    'Keep high-cardinality detail in logs and reserve metric dimensions for bounded operational groupings. This preserves diagnostic depth without pricing every tenant as its own metric.',
    [
      'https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html',
      'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html',
    ],
  ],
  [
    49,
    'development',
    ['lambda', 'sqs', 'eventbridge'],
    'An EventBridge rule targets Lambda asynchronously. The producer’s audit shows that EventBridge delivered the events and Lambda accepted them, but the handler later throws through its last async retry. Operations needs failed execution context without adding error handling to every code path. Where should it capture the failures?',
    ['D'],
    [
      [
        'Use only the EventBridge rule target DLQ.',
        'The EventBridge DLQ catches bus-to-target delivery failures. An accepted async invoke can fail later inside Lambda without reaching that DLQ.',
      ],
      [
        'Set MaximumRetryAttempts only on the EventBridge target.',
        'That limits delivery attempts to Lambda, not processing attempts made from Lambda’s asynchronous invocation queue.',
      ],
      [
        'Configure ReportBatchItemFailures on the function’s resource policy.',
        'Partial batch responses are an event source mapping feature, not a way to handle asynchronously invoked Lambda function failures.',
      ],
      [
        'Configure a Lambda asynchronous OnFailure destination to SQS with the required send permission.',
        'Lambda sends an invocation record including request and failure context after asynchronous processing fails and its retry or age limit is reached.',
      ],
    ],
    'Delivery to an async Lambda target and execution of its handler are separate failure boundaries. Configure a destination at the boundary that has the execution outcome.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html',
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-dlq.html',
    ],
  ],
  [
    50,
    'security',
    ['sqs', 'eventbridge', 'iam'],
    'A custom EventBridge rule and an SQS standard queue are in the same account. The queue is not KMS-encrypted. A deployment has no target role ARN and the rule reports failed deliveries. The queue policy must allow only this rule, not every rule in the account. Which statement should the queue owner add?',
    ['B'],
    [
      [
        'Allow sqs:SendMessage to the developer deploying the rule.',
        'The runtime sender is EventBridge; granting the deployer queue access does not authorize service delivery.',
      ],
      [
        'Allow events.amazonaws.com to call sqs:SendMessage on the queue, with ArnEquals aws:SourceArn set to the exact rule ARN.',
        'SQS evaluates the resource policy on behalf of the EventBridge service and the rule ARN condition narrows the allowed source.',
      ],
      [
        'Allow events.amazonaws.com with only an aws:SourceAccount condition for this account.',
        'That limits the account but allows sources beyond the single required rule.',
      ],
      [
        'Allow sqs:ReceiveMessage for events.amazonaws.com conditioned on the event bus ARN.',
        'EventBridge needs to send messages, and the requested restriction concerns the rule ARN rather than its bus.',
      ],
    ],
    'EventBridge service delivery to SQS can be authorized in the queue policy. A source-rule ARN condition protects the queue from unrelated rules using the same service principal.',
    ['https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-use-resource-based.html'],
  ],
  [
    51,
    'deployment',
    ['codepipeline'],
    'A CodePipeline release stage uses sequential actions to request approval and then migrate one staging database. Source and build work may overlap, but while that release stage is processing an execution, no newer revision may enter it, overtake the current execution, or replace a waiting revision. Which execution mode meets the requirement without an external lock?',
    ['A'],
    [
      [
        'Use a V2 pipeline in QUEUED mode.',
        'The release stage stays locked until the active execution finishes it. Waiting executions enter the stage in the order they arrived there without superseding one another.',
      ],
      [
        'Use SUPERSEDED mode with a second approval before migration.',
        'Superseded mode intentionally lets newer executions overtake older ones at stage transitions. Another approval does not change that policy.',
      ],
      [
        'Use PARALLEL mode and rely on the actions sharing a stage name.',
        'Parallel execution allows multiple independent runs. Identically named actions do not serialize revisions across runs.',
      ],
      [
        'Use PARALLEL mode and add a stage transition between approval and migration.',
        'A stage transition controls entry to a stage but does not impose FIFO execution semantics on parallel runs.',
      ],
    ],
    'The pipeline’s execution mode determines what happens when revisions overlap. QUEUED fits a shared, non-parallelizable deployment target when no accepted revision should be skipped.',
    ['https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts-how-it-works.html'],
  ],
  [
    52,
    'troubleshooting',
    ['elb', 'ecs', 'cloudwatch'],
    'Customers receive ALB 502 responses only during ECS task replacement. The ALB access log shows elb_status_code=502, target_status_code=-, and an identified target. The target application server closes idle connections after five seconds, but the ALB idle timeout is 60 seconds. Flow logs show target TCP resets when the ALB tries to reuse otherwise idle connections; new connections work. What change addresses this connection-reuse failure?',
    ['C'],
    [
      [
        'Raise the ALB idle timeout to 120 seconds and leave the target timeout unchanged.',
        'That increases the window in which the ALB can try to use a connection the target already closed.',
      ],
      [
        'Add a CloudFront distribution with a 502 custom error response.',
        'A custom response changes what the client sees, not the cause of the ALB-generated reset-related failure.',
      ],
      [
        'Set the target application’s idle keep-alive timeout above the ALB idle timeout and verify the behavior during replacement.',
        'The ALB should expire the idle connection first instead of racing a target-side close when reusing it.',
      ],
      [
        'Increase only the target group health check interval.',
        'Health checks can succeed on new connections and do not resolve a stale reused application connection.',
      ],
    ],
    'An ALB-generated 502 with no target HTTP status can come from transport failure. Use the reset evidence to tune the two idle timeouts in the correct direction.',
    [
      'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html',
      'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html',
    ],
  ],
  [
    53,
    'development',
    ['step-functions', 's3', 'lambda'],
    'A Standard Step Functions workflow currently passes a CSV from one Lambda task to another in the state output. New files can exceed 2 MB, and tasks may run minutes apart. The business requires independent retries without reconstructing the file and wants to retain a short audit trail. How should the workflow change?',
    ['D'],
    [
      [
        'Set ResultPath to null in the producing task and read the discarded result in the next state.',
        'Discarding the result keeps execution state smaller, but the next task cannot read what was discarded.',
      ],
      [
        'Base64-encode the CSV and leave it in the state between tasks.',
        'Base64 typically grows a payload. It does not remove Step Functions’ 256 KiB state/task data limit.',
      ],
      [
        'Select Express execution and increase the per-state payload quota.',
        'Switching workflow types does not increase the maximum data payload per state. It would also change execution semantics.',
      ],
      [
        'Write the file to S3 under an execution-specific key, pass its reference and checksum between states, and use lifecycle expiration when retention ends.',
        'Tasks can retrieve the same durable object on retries without putting the file into state. Lifecycle expiration controls retention.',
      ],
    ],
    'Separate orchestration metadata from large data. Shape task inputs and outputs so that neither the integration result nor subsequent state data carries the oversized file.',
    [
      'https://docs.aws.amazon.com/step-functions/latest/dg/sfn-best-practices.html',
      'https://docs.aws.amazon.com/step-functions/latest/dg/service-quotas.html',
    ],
  ],
  [
    54,
    'security',
    ['secrets-manager', 'iam', 'kms'],
    'An Account A customer managed KMS key protects a Secrets Manager secret. An application role in Account B must call GetSecretValue directly without assuming a role in Account A. Compliance rejects broad access grants. Which policy arrangement is sufficient under normal IAM evaluation with no explicit denies?',
    ['B'],
    [
      [
        'Allow the Account B role only in the secret policy and keep the KMS key private to Account A.',
        'Secret access alone does not grant authorization to decrypt its value with the Account A key.',
      ],
      [
        'Allow the Account B role in the secret resource policy and KMS key policy, and grant the same role narrow identity permissions for GetSecretValue and Decrypt.',
        'This establishes the permissions required in both accounts for the two services, bounded to the specific secret and key.',
      ],
      [
        'Allow GetSecretValue and Decrypt only in the Account B role policy.',
        'The external identity policy cannot unilaterally grant access to either resource in Account A.',
      ],
      [
        'Switch to the aws/secretsmanager managed key and allow cross-account GetSecretValue in the secret policy.',
        'The AWS managed Secrets Manager key cannot be used for this cross-account secret access pattern.',
      ],
    ],
    'For direct cross-account reads, both the secret and its customer managed key must trust the external role, and that role’s account must delegate the corresponding actions.',
    [
      'https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples_cross.html',
    ],
  ],
  [
    55,
    'deployment',
    ['sam', 'cloudformation', 's3'],
    'A versioned S3 release bucket holds Lambda code at releases/processor.zip. A SAM template’s CodeUri points at that key, and CI overwrites the object before each deploy. With no other template changes, CloudFormation reports no changes. The team wants releases reproducible and rollbacks to restore the previous bytes. Which artifact strategy fixes this?',
    ['C'],
    [
      [
        'Overwrite the object and enable S3 versioning, but leave CodeUri bucket and key unchanged.',
        'Versioning preserves old bytes but the unchanged template does not identify a different version for CloudFormation to apply.',
      ],
      [
        'Overwrite the object, then invalidate a CloudFront cache in front of the artifact bucket.',
        'CloudFormation uses the code reference supplied in the template; changing a viewer cache does not alter it.',
      ],
      [
        'Use an immutable release key for each build or set CodeUri Version to the uploaded S3 version ID, and pass the new reference in the deployment.',
        'The template now changes and identifies the exact artifact. An earlier template still points to the earlier bytes if retained.',
      ],
      [
        'Keep the mutable key and change only a CloudFormation output containing the commit SHA.',
        'An outputs-only change does not change the Lambda code reference or make the mutable artifact reproducible.',
      ],
    ],
    'CloudFormation does not infer a code update from an overwrite at an unchanged S3 key. The deployed resource properties must identify a different artifact.',
    [
      'https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-properties-lambda-function-code.html',
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-property-function-functioncode.html',
    ],
  ],
  [
    56,
    'troubleshooting',
    ['cloudwatch', 'lambda', 'kinesis'],
    'Kinesis-triggered Lambda IteratorAge rises even at tonight’s low traffic level. ConcurrentExecutions is below its limit, runtime duration is stable, and the logs show repeated attempts of the same deterministic deserialization failure on one shard. Product policy allows incorrect records to be quarantined and skipped but prohibits abandoning valid neighboring records. What event source mapping strategy fits?',
    ['A'],
    [
      [
        'Enable BisectBatchOnFunctionError, set bounded retries, and configure an S3 on-failure destination so the discarded batch payload can be recovered.',
        'Bisection isolates deterministic bad records into smaller batches, finite retries let processing advance, and S3 can retain the original failed invocation payload.',
      ],
      [
        'Raise reserved concurrency and leave the retry policy unlimited.',
        'Additional execution slots cannot fix deterministic failures that hold up the affected shard.',
      ],
      [
        'Recreate the mapping with starting position LATEST.',
        'This can skip the backlog, including valid records the policy requires processing.',
      ],
      [
        'Report the first sequence number as failed with no retry limit and never bisect.',
        'The checkpoint can remain blocked indefinitely on an invalid record with unlimited retries.',
      ],
    ],
    'A rising iterator age can come from repeated processing of a poison record, not from insufficient concurrency. Isolate the failure and retain discarded payloads for recovery.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/kinesis-on-failure-destination.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/services-kinesis-parameters.html',
    ],
  ],
  [
    57,
    'development',
    ['dynamodb'],
    'A seat-reservation service initially reads Available=1 for a show. Two independent workers race to reserve the final seat. A losing worker must return sold out rather than overwrite or create a negative count. Calls have no retries in this scenario, and success requires only updating the inventory item. What should the implementation use?',
    ['C'],
    [
      [
        'Strongly consistent GetItem followed by a normal PutItem with Available set to zero.',
        'A strong read sees committed state at read time, but two workers can read before either writes. Both writes can then appear successful.',
      ],
      [
        'An atomic ADD of -1 with no condition and a check for a negative result afterward.',
        'The counter change is atomic, but the count can already be negative before the loser observes it.',
      ],
      [
        'One UpdateItem that decrements Available and requires Available >= 1 in its condition; interpret that condition’s failure as sold out.',
        'DynamoDB checks availability and changes the inventory in one atomic operation. Only one caller can consume the final seat.',
      ],
      [
        'A DAX-cached read followed by a normal UpdateItem.',
        'Caching can improve reads but cannot make a separate read and update an atomic reservation.',
      ],
    ],
    'Enforce the stock invariant in the same operation that changes the item. A transaction is not necessary to protect one conditional update to a single item.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.UpdateExpressions.html',
    ],
  ],
  [
    58,
    'security',
    ['parameter-store', 'iam'],
    'Two applications share an account. A maintenance role is expected to read parameters under /shared/public but never /shared/private/db. An audit finds that the role can retrieve the private value using a recursive GetParametersByPath on /shared even though a policy explicitly denies access to the child parameter ARN. Which change addresses the actual authorization path?',
    ['D'],
    [
      [
        'Add an explicit deny to ssm:GetParameter on the private parameter’s ARN.',
        'The observed call uses GetParametersByPath on a parent. Denying a differently named API against one child does not block the traversal.',
      ],
      [
        'Keep permission on /shared and tell the current callers to use Recursive=false.',
        'Changing cooperative client behavior does not prevent the role from choosing a recursive call later.',
      ],
      [
        'Tag the private parameter Restricted and assume the parent path request evaluates the tag on every returned child.',
        'The parent path authorization is not a per-child filter. A tag on the child alone does not isolate it from recursive traversal.',
      ],
      [
        'Remove the role’s GetParametersByPath access to /shared and authorize traversal only of the /shared/public subtree, with separate grants for any required individual public parameters.',
        'The allowed traversal root now excludes the private subtree; the role cannot exploit separate permission on the common ancestor.',
      ],
    ],
    'Parameter Store recursive path access can expose descendants even where direct access to a child is denied. Treat the allowed path as a recursive security boundary.',
    [
      'https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-policy-conditions.html',
      'https://docs.aws.amazon.com/systems-manager/latest/APIReference/API_GetParametersByPath.html',
    ],
  ],
  [
    59,
    'deployment',
    ['codepipeline', 's3', 'kms', 'iam'],
    'A CodePipeline pipeline in Account A uses an S3 artifact bucket and a customer managed KMS key in Account A. The pipeline can already assume a deployment action role in Account B, but that role cannot read encrypted input artifacts. The action only consumes artifacts, and the pipeline’s own writes already work. Which two permission changes are required? (Select TWO.)',
    ['B', 'D'],
    [
      [
        'Allow account B to assume the pipeline service role a second time before downloading artifacts.',
        'The action already runs as the Account B role. Additional trust does not authorize its S3 or KMS requests.',
      ],
      [
        'Allow the B role to read the artifact objects in the bucket policy and grant its identity policy GetObject on that artifact prefix.',
        'The action role reads artifacts across accounts; S3 needs both resource-side and identity-side authorization.',
      ],
      [
        'Change the encryption key to the AWS managed aws/s3 key and grant the B role its ARN.',
        'An AWS managed key policy cannot be edited to authorize this external principal.',
      ],
      [
        'Allow the B role to use Decrypt in the customer managed key policy and grant it Decrypt on the key in its identity policy.',
        'The external role needs authorization on the KMS key from both accounts in addition to S3 read permission.',
      ],
      [
        'Copy the artifact object ACL from a public bucket to grant read access.',
        'A public ACL would violate the restricted design and would not authorize decrypting the object.',
      ],
    ],
    'Cross-account pipeline role assumption and cross-account artifact access are separate operations. Configure access to the artifact bucket and to the Region-appropriate custom key.',
    [
      'https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines-create-cross-account.html',
    ],
  ],
  [
    60,
    'troubleshooting',
    ['api-gateway', 'lambda', 'cloudwatch'],
    'After a release, a REST API Lambda proxy integration starts returning 502 only on its error branches. CloudWatch execution logs say “Malformed Lambda proxy response.” The function logs no uncaught exception; on those branches it returns { statusCode: 422, body: { message: "Invalid" } }. The success branch JSON-stringifies its body. What should the developer change?',
    ['B'],
    [
      [
        'Add a 422 method response and integration response mapping in API Gateway.',
        'The proxy response format controls status and body. A method response mapping does not repair malformed output from a Lambda proxy integration.',
      ],
      [
        'Serialize the error object to a string in body and keep statusCode numeric and headers in the proxy response shape.',
        'A Lambda proxy body must be a string. This yields a valid proxy response with the intended 422 status.',
      ],
      [
        'Change the function timeout because API Gateway already sees valid JSON.',
        'The logs identify an output schema problem, not an invocation timeout. Valid JSON can still have an invalid proxy body type.',
      ],
      [
        'Set isBase64Encoded=true on the current object-valued body.',
        'The flag does not convert an object into the required string and tells API Gateway to interpret the string as base64.',
      ],
    ],
    'Check the Lambda proxy response contract on every branch, including handled application errors. A function can return normally while the integration rejects its output.',
    [
      'https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html',
    ],
  ],
  [
    61,
    'development',
    ['s3', 'lambda', 'dynamodb'],
    'An S3 event handler records whether one object key is currently present in a DynamoDB search index. The bucket is unversioned. A delete notification can arrive before an earlier create notification for the same key, and notifications can be duplicated. How should the handler prevent that older create from restoring the search entry after the delete?',
    ['D'],
    [
      [
        'Apply notifications in order of when the Lambda invocation started.',
        'Invocation time is not the order of object changes and can be affected by retries and concurrency.',
      ],
      [
        'Choose the lexicographically largest raw sequencer string across all keys.',
        'Sequencer values order events for the same key only, and different-length hexadecimal strings must be left-padded before lexicographic comparison.',
      ],
      [
        'Delete the DynamoDB item entirely on a delete notification; later creates use attribute_not_exists.',
        'Removing the item also removes the ordering marker. A delayed older create could then reinsert it.',
      ],
      [
        'Keep a per-key tombstone with the last sequencer, compare sequencers as hexadecimal for that key, and use a conditional write against the observed stored value to apply newer state.',
        'The durable marker rejects older and duplicate events. The conditional write prevents concurrent handlers from overwriting each other based on stale reads.',
      ],
    ],
    'Store ordering metadata with both live records and tombstones. On a compare-and-swap conflict, reread and reassess the sequencer; do not retry an unconditional write.',
    [
      'https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-content-structure.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html',
    ],
  ],
  [
    62,
    'security',
    ['iam', 'sts'],
    'A scheduled worker starts with temporary credentials for a platform role, then assumes an account-specific audit role. The target role allows a 12-hour maximum session, yet an AssumeRole request with DurationSeconds=14400 fails. Refactoring the account structure is out of scope, and no long-lived credentials are allowed. What should the worker do?',
    ['A'],
    [
      [
        'Request no more than 3,600 seconds for chained sessions and reacquire fresh target credentials using a refreshable source provider before expiry.',
        'Role chaining is limited to one hour, independent of the target role’s configured maximum. Refreshing maintains the long-running worker under temporary credentials.',
      ],
      [
        'Increase the target role’s MaxSessionDuration beyond 12 hours.',
        'That setting does not override the chaining limit, and 12 hours is already the maximum configurable role session duration.',
      ],
      [
        'Omit DurationSeconds so the chained session inherits the target role’s 12-hour maximum.',
        'Omitting the value uses the API default duration, not the role’s maximum; it does not yield a four-hour session.',
      ],
      [
        'Enable regional STS endpoints to bypass the chaining limit.',
        'Endpoint choice does not change the maximum duration for a chained role session.',
      ],
    ],
    'A role’s configured maximum and the STS role-chaining limit are separate ceilings. Design SDK credential refresh around the shorter effective duration.',
    ['https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html'],
  ],
  [
    63,
    'deployment',
    ['ecs'],
    'A rolling ECS service deployment must automatically fail and revert to its last COMPLETED deployment if replacement tasks cannot reach steady state. The service uses the ECS rolling deployment controller, and the team wants to avoid a separate CodeDeploy application and custom Lambda watchdog. What is the lowest-operations configuration?',
    ['C'],
    [
      [
        'Set minimumHealthyPercent to 100 and assume ECS will roll back automatically.',
        'Minimum healthy percentage sets a scheduling constraint; it is not itself a deployment failure detector or rollback mechanism.',
      ],
      [
        'Configure an EventBridge rule that emails the on-call engineer on task STOPPED events.',
        'Task events can help investigation, but mailing a human neither determines deployment failure nor automatically reverts it.',
      ],
      [
        'Enable the service deployment circuit breaker with rollback enabled.',
        'For the ECS rolling controller, it can mark a deployment failed when tasks fail to reach steady state and roll back to the last completed deployment.',
      ],
      [
        'Add a CloudFormation DeletionPolicy of Retain to the task definition.',
        'Resource retention does not control how an ECS service responds to replacement tasks that fail to become healthy.',
      ],
    ],
    'Use the ECS deployment controller’s circuit breaker for steady-state failures in rolling deployments. A previous completed deployment is needed for rollback.',
    ['https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html'],
  ],
  [
    64,
    'development',
    ['api-gateway', 's3', 'sqs'],
    'A partner uses an HTTP API to submit 18 MB manifests. Clients can adopt a two-step contract and can send requests directly to S3. They need a job reference promptly and must not resend a successfully uploaded manifest simply because asynchronous processing later retries. The team wants to keep manifest bytes out of API integrations and queues. Which design is best?',
    ['B'],
    [
      [
        'Increase the HTTP API request payload quota to 25 MB and send the manifest inline to an SQS integration.',
        'The API’s payload size quota cannot be raised this way, and a large inline document also exceeds the queue’s intended message size.',
      ],
      [
        'Return a job ID and presigned S3 upload URL, then enqueue only the object reference on a created-object notification and process it idempotently.',
        'The API handles small metadata, S3 receives the bytes directly, and workers can retry using the stored object without a client reupload.',
      ],
      [
        'Base64 the manifest before posting it through the API and decode it in a Lambda integration.',
        'Base64 increases request size and still pushes the manifest through the constrained integration path.',
      ],
      [
        'Split the manifest across API requests and append each fragment in the worker after passing it through SQS.',
        'A chunking protocol can transfer large data, but it puts the bytes in the API and queues and adds reassembly and retry complexity.',
      ],
    ],
    'Use S3 for the data plane and pass a durable reference through the work queue. Make the worker robust to duplicate object notifications and queue deliveries.',
    [
      'https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html',
      'https://docs.aws.amazon.com/AmazonS3/latest/userguide/PresignedUrlUploadObject.html',
      'https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-event-types-and-destinations.html',
    ],
  ],
  [
    65,
    'development',
    ['dynamodb'],
    'A DynamoDB event table uses TTL for low-cost cleanup. A developer sees expired records appear in a Query for a tenant hours after their expiry timestamp. The UI must hide records after their expiration instant; deleting them eventually is acceptable, and the existing schema cannot change this release. What should the application do?',
    ['A'],
    [
      [
        'Exclude expiration timestamps at or before the current epoch second from results, and continue reading pages while LastEvaluatedKey is present if more visible items are needed.',
        'TTL removal is asynchronous. Filtering enforces visibility before physical deletion and correct pagination handles pages where expired items are filtered out.',
      ],
      [
        'Use ConsistentRead on the current query so it ignores expired records.',
        'Strong consistency returns current committed data. An expired-but-not-yet-deleted item is still present in the table.',
      ],
      [
        'Change the TTL timestamp from seconds to milliseconds to make deletion run sooner.',
        'DynamoDB expects epoch seconds. A millisecond value would be interpreted as a much later time.',
      ],
      [
        'Add a second TTL attribute that is written as soon as the first one expires.',
        'DynamoDB configures one TTL attribute per table, and TTL is still an asynchronous cleanup mechanism.',
      ],
    ],
    'Expiration as a business rule and physical TTL deletion are separate. Filter for visibility now and let DynamoDB garbage-collect the item later.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ttl-expired-items.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.Pagination.html',
    ],
  ],
];
