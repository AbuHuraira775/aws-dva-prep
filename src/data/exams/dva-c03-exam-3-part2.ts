import { question } from './dva-c03-exam-3-question';

export const dvaC03Exam3Part2 = [
  question(
    23,
    'development',
    ['step-functions', 'jsonata', 'variables'],
    'A state machine written in Amazon States Language with the JSONata query language fetches a customer record in its first state. Three later states need the customer ID and the tier, but the intermediate states return unrelated data, and the developer does not want to copy those fields through every state payload. What should the developer use?',
    [
      ['C'],
      [
        [
          'A Lambda function that stores the values in a global variable.',
          'Different invocations and states do not share a Lambda global variable reliably.',
        ],
        [
          'The ResultPath field set to null in every state.',
          'This discards results and does not store values for later use.',
        ],
        [
          'The Assign field in the first state to save the values as workflow variables, then reference them in later states.',
          'Workflow variables are available to later states in the same execution without being passed in each payload.',
        ],
        [
          'Write the values to the execution name.',
          'The execution name is set at start and cannot be changed while running.',
        ],
      ],
    ],
    'Step Functions variables let a state store data with Assign and use it later in the workflow. This keeps state input and output small and avoids repeated pass-through fields.',
    [
      'https://docs.aws.amazon.com/step-functions/latest/dg/workflow-variables.html',
      'https://docs.aws.amazon.com/step-functions/latest/dg/transforming-data.html',
    ],
  ),
  question(
    24,
    'security',
    ['iam-identity-center', 'scim', 'identity-provider'],
    'A company uses an external identity provider as the source of truth for employees. New hires and leavers must appear or disappear in IAM Identity Center automatically, together with their group memberships, so that account assignments stay accurate without manual administration. What should the company enable?',
    [
      ['A'],
      [
        [
          'Automatic provisioning with the SCIM protocol between the identity provider and IAM Identity Center.',
          'SCIM synchronizes users and groups from the identity provider into Identity Center.',
        ],
        [
          'A nightly spreadsheet import by the help desk.',
          'This is manual and delays removal of access.',
        ],
        [
          'An IAM user for each employee in the management account.',
          'This bypasses Identity Center and creates long-lived credentials.',
        ],
        [
          'Amazon Cognito user pool sync with the AWS Console.',
          'Cognito serves application users and does not manage workforce access to AWS accounts.',
        ],
      ],
    ],
    'IAM Identity Center supports SCIM automatic provisioning for external identity providers. Deprovisioning in the provider removes the user from Identity Center and ends access.',
    ['https://docs.aws.amazon.com/singlesignon/latest/userguide/provision-automatically.html'],
  ),
  question(
    25,
    'deployment',
    ['cdk', 'constructs', 'reuse', 'codeartifact'],
    'A platform team wants to give product teams a reusable CDK construct that creates an encrypted S3 bucket, a replication rule, and alarms by default. Product teams in different repositories must be able to adopt updates through versioning. Which two practices fit? (Select TWO.)',
    [
      ['B', 'E'],
      [
        [
          'Email the template to each team and ask them to copy and paste it.',
          'Copies drift and do not support versioned updates.',
        ],
        [
          'Publish the construct as a versioned package in a private registry such as AWS CodeArtifact, so that teams depend on it.',
          'A package with semantic versions allows controlled upgrades across repositories.',
        ],
        [
          'Require all teams to use only L1 constructs and write every property themselves.',
          'This removes the benefit of a shared abstraction.',
        ],
        [
          'Hard-code the account ID and bucket name inside the construct.',
          'Hard-coded values prevent reuse in other accounts and stacks.',
        ],
        [
          'Expose a small props interface with secure defaults that teams can override only where needed.',
          'Good constructs encode best practices as defaults while allowing safe customization.',
        ],
      ],
    ],
    'Reusable constructs should be versioned, packaged, and parameterized with sensible defaults. CodeArtifact can host npm, PyPI, and Maven packages for internal distribution.',
    [
      'https://docs.aws.amazon.com/cdk/v2/guide/constructs.html',
      'https://docs.aws.amazon.com/codeartifact/latest/ug/welcome.html',
    ],
  ),
  question(
    26,
    'troubleshooting',
    ['cloudformation', 'rollback', 'continue-update-rollback'],
    'A SAM deployment updates a stack that contains a Lambda function and a custom resource. The update fails, and the rollback also fails because the custom resource handler no longer responds. The stack is in UPDATE_ROLLBACK_FAILED and cannot be updated. What is the appropriate recovery step?',
    [
      ['D'],
      [
        [
          'Run sam deploy again with the same template.',
          'A stack in UPDATE_ROLLBACK_FAILED does not accept new updates.',
        ],
        [
          'Delete the Lambda function in the console and retry.',
          'Manual deletion can cause additional drift and does not resolve the stuck custom resource.',
        ],
        [
          'Change the stack to a different Region.',
          'Stacks are Regional resources and cannot be moved.',
        ],
        [
          'Fix the cause and run continue-update-rollback, skipping the resources that cannot be rolled back if needed.',
          'This operation retries the rollback and can skip stuck resources to bring the stack back to a stable state.',
        ],
      ],
    ],
    'UPDATE_ROLLBACK_FAILED needs ContinueUpdateRollback. Resolve the underlying issue first, and use the resources-to-skip option only when a resource cannot be fixed.',
    [
      'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html',
      'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html',
    ],
  ),
  question(
    27,
    'development',
    ['bedrock', 'agents', 'action-groups', 'lambda'],
    'A team wants a Bedrock agent that can look up an order status and cancel an order by calling existing business logic that runs in Lambda. The agent must decide when to call each operation based on the user request. How should the developer expose the operations to the agent?',
    [
      ['B'],
      [
        [
          'Paste the Lambda function code into the agent instructions.',
          'The agent cannot execute code that is pasted into instructions.',
        ],
        [
          'Define an action group that describes the operations with an OpenAPI schema or function details and uses the Lambda function as the executor.',
          'The agent uses the descriptions to choose an action and invokes the Lambda function with the parameters.',
        ],
        [
          'Give the agent an S3 bucket and let it write shell commands.',
          'This does not provide a controlled interface to the business logic.',
        ],
        [
          'Convert the Lambda function into a Bedrock guardrail.',
          'Guardrails filter content and do not execute actions.',
        ],
      ],
    ],
    'Agents for Amazon Bedrock plan multistep tasks and call action groups. An action group maps operations that are described by a schema to a Lambda function.',
    [
      'https://docs.aws.amazon.com/bedrock/latest/userguide/agents-action-create.html',
      'https://docs.aws.amazon.com/bedrock/latest/userguide/agents-how.html',
    ],
  ),
  question(
    28,
    'security',
    ['bedrock', 'privatelink', 'vpc-endpoints'],
    'A Lambda function runs in private subnets with no internet route and calls Bedrock for inference on sensitive data. The security team requires that the traffic does not traverse the public internet. What should the developer configure?',
    [
      ['C'],
      [
        [
          'Attach an internet gateway to the VPC and assign public IPs to the function.',
          'This sends traffic over the public internet path, which the requirement prohibits.',
        ],
        [
          'Remove the function from the VPC.',
          'The function would then use the public service endpoint.',
        ],
        [
          'Create an interface VPC endpoint for bedrock-runtime, and allow the function security group to reach it.',
          'AWS PrivateLink keeps the traffic between the VPC and the service on the AWS network.',
        ],
        [
          'Create a gateway endpoint for Bedrock.',
          'Gateway endpoints exist only for S3 and DynamoDB.',
        ],
      ],
    ],
    'Use interface VPC endpoints for the Bedrock runtime API to reach it privately. Endpoint policies can further restrict which actions and models can be used through the endpoint.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html'],
  ),
  question(
    29,
    'deployment',
    ['sam', 'step-functions', 'definition-substitutions'],
    'A SAM template defines a Step Functions state machine by using a separate ASL file. The ASL file must reference the ARNs of Lambda functions that are created in the same template. How should the developer wire them together?',
    [
      ['A'],
      [
        [
          'Use AWS::Serverless::StateMachine with DefinitionUri and DefinitionSubstitutions that map placeholders in the file to the function ARNs.',
          'Substitutions inject resolved ARNs into the definition at deployment time.',
        ],
        [
          'Hard-code the function ARNs in the ASL file.',
          'Account IDs and generated names change between environments.',
        ],
        [
          'Create the state machine in the console and import it afterwards.',
          'This leaves the template out of sync with the real resource.',
        ],
        [
          'Place the ARNs in the function code instead.',
          'The state machine definition needs the ARNs for task states.',
        ],
      ],
    ],
    'SAM supports DefinitionUri for external ASL files and DefinitionSubstitutions to replace placeholders such as the function ARN. SAM can also generate the role through the Policies property.',
    [
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-resource-statemachine.html',
      'https://docs.aws.amazon.com/step-functions/latest/dg/concepts-sam.html',
    ],
  ),
  question(
    30,
    'troubleshooting',
    ['lambda', 'snapstart', 'ephemeral-storage'],
    'A developer enables Lambda SnapStart on a Java function through an update, and the update is rejected. The function was configured with 2,048 MB of ephemeral storage and does not use provisioned concurrency or EFS. What is the most likely reason, and the fix?',
    [
      ['B'],
      [
        [
          'SnapStart supports only the x86_64 architecture. Change the architecture to arm64.',
          'The architecture is not the limiting factor in this scenario.',
        ],
        [
          'SnapStart requires the default ephemeral storage size of 512 MB. Reduce the setting and enable SnapStart again.',
          'SnapStart is not compatible with ephemeral storage above 512 MB, so the configuration must be changed.',
        ],
        [
          'SnapStart requires an Application Load Balancer target.',
          'Load balancers are not required for SnapStart.',
        ],
        [
          'SnapStart is available only on $LATEST with no versions.',
          'SnapStart takes effect on published versions and is not limited to $LATEST.',
        ],
      ],
    ],
    'SnapStart has unsupported combinations: provisioned concurrency, EFS file systems, and ephemeral storage larger than 512 MB. Check the SnapStart prerequisites when enabling it fails.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/snapstart-activate.html',
    ],
  ),
  question(
    31,
    'development',
    ['eventbridge-pipes', 'dynamodb-streams', 'filtering'],
    'An EventBridge pipe reads a DynamoDB stream and sends events to an SQS queue. Only newly inserted items should be delivered, and updates and deletions should be ignored before they reach the target, with no custom code. What should the developer configure?',
    [
      ['D'],
      [
        [
          'A Lambda enrichment step that drops events other than inserts.',
          'This works but adds code and cost that a filter avoids.',
        ],
        [
          'A queue policy that rejects messages with an eventName of MODIFY.',
          'A queue policy controls who can send, and it does not inspect the message body.',
        ],
        ['A DynamoDB TTL attribute.', 'TTL deletes items and does not filter stream events.'],
        [
          'A source filter criteria with an event pattern that matches eventName INSERT.',
          'The pipe applies the filter on the stream records before they continue to the target.',
        ],
      ],
    ],
    'Pipes filtering uses the same pattern syntax as EventBridge rules. Records that do not match are dropped before enrichment and target, so you are not charged for invoking later stages.',
    ['https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes-event-filtering.html'],
  ),
  question(
    32,
    'security',
    ['step-functions', 'secrets-manager', 'execution-history'],
    'A workflow passes a third-party API key from the input of the execution to a task state. A security review finds that the key is visible in the execution history. What is the best remediation?',
    [
      ['A'],
      [
        [
          'Store the key in Secrets Manager and let the task that needs it retrieve it at run time with permissions on its role, so the value never appears in state data.',
          'Secrets are fetched where they are used and are not recorded in the execution input and output.',
        ],
        [
          'Encode the key with Base64 before passing it.',
          'Base64 is an encoding and not encryption.',
        ],
        [
          'Shorten the retention of the Region CloudTrail trail.',
          'This does not remove the key from the execution history.',
        ],
        [
          'Rename the input field to something unclear.',
          'This hides nothing from anyone who can read the history.',
        ],
      ],
    ],
    'Treat state input and output as potentially visible in history and logs. Pass references, such as a secret name or ARN, and read the sensitive value inside the component that needs it.',
    [
      'https://docs.aws.amazon.com/step-functions/latest/dg/security-best-practices.html',
      'https://docs.aws.amazon.com/secretsmanager/latest/userguide/best-practices.html',
    ],
  ),
  question(
    33,
    'deployment',
    ['cdk', 'environments', 'multi-account', 'context'],
    'A CDK app must deploy the same stack to a development account and a production account in different Regions. Production needs more memory and a longer log retention than development. Which two practices should the developer apply? (Select TWO.)',
    [
      ['A', 'C'],
      [
        [
          'Instantiate the stack for each target with an explicit env property that contains the account and Region.',
          'Explicit environments make the target account and Region known at synthesis, which is required for lookups and cross-account deployments.',
        ],
        [
          'Copy the stack class into two files and edit the numbers manually.',
          'Duplicated code drifts over time.',
        ],
        [
          'Pass per-environment settings as stack props or read them from context values, and keep one stack class.',
          'A single parameterized stack removes duplication while allowing environment differences.',
        ],
        [
          'Use the same physical resource names in both accounts for every resource.',
          'This is not necessary and can create conflicts in shared scenarios.',
        ],
        [
          'Deploy production manually from a laptop with administrator keys.',
          'Manual deployments with long-lived keys are unsafe and not repeatable.',
        ],
      ],
    ],
    'Use one stack definition with configuration per environment. Environment-agnostic stacks cannot use context lookups, so specify account and Region when you need them.',
    [
      'https://docs.aws.amazon.com/cdk/v2/guide/environments.html',
      'https://docs.aws.amazon.com/cdk/v2/guide/context.html',
    ],
  ),
  question(
    34,
    'troubleshooting',
    ['bedrock', 'converse', 'max-tokens'],
    'An application generates summaries by using the Bedrock Converse API. Some summaries end in the middle of a sentence. The response metadata shows stopReason with the value max_tokens. What should the developer do?',
    [
      ['C'],
      [
        [
          'Switch to a different AWS Region.',
          'The truncation is caused by the token limit and not by the Region.',
        ],
        [
          'Lower the temperature to 0.',
          'Temperature changes randomness and does not raise the output limit.',
        ],
        [
          'Increase maxTokens in the inference configuration, within the model limit, or ask for a shorter summary in the prompt.',
          'The model stopped because it reached the configured token limit, so the limit or the requested output length must change.',
        ],
        ['Add a retry on ThrottlingException.', 'No throttling error occurred.'],
      ],
    ],
    'Always inspect stopReason. end_turn means a natural finish, max_tokens means that the output hit the limit, and other values can indicate stop sequences, tool use, or guardrail interventions.',
    [
      'https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html',
      'https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html',
    ],
  ),
  question(
    35,
    'development',
    ['step-functions', 'express-workflows', 'api-gateway', 'synchronous'],
    'A REST API must start a short workflow of three Lambda steps and return the final result to the caller in the same HTTP response, in under 5 seconds. Which Step Functions design fits?',
    [
      ['D'],
      [
        [
          'A Standard workflow that is started with StartExecution, returning the execution ARN only.',
          'This starts the workflow asynchronously and does not return the final result.',
        ],
        [
          'A Standard workflow with a Wait state and client polling.',
          'Polling adds complexity and latency for a short synchronous workflow.',
        ],
        [
          'An Express workflow that is started with StartExecution through API Gateway.',
          'The asynchronous Express start also returns before completion.',
        ],
        [
          'An Express workflow that is started with StartSyncExecution, directly integrated from API Gateway.',
          'Synchronous Express executions return the workflow output in the response.',
        ],
      ],
    ],
    'Express workflows support synchronous execution through StartSyncExecution for short-lived, high-volume use cases. Standard workflows can be started asynchronously.',
    [
      'https://docs.aws.amazon.com/step-functions/latest/dg/concepts-standard-vs-express.html',
      'https://docs.aws.amazon.com/step-functions/latest/dg/connect-stepfunctions.html',
    ],
  ),
  question(
    36,
    'security',
    ['iam-identity-center', 'sdk', 'credential-provider-chain'],
    'A developer uses the AWS SDK for Python in a local script. The team uses IAM Identity Center and the developer has a named profile that was created by aws configure sso and has signed in with aws sso login. Which setup lets the script use those credentials without any access keys in code?',
    [
      ['B'],
      [
        [
          'Copy the temporary keys from the console into environment variables permanently.',
          'This is manual and the keys expire.',
        ],
        [
          'Create a boto3 session with the profile name, or set AWS_PROFILE, so that the SDK credential provider resolves the SSO session.',
          'Modern SDKs support the SSO token provider and fetch short-lived role credentials from the cached sign-in.',
        ],
        [
          'Hard-code the access portal URL as the access key ID.',
          'The portal URL is not a credential.',
        ],
        ['Disable the credential provider chain.', 'The script would then have no credentials.'],
      ],
    ],
    'SDKs and the CLI resolve SSO profiles automatically after sign-in. No long-lived keys are required, and credentials refresh until the SSO session expires.',
    [
      'https://docs.aws.amazon.com/sdkref/latest/guide/access-sso.html',
      'https://docs.aws.amazon.com/cli/latest/userguide/sso-configure-profile-token.html',
    ],
  ),
  question(
    37,
    'deployment',
    ['sam', 'api-gateway', 'openapi', 'include-transform'],
    'A team keeps its API definition in an OpenAPI file that is stored in an S3 bucket and wants a SAM template to create the API from it, with Lambda proxy integrations defined in that specification. Which two elements are needed in the template? (Select TWO.)',
    [
      ['A', 'D'],
      [
        [
          'AWS::Serverless::Api with DefinitionBody that uses the AWS::Include transform to load the OpenAPI file from S3.',
          'The include transform pulls the external definition into the template during deployment.',
        ],
        [
          'A Lambda layer that holds the OpenAPI file.',
          'Layers provide code to functions and do not define API Gateway resources.',
        ],
        ['An SQS queue for every route.', 'This is unrelated to defining REST API routes.'],
        [
          'x-amazon-apigateway-integration extensions in the OpenAPI document that point to the Lambda functions, for example through substitutions.',
          'These extensions tell API Gateway how each operation connects to its backend.',
        ],
        [
          'A CloudFront function that rewrites the paths.',
          'This does not create API methods or integrations.',
        ],
      ],
    ],
    'SAM can use an inline or external OpenAPI document as the DefinitionBody. API Gateway extensions in the document define integrations, authorizers, and validators.',
    [
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-resource-api.html',
      'https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-swagger-extensions-integration.html',
    ],
  ),
  question(
    38,
    'troubleshooting',
    ['step-functions', 'wait-for-task-token', 'timeouts', 'heartbeat'],
    'An execution of a Standard workflow has been in the Running state for three weeks. It stopped at a waitForTaskToken task, and the process that should send the callback crashed before sending the token back. The team wants such executions to fail and trigger alerts rather than wait for a full year. What should they have configured?',
    [
      ['A'],
      [
        [
          'A TimeoutSeconds value, and optionally HeartbeatSeconds, on the task so that the state fails with States.Timeout or States.HeartbeatTimeout if no callback arrives.',
          'A timeout bounds the wait, and a heartbeat detects a worker that stopped reporting.',
        ],
        ['A larger Lambda memory size.', 'No Lambda function is waiting for the token.'],
        [
          'An Express workflow type with the same definition.',
          'Express workflows do not support the waitForTaskToken pattern for long waits.',
        ],
        [
          'A CloudWatch alarm on the AWS account bill.',
          'This does not stop or fail a stuck execution.',
        ],
      ],
    ],
    'Without a timeout, a task can wait up to the one-year execution limit. Set TimeoutSeconds, and use HeartbeatSeconds with SendTaskHeartbeat for long running external work.',
    [
      'https://docs.aws.amazon.com/step-functions/latest/dg/sfn-stuck-execution.html',
      'https://docs.aws.amazon.com/step-functions/latest/dg/amazon-states-language-task-state.html',
    ],
  ),
  question(
    39,
    'development',
    ['bedrock', 'inference-parameters', 'prompt-engineering'],
    'A developer uses a foundation model on Bedrock to extract invoice fields into JSON. Running the same invoice twice sometimes produces different field values and formats. The team wants more deterministic and consistent output. Which changes help most?',
    [
      ['C'],
      [
        [
          'Increase the temperature and topP to the highest values.',
          'Higher values increase randomness and variation.',
        ],
        [
          'Remove the system prompt and all examples.',
          'Clear instructions and examples improve consistency.',
        ],
        [
          'Lower the temperature, give a precise system prompt with the required JSON schema, and include one or two examples.',
          'Lower randomness plus explicit format instructions yields more repeatable structured output.',
        ],
        [
          'Split the invoice across many requests with random order.',
          'This adds variation and loses context.',
        ],
      ],
    ],
    'Temperature and topP control sampling randomness, and prompts control format. For extraction tasks, use low temperature and clear structured instructions, and validate the output in code.',
    [
      'https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html',
      'https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html',
    ],
  ),
  question(
    40,
    'security',
    ['cdk', 'secrets-manager', 'dynamic-references'],
    'A CDK stack creates an RDS instance. A developer proposes to pass the master password to the construct by using SecretValue.unsafePlainText with a string that is stored in the repository. The security team rejects this. What is the correct alternative?',
    [
      ['D'],
      [
        ['Keep the plain text but encode it in Base64.', 'Encoding does not protect the value.'],
        [
          'Store the password in a cdk.context.json file that is committed.',
          'The file would store the secret in source control.',
        ],
        ['Put the password in the stack description.', 'Descriptions are visible metadata.'],
        [
          'Let the construct generate the credential in Secrets Manager, or reference an existing secret with SecretValue.secretsManager, so CloudFormation resolves it at deployment through a dynamic reference.',
          'The value is never written in the synthesized template or the repository.',
        ],
      ],
    ],
    'Avoid plain text secrets in CDK code and templates. Use generated secrets or dynamic references, which CloudFormation resolves at deployment without storing the value in the template.',
    [
      'https://docs.aws.amazon.com/cdk/api/v2/docs/aws-cdk-lib.SecretValue.html',
      'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/dynamic-references.html',
    ],
  ),
  question(
    41,
    'deployment',
    ['cdk-pipelines', 'manual-approval', 'shell-step'],
    'A CDK Pipelines pipeline deploys a staging stage and a production stage. The team wants integration tests to run against staging after it is deployed, and a person to approve before production begins. Which two additions should they make? (Select TWO.)',
    [
      ['B', 'E'],
      [
        [
          'A second repository with the same code.',
          'This duplicates code and does not add tests or approval.',
        ],
        [
          'A post step on the staging stage that is a ShellStep which runs the integration tests.',
          'Post steps run after the stage deployment and fail the pipeline if tests fail.',
        ],
        ['A CloudWatch dashboard for the staging account.', 'A dashboard does not stop a release.'],
        [
          'A cron job on a developer laptop that runs the tests.',
          'This is not part of the pipeline and is not reliable.',
        ],
        [
          'A ManualApprovalStep added as a pre step on the production stage.',
          'The pipeline pauses until an authorized person approves or rejects.',
        ],
      ],
    ],
    'CDK Pipelines stages accept pre and post steps. Use ShellStep for tests and ManualApprovalStep for gates.',
    [
      'https://docs.aws.amazon.com/cdk/api/v2/docs/aws-cdk-lib.pipelines.ManualApprovalStep.html',
      'https://docs.aws.amazon.com/cdk/v2/guide/cdk_pipeline.html',
    ],
  ),
  question(
    42,
    'development',
    ['step-functions', 'ecs', 'sync-integration'],
    'A Step Functions workflow must run a containerized data job on ECS Fargate and continue to the next state only after the task completes successfully, without the developer writing polling code. Which integration should the task state use?',
    [
      ['B'],
      [
        [
          'The request response pattern with ecs:runTask, and a Wait state loop that calls DescribeTasks.',
          'This works but requires polling logic that the service integration can handle.',
        ],
        [
          'The Run a Job pattern, with the resource arn:aws:states:::ecs:runTask.sync.',
          'The .sync suffix makes Step Functions wait until the ECS task completes.',
        ],
        [
          'An SNS topic that publishes the container logs.',
          'Logs do not control workflow progress.',
        ],
        [
          'A Pass state that sleeps for the expected time.',
          'A fixed sleep does not guarantee that the job has finished.',
        ],
      ],
    ],
    'Optimized service integrations support request response, Run a Job (.sync), and callback (.waitForTaskToken) patterns. Run a Job lets the workflow wait for supported jobs automatically.',
    [
      'https://docs.aws.amazon.com/step-functions/latest/dg/connect-ecs.html',
      'https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html',
    ],
  ),
  question(
    43,
    'development',
    ['lambda', 'sqs', 'maximum-concurrency'],
    'A Lambda function that is triggered by an SQS queue writes to a legacy database that supports at most 20 concurrent connections. During backlogs, Lambda scales up and overwhelms the database. The team wants the queue to keep growing instead of causing errors, while still using Lambda. What should the developer configure?',
    [
      ['A'],
      [
        [
          'A maximum concurrency setting on the SQS event source mapping, set below the database limit.',
          'This limits how many concurrent invocations the queue can trigger, without throttling the whole function.',
        ],
        [
          'A higher batch size of 10,000 on a standard queue.',
          'The limit for standard queues is lower, and batch size does not cap concurrency.',
        ],
        [
          'Disable the event source mapping at night only.',
          'This does not protect the database during busy periods.',
        ],
        [
          'Set the queue visibility timeout to zero.',
          'This makes messages immediately visible and increases retries.',
        ],
      ],
    ],
    'The maximum concurrency setting on an SQS event source mapping caps concurrent invocations for that source. It is more targeted than reserved concurrency on the function.',
    ['https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html'],
  ),
  question(
    44,
    'security',
    ['sam', 'policy-templates', 'least-privilege'],
    'A SAM function needs to read and write items in a single DynamoDB table that is defined in the same template. The developer wants a concise policy that is scoped to that table instead of a wildcard. Which SAM property should be used?',
    [
      ['C'],
      [
        ['The AdministratorAccess managed policy in the Policies list.', 'This is excessive.'],
        [
          'An inline policy with Action dynamodb:* and Resource *.',
          'This grants access to every table.',
        ],
        [
          'The Policies property with the DynamoDBCrudPolicy policy template and the TableName parameter set to the table.',
          'SAM policy templates expand to scoped IAM policies for the referenced resource.',
        ],
        [
          'The Events property with a DynamoDB event.',
          'This configures a stream trigger and does not grant read and write access.',
        ],
      ],
    ],
    'SAM policy templates provide common least-privilege policies, such as DynamoDBCrudPolicy and SQSPollerPolicy, and fill in resource ARNs from the parameters you supply.',
    [
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/serverless-policy-templates.html',
    ],
  ),
];
