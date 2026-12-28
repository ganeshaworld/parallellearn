import type { RoadmapItem } from "@/types/learningHub";
import { defineRoadmap } from "./builder";

export const ROLE_ROADMAPS: RoadmapItem[] = [
  defineRoadmap(
    "cyber-security",
    "Cyber Security",
    "role",
    "Defend modern apps and networks — networking, Linux, OWASP Top 10, SOC monitoring, cloud security, and incident response.",
    "18–26 weeks",
    [
      {
        title: "IT, Networking & OS Foundations",
        nodes: [
          ["Networking & Protocols", "TCP/IP, subnetting, DNS, HTTP/TLS, routing, and packet capture fundamentals.", "12 hrs", ["OSI Model", "TCP/UDP", "DNS & TLS", "Wireshark"]],
          ["Linux & Windows Hardening", "Permissions, SSH, services, PowerShell, Active Directory basics, and patch management.", "10 hrs", ["chmod & sudo", "Active Directory", "Firewalls (ufw)"]],
        ],
      },
      {
        title: "Security Principles & Web AppSec",
        nodes: [
          ["Cryptography & IAM", "Hashing vs encryption, asymmetric keys, PKI/TLS certs, MFA, SSO/OAuth, and zero trust.", "8 hrs", ["AES & RSA", "TLS / Certificates", "OAuth & MFA"]],
          ["OWASP Top 10 & API Security", "Spot and remediate injection, broken access control (IDOR), XSS, SSRF, and CSRF.", "14 hrs", ["SQLi & XSS", "IDOR / BOLA", "SSRF", "CSRF"]],
        ],
      },
      {
        title: "Defense, SIEM & Cloud Security",
        nodes: [
          ["SOC Monitoring & Incident Response", "Collect logs, detect anomalies in SIEM (Wazuh/Splunk), triage alerts, and run post-mortems.", "12 hrs", ["SIEM & Logs", "Alert Triage", "MITRE ATT&CK"]],
          ["Penetration Testing & AI Threats", "Authorized recon, Burp Suite, vulnerability scanning, and prompt injection defenses.", "12 hrs", ["Nmap & Burp Suite", "CVSS Scoring", "Prompt Injection"], true],
        ],
      },
    ],
    "Popular"
  ),
  defineRoadmap(
    "data-analyst",
    "Data Analyst",
    "role",
    "Turn raw business data into decisions with SQL, Excel, Python (pandas), statistics, Power BI/Tableau, and storytelling.",
    "12–16 weeks",
    [
      {
        title: "Spreadsheet & SQL Core",
        nodes: [
          ["Excel / Google Sheets Mastery", "Pivot tables, XLOOKUP, conditional formatting, data cleaning, and KPI summaries.", "8 hrs", ["XLOOKUP & INDEX", "Pivot Tables", "Data Validation"]],
          ["SQL for Analytics", "Joins, GROUP BY, CTEs, window functions (RANK, LAG/LEAD), and cohort retention queries.", "14 hrs", ["INNER/LEFT JOIN", "CTEs", "Window Functions"]],
        ],
      },
      {
        title: "Python & Statistics",
        nodes: [
          ["Python (pandas & NumPy)", "Load CSV/APIs, clean missing values, reshape tables, and automate weekly reporting scripts.", "14 hrs", ["DataFrames", "GroupBy & Merge", "Matplotlib / Seaborn"]],
          ["Statistics & A/B Testing", "Mean/median/variance, confidence intervals, p-values, bias traps, and experiment sizing.", "8 hrs", ["Distributions", "Hypothesis Testing", "Correlation vs Causation"]],
        ],
      },
      {
        title: "BI Dashboards & Storytelling",
        nodes: [
          ["Power BI / Tableau Dashboards", "Star schema modeling, DAX measures, drill-through filters, and executive clarity.", "12 hrs", ["Data Modeling", "DAX Basics", "KPI Design"]],
          ["Stakeholder Storytelling", "Frame business questions, avoid misleading charts, and present clear action recommendations.", "4 hrs", ["Metric Trees", "Executive Summaries"], true],
        ],
      },
    ],
    "Popular"
  ),
  defineRoadmap(
    "ai-data-scientist",
    "AI and Data Scientist",
    "role",
    "Bridge statistics, classical machine learning, deep learning, experimentation, and modern LLM workflows.",
    "20–28 weeks",
    [
      {
        title: "Math & Programming Foundations",
        nodes: [
          ["Linear Algebra, Calculus & Stats", "Vectors, matrices, derivatives/gradients, Bayes theorem, and probability distributions.", "16 hrs", ["Vectors & Matrices", "Gradients", "Probability & Bayes"]],
          ["Python Data Stack", "Fluency in NumPy, pandas, Polars, Jupyter notebooks, and reproducible pipelines.", "14 hrs", ["NumPy & pandas", "Polars", "Visualization"]],
        ],
      },
      {
        title: "Machine Learning & Deep Learning",
        nodes: [
          ["Classical ML & Feature Engineering", "Linear/logistic regression, trees, XGBoost, cross-validation, and data leakage prevention.", "18 hrs", ["scikit-learn", "XGBoost / LightGBM", "Feature Encoding"]],
          ["Deep Learning & Transformers", "PyTorch fundamentals, neural nets, embeddings, fine-tuning, and transfer learning.", "18 hrs", ["PyTorch", "Embeddings", "Attention / LLMs"]],
        ],
      },
      {
        title: "Production & Evaluation",
        nodes: [
          ["Experiment Tracking & MLOps", "Track metrics in MLflow/W&B, monitor drift, and package models via FastAPI/Docker.", "10 hrs", ["MLflow / W&B", "Model Drift", "Evaluation Metrics"], true],
        ],
      },
    ]
  ),
  defineRoadmap(
    "machine-learning",
    "Machine Learning",
    "role",
    "Build, validate, and deploy reliable predictive models using scikit-learn, XGBoost, PyTorch, and evaluation best practices.",
    "16–22 weeks",
    [
      {
        title: "Foundations & Data Prep",
        nodes: [
          ["Math for ML & Python", "Dot products, optimization, train/val/test splits, scaling, and handling imbalanced data.", "14 hrs", ["Gradient Descent", "Train/Val/Test", "Imbalanced Classes"]],
          ["Exploratory Data Analysis", "Spot outliers, missingness patterns, target leakage, and domain-specific features.", "10 hrs", ["Missing Data", "Outliers", "Leakage Checks"]],
        ],
      },
      {
        title: "Core Algorithms",
        nodes: [
          ["Supervised Learning", "Regression, decision trees, random forests, gradient boosting, SVMs, and regularization.", "18 hrs", ["L1 / L2", "Random Forest", "XGBoost / LightGBM"]],
          ["Unsupervised Learning & RecSys", "Clustering (k-means/DBSCAN), PCA/UMAP dimensionality reduction, and collaborative filtering.", "12 hrs", ["K-Means & DBSCAN", "PCA", "Embeddings"], true],
        ],
      },
      {
        title: "Deep Learning & Deployment",
        nodes: [
          ["PyTorch & Neural Nets", "Backpropagation, loss functions, dropout, batch norm, and mixed-precision training.", "16 hrs", ["PyTorch Tensors", "Optimizers (AdamW)", "Fine-tuning"]],
          ["Model Serving & Monitoring", "Export ONNX/TorchScript, serve with FastAPI, track latency, and catch drift.", "10 hrs", ["ONNX", "FastAPI Serving", "Data Drift"], true],
        ],
      },
    ]
  ),
  defineRoadmap(
    "data-engineer",
    "Data Engineer",
    "role",
    "Design resilient ETL/ELT pipelines, cloud warehouses, dbt transformations, Airflow orchestration, and data quality gates.",
    "16–24 weeks",
    [
      {
        title: "SQL, Python & Storage Formats",
        nodes: [
          ["Advanced SQL & Data Modeling", "Star/snowflake schemas, slowly changing dimensions (SCD2), partitioning, and windowing.", "14 hrs", ["Dimensional Modeling", "SCD Type 2", "Partitioning"]],
          ["Python & Columnar Formats", "Parquet, Arrow, JSONL, schema evolution, and memory-safe batch processing.", "10 hrs", ["Parquet & Arrow", "Schema Evolution", "DuckDB"]],
        ],
      },
      {
        title: "Pipelines, Warehouses & Orchestration",
        nodes: [
          ["Modern ELT with dbt & Warehouses", "Incremental models, lineage, testing, Snowflake/BigQuery/ClickHouse, and cost control.", "14 hrs", ["dbt Models & Tests", "BigQuery / Snowflake", "ClickHouse"]],
          ["Airflow / Dagster & Streaming", "Idempotent DAGs, retries, backfills, Kafka/Redpanda event streams, and CDC.", "14 hrs", ["Airflow / Dagster", "Kafka / Redpanda", "Debezium CDC"]],
        ],
      },
      {
        title: "Reliability & Governance",
        nodes: [
          ["Data Quality & Observability", "Freshness SLAs, schema contracts, Great Expectations, PII masking, and lineage.", "8 hrs", ["Data Contracts", "Freshness Checks", "PII Masking"], true],
        ],
      },
    ]
  ),
  defineRoadmap(
    "network-engineer",
    "Network Engineer",
    "role",
    "Master TCP/IP, subnetting, switching/routing, DNS, VPNs, firewalls, cloud VPCs, and network automation.",
    "14–20 weeks",
    [
      {
        title: "Core Networking",
        nodes: [
          ["OSI, TCP/IP & Subnetting", "IPv4/IPv6 CIDR math, MAC/ARP, TCP handshake, flow control, and UDP trade-offs.", "14 hrs", ["CIDR Subnetting", "IPv6", "TCP Handshake"]],
          ["Switching & Routing", "VLANs, STP, static routes, OSPF, BGP fundamentals, and NAT.", "14 hrs", ["VLANs", "OSPF & BGP", "NAT"]],
        ],
      },
      {
        title: "Services, Security & Cloud",
        nodes: [
          ["DNS, DHCP, HTTP & TLS", "Authoritative vs recursive DNS, records, load balancing, and certificate chains.", "10 hrs", ["DNS Records", "DHCP", "TLS 1.3"]],
          ["Firewalls, VPNs & Cloud VPC", "ACLs, WireGuard/IPsec, AWS VPC subnets, peering, transit gateways, and debugging.", "12 hrs", ["WireGuard VPN", "Cloud VPC", "traceroute / tcpdump"]],
        ],
      },
    ]
  ),
  defineRoadmap(
    "qa",
    "QA Engineer",
    "role",
    "Ship confident releases with test planning, Playwright/Cypress automation, API/contract tests, load testing, and CI gates.",
    "12–16 weeks",
    [
      {
        title: "Testing Foundations",
        nodes: [
          ["Test Pyramid & Bug Reporting", "Equivalence partitioning, boundary analysis, reproducible repro steps, and severity triage.", "8 hrs", ["Test Cases", "Edge Cases", "Bug Reports"]],
          ["Accessibility & Exploratory Testing", "Keyboard flows, contrast, screen readers, mobile viewport checks, and slow-3G testing.", "6 hrs", ["a11y Audits", "Slow Network Tests"]],
        ],
      },
      {
        title: "Automation & API Quality",
        nodes: [
          ["Playwright / Cypress E2E", "Resilient role-based locators, page objects, network stubbing, traces, and flake control.", "14 hrs", ["Playwright", "Fixtures", "Visual Diffs"]],
          ["API & Performance Testing", "Postman/Bruno, schema checks, k6/Artillery load tests, and CI integration.", "10 hrs", ["Bruno / Postman", "k6 Load Tests", "GitHub Actions"]],
        ],
      },
    ]
  ),
  defineRoadmap(
    "software-architect",
    "Software Architect",
    "role",
    "Lead technical decisions with domain modeling, ADRs, distributed resilience, security boundaries, and cost trade-offs.",
    "16–24 weeks",
    [
      {
        title: "Design & Modeling",
        nodes: [
          ["Modular Design & DDD", "Bounded contexts, clean boundaries, cohesion/coupling, and SOLID without over-engineering.", "12 hrs", ["DDD Contexts", "Clean Architecture", "Cohesion"]],
          ["Architecture Decision Records", "Document options, constraints, risks, and rollback plans cleanly in ADRs.", "6 hrs", ["ADRs", "RFC Reviews", "C4 Diagrams"]],
        ],
      },
      {
        title: "Distributed Systems & Reliability",
        nodes: [
          ["Resilience & Consistency", "Timeouts, retries with jitter, circuit breakers, idempotency, sagas, and outbox pattern.", "14 hrs", ["Outbox Pattern", "Circuit Breakers", "Idempotency"]],
          ["NFRs, Security & FinOps", "SLOs, error budgets, threat modeling, multi-tenant isolation, and cloud cost architecture.", "12 hrs", ["SLOs / Error Budgets", "Threat Modeling", "FinOps"], true],
        ],
      },
    ]
  ),
  defineRoadmap(
    "android",
    "Android Developer",
    "role",
    "Build modern Android apps using Kotlin, Jetpack Compose, Coroutines, Room, MVVM/MVI, and Play Store publishing.",
    "14–20 weeks",
    [
      {
        title: "Kotlin & Android Basics",
        nodes: [
          ["Kotlin Language Mastery", "Null safety, data classes, sealed interfaces, extension functions, and Coroutines/Flow.", "16 hrs", ["Null Safety", "Coroutines & Flow", "Sealed Classes"]],
          ["Jetpack Compose UI", "Declarative layouts, state hoisting, Navigation Compose, Material 3, and theming.", "16 hrs", ["Compose State", "LazyColumn", "Material 3"]],
        ],
      },
      {
        title: "Architecture & Release",
        nodes: [
          ["Offline Data, DI & Networking", "Retrofit/Ktor, Room DB, Hilt DI, WorkManager background sync, and datastore.", "14 hrs", ["Room DB", "Ktor / Retrofit", "Hilt DI", "WorkManager"]],
          ["Testing, Performance & Play Store", "Baseline profiles, R8 shrinking, unit/Compose tests, and signed AAB release.", "10 hrs", ["R8 / ProGuard", "Compose Tests", "Play Console"]],
        ],
      },
    ]
  ),
  defineRoadmap(
    "ios",
    "iOS Developer",
    "role",
    "Create polished Apple platform apps with Swift, SwiftUI, structured concurrency, SwiftData, testing, and App Store shipping.",
    "14–20 weeks",
    [
      {
        title: "Swift & SwiftUI Core",
        nodes: [
          ["Swift Fundamentals", "Value vs reference types, optionals, protocols, generics, and async/await actors.", "16 hrs", ["Structs & Classes", "Protocols", "Swift Concurrency"]],
          ["SwiftUI & Navigation", "@Observable state, NavigationStack, adaptive layouts, animations, and accessibility.", "16 hrs", ["@Observable", "NavigationStack", "VoiceOver"]],
        ],
      },
      {
        title: "Persistence & Shipping",
        nodes: [
          ["Networking, SwiftData & Testing", "URLSession async APIs, SwiftData/Core Data, Keychain, and Swift Testing.", "14 hrs", ["URLSession", "SwiftData", "Keychain"]],
          ["Instruments & App Store", "Memory leak checks, TestFlight beta builds, Privacy Manifests, and review guidelines.", "8 hrs", ["Instruments", "TestFlight", "App Store Connect"]],
        ],
      },
    ]
  ),
  defineRoadmap(
    "ux-design",
    "UX Design",
    "role",
    "Design intuitive, accessible products via user research, journey mapping, wireframes, Figma prototyping, and usability testing.",
    "10–14 weeks",
    [
      {
        title: "Research & Discovery",
        nodes: [
          ["User Research & Interviews", "Run unbiased discovery interviews, synthesize pain points, and define jobs-to-be-done.", "8 hrs", ["User Interviews", "JTBD", "Affinity Mapping"]],
          ["Information Architecture", "Sitemaps, user flows, card sorting, and minimizing steps to core value.", "8 hrs", ["User Flows", "Card Sorting", "Navigation"]],
        ],
      },
      {
        title: "Prototyping & Validation",
        nodes: [
          ["Wireframing & Figma Prototyping", "Low-fi sketches, interactive flows, microcopy, empty/error states, and mobile ergonomics.", "14 hrs", ["Figma Components", "Auto Layout", "Error States"]],
          ["Usability Testing & Accessibility", "Moderated task tests, WCAG contrast, touch targets (>=44px), and iterating on findings.", "8 hrs", ["Task Success Rate", "WCAG AA", "Handoff"]],
        ],
      },
    ]
  ),
  defineRoadmap(
    "product-manager",
    "Product Manager",
    "role",
    "Ship products users love through discovery, prioritization, PRDs, experimentation, GTM alignment, and clear metrics.",
    "10–14 weeks",
    [
      {
        title: "Strategy & Discovery",
        nodes: [
          ["Problem Discovery & Market Research", "Separate user problems from feature requests, analyze competitors, and validate willingness to pay.", "8 hrs", ["Customer Interviews", "Market Sizing", "JTBD"]],
          ["Vision, Roadmaps & Prioritization", "Outcome-driven roadmaps, RICE/ICE scoring, and saying no gracefully.", "8 hrs", ["Outcome Roadmaps", "RICE Scoring", "Opportunity Trees"]],
        ],
      },
      {
        title: "Execution & Growth",
        nodes: [
          ["PRDs, Specs & Stakeholder Alignment", "Write crisp specs, edge cases, acceptance criteria, and align design & engineering.", "8 hrs", ["PRD Writing", "MVP Scoping", "Release Planning"]],
          ["Metrics, Funnels & Analytics", "North Star metrics, retention cohorts, activation funnels, and A/B test decisions.", "10 hrs", ["Activation & Retention", "SQL Basics", "Post-Launch Reviews"]],
        ],
      },
    ]
  ),
  defineRoadmap(
    "product-design",
    "Product Design",
    "role",
    "Combine visual craft, interaction design, design systems, prototyping, and product thinking for modern web & mobile apps.",
    "12–16 weeks",
    [
      {
        title: "Visual Foundations",
        nodes: [
          ["Typography, Color & Spacing", "Type scales, hierarchy, 4/8px spacing grids, accessible contrast, and visual rhythm.", "12 hrs", ["Type Scales", "Color Tokens", "8px Grid"]],
          ["Interaction & Responsive Patterns", "Hover/focus/active states, mobile-first layouts, motion restraint, and feedback clarity.", "10 hrs", ["Micro-interactions", "Empty States", "Mobile Patterns"]],
        ],
      },
      {
        title: "Systems & Engineering Handoff",
        nodes: [
          ["Figma Design Systems", "Variables, variants, component props, documentation, and dev-mode CSS specs.", "14 hrs", ["Figma Variables", "Variants", "Dev Mode"]],
          ["Design Critiques & Metrics", "Present rationale clearly, measure conversion/task friction, and ship iterative polish.", "8 hrs", ["Design Critique", "Portfolio Case Studies"], true],
        ],
      },
    ]
  ),
  defineRoadmap(
    "devsecops",
    "DevSecOps",
    "role",
    "Embed automated security into CI/CD pipelines — SAST/DAST, SBOMs, container scanning, secrets detection, and policy-as-code.",
    "14–20 weeks",
    [
      {
        title: "Pipeline Security",
        nodes: [
          ["Shift-Left AppSec & SAST", "Run CodeQL/Semgrep, dependency audits, secret scanners (Gitleaks), and branch protection.", "10 hrs", ["Semgrep / CodeQL", "Gitleaks", "Dependabot"]],
          ["Supply Chain & Containers", "Generate SBOMs, sign images (Cosign), scan containers with Trivy, and use distroless bases.", "10 hrs", ["Trivy", "SBOM / Sigstore", "Distroless Images"]],
        ],
      },
      {
        title: "Runtime & Compliance",
        nodes: [
          ["IaC Scanning & Secrets Management", "Scan Terraform with Checkov, rotate short-lived creds via Vault/OIDC, and drop static keys.", "10 hrs", ["Checkov / tfsec", "GitHub OIDC", "Vault / KMS"]],
          ["Kubernetes & Runtime Policies", "Enforce RBAC, NetworkPolicies, Falco anomaly alerts, and SOC2/ISO evidence automation.", "12 hrs", ["OPA / Kyverno", "Falco", "NetworkPolicies"], true],
        ],
      },
    ]
  ),
  defineRoadmap(
    "bi-analyst",
    "BI Analyst",
    "role",
    "Deliver trusted executive dashboards, dimensional models, automated KPI alerts, and crisp business insight.",
    "10–14 weeks",
    [
      {
        title: "Data Modeling & SQL",
        nodes: [
          ["SQL Aggregations & Dimensional Models", "Fact vs dimension tables, star schemas, granularity discipline, and clean joins.", "12 hrs", ["Star Schema", "Fact vs Dim", "CTEs"]],
          ["Power Query & ETL Basics", "Clean dirty exports, unpivot tables, handle time zones, and schedule refreshes.", "8 hrs", ["Power Query", "Scheduled Refresh", "Data Types"]],
        ],
      },
      {
        title: "BI Craft & Governance",
        nodes: [
          ["DAX, Measures & Looker/Tableau", "Time intelligence (YoY/MoM), row-level security, and fast report performance.", "12 hrs", ["DAX Time Intel", "Row-Level Security", "Tooltips"]],
          ["Metric Governance & Storytelling", "Single source of truth KPI dictionary and concise stakeholder decks.", "6 hrs", ["KPI Dictionary", "Executive Decks"], true],
        ],
      },
    ]
  ),
  defineRoadmap(
    "mlops",
    "MLOps Engineer",
    "role",
    "Operationalize ML & LLM models reliably with reproducible pipelines, registries, GPU serving, eval gates, and monitoring.",
    "14–20 weeks",
    [
      {
        title: "Foundations & Versioning",
        nodes: [
          ["Software & Container Basics", "Python packaging, Docker, Linux, CI/CD, and cloud IAM permissions.", "12 hrs", ["Docker", "CI/CD", "Cloud IAM"]],
          ["Data & Experiment Tracking", "Version datasets (DVC/LakeFS), log runs & hyperparams in MLflow/Weights & Biases.", "10 hrs", ["MLflow", "W&B", "DVC"]],
        ],
      },
      {
        title: "Serving, LLMOps & Monitoring",
        nodes: [
          ["Model Serving & Autoscaling", "Serve classic models via FastAPI/Triton and LLMs via vLLM with batching & GPU autoscaling.", "14 hrs", ["vLLM", "Triton", "Autoscaling"]],
          ["Drift, Evals & Guardrails", "Detect data/concept drift, canary rollouts, shadow testing, and rollback alerts.", "10 hrs", ["Evidently / Drift", "Canary Deploys", "Cost Alerts"]],
        ],
      },
    ]
  ),
  defineRoadmap(
    "seo",
    "SEO Specialist",
    "role",
    "Grow sustainable organic traffic through technical SEO, search intent content, Core Web Vitals, structured data, and analytics.",
    "8–12 weeks",
    [
      {
        title: "Technical & On-Page SEO",
        nodes: [
          ["Crawlability, Indexing & Sitemaps", "robots.txt, XML sitemaps, canonical tags, redirects, and Google Search Console hygiene.", "8 hrs", ["Search Console", "Canonicals", "Sitemaps"]],
          ["Core Web Vitals & Schema Markup", "Improve LCP/INP/CLS, semantic HTML headings, JSON-LD FAQ/Article/Product markup.", "6 hrs", ["Core Web Vitals", "JSON-LD", "Internal Linking"]],
        ],
      },
      {
        title: "Content & Measurement",
        nodes: [
          ["Keyword Research & Search Intent", "Topic clusters, programmatic landing pages, helpful-first writing, and updating stale posts.", "10 hrs", ["Search Intent", "Topic Clusters", "E-E-A-T"]],
          ["Analytics & Attribution", "Track impressions, CTR, conversions, and AI-overview citations cleanly.", "6 hrs", ["GA4", "CTR Analysis", "Cohort Tracking"], true],
        ],
      },
    ]
  ),
  defineRoadmap(
    "blockchain",
    "Blockchain Developer",
    "role",
    "Build audited decentralized apps — cryptography, Ethereum/EVM, Solidity, Foundry testing, wallets, and security.",
    "14–20 weeks",
    [
      {
        title: "Blockchain Fundamentals",
        nodes: [
          ["Hashing, Wallets & Consensus", "Public-key signatures, Merkle trees, gas fees, PoS finality, and L2 rollups.", "10 hrs", ["ECDSA / Keccak", "Merkle Trees", "L2 Rollups"]],
          ["Smart Contracts with Solidity", "Storage layout, events, mappings, ERC-20/721 standards, and gas optimization.", "16 hrs", ["Solidity", "ERC-20 / ERC-721", "Gas Tuning"]],
        ],
      },
      {
        title: "Testing, Frontend & Audits",
        nodes: [
          ["Foundry & Security Auditing", "Unit/fuzz tests, reentrancy, integer/oracle pitfalls, access control, and Slither checks.", "14 hrs", ["Foundry / Forge", "Fuzz Testing", "Reentrancy"]],
          ["dApp Integration", "Connect wallets cleanly with viem/wagmi, handle pending tx UX, and index events.", "10 hrs", ["viem / wagmi", "The Graph", "RPC Fallbacks"]],
        ],
      },
    ]
  ),
  defineRoadmap(
    "engineering-manager",
    "Engineering Manager",
    "role",
    "Build high-trust, high-output engineering teams through coaching, delivery clarity, hiring, architecture alignment, and culture.",
    "12–16 weeks",
    [
      {
        title: "People Leadership",
        nodes: [
          ["Effective 1:1s & Coaching", "Career growth ladders, continuous candid feedback, delegation, and burnout prevention.", "8 hrs", ["1:1 Agenda", "Radical Candor", "Delegation"]],
          ["Hiring & Onboarding", "Structured rubrics, bias-free interviews, 30-60-90 plans, and psychological safety.", "8 hrs", ["Structured Hiring", "30-60-90 Plans"]],
        ],
      },
      {
        title: "Delivery & Strategy",
        nodes: [
          ["Execution & Incident Culture", "Predictable sprints, tech-debt budgeting, blameless post-mortems, and cross-team RFCs.", "10 hrs", ["DORA Metrics", "Blameless Post-Mortems", "Tech Debt"]],
          ["Product Alignment & Budgets", "Translate business goals into engineering priorities, vendor/cloud spend, and hiring plans.", "6 hrs", ["OKRs", "Stakeholder Mgmt"], true],
        ],
      },
    ]
  ),
  defineRoadmap(
    "technical-writer",
    "Technical Writer",
    "role",
    "Create crystal-clear developer docs, tutorials, OpenAPI references, architecture diagrams, and docs-as-code workflows.",
    "8–12 weeks",
    [
      {
        title: "Writing Craft & Structure",
        nodes: [
          ["Diátaxis Documentation Framework", "Separate Tutorials, How-To Guides, Reference, and Explanation cleanly.", "6 hrs", ["Tutorials", "How-To Guides", "Reference Docs"]],
          ["Clarity Editing & Visuals", "Active voice, scannable tables, minimal jargon, and crisp Mermaid/flow diagrams.", "8 hrs", ["Plain English", "Mermaid Diagrams", "Code Examples"]],
        ],
      },
      {
        title: "Developer Tooling",
        nodes: [
          ["Docs-as-Code & API References", "Markdown/MDX, Git PR reviews, Mintlify/Docusaurus/Astro Starlight, and OpenAPI specs.", "10 hrs", ["MDX & Git", "OpenAPI / Swagger", "Vale Linter"]],
        ],
      },
    ]
  ),
  defineRoadmap(
    "game-developer",
    "Game Developer",
    "role",
    "Bring interactive worlds to life with game loops, math/physics, Godot/Unity/Unreal, shaders, audio, and optimization.",
    "18–26 weeks",
    [
      {
        title: "Game Math & Engine Basics",
        nodes: [
          ["Game Loop, Vectors & Physics", "Delta time, vector dot/cross products, collisions, raycasts, and state machines.", "14 hrs", ["Delta Time", "Vectors & Dot", "Collisions"]],
          ["Pick an Engine (Godot / Unity / Unreal)", "Scenes/prefabs, scripting (GDScript/C#/C++), tilemaps, input mapping, and UI.", "20 hrs", ["Godot 4", "Unity C#", "Unreal Blueprints"]],
        ],
      },
      {
        title: "Polish & Performance",
        nodes: [
          ["Animation, Audio & Juice", "Sprite/skeletal rigs, sound pooling, camera shake, hit-stop, and save files.", "10 hrs", ["Animation Trees", "Sound Pooling", "Save System"]],
          ["Profiling & Publishing", "Frame pacing (60 FPS), draw calls, object pooling, and itch.io / Steam release.", "10 hrs", ["Object Pooling", "itch.io / Steam"], true],
        ],
      },
    ]
  ),
  defineRoadmap(
    "developer-relations",
    "Developer Relations",
    "role",
    "Connect products with developers through authentic demos, sample apps, community stewardship, talks, and feedback loops.",
    "8–12 weeks",
    [
      {
        title: "Content & Advocacy",
        nodes: [
          ["Starter Kits & Technical Demos", "Build crisp quickstarts, runnable GitHub templates, and short video walkthroughs.", "10 hrs", ["Quickstarts", "Live Demos", "Video Scripts"]],
          ["Public Speaking & Writing", "Craft problem-first talks, blog posts, changelogs, and zero-fluff docs improvements.", "8 hrs", ["CFP Writing", "Technical Blogging"]],
        ],
      },
      {
        title: "Community & Product Loop",
        nodes: [
          ["Community Operations & Feedback", "Moderate Discord/GitHub Discussions, triage friction points, and bring evidence to Product.", "8 hrs", ["GitHub Discussions", "Friction Logs", "Metrics"]],
        ],
      },
    ]
  ),
  defineRoadmap(
    "forward-deployed-engineer",
    "Forward Deployed Engineer",
    "role",
    "Embed directly with customers to discover hard problems, rapidly prototype full-stack/AI solutions, and deploy reliably.",
    "14–20 weeks",
    [
      {
        title: "Rapid Engineering",
        nodes: [
          ["Full-Stack & Integration Speed", "Ship end-to-end APIs, ETL connectors, SSO/auth, and clean dashboards rapidly.", "16 hrs", ["Next.js / FastAPI", "Webhooks & ETL", "SSO / SAML"]],
          ["AI Prototyping & Guardrails", "Wire RAG/agent pilots fast with eval harnesses, fallbacks, and real data validation.", "12 hrs", ["RAG Pilots", "Structured Output", "Evals"]],
        ],
      },
      {
        title: "Customer Discovery & Field Delivery",
        nodes: [
          ["Scoping, Security & Handoff", "Translate messy ops workflows into MVP milestones, clear security reviews, and runbooks.", "10 hrs", ["Customer Discovery", "Security Reviews", "Runbooks"]],
        ],
      },
    ],
    "New"
  ),
  defineRoadmap(
    "inference-engineering",
    "Inference Engineering",
    "role",
    "Serve LLMs and multimodal models fast and cheaply — KV cache, quantization, continuous batching, vLLM, and GPU profiling.",
    "14–20 weeks",
    [
      {
        title: "LLM Compute & Memory",
        nodes: [
          ["Prefill vs Decode & KV Cache", "Understand compute-bound vs memory-bandwidth-bound phases, VRAM math, and TTFT/TPOT.", "12 hrs", ["TTFT & TPOT", "KV Cache Math", "VRAM Sizing"]],
          ["Quantization & Precision", "FP16/BF16, FP8, INT8/INT4 (AWQ/GPTQ), and accuracy vs throughput trade-offs.", "10 hrs", ["BF16 / FP8", "AWQ / GPTQ", "Calibration"]],
        ],
      },
      {
        title: "Serving Engines & Scaling",
        nodes: [
          ["vLLM, TensorRT-LLM & SGLang", "PagedAttention, continuous batching, prefix caching, speculative decoding, and tensor parallelism.", "16 hrs", ["vLLM", "PagedAttention", "Speculative Decoding"]],
          ["Benchmarking & Cost Optimization", "Load-test real prompts, measure tokens/sec/$ and autoscale multi-GPU replicas.", "10 hrs", ["GPU Profiling", "Autoscaling", "Cost per 1M Tokens"]],
        ],
      },
    ],
    "New"
  ),
  defineRoadmap(
    "server-side-game-developer",
    "Server Side Game Developer",
    "role",
    "Architect low-latency multiplayer backends — authoritative servers, UDP/WebSockets, matchmaking, persistence, and anti-cheat.",
    "16–22 weeks",
    [
      {
        title: "Realtime Networking",
        nodes: [
          ["TCP, UDP & WebSockets", "Tick rates, snapshot interpolation, client-side prediction, and lag compensation.", "14 hrs", ["Tick Rate", "Interpolation", "Lag Compensation"]],
          ["Authoritative Game State", "Validate physics/actions server-side, prevent speedhacks/dupes, and handle reconnects.", "12 hrs", ["State Validation", "Anti-Cheat Basics", "Reconnects"]],
        ],
      },
      {
        title: "Scale & Live Ops",
        nodes: [
          ["Matchmaking, Lobbies & Leaderboards", "Redis sorted sets, MMR queues, region routing, and dedicated server orchestration.", "12 hrs", ["Redis Sorted Sets", "MMR Queues", "Agones / K8s"]],
          ["Persistence, Telemetry & Economy", "Idempotent purchases, player inventory transactions, crash telemetry, and live configs.", "10 hrs", ["Atomic Inventory", "Telemetry", "Hot Configs"], true],
        ],
      },
    ]
  ),
];
