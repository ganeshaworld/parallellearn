import type { RoadmapItem, RoadmapSection } from "@/types/learningHub";
import { FLAGSHIP_ROADMAPS } from "./detailed/flagshipRoadmaps";
import { EXTRA_DETAILED_ROADMAPS } from "./extraDetailedRoadmaps";
import { ROLE_ROADMAPS } from "./detailed/roleRoadmaps";
import { SKILL_ROADMAPS_A } from "./detailed/skillRoadmapsA";
import { SKILL_AND_PRACTICE_ROADMAPS_B } from "./detailed/skillAndPracticeRoadmapsB";

function buildStandardSections(
  slug: string,
  title: string,
  topics: Array<{
    section: string;
    items: Array<{
      title: string;
      desc: string;
      core?: boolean;
      hours?: string;
      quizSlug?: string;
      subTopics?: string[];
    }>;
  }>
): RoadmapSection[] {
  return topics.map((group, sIdx) => ({
    id: `${slug}-s${sIdx + 1}`,
    title: group.section,
    nodes: group.items.map((item, nIdx) => ({
      id: `${slug}-n${sIdx + 1}-${nIdx + 1}`,
      title: item.title,
      description: item.desc,
      importance: item.core === false ? "recommended" : "core",
      estimatedHours: item.hours ?? "3–5 hrs",
      subTopics: item.subTopics,
      quizSlug: item.quizSlug,
      resources: [
        {
          title: `Search MDN / Official Docs for ${item.title}`,
          url: `https://duckduckgo.com/?q=${encodeURIComponent(`${item.title} ${title} official documentation`)}`,
          type: "docs",
        },
        {
          title: `Free Video Tutorials: ${item.title}`,
          url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${item.title} ${title} tutorial`)}`,
          type: "video",
        },
        {
          title: `Roadmap Reference on roadmap.sh`,
          url: `https://roadmap.sh/${slug}`,
          type: "article",
        },
      ],
    })),
  }));
}

