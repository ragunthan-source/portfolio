/**
 * Portfolio content configuration.
 */

export const profile = {
  name: "Ragunthan P R",
  shortName: "Ragunthan",
  role: "Cloud & DevOps Engineer · B.E. CSE",
  subtitle: "Cloud Architecture · Network Security · Distributed Systems",
  tagline:
    "Computer Science undergraduate & SIH 2025 Grand Finalist engineering resilient AWS cloud architectures, automated CI/CD pipelines, and observable distributed systems.",
  email: "ragunthan7@gmail.com",
  phone: "8122742004",
  location: "Pollachi, India",
  resumeUrl: "/resume.pdf",
  resumeDownloadName: "Ragunthan_P_R_Resume.pdf",
  tags: [
    "AWS (EC2, EKS, VPC)",
    "Terraform (IaC)",
    "Docker & Kubernetes",
    "Linux & Bash",
    "CI/CD (GitHub Actions / Jenkins)",
    "Prometheus & Grafana",
    "Python (Boto3)",
    "Node.js & React",
  ],
};

export const about = {
  statement:
    "Designing resilient cloud architectures, automated delivery pipelines, and observable distributed systems.",
  paragraphs: [
    "I am a B.E. Computer Science and Engineering undergraduate at P.A. College of Engineering and Technology (Sept 2023 – May 2027, CGPA 7.5 / 10) focused on Amazon Web Services (AWS), cloud networking architecture, Linux systems administration, and modern DevOps automation.",
    "I have hands-on experience provisioning and securing multi-tier cloud infrastructure (EC2, S3, IAM, VPC, Route 53, RDS, EKS, ALB/NLB, CloudFront, WAF) with Terraform IaC, Docker, Kubernetes, Jenkins, and GitHub Actions OIDC—paired with CloudWatch, Prometheus, Grafana, and distributed tracing observability.",
    "A National Grand Finalist at Smart India Hackathon (SIH) 2025, AWS Cloud Practitioner certified (GeeksforGeeks), and 3rd Prize winner at Project Expo 2024, I build scalable, fault-tolerant solutions across cloud platforms and full-stack applications.",
  ],
  interests: [
    "AWS Cloud Architecture",
    "Terraform & Infrastructure as Code",
    "Kubernetes & Docker",
    "CI/CD & GitHub OIDC",
    "VPC & Cloud Security",
    "Linux Systems Administration",
    "Distributed Observability & RCA",
  ],
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  image: string;
  github: string;
  demo?: string;
  status?: string;
};

export const projects: Project[] = [
  {
    title: "ShopNest — Self-Healing Cloud Platform on AWS",
    description:
      "Multi-AZ e-commerce cloud platform on AWS featuring Amazon EKS orchestration, zero-secret GitHub Actions OIDC CI/CD, Terraform IaC with native S3 state locking, Ansible baseline hardening, and Prometheus/Grafana Four Golden Signals observability.",
    tech: ["AWS EKS", "Terraform", "Kubernetes", "Docker", "GitHub Actions", "Prometheus", "Grafana"],
    image: "/images/project-shopnest.jpg",
    github: "https://github.com/ragunthan-source/shopnest-cloud-platform",
  },
  {
    title: "Secure Multi-Tier Enterprise Network on AWS",
    description:
      "Terraform-provisioned multi-tier enterprise network with isolated public, private application, and RDS PostgreSQL database subnets, VPC Peering to Shared Services, Security Groups & NACLs, encrypted WireGuard VPN access, and VPC Flow Logs.",
    tech: ["AWS VPC", "Terraform (HCL)", "WireGuard VPN", "ALB & NAT", "RDS PostgreSQL", "CloudWatch"],
    image: "/images/project-secure-network.jpg",
    github: "https://github.com/ragunthan-source/secure-network-aws",
  },
  {
    title: "TimeQuake — Microservices Time-Travel Debugger & RCA",
    description:
      "10-node distributed microservices telemetry engine and time-travel debugger with X-Trace-Id context propagation, statistical Z-Score anomaly detection (Z > 2.0), Causal Graph root-cause isolation, live fault injection, and Saga rollbacks.",
    tech: ["Python", "Flask", "React & Vite", "SQLite", "Docker", "AWS (EC2, S3)", "Distributed Tracing"],
    image: "/images/project-timequake.png",
    github: "https://github.com/ragunthan-source/timequake",
  },
  {
    title: "Smart Bus Tracking & Transit Management System",
    description:
      "Full-stack public transit platform featuring real-time WebSocket GPS bus tracking, dual passenger and driver mobile dashboards, multilingual AI/TTS stop announcements, QR-based digital ticketing, and a hybrid MySQL + MongoDB backend.",
    tech: ["Flutter", "React Native", "Node.js", "Express.js", "Socket.io", "MySQL", "MongoDB"],
    image: "/images/project-triptechies.jpg",
    github: "https://github.com/ragunthan-source/-Smart-Bus-Tracking-Transit-Management-System-",
  },
  {
    title: "Emergency Call — Motion-Triggered SOS App",
    description:
      "Cross-platform Flutter safety app featuring a fused accelerometer + gyroscope motion trigger engine, calibrated sensitivity thresholds, countdown siren/silent SOS, GPS SMS broadcast, and sequential priority auto-dialing. 3rd Prize at Project Expo 2024.",
    tech: ["Flutter", "Dart", "Sensor Fusion", "Background Services", "GPS & SMS", "Android / iOS"],
    image: "/images/project-emergency.jpg",
    github: "https://github.com/ragunthan-source/Emergency-call-updated-Version",
  },
  {
    title: "Cloud Cost & Security Auditor",
    description:
      "Automated AWS FinOps and Cloud Security Posture Management (CSPM) utility designed to scan for idle EC2/EBS/Elastic IP resources, flag IAM least-privilege violations and open security groups, and generate actionable cost-savings & compliance audits.",
    tech: ["Python (Boto3)", "AWS IAM & EC2", "CloudWatch", "FinOps", "CSPM", "CLI Automation"],
    image: "/images/project-cloud-auditor.png",
    github: "https://github.com/ragunthan-source/cloud-cost-security-auditor",
  },
];

