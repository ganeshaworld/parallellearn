import type { RoadmapItem } from "@/types/learningHub";
import { defineRoadmap } from "./builder";

export const SKILL_ROADMAPS_A: RoadmapItem[] = [
  defineRoadmap("nextjs", "Next.js", "skill", "Full-stack React framework — App Router, Server Components, Server Actions, caching, auth middleware, and edge deployment.", "6–10 weeks", [
    { title: "App Router & Rendering", nodes: [
      ["Routing, Layouts & Loading UI", "File-system routes, nested layouts, dynamic `[slug]` segments, error boundaries, and route groups.", "6 hrs", ["Nested Layouts", "Dynamic Segments", "loading.tsx"]],
      ["Server vs Client Components", "Keep data fetching and secrets on the server; add `'use client'` only at interactive leaves.", "8 hrs", ["RSC Boundary", "Streaming / Suspense", "SSR vs SSG vs ISR"]],
    ]},
    { title: "Data, Mutations & Security", nodes: [
      ["Route Handlers & Server Actions", "Build REST endpoints, validate payloads with Zod, handle CSRF safety, and revalidate cache tags.", "8 hrs", ["Server Actions", "Zod Validation", "revalidateTag"]],
      ["Middleware, Auth & Optimization", "Refresh sessions securely, optimize images/fonts, configure headers, and ship on Vercel.", "6 hrs", ["Auth Middleware", "next/image & font", "Bundle Analyzer"]],
    ]},
  ], "Popular"),
  defineRoadmap("postgresql-dba", "PostgreSQL", "skill", "Production PostgreSQL — schema design, RLS, indexing (B-Tree/GIN/HNSW), EXPLAIN tuning, vacuuming, and backups.", "8–12 weeks", [
    { title: "Schema & Access Control", nodes: [
      ["Types, Constraints & Normalization", "UUIDs, timestamptz, numeric vs float, CHECK constraints, foreign keys, and JSONB hygiene.", "8 hrs", ["timestamptz", "JSONB", "CHECK Constraints"]],
      ["Row Level Security (RLS) & Roles", "Least-privilege roles, explicit GRANTs, `(select auth.uid())` caching, and safe views.", "6 hrs", ["RLS Policies", "WITH CHECK", "security_invoker"]],
    ]},
    { title: "Performance & Operations", nodes: [
      ["Indexing & EXPLAIN ANALYZE", "B-Tree, composite, partial, GIN (FTS/JSONB), and pgvector HNSW indexes verified via query plans.", "10 hrs", ["Composite Indexes", "Partial Indexes", "GIN & HNSW"]],
      ["Vacuum, Pooling & Backups", "MVCC bloat control, Supavisor/PgBouncer pooling, PITR backups, and read replicas.", "8 hrs", ["Autovacuum", "Connection Pooling", "PITR Backups"]],
    ]},
  ]),
  defineRoadmap("mongodb", "MongoDB", "skill", "Document modeling, CRUD, aggregation pipelines, indexing, transactions, and Atlas scaling.", "5–8 weeks", [
    { title: "Modeling & Queries", nodes: [
      ["Embedding vs Referencing", "Model around query access patterns, avoid unbounded arrays, and enforce JSON Schema validation.", "6 hrs", ["Embed vs Ref", "Schema Validation", "ObjectId"]],
      ["Aggregation Pipeline & Indexes", "Master $match, $group, $lookup, $unwind, compound ESR indexes, and explain().", "8 hrs", ["$match / $group", "ESR Index Rule", "Atlas Search"]],
    ]},
  ]),
  defineRoadmap("redis", "Redis", "skill", "In-memory speed for caching, rate limiting, sessions, sorted-set leaderboards, streams, and pub/sub.", "3–5 weeks", [
    { title: "Data Structures & Patterns", nodes: [
      ["Strings, Hashes, Sets & Sorted Sets", "Pick the tightest structure and always set explicit TTLs and eviction policies.", "5 hrs", ["TTL & Eviction", "Hashes", "Sorted Sets"]],
      ["Caching, Rate Limits & Locks", "Cache-aside invalidation, sliding-window rate limits, Pub/Sub, Streams, and persistence (RDB/AOF).", "6 hrs", ["Cache-Aside", "Rate Limiter", "Streams / AOF"]],
    ]},
  ]),
  defineRoadmap("leetcode", "LeetCode Roadmap", "skill", "Pattern-first interview prep covering the 15 coding patterns asked across top engineering interviews.", "10–14 weeks", [
    { title: "Core Patterns", nodes: [
      ["Arrays, Two Pointers & Sliding Window", "Master O(n) window shrinking, prefix sums, hash frequency maps, and Kadane's algorithm.", "14 hrs", ["Two Pointers", "Sliding Window", "Prefix Sums"]],
      ["Binary Search, Stack & Linked Lists", "Search on answer space, monotonic stacks, fast/slow cycle detection, and LRU cache.", "12 hrs", ["Search on Answer", "Monotonic Stack", "LRU Cache"]],
    ]},
    { title: "Advanced Patterns", nodes: [
      ["Trees, Graphs, Backtracking & Heaps", "Level-order BFS, post-order DFS, union-find, Dijkstra, subsets/permutations, and Top-K.", "18 hrs", ["DFS / BFS", "Backtracking", "Heaps / Top-K"]],
      ["Dynamic Programming & Intervals", "State transition tables, knapsack, LIS, string DP, and interval merging.", "14 hrs", ["Memoization", "1D/2D DP", "Merge Intervals"], true],
    ]},
  ], "Popular"),
  defineRoadmap("computer-science", "Computer Science", "skill", "Core CS degree fundamentals — OS, DBMS, computer networks, memory, compilers, and complexity theory.", "16–24 weeks", [
    { title: "Systems & OS", nodes: [
      ["Processes, Threads & Memory", "Virtual memory, paging, CPU scheduling, locks, mutexes, deadlocks, and syscalls.", "14 hrs", ["Processes vs Threads", "Virtual Memory", "Deadlocks"]],
      ["Computer Networks & DBMS", "TCP/IP internals, congestion control, ACID isolation levels, B+ trees, and hashing.", "14 hrs", ["Isolation Levels", "B+ Trees", "TCP Congestion"]],
    ]},
    { title: "Theory & Algorithms", nodes: [
      ["Algorithms, Automata & Compilers", "Asymptotic proofs, NP-completeness intuition, AST parsing, and garbage collection.", "12 hrs", ["Big-O Proofs", "AST & Parsing", "GC Basics"], true],
    ]},
  ]),
  defineRoadmap("git-github", "Git and GitHub", "skill", "Go beyond basics — interactive rebase, bisect, reflog recovery, worktrees, Actions CI, and open-source workflows.", "4–6 weeks", [
    { title: "Intermediate Git Mastery", nodes: [
      ["Rebase, Cherry-Pick & Stash", "Maintain clean commit history, resolve rebase conflicts, and shelve work safely.", "5 hrs", ["Interactive Rebase", "cherry-pick", "git stash"]],
      ["Recovery & Debugging", "Rescue lost commits with reflog, hunt regressions with bisect, and run parallel worktrees.", "4 hrs", ["git reflog", "git bisect", "git worktree"]],
    ]},
    { title: "GitHub Automation & Teams", nodes: [
      ["PR Reviews, Protection & Actions", "CODEOWNERS, signed commits, required checks, Dependabot, and CI/CD YAML workflows.", "6 hrs", ["Branch Rules", "GitHub Actions", "CODEOWNERS"]],
    ]},
  ]),
  defineRoadmap("linux", "Linux", "skill", "Operate Linux servers confidently — shell, permissions, systemd, networking, logs, cron, SSH, and troubleshooting.", "6–8 weeks", [
    { title: "Terminal & Administration", nodes: [
      ["Filesystem, Users & Permissions", "FHS layout, symbolic/hard links, chmod/chown, sudoers, and ACLs.", "6 hrs", ["FHS Layout", "chmod / chown", "sudoers"]],
      ["Processes, Systemd & Logs", "Inspect CPU/RAM/disk, manage daemon units, read journalctl logs, and schedule timers/cron.", "8 hrs", ["systemd Units", "journalctl", "htop / df / du"]],
    ]},
    { title: "Networking & Hardening", nodes: [
      ["SSH, Firewalls & Diagnostics", "Key-only SSH, fail2ban, ufw/nftables, ss, curl, dig, and rsync backups.", "6 hrs", ["SSH Hardening", "ufw", "ss / dig / curl"]],
    ]},
  ]),
  defineRoadmap("kubernetes", "Kubernetes", "skill", "Orchestrate containerized workloads — Pods, Deployments, Services, Ingress, ConfigMaps, autoscaling, and Helm.", "8–12 weeks", [
    { title: "Cluster Core", nodes: [
      ["Architecture, Pods & Deployments", "Control plane vs worker nodes, kubectl fluency, probes (liveness/readiness), and rollouts.", "10 hrs", ["Pods & ReplicaSets", "Deployments", "Health Probes"]],
      ["Services, Ingress & Storage", "ClusterIP/NodePort/LoadBalancer, Ingress TLS, ConfigMaps, Secrets, and PVCs.", "10 hrs", ["Ingress TLS", "Secrets & ConfigMaps", "PVCs"]],
    ]},
    { title: "Scaling & Production", nodes: [
      ["Helm, HPA & RBAC Security", "Package charts, autoscale on CPU/custom metrics, resource limits, and namespace isolation.", "10 hrs", ["Helm Charts", "HPA Scaling", "RBAC & Limits"]],
    ]},
  ]),
  defineRoadmap("aws", "AWS", "skill", "Core Amazon Web Services — IAM, VPC, EC2, S3, RDS, Lambda, CloudFront, SQS, observability, and cost guardrails.", "10–14 weeks", [
    { title: "Foundations & Security", nodes: [
      ["IAM, Billing Alerts & VPC", "Least-privilege policies, MFA root protection, budget alarms, subnets, NAT, and security groups.", "10 hrs", ["IAM Policies", "Budget Alerts", "VPC Subnets"]],
      ["Compute & Storage (EC2, S3, RDS)", "Launch instances, static hosting & lifecycle rules on S3, managed Postgres on RDS, and backups.", "12 hrs", ["EC2 & ALB", "S3 Lifecycle", "RDS Multi-AZ"]],
    ]},
    { title: "Serverless & Scale", nodes: [
      ["Lambda, SQS, CloudFront & CloudWatch", "Event-driven APIs, async queues, global CDN caching, alarms, and well-architected reviews.", "10 hrs", ["Lambda & API GW", "SQS / SNS", "CloudFront"]],
    ]},
  ]),
  defineRoadmap("cloudflare", "Cloudflare", "skill", "Edge networking and serverless — DNS, WAF, caching rules, Workers, D1, R2 storage, and Pages.", "4–6 weeks", [
    { title: "Edge Protection & Delivery", nodes: [
      ["DNS, Proxy, SSL & WAF Rules", "Zero-downtime DNS, cache-everything rules, rate limiting, and Turnstile bot protection.", "5 hrs", ["SSL Strict", "Cache Rules", "WAF"]],
      ["Workers, R2 & D1 Serverless", "Deploy global edge APIs with Workers, S3-compatible R2 (zero egress!), and SQLite D1.", "7 hrs", ["Workers", "R2 Storage", "D1 & KV"]],
    ]},
  ]),
  defineRoadmap("terraform", "Terraform", "skill", "Infrastructure as Code — HCL, providers, modules, remote state locking, plans, workspaces, and drift checks.", "5–8 weeks", [
    { title: "HCL & State", nodes: [
      ["Resources, Variables & Outputs", "Write declarative configs, use loops (`for_each`), data sources, and validate plans cleanly.", "6 hrs", ["for_each", "Data Sources", "terraform plan"]],
      ["Remote State & Reusable Modules", "Store encrypted state in S3/GCS with locking, structure environment modules, and handle imports.", "8 hrs", ["State Locking", "Modules", "Drift Detection"]],
    ]},
  ]),
  defineRoadmap("api-design", "API Design", "skill", "Craft clean, predictable, backward-compatible APIs — REST resources, pagination, idempotency, OpenAPI, and errors.", "4–6 weeks", [
    { title: "Contracts & Semantics", nodes: [
      ["RESTful Resources & Status Codes", "Noun-based routes, HTTP methods, consistent error envelopes (RFC 9457), and versioning.", "5 hrs", ["RFC 9457 Errors", "Status Codes", "Versioning"]],
      ["Pagination, Rate Limits & OpenAPI", "Cursor pagination, filtering/sorting, idempotency keys, webhooks, and generated SDK specs.", "6 hrs", ["Cursor Pagination", "Idempotency Keys", "OpenAPI 3.1"]],
    ]},
  ]),
  defineRoadmap("graphql", "GraphQL", "skill", "Typed API graphs — schemas, queries/mutations, resolvers, DataLoader (N+1 fix), auth, and caching.", "4–6 weeks", [
    { title: "Schema & Resolvers", nodes: [
      ["SDL, Queries, Mutations & Errors", "Design client-friendly types, nullable fields thoughtfully, and union error results.", "5 hrs", ["SDL Types", "Mutations", "Fragments"]],
      ["DataLoader, Security & Caching", "Prevent N+1 SQL queries, cap query depth/cost, and enforce field-level auth.", "6 hrs", ["DataLoader", "Depth Limits", "Persisted Queries"]],
    ]},
  ]),
  defineRoadmap("java", "Java", "skill", "Modern Java 21+ — OOP, collections, streams, records, virtual threads, Maven/Gradle, and JUnit.", "10–14 weeks", [
    { title: "Core Java 21+", nodes: [
      ["OOP, Generics & Records", "Classes, interfaces, sealed types, pattern matching, exceptions, and immutable records.", "12 hrs", ["Records & Sealed", "Generics", "Exceptions"]],
      ["Collections, Streams & Concurrency", "Map/List complexity, lambdas, Stream pipelines, CompletableFuture, and Virtual Threads.", "12 hrs", ["HashMap Internals", "Streams API", "Virtual Threads"]],
    ]},
    { title: "Build & Testing", nodes: [
      ["Maven / Gradle, JDBC & JUnit 5", "Dependency scopes, parameterized tests, Mockito, and clean logging with SLF4J.", "8 hrs", ["Maven / Gradle", "JUnit 5", "Mockito"]],
    ]},
  ]),
  defineRoadmap("spring-boot", "Spring Boot", "skill", "Enterprise Java APIs — IoC/DI, Spring MVC, Data JPA, Security/JWT, Actuator observability, and Docker.", "8–12 weeks", [
    { title: "Web & Data Layer", nodes: [
      ["Auto-Config, Controllers & Validation", "Bean lifecycle, @RestController, Jakarta Validation, @ControllerAdvice error mapping.", "10 hrs", ["IoC & DI", "Bean Validation", "Advice Errors"]],
      ["Spring Data JPA & Migrations", "Entities, N+1 fetch tuning, Flyway/Liquibase migrations, and transactional boundaries.", "10 hrs", ["JPA / Hibernate", "Flyway", "@Transactional"]],
    ]},
    { title: "Security & Production", nodes: [
      ["Spring Security, Actuator & Testing", "OAuth2/JWT filter chains, /actuator health/metrics, Testcontainers, and layered Docker builds.", "10 hrs", ["SecurityFilterChain", "Actuator", "Testcontainers"]],
    ]},
  ]),
  defineRoadmap("cpp", "C++", "skill", "Modern C++20/23 — memory model, references, smart pointers, RAII, STL, templates, and concurrency.", "12–16 weeks", [
    { title: "Memory & Modern Basics", nodes: [
      ["Pointers, References & RAII", "Stack vs heap, ownership semantics, unique_ptr/shared_ptr, move semantics, and Rule of 5.", "14 hrs", ["Smart Pointers", "Move Semantics", "RAII"]],
      ["STL Containers & Algorithms", "vector, unordered_map, priority_queue, iterators, ranges, and lambda comparators.", "12 hrs", ["vector & map", "std::sort / ranges", "Templates"]],
    ]},
    { title: "Tooling & Speed", nodes: [
      ["CMake, Sanitizers & Multithreading", "Catch UB/leaks with ASan/UBSan, profile cache locality, and synchronize std::thread safely.", "10 hrs", ["CMake", "ASan / UBSan", "std::atomic"], true],
    ]},
  ]),
  defineRoadmap("golang", "Go Roadmap", "skill", "Build fast, simple cloud services with Go — slices, interfaces, goroutines, channels, net/http, and testing.", "8–12 weeks", [
    { title: "Language Essentials", nodes: [
      ["Structs, Slices, Errors & Interfaces", "Implicit interfaces, explicit error wrapping (`errors.Is/As`), defer, and packages.", "10 hrs", ["Slices & Maps", "Interfaces", "Error Wrapping"]],
      ["Goroutines, Channels & Context", "Safe concurrency, select multiplexing, errgroup, context cancellation, and `-race` detector.", "10 hrs", ["Goroutines", "Context", "Race Detector"]],
    ]},
    { title: "Web Services & Ops", nodes: [
      ["net/http, sqlc/pgx & Testing", "Structured slog logging, graceful shutdown, table-driven tests, and static Docker scratch builds.", "10 hrs", ["net/http 1.22+", "pgx / sqlc", "Table Tests"]],
    ]},
  ]),
  defineRoadmap("rust", "Rust", "skill", "Memory-safe systems programming — ownership, borrowing, lifetimes, enums/traits, Tokio async, and Axum APIs.", "12–16 weeks", [
    { title: "Ownership & Type Safety", nodes: [
      ["Ownership, Borrowing & Lifetimes", "Master the borrow checker, move/clone/copy, Result/Option error handling, and pattern matching.", "16 hrs", ["Borrow Checker", "Option / Result", "Lifetimes"]],
      ["Traits, Generics & Iterators", "Zero-cost abstractions, Derive macros, Cargo workspaces, Clippy, and unit/doc tests.", "12 hrs", ["Traits", "Iterators", "Cargo & Clippy"]],
    ]},
    { title: "Async & Web", nodes: [
      ["Tokio, Serde & Axum Services", "Async tasks, JSON serialization, SQLx compile-time checked queries, and tracing.", "12 hrs", ["Tokio", "Axum & Serde", "SQLx"], true],
    ]},
  ]),
  defineRoadmap("flutter", "Flutter", "skill", "Cross-platform mobile apps from one Dart codebase — widgets, Riverpod/Bloc, routing, offline storage, and releases.", "10–14 weeks", [
    { title: "Dart & Widget Tree", nodes: [
      ["Dart Basics & Async/Streams", "Null safety, classes, Futures, Streams, JSON serialization, and pub.dev packages.", "10 hrs", ["Null Safety", "Futures & Streams", "Freezed"]],
      ["Layouts, GoRouter & State", "Flex/Row/Column, ListView builders, GoRouter, Riverpod/Bloc, and responsive theming.", "14 hrs", ["Riverpod / Bloc", "GoRouter", "Material 3"]],
    ]},
    { title: "Native & Release", nodes: [
      ["APIs, Offline Storage & Publishing", "Dio/http caching, Drift/Hive local DB, permissions, widget tests, and Android/iOS builds.", "10 hrs", ["Drift / SQLite", "Dio", "Store Builds"]],
    ]},
  ]),
  defineRoadmap("react-native", "React Native", "skill", "Native iOS & Android apps using React, Expo, TypeScript, navigation, offline storage, and EAS builds.", "8–12 weeks", [
    { title: "Expo & Core UI", nodes: [
      ["Expo Router, Styling & Lists", "File-based mobile navigation, Flexbox layout, FlatList/FlashList, and SafeAreaView.", "10 hrs", ["Expo Router", "FlashList", "NativeWind"]],
      ["State, APIs & Device Features", "TanStack Query, AsyncStorage/MMKV, camera/push notifications, and offline handling.", "10 hrs", ["MMKV", "Push Notifs", "TanStack Query"]],
    ]},
    { title: "Shipping", nodes: [
      ["Animations, OTA & Store Releases", "Reanimated smooth gestures, EAS Build/Submit, Sentry crash logs, and Play/App Store QA.", "8 hrs", ["Reanimated", "EAS Build", "OTA Updates"]],
    ]},
  ]),
  defineRoadmap("angular", "Angular", "skill", "Modern Angular 18+ — standalone components, Signals, control flow, RxJS, DI, reactive forms, and SSR.", "8–12 weeks", [
    { title: "Modern Angular Core", nodes: [
      ["Standalone Components & Signals", "Signal inputs/outputs, computed(), `@if`/`@for` templates, and zoneless readiness.", "10 hrs", ["Signals", "Control Flow", "Standalone"]],
      ["Routing, DI, Forms & RxJS", "Lazy routes, functional guards, HttpClient interceptors, reactive forms, and switchMap.", "12 hrs", ["DI & Guards", "Reactive Forms", "RxJS Operators"]],
    ]},
  ]),
  defineRoadmap("vue", "Vue", "skill", "Progressive UI framework — Composition API, reactivity, Vue Router, Pinia, Vitest, and Nuxt.", "6–10 weeks", [
    { title: "Composition API & Ecosystem", nodes: [
      ["ref, reactive, computed & watchers", "Single-file components (`<script setup>`), props/emits, slots, and composables.", "8 hrs", ["<script setup>", "ref / computed", "Composables"]],
      ["Vue Router, Pinia & Nuxt", "Navigation guards, typed stores, SSR/SEO with Nuxt, and Tailwind integration.", "8 hrs", ["Pinia", "Vue Router", "Nuxt Basics"]],
    ]},
  ]),
  defineRoadmap("django", "Django", "skill", "Batteries-included Python web apps — ORM, migrations, views, templates, Django REST Framework, and auth.", "8–12 weeks", [
    { title: "Core Django", nodes: [
      ["Models, ORM & Migrations", "Relationships, select_related/prefetch_related (N+1 prevention), Admin customization, and signals.", "10 hrs", ["ORM Queries", "select_related", "Admin"]],
      ["DRF, Auth & Production", "Serializers, ViewSets, permissions, Celery background jobs, Postgres, and Gunicorn/Docker.", "12 hrs", ["DRF Serializers", "Permissions", "Celery"]],
    ]},
  ]),
  defineRoadmap("php", "PHP", "skill", "Modern PHP 8.3+ — strict types, OOP, Composer, PDO security, testing, and API development.", "6–10 weeks", [
    { title: "Modern PHP Core", nodes: [
      ["Types, OOP & Composer", "Typed properties, enums, readonly classes, namespaces, PSR-4 autoloading, and Composer.", "8 hrs", ["PHP 8 Types", "Enums & Readonly", "Composer / PSR-4"]],
      ["Security, PDO & Testing", "Prepared statements, CSRF/XSS escaping, password_hash, PHPUnit, and PHPStan.", "8 hrs", ["PDO Prepared", "password_hash", "PHPUnit / PHPStan"]],
    ]},
  ]),
  defineRoadmap("laravel", "Laravel", "skill", "Elegant full-stack PHP — routing, Eloquent ORM, validation, queues, Blade/Inertia, testing, and Forge/cloud deploy.", "8–12 weeks", [
    { title: "Framework Mastery", nodes: [
      ["Routing, Controllers & Eloquent", "FormRequests, API Resources, eager loading, migrations, seeders, and policies.", "10 hrs", ["Eloquent ORM", "FormRequests", "Policies"]],
      ["Queues, Auth & Testing", "Sanctum tokens, Horizon/queues, scheduled jobs, Pest tests, and caching.", "10 hrs", ["Sanctum", "Queues / Events", "Pest Testing"]],
    ]},
  ]),
  defineRoadmap("ruby-on-rails", "Ruby on Rails", "skill", "Convention-over-configuration web development — MVC, ActiveRecord, Hotwire/Turbo, jobs, and RSpec.", "8–12 weeks", [
    { title: "Rails Core", nodes: [
      ["MVC, ActiveRecord & Migrations", "Associations, scopes, validations, N+1 includes, concerns, and RESTful routes.", "10 hrs", ["ActiveRecord", "REST Resources", "Scopes"]],
      ["Hotwire, Jobs & Deployment", "Turbo Drive/Frames/Streams, Solid Queue/Cache, authentication, RSpec, and Kamal deploy.", "10 hrs", ["Hotwire / Turbo", "Background Jobs", "RSpec & Kamal"]],
    ]},
  ]),
];
