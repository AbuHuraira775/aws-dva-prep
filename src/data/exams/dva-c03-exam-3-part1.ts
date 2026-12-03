import { question } from './dva-c03-exam-3-question';

export const dvaC03Exam3Part1 = [
  question(
    1,
    'development',
    ['bedrock', 'converse-api', 'lambda'],
    'A Lambda function calls an Anthropic Claude model on Amazon Bedrock by using InvokeModel with a model-specific JSON body. Product management now wants to compare Claude, Amazon Nova, and Llama models behind the same function, including a system prompt and multi-turn conversation history, without maintaining a different request and response format for each model family. Which change should the developer make?',
    [
      ['B'],
      [
        [
          'Keep InvokeModel and add a switch statement that builds each provider native payload by hand.',
          'This works but keeps the per-model payload maintenance that the team wants to eliminate.',
        ],
        [
          'Use the Bedrock Runtime Converse API, which accepts a unified messages structure, system prompts, and inference parameters across supported models.',
          'Converse provides one request and response shape for conversational models, so the model ID can be swapped with little code change.',
        ],
        [
          'Call the Bedrock control plane ListFoundationModels API to send each prompt.',
          'The control plane API lists models and does not run inference.',
        ],
        [
          'Fine-tune one model so that it accepts every provider format.',
          'Fine-tuning changes model behavior and does not unify the API request format.',
        ],
      ],
    ],
    'The Converse API normalizes messages, system prompts, tool configuration, and inference settings across models that support it. Use InvokeModel only when you need model-specific features that Converse does not expose.',
    [
      'https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html',
      'https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html',
    ],
  ),
  question(
    2,
    'security',
    ['iam-identity-center', 'abac', 'permission-sets'],
    'A company uses IAM Identity Center with an external identity provider. Hundreds of engineers across many teams need access to EC2 instances and S3 prefixes in several accounts, but only for resources that are tagged with the same department as the engineer. The company wants to avoid creating one permission set per department. What should the security team do?',
    [
      ['D'],
      [
        [
          'Create a separate permission set and a separate account assignment for every department and every account.',
          'This is the high-maintenance approach that the company wants to avoid.',
        ],
        [
          'Give every engineer AdministratorAccess and trust them to respect tags.',
          'This does not enforce department boundaries.',
        ],
        [
          'Use IAM users with a tag on each user and share the access keys with teams.',
          'IAM users with keys are long-lived credentials and do not scale to this use.',
        ],
        [
          'Enable attributes for access control in Identity Center so that the department attribute becomes a session tag, and write permission set policies that compare aws:PrincipalTag/department with the resource tag.',
          'Attribute-based access control lets a single permission set apply different access to each user based on identity attributes.',
        ],
      ],
    ],
    'ABAC in IAM Identity Center passes user attributes as principal tags in the role session. One permission set can then enforce tag matching across accounts.',
    [
      'https://docs.aws.amazon.com/singlesignon/latest/userguide/attributesforaccesscontrol.html',
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction_attribute-based-access-control.html',
    ],
  ),
  question(
    3,
    'deployment',
    ['cdk', 'aspects', 'annotations', 'governance'],
    'A platform team ships a CDK v2 app that many teams extend with their own stacks. The platform team must make sure that every S3 bucket that is defined anywhere in the app has versioning enabled, and the synthesis must fail with a clear message if it finds a bucket without server-side encryption. Which two CDK mechanisms should they combine? (Select TWO.)',
    [
      ['A', 'D'],
      [
        [
          'An Aspect that visits every construct in the tree and checks or modifies bucket properties.',
          'Aspects traverse all constructs during synthesis, so one rule can apply to code that other teams write.',
        ],
        [
          'A cdk.json context value named enforceBuckets set to true.',
          'Context values are inputs that code can read and they do not enforce rules on their own.',
        ],
        [
          'A post-deployment Lambda function that scans buckets once a day.',
          'This detects problems after deployment and does not stop synthesis.',
        ],
        [
          'Annotations.of(node).addError() inside the Aspect when a bucket lacks encryption.',
          'An error annotation causes synthesis to fail and shows the message to the developer.',
        ],
        [
          'The RemovalPolicy.RETAIN setting on every stack.',
          'A removal policy controls deletion behavior and not validation of bucket settings.',
        ],
      ],
    ],
    'Aspects implement the visitor pattern over the construct tree, and annotations report info, warnings, or errors at synth time. Together they are a lightweight policy-as-code mechanism.',
    [
      'https://docs.aws.amazon.com/cdk/v2/guide/aspects.html',
      'https://docs.aws.amazon.com/cdk/api/v2/docs/aws-cdk-lib.Annotations.html',
    ],
  ),
  question(
    4,
    'troubleshooting',
    ['step-functions', 'payload-limit', 's3'],
    'A Standard Step Functions workflow calls a Lambda function that returns a JSON report of about 400 KB. The execution fails right after the task with the error States.DataLimitExceeded. The next state needs only a summary and a pointer to the full report. What is the best fix?',
    [
      ['A'],
      [
        [
          'Write the full report to S3 inside the function and return only the S3 location and the summary fields.',
          'State input and output are limited to 256 KiB, so large data should be stored outside the state and referenced by key.',
        ],
        [
          'Increase the state machine timeout.',
          'The failure is a payload size limit and not a timeout.',
        ],
        [
          'Change the workflow type to Express to raise the payload limit.',
          'Express workflows have the same payload limit for state data.',
        ],
        [
          'Compress the JSON with ResultSelector.',
          'ResultSelector reshapes JSON but cannot compress it, and the Lambda output has already exceeded the limit.',
        ],
      ],
    ],
    'Step Functions limits the size of data that passes between states to 256 KiB. Pass references to S3 objects and use ResultPath, OutputPath, or ResultSelector to keep only what the workflow needs.',
    [
      'https://docs.aws.amazon.com/step-functions/latest/dg/service-quotas.html',
      'https://docs.aws.amazon.com/step-functions/latest/dg/input-output-resultpath.html',
    ],
  ),
  question(
    5,
    'development',
    ['bedrock', 'knowledge-bases', 'rag'],
    'A support portal must answer employee questions by using the content of internal PDF manuals stored in S3, and each answer must include citations to the source passages. The team wants a managed approach that handles chunking, embedding, vector storage, retrieval, and prompt augmentation instead of building a pipeline. Which solution fits best?',
    [
      ['C'],
      [
        [
          'Call InvokeModel with the entire set of PDFs pasted into every prompt.',
          'The documents will not fit into the context window and every request would be very costly.',
        ],
        [
          'Fine-tune a foundation model on the PDFs and ask it to quote page numbers.',
          'A fine-tuned model can still hallucinate sources, and fine-tuning does not provide retrieval with citations.',
        ],
        [
          'Create an Amazon Bedrock knowledge base with the S3 bucket as a data source and call the RetrieveAndGenerate API.',
          'A knowledge base manages ingestion and retrieval, and the response includes citations to the retrieved chunks.',
        ],
        [
          'Store the PDFs in DynamoDB attributes and use a Scan with a contains filter.',
          'This does not provide semantic search or generation.',
        ],
      ],
    ],
    'Knowledge bases for Amazon Bedrock implement retrieval augmented generation. RetrieveAndGenerate retrieves relevant chunks, builds the prompt, calls the model, and returns citations.',
    [
      'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html',
      'https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_RetrieveAndGenerate.html',
    ],
  ),
  question(
    6,
    'security',
    ['bedrock', 'guardrails', 'pii'],
    'A customer-facing assistant that is built on Amazon Bedrock must never discuss investment advice, and it must mask email addresses and phone numbers in both the user prompts and the model responses. The team wants a configurable control that is independent of the chosen model. What should they use?',
    [
      ['B'],
      [
        [
          'A longer system prompt that asks the model to avoid those topics.',
          'Prompts can be bypassed and do not guarantee masking of sensitive data.',
        ],
        [
          'Amazon Bedrock Guardrails with a denied topic and sensitive information filters, which are attached to the inference call.',
          'Guardrails evaluate inputs and outputs against configured policies, and they can block topics and mask PII independent of the model.',
        ],
        [
          'An S3 bucket policy on the training data.',
          'The model is a managed foundation model and bucket policies do not govern its responses.',
        ],
        ['A CloudWatch alarm on model latency.', 'An alarm gives no control over content.'],
      ],
    ],
    'Guardrails provide content filters, denied topics, word filters, sensitive information filters, and contextual grounding checks. They can be applied through the Converse API or the standalone ApplyGuardrail API.',
    [
      'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html',
      'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html',
    ],
  ),
  question(
    7,
    'deployment',
    ['sam', 'sam-build', 'native-dependencies'],
    'A developer builds a Python Lambda function on a laptop that runs macOS on Apple silicon. The function uses a library with native extensions and is configured for the x86_64 architecture. After sam deploy, the function fails on import with a shared library error. What should the developer change in the workflow?',
    [
      ['D'],
      [
        [
          'Run sam local start-api and deploy the local container.',
          'The local API emulator does not package native dependencies for the cloud environment.',
        ],
        [
          'Increase the function memory to 3,008 MB.',
          'Memory size has no influence on binary compatibility.',
        ],
        [
          'Switch the runtime to a newer version without any other change.',
          'A new runtime version does not rebuild binaries for the correct platform.',
        ],
        [
          'Run sam build with the use-container option so that dependencies compile in a Lambda-like image, and make sure that the build architecture matches the function architecture.',
          'Building in a container that mirrors the Lambda environment produces compatible binaries for the target architecture.',
        ],
      ],
    ],
    'Native dependencies must be compiled for the Lambda runtime OS and CPU architecture. sam build --use-container is the typical solution when the local machine differs.',
    [
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-build.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html',
    ],
  ),
  question(
    8,
    'troubleshooting',
    ['eventbridge-pipes', 'dynamodb-streams', 'dead-letter-queue'],
    'An EventBridge pipe reads from a DynamoDB stream and invokes a Lambda function target. One malformed record fails every time, and the pipe retries it until it expires, which delays all later records in that shard. The team needs the pipe to skip the bad record after a small number of attempts and keep the failed record for later analysis. What should they configure?',
    [
      ['C'],
      [
        [
          'A larger batch size on the source.',
          'A larger batch does not stop retries of a failing record.',
        ],
        [
          'An EventBridge archive on the default event bus.',
          'The pipe does not send source records to that archive.',
        ],
        [
          'Maximum retry attempts and maximum record age on the pipe source, with an SQS or SNS dead-letter configuration for discarded records.',
          'These settings limit the retries for a stream record and send the metadata of discarded records to the dead-letter destination.',
        ],
        [
          'A second pipe with the same source and target.',
          'Two pipes would process the same bad record twice.',
        ],
      ],
    ],
    'For stream and queue sources, pipes support retry limits, maximum record age, partial batch handling, and a dead-letter configuration. Use them to prevent one poison record from blocking a shard.',
    [
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes-error-troubleshooting.html',
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes-dynamodb.html',
    ],
  ),
  question(
    9,
    'development',
    ['step-functions', 'callback', 'wait-for-task-token'],
    'An expense workflow in Step Functions must pause until a manager approves or rejects a request, which may take several days. The manager receives an email that contains approve and reject links, which call an API Gateway endpoint. The workflow must resume with the manager decision and must not use polling loops. How should the developer implement this?',
    [
      ['A'],
      [
        [
          'Use a Task state with the waitForTaskToken integration pattern, send the token in the email link, and have the API handler call SendTaskSuccess or SendTaskFailure with that token.',
          'The execution pauses at the task and resumes only when the callback uses the matching token.',
        ],
        [
          'Use a Wait state of 7 days and then read the decision from DynamoDB.',
          'A fixed wait delays everything and does not resume when the decision is made.',
        ],
        [
          'Use an Express workflow with a Lambda function that sleeps in a loop.',
          'Express workflows have a short maximum duration, and sleeping in Lambda is capped by its timeout.',
        ],
        [
          'Use a Pass state that writes the token to CloudWatch Logs.',
          'A Pass state does not pause execution.',
        ],
      ],
    ],
    'The callback pattern pauses a Standard workflow for up to a year until an external process returns the task token. Use a heartbeat or timeout to avoid executions that wait forever.',
    [
      'https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token',
      'https://docs.aws.amazon.com/step-functions/latest/dg/callback-task-sample-sqs.html',
    ],
  ),
  question(
    10,
    'security',
    ['bedrock', 'iam', 'least-privilege'],
    'A Lambda function calls the Bedrock Converse API for a single approved foundation model in us-east-1. The security team wants the execution role to allow only that use and nothing more. Which statement is the most appropriate?',
    [
      ['B'],
      [
        [
          'Allow bedrock:* on all resources.',
          'This allows every Bedrock action on every model and resource.',
        ],
        [
          'Allow bedrock:InvokeModel on the ARN of the approved foundation model in us-east-1.',
          'The Converse API is authorized with the InvokeModel permission, so scoping it to one model ARN limits the function to that model.',
        ],
        [
          'Attach AdministratorAccess so that model access is never an issue.',
          'Administrator access is far broader than required.',
        ],
        ['Allow only bedrock:ListFoundationModels.', 'Listing models does not allow inference.'],
      ],
    ],
    'Scope Bedrock inference permissions to specific model ARNs. If you invoke through a cross-Region inference profile, the policy also needs the inference profile ARN and the underlying model ARNs in the target Regions.',
    [
      'https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_service-with-iam.html',
      'https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles-prereq.html',
    ],
  ),
  question(
    11,
    'deployment',
    ['cdk', 'cdk-pipelines', 'self-mutation'],
    'A team defines its CI/CD pipeline with AWS CDK. Developers frequently add new deployment stages to the CDK code. The team wants the pipeline to update itself when a commit changes the pipeline definition, instead of someone running cdk deploy manually. Which solution fits?',
    [
      ['C'],
      [
        [
          'A hand-written CodePipeline in the console that nobody edits.',
          'This would not follow the code definition.',
        ],
        [
          'The CDK Pipelines module with selfMutation turned off.',
          'With self-mutation off, pipeline changes need a manual deployment.',
        ],
        [
          'The CDK Pipelines module (CodePipeline construct) with its default self-mutation, which adds an UpdatePipeline stage.',
          'The pipeline first updates itself from the new code, then runs the deployment stages.',
        ],
        [
          'AWS CloudFormation StackSets targeted at the pipeline account.',
          'StackSets deploy templates to many accounts and Regions but they do not mutate a pipeline from a source commit.',
        ],
      ],
    ],
    'CDK Pipelines is a continuous delivery construct library for CDK apps. By default it self-mutates, so adding a stage to code triggers an update of the pipeline itself.',
    [
      'https://docs.aws.amazon.com/cdk/v2/guide/cdk_pipeline.html',
      'https://docs.aws.amazon.com/cdk/api/v2/docs/aws-cdk-lib.pipelines-readme.html',
    ],
  ),
  question(
    12,
    'troubleshooting',
    ['bedrock', 'throttling', 'retries'],
    'A batch job invokes a Bedrock model from many Lambda functions in parallel. During peaks, a share of the calls fail with ThrottlingException, and the job does not retry them. What is the most appropriate response?',
    [
      ['D'],
      [
        ['Catch the exception and ignore the failed items.', 'Dropping items causes data loss.'],
        [
          'Retry immediately in a tight loop with no delay.',
          'Immediate retries from many callers worsen the throttling.',
        ],
        ['Switch all calls to the control plane API.', 'The control plane does not run inference.'],
        [
          'Use exponential backoff with jitter in the SDK retry configuration, reduce concurrency where possible, and request a higher quota or use cross-Region inference for sustained load.',
          'Backoff spreads retries over time, and quotas or inference profiles raise throughput for sustained demand.',
        ],
      ],
    ],
    'Throttling is expected under burst load. Handle it with backoff and jitter, control concurrency, and plan quota or provisioned throughput for steady high volume.',
    [
      'https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html',
      'https://docs.aws.amazon.com/general/latest/gr/api-retries.html',
    ],
  ),
  question(
    13,
    'development',
    ['step-functions', 'error-handling', 'retry', 'catch'],
    'A Step Functions task invokes a Lambda function that charges a payment card. The function sometimes fails with transient Lambda service errors or throttling, which should be retried with exponential backoff. It can also raise a custom InvalidCardError, which must not be retried and must move the workflow to a RefundOrder state. Which two configurations meet these requirements? (Select TWO.)',
    [
      ['A', 'B'],
      [
        [
          'A Retry block for Lambda.ServiceException, Lambda.AWSLambdaException, Lambda.SdkClientException, and Lambda.TooManyRequestsException, with IntervalSeconds, MaxAttempts, and BackoffRate.',
          'Retriers match specific transient errors and back off between attempts.',
        ],
        [
          'A Catch block that matches InvalidCardError and transitions to RefundOrder.',
          'Catchers route a named error to a fallback state after any retries are exhausted or when no retrier matches.',
        ],
        [
          'A Try block around the task, written in the Amazon States Language.',
          'The language has no Try field, and error handling uses Retry and Catch.',
        ],
        [
          'A Retry block for States.ALL with 100 attempts and an interval of 0 seconds.',
          'This would retry the permanent InvalidCardError many times and with no delay.',
        ],
        [
          'Change the state machine type to Express so that errors are retried by default.',
          'Express workflows do not remove the need to define retriers and catchers.',
        ],
      ],
    ],
    'Retry handles transient failures with backoff, and Catch routes specific errors to a compensation path. Order matters because the first matching retrier or catcher is used.',
    [
      'https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html',
      'https://docs.aws.amazon.com/step-functions/latest/dg/bp-lambda-serviceexception.html',
    ],
  ),
  question(
    14,
    'security',
    ['iam-identity-center', 'permission-sets', 'provisioning'],
    'An administrator edits a permission set in IAM Identity Center to add an S3 read policy. Engineers who are assigned to that permission set in several member accounts report that they still get AccessDenied for S3 after signing in again. What should the administrator do?',
    [
      ['A'],
      [
        [
          'Re-provision the permission set so that the updated policies are applied to the roles in the assigned accounts.',
          'Permission set changes are pushed to the accounts when the permission set is provisioned again.',
        ],
        [
          'Ask each engineer to create a new IAM user.',
          'This introduces long-lived credentials and bypasses Identity Center.',
        ],
        [
          'Delete the identity provider and recreate it.',
          'The identity provider is not the cause of a missing permission.',
        ],
        [
          'Wait one year for the policy to propagate.',
          'Propagation is not that slow and provisioning is an explicit step.',
        ],
      ],
    ],
    'Identity Center creates an IAM role in each assigned account. When you change a permission set, you must provision it again so that the managed roles are updated.',
    [
      'https://docs.aws.amazon.com/singlesignon/latest/userguide/permsetsprovision.html',
      'https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html',
    ],
  ),
  question(
    15,
    'deployment',
    ['sam', 'connectors', 'least-privilege'],
    'A SAM template defines a Lambda function, an SQS queue, and a DynamoDB table. A developer wants the function to read from the queue and write to the table with generated least-privilege permissions, without writing IAM policy documents by hand. Which SAM feature should be used?',
    [
      ['C'],
      [
        [
          'AWS::Serverless::Connector resources that declare the source, the destination, and the needed permissions such as Read or Write.',
          'Connectors generate scoped policies between supported resources, which keeps the permissions explicit and minimal.',
        ],
        ['The AdministratorAccess managed policy on the function.', 'This is not least privilege.'],
        [
          'The Globals section with a wildcard Resource.',
          'A wildcard resource is broader than needed.',
        ],
        [
          'A custom resource that attaches a policy at deploy time.',
          'This adds complexity compared with the built-in feature.',
        ],
      ],
    ],
    'SAM connectors express intent such as function Read from queue and Write to table, and SAM creates the required policies. They support many common source and destination pairs.',
    [
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/managing-permissions-connectors.html',
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-resource-connector.html',
    ],
  ),
  question(
    16,
    'troubleshooting',
    ['step-functions', 'express-workflows', 'cloudwatch-logs'],
    'A team runs an Express Step Functions workflow that is started from API Gateway. Some executions fail, but the Step Functions console shows no execution history for them, so the team cannot see which state failed or what the input was. What should the developer do?',
    [
      ['D'],
      [
        [
          'Switch the console to a different Region and refresh.',
          'The workflow is in the correct Region and refreshing does not create history.',
        ],
        [
          'Use the GetExecutionHistory API on each failed execution.',
          'Express executions do not keep history that is returned by that API.',
        ],
        [
          'Increase the timeout of the Express workflow.',
          'A longer timeout does not store history.',
        ],
        [
          'Enable logging for the state machine to a CloudWatch Logs log group, with an appropriate level and execution data included if needed.',
          'Express workflow execution details are delivered to CloudWatch Logs, which allows analysis of failed executions.',
        ],
      ],
    ],
    'Standard workflows keep execution history in the service, while Express workflows rely on CloudWatch Logs. Choose a log level of ALL or ERROR, and include execution data only when it is safe to log.',
    [
      'https://docs.aws.amazon.com/step-functions/latest/dg/cw-logs.html',
      'https://docs.aws.amazon.com/step-functions/latest/dg/concepts-standard-vs-express.html',
    ],
  ),
  question(
    17,
    'development',
    ['bedrock', 'converse-stream', 'conversation-history'],
    'A chat feature calls a Bedrock model through the Converse API. Users complain that answers appear only after the full response is generated, and that the assistant forgets what was said earlier in the same conversation. Which two changes should the developer make? (Select TWO.)',
    [
      ['B', 'D'],
      [
        [
          'Increase the temperature to the maximum value.',
          'Temperature controls randomness and neither streams output nor adds memory.',
        ],
        [
          'Use ConverseStream and forward the response chunks to the client as they arrive.',
          'Streaming improves perceived latency because users can read the text while it is generated.',
        ],
        [
          'Rely on Bedrock to remember the conversation by sending the same session ID with each Converse call.',
          'The Converse API is stateless and has no server-side conversation memory.',
        ],
        [
          'Send the earlier user and assistant messages in the messages array of every request, within the context window of the model.',
          'The model only sees what is in the request, so the application must supply the conversation history.',
        ],
        [
          'Set maxTokens to 1 so that the model answers faster.',
          'This truncates answers and does not add memory or streaming.',
        ],
      ],
    ],
    'Foundation model calls are stateless. Applications keep and resend the conversation history, and streaming APIs return partial output as it is generated.',
    [
      'https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference-call.html',
      'https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ConverseStream.html',
    ],
  ),
  question(
    18,
    'security',
    ['iam', 'oidc', 'github-actions', 'sts'],
    'A CI workflow in a GitHub repository deploys infrastructure to AWS. The security team prohibits storing IAM access keys as GitHub secrets, and the deployment must be allowed only from the main branch of one repository. Which approach should the team use?',
    [
      ['A'],
      [
        [
          'Configure an IAM OIDC identity provider for GitHub and a role whose trust policy allows sts:AssumeRoleWithWebIdentity with conditions on the token audience and subject for the repository and branch.',
          'The workflow exchanges its short-lived OIDC token for temporary credentials, and the conditions restrict who can assume the role.',
        ],
        [
          'Create an IAM user and store the keys in an encrypted repository secret.',
          'This still uses long-lived keys.',
        ],
        [
          'Use the account root user access keys with a long expiry.',
          'Root keys must not be used for automation.',
        ],
        [
          'Publish the keys in the repository wiki with limited visibility.',
          'This exposes credentials.',
        ],
      ],
    ],
    'OIDC federation gives CI systems temporary credentials without stored secrets. Always add conditions on the sub and aud claims in the role trust policy.',
    [
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html',
      'https://docs.github.com/en/actions/security-for-github-actions/security-hardening-your-deployments/configuring-openid-connect-in-amazon-web-services',
    ],
  ),
  question(
    19,
    'deployment',
    ['cdk', 'custom-resources', 'aws-custom-resource'],
    'A CDK stack must call a single AWS API once during deployment, for example to seed a configuration value with an SDK call, and again on update or delete if values change. The team does not want to write and package a Lambda function by hand. Which construct helps?',
    [
      ['B'],
      [
        ['A raw CfnOutput.', 'Outputs export values and do not call APIs.'],
        [
          'AwsCustomResource, which makes SDK calls on create, update, and delete through a provider that the CDK creates.',
          'This construct wraps the provider framework so that an SDK call can be defined declaratively.',
        ],
        [
          'A Removal policy of DESTROY.',
          'A removal policy decides what happens to a resource on stack deletion and does not call an API.',
        ],
        [
          'Aspects.add on the stack.',
          'Aspects inspect the construct tree during synthesis and do not call AWS APIs at deploy time.',
        ],
      ],
    ],
    'For one-off API calls during a CloudFormation deployment, AwsCustomResource avoids writing a custom handler. For more complex logic, use the Provider framework with your own handler.',
    [
      'https://docs.aws.amazon.com/cdk/api/v2/docs/aws-cdk-lib.custom_resources.AwsCustomResource.html',
      'https://docs.aws.amazon.com/cdk/v2/guide/cfn-layer.html',
    ],
  ),
  question(
    20,
    'development',
    ['lambda', 'response-streaming', 'function-url', 'bedrock'],
    'A Node.js Lambda function calls ConverseStream on Bedrock and must stream tokens to a browser as they are generated, without API Gateway in front of it. Which configuration enables this?',
    [
      ['C'],
      [
        [
          'Return a very large JSON body from a normal handler.',
          'A normal handler returns the full response at the end of execution.',
        ],
        [
          'Use a Lambda function URL with the default BUFFERED invoke mode.',
          'Buffered mode collects the response before sending it.',
        ],
        [
          'Use a function URL with the RESPONSE_STREAM invoke mode and write the output by wrapping the handler with the response streaming helper.',
          'Response streaming lets the function send data progressively to the client.',
        ],
        [
          'Write each token to a file in /tmp and ask the browser to poll the file.',
          'Files in /tmp are not reachable by clients.',
        ],
      ],
    ],
    'Lambda response streaming is available through function URLs with the invoke mode set to RESPONSE_STREAM. It improves time to first byte and supports larger responses than buffered mode.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/configuration-response-streaming.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html',
    ],
  ),
  question(
    21,
    'development',
    ['eventbridge-pipes', 'step-functions', 'invocation-type'],
    'An EventBridge pipe reads messages from an SQS queue and targets a Standard Step Functions state machine. Creating the pipe with the invocation type REQUEST_RESPONSE fails validation. What should the developer set?',
    [
      ['A'],
      [
        [
          'FIRE_AND_FORGET, because Standard workflows can only be started asynchronously from a pipe.',
          'A pipe can wait for a synchronous result only from an Express workflow, so Standard workflows use asynchronous invocation.',
        ],
        [
          'SYNC for Standard workflows, because they return the result immediately.',
          'Standard workflows do not support synchronous starts from a pipe.',
        ],
        [
          'LAMBDA_INVOKE as the invocation type.',
          'This is not an invocation type for Step Functions targets.',
        ],
        [
          'No invocation type, and a larger batch size.',
          'The invocation type is still required, and a batch size does not fix the validation.',
        ],
      ],
    ],
    'For Step Functions targets, Standard workflows use FIRE_AND_FORGET, while Express workflows can use REQUEST_RESPONSE or FIRE_AND_FORGET.',
    [
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes-event-target.html',
      'https://docs.aws.amazon.com/eventbridge/latest/pipes-reference/API_PipeTargetStateMachineParameters.html',
    ],
  ),
  question(
    22,
    'security',
    ['iam', 'bedrock', 'condition-keys', 'regions'],
    'A company allows developers to experiment with Amazon Bedrock, but data residency rules state that inference may run only in eu-central-1 and eu-west-1. The security team wants a guardrail that applies even when developers have broad Bedrock permissions in their roles. Which solution is the most direct?',
    [
      ['B'],
      [
        [
          'Tell developers verbally to use European Regions.',
          'This is not an enforceable control.',
        ],
        [
          'Add a service control policy or IAM policy that denies Bedrock actions when aws:RequestedRegion is not one of the approved Regions.',
          'An explicit deny with the global condition key blocks calls to other Regions regardless of other allows.',
        ],
        [
          'Delete the CloudWatch log groups in other Regions.',
          'Logs do not control where a request is sent.',
        ],
        [
          'Enable S3 Versioning in eu-central-1.',
          'Versioning is unrelated to the Region of inference calls.',
        ],
      ],
    ],
    'The aws:RequestedRegion condition key, used in a deny statement or an SCP, is the standard way to restrict API usage to approved Regions. Explicit denies override allows.',
    [
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-requestedregion',
      'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_examples_general.html',
    ],
  ),
];
