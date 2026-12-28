import type { RoadmapItem } from "@/types/learningHub";
import { defineRoadmap } from "./builder";

export const SKILL_AND_PRACTICE_ROADMAPS_B: RoadmapItem[] = [
  defineRoadmap("prompt-engineering", "Prompt & Context Engineering", "skill", "Design reliable LLM instructions, few-shot examples, structured JSON schemas, RAG context packing, and evaluation loops.", "4–6 weeks", [
    { title: "Prompting Foundations", nodes: [
      ["System Instructions & Few-Shot", "Set clear roles, constraints, output formats, delimiters, and concise positive/negative examples.", "5 hrs", ["System Prompts", "Few-Shot", "XML/JSON Delimiters"]],
      ["Structured Outputs & Grounding", "Enforce Zod/JSON schemas, cite retrieved context, and instruct models when to say 'I don't know'.", "6 hrs", ["JSON Schema", "Grounding Rules", "Refusals"]],
    ]},
    { title: "Context Engineering & Evals", nodes: [
      ["Context Window Packing & Evals", "Select minimal high-signal chunks, manage memory summaries, and regression-test prompts on golden sets.", "7 hrs", ["Context Packing", "Golden Datasets", "A/B Prompt Evals"]],
    ]},
  ], "New"),
  defineRoadmap("ai-agents", "AI Agents", "skill", "Build reliable tool-using AI workflows — function calling, planning loops, memory, sandboxing, approvals, and tracing.", "6–10 weeks", [
    { title: "Agent Building Blocks", nodes: [
      ["Tool Calling & Structured Loops", "Define strict JSON tool schemas, validate arguments, handle tool errors, and cap max iterations.", "8 hrs", ["Tool Schemas", "Retry Logic", "Step Budgets"]],
      ["Memory, RAG & Workflow Patterns", "Combine deterministic workflows with routing, evaluator-optimizer, and short/long-term memory.", "8 hrs", ["Workflow vs Agent", "Memory Stores", "Sub-Agents"]],
    ]},
    { title: "Safety & Production", nodes: [
      ["Sandboxing, Approvals & Observability", "Isolate execution, require human approval on destructive actions, and trace every tool call.", "8 hrs", ["Human-in-the-Loop", "Sandboxing", "Trace Logging"]],
    ]},
  ], "New"),
  defineRoadmap("ai-red-teaming", "AI Red Teaming", "skill", "Stress-test LLM apps against prompt injection, jailbreaks, data exfiltration, tool abuse, and bias.", "5–8 weeks", [
    { title: "Threat Surface & Testing", nodes: [
      ["Prompt Injection & Jailbreaks", "Direct vs indirect injection from untrusted docs/URLs, delimiter escapes, and roleplay bypasses.", "8 hrs", ["Indirect Injection", "OWASP LLM Top 10", "Encoding Tricks"]],
      ["Guardrails, Exfiltration & Auditing", "Test PII leakage, over-privileged tools, automated adversarial eval suites, and reporting.", "8 hrs", ["Tool Least-Privilege", "PII Redaction", "Red-Team Reports"]],
    ]},
  ]),
  defineRoadmap("claude-code", "Claude Code & Coding Agents", "skill", "Ship faster safely with AI coding agents — context files, scoped prompts, parallel reviews, verification loops, and guardrails.", "2–4 weeks", [
    { title: "High-Leverage Workflows", nodes: [
      ["Repo Context & Scoped Instructions", "Write crisp project conventions, commands, and constraints so agents stay aligned with your codebase.", "3 hrs", ["AGENTS / CLAUDE.md", "Small Diffs", "Plan First"]],
      ["Verification, Reviews & Safety", "Require typecheck/tests/browser checks after edits, review every diff, and protect secrets/branches.", "4 hrs", ["Test Loops", "Diff Review", "Permission Hygiene"]],
    ]},
  ], "New"),
  defineRoadmap("vibe-coding", "Vibe Coding", "skill", "Rapid AI-assisted prototyping balanced with real engineering discipline — scoping, UX review, tests, and security checks.", "2–4 weeks", [
    { title: "Prototype Fast, Ship Safe", nodes: [
      ["Spec-First Prompting & Iteration", "Start with clear goals, target users, routes, and data schema before asking AI to write code.", "4 hrs", ["MVP Specs", "Iterative Edits", "Visual Polish"]],
      ["Security, Bugs & Deployment Hygiene", "Audit auth/RLS, remove hardcoded keys, verify mobile responsiveness, and deploy cleanly.", "4 hrs", ["RLS & Auth Check", "Mobile QA", "Env Vars"]],
    ]},
  ], "New"),
  defineRoadmap("html", "HTML", "skill", "Semantic, accessible, SEO-ready HTML5 markup — landmarks, forms, media, tables, and meta tags.", "2–3 weeks", [
    { title: "Structure & Accessibility", nodes: [
      ["Semantic Elements & Document Outline", "Use header, nav, main, section, article, aside, footer, and strict h1–h6 hierarchy.", "4 hrs", ["Landmarks", "Headings", "Lists & Tables"]],
      ["Forms, Media & SEO Meta", "Accessible labels, native input types, responsive images, OpenGraph tags, and ARIA basics.", "5 hrs", ["Form Validation", "alt & srcset", "OpenGraph / Meta"]],
    ]},
  ]),
  defineRoadmap("css", "CSS", "skill", "Modern responsive styling — box model, Flexbox, Grid, custom properties, container queries, and Tailwind CSS.", "4–6 weeks", [
    { title: "Layout & Responsive Design", nodes: [
      ["Box Model, Specificity & Variables", "border-box, cascade layers (`@layer`), CSS custom properties, fluid clamp() typography.", "5 hrs", ["@layer Cascade", "Custom Properties", "clamp()"]],
      ["Flexbox, Grid & Tailwind CSS", "Build mobile-first dashboards, card grids, sticky navbars, and clean spacing scales.", "8 hrs", ["Flexbox", "CSS Grid", "Tailwind v4", "Container Queries"]],
    ]},
  ]),
  defineRoadmap("design-system", "Design System", "skill", "Scale consistent UI with design tokens, accessible primitives, component docs, theming, and governance.", "5–8 weeks", [
    { title: "Tokens & Components", nodes: [
      ["Color, Spacing & Type Tokens", "Semantic aliases (`bg-surface`, `text-muted`), light/dark palettes, and contrast guarantees.", "6 hrs", ["Semantic Tokens", "WCAG Contrast", "Type Scale"]],
      ["Accessible Primitives & Storybook", "Keyboard/focus states, composition APIs, visual regression tests, and versioning.", "8 hrs", ["Radix / Aria", "Storybook", "Chromatic / Diffs"]],
    ]},
  ]),
  defineRoadmap("design-and-architecture", "Design and Architecture", "skill", "Write software that stays easy to change — modularity, SOLID, patterns, hexagonal/clean architecture, and boundaries.", "8–12 weeks", [
    { title: "Maintainable Code Design", nodes: [
      ["SOLID, Cohesion & Coupling", "Depend on narrow abstractions, avoid premature DRY, and keep domain logic independent of frameworks.", "8 hrs", ["Dependency Inversion", "Cohesion", "Anti-Patterns"]],
      ["Architectural Patterns & Trade-offs", "Layered vs Hexagonal vs Modular Monolith vs Microservices — when each actually pays off.", "10 hrs", ["Modular Monolith", "Ports & Adapters", "Event-Driven"]],
    ]},
  ]),
  defineRoadmap("code-review", "Code Review", "skill", "Give high-signal reviews fast — correctness, security, readability, kindness, and automated checks.", "2–3 weeks", [
    { title: "Effective Reviews", nodes: [
      ["What to Check First", "Behavior/edge cases, auth/security flaws, data migrations, performance traps — before style nitpicks.", "3 hrs", ["Logic & Edge Cases", "Security Checks", "Migration Safety"]],
      ["Feedback Etiquette & Automation", "Use Conventional Comments (`nit:`, `question:`, `blocking:`), automate formatting/lint in CI.", "3 hrs", ["Small PRs", "CI Gates", "Kind Clarity"]],
    ]},
  ]),
  defineRoadmap("shell-bash", "Shell / Bash", "skill", "Automate Linux & DevOps workflows — quoting, pipes, grep/awk/sed, loops, exit codes, and strict mode scripts.", "3–5 weeks", [
    { title: "Scripting Mastery", nodes: [
      ["Pipes, Redirection & Text Tools", "stdout/stderr (`2>&1`), grep, awk, sed, cut, jq for JSON, xargs, and find.", "6 hrs", ["awk & sed", "jq", "find & xargs"]],
      ["Safe Scripts & Automation", "`set -euo pipefail`, double-quoting variables, functions, traps, and cron/systemd integration.", "5 hrs", ["Strict Mode", "Quoting Rules", "ShellCheck"]],
    ]},
  ]),
  defineRoadmap("power-bi", "Power BI", "skill", "Build interactive executive dashboards using Power Query, star schemas, DAX measures, and row-level security.", "6–8 weeks", [
    { title: "ETL & Modeling", nodes: [
      ["Power Query & Star Schema", "Clean messy CSV/Excel feeds, merge/append tables, and create a proper date dimension.", "8 hrs", ["Power Query", "Star Schema", "Date Table"]],
      ["DAX & Publishing", "CALCULATE, filter context, YoY/MoM measures, bookmarks, drill-throughs, and RLS.", "10 hrs", ["CALCULATE", "Time Intelligence", "Power BI RLS"]],
    ]},
  ]),
  defineRoadmap("python-data-analysis", "Python for Data Analysis", "skill", "Clean, analyze, and visualize real datasets using NumPy, pandas, Polars, Matplotlib, Seaborn, and Jupyter.", "6–10 weeks", [
    { title: "Wrangling & Exploration", nodes: [
      ["NumPy & pandas Core", "Vectorized math, filtering, missing data, groupby aggregations, pivots, and datetime handling.", "10 hrs", ["Vectorization", "GroupBy & Pivot", "Datetime Ops"]],
      ["Visualization & Reporting", "Clear bar/line/hist/box plots, annotated insights, and reproducible exported notebooks.", "8 hrs", ["Matplotlib", "Seaborn", "EDA Checklist"]],
    ]},
  ]),
  defineRoadmap("elasticsearch", "Elasticsearch", "skill", "Full-text search, log analytics, inverted indexes, analyzers, BM25 ranking, hybrid vectors, and cluster sizing.", "6–8 weeks", [
    { title: "Indexing & Queries", nodes: [
      ["Mappings, Analyzers & BM25", "Keyword vs text fields, tokenizers, stemming, synonyms, and bool/match/filter queries.", "8 hrs", ["Inverted Index", "Analyzers", "Bool Queries"]],
      ["Aggregations, Vectors & Scaling", "Faceted analytics, ILM log retention, shard sizing, and hybrid kNN + BM25 search.", "8 hrs", ["Aggregations", "ILM Policies", "Hybrid kNN"]],
    ]},
  ]),
  defineRoadmap("kotlin", "Kotlin", "skill", "Concise, null-safe JVM & Android programming — data classes, extensions, coroutines, Flow, and Ktor.", "6–10 weeks", [
    { title: "Language & Concurrency", nodes: [
      ["Null Safety, Classes & DSLs", "Non-null types, sealed hierarchies, lambdas with receivers, and inline value classes.", "8 hrs", ["Null Safety", "Sealed Types", "Extension Fun"]],
      ["Coroutines, Flow & Testing", "Structured concurrency, dispatchers, StateFlow/SharedFlow, and turbine tests.", "8 hrs", ["Coroutines", "StateFlow", "Ktor Basics"]],
    ]},
  ]),
  defineRoadmap("swift-ui", "Swift & SwiftUI", "skill", "Build declarative iOS/macOS interfaces with Swift 6, @Observable, NavigationStack, async/await, and SwiftData.", "8–12 weeks", [
    { title: "Declarative UI & State", nodes: [
      ["Swift Types & Concurrency", "Optionals, structs, enums with associated values, protocols, and Sendable actors.", "10 hrs", ["Structs & Enums", "Protocols", "async / await"]],
      ["Views, Layout & Persistence", "Stacks/Grids, @Observable view models, NavigationStack, gestures, and SwiftData.", "10 hrs", ["@Observable", "NavigationStack", "SwiftData"]],
    ]},
  ]),
  defineRoadmap("r-programming", "R Programming", "skill", "Statistical computing and publication-grade charts with tidyverse, dplyr, ggplot2, and Quarto reports.", "6–8 weeks", [
    { title: "Tidyverse & Stats", nodes: [
      ["Data Wrangling (dplyr & tidyr)", "Pipes (`|>`), filter/mutate/summarise, pivoting long/wide, and joining frames cleanly.", "8 hrs", ["dplyr", "tidyr", "readr"]],
      ["ggplot2 & Hypothesis Tests", "Layered grammar of graphics, regressions, t-tests/ANOVA, and reproducible Quarto docs.", "8 hrs", ["ggplot2", "lm / glm", "Quarto"]],
    ]},
  ]),
  defineRoadmap("scala", "Scala", "skill", "Combine OOP and functional programming on the JVM — case classes, pattern matching, Futures, and Spark.", "8–12 weeks", [
    { title: "Functional Scala", nodes: [
      ["Immutability, ADTs & Pattern Matching", "Case classes, enums (Scala 3), Option/Either/Try, for-comprehensions, and givens.", "10 hrs", ["Scala 3 Enums", "Either / Try", "for-comprehension"]],
      ["Concurrency & Data (Spark)", "Futures, Cats Effect / ZIO basics, sbt builds, and distributed Apache Spark jobs.", "10 hrs", ["sbt", "ZIO / Cats", "Apache Spark"]],
    ]},
  ]),
  defineRoadmap("cloud-computing", "Cloud Computing", "skill", "Vendor-neutral cloud foundations — compute, storage, IAM, serverless, networking, reliability, and FinOps.", "6–10 weeks", [
    { title: "Cloud Building Blocks", nodes: [
      ["Compute, Storage & Networking", "VMs vs containers vs serverless, object vs block vs DB storage, VPCs, DNS, and CDNs.", "8 hrs", ["IaaS/PaaS/Serverless", "Object Storage", "CDNs"]],
      ["IAM, Resilience & FinOps", "Least-privilege access, backups/DR (RPO/RTO), multi-AZ availability, and budget alerts.", "8 hrs", ["RPO / RTO", "Multi-AZ", "Cost Alerts"]],
    ]},
  ]),

  // Best Practices (5)
  defineRoadmap("aws-best-practices", "AWS Best Practices", "best-practice", "Secure, resilient, cost-controlled AWS accounts — root MFA, IAM roles, billing alarms, encryption, and backups.", "2–3 weeks", [
    { title: "Account & Security Hygiene", nodes: [
      ["IAM Least Privilege & Budget Alerts", "Never use root day-to-day, enable MFA/SSO, drop long-lived access keys, and set anomaly alerts.", "4 hrs", ["Root MFA", "OIDC / Roles", "Cost Anomaly"]],
      ["Backups, Encryption & Multi-AZ", "S3 Block Public Access, KMS encryption at rest, RDS automated snapshots, and restore drills.", "4 hrs", ["Block Public S3", "KMS", "Restore Drills"]],
    ]},
  ]),
  defineRoadmap("api-security", "API Security Best Practices", "best-practice", "Stop OWASP API Top 10 flaws — object-level auth, input schemas, rate limiting, CORS, and secret hygiene.", "2–3 weeks", [
    { title: "Auth & Input Defense", nodes: [
      ["Prevent BOLA / IDOR & Privilege Escalation", "Verify ownership on every row/endpoint, never trust client `user_id` or `user_metadata` roles.", "4 hrs", ["Ownership Checks", "No Mass Assignment", "RLS"]],
      ["Validation, Rate Limits & Headers", "Strict Zod/OpenAPI validation, HTTP 429 limits, parameterized SQL, and minimal error bodies.", "4 hrs", ["Schema Validation", "Rate Limits", "CORS / CSP"]],
    ]},
  ]),
  defineRoadmap("backend-performance", "Backend Performance", "best-practice", "Eliminate bottlenecks with SQL indexing, N+1 fixes, caching, pooling, streaming, and load profiling.", "2–4 weeks", [
    { title: "Database & App Speed", nodes: [
      ["Indexing, Pooling & N+1 Fixes", "Verify hot queries with EXPLAIN ANALYZE, batch queries, paginate with cursors, and pool connections.", "5 hrs", ["EXPLAIN ANALYZE", "Cursor Pagination", "Fix N+1"]],
      ["Caching, Async Offload & Profiling", "Redis cache-aside, compression, background queues, and p95/p99 latency tracing.", "5 hrs", ["Cache-Aside", "Background Queues", "p95 Latency"]],
    ]},
  ]),
  defineRoadmap("code-review-best-practices", "Code Review Best Practices", "best-practice", "Ship better code faster with small PRs, automated CI checks, crisp checklists, and constructive feedback.", "1–2 weeks", [
    { title: "Team Review Culture", nodes: [
      ["Small PRs & Automated Gates", "Keep PRs under ~300 lines, describe the 'why', and let linters/typecheck handle formatting.", "3 hrs", ["PR Size", "Clear Context", "CI Checks"]],
      ["High-Signal Review Habits", "Review architecture/edge cases/security first, distinguish blocking issues from nits, respond fast.", "3 hrs", ["Security First", "Nit vs Blocking", "Fast Turnaround"]],
    ]},
  ]),
  defineRoadmap("frontend-performance", "Frontend Performance", "best-practice", "Keep sites blazing fast on low-end Android phones — Core Web Vitals, bundle hygiene, images, and caching.", "2–3 weeks", [
    { title: "Load & Runtime Speed", nodes: [
      ["Core Web Vitals (LCP, INP, CLS)", "Size images explicitly, preload hero assets, split heavy JS bundles, and avoid layout shifts.", "4 hrs", ["LCP < 2.5s", "INP < 200ms", "CLS < 0.1"]],
      ["Low-End Mobile Ergonomics", "Server Components for static text, debounce search, avoid blocking fonts/animations, test 4G.", "4 hrs", ["Code Splitting", "Debounce", "Font Swap"]],
    ]},
  ]),

  // Additional Academic Exam Roadmaps (ParallelLearn!)
  defineRoadmap("class-10-science", "Class 10 Science (Boards)", "academic", "Board-exam mastery roadmap covering Chemistry, Physics, and Biology chapters with revision checklists and self-tests.", "12–16 weeks", [
    { title: "Chemistry", nodes: [
      ["Chemical Reactions & Equations", "Balancing equations, types of reactions (combination, decomposition, redox), and corrosion/rancidity.", "6 hrs", ["Balancing", "Redox", "Reaction Types"]],
      ["Acids, Bases, Salts & Carbon Compounds", "pH scale, bleaching/baking powder, homologous series, ethanol, ethanoic acid, and soaps.", "10 hrs", ["pH Scale", "Important Salts", "Functional Groups"]],
    ]},
    { title: "Physics", nodes: [
      ["Light — Reflection & Refraction", "Mirror/lens formulas, sign conventions, magnification, ray diagrams, and power of lens.", "8 hrs", ["Ray Diagrams", "Mirror Formula", "Refractive Index"]],
      ["Electricity & Magnetism", "Ohm's Law, series/parallel resistance, Joule heating, power, Fleming's rules, and solenoids.", "10 hrs", ["Ohm's Law", "Resistors", "Right-Hand Thumb"]],
    ]},
    { title: "Biology", nodes: [
      ["Life Processes, Control & Heredity", "Nutrition, respiration, circulation, nephron, hormones, Mendel's ratios, and ecosystems.", "10 hrs", ["Heart & Nephron", "Mendel's Crosses", "Food Webs"]],
    ]},
  ], "Boards"),
  defineRoadmap("jee-foundation", "JEE Foundation Track", "academic", "Early-start roadmap for Class 9–10/11 learners building strong problem-solving habits in Physics, Chemistry & Maths.", "20–24 weeks", [
    { title: "Mathematics Core", nodes: [
      ["Algebra, Quadratics & Progressions", "Roots, inequalities, AM-GM, AP/GP/HP, logarithms, and moduli intuition.", "16 hrs", ["Quadratic Analysis", "Inequalities", "AP / GP"]],
      ["Trigonometry & Coordinate Geometry", "Identities, compound angles, straight lines, slopes, and circle basics.", "16 hrs", ["Compound Angles", "Straight Lines", "Circles"]],
    ]},
    { title: "Physics Core", nodes: [
      ["Vectors, Kinematics & Newton's Laws", "Unit vectors, projectile motion, graphs, free-body diagrams, friction, and work-energy.", "20 hrs", ["Vectors", "Projectile Motion", "Free-Body Diagrams"]],
    ]},
    { title: "Chemistry & Exam Habits", nodes: [
      ["Mole Concept, Atomic Structure & Mock Tests", "Stoichiometry, limiting reagent, quantum numbers, periodic trends, and weekly error logs.", "16 hrs", ["Mole Concept", "Periodic Trends", "Error Logbook"]],
    ]},
  ], "Foundation"),
];
