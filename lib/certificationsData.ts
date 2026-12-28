export interface CertificationItem {
  id: string;
  name: string;
  provider: string;
  track: "Python" | "SQL & Data" | "AI & Agents" | "Cloud & DevOps" | "Security";
  costTier: "Free" | "Free Audit / Paid Cert" | "~$100–$175" | "~$200–$400";
  level: "Beginner" | "Intermediate" | "Advanced";
  prepWeeks: string;
  validity: string;
  whyItMatters: string;
  keyDomains: string[];
  officialUrl: string;
  relatedRoadmaps: string[];
  highDemand5to10Yr?: boolean;
}

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: "cert-cs50p",
    name: "Harvard CS50's Introduction to Programming with Python (CS50P)",
    provider: "Harvard / edX",
    track: "Python",
    costTier: "Free",
    level: "Beginner",
    prepWeeks: "6–9 weeks",
    validity: "Lifetime",
    whyItMatters:
      "Gold-standard free foundation covering functions, exceptions, unit tests, regex, file I/O, OOP, and a real final project.",
    keyDomains: ["Functions & Variables", "Unit Tests (pytest)", "File I/O & Regex", "OOP", "Final Project"],
    officialUrl: "https://cs50.harvard.edu/python/",
    relatedRoadmaps: ["python"],
    highDemand5to10Yr: true,
  },
  {
    id: "cert-aws-aif",
    name: "AWS Certified AI Practitioner (AIF-C01)",
    provider: "Amazon Web Services",
    track: "AI & Agents",
    costTier: "~$100–$175",
    level: "Beginner",
    prepWeeks: "4–6 weeks",
    validity: "3 years",
    whyItMatters:
      "Fastest respected credential validating generative AI concepts, foundation models, prompt engineering, RAG, responsible AI, and cost trade-offs.",
    keyDomains: ["AI/ML Fundamentals", "GenAI & Foundation Models", "RAG & Agents", "Responsible AI", "Security & Governance"],
    officialUrl: "https://aws.amazon.com/certification/certified-ai-practitioner/",
    relatedRoadmaps: ["ai-engineer", "ai-agents", "prompt-engineering"],
    highDemand5to10Yr: true,
  },
  {
    id: "cert-hf-agents",
    name: "Hugging Face LLM & AI Agents Courses",
    provider: "Hugging Face",
    track: "AI & Agents",
    costTier: "Free",
    level: "Intermediate",
    prepWeeks: "4–6 weeks",
    validity: "Lifetime",
    whyItMatters:
      "100% free, hands-on, code-first courses teaching transformers, fine-tuning, tool calling, agent frameworks, and evaluation with real certificates.",
    keyDomains: ["Transformers & Tokens", "Tool Calling", "Agent Loops", "Evaluation", "Open-Weight Models"],
    officialUrl: "https://huggingface.co/learn",
    relatedRoadmaps: ["ai-agents", "ai-engineer"],
    highDemand5to10Yr: true,
  },
  {
    id: "cert-dlai-short",
    name: "DeepLearning.AI Short Courses (Agents, RAG & Prompt Engineering)",
    provider: "DeepLearning.AI",
    track: "AI & Agents",
    costTier: "Free",
    level: "Beginner",
    prepWeeks: "1–3 weeks",
    validity: "Lifetime",
    whyItMatters:
      "Bite-sized practical courses taught directly by industry creators covering multi-agent workflows, hybrid RAG, evals, and MCP.",
    keyDomains: ["Agentic Workflows", "Building & Evaluating RAG", "MCP Protocol", "Structured Outputs"],
    officialUrl: "https://www.deeplearning.ai/short-courses/",
    relatedRoadmaps: ["ai-agents", "ai-engineer", "prompt-engineering"],
    highDemand5to10Yr: true,
  },
  {
    id: "cert-azure-ai102",
    name: "Microsoft Certified: Azure AI Engineer Associate (AI-102)",
    provider: "Microsoft",
    track: "AI & Agents",
    costTier: "~$100–$175",
    level: "Intermediate",
    prepWeeks: "6–10 weeks",
    validity: "1 year (free online renewal)",
    whyItMatters:
      "Widely recognized by enterprise employers for building production GenAI apps, RAG search, vision/speech pipelines, and safe agents.",
    keyDomains: ["GenAI & Agents", "RAG & AI Search", "Content Safety", "Vision & Language APIs"],
    officialUrl: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/",
    relatedRoadmaps: ["ai-engineer", "ai-agents"],
    highDemand5to10Yr: true,
  },
  {
    id: "cert-aws-mla",
    name: "AWS Certified Machine Learning Engineer – Associate",
    provider: "Amazon Web Services",
    track: "AI & Agents",
    costTier: "~$100–$175",
    level: "Intermediate",
    prepWeeks: "8–12 weeks",
    validity: "3 years",
    whyItMatters:
      "Strong hands-on signal for production ML pipelines, data preparation, model deployment, scaling, and drift monitoring.",
    keyDomains: ["Data Prep", "Model Training & Tuning", "Deployment & MLOps", "Monitoring & Security"],
    officialUrl: "https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/",
    relatedRoadmaps: ["machine-learning", "mlops", "ai-engineer"],
    highDemand5to10Yr: true,
  },
  {
    id: "cert-pl300",
    name: "Microsoft Certified: Power BI Data Analyst Associate (PL-300)",
    provider: "Microsoft",
    track: "SQL & Data",
    costTier: "~$100–$175",
    level: "Intermediate",
    prepWeeks: "6–8 weeks",
    validity: "1 year (free online renewal)",
    whyItMatters:
      "Arguably the #1 most requested employer certification for Data Analyst & BI Analyst roles across India and globally.",
    keyDomains: ["Prepare Data (Power Query)", "Star Schema Modeling", "DAX Calculations", "Deploy & RLS"],
    officialUrl: "https://learn.microsoft.com/en-us/credentials/certifications/data-analyst-associate/",
    relatedRoadmaps: ["data-analyst", "bi-analyst", "power-bi", "sql"],
    highDemand5to10Yr: true,
  },
  {
    id: "cert-google-da",
    name: "Google Data Analytics Professional Certificate",
    provider: "Google / Coursera",
    track: "SQL & Data",
    costTier: "Free Audit / Paid Cert",
    level: "Beginner",
    prepWeeks: "8–12 weeks",
    validity: "Lifetime",
    whyItMatters:
      "Structured beginner ramp covering problem framing, spreadsheets, SQL, cleaning, R/Python basics, visualization, and a portfolio capstone.",
    keyDomains: ["Data Cleaning", "SQL Queries", "Spreadsheets", "Visualization", "Capstone Case Study"],
    officialUrl: "https://grow.google/certificates/data-analytics/",
    relatedRoadmaps: ["data-analyst", "sql"],
  },
  {
    id: "cert-databricks-de",
    name: "Databricks Certified Data Engineer Associate",
    provider: "Databricks",
    track: "SQL & Data",
    costTier: "~$200–$400",
    level: "Intermediate",
    prepWeeks: "6–10 weeks",
    validity: "2 years",
    whyItMatters:
      "Top credential for modern lakehouse pipelines, Spark SQL, Delta Lake, incremental ETL, and production governance.",
    keyDomains: ["Lakehouse & Delta", "Spark SQL & Python", "Incremental ETL", "Unity Catalog"],
    officialUrl: "https://www.databricks.com/learn/certification/data-engineer-associate",
    relatedRoadmaps: ["data-engineer", "sql", "python"],
    highDemand5to10Yr: true,
  },
  {
    id: "cert-snowpro",
    name: "Snowflake SnowPro Core Certification",
    provider: "Snowflake",
    track: "SQL & Data",
    costTier: "~$100–$175",
    level: "Intermediate",
    prepWeeks: "5–8 weeks",
    validity: "2 years",
    whyItMatters:
      "Validates cloud SQL warehousing, virtual warehouses, cost optimization, RBAC security, and semi-structured JSON querying.",
    keyDomains: ["Architecture & Warehouses", "SQL Performance", "Semi-Structured Data", "Security & Sharing"],
    officialUrl: "https://learn.snowflake.com/en/certifications/snowpro-core/",
    relatedRoadmaps: ["sql", "data-engineer", "data-analyst"],
  },
  {
    id: "cert-aws-saa",
    name: "AWS Certified Solutions Architect – Associate (SAA-C03)",
    provider: "Amazon Web Services",
    track: "Cloud & DevOps",
    costTier: "~$100–$175",
    level: "Intermediate",
    prepWeeks: "8–12 weeks",
    validity: "3 years",
    whyItMatters:
      "Industry gold standard for cloud architecture, VPC networking, IAM security, RDS/S3 resilience, and cost-optimized scaling.",
    keyDomains: ["Secure Architectures", "Resilient Multi-AZ", "High-Performing Design", "Cost Optimization"],
    officialUrl: "https://aws.amazon.com/certification/certified-solutions-architect-associate/",
    relatedRoadmaps: ["aws", "backend", "devops", "software-architect", "cloud-computing"],
    highDemand5to10Yr: true,
  },
  {
    id: "cert-cka",
    name: "Certified Kubernetes Administrator (CKA)",
    provider: "CNCF / Linux Foundation",
    track: "Cloud & DevOps",
    costTier: "~$200–$400",
    level: "Advanced",
    prepWeeks: "8–12 weeks",
    validity: "2 years",
    whyItMatters:
      "100% hands-on live-cluster performance exam — respected worldwide as proof you can actually run and debug production Kubernetes.",
    keyDomains: ["Cluster Architecture", "Workloads & Scheduling", "Services & Networking", "Troubleshooting"],
    officialUrl: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/",
    relatedRoadmaps: ["kubernetes", "devops", "mlops"],
    highDemand5to10Yr: true,
  },
  {
    id: "cert-terraform",
    name: "HashiCorp Certified: Terraform Associate",
    provider: "HashiCorp",
    track: "Cloud & DevOps",
    costTier: "~$100–$175",
    level: "Beginner",
    prepWeeks: "3–5 weeks",
    validity: "2 years",
    whyItMatters:
      "Quick, practical credential proving real Infrastructure-as-Code skills (state management, modules, workflows).",
    keyDomains: ["HCL Workflow", "Remote State", "Modules", "Drift & Security"],
    officialUrl: "https://developer.hashicorp.com/certifications/infrastructure-automation",
    relatedRoadmaps: ["terraform", "devops"],
  },
  {
    id: "cert-secplus",
    name: "CompTIA Security+",
    provider: "CompTIA",
    track: "Security",
    costTier: "~$200–$400",
    level: "Intermediate",
    prepWeeks: "8–12 weeks",
    validity: "3 years",
    whyItMatters:
      "Globally recognized baseline cybersecurity credential for SOC analysts, DevSecOps engineers, and cloud defenders.",
    keyDomains: ["Threats & Attacks", "Security Architecture", "Security Operations", "GRC & Risk"],
    officialUrl: "https://www.comptia.org/certifications/security",
    relatedRoadmaps: ["cyber-security", "devsecops", "network-engineer"],
    highDemand5to10Yr: true,
  },
  {
    id: "cert-fcc-python",
    name: "Scientific Computing / Data Analysis with Python",
    provider: "freeCodeCamp",
    track: "Python",
    costTier: "Free",
    level: "Beginner",
    prepWeeks: "4–6 weeks",
    validity: "Lifetime",
    whyItMatters:
      "Completely free project-based certificate with 5 real Python & pandas/matplotlib builds you can showcase directly on GitHub.",
    keyDomains: ["Python Core", "NumPy & pandas", "Data Visualization", "5 Verified Projects"],
    officialUrl: "https://www.freecodecamp.org/learn/data-analysis-with-python/",
    relatedRoadmaps: ["python", "python-data-analysis", "data-analyst"],
  },
];

export function getCertificationsForRoadmap(slug: string): CertificationItem[] {
  return CERTIFICATIONS_DATA.filter((c) => c.relatedRoadmaps.includes(slug));
}