export const skillGroups = [
  {
    category: "Cloud Platforms (AWS)",
    skills: [
      { name: "Amazon EC2, S3 & CloudFront", level: 88 },
      { name: "VPC, Route 53 & ALB/NLB", level: 85 },
      { name: "IAM, AWS WAF & KMS", level: 82 },
      { name: "Amazon EKS, ECS & Lambda", level: 78 },
      { name: "Amazon RDS & Auto Scaling", level: 80 },
    ],
  },
  {
    category: "DevOps, CI/CD & IaC",
    skills: [
      { name: "Terraform (IaC)", level: 84 },
      { name: "Docker & Docker Compose", level: 85 },
      { name: "Kubernetes", level: 76 },
      { name: "GitHub Actions (OIDC) & Jenkins", level: 82 },
      { name: "Git, GitHub & Ansible", level: 88 },
    ],
  },
  {
    category: "Networking & Cloud Security",
    skills: [
      { name: "TCP/IP, DNS & HTTP/HTTPS", level: 86 },
      { name: "CIDR, Subnetting & VPC Peering", level: 85 },
      { name: "Security Groups, NACLs & WireGuard", level: 84 },
      { name: "SSL/TLS & IAM Least Privilege", level: 82 },
    ],
  },
  {
    category: "Linux & Systems Administration",
    skills: [
      { name: "Linux (Ubuntu / Debian / RHEL)", level: 86 },
      { name: "Bash / Shell Scripting", level: 82 },
      { name: "SSH, Systemd & Storage / LVM", level: 78 },
      { name: "Network Diagnostics (tcpdump, dig, curl)", level: 84 },
    ],
  },
  {
    category: "Observability & Telemetry",
    skills: [
      { name: "AWS CloudWatch & VPC Flow Logs", level: 82 },
      { name: "Prometheus & Grafana", level: 80 },
      { name: "Distributed Tracing (Spans & Correlation)", level: 84 },
      { name: "Incident RCA & Anomaly Detection", level: 82 },
    ],
  },
  {
    category: "Scripting & Full-Stack",
    skills: [
      { name: "Python (Boto3, FastAPI, Flask)", level: 84 },
      { name: "Node.js, Express.js & REST APIs", level: 82 },
      { name: "React JS & TypeScript", level: 82 },
      { name: "Flutter & Dart", level: 80 },
      { name: "PostgreSQL, MySQL & MongoDB", level: 82 },
    ],
  },
];

export type Achievement = {
  category: string;
  title: string;
  description: string;
  date: string;
  badge: string;
  url?: string;
  linkLabel?: string;
};

export const achievements: Achievement[] = [
  {
    category: "Certification",
    title: "AWS Cloud Practitioner Certification (Self-Paced) — GeeksforGeeks",
    description:
      "Completed comprehensive training covering AWS global infrastructure, core compute, storage, database, and networking services, Cloud Security, Shared Responsibility Model, and Cloud Cost Optimization.",
    date: "2025-11-01",
    badge: "Certified",
    url: "/resume.pdf",
    linkLabel: "View in resume",
  },
  {
    category: "National Finalist",
    title: "Smart India Hackathon (SIH) 2025 — Grand Finale Participant",
    description:
      "Selected as a National Grand Finalist for designing and engineering a scalable Smart Local Transport Navigation System with real-time telemetry, multilingual AI voice assistance, and fault-tolerant microservices.",
    date: "2025-12-01",
    badge: "National Finalist",
    url: "https://github.com/ragunthan-source/-Smart-Bus-Tracking-Transit-Management-System-",
    linkLabel: "View project",
  },
  {
    category: "Award",
    title: "Project Expo 2024 — 3rd Prize Winner",
    description:
      "Recognized for technical execution and community safety impact with the motion-triggered Emergency Call SOS mobile application built with Flutter sensor fusion.",
    date: "2024-03-15",
    badge: "3rd Prize Winner",
    url: "https://github.com/ragunthan-source/Emergency-call-updated-Version",
    linkLabel: "View project",
  },
  {
    category: "Architecture",
    title: "Enterprise Cloud Networking & Zero-Trust AWS Infrastructure",
    description:
      "Designed and provisioned multi-AZ VPC topologies, WireGuard VPN tunnels, VPC peering, IAM OIDC pipelines, and Prometheus/Grafana observability stacks using Terraform.",
    date: "2026-01-15",
    badge: "IaC & Cloud",
    url: "https://github.com/ragunthan-source/shopnest-cloud-platform",
    linkLabel: "View architecture",
  },
];

export const codingProfiles = [
  {
    name: "GitHub",
    description: "Cloud infrastructure, Terraform IaC, distributed systems, and full-stack projects.",
    url: "https://github.com/ragunthan-source",
    handle: "@ragunthan-source",
    type: "github" as const,
  },
  {
    name: "LeetCode",
    description: "Algorithmic problem solving, data structures, graphs, and dynamic programming.",
    url: "https://leetcode.com/u/Ragunthan/",
    handle: "@Ragunthan",
    type: "leetcode" as const,
  },
];

export const socialLinks = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/ragunthan-p-r-a883a82a4/" },
  { name: "GitHub", url: "https://github.com/ragunthan-source" },
] as const;

export const navLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Achievements", id: "achievements" },
  { label: "Profiles", id: "profiles" },
  { label: "Contact", id: "contact" },
];
