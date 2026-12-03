import { createService } from '@/data/syllabus/createService';

export const ecsSlug = 'ecs';

export const ecsService = createService({
  slug: ecsSlug,
  name: 'Amazon Elastic Container Service',
  domain: 'deployment',
  shortDescription: 'Schedule and operate container workloads on AWS.',
  officialDocsUrl: 'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html',
  whatIsIt:
    'ECS runs task definitions as tasks and can maintain a desired count through services using capacity such as EC2 or Fargate.',
  analogy: 'A dispatcher assigns containerized work orders to an available fleet.',
  capabilities: [
    'Versioned task definitions',
    'Services and standalone tasks',
    'EC2 and Fargate capacity options',
    'Task IAM roles and execution roles',
    'Load balancing and service autoscaling',
  ],
  whenToUse: [
    'Run a containerized web service',
    'Run one-off container jobs',
    'Select task-level networking and resource sizes',
  ],
  architectureExample:
    'An ECS service runs Fargate tasks behind an ALB, pulls images from ECR, and uses the task role for DynamoDB access.',
  cannotDo: [
    'Build images by itself',
    'Use the execution role as the application role',
    "Guarantee durable state in a replaced task's local disk",
    'Run privileged containers on Fargate',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose it for long-running container services or container jobs.',
      'Choose Fargate to avoid maintaining a fleet of EC2 instances.',
    ],
    vsAlternatives: [
      'Use Beanstalk for a managed application platform.',
      'Use Lambda for short event-driven handler execution.',
    ],
    remember: [
      'Fargate ephemeral task storage defaults to 20 GiB on supported platform versions and can be configured up to 200 GiB.',
      'ECS task definitions support up to 10 containers.',
    ],
    traps: [
      'Execution roles cover platform actions such as pulling images; task roles cover app AWS calls.',
      'Services replace unhealthy tasks; set health checks and grace periods thoughtfully.',
    ],
    verdict: 'Distinguish image, task definition, task, and service when diagnosing a deployment.',
  },
  snippet: {
    language: 'bash',
    label: "Check an ECS service's running and desired task counts",
    code: `aws ecs describe-services --cluster shop --services api \\
  --query 'services[0].{Running:runningCount,Desired:desiredCount}'`,
  },
  relatedServices: ['ecr', 'elb', 'efs', 'codedeploy', 'elastic-beanstalk'],
});
