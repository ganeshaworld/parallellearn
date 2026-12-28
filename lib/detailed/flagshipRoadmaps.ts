import type { RoadmapItem } from "@/types/learningHub";
import { defineRoadmap } from "./builder";

/**
 * Flagship Beginner -> Intermediate -> Advanced -> Production Masterpaths
 * Laser-focused on the highest-demand, future-proof industry skills (next 5–10 years):
 *   1. Python
 *   2. SQL
 *   3. Data Analyst
 *   4. AI Engineer
 *   5. AI Agents
 */
export const FLAGSHIP_ROADMAPS: RoadmapItem[] = [
  // ===========================================================================
  // 1. PYTHON (BEGINNER -> ADVANCED -> PRODUCTION & AI)
  // ===========================================================================
  defineRoadmap(
    "python",
    "Python (Beginner to Production)",
    "skill",
    "Complete industry-ready Python masterpath — from core syntax and DSA through OOP, async concurrency, FastAPI, testing, data/AI stack, profiling, and production deployment.",
    "16–24 weeks",
    [
      {
        title: "Level 1 · Beginner Foundations & Tooling",
        nodes: [
          ["Syntax, Variables & Control Flow", "Master Python 3.12+ types, operators, truthy/falsy rules, if/elif/else, for/while loops, and clean PEP 8 formatting.", "8 hrs", ["int / float / str / bool", "Loops & range()", "Match-Case (3.10+)", "f-strings"]],
          ["Functions, Modules & Packages", "Write modular functions with default/keyword args, *args/**kwargs, lambdas, imports, and reusable packages.", "8 hrs", ["Scope (LEGB)", "*args / **kwargs", "Docstrings", "Modules & __main__"]],
          ["Modern Tooling (uv, venv & Ruff)", "Isolate dependencies reliably using uv/venv, manage pyproject.toml lockfiles, and lint/format automatically with Ruff.", "4 hrs", ["uv / venv", "pip & lockfiles", "pyproject.toml", "Ruff Linter"]],
        ],
      },
      {
        title: "Level 2 · Core Data Structures & Problem Solving",
        nodes: [
          ["Built-in Collections & Complexity", "Choose lists, tuples, sets, dicts, deque, and heapq wisely with Big-O lookup/insert intuition.", "10 hrs", ["List vs Tuple", "Dict / Set Hashing", "collections.deque", "heapq"]],
          ["Comprehensions, Iterators & Files", "Transform data concisely with comprehensions, read/write CSV/JSON/Parquet safely using pathlib and context managers.", "8 hrs", ["Comprehensions", "pathlib", "CSV & JSON", "Context Managers"]],
          ["Error Handling & Logging", "Replace bare except blocks with targeted exceptions, custom error classes, retries, and structured logging.", "6 hrs", ["try/except/finally", "Custom Exceptions", "logging Module", "Tracebacks"]],
        ],
      },
      {
        title: "Level 3 · Intermediate Engineering & Type Safety",
        nodes: [
          ["OOP, Dataclasses & Protocols", "Classes, inheritance, super()/MRO, composition, dataclasses, properties, dunder methods, and structural Protocols.", "12 hrs", ["Dataclasses", "Dunder Methods", "super() & MRO", "ABC & Protocols"]],
          ["Decorators, Closures & Generators", "Build reusable middleware/caching decorators, memory-efficient lazy pipelines with yield, and custom context managers.", "10 hrs", ["Closures", "Decorators (@wraps)", "Generators (yield)", "itertools & functools"]],
          ["Static Typing (mypy / pyright)", "Prevent runtime bugs in large teams using strict type hints, Generics, TypedDict, Literal, and Pydantic v2 validation.", "8 hrs", ["Type Hints", "mypy / pyright", "Generics", "Pydantic v2"]],
        ],
      },
      {
        title: "Level 4 · Advanced Python, Concurrency & Internals",
        nodes: [
          ["Memory Model, GIL & Performance", "Reference counting, cyclic GC, mutable vs immutable traps, __slots__, C-extensions intuition, and free-threaded Python.", "10 hrs", ["Ref Counting & GC", "GIL Trade-offs", "__slots__", "Profiling (cProfile)"]],
          ["Asyncio, Threading & Multiprocessing", "Pick the right concurrency model: asyncio for massive I/O, threads for blocking libs, processes for CPU-bound math.", "12 hrs", ["asyncio & TaskGroup", "aiohttp / httpx", "ThreadPoolExecutor", "ProcessPoolExecutor"]],
        ],
      },
      {
        title: "Level 5 · Backend APIs, Databases & Testing",
        nodes: [
          ["FastAPI, REST & PostgreSQL", "Ship typed async REST APIs with auto OpenAPI docs, SQLAlchemy 2.0, Alembic migrations, Redis caching, and auth.", "16 hrs", ["FastAPI", "SQLAlchemy 2.0", "Alembic Migrations", "JWT & OAuth2"]],
          ["Automated Testing (pytest)", "Write fast unit/integration tests with fixtures, parametrize, mocking, property-based tests (Hypothesis), and coverage.", "10 hrs", ["pytest Fixtures", "parametrize", "Mocking & httpx", "CI Coverage"]],
        ],
      },
      {
        title: "Level 6 · Data, AI & Production Deployment",
        nodes: [
          ["Data & AI Ecosystem", "Fluency in NumPy, pandas, Polars, visualization, scikit-learn, PyTorch basics, and official LLM/agent SDKs.", "14 hrs", ["NumPy & pandas", "Polars", "scikit-learn", "LLM SDKs (Gemini/OpenAI)"]],
          ["Docker, Security & Observability", "Build slim non-root Docker images, manage secrets safely, add OpenTelemetry/Sentry tracing, and deploy on cloud/free tiers.", "10 hrs", ["Multi-stage Docker", "Secret Hygiene", "OpenTelemetry", "Gunicorn / Uvicorn"]],
        ],
      },
    ],
    "5–10 Yr Core"
  ),

  // ===========================================================================
  // 2. SQL (BEGINNER -> ANALYTICS -> ADVANCED ENGINEERING & TUNING)
  // ===========================================================================
  defineRoadmap(
    "sql",
    "SQL (Beginner to Advanced Engineering)",
    "skill",
    "Master SQL end-to-end — querying, joins, CTEs, window functions, relational modeling, RLS security, ACID transactions, indexing, EXPLAIN tuning, and analytics warehouses.",
    "10–14 weeks",
    [
      {
        title: "Level 1 · Core Querying & CRUD",
        nodes: [
          ["Relational Model & DDL/DML", "Tables, rows, columns, primary/foreign keys, data types (integer, numeric, timestamptz, text, uuid), INSERT/UPDATE/DELETE.", "6 hrs", ["PK & FK Keys", "numeric vs float", "timestamptz", "CRUD Statements"]],
          ["SELECT, Filtering & Sorting", "Precision filtering with WHERE, AND/OR precedence, IN, BETWEEN, LIKE/ILIKE, DISTINCT, ORDER BY, and LIMIT.", "6 hrs", ["WHERE & Precedence", "NULL 3-Value Logic", "COALESCE", "LIMIT / OFFSET"]],
        ],
      },
      {
        title: "Level 2 · Combining & Summarizing Data",
        nodes: [
          ["All Joins & Set Operations", "Master INNER, LEFT, RIGHT, FULL OUTER, CROSS, and Self Joins — plus detecting duplicate join fan-outs and UNION/EXCEPT.", "8 hrs", ["INNER / LEFT JOIN", "Self Joins", "Fan-out Bugs", "UNION vs UNION ALL"]],
          ["Aggregations & Subqueries", "Compute KPIs with COUNT/SUM/AVG/MIN/MAX, GROUP BY, HAVING vs WHERE, FILTER clause, and correlated subqueries.", "8 hrs", ["GROUP BY & HAVING", "FILTER (WHERE ...)", "EXISTS vs IN", "CASE WHEN"]],
        ],
      },
      {
        title: "Level 3 · Advanced Analytical SQL",
        nodes: [
          ["CTEs & Recursive Queries", "Break complex logic into clean Common Table Expressions (`WITH`) and traverse trees/hierarchies with `WITH RECURSIVE`.", "8 hrs", ["Chained CTEs", "WITH RECURSIVE", "Readability Patterns"]],
          ["Window Functions Mastery", "Solve top-N-per-group, running totals, moving averages, retention lags, and percentiles without collapsing rows.", "12 hrs", ["ROW_NUMBER / RANK", "LAG & LEAD", "Frames (ROWS BETWEEN)", "NTILE / PERCENT_RANK"]],
          ["Dates, Strings, Regex & JSONB", "Cohort bucketing (`DATE_TRUNC`), intervals, string cleaning, regex extraction, and querying nested JSONB safely.", "8 hrs", ["DATE_TRUNC", "Time Zones", "JSONB Operators", "Regex"]],
        ],
      },
      {
        title: "Level 4 · Schema Design & Security",
        nodes: [
          ["Normalization & Dimensional Modeling", "3NF for transactional apps (OLTP), star schemas & SCD Type 2 for analytics (OLAP), and constraints over app-only checks.", "10 hrs", ["1NF / 2NF / 3NF", "Star Schema", "SCD Type 2", "CHECK & UNIQUE"]],
          ["Roles, Least Privilege & RLS", "Prevent data leaks with scoped DB roles, parameterized queries (SQLi defense), and PostgreSQL Row Level Security.", "6 hrs", ["SQL Injection Defense", "RLS Policies", "GRANT / REVOKE"]],
        ],
      },
      {
        title: "Level 5 · Transactions, Concurrency & Indexing",
        nodes: [
          ["ACID, Isolation Levels & Locks", "Understand dirty/non-repeatable/phantom reads, MVCC, SELECT FOR UPDATE, advisory locks, and deadlock avoidance.", "10 hrs", ["Read Committed vs Serializable", "MVCC", "Row Locking", "Deadlocks"]],
          ["Indexes (B-Tree, GIN, BRIN, HNSW)", "Pick the right index type, leftmost-prefix composite rules, covering (`INCLUDE`) indexes, and partial indexes.", "10 hrs", ["B-Tree & Composite", "Partial Indexes", "GIN (JSONB/FTS)", "HNSW (Vectors)"]],
          ["EXPLAIN ANALYZE & Query Tuning", "Spot Seq Scans, bad row estimates, spilled sorts, N+1 loops, and switch slow OFFSET pagination to keyset/cursor paging.", "10 hrs", ["EXPLAIN ANALYZE", "Buffers & Cost", "Keyset Pagination", "Eliminate N+1"]],
        ],
      },
      {
        title: "Level 6 · Warehouses & Scale",
        nodes: [
          ["Partitioning, Materialized Views & Backups", "Table partitioning by date, incremental materialized views, vacuuming/stats, pooling, and PITR restore drills.", "8 hrs", ["Range Partitioning", "Materialized Views", "PgBouncer / Supavisor", "PITR Backups"], true],
          ["Modern Analytics Warehouses & dbt", "Columnar OLAP speed (BigQuery, Snowflake, ClickHouse, DuckDB), cost per byte scanned, and versioned dbt SQL tests.", "8 hrs", ["BigQuery / Snowflake", "DuckDB & ClickHouse", "dbt Models & Tests"], true],
        ],
      },
    ],
    "5–10 Yr Core"
  ),

  // ===========================================================================
  // 3. DATA ANALYST (ZERO -> SENIOR ANALYST -> AI-AUGMENTED)
  // ===========================================================================
  defineRoadmap(
    "data-analyst",
    "Data Analyst (Zero to Senior Industry-Ready)",
    "role",
    "Complete career roadmap from spreadsheets and SQL mastery through Python analytics, statistics, A/B testing, Power BI/DAX, dbt quality, AI-augmented BI, and executive storytelling.",
    "18–26 weeks",
    [
      {
        title: "Stage 1 · Business Thinking & Spreadsheets",
        nodes: [
          ["Problem Framing & KPI Trees", "Turn vague asks ('why did sales drop?') into measurable hypotheses, North Star metrics, and funnel breakdowns.", "6 hrs", ["Metric Trees", "Funnel Analysis", "Stakeholder Scoping"]],
          ["Excel / Sheets Mastery", "Pivot tables, XLOOKUP, INDEX/MATCH, Power Query cleaning, dynamic arrays, and automated KPI trackers.", "12 hrs", ["XLOOKUP / FILTER", "Pivot Tables", "Power Query", "Conditional Logic"]],
        ],
      },
      {
        title: "Stage 2 · SQL Analytics Mastery",
        nodes: [
          ["Analytical SQL & Cohorts", "Multi-table joins, CTEs, window functions, retention cohorts, RFM segmentation, LTV, and churn metrics.", "18 hrs", ["CTEs & Windows", "Retention Cohorts", "RFM Segmentation", "Churn & LTV"]],
          ["Data Quality & Reconciliation", "Audit null rates, duplicate keys, timezone mismatches, and reconcile dashboards against source-of-truth tables.", "6 hrs", ["Row Count Audits", "Duplicate Detection", "Grain Validation"]],
        ],
      },
      {
        title: "Stage 3 · Python for Data Analysis",
        nodes: [
          ["Python, pandas & Polars", "Ingest messy CSV/Excel/API exports, clean strings/dates, merge datasets, and automate repeatable weekly reports.", "16 hrs", ["pandas DataFrames", "Polars Speed", "Missing Data Imputation", "API Ingestion"]],
          ["Exploratory Visualization & Notebooks", "Build crisp univariate/bivariate charts (Matplotlib, Seaborn, Plotly) and share clean reproducible reports.", "10 hrs", ["Distribution Plots", "Correlation Heatmaps", "Plotly Interactive", "Quarto / Jupyter"]],
        ],
      },
      {
        title: "Stage 4 · Statistics, Causal Intuition & Experimentation",
        nodes: [
          ["Descriptive & Inferential Stats", "Mean vs median on skewed revenue, IQR/outliers, sampling bias, confidence intervals, and p-value pitfalls.", "12 hrs", ["Skew & Percentiles", "Confidence Intervals", "t-test / Chi-Square", "Simpson's Paradox"]],
          ["A/B Testing & Experiment Design", "Sample size/power math, guardrail metrics, novelty effect, peeking traps, and ship/iterate decisions.", "10 hrs", ["Statistical Power", "Guardrail Metrics", "MDE Sizing", "Peeking Pitfalls"]],
        ],
      },
      {
        title: "Stage 5 · BI Tools, Modeling & DAX",
        nodes: [
          ["Dimensional Modeling (Star Schema)", "Separate fact tables from dimensions, enforce single-direction filters, and build clean calendar/date tables.", "8 hrs", ["Fact vs Dimension", "Star Schema", "Calendar Table"]],
          ["Power BI / Tableau & DAX Mastery", "Write CALCULATE, time-intelligence (YoY/MTD/rolling 30d), drill-through tooltips, and Row-Level Security.", "18 hrs", ["DAX CALCULATE", "YoY / MoM", "Tableau LOD", "BI Row-Level Security"]],
        ],
      },
      {
        title: "Stage 6 · Modern Analytics Engineering & AI Workflows",
        nodes: [
          ["Git, dbt Basics & Data Pipelines", "Version SQL transformations in Git, write dbt staging/mart models with automated tests and lineage docs.", "10 hrs", ["Git for Analysts", "dbt Tests & Docs", "Airflow / Scheduled ETL"], true],
          ["AI-Augmented Analytics & Copilots", "Speed up SQL drafting, EDA summaries, and Python scripts with LLMs while always double-checking numbers and privacy.", "8 hrs", ["SQL Copilots", "Automated Summaries", "Verification & PII Rules"]],
          ["Executive Storytelling & Portfolio", "Write 1-page action memos ('What happened, Why, What to do'), present cleanly, and publish 3 case-study portfolios.", "8 hrs", ["Pyramid Principle", "Actionable Slides", "GitHub Portfolio"]],
        ],
      },
    ],
    "5–10 Yr Core"
  ),

  // ===========================================================================
  // 4. AI ENGINEER (BEGINNER -> PRODUCTION LLM / RAG / FINE-TUNING)
  // ===========================================================================
  defineRoadmap(
    "ai-engineer",
    "AI Engineer (Zero to Production Architect)",
    "role",
    "Complete 2026+ AI Engineer path — Python/math foundations, LLM internals, context engineering, production RAG & hybrid search, fine-tuning, eval harnesses, red teaming, and cost/latency optimization.",
    "20–28 weeks",
    [
      {
        title: "Stage 1 · Engineering & AI Foundations",
        nodes: [
          ["Python, Async APIs & Git Fluency", "Master typed Python (Pydantic), TypeScript/Next.js basics, async HTTP calls, streaming SSE, retries, and Git.", "14 hrs", ["Python + Pydantic", "Async / Streaming SSE", "REST & JSON", "Git Workflows"]],
          ["Linear Algebra, Embeddings & Probabilities", "Intuition for vectors, dot products, cosine similarity, softmax, log-probs, and token probability distributions.", "10 hrs", ["Cosine Similarity", "Vectors & Matrices", "Softmax / Temp", "Evaluation Stats"]],
        ],
      },
      {
        title: "Stage 2 · LLM Mechanics & Provider Adapters",
        nodes: [
          ["How Modern LLMs & Multimodal Models Work", "Transformers, self-attention, BPE tokens, context windows, reasoning models, vision/audio tokens, and KV caching.", "10 hrs", ["Tokenization (BPE)", "Attention Mechanism", "Reasoning Tokens", "Multimodal APIs"]],
          ["Clean AI Adapter Architecture", "Build vendor-agnostic gateways supporting Gemini, OpenAI, Anthropic, and local Ollama/vLLM with fallbacks and timeouts.", "8 hrs", ["Provider Abstraction", "Rate-Limit Backoff", "Model Routing", "Fallback Chains"]],
        ],
      },
      {
        title: "Stage 3 · Prompt, Context & Output Engineering",
        nodes: [
          ["Context Engineering & Structured Outputs", "Design system specs, few-shot examples, strict JSON/Zod schemas, prompt caching, and grounded refusal rules.", "12 hrs", ["Structured JSON", "Context Packing", "Prompt Caching", "Grounding & Citations"]],
          ["Function / Tool Calling & MCP", "Expose typed tools to models, validate arguments strictly, handle retries, and integrate Model Context Protocol servers.", "10 hrs", ["Tool Schemas", "Argument Validation", "MCP Servers", "Idempotent Tools"]],
        ],
      },
      {
        title: "Stage 4 · Production RAG & Hybrid Search",
        nodes: [
          ["Ingestion, Parsing & Chunking Pipelines", "Extract clean Markdown from messy PDFs/tables/HTML, apply semantic/recursive chunking, and keep source metadata.", "12 hrs", ["PDF/Table Parsing", "Semantic Chunking", "Overlap Strategy", "Metadata Filtering"]],
          ["Embeddings, Vector DBs & Hybrid Retrieval", "Combine dense vectors (pgvector HNSW / Qdrant) with sparse BM25 keyword search, Reciprocal Rank Fusion, and rerankers.", "14 hrs", ["pgvector / Qdrant", "BM25 + Dense Hybrid", "RRF Fusion", "Cross-Encoder Rerank"]],
        ],
      },
      {
        title: "Stage 5 · Fine-Tuning, Distillation & Open Models",
        nodes: [
          ["When to Prompt vs RAG vs Fine-Tune", "Use decision rubrics: prompt/context first, RAG for fresh private facts, fine-tuning for style/format/latency/small models.", "6 hrs", ["RAG vs Fine-Tuning", "Cost/Latency Matrix", "Dataset Curation"]],
          ["LoRA, QLoRA, Distillation & Local Serving", "Fine-tune open-weight models cheaply with LoRA/QLoRA, distill large-teacher outputs, and serve via vLLM / Ollama.", "14 hrs", ["LoRA / QLoRA", "Synthetic Data", "vLLM / Ollama", "INT4/FP8 Quantization"], true],
        ],
      },
      {
        title: "Stage 6 · Evaluations, Safety & Red Teaming",
        nodes: [
          ["Automated Evals & LLM-as-a-Judge", "Curate golden datasets, measure retrieval recall@K, faithfulness, groundedness, and run CI regression gates.", "12 hrs", ["Golden Datasets", "Recall@K / MRR", "LLM-as-a-Judge", "CI Eval Gates"]],
          ["AI Security, Privacy & Red Teaming", "Defend against indirect prompt injection, PII leaks, data exfiltration, jailbreaks, and OWASP LLM Top 10 threats.", "10 hrs", ["Prompt Injection", "PII Redaction", "Output Sanitization", "OWASP LLM Top 10"]],
        ],
      },
      {
        title: "Stage 7 · Production Observability & Scale",
        nodes: [
          ["Tracing, FinOps & Latency Optimization", "Log prompt versions, TTFT, TPOT, token spend per user, semantic caching, and graceful degradation alerts.", "10 hrs", ["OTel / Langfuse", "TTFT & TPOT", "Semantic Caching", "Cost Budgets"]],
          ["Capstone Deployment & Portfolio", "Ship a full-stack cited RAG or AI agent app with live evals, Docker/Vercel deployment, and transparent benchmarks.", "14 hrs", ["Public Demo", "Eval Report", "Architecture ADR", "Cost Breakdown"]],
        ],
      },
    ],
    "5–10 Yr Core"
  ),

  // ===========================================================================
  // 5. AI AGENTS (BEGINNER -> MULTI-AGENT PRODUCTION ARCHITECT)
  // ===========================================================================
  defineRoadmap(
    "ai-agents",
    "AI Agents (Beginner to Production Architect)",
    "skill",
    "Build dependable, safe, real-world agentic systems — deterministic workflows vs autonomous loops, tool calling, MCP protocol, memory architectures, multi-agent coordination, sandboxing, evals, and tracing.",
    "12–18 weeks",
    [
      {
        title: "Level 1 · Agentic Foundations",
        nodes: [
          ["Workflows vs Autonomous Agents", "Know when simple deterministic chains (routing, prompt chaining, parallel fan-out) beat open-ended agent loops.", "6 hrs", ["Prompt Chaining", "Routing", "Parallelization", "ReAct Loop"]],
          ["Core Agent Loop & Stopping Conditions", "Build Think → Act → Observe loops with strict max-step caps, token/cost budgets, timeouts, and clean error recovery.", "8 hrs", ["ReAct Pattern", "Max-Step Budget", "Token Caps", "Loop Termination"]],
        ],
      },
      {
        title: "Level 2 · Tools, Actions & MCP Ecosystem",
        nodes: [
          ["Designing High-Signal Agent Tools", "Write clear descriptions, narrow atomic inputs, Zod/Pydantic schemas, helpful error strings, and pagination limits.", "10 hrs", ["Tool Ergonomics", "Strict JSON Schemas", "Error Recovery Hints", "Idempotency"]],
          ["Model Context Protocol (MCP)", "Connect agents cleanly to databases, GitHub, docs, Slack, and custom servers via standardized MCP tools and resources.", "10 hrs", ["MCP Servers & Clients", "Stdio vs HTTP Transport", "Resource Schemas", "Scoped Tokens"]],
          ["Browser, Code & File Tooling", "Integrate safe code execution, web search/fetch, and structured file editing inside isolated working directories.", "8 hrs", ["Code Interpreters", "DOM/Web Tools", "Patch/Diff Edits"]],
        ],
      },
      {
        title: "Level 3 · Memory & Long-Horizon Context",
        nodes: [
          ["Short-Term Memory & Context Compaction", "Prevent context rot across long runs using rolling summaries, structured scratchpads, and pruning noisy tool outputs.", "8 hrs", ["Context Compaction", "Scratchpads", "Tool Output Truncation"]],
          ["Long-Term, Episodic & Semantic Memory", "Persist user preferences, past solutions, and domain knowledge cleanly using PostgreSQL/pgvector + metadata filters.", "10 hrs", ["Episodic Memory", "RAG Retrieval", "Memory Hygiene & TTL"]],
        ],
      },
      {
        title: "Level 4 · Planning & Multi-Agent Patterns",
        nodes: [
          ["Task Decomposition & Self-Verification", "Plan explicit checklists, execute incrementally, run tests/linters to verify outputs, and revise on concrete failures.", "10 hrs", ["Plan-and-Execute", "Evaluator-Optimizer", "Test-Driven Agents"]],
          ["Multi-Agent Orchestration", "Coordinate specialized sub-agents (Researcher, Coder, Reviewer) via Supervisor, Handoff, or Swarm patterns cleanly.", "12 hrs", ["Supervisor Pattern", "Sub-Agent Handoffs", "Isolated Contexts", "Parallel Fan-Out"]],
        ],
      },
      {
        title: "Level 5 · Safety, Sandboxing & Human-in-the-Loop",
        nodes: [
          ["Least Privilege & Sandboxed Execution", "Run shell/code inside ephemeral containers, block secrets/host paths, validate egress URLs, and defend indirect injection.", "10 hrs", ["Ephemeral Sandboxes", "Indirect Injection", "Egress Allowlists", "Secret Isolation"]],
          ["Approval Gates & Audit Trails", "Require explicit human confirmation for payments, deletes, emails, or external writes; log every action immutably.", "8 hrs", ["Human-in-the-Loop", "Action Diff Preview", "Immutable Audit Log"]],
        ],
      },
      {
        title: "Level 6 · Agent Evals, Reliability & Production",
        nodes: [
          ["Trajectory Evals & Deterministic Testing", "Evaluate both final outcome AND tool-call sequence, step efficiency, hallucinated params, and flaky recovery rates.", "10 hrs", ["Trajectory Scoring", "Mock Tool Sandboxes", "Pass@k Reliability"]],
          ["Production Tracing, Replay & Cost Control", "Instrument step-by-step traces, time-travel replay failed runs, route cheap models to simple steps, and cap spend.", "10 hrs", ["Step Tracing", "Failure Replay", "Model Tier Routing", "Spend Caps"]],
        ],
      },
    ],
    "5–10 Yr Core"
  ),
];
