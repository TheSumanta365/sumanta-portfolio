export const profile = {
  name: "Sumanta Samanta",
  email: "imsumanta10@gmail.com",
  location: "Bengaluru, India",
  hometown: "Kolkata, India",
  mobile: "+91 9093271729",
  client: "Apple",
  years: 2.5,
  github: "https://github.com/TheSumanta365",
  linkedin: "https://www.linkedin.com/in/sumanta-samanta-1483b5212/",
};
export const jobs = [
  {
    role: "DevOps Engineer",
    company: "Introlligent Solutions Pvt. Ltd.",
    dates: "Jul 2025 – Present",
    location: "Bengaluru",
    summary:
      "I support containerized applications in test environments and investigate service incidents.",
    details: [
      "Assist Docker and Kubernetes deployments and troubleshoot environment issues remotely over SSH.",
      "Investigate Prometheus, Grafana and CloudWatch alerts, including Spark job failures and Kafka message backlogs.",
      "Resolve service tickets and support recovery, Git deployment workflows and S3 operations.",
    ],
  },
  {
    role: "AWS DevOps Engineer",
    company: "Cognizant Technology Solutions Pvt. Ltd.",
    dates: "Jul 2022 – Jun 2023",
    location: "Kolkata · Remote",
    summary:
      "I deployed Java and Python applications on AWS and automated routine infrastructure tasks.",
    details: [
      "Supported Docker and Kubernetes workloads on EC2 and EKS, with S3 for storage.",
      "Maintained Git and Jenkins workflows and monitored services with Prometheus and Grafana.",
      "Provisioned VPC and EC2 resources with Terraform and automated configuration with Ansible.",
    ],
  },
  {
    role: "DevOps Intern",
    company: "Cognizant Technology Solutions Pvt. Ltd.",
    dates: "Dec 2021 – Jun 2022",
    location: "Internship",
    summary:
      "DevOps internship during my MCA, before joining Cognizant full-time.",
    details: [],
  },
];
export const degrees = [
  ["MCA", "KIIT, Bhubaneswar", "2020–2022 · CGPA 8.70"],
  ["BCA", "Kharagpur College, Vidyasagar University", "2017–2020 · 69.69%"],
  ["DevOps & AWS training", "Learnbay", "Professional training"],
  [
    "AWS Certified DevOps Engineer – Professional",
    "Exam preparation",
    "In progress · Not yet certified",
  ],
];
export const core = [
  "AWS",
  "Kubernetes",
  "Docker",
  "Terraform",
  "Ansible",
  "Jenkins",
  "Argo CD",
  "Prometheus",
  "Grafana",
  "Linux",
];
export const groups: Record<string, string[]> = {
  Cloud: [
    "AWS",
    "EC2",
    "EKS",
    "S3",
    "VPC",
    "IAM",
    "RDS",
    "ECR",
    "Lambda",
    "API Gateway",
    "CloudFront",
  ],
  Containers: ["Docker", "Kubernetes", "EKS", "KIND", "kubectl"],
  "CI/CD": ["Jenkins", "Argo CD", "Git", "GitHub"],
  Automation: ["Terraform", "Ansible"],
  Monitoring: ["Prometheus", "Grafana", "CloudWatch"],
  Systems: ["Linux", "Bash", "Python"],
  "Code & data": ["Java", "SQL", "MySQL"],
};
type Tool = [icon: string, url: string, usage: string];
export const tools: Record<string, Tool> = {
  AWS: [
    "amazonwebservices",
    "aws.amazon.com",
    "Host workloads and automate cloud infrastructure.",
  ],
  Kubernetes: [
    "kubernetes",
    "kubernetes.io",
    "Deploy workloads and troubleshoot pods.",
  ],
  Docker: ["docker", "www.docker.com", "Package applications into images."],
  Terraform: [
    "terraform",
    "developer.hashicorp.com/terraform",
    "Provision repeatable AWS environments.",
  ],
  Ansible: [
    "ansible",
    "docs.ansible.com",
    "Automate configuration and scaling tasks.",
  ],
  Jenkins: ["jenkins", "www.jenkins.io", "Run build and deployment pipelines."],
  "Argo CD": ["argocd", "argo-cd.readthedocs.io", "Sync deployments from Git."],
  Prometheus: [
    "prometheus",
    "prometheus.io",
    "Collect infrastructure and application metrics.",
  ],
  Grafana: ["grafana", "grafana.com", "Investigate alerts using dashboards."],
  Linux: ["linux", "www.kernel.org", "Diagnose host and service issues."],
  KIND: ["kubernetes", "kind.sigs.k8s.io", "Run local clusters in Docker."],
  kubectl: [
    "kubernetes",
    "kubernetes.io/docs/reference/kubectl/",
    "Inspect pods, events and logs.",
  ],
  Git: ["git", "git-scm.com", "Track code and configuration changes."],
  GitHub: ["github", "github.com", "Publish project source and documentation."],
  Bash: ["bash", "www.gnu.org/software/bash/", "Script routine Linux tasks."],
  Python: ["python", "www.python.org", "Build and deploy microservices."],
  Java: ["java", "dev.java", "Run a containerized application on KIND."],
  SQL: ["mysql", "dev.mysql.com/doc/", "Query relational data."],
  MySQL: ["mysql", "www.mysql.com", "Work with relational databases."],
};
for (const [name, path, usage] of [
  ["EC2", "ec2", "Run virtual machines."],
  ["EKS", "eks", "Host managed Kubernetes clusters."],
  ["S3", "s3", "Store application objects."],
  ["VPC", "vpc", "Define network boundaries."],
  ["IAM", "iam", "Control access to resources."],
  ["RDS", "rds", "Provision managed databases."],
  ["ECR", "ecr", "Store Docker images."],
  ["Lambda", "lambda", "Run serverless functions."],
  ["API Gateway", "api-gateway", "Route HTTP requests to Lambda."],
  ["CloudFront", "cloudfront", "Distribute content at the edge."],
  ["CloudWatch", "cloudwatch", "Monitor CPU usage and investigate alerts."],
])
  tools[name] = ["amazonwebservices", "aws.amazon.com/" + path + "/", usage];
