import { createService } from '@/data/syllabus/createService';

export const vpcBasicsSlug = 'vpc-basics';

export const vpcBasicsService = createService({
  slug: vpcBasicsSlug,
  name: 'Amazon VPC Networking Basics',
  domain: 'troubleshooting',
  shortDescription: 'Isolate workloads and control network reachability.',
  officialDocsUrl: 'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html',
  whatIsIt:
    'A VPC supplies IP ranges, subnets, route tables, and network controls. A successful connection needs valid routing and permitted traffic in both directions.',
  analogy:
    'A campus has buildings, roads, exit gates, and separate access rules for each entrance.',
  capabilities: [
    'Public and private subnet routing',
    'Stateful security groups',
    'Stateless network ACLs',
    'NAT and internet gateways',
    'VPC endpoints and Flow Logs',
  ],
  whenToUse: [
    'Connect compute privately to a database',
    'Give private workloads controlled outbound internet access',
    'Diagnose a blocked or misrouted connection',
  ],
  architectureExample:
    'Public ALB subnets route to an internet gateway; private ECS tasks accept app traffic only from the ALB security group.',
  cannotDo: [
    'Grant IAM permissions through a network route',
    'Make a private resource public merely by adding a security group rule',
    'Apply security groups as stateless ordered ACLs',
    'Capture packet payloads in VPC Flow Logs',
  ],
  examVerdict: {
    chooseWhen: [
      'Use private subnets for databases and internal services.',
      'Use VPC endpoints for supported AWS services when private connectivity is needed.',
    ],
    vsAlternatives: [
      'Use security groups for stateful per-interface rules; use network ACLs for stateless subnet controls.',
      'Use Flow Logs or Reachability Analyzer for network diagnosis, not application errors.',
    ],
    remember: [
      'IPv4 VPC subnet sizes range from /16 to /28; AWS reserves 5 addresses per subnet.',
      'Security groups are stateful, so permitted connection replies are allowed without matching reverse rules.',
    ],
    traps: [
      'A Lambda attached to a public subnet does not acquire a public IP; public internet egress normally needs a private subnet route to NAT for IPv4.',
      'A network ACL must allow the return path, including applicable ephemeral ports.',
    ],
    verdict: 'Check DNS, routes, security groups, ACLs, and service reachability separately.',
  },
  snippet: {
    language: 'bash',
    label: 'Inspect subnet route table associations',
    code: `aws ec2 describe-route-tables --filters "Name=vpc-id,Values=$VPC_ID" \\
  --query 'RouteTables[].{Associations:Associations,Routes:Routes}'`,
  },
  relatedServices: ['elb', 'ecs', 'lambda', 'efs'],
});
