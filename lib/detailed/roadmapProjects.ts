export interface RoadmapCapstoneProject {
  id: string;
  title: string;
  demand: "High Demand" | "Interview Favorite" | "Resume Builder";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  hours: string;
  summary: string;
  stack: string[];
  features: string[];
}

const SPECIFIC_PROJECTS: Record<string, RoadmapCapstoneProject[]> = {
  frontend: [
    {
      id: "rm-fe-1",
      title: "SaaS Analytics Dashboard (Responsive & Accessible)",
      demand: "High Demand",
      difficulty: "Intermediate",
      hours: "10–14 hrs",
      summary: "Multi-page dashboard with filterable KPIs, dark/light tokens, keyboard shortcuts, and 95+ Lighthouse scores on mobile.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zod"],
      features: ["Date/category filters", "CSV export", "Skeleton & empty states", "WCAG AA contrast"],
    },
    {
      id: "rm-fe-2",
      title: "Offline-First Kanban Study Board",
      demand: "Interview Favorite",
      difficulty: "Beginner",
      hours: "6–8 hrs",
      summary: "Drag-and-drop task board persisting smoothly in localStorage with search, labels, and undo/redo.",
      stack: ["React", "TypeScript", "localStorage"],
      features: ["Keyboard accessible cards", "Tag filtering", "Undo/redo history"],
    },
  ],
  backend: [
    {
      id: "rm-be-1",
      title: "Multi-Tenant SaaS Auth & Billing API",
      demand: "High Demand",
      difficulty: "Advanced",
      hours: "14–18 hrs",
      summary: "Production REST API with RBAC, JWT refresh rotation, idempotent webhooks, rate limiting, and audit logs.",
      stack: ["Node.js / Go", "PostgreSQL", "Redis", "Docker"],
      features: ["Workspace RBAC isolation", "Rate limit HTTP 429", "Idempotency keys", "OpenAPI 3.1 spec"],
    },
    {
      id: "rm-be-2",
      title: "URL Shortener with Analytics & TTL",
      demand: "Interview Favorite",
      difficulty: "Beginner",
      hours: "5–7 hrs",
      summary: "High-read redirect service using Redis caching, click analytics aggregation, and custom slug validation.",
      stack: ["Node.js / Python", "PostgreSQL", "Redis"],
      features: ["Base62 short codes", "Cache-aside redirects", "Expiry TTL & click stats"],
    },
  ],
  "full-stack": [
    {
      id: "rm-fs-1",
      title: "AI-Ready Learning & Assessment SaaS (like ParallelLearn)",
      demand: "High Demand",
      difficulty: "Advanced",
      hours: "18–24 hrs",
      summary: "Authenticated dashboard with RLS isolation, shareable no-login links, instant grading, and WhatsApp summaries.",
      stack: ["Next.js", "Supabase RLS", "TypeScript", "Zod"],
      features: ["Role-aware onboarding", "Public /test/[slug] runner", "CSV + wa.me report links"],
    },
    {
      id: "rm-fs-2",
      title: "Team Issue Tracker with Realtime Updates",
      demand: "Resume Builder",
      difficulty: "Intermediate",
      hours: "12–16 hrs",
      summary: "Linear-style issue manager with statuses, comments, assignees, filters, and optimistic UI mutations.",
      stack: ["Next.js", "PostgreSQL", "Supabase Realtime"],
      features: ["Optimistic status toggle", "Cursor pagination", "Full-text search"],
    },
  ],
  "ai-engineer": [
    {
      id: "rm-ai-1",
      title: "Cited Hybrid-RAG Knowledge Assistant",
      demand: "High Demand",
      difficulty: "Advanced",
      hours: "16–22 hrs",
      summary: "Upload PDFs/Markdown, run hybrid BM25 + vector retrieval with reranking, answer with inline citations, and refuse unsupported prompts.",
      stack: ["Python / TS", "pgvector", "BM25 + RRF", "Gemini API", "Eval Harness"],
      features: ["Overlapping semantic chunking", "Inline source citations", "Golden-set eval runner", "Token/cost logging"],
    },
    {
      id: "rm-ai-2",
      title: "Tool-Using Support Agent with Human Approval",
      demand: "High Demand",
      difficulty: "Intermediate",
      hours: "12–16 hrs",
      summary: "Structured AI agent that looks up orders/tickets safely and pauses for human confirmation before mutations.",
      stack: ["TypeScript / Python", "Zod / Pydantic Tools", "Structured JSON"],
      features: ["Strict tool schemas", "Max-step budget", "Approval gate UI", "Trace viewer"],
    },
    {
      id: "rm-ai-3",
      title: "LLM-as-a-Judge CI Regression Suite",
      demand: "Resume Builder",
      difficulty: "Intermediate",
      hours: "8–12 hrs",
      summary: "Automate prompt/model upgrades with 30 golden test cases scoring faithfulness, format validity, latency, and cost per 1k requests.",
      stack: ["Python", "pytest", "Structured Rubrics", "GitHub Actions"],
      features: ["Faithfulness & recall@K", "Side-by-side model diff", "PR regression gate"],
    },
    {
      id: "rm-ai-4",
      title: "Quantized Open-Weight Model API (vLLM / Ollama)",
      demand: "High Demand",
      difficulty: "Advanced",
      hours: "12–16 hrs",
      summary: "Serve a LoRA-tuned or quantized open model locally/cloud with streaming SSE, semantic caching, and TTFT/TPOT benchmarks.",
      stack: ["vLLM / Ollama", "FastAPI", "Redis Cache", "Docker"],
      features: ["OpenAI-compatible API", "Semantic prompt caching", "Latency benchmark report"],
    },
  ],
  nodejs: [
    {
      id: "rm-node-1",
      title: "Production REST API Boilerplate (Fastify + Postgres + Zod)",
      demand: "High Demand",
      difficulty: "Intermediate",
      hours: "10–14 hrs",
      summary: "Clean layered API with Pino structured logs, graceful shutdown, healthchecks, rate limits, and Vitest/Supertest suite.",
      stack: ["Node.js 22", "Fastify / Express", "PostgreSQL", "Zod", "Docker"],
      features: ["JWT + Argon2 auth", "Cursor pagination", "Graceful SIGTERM", "Integration tests"],
    },
    {
      id: "rm-node-2",
      title: "Streaming Log & CSV Processor CLI",
      demand: "Interview Favorite",
      difficulty: "Beginner",
      hours: "5–7 hrs",
      summary: "Memory-efficient Node.js transform stream CLI that parses multi-GB CSV/log files and emits JSON summaries.",
      stack: ["Node.js", "Streams", "node:fs", "node:test"],
      features: ["Zero full-file buffering", "Progress bar", "Summary JSON report"],
    },
  ],
  python: [
    {
      id: "rm-py-1",
      title: "Async FastAPI Microservice with PostgreSQL & pytest",
      demand: "High Demand",
      difficulty: "Intermediate",
      hours: "10–14 hrs",
      summary: "Typed API service with Pydantic v2 validation, SQLAlchemy 2.0 async sessions, Alembic migrations, and CI tests.",
      stack: ["Python 3.12", "FastAPI", "Pydantic v2", "PostgreSQL", "pytest"],
      features: ["Auto OpenAPI docs", "Background tasks", "Cross-user auth tests", "Dockerized deploy"],
    },
    {
      id: "rm-py-2",
      title: "Automated Expense & Invoice PDF Extractor",
      demand: "Resume Builder",
      difficulty: "Beginner",
      hours: "6–8 hrs",
      summary: "Parse receipts/CSVs into clean structured monthly summaries, flag anomalies, and export Excel reports.",
      stack: ["Python", "pandas", "openpyxl", "pathlib"],
      features: ["Regex + schema validation", "Category auto-tagging", "Summary charts"],
    },
    {
      id: "rm-py-3",
      title: "High-Throughput Async Data Pipeline (Polars + httpx)",
      demand: "High Demand",
      difficulty: "Advanced",
      hours: "10–14 hrs",
      summary: "Fetch thousands of API records concurrently with retry/backoff, clean into Parquet via Polars, and profile memory/runtime.",
      stack: ["Python asyncio", "httpx", "Polars", "Parquet", "cProfile"],
      features: ["Bounded semaphore concurrency", "Exponential backoff", "Benchmark vs pandas"],
    },
  ],
  devops: [
    {
      id: "rm-do-1",
      title: "Zero-Downtime CI/CD + Terraform Cloud Stack",
      demand: "High Demand",
      difficulty: "Advanced",
      hours: "14–18 hrs",
      summary: "Provision VPC, managed DB, container service, and observability declaratively with GitHub Actions OIDC deploys.",
      stack: ["Terraform", "Docker", "GitHub Actions", "AWS / Cloud"],
      features: ["No static AWS keys (OIDC)", "Remote encrypted state", "Smoke test & auto-rollback"],
    },
  ],
  "cyber-security": [
    {
      id: "rm-sec-1",
      title: "Home-Lab SIEM Threat Detection Dashboard",
      demand: "High Demand",
      difficulty: "Intermediate",
      hours: "10–14 hrs",
      summary: "Collect SSH/Nginx logs, write detection rules for brute-force & scanning spikes, and generate incident reports.",
      stack: ["Linux", "Wazuh / ELK", "Python", "ufw"],
      features: ["Brute-force alert rule", "IP geo summary", "Incident playbook doc"],
    },
  ],
  "data-analyst": [
    {
      id: "rm-da-1",
      title: "SaaS Revenue, Churn & Cohort Dashboard",
      demand: "High Demand",
      difficulty: "Intermediate",
      hours: "10–14 hrs",
      summary: "End-to-end SQL cohort analysis feeding an executive Power BI dashboard with MRR, churn, NRR, and ARPU insights.",
      stack: ["SQL", "Python (pandas)", "Power BI / DAX"],
      features: ["Monthly retention heatmap", "Segment drill-down", "1-page exec memo"],
    },
    {
      id: "rm-da-2",
      title: "A/B Test Experiment Evaluation Case Study",
      demand: "Interview Favorite",
      difficulty: "Intermediate",
      hours: "8–10 hrs",
      summary: "Analyze a simulated pricing/onboarding experiment with power calculations, guardrail metrics, confidence intervals, and ship recommendation.",
      stack: ["Python (SciPy)", "pandas", "Jupyter / Quarto"],
      features: ["Sample size sizing", "SRM & peeking checks", "Executive recommendation slide"],
    },
    {
      id: "rm-da-3",
      title: "AI-Assisted Self-Serve Analytics Reporter (DuckDB + dbt)",
      demand: "High Demand",
      difficulty: "Advanced",
      hours: "12–16 hrs",
      summary: "Build clean star-schema models in DuckDB + dbt with data quality tests and automated weekly KPI digest summaries.",
      stack: ["DuckDB", "dbt", "SQL", "Python"],
      features: ["Automated null/dup tests", "Lineage documentation", "Weekly anomaly digest"],
    },
  ],
  "git-github-beginner": [
    {
      id: "rm-git-1",
      title: "First Open-Source Pull Request & Portfolio Repo",
      demand: "Resume Builder",
      difficulty: "Beginner",
      hours: "2–3 hrs",
      summary: "Create a clean GitHub profile README, practice feature branches, intentionally solve a merge conflict, and open a PR.",
      stack: ["Git", "GitHub", "Markdown"],
      features: ["Branch + PR workflow", "Resolved merge conflict", "Pinned README showcase"],
    },
  ],
  sql: [
    {
      id: "rm-sql-1",
      title: "E-Commerce Analytics Query Pack (25 Real Metrics)",
      demand: "Interview Favorite",
      difficulty: "Intermediate",
      hours: "6–9 hrs",
      summary: "Write CTE and window-function queries answering retention, LTV, RFM segmentation, and EXPLAIN optimization.",
      stack: ["PostgreSQL", "CTEs", "Window Functions", "EXPLAIN"],
      features: ["Cohort retention SQL", "Before/after index plan", "Seeded 10k-row schema"],
    },
    {
      id: "rm-sql-2",
      title: "Multi-Tenant SaaS Schema with RLS & Audit Log",
      demand: "High Demand",
      difficulty: "Advanced",
      hours: "8–12 hrs",
      summary: "Design a secure normalized Postgres schema with strict RLS policies, partial indexes, keyset pagination, and transactional triggers.",
      stack: ["PostgreSQL", "RLS", "Triggers", "pg_stat_statements"],
      features: ["Zero cross-tenant leaks", "Keyset pagination benchmark", "Rollback-safe migrations"],
    },
    {
      id: "rm-sql-3",
      title: "Performance Tuning Lab (10× Faster Slow Queries)",
      demand: "Resume Builder",
      difficulty: "Advanced",
      hours: "6–8 hrs",
      summary: "Seed 1M rows, capture baseline Seq Scan plans, add composite/covering/GIN indexes, and document exact latency wins.",
      stack: ["PostgreSQL", "EXPLAIN ANALYZE", "B-Tree & GIN"],
      features: ["Before/after buffers proof", "Deadlock repro & fix", "Index trade-off notes"],
    },
  ],
  react: [
    {
      id: "rm-react-1",
      title: "Accessible Multi-Step Form & Live Preview Builder",
      demand: "High Demand",
      difficulty: "Intermediate",
      hours: "8–12 hrs",
      summary: "Dynamic resume/invoice builder with schema validation, instant preview, autosave, and print-to-PDF layout.",
      stack: ["React", "TypeScript", "Zod", "Tailwind CSS"],
      features: ["Autosave drafts", "Error summaries", "Clean print stylesheet"],
    },
  ],
  docker: [
    {
      id: "rm-dk-1",
      title: "Hardened 3-Tier Stack (App + Postgres + Redis)",
      demand: "High Demand",
      difficulty: "Beginner",
      hours: "5–7 hrs",
      summary: "Multi-stage non-root Dockerfiles wired in Compose with healthchecks, persistent volumes, and minimal image sizes.",
      stack: ["Docker", "Docker Compose", "Alpine / Slim"],
      features: ["<150MB runtime image", "Service healthchecks", "Named DB volume"],
    },
  ],
  kubernetes: [
    {
      id: "rm-k8s-1",
      title: "Autoscaling Microservice Helm Chart + Probes",
      demand: "High Demand",
      difficulty: "Advanced",
      hours: "10–14 hrs",
      summary: "Deploy a multi-replica API in kind/minikube with Ingress TLS, HPA autoscaling, NetworkPolicies, and rolling updates.",
      stack: ["Kubernetes", "Helm", "kind", "k6"],
      features: ["Zero-downtime rollout", "CPU HPA demo via k6", "Strict RBAC & limits"],
    },
  ],
  "class-10-maths": [
    {
      id: "rm-m10-1",
      title: "Board Exam 95%+ Mastery Error Log & Timed Mock Pack",
      demand: "High Demand",
      difficulty: "Beginner",
      hours: "6–8 hrs",
      summary: "Attempt both live ParallelLearn Maths quizzes, track every weak sub-topic, and drill retry sets until >90%.",
      stack: ["Quadratic Quiz", "Linear Quiz", "Progress Tracker"],
      features: ["Retry weak sub-topics", "Weekly WhatsApp summary", "Formula cheat sheet"],
    },
  ],
  "prompt-engineering": [
    {
      id: "rm-pe-1",
      title: "Prompt Regression Eval Suite (20 Test Cases)",
      demand: "High Demand",
      difficulty: "Intermediate",
      hours: "6–8 hrs",
      summary: "Benchmark 2 prompt versions against JSON-schema validity, accuracy, latency, and refusal tests automatically.",
      stack: ["TypeScript / Python", "Zod", "Gemini Free API"],
      features: ["Automated pass/fail rubric", "Side-by-side diff", "Cost per run report"],
    },
  ],
  "ai-agents": [
    {
      id: "rm-ag-1",
      title: "Autonomous Study-Plan & Quiz Generator Agent",
      demand: "High Demand",
      difficulty: "Intermediate",
      hours: "10–14 hrs",
      summary: "Agent that inspects weak quiz topics, fetches matching study notes, generates targeted MCQs, and checks schema quality.",
      stack: ["TypeScript / Python", "Function Calling", "Zod", "Next.js"],
      features: ["Multi-step tool loop", "Self-check validator", "Fallback mock mode"],
    },
    {
      id: "rm-ag-2",
      title: "Custom MCP Server for Local Docs & SQLite",
      demand: "High Demand",
      difficulty: "Intermediate",
      hours: "8–12 hrs",
      summary: "Build a read-only Model Context Protocol server exposing safe search, schema inspection, and citation tools to any AI client.",
      stack: ["TypeScript / Python", "MCP SDK", "SQLite", "Zod"],
      features: ["Strict read-only guards", "Input validation & limits", "Step-level trace logs"],
    },
    {
      id: "rm-ag-3",
      title: "Multi-Agent Research → Draft → Fact-Check Pipeline",
      demand: "High Demand",
      difficulty: "Advanced",
      hours: "14–18 hrs",
      summary: "Supervisor orchestrating isolated Researcher, Writer, and Reviewer sub-agents with citation checks, step replay, and cost caps.",
      stack: ["Python / TS", "LangGraph / Custom Loop", "Tracing", "Eval Suite"],
      features: ["Isolated sub-agent memory", "Trajectory eval tests", "Token budget circuit breaker"],
    },
  ],
};

