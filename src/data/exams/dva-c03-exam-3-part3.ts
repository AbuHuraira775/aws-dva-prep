import { question } from './dva-c03-exam-3-question';

export const dvaC03Exam3Part3 = [
  question(
    45,
    'development',
    ['bedrock', 'converse-api', 'tool-use'],
    'A developer builds an assistant with the Bedrock Converse API. The assistant must be able to look up live shipping status by calling an internal function when a user asks about a parcel. The model decides when a lookup is needed. How should the developer implement this?',
    [
      ['D'],
      [
        [
          'Include the full shipping database in the system prompt.',
          'The data is live and large, and it would not fit in every prompt.',
        ],
        [
          'Ask the model to return a Lambda ARN and let Bedrock invoke it directly.',
          'The Converse API does not call your functions for you.',
        ],
        [
          'Disable the model and search with string matching.',
          'This removes the language understanding that was required.',
        ],
        [
          'Define the function in toolConfig. When the response has stopReason tool_use, run the function in the application and send the result back as a toolResult message in the next Converse call.',
          'The model requests a tool call, the application executes it, and the model uses the result to produce the final answer.',
        ],
      ],
    ],
    'Tool use lets a model request the execution of functions that you describe. Your code runs the tool and returns the output, and the model then continues the conversation with that information.',
    [
      'https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use.html',
      'https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use-inference-call.html',
    ],
  ),
  question(
    46,
    'security',
    ['iam-identity-center', 'permission-sets', 'customer-managed-policies'],
    'A permission set in IAM Identity Center references a customer managed policy named AuditReadOnly. After the permission set is assigned to a member account, provisioning fails for that account with an error that the policy cannot be found. What is the likely cause?',
    [
      ['B'],
      [
        [
          'Customer managed policies are not supported in permission sets.',
          'Permission sets can reference customer managed policies by name and path.',
        ],
        [
          'A customer managed policy with the same name and path must already exist in every target account, and it does not exist in this one.',
          'Identity Center attaches the policy by name, so each account must contain it before provisioning.',
        ],
        [
          'The policy must be created in the management account only.',
          'The reference resolves in the target account.',
        ],
        [
          'The permission set name has to match the policy ARN.',
          'The permission set name and the policy name are independent.',
        ],
      ],
    ],
    'A permission set can include AWS managed policies, customer managed policies, inline policies, and a permissions boundary. For customer managed policies, create the policy with the same name and path in each target account first.',
    ['https://docs.aws.amazon.com/singlesignon/latest/userguide/howtocmp.html'],
  ),
  question(
    47,
    'deployment',
    ['sam', 'deployment-preference', 'auto-publish-alias', 'alarms'],
    'A SAM template deploys a Lambda function that is invoked through an alias. The team wants each deployment to shift 10 percent of traffic to the new version for 10 minutes and roll back automatically when a CloudWatch alarm for errors fires. Which two settings are needed? (Select TWO.)',
    [
      ['A', 'C'],
      [
        [
          'AutoPublishAlias on the function, so that SAM publishes a version and updates the alias on each deployment.',
          'Traffic shifting works between versions behind an alias, which SAM manages with this property.',
        ],
        [
          'Set MemorySize to 10240 on the function.',
          'Memory does not control deployment traffic shifting.',
        ],
        [
          'DeploymentPreference with Type Canary10Percent10Minutes and an Alarms list that refers to the error alarm.',
          'SAM creates the CodeDeploy resources and rolls back if a listed alarm goes into the alarm state.',
        ],
        ['Set ReservedConcurrentExecutions to zero.', 'This stops the function from running.'],
        [
          'Add a second stack that deletes the first stack.',
          'This is not a gradual deployment strategy.',
        ],
      ],
    ],
    'SAM integrates with CodeDeploy for Lambda traffic shifting. Add pre and post traffic hooks when you need validation functions to run during the deployment.',
    [
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/automate-safe-lambda-deployments.html',
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-property-function-deploymentpreference.html',
    ],
  ),
  question(
    48,
    'troubleshooting',
    ['cdk', 'cloudformation', 'physical-names', 'replacement'],
    'A CDK app defines a DynamoDB table with an explicit tableName property. A change that requires replacement of the table fails during deployment with an error that a resource with that name already exists. What is the best long-term fix?',
    [
      ['A'],
      [
        [
          'Remove the explicit physical name so that CloudFormation generates a unique name, and pass the generated name to consumers by reference.',
          'Generated names allow CloudFormation to create the replacement before it deletes the old resource.',
        ],
        [
          'Delete the stack and hope that the data is not needed.',
          'This causes data loss and downtime.',
        ],
        [
          'Rename the AWS account.',
          'The resource name conflict is not related to the account name.',
        ],
        [
          'Use cdk synth with the force flag.',
          'Synthesis does not resolve a naming conflict during deployment.',
        ],
      ],
    ],
    'A custom replacement needs a new physical resource before the old one is removed. With a hard-coded name, both cannot exist, so avoid explicit physical names unless they are truly required.',
    [
      'https://docs.aws.amazon.com/cdk/v2/guide/resources.html#resources-physical-names',
      'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-dynamodb-table.html',
    ],
  ),
  question(
    49,
    'development',
    ['eventbridge-pipes', 'sqs', 'batching'],
    'An EventBridge pipe reads from an SQS queue and invokes a Lambda function as the target. Traffic is low and each invocation handles one message, which causes many short invocations. The team wants fewer invocations that process up to 50 messages together, and is fine with waiting up to 20 seconds to fill a batch. What should they configure?',
    [
      ['C'],
      [
        ['A larger visibility timeout only.', 'The visibility timeout does not control batching.'],
        [
          'A Lambda reserved concurrency of 50.',
          'This limits concurrency and does not combine messages.',
        ],
        [
          'A batch size of 50 and a maximum batching window of 20 seconds on the pipe source.',
          'The pipe collects messages until the size is reached or the window ends, and then invokes the target once.',
        ],
        [
          'A DLQ with a maximum receive count of 50.',
          'A dead-letter queue handles failures, not batching.',
        ],
      ],
    ],
    'Pipes support batch size and a maximum batching window for sources such as SQS, Kinesis, and DynamoDB streams. Batching lowers the number of target invocations at the cost of some latency.',
    [
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes-batching-concurrency.html',
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes-sqs.html',
    ],
  ),
  question(
    50,
    'security',
    ['iam-identity-center', 'mfa', 'identity-source'],
    'A company uses the built-in IAM Identity Center directory as its identity source. The security team requires that every workforce user completes multi-factor authentication each time that they sign in to the AWS access portal. Where should the team configure this?',
    [
      ['D'],
      [
        [
          'In each IAM user profile in every member account.',
          'The users sign in through Identity Center and not through IAM users.',
        ],
        [
          'In the S3 bucket policy of the logging account.',
          'Bucket policies do not control portal sign-in.',
        ],
        ['In the VPC route tables.', 'Network routing does not enforce MFA.'],
        [
          'In the IAM Identity Center authentication settings, by requiring MFA at every sign-in and choosing the allowed device types.',
          'Identity Center can prompt users for MFA and can be set to require it on every sign-in.',
        ],
      ],
    ],
    'When Identity Center is the identity source, MFA is configured in its settings. With an external identity provider, MFA is normally enforced by that provider instead.',
    [
      'https://docs.aws.amazon.com/singlesignon/latest/userguide/mfa-configure.html',
      'https://docs.aws.amazon.com/singlesignon/latest/userguide/mfa-enable.html',
    ],
  ),
  question(
    51,
    'deployment',
    ['cdk', 'hotswap', 'development-workflow'],
    'A developer iterates on a Lambda function in a CDK app and wants code changes in a personal development stack to appear within seconds, instead of waiting for a full CloudFormation update for every small edit. This must not be used for production. Which command fits?',
    [
      ['B'],
      [
        [
          'cdk destroy followed by cdk deploy on every change.',
          'This is slow and removes the stack each time.',
        ],
        [
          'cdk deploy with the hotswap option, in the development account only.',
          'Hotswap updates supported resources directly through service APIs, and it introduces drift from the template, so it is for development.',
        ],
        [
          'cdk bootstrap on every change.',
          'Bootstrapping prepares an environment and does not deploy code.',
        ],
        ['cdk synth with the quiet option.', 'Synthesis generates templates and deploys nothing.'],
      ],
    ],
    'cdk deploy --hotswap and cdk watch speed up development by bypassing CloudFormation for supported changes. The documentation recommends not using them for production deployments.',
    [
      'https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-deploy.html',
      'https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-watch.html',
    ],
  ),
  question(
    52,
    'troubleshooting',
    ['eventbridge-pipes', 'sqs', 'filtering'],
    'A pipe reads from an SQS queue and uses a filter pattern that matches the body field priority with the value HIGH. The producers send message bodies in the form priority=HIGH&id=42 as plain text. No messages ever reach the target, although the queue receives messages. What is the correct fix?',
    [
      ['A'],
      [
        [
          'Have the producers send valid JSON bodies, such as {"priority":"HIGH"}, so that the JSON-path filter on body fields can match, or write a filter that matches the plain string.',
          'Field-level filtering of the body works when the body is valid JSON, and plain text needs a matching string pattern.',
        ],
        ['Increase the SQS retention period.', 'Retention does not change filter matching.'],
        ['Convert the queue to a FIFO queue.', 'FIFO is unrelated to the body format.'],
        [
          'Disable the filter and let the target discard messages.',
          'This removes cost savings and changes behavior.',
        ],
      ],
    ],
    'Pipe filters evaluate the source event. For SQS, the body is parsed for matching only when it is valid JSON, so the producer format must agree with the pattern.',
    [
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes-event-filtering.html',
      'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes-sqs.html',
    ],
  ),
  question(
    53,
    'development',
    ['step-functions', 'standard-workflows', 'express-workflows'],
    'A team must choose a workflow type for a process that waits up to three days for a human decision, must record a full execution history in the service for audits, and must run each step exactly once. Which two characteristics make a Standard workflow the right choice? (Select TWO.)',
    [
      ['B', 'D'],
      [
        [
          'Standard workflows run for a maximum of five minutes.',
          'This describes the limit of Express workflows and not Standard workflows.',
        ],
        [
          'Standard workflows can run for up to one year and support the callback pattern for human approval.',
          'Long waits and waitForTaskToken are supported by Standard workflows.',
        ],
        [
          'Standard workflows are priced per million executions with at-least-once semantics.',
          'Standard workflows are billed per state transition, and at-least-once semantics belong to Express asynchronous executions.',
        ],
        [
          'Standard workflows offer exactly-once workflow execution and keep execution history that is visible in the service.',
          'These properties suit auditable, non-idempotent business processes.',
        ],
        [
          'Standard workflows have no execution history and use only CloudWatch Logs.',
          'This describes Express workflows.',
        ],
      ],
    ],
    'Choose Standard for long-running, auditable, exactly-once orchestration, and Express for short, high-volume, idempotent event processing with logs in CloudWatch.',
    ['https://docs.aws.amazon.com/step-functions/latest/dg/concepts-standard-vs-express.html'],
  ),
  question(
    54,
    'security',
    ['lambda', 's3', 'resource-policy', 'confused-deputy'],
    'A developer grants Amazon S3 permission to invoke a Lambda function by adding a resource-based policy statement with the S3 service principal and the bucket ARN as the source ARN. The security team notes that bucket ARNs do not contain an account ID and warns about a confused deputy risk. What should be added to the statement?',
    [
      ['C'],
      [
        ['A wildcard for the principal.', 'This widens access to any caller.'],
        [
          'A condition on the source IP address of the bucket.',
          'Service-to-service calls do not provide a customer IP that can be used for this.',
        ],
        [
          'A condition with aws:SourceAccount (the SourceAccount in the permission) that matches the account that owns the bucket.',
          'Because a bucket name can be reused by another account, the account condition ensures that only your bucket can trigger the function.',
        ],
        ['A statement that allows lambda:* for all principals.', 'This grants too much.'],
      ],
    ],
    'For service principals that provide a resource ARN without an account ID, add aws:SourceAccount in addition to aws:SourceArn. This prevents another account from using the same resource name to trigger your function.',
    [
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html',
      'https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html',
    ],
  ),
  question(
    55,
    'deployment',
    ['sam', 'sam-pipeline', 'cicd'],
    'A team has a working SAM application and wants to bootstrap a CI/CD pipeline for multiple stages, with the required IAM roles and pipeline configuration files generated for them. Which SAM CLI capability should they use?',
    [
      ['A'],
      [
        [
          'sam pipeline bootstrap and sam pipeline init, which create the stage resources and generate a pipeline configuration.',
          'These commands set up the roles and artifact resources, and produce pipeline definitions for supported CI/CD systems.',
        ],
        ['sam local generate-event.', 'This command produces sample events for testing.'],
        ['sam validate.', 'This checks the template syntax only.'],
        ['sam logs with the tail option.', 'This reads function logs.'],
      ],
    ],
    'The SAM pipeline commands help create a secure multi-stage CI/CD setup with CodePipeline, GitHub Actions, GitLab CI/CD, Jenkins, or Bitbucket Pipelines.',
    [
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/serverless-generating-example-ci-cd.html',
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-pipeline-init.html',
    ],
  ),
  question(
    56,
    'troubleshooting',
    ['cdk', 'context-lookups', 'vpc'],
    'A CDK stack uses Vpc.fromLookup to find an existing VPC by tag. Running cdk synth fails with an error that the lookup cannot be performed in an environment-agnostic stack. What should the developer do?',
    [
      ['D'],
      [
        [
          'Replace the tag with a wildcard.',
          'A wildcard does not give the stack an account and Region.',
        ],
        ['Remove the VPC from the account.', 'The VPC is needed and deleting it is destructive.'],
        ['Run cdk deploy with no stack name.', 'The lookup still needs a concrete environment.'],
        [
          'Set the env property of the stack with a specific account and Region, so that the context provider can query that environment.',
          'Context lookups need to know which account and Region to query during synthesis.',
        ],
      ],
    ],
    'Context providers such as fromLookup query AWS during synthesis. Environment-agnostic stacks cannot do that, so provide an explicit account and Region and commit the resulting cdk.context.json.',
    [
      'https://docs.aws.amazon.com/cdk/v2/guide/context.html',
      'https://docs.aws.amazon.com/cdk/v2/guide/environments.html',
    ],
  ),
  question(
    57,
    'development',
    ['bedrock', 'agents', 'session'],
    'An application calls a Bedrock agent through InvokeAgent. Users report that the agent does not remember an earlier question in the same chat when the next request is sent. What should the developer change?',
    [
      ['B'],
      [
        [
          'Generate a new session ID for every request.',
          'A new session means that the agent has no memory of the conversation.',
        ],
        [
          'Reuse the same sessionId for all requests in a conversation.',
          'The agent keeps the context of the conversation for the session, within the configured session timeout.',
        ],
        ['Remove the agent alias.', 'The alias is required to invoke the agent version.'],
        [
          'Call the agent with an empty input text.',
          'An empty prompt gives the agent nothing to work on.',
        ],
      ],
    ],
    'Agent conversation continuity is tied to the sessionId. Idle session time-out settings control how long the context is retained.',
    [
      'https://docs.aws.amazon.com/bedrock/latest/userguide/agents-session-state.html',
      'https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_InvokeAgent.html',
    ],
  ),
  question(
    58,
    'security',
    ['lambda', 'cross-account', 'resource-policy', 'iam'],
    'A Lambda function in account B must be invoked by an application role in account A. The role in account A has an identity policy that allows lambda:InvokeFunction on the function ARN, but the invocation fails with AccessDeniedException. What is missing?',
    [
      ['C'],
      [
        [
          'A VPC peering connection between the accounts.',
          'Invoking a function is an API call that is authorized by IAM and not by peering.',
        ],
        [
          'A larger memory size for the function.',
          'The call is rejected before the function runs.',
        ],
        [
          'A resource-based policy on the function in account B that allows the role of account A to invoke it.',
          'For cross-account calls, both the caller identity policy and the resource-based policy of the function must allow the action.',
        ],
        ['A Lambda layer that holds the account ID.', 'Layers do not authorize invocations.'],
      ],
    ],
    'Cross-account access needs permission on both sides. Add a resource-based policy statement, for example with AddPermission, that names the calling principal.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html',
      'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic-cross-account.html',
    ],
  ),
  question(
    59,
    'deployment',
    ['cdk', 'cross-stack-references', 'props'],
    'A CDK app has a network stack that creates an S3 bucket, and an application stack that needs to read that bucket. The developer wants to avoid hand-written CloudFormation exports and imports. What is the idiomatic approach?',
    [
      ['A'],
      [
        [
          'Expose the bucket as a public property of the first stack, pass it as a prop to the second stack, and let CDK create the export and import.',
          'CDK generates the cross-stack export and import automatically and adds the stack dependency.',
        ],
        [
          'Copy the bucket name into the second stack as a string constant.',
          'Hard-coded values break when names change and bypass dependency tracking.',
        ],
        [
          'Put both stacks into one file and one stack class only.',
          'This avoids the question and loses the separation of stacks.',
        ],
        [
          'Use a Lambda function to read the CloudFormation outputs at run time.',
          'This adds code that the CDK can generate with references.',
        ],
      ],
    ],
    'Passing constructs between stacks as props is idiomatic CDK. Remember that exported values cannot be removed while another stack still imports them.',
    [
      'https://docs.aws.amazon.com/cdk/v2/guide/resources.html#resource-stack',
      'https://docs.aws.amazon.com/cdk/v2/guide/stacks.html',
    ],
  ),
  question(
    60,
    'troubleshooting',
    ['sam', 'sam-local', 'docker-network', 'dynamodb-local'],
    'A developer runs DynamoDB Local in a Docker container and uses sam local invoke to test a function that writes to it. The function fails with a connection refused error when it connects to localhost on port 8000. What is the best fix?',
    [
      ['B'],
      [
        [
          'Deploy the function to production to test it.',
          'This avoids the local problem and is unnecessary.',
        ],
        [
          'Run both containers on the same Docker network, pass the network name with the docker-network option, and use the DynamoDB container name as the endpoint host.',
          'Inside the function container, localhost refers to the function container itself, so it must reach the other container by name on a shared network.',
        ],
        [
          'Change the function runtime to a newer version.',
          'The runtime version does not change container networking.',
        ],
        ['Disable the Docker daemon.', 'SAM local needs Docker to run the function container.'],
      ],
    ],
    'The function in sam local runs in its own container. Use a shared Docker network and container hostnames to reach dependencies, and provide the endpoint through environment variables.',
    [
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/serverless-sam-cli-using-invoke.html',
      'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-local-invoke.html',
    ],
  ),
  question(
    61,
    'development',
    ['bedrock', 'knowledge-bases', 'ingestion', 'metadata-filtering'],
    'A Bedrock knowledge base uses an S3 bucket as its data source. New manuals are added daily, but answers do not include them. The portal must also restrict retrieval so that each user only sees chunks from documents that match their department. Which two actions should the developer take? (Select TWO.)',
    [
      ['B', 'D'],
      [
        [
          'Delete the knowledge base each night and recreate it.',
          'This is wasteful and not necessary.',
        ],
        [
          'Start an ingestion job (sync) for the data source after documents change, for example through an event-driven function.',
          'Documents are indexed only after ingestion, so new files are not retrievable before a sync.',
        ],
        [
          'Increase the model temperature so that it guesses the content of new manuals.',
          'This increases hallucination and does not add data.',
        ],
        [
          'Add metadata files for documents and apply a metadata filter that matches the user department in the retrieval request.',
          'Metadata filtering narrows retrieval to documents with matching attributes.',
        ],
        [
          'Switch the data source to a public bucket.',
          'Public access is not needed for ingestion and weakens security.',
        ],
      ],
    ],
    'Knowledge base content is updated by running ingestion jobs. Metadata attributes and filters allow retrieval to be scoped to a subset of the documents.',
    [
      'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html',
      'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html',
    ],
  ),
  question(
    62,
    'security',
    ['bedrock', 'model-invocation-logging', 'kms'],
    'The compliance team wants a record of the prompts and responses of Bedrock calls for audits. The prompts can contain personal data. What should the developer configure to meet audit and security needs?',
    [
      ['D'],
      [
        [
          'Enable logging to a public S3 bucket for easy access.',
          'A public bucket exposes the personal data.',
        ],
        ['Disable all logging and rely on memory.', 'This does not meet the audit requirement.'],
        [
          'Write the prompts in plain text to the application console only.',
          'Console output is not a controlled audit store.',
        ],
        [
          'Turn on model invocation logging to a private S3 bucket or CloudWatch Logs group that is encrypted with a customer managed KMS key, with tightly scoped access and retention.',
          'Invocation logs can contain sensitive content, so the destination should be encrypted and access controlled.',
        ],
      ],
    ],
    'Model invocation logging can deliver request and response data to S3 or CloudWatch Logs. Treat these logs as sensitive data and protect them with encryption, least-privilege access, and retention rules.',
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html'],
  ),
  question(
    63,
    'deployment',
    ['cdk', 'lambda', 'nodejs-function', 'esbuild'],
    'A TypeScript Lambda function in a CDK app imports several npm packages. The developer wants the CDK to transpile and bundle only the used code into a small deployment package without writing a custom build script. Which construct should be used?',
    [
      ['C'],
      [
        [
          'aws_lambda.Function with Code.fromInline and the whole repository as a string.',
          'Inline code is limited in size and does not bundle dependencies.',
        ],
        [
          'A CfnOutput that exports the source folder.',
          'Outputs export values and do not package code.',
        ],
        [
          'aws_lambda_nodejs.NodejsFunction, which bundles the entry file and its dependencies with esbuild.',
          'This construct handles transpilation and tree-shaking for TypeScript or JavaScript functions.',
        ],
        [
          'An S3 bucket that holds the node_modules folder as a layer by default.',
          'A bucket alone does not bundle or attach the dependencies.',
        ],
      ],
    ],
    'NodejsFunction uses esbuild, either locally or in Docker, to bundle Node.js functions. This results in smaller packages and faster cold starts than shipping all of node_modules.',
    ['https://docs.aws.amazon.com/cdk/api/v2/docs/aws-cdk-lib.aws_lambda_nodejs-readme.html'],
  ),
  question(
    64,
    'development',
    ['step-functions', 'redrive', 'distributed-map'],
    'A Standard workflow processes a large batch and fails near the end because a downstream API was unavailable for a short time. The root cause is resolved. The team wants to continue from the failed point and not repeat the successful work or restart the whole execution. What should the developer use?',
    [
      ['A'],
      [
        [
          'Redrive the failed execution, so that it resumes from the state that failed.',
          'Redrive restarts a failed, timed out, or aborted Standard execution from its point of failure, without repeating successful steps.',
        ],
        [
          'Start a new execution with the same input and accept the duplicated work.',
          'This repeats completed work and may create duplicates.',
        ],
        [
          'Convert the workflow to Express.',
          'Express workflows do not support redrive of earlier runs in this way.',
        ],
        [
          'Delete the state machine and recreate it.',
          'The execution history would be lost and nothing resumes.',
        ],
      ],
    ],
    'Redrive lets you recover Standard workflow executions, including Map Run failures, from the point of failure. It is available for a limited time after the execution ends.',
    ['https://docs.aws.amazon.com/step-functions/latest/dg/redrive-executions.html'],
  ),
  question(
    65,
    'development',
    ['lambda', 'snapstart', 'java', 'priming', 'runtime-hooks'],
    'A Java Lambda function with SnapStart enabled still has a slow first request after restore, because classes for the JSON mapper and the AWS SDK client are loaded lazily on the first call. The team wants to reduce this time without changing the application behavior. What should the developer do?',
    [
      ['B'],
      [
        ['Increase the log level to DEBUG.', 'Logging does not preload classes.'],
        [
          'Prime the function in a runtime hook that runs before the checkpoint, for example by exercising the mapper and the SDK client paths so that classes are loaded into the snapshot.',
          'Work done before the snapshot is captured is preserved, so restored environments do not repeat it.',
        ],
        [
          'Set the function architecture to a different value and redeploy.',
          'The architecture does not control lazy class loading.',
        ],
        ['Move the code to a layer.', 'Layers do not change when classes are loaded.'],
      ],
    ],
    'SnapStart restores a snapshot that is taken after initialization. Priming moves lazy initialization before the snapshot, using runtime hooks, so that the first restored invocation is faster. Avoid priming with state that must be unique.',
    [
      'https://docs.aws.amazon.com/lambda/latest/dg/snapstart-runtime-hooks.html',
      'https://aws.amazon.com/blogs/compute/reducing-java-cold-starts-on-aws-lambda-functions-with-snapstart/',
    ],
  ),
];
