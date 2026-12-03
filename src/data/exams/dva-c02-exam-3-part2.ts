import type { Exam3Item } from './dva-c02-exam-3';

export const exam3Part2: Exam3Item[] = [
  [
    23,
    'development',
    ['api-gateway', 'lambda'],
    'A REST API caches GET /catalog at the stage. Requests include ?currency= and ?locale=; the backend needs both. Currency changes prices, but locale only affects backend logging and never changes the response. Users are receiving prices in the wrong currency. Which change fixes the cache while avoiding unnecessary cache fragmentation?',
    ['C'],
    [
      [
        'Forward both query parameters to the integration but configure neither as a cache key.',
        'Forwarding affects cache misses; a warm cache can still reuse the response across currencies.',
      ],
      [
        'Include both currency and locale in the cache key and flush the cache.',
        'This separates currencies but duplicates cached representations for every locale, which the requirement asks to avoid.',
      ],
      [
        'Configure currency as a method request parameter and cache key, still forward both parameters, then redeploy and flush the cache.',
        'The response varies on currency only. Declaring the key separates responses where necessary without duplicating them by locale.',
      ],
      [
        'Set Cache-Control: Vary=currency on backend responses.',
        'REST API stage cache identity is configured with API Gateway cache key parameters, not inferred from response headers.',
      ],
    ],
    'Cache only on inputs that change the representation, and configure those inputs explicitly for the REST method cache.',
    ['https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html'],
  ],
  [
    24,
    'security',
    ['api-gateway', 'cognito'],
    'An HTTP API has a JWT authorizer configured for one Cognito user pool and its SPA client. An endpoint should accept only tokens carrying the custom scope reports/read. An engineer discovers that without any route scopes, a user pool ID token can pass the authorization checks. What is the smallest managed configuration change?',
    ['A'],
    [
      [
        'Require reports/read in the route authorization scopes and configure clients to request it in access tokens.',
        'The authorizer checks the scope claim for the route. Ordinary Cognito ID tokens do not carry the access token’s OAuth scope.',
      ],
      [
        'Set the authorizer audience to the user pool issuer URL.',
        'Issuer and audience identify different things. Replacing the audience with the issuer URL does not discriminate based on reports/read.',
      ],
      [
        'Create an API Gateway usage plan and give report users an API key.',
        'Usage plans are not an OAuth scope check and are not an HTTP API feature.',
      ],
      [
        'Shorten the user pool ID-token lifetime.',
        'Expiration reduces the time an ID token is usable but does not stop a fresh one passing the same route checks.',
      ],
    ],
    'A valid signature, issuer, and audience establish trust in a JWT. A route scope is the additional constraint that authorizes this particular operation.',
    ['https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-jwt-authorizer.html'],
  ],
  [
    25,
    'deployment',
    ['cloudformation'],
    'A network stack exports PrivateSubnetIds, and three independently deployed application stacks use Fn::ImportValue to consume it. A maintenance release must move each app to new subnets at its own pace. CloudFormation refuses to update the existing export. Which migration avoids synchronized downtime?',
    ['D'],
    [
      [
        'Update the existing export inside a change set with CAPABILITY_NAMED_IAM.',
        'The acknowledgement concerns IAM resources. It does not override restrictions on an export referenced by other stacks.',
      ],
      [
        'Rename the existing export and then update consumers.',
        'Renaming removes the old export, which is not allowed while any stack still imports it.',
      ],
      [
        'Delete the network stack with termination protection disabled and recreate it.',
        'An exporting stack cannot be deleted while exports are imported, and deleting network resources would threaten availability.',
      ],
      [
        'Publish the new subnet IDs under a second export name, migrate consumer stacks individually, then retire the old export.',
        'Parallel export names allow the old and new values to coexist until no importer references the old value.',
      ],
    ],
    'Version the inter-stack contract. An imported export’s value cannot be changed and its exporter cannot be deleted until its imports are removed.',
    [
      'https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-importvalue.html',
    ],
  ],
  [
    26,
    'troubleshooting',
    ['cloudtrail', 's3'],
    'An internal report disappears from an S3 bucket. The team must be able to identify the principal and client IP for future DeleteObject calls against this bucket. It enabled a trail for management events, but no matching calls appear in event history. What should the team change?',
    ['B'],
    [
      [
        'Create a CloudWatch alarm on the bucket’s total object count.',
        'A count can indicate a change, but does not attribute an individual object request to a principal.',
      ],
      [
        'Enable S3 object-level data events on the trail for this bucket, using an advanced selector for DeleteObject, then query the delivered events.',
        'Object deletion is a data event. The selector captures attributed delete requests for this bucket without recording unrelated S3 traffic.',
      ],
      [
        'Set CloudTrail to record only write management events.',
        'Changing management-event filtering does not capture S3 object-level API calls.',
      ],
      [
        'Enable S3 bucket versioning and inspect Delete Marker metadata for caller identity.',
        'Versioning helps recover data, but delete markers do not supply a CloudTrail-style caller audit record.',
      ],
    ],
    'Enable the right event category before the next incident. CloudTrail event history covers management events; use a trail destination for the selected data events.',
    [
      'https://docs.aws.amazon.com/AmazonS3/latest/userguide/cloudtrail-logging-s3-info.html',
      'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html',
    ],
  ],
  [
    27,
    'development',
    ['kinesis', 'lambda'],
    'Three independent Lambda event source mappings read the same Kinesis data stream. A newly added fraud consumer must catch up quickly even while the two existing consumers remain busy. Per-shard writes are comfortably below capacity, and monitoring shows shared read throughput exceeded. Which change isolates the fraud consumer’s read throughput without repartitioning the producer?',
    ['C'],
    [
      [
        'Increase only the fraud mapping’s ParallelizationFactor.',
        'It can increase concurrent processing per shard, but it does not allocate independent read throughput to a shared iterator consumer.',
      ],
      [
        'Switch the fraud consumer’s starting position to LATEST.',
        'It would skip backlog rather than provide additional throughput for catching up.',
      ],
      [
        'Register the fraud mapping as an enhanced fan-out consumer using its consumer ARN.',
        'Enhanced fan-out allocates dedicated read throughput per shard for that registered consumer.',
      ],
      [
        'Increase the fraud function’s reserved concurrency only.',
        'More function concurrency does not remove a Kinesis read-side limit shared by regular consumers.',
      ],
    ],
    'Choose enhanced fan-out when the contention is shared stream reads. It has its own costs, but isolates the reader without altering producer partition keys.',
    [
      'https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html',
    ],
  ],
  [
    28,
    'security',
    ['iam', 'sts'],
    'A billing SaaS creates one delegation record per customer and hosts all its workloads in one AWS account. Customers create roles that its broker assumes to read tagged billing resources. A customer must not be able to trick the broker into opening a session in another customer’s role by substituting the other role ARN. Which two controls address the confused deputy problem? (Select TWO.)',
    ['A', 'D'],
    [
      [
        'Have the provider assign a unique external ID per customer and look it up from its own authenticated tenant mapping.',
        'The broker must supply the external ID for the requesting customer; trusting one supplied with an arbitrary role ARN would defeat the binding.',
      ],
      [
        'Use the same external ID for all customers and keep it secret in the client application.',
        'A shared value does not bind role assumption to a tenant, and an external ID is not a secret credential.',
      ],
      [
        'Put the customer identifier only in RoleSessionName for logging.',
        'A log label helps audit a session but, without an enforced trust condition, does not prevent unauthorized role assumption.',
      ],
      [
        'Require the customer’s external ID in a StringEquals sts:ExternalId condition on the role’s trust policy and trust the broker.',
        'STS rejects assumptions that do not present the external ID assigned to the role’s customer.',
      ],
      [
        'Limit the target role’s permission policy to billing APIs but omit the external ID.',
        'Limiting permitted actions does not prevent the broker from reading the wrong customer’s resources.',
      ],
    ],
    'The provider should assign the ID and select it from trusted tenant context. The customer’s trust policy must enforce the same value at the STS boundary.',
    [
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html',
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html',
    ],
  ],
  [
    29,
    'deployment',
    ['codebuild', 'iam'],
    'A CodeBuild project pushes a container to one private ECR repository. CloudTrail shows ecr:GetAuthorizationToken was denied even though an identity policy grants it using the repository ARN as Resource. The same role must remain unable to upload layers to any other repository. What is the least-privilege fix?',
    ['D'],
    [
      [
        'Add the registry ARN as Resource on the same token action.',
        'GetAuthorizationToken does not support resource-level permissions, so adding a registry ARN does not make the statement apply.',
      ],
      [
        'Grant all ECR actions with Resource "*".',
        'This permits the token call but removes the requested restriction on writes to other repositories.',
      ],
      [
        'Put ecr:GetAuthorizationToken into the build project role’s trust relationship.',
        'The trust policy governs who may assume the role, not what ECR actions it may call.',
      ],
      [
        'Allow ecr:GetAuthorizationToken in a separate Resource "*" statement and leave repository write actions scoped to the target ARN.',
        'The token action needs wildcard scope. Repository-level API permissions still determine whether the role can push to a particular destination.',
      ],
    ],
    'Separate token issuance from authorization for repository operations. The ECR token represents the permissions of the caller; it does not independently grant other repository writes.',
    [
      'https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-push-iam.html',
      'https://docs.aws.amazon.com/service-authorization/latest/reference/list_ecr.html',
    ],
  ],
  [
    30,
    'troubleshooting',
    ['lambda', 'vpc-basics', 's3'],
    'A Lambda attached to private VPC subnets reads a same-Region S3 bucket and a private database. The DB works, but the SDK times out on S3. There is no NAT; security groups and network ACLs already allow HTTPS to S3. The bucket policy allows the role and has no endpoint condition. The team wants a private path with no hourly endpoint charge. What should it configure?',
    ['B'],
    [
      [
        'Move the Lambda ENIs to public subnets with an internet gateway route.',
        'VPC-attached Lambda ENIs do not get public IPs, so using a public subnet alone does not provide internet reachability.',
      ],
      [
        'Create an S3 gateway VPC endpoint and associate it with the Lambda subnets’ route tables.',
        'The gateway endpoint installs S3 routes in the selected route tables and does not have an hourly endpoint charge.',
      ],
      [
        'Create an S3 interface endpoint and enable private DNS for the Lambda clients.',
        'An interface endpoint can provide private access but has hourly endpoint charges, contrary to the requirement.',
      ],
      [
        'Increase the SDK connection timeout and enable adaptive retries.',
        'Retries cannot create a route to the S3 service. Longer timeouts only postpone failure.',
      ],
    ],
    'Differentiate transport timeouts from authorization failures. An S3 gateway endpoint is a no-additional-charge routing option for same-VPC workloads accessing regional S3.',
    [
      'https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html',
    ],
  ],
  [
    31,
    'development',
    ['s3'],
    'A browser uploads a 1.5 GB immutable video directly to S3. Viewers request a new video as soon as the API reports success. A client on a flaky connection should retry only the failed slices, and incomplete uploads must not accumulate charges indefinitely. Which design meets both the visibility and cleanup requirements?',
    ['A'],
    [
      [
        'Use presigned multipart UploadPart requests, complete with the recorded part ETags, report success only after completion succeeds, and configure a lifecycle rule to abort incomplete uploads.',
        'Individual parts can be retried and are not published as an object until complete. The lifecycle action releases unfinished part storage.',
      ],
      [
        'Presign a separate PutObject to the final key for each slice.',
        'Each PutObject creates or replaces an entire object at that key; S3 will not append the slices.',
      ],
      [
        'Use one presigned PutObject and resume by sending only the missing byte ranges with Content-Range.',
        'PutObject does not support resuming a partial upload by appending ranges to an object.',
      ],
      [
        'Use a multipart upload but report success when the last part arrives, and expire current versions to clean partial data.',
        'Part uploads alone do not publish the object, and object expiration does not abort incomplete multipart uploads.',
      ],
    ],
    'Multipart upload provides independent part retries and one publish point. Configure AbortIncompleteMultipartUpload rather than relying on normal object expiration.',
    [
      'https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html',
      'https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpu-abort-incomplete-mpu-lifecycle-config.html',
    ],
  ],
  [
    32,
    'security',
    ['s3', 'iam'],
    'Support generates S3 presigned GET URLs valid for 30 minutes from temporary role credentials that remain valid for another hour. Some URLs are then forwarded and used after 10 minutes. A bucket policy must deny query-string signed GETs whose signatures are older than five minutes without affecting header-signed SDK requests. Which policy approach works?',
    ['D'],
    [
      [
        'Deny s3:GetObject if s3:signatureAge is greater than 300.',
        'Signature age is measured in milliseconds, not seconds. This threshold would in practice block many otherwise fresh URLs.',
      ],
      [
        'Require aws:TokenIssueTime to be no older than five minutes.',
        'TokenIssueTime concerns the role session credentials, not when any particular presigned URL was signed.',
      ],
      [
        'Deny s3:GetObject if aws:SecureTransport is false.',
        'HTTPS protects a request in transit but does not prevent a forwarded HTTPS URL from being replayed.',
      ],
      [
        'Deny s3:GetObject when s3:authType is REST-QUERY-STRING and s3:signatureAge is greater than 300000.',
        'The conditions restrict the deny to query-signed requests over five minutes old, independently of the expiry written into a URL.',
      ],
    ],
    'S3 can enforce a shorter maximum signature age than the caller chose. Scope the deny to the intended authentication method and use milliseconds.',
    [
      'https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html',
      'https://docs.aws.amazon.com/service-authorization/latest/reference/list_s3.html',
    ],
  ],
  [
    33,
    'deployment',
    ['appconfig', 'cloudwatch'],
    'A mobile backend uses the AppConfig Agent for feature flags. Operators need to roll a risky flag out gradually independently of code deployments, prevent malformed configuration, and automatically return to the last configuration if the 5xx alarm fires within the rollout observation period. What should they do?',
    ['B'],
    [
      [
        'Publish the flag as a Lambda environment variable and validate it in each handler.',
        'That couples the flag to Lambda configuration updates and does not provide AppConfig rollout timing or alarm rollback.',
      ],
      [
        'Configure an AppConfig validator, a gradual deployment strategy with final bake time, and an environment monitor for the CloudWatch alarm.',
        'Validation gates the configuration and the monitored rollout can roll back while the deployment is active, including its bake period.',
      ],
      [
        'Use an all-at-once AppConfig strategy and rely on agent polling intervals to spread the rollout.',
        'Client polling timing is not controlled gradual exposure, and without monitoring it does not trigger a rollback.',
      ],
      [
        'Store the flag in a Parameter Store SecureString and give operators permission to edit it.',
        'SecureString provides encryption at rest, not deployment validation, gradual rollout, or monitor-driven rollback.',
      ],
    ],
    'A validator protects structure or semantics before deployment; monitors and bake time protect production behavior after clients begin receiving the configuration.',
    [
      'https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-configuration-and-profile-validators.html',
      'https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-deploying-reverting.html',
      'https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-deployment-strategy.html',
    ],
  ],
  [
    34,
    'troubleshooting',
    ['cloudfront', 's3'],
    'Images are published under immutable S3 keys behind CloudFront. A client requested a known key before upload, and the origin returned 404. After upload, direct authorized S3 requests return 200 but the same CloudFront URL still returns 404. Global cache behavior should remain unchanged. What is the fastest targeted recovery?',
    ['C'],
    [
      [
        'Set Cache-Control: max-age=0 on the newly uploaded object.',
        'The cached 404 can be served without asking S3 for the object and its new headers.',
      ],
      [
        'Invalidate the entire distribution with /*.',
        'That clears the stale error but also evicts unrelated hot assets, which is broader than required.',
      ],
      [
        'Invalidate the affected CloudFront cache path.',
        'Invalidating the specific path evicts the stored error so the next request can fetch the now-present object.',
      ],
      [
        'Modify the S3 origin’s bucket policy to allow s3:ListBucket.',
        'Listing permission can affect missing-object status codes, but it does not evict an existing cached error.',
      ],
    ],
    'CloudFront can cache origin errors. Recover locally by invalidating the affected path; choose future error-cache TTLs based on how likely an error is to resolve soon.',
    [
      'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages-expiration.html',
      'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html',
    ],
  ],
  [
    35,
    'development',
    ['dynamodb'],
    'An admin console needs a stable list of the newest 25 pending tasks in one tenant. Today it uses a descending Query with Limit 25 and FilterExpression status = PENDING; some pages are empty despite having LastEvaluatedKey. The team needs low read cost and correct cursor pagination even for tenants with millions of closed tasks. Which two changes address both problems? (Select TWO.)',
    ['B', 'D'],
    [
      [
        'Treat an empty Items array as end of results even if LastEvaluatedKey exists.',
        'A filter can discard every evaluated item in a page without reaching the end of the key range.',
      ],
      [
        'Create a GSI whose partition key is tenant ID plus task status and whose sort key combines creation time and task ID.',
        'The key condition can select only the tenant’s pending items, and a tie-breaker gives tasks with the same timestamp distinct order values.',
      ],
      [
        'Set Limit to 25 on the existing filtered query and interpret it as 25 returned matches.',
        'Limit controls the count evaluated before filtering; it does not guarantee 25 matching results.',
      ],
      [
        'Return a cursor based on the index Query’s LastEvaluatedKey and resume using ExclusiveStartKey for the same key condition.',
        'Use DynamoDB’s complete resume key and the same query scope. Stopping is based on absence of a LastEvaluatedKey, not filtered item count.',
      ],
      [
        'Set ConsistentRead to true on the GSI and use only the last task timestamp as a cursor.',
        'GSIs do not support strongly consistent reads, and timestamps alone are not complete resume keys when several tasks share a time.',
      ],
    ],
    'Use a key condition to avoid reading irrelevant states. Keyset pagination resumes in the selected index order; it is not snapshot isolation across concurrent updates.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.FilterExpression.html',
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.Pagination.html',
    ],
  ],
  [
    36,
    'security',
    ['kms', 'iam'],
    'An ingest service must encrypt 2 MB inspection reports before sending them to an untrusted processing service that forwards ciphertext only. The ingest role can create encrypted reports but must not decrypt old reports. Only an archive role can recover plaintext. How should the developer handle the KMS plaintext size limit and permissions?',
    ['A'],
    [
      [
        'Use GenerateDataKey to get a plaintext and encrypted data key, encrypt the report locally with authenticated encryption, discard the plaintext key, and let only the archive role call Decrypt for recovery.',
        'Envelope encryption handles large payloads locally. Persisting the encrypted data key with the ciphertext allows recovery without giving ingest a decrypt permission.',
      ],
      [
        'Call KMS Encrypt once on the entire 2 MB payload and store the response.',
        'Direct KMS Encrypt has a 4 KB plaintext limit for a symmetric key; a 2 MB payload exceeds it.',
      ],
      [
        'Use GenerateDataKeyWithoutPlaintext and pass the encrypted data key as the local AES key.',
        'An encrypted data key is an opaque ciphertext blob, not a usable local symmetric key.',
      ],
      [
        'Generate a local AES key and store it unencrypted in S3 alongside the report ciphertext.',
        'Anyone with the stored key can decrypt the report, bypassing the separate archive authorization requirement.',
      ],
    ],
    'KMS protects a small data key, and the local authenticated cipher protects the report. Grant key generation and recovery permissions to different principals.',
    [
      'https://docs.aws.amazon.com/kms/latest/APIReference/API_GenerateDataKey.html',
      'https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html',
    ],
  ],
  [
    37,
    'deployment',
    ['cdk', 'cloudformation'],
    'A modern CDK app with a Lambda asset deploys to the primary account. Its first deployment to a disaster-recovery Region fails because the target bootstrap-version SSM parameter and asset bucket do not exist. Installing the CDK CLI is already part of CI, and the synthesized stack is valid. How should the release engineer fix the target with the least custom setup?',
    ['C'],
    [
      [
        'Run cdk synth twice and reuse the synthesized template from the primary Region.',
        'Synthesis produces an assembly but does not create target asset storage or deployment roles.',
      ],
      [
        'Copy the primary Region’s Lambda ZIP directly into a bucket with an arbitrary name in the recovery Region.',
        'The default synthesizer expects specific bootstrap resources, version metadata, and roles; one copied asset does not provide them.',
      ],
      [
        'Bootstrap the recovery account/Region with cdk bootstrap using the synthesizer’s expected qualifier, then deploy normally.',
        'Bootstrapping provisions the environment-specific asset resources and roles used by the modern CDK deployment.',
      ],
      [
        'Disable CloudFormation termination protection in the primary account.',
        'Termination protection does not control target-region deployment prerequisites.',
      ],
    ],
    'The CDK toolkit runs locally or in CI, while bootstrapping prepares each AWS deployment environment for publishing and deploying assets.',
    ['https://docs.aws.amazon.com/cdk/v2/guide/bootstrapping-env.html'],
  ],
  [
    38,
    'troubleshooting',
    ['lambda', 'sqs', 'cloudwatch'],
    'An SQS-backed Lambda workload runs in an account with ample unreserved concurrency. A deployment set the function’s reserved concurrency to 5; the mapping still has MaximumConcurrency = 40. Function duration and Errors are flat, but Throttles and SQS message age climb while ConcurrentExecutions stays at 5. The downstream dependency is validated up to 20 concurrent requests, one per invocation. Which change best addresses the evidence without exceeding that limit?',
    ['D'],
    [
      [
        'Increase the mapping’s MaximumConcurrency to 100 and leave reserved concurrency at 5.',
        'The Lambda function remains limited to five executions and the mismatch can produce more throttled invoke attempts.',
      ],
      [
        'Increase the SQS visibility timeout and keep current concurrency settings.',
        'A longer timeout affects when a message can be retried; it does not eliminate the function’s observed concurrency ceiling.',
      ],
      [
        'Configure provisioned concurrency of 20 while leaving reserved concurrency at 5.',
        'Provisioned concurrency pre-initializes environments and cannot exceed the function’s reserved concurrency when that reservation is set.',
      ],
      [
        'Set the function’s reserved concurrency and the sole queue mapping’s MaximumConcurrency to 20.',
        'The function can reach the dependency’s safe limit, and the poller will not deliberately scale past the available ceiling.',
      ],
    ],
    'Reserved concurrency caps the function; event source maximum concurrency caps a particular queue mapping. Align them with downstream capacity rather than treating cold starts as the cause.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html',
    ],
  ],
  [
    39,
    'development',
    ['eventbridge'],
    'An order publisher sends ten entries in one PutEvents request to an existing event bus. It receives HTTP 200 with FailedEntryCount = 1. The downstream billing consumer treats the entry’s business order key as its idempotency key. What should the publisher do with that response?',
    ['B'],
    [
      [
        'Treat all entries as accepted because the HTTP status is 200.',
        'PutEvents can report per-entry failures with an HTTP-success response; that would silently lose a failed event.',
      ],
      [
        'Correlate response entries with request order, retry only retryable failures with backoff, and surface terminal failures.',
        'The positional response identifies failed entries. Selective retry preserves successful work and distinguishes transient from non-retryable errors.',
      ],
      [
        'Retry the whole batch without looking at the per-entry results.',
        'Successful entries may be published again, increasing traffic and duplicate deliveries even if consumers handle duplicates.',
      ],
      [
        'Wait for the event rule’s target DLQ to receive the rejected entry.',
        'A target DLQ handles delivery after bus acceptance; an entry rejected by PutEvents never reaches a rule.',
      ],
    ],
    'HTTP status applies to the API call as a whole; inspect the per-entry outcomes before deciding which events need retry.',
    [
      'https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutEvents.html',
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-putevents.html',
    ],
  ],
  [
    40,
    'security',
    ['ecs', 'iam', 'secrets-manager'],
    'An ECS Fargate service injects a Secrets Manager database password using a task definition secrets entry. The application does not call Secrets Manager. The task stops during resource initialization after the secret was moved to a customer managed KMS key. Both the secret and its new key policy support IAM delegation in the same account. Which role should receive the necessary GetSecretValue and Decrypt permissions?',
    ['C'],
    [
      [
        'Only the task role, because the application uses the password.',
        'The application task role is for SDK calls made by running code. The ECS agent fetches injected secrets before launching the container.',
      ],
      [
        'Only the ECS service-linked role.',
        'The service-linked role manages service resources, not the execution agent’s task-specific secret fetch.',
      ],
      [
        'The task execution role, scoped to the secret and its customer managed key.',
        'ECS uses the execution role for task initialization operations, including fetching this secret and authorizing KMS decryption.',
      ],
      [
        'Only the CodePipeline service role that registered the task definition.',
        'The role publishing the task definition does not supply credentials for later Fargate task startup.',
      ],
    ],
    'The identity that consumes a credential is not always the identity that retrieves it. For ECS secret injection, grant the agent permissions through the execution role.',
    [
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html',
      'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar-secrets-manager.html',
    ],
  ],
  [
    41,
    'deployment',
    ['lambda', 'codepipeline'],
    'A Lambda production alias must not lose initialized environments on release. The team already uses provisioned concurrency on the production alias. It wants to introduce a weighted alias canary while preserving the initialization-latency target during peak load. Which practice is most appropriate?',
    ['A'],
    [
      [
        'Provision enough concurrency on the weighted alias for both traffic allocations, include headroom for variance, verify readiness and monitor provisioned-concurrency spillover during the shift.',
        'Weighted routing is probabilistic. Sizing and observing alias capacity through the canary helps prevent invocations spilling into on-demand cold starts.',
      ],
      [
        'Set only reserved concurrency to the peak request rate and delete provisioned concurrency.',
        'Reserved concurrency provides allocation and a ceiling, not initialized environments. Request rate is also not the same as concurrent invocations.',
      ],
      [
        'Pre-warm $LATEST using an aggressive schedule while invoking the alias in production.',
        'The alias routes to published versions, so warm environments for $LATEST do not prepare the versions serving the alias.',
      ],
      [
        'Provision exactly one slot for the new version because its canary gets a small percentage.',
        'A percentage is a probability, not an upper bound on simultaneous invocations. One slot may spill on ordinary bursts.',
      ],
    ],
    'A weighted alias requires concurrency headroom because small traffic slices fluctuate. Verify what actually spills; reservation alone does not initialize environments.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/configuring-alias-routing.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/monitoring-concurrency.html',
    ],
  ],
  [
    42,
    'development',
    ['sqs', 'lambda', 'dynamodb'],
    'A worker consumes SQS standard queue events to set a shipment’s current state in DynamoDB. An event contains a source-assigned monotonic version unique to that shipment. It may be delivered twice, an older event may arrive after a newer one, and identical or stale events should not clog the DLQ. Which two handler behaviors meet the requirement without a separate lock service? (Select TWO.)',
    ['C', 'D'],
    [
      [
        'Use the SQS receipt handle as the durable business idempotency key.',
        'A receipt handle identifies an individual receive and can change on subsequent deliveries of the same message.',
      ],
      [
        'Strongly read the item and then make an unconditional update if the version looks newer.',
        'Another invocation can update between the read and write, letting the unconditional update regress the state.',
      ],
      [
        'Use one conditional UpdateItem that writes state and version only when no version exists or the stored version is lower.',
        'DynamoDB evaluates the condition atomically with the write, allowing only newer state transitions.',
      ],
      [
        'Acknowledge this specific conditional-check failure as a successful no-op, but retry on transient DynamoDB failures.',
        'The failed condition means a same-or-newer version already exists; retrying it cannot fix anything, while transient errors should remain retryable.',
      ],
      [
        'Set an SQS delay so every event has enough time to arrive before the following event.',
        'A fixed delay does not make a standard queue strictly ordered or remove duplicate delivery.',
      ],
    ],
    'Use the source business version, not delivery order, as the ordering authority. Resolve competing updates atomically and distinguish stale events from failed processing.',
    [
      'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html',
      'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html',
    ],
  ],
  [
    43,
    'security',
    ['cloudfront', 's3'],
    'A private S3 bucket uses Bucket owner enforced. CloudFront must serve paid PDFs over signed viewer URLs, and even users who know the S3 object path must not be able to bypass CloudFront. Which configuration correctly separates origin access from viewer access?',
    ['D'],
    [
      [
        'Use a public S3 website endpoint as the origin and use CloudFront signed URLs for viewers.',
        'Users could bypass CloudFront to access the public website endpoint. An S3 website endpoint also does not support OAC.',
      ],
      [
        'Configure OAC only and allow every viewer to request CloudFront URLs.',
        'OAC signs origin requests. It does not establish that someone viewing CloudFront has paid for access.',
      ],
      [
        'Use signed viewer URLs only and make the bucket public so CloudFront can retrieve objects.',
        'Signed viewer URLs restrict one entry point, but public S3 would expose the same objects directly.',
      ],
      [
        'Use a regular S3 origin with OAC signing, allow only the distribution through the bucket policy, and require signed viewer URLs with a trusted key group.',
        'The bucket policy constrains origin access to the specified distribution; required signed URLs enforce viewer authorization at CloudFront.',
      ],
    ],
    'OAC protects the association between CloudFront and the origin. Signed viewer URLs protect the viewer-facing boundary. Both are needed here.',
    [
      'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html',
      'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-signed-urls.html',
    ],
  ],
  [
    44,
    'development',
    ['sns', 'sqs'],
    'A standard SNS topic already logs delivery outcomes to SQS subscribers. An audit subscriber must receive all messages, while a refunds queue should receive only events whose JSON body has detail.operation set to refund. Publishers from multiple teams cannot add message attributes or change payloads. Which managed change avoids sending irrelevant messages into the refunds queue?',
    ['B'],
    [
      [
        'Add a queue policy condition on the JSON body path detail.operation.',
        'SQS queue policies authorize API requests; they do not parse payloads to implement subscription routing.',
      ],
      [
        'Set a refund subscription filter policy with FilterPolicyScope = MessageBody and leave the audit subscription unfiltered.',
        'SNS evaluates the nested JSON body for the refund subscription only, with no change to other subscribers.',
      ],
      [
        'Set a filter with FilterPolicyScope = MessageAttributes and use detail.operation as its key.',
        'SNS would look for a message attribute that these publishers do not send.',
      ],
      [
        'Enable raw delivery and use an unfiltered subscription for the refunds queue.',
        'Raw delivery changes the message envelope, not whether SNS sends the message to a subscriber.',
      ],
    ],
    'Subscription filtering applies per subscription. Select the payload scope when the routing field lives in a JSON body rather than in SNS attributes.',
    ['https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering-scope.html'],
  ],
];