export const DETAILED_ROADMAPS: RoadmapItem[] = [
  {
    slug: "git-github-beginner",
    title: "Git and GitHub Beginner",
    shortDescription:
      "Visual step-by-step beginner guide to learn Git version control, commits, branches, pull requests, and collaboration on GitHub.",
    category: "skill",
    badge: "Popular",
    estimatedWeeks: "2–3 weeks",
    isFeatured: true,
    sections: buildStandardSections("git-github-beginner", "Git and GitHub", [
      {
        section: "1. What is Version Control?",
        items: [
          {
            title: "Why Version Control?",
            desc: "Understand how snapshots let you undo mistakes, track history, and collaborate without `final_v2_REAL.zip` files.",
            hours: "1 hr",
            subTopics: ["Centralized vs Distributed", "Local vs Remote", "Git vs GitHub"],
          },
          {
            title: "Install & Configure Git",
            desc: "Install Git on Windows/Mac/Linux and set your global identity, default branch name (`main`), and editor.",
            hours: "1 hr",
            subTopics: ["git config --global", "Default branch main", "Line endings (CRLF/LF)"],
          },
        ],
      },
      {
        section: "2. Core Daily Commands",
        items: [
          {
            title: "Creating & Tracking Repos",
            desc: "Turn any project folder into a Git repo and learn the 3 areas: Working Directory, Staging Area, and Commit History.",
            hours: "2 hrs",
            subTopics: ["git init", "git status", "git add", "git commit -m", ".gitignore"],
          },
          {
            title: "Inspecting History & Diffs",
            desc: "Read commit history cleanly and see exact line-by-line edits before committing or reverting.",
            hours: "1.5 hrs",
            subTopics: ["git log --oneline", "git diff", "git show", "git restore"],
          },
        ],
      },
      {
        section: "3. Branching & Merging",
        items: [
          {
            title: "Working with Branches",
            desc: "Isolate new features or bug fixes safely away from `main` so your working code stays clean.",
            hours: "2 hrs",
            subTopics: ["git branch", "git switch -c", "Fast-forward merge", "Delete merged branch"],
          },
          {
            title: "Handling Merge Conflicts",
            desc: "Read conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`) calmly, keep the right code, and finish the merge.",
            core: false,
            hours: "1.5 hrs",
            subTopics: ["Conflict markers", "Manual resolution", "git merge --abort"],
          },
        ],
      },
      {
        section: "4. Collaborating on GitHub",
        items: [
          {
            title: "Remotes, Push & Pull",
            desc: "Connect your local repo to GitHub via HTTPS/SSH and sync updates smoothly with your team.",
            hours: "2 hrs",
            subTopics: ["git remote add origin", "git clone", "git push -u", "git pull", "SSH Keys"],
          },
          {
            title: "Pull Requests & Reviews",
            desc: "Fork open-source projects, open clear PRs, address review comments, and merge safely.",
            hours: "2 hrs",
            subTopics: ["Forking a repo", "Opening a PR", "Code Review comments", "GitHub Issues", "README.md"],
          },
        ],
      },
    ]),
  },
  {
    slug: "frontend",
    title: "Frontend Developer",
    shortDescription:
      "Step-by-step guide to becoming a modern frontend developer — HTML, CSS, JavaScript, React, testing, and performance.",
    category: "role",
    badge: "Popular",
    estimatedWeeks: "16–24 weeks",
    isFeatured: true,
    sections: buildStandardSections("frontend", "Frontend", [
      {
        section: "1. Internet & Web Basics",
        items: [
          { title: "How the Internet Works", desc: "HTTP/HTTPS, DNS lookup, TCP/IP, hosting, and how browsers render webpages.", hours: "3 hrs", subTopics: ["HTTP / HTTPS", "DNS & Hosting", "How Browsers Work"] },
          { title: "Semantic HTML", desc: "Forms, accessibility landmarks, SEO meta tags, tables, and clean document structure.", hours: "8 hrs", subTopics: ["Forms & Validation", "Accessibility", "SEO Basics"] },
          { title: "Modern CSS & Layouts", desc: "Box model, Flexbox, CSS Grid, responsive media queries, and Tailwind CSS.", hours: "15 hrs", subTopics: ["Flexbox", "CSS Grid", "Responsive Design", "Tailwind CSS"] },
        ],
      },
      {
        section: "2. JavaScript & Tooling",
        items: [
          { title: "JavaScript Fundamentals", desc: "Variables, closures, promises, async/await, Fetch API, and DOM manipulation.", hours: "20 hrs", subTopics: ["DOM Manipulation", "Fetch API", "Closures & Async"] },
          { title: "Git & GitHub", desc: "Commits, branches, pull requests, resolving merge conflicts, and open-source workflow.", hours: "5 hrs", subTopics: ["Branches & Merges", "Pull Requests", "Git Workflows"] },
          { title: "Package Managers & Build Tools", desc: "npm/pnpm, Vite, bundling, linting, and formatting with ESLint/Prettier.", hours: "5 hrs", subTopics: ["npm / pnpm", "Vite", "ESLint & Prettier"] },
        ],
      },
      {
        section: "3. Frameworks & Type Safety",
        items: [
          { title: "TypeScript Essentials", desc: "Types, interfaces, generics, union narrowing, and strict compiler checks.", hours: "12 hrs", subTopics: ["Interfaces & Types", "Generics", "Strict Mode"] },
          { title: "React & Next.js App Router", desc: "Components, hooks, server vs client components, routing, and data fetching.", hours: "25 hrs", subTopics: ["Hooks", "Server Components", "App Router"] },
          { title: "State Management & Forms", desc: "React Context, Zustand, TanStack Query, and schema validation with Zod.", hours: "10 hrs", subTopics: ["Context / Zustand", "TanStack Query", "Zod Validation"] },
        ],
      },
      {
        section: "4. Quality, Performance & Deployment",
        items: [
          { title: "Web Accessibility (a11y)", desc: "Keyboard navigation, ARIA labels, contrast ratios, and screen-reader testing.", core: false, hours: "5 hrs" },
          { title: "Testing (Vitest & Playwright)", desc: "Unit tests for logic, component tests, and end-to-end user flow tests.", core: false, hours: "10 hrs" },
          { title: "Core Web Vitals & Deploy", desc: "LCP, CLS, lazy loading, image optimization, and free deployment on Vercel.", hours: "6 hrs" },
        ],
      },
    ]),
  },
  {
    slug: "backend",
    title: "Backend Developer",
    shortDescription:
      "Learn server-side development, relational & NoSQL databases, API design, authentication, caching, and system scaling.",
    category: "role",
    badge: "Popular",
    estimatedWeeks: "18–26 weeks",
    isFeatured: true,
    sections: buildStandardSections("backend", "Backend", [
      {
        section: "1. Core Language & OS",
        items: [
          { title: "Backend Language Mastery", desc: "Pick Node.js/TypeScript, Python, Go, or Java and master async I/O and error handling.", hours: "25 hrs" },
          { title: "Linux & Terminal Basics", desc: "Shell navigation, permissions, systemd services, logs, SSH, and curl.", hours: "8 hrs" },
          { title: "Git & Version Control", desc: "Branching strategies, tagging releases, and code reviews.", hours: "5 hrs" },
        ],
      },
      {
        section: "2. Databases & Data Modeling",
        items: [
          { title: "Relational Databases (PostgreSQL)", desc: "Schema design, normalization, joins, transactions, ACID, and EXPLAIN plans.", hours: "20 hrs" },
          { title: "NoSQL & Caching (Redis / MongoDB)", desc: "Key-value caching, TTL, rate limiting, and document modeling trade-offs.", core: false, hours: "10 hrs" },
        ],
      },
      {
        section: "3. APIs, Auth & Security",
        items: [
          { title: "REST API Design", desc: "Status codes, pagination, idempotency, OpenAPI specs, and versioning.", hours: "10 hrs" },
          { title: "Authentication & Authorization", desc: "Sessions, JWTs, OAuth2, RBAC, password hashing (Argon2/bcrypt), and RLS.", hours: "12 hrs" },
          { title: "API Security Best Practices", desc: "CORS, CSRF, SQL injection prevention, rate limiting, and secret management.", hours: "6 hrs" },
        ],
      },
      {
        section: "4. Architecture & Operations",
        items: [
          { title: "Docker & CI/CD Pipelines", desc: "Containerize apps, automate tests, and ship safely via GitHub Actions.", hours: "12 hrs" },
          { title: "Queues, Webhooks & Observability", desc: "Background jobs, retries, structured logging, metrics, and health checks.", core: false, hours: "10 hrs" },
        ],
      },
    ]),
  },
  {
    slug: "full-stack",
    title: "Full Stack Developer",
    shortDescription:
      "End-to-end roadmap combining modern frontend UI, backend APIs, PostgreSQL databases, authentication, and cloud deployment.",
    category: "role",
    badge: "Popular",
    estimatedWeeks: "20–28 weeks",
    isFeatured: true,
    sections: buildStandardSections("full-stack", "Full Stack", [
      {
        section: "1. Web & Frontend Core",
        items: [
          { title: "HTML, CSS & Responsive UI", desc: "Mobile-first layouts, Tailwind CSS, forms, and accessibility basics.", hours: "16 hrs" },
          { title: "JavaScript, TypeScript & React", desc: "Interactive state, hooks, API fetching, and Next.js App Router.", hours: "30 hrs" },
        ],
      },
      {
        section: "2. Backend & Database",
        items: [
          { title: "API Routes & Validation", desc: "REST endpoints, Server Actions, Zod validation, and error handling.", hours: "12 hrs" },
          { title: "PostgreSQL & Supabase Auth", desc: "Tables, indexes, Row Level Security (RLS), and session cookies.", hours: "16 hrs" },
        ],
      },
      {
        section: "3. Ship & Scale",
        items: [
          { title: "Git, CI/CD & Vercel Hosting", desc: "Preview deployments, environment variables, and free-tier scaling.", hours: "6 hrs" },
          { title: "Caching, Monitoring & Testing", desc: "Error tracking, Lighthouse performance, and smoke tests.", core: false, hours: "8 hrs" },
        ],
      },
    ]),
  },
  {
    slug: "ai-engineer",
    title: "AI Engineer",
    shortDescription:
      "Practical roadmap for building LLM-powered apps, RAG pipelines, prompt & context engineering, AI agents, and evaluations.",
    category: "role",
    badge: "New",
    estimatedWeeks: "12–18 weeks",
    isFeatured: true,
    sections: buildStandardSections("ai-engineer", "AI Engineer", [
      {
        section: "1. LLM Foundations",
        items: [
          { title: "How LLMs Work", desc: "Tokens, embeddings, attention, context windows, temperature, and latency trade-offs.", hours: "6 hrs" },
          { title: "Prompt & Context Engineering", desc: "System instructions, few-shot examples, structured JSON outputs, and grounding.", hours: "8 hrs" },
          { title: "AI SDKs & API Adapters", desc: "Provider abstractions (Gemini, OpenAI, open models), retries, streaming, and fallbacks.", hours: "8 hrs" },
        ],
      },
      {
        section: "2. RAG & Vector Search",
        items: [
          { title: "Embeddings & Vector Databases", desc: "Chunking strategies, cosine similarity, pgvector, hybrid keyword + semantic search.", hours: "12 hrs" },
          { title: "AI Agents & Tool Calling", desc: "Function schemas, multi-step planning, sandboxing, and human-in-the-loop approvals.", hours: "12 hrs" },
        ],
      },
      {
        section: "3. Safety, Evals & Observability",
        items: [
          { title: "LLM-as-a-Judge & Evals", desc: "Golden datasets, regression tests, hallucination checks, and cost tracking.", hours: "8 hrs" },
          { title: "AI Safety & Red Teaming", desc: "Prompt injection defenses, PII redaction, and output schema enforcement.", core: false, hours: "6 hrs" },
        ],
      },
    ]),
  },
  {
    slug: "devops",
    title: "DevOps Engineer",
    shortDescription:
      "Linux, networking, Git, CI/CD, Docker, Kubernetes, Terraform, cloud infrastructure, and observability.",
    category: "role",
    estimatedWeeks: "18–24 weeks",
    sections: buildStandardSections("devops", "DevOps", [
      {
        section: "1. Operating Systems & Networking",
        items: [
          { title: "Linux Server Administration", desc: "Filesystems, users, permissions, systemd, cron, SSH, and shell scripting.", hours: "16 hrs" },
          { title: "Networking & Security", desc: "DNS, HTTP/TLS, firewalls, reverse proxies (Nginx/Caddy), and load balancers.", hours: "12 hrs" },
        ],
      },
      {
        section: "2. Containers & Automation",
        items: [
          { title: "Docker & Compose", desc: "Multi-stage Dockerfiles, volumes, container networking, and image hardening.", hours: "12 hrs" },
          { title: "CI/CD with GitHub Actions", desc: "Automated lint, test, build, container push, and zero-downtime rollout.", hours: "10 hrs" },
          { title: "Kubernetes & Terraform", desc: "Pods, Services, Deployments, Helm, and Infrastructure as Code state.", core: false, hours: "20 hrs" },
        ],
      },
    ]),
  },
  {
    slug: "system-design",
    title: "System Design",
    shortDescription:
      "Learn how scalable systems work — from a single server and database to caching, queues, sharding, and global CDNs.",
    category: "skill",
    badge: "Popular",
    estimatedWeeks: "8–12 weeks",
    isFeatured: true,
    sections: buildStandardSections("system-design", "System Design", [
      {
        section: "1. Core Building Blocks",
        items: [
          { title: "Scalability & Latency Numbers", desc: "Vertical vs horizontal scaling, throughput, P95/P99 latency, and capacity estimates.", hours: "5 hrs" },
          { title: "Load Balancers & CDNs", desc: "L4 vs L7 routing, health checks, edge caching, and TLS termination.", hours: "5 hrs" },
          { title: "Caching Strategies", desc: "Cache-aside, write-through, TTL invalidation, and thundering herd protection.", hours: "6 hrs" },
        ],
      },
      {
        section: "2. Data & Async Architecture",
        items: [
          { title: "Replication & Sharding", desc: "Read replicas, partitioning keys, consistent hashing, and CAP trade-offs.", hours: "8 hrs" },
          { title: "Message Queues & Pub/Sub", desc: "Decoupling slow work, dead-letter queues, backpressure, and idempotent consumers.", hours: "6 hrs" },
        ],
      },
    ]),
  },
  {
    slug: "class-10-maths",
    title: "Class 10 Maths (Boards Mastery)",
    shortDescription:
      "ParallelLearn academic roadmap aligned with CBSE/State Board chapters — linked directly to instant practice quizzes.",
    category: "academic",
    badge: "Quiz Linked",
    estimatedWeeks: "12 weeks",
    isFeatured: true,
    sections: buildStandardSections("class-10-maths", "Class 10 Maths", [
      {
        section: "1. Algebra Core",
        items: [
          {
            title: "Quadratic Equations",
            desc: "Standard form, factorization, discriminant & nature of roots, quadratic formula, and word problems.",
            hours: "8 hrs",
            quizSlug: "quadratic-equations-demo",
            subTopics: ["Factorization", "Discriminant (D)", "Quadratic Formula", "Word Problems"],
          },
          {
            title: "Pair of Linear Equations",
            desc: "Graphical representation, consistency conditions, substitution method, and elimination method.",
            hours: "7 hrs",
            quizSlug: "linear-equations-demo",
            subTopics: ["Substitution", "Elimination", "Consistency Ratios", "Graphs"],
          },
          {
            title: "Arithmetic Progressions",
            desc: "nth term formula, sum of first n terms, and real-world sequence problems.",
            hours: "6 hrs",
            subTopics: ["nth Term (an)", "Sum (Sn)", "Applied Problems"],
          },
        ],
      },
      {
        section: "2. Trigonometry & Geometry",
        items: [
          { title: "Introduction to Trigonometry", desc: "Trig ratios, standard angles (0°–90°), and fundamental identities.", hours: "8 hrs" },
          { title: "Applications of Trigonometry", desc: "Heights and distances with angle of elevation and depression.", hours: "5 hrs" },
          { title: "Triangles & Coordinate Geometry", desc: "Similarity criteria, distance formula, and section formula.", hours: "10 hrs" },
        ],
      },
      {
        section: "3. Mensuration, Stats & Probability",
        items: [
          { title: "Surface Areas & Volumes", desc: "Combinations of cones, cylinders, spheres, and hemispheres.", hours: "7 hrs" },
          { title: "Statistics & Probability", desc: "Mean, median, mode of grouped data, and classical probability.", hours: "6 hrs" },
        ],
      },
    ]),
  },
];

const FLAGSHIP_SLUGS = new Set(FLAGSHIP_ROADMAPS.map((r) => r.slug));

export const ALL_ROADMAPS: RoadmapItem[] = [
  ...FLAGSHIP_ROADMAPS,
  ...[
    ...DETAILED_ROADMAPS,
    ...EXTRA_DETAILED_ROADMAPS,
    ...ROLE_ROADMAPS,
    ...SKILL_ROADMAPS_A,
    ...SKILL_AND_PRACTICE_ROADMAPS_B,
  ].filter((r) => !FLAGSHIP_SLUGS.has(r.slug)),
];

export function findRoadmapBySlug(slug: string): RoadmapItem | undefined {
  return ALL_ROADMAPS.find((r) => r.slug === slug);
}

export function getRoadmapCounts() {
  return {
    total: ALL_ROADMAPS.length,
    role: ALL_ROADMAPS.filter((r) => r.category === "role").length,
    skill: ALL_ROADMAPS.filter((r) => r.category === "skill").length,
    bestPractice: ALL_ROADMAPS.filter((r) => r.category === "best-practice").length,
    academic: ALL_ROADMAPS.filter((r) => r.category === "academic").length,
  };
}