export function getProjectsForRoadmap(
  slug: string,
  title: string,
  category: string
): RoadmapCapstoneProject[] {
  const exact = SPECIFIC_PROJECTS[slug];
  if (exact && exact.length > 0) return exact;

  // Tailored, industry-authentic fallback projects matched to roadmap topic & category
  if (category === "academic") {
    return [
      {
        id: `rm-${slug}-1`,
        title: `${title} Formula Sheet & Chapter Mind-Map`,
        demand: "High Demand",
        difficulty: "Beginner",
        hours: "4–6 hrs",
        summary: `Create a concise 2-page revision sheet covering every high-weightage concept, formula, and common mistake in ${title}.`,
        stack: ["Active Recall", "Error Logbook", "Self-Quiz"],
        features: ["Top 15 exam formulas", "Common trap examples", "Weekly review checklist"],
      },
      {
        id: `rm-${slug}-2`,
        title: `Timed Mock Test + Weak-Topic Drill (${title})`,
        demand: "Resume Builder",
        difficulty: "Intermediate",
        hours: "5–7 hrs",
        summary: `Build a custom MCQ test in ParallelLearn for ${title}, attempt it under exam timing, and share progress on WhatsApp.`,
        stack: ["ParallelLearn Test Builder", "Tracker"],
        features: ["Sub-topic accuracy tracking", "Retry weak topics loop", "Parent WhatsApp summary"],
      },
    ];
  }

  if (category === "best-practice") {
    return [
      {
        id: `rm-${slug}-1`,
        title: `${title} Audit & Hardening Report`,
        demand: "High Demand",
        difficulty: "Intermediate",
        hours: "4–6 hrs",
        summary: `Audit an existing open-source or personal repo against every item in ${title} and ship PRs fixing the top 5 findings.`,
        stack: ["Checklist", "Git PRs", "CI Verification"],
        features: ["Before/after metrics", "Automated CI check", "Clear ADR summary"],
      },
    ];
  }

  return [
    {
      id: `rm-${slug}-1`,
      title: `Production-Ready ${title} Starter & Mini-App`,
      demand: "High Demand",
      difficulty: "Intermediate",
      hours: "8–12 hrs",
      summary: `Build and deploy an end-to-end real-world app using ${title} with validation, error handling, tests, and a clean README.`,
      stack: [title, "Git & GitHub", "Automated Tests", "Free Cloud Host"],
      features: ["Clean modular structure", "Real data persistence", "Live demo URL & screenshots"],
    },
    {
      id: `rm-${slug}-2`,
      title: `${title} Interview Case Study & Cheat Sheet`,
      demand: "Interview Favorite",
      difficulty: "Beginner",
      hours: "4–6 hrs",
      summary: `Document core trade-offs, top 15 interview questions, and benchmark results learned while building with ${title}.`,
      stack: ["Markdown / Docs", "Diagrams", "Benchmarks"],
      features: ["Architecture diagram", "Common pitfalls & fixes", "Runnable demo snippet"],
    },
  ];
}