type Project = {
  id: string;
  title: string;
  repo: string;
  language: string;
  goal: string;
  approach: string;
  flow: string[];
  expected: string;
};
export const projects: Project[] = [
  {
    id: "microservices",
    title: "Automated CI/CD for microservices",
    repo: "Microservices-CI-CD-pipeline-automation",
    language: "HCL",
    goal: "Move a Python service from source to EKS without manually rebuilding and distributing images.",
    approach:
      "Terraform provisions the supporting infrastructure. Jenkins builds the Docker image and pushes it to ECR. The GitOps workflow uses Argo CD to reconcile the desired deployment on EKS.",
    flow: ["GitHub", "Jenkins", "Docker", "ECR", "Argo CD", "EKS"],
    expected: "The cluster runs the image version declared in Git.",
  },
  {
    id: "infrastructure",
    title: "AWS infrastructure with Terraform",
    repo: "Terraform-aws-provisioning-project1",
    language: "HCL",
    goal: "Recreate a network, compute and storage environment without manual console steps.",
    approach:
      "I defined the VPC and EC2 resources in Terraform and configured S3 and a CloudWatch CPU alarm. My wider project also included RDS. The public example focuses on EC2, S3 and monitoring.",
    flow: ["Terraform", "VPC", "EC2", "CloudWatch"],
    expected:
      "The alarm changes state when CPU usage meets the configured threshold.",
  },
  {
    id: "cluster",
    title: "Kubernetes with KIND and Ansible",
    repo: "KIND-Ansible-project",
    language: "Java",
    goal: "Make local Java deployment and scaling repeatable on a Kubernetes cluster.",
    approach:
      "I created a local KIND cluster using Docker, deployed the Java application, and used Ansible to automate node configuration and application scaling.",
    flow: ["Docker", "KIND", "Ansible", "Kubernetes"],
    expected:
      "Kubernetes reconciles the application to the requested replica count.",
  },
  {
    id: "serverless",
    title: "Serverless deployment with Jenkins",
    repo: "-Serverless-Application-Deployment-with-AWS-Lambda-and-Jenkins-CI-CD",
    language: "JavaScript",
    goal: "Update an HTTP backend without manually redeploying the function each time.",
    approach:
      "Jenkins automates the deployment of the Lambda backend and API Gateway. CloudFormation defines infrastructure. At runtime API Gateway forwards HTTP requests to Lambda.",
    flow: ["Jenkins", "API Gateway", "Lambda"],
    expected:
      "An HTTP request invokes the deployed function through the gateway.",
  },
];
