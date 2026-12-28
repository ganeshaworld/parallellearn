import type { RoadmapItem, RoadmapSection } from "@/types/learningHub";

type NodeInput = {
  title: string;
  desc: string;
  core?: boolean;
  hours?: string;
  quizSlug?: string;
  subTopics: string[];
};

function makeSections(
  slug: string,
  title: string,
  groups: Array<{ section: string; items: NodeInput[] }>
): RoadmapSection[] {
  return groups.map((group, sIdx) => ({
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
          title: `Official Docs & Guides for ${item.title}`,
          url: `https://duckduckgo.com/?q=${encodeURIComponent(`${item.title} ${title} official documentation`)}`,
          type: "docs",
        },
        {
          title: `Video Tutorials: ${item.title}`,
          url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${item.title} ${title} tutorial`)}`,
          type: "video",
        },
        {
          title: `Reference on roadmap.sh`,
          url: `https://roadmap.sh/${slug}`,
          type: "article",
        },
      ],
    })),
  }));
}

export const EXTRA_DETAILED_ROADMAPS: RoadmapItem[] = [
  {
    slug: "nodejs",
    title: "Node.js",
    shortDescription:
      "Step-by-step roadmap to master server-side JavaScript — event loop, modules, APIs, databases, auth, testing, streams, and production deployment.",
    category: "skill",
    badge: "Popular",
    estimatedWeeks: "10–14 weeks",
    isFeatured: true,
    sections: makeSections("nodejs", "Node.js", [
      {
        section: "1. Introduction & Runtime Basics",
        items: [
          {
            title: "How Node.js Works",
            desc: "Understand the V8 engine, libuv, single-threaded Event Loop, non-blocking I/O, and why Node excels at I/O-heavy workloads.",
            hours: "4 hrs",
            subTopics: ["V8 Engine", "Event Loop Phases", "libuv Thread Pool", "Global Objects"],
          },
          {
            title: "Modules & Package Management",
            desc: "Switch cleanly between CommonJS and ES Modules, configure package.json scripts, semver ranges, and lockfiles.",
            hours: "4 hrs",
            subTopics: ["ESM vs CommonJS", "npm / pnpm", "package.json & Scripts", "npx & CLI Tools"],
          },
        ],
      },
      {
        section: "2. Asynchronous Programming & Core APIs",
        items: [
          {
            title: "Async Patterns & Error Handling",
            desc: "Master callbacks, Promises, async/await, Promise.allSettled, unhandled rejections, and structured error classes.",
            hours: "6 hrs",
            subTopics: ["Promises", "async / await", "AbortController", "Error-First Callbacks"],
          },
          {
            title: "File System, Streams & Buffers",
            desc: "Read/write files safely, process large payloads efficiently with readable/writable/transform streams, and manage binary Buffers.",
            hours: "6 hrs",
            subTopics: ["node:fs/promises", "node:path", "Streams & Piping", "Buffers", "EventEmitter"],
          },
        ],
      },
      {
        section: "3. Building Web Servers & APIs",
        items: [
          {
            title: "HTTP Module & Frameworks",
            desc: "Build clean REST APIs with Express, Fastify, or Hono — middleware chains, routing, CORS, and input validation with Zod.",
            hours: "10 hrs",
            subTopics: ["node:http", "Express.js", "Fastify / Hono", "Middleware", "Zod Validation"],
          },
          {
            title: "Databases & ORMs",
            desc: "Connect PostgreSQL, MongoDB, or Redis using pooled connections, migrations, transactions, and safe parameterized queries.",
            hours: "10 hrs",
            subTopics: ["PostgreSQL (pg)", "Prisma / Drizzle", "Redis Caching", "MongoDB"],
          },
          {
            title: "Authentication & API Security",
            desc: "Secure endpoints using Argon2/bcrypt hashing, HTTP-only sessions, JWT rotation, Helmet headers, and rate limiting.",
            hours: "8 hrs",
            subTopics: ["JWT & Sessions", "OAuth 2.0", "Rate Limiting", "Helmet & CORS", "Env Secrets"],
          },
        ],
      },
      {
        section: "4. Testing, Performance & Observability",
        items: [
          {
            title: "Unit & Integration Testing",
            desc: "Write fast automated tests using the built-in Node test runner or Vitest and test HTTP routes end to end with Supertest.",
            core: false,
            hours: "6 hrs",
            subTopics: ["node:test", "Vitest / Jest", "Supertest", "Mocking & Fixtures"],
          },
          {
            title: "Worker Threads & Scaling",
            desc: "Offload CPU-heavy tasks to Worker Threads or Cluster processes and handle graceful SIGTERM shutdowns.",
            core: false,
            hours: "5 hrs",
            subTopics: ["Worker Threads", "Child Processes", "Graceful Shutdown", "Heap Profiling"],
          },
          {
            title: "Logging, Tracing & Deployment",
            desc: "Ship structured JSON logs with Pino, monitor uptime/memory, containerize with Docker, and deploy on free/cloud tiers.",
            hours: "6 hrs",
            subTopics: ["Pino / Winston", "Health Checks", "Dockerfiles", "Process Managers (PM2)"],
          },
        ],
      },
    ]),
  },
  {
    slug: "python",
    title: "Python",
    shortDescription:
      "Learn Python from basic syntax and data structures through OOP, virtual environments, FastAPI/Django, testing, and data/AI tooling.",
    category: "skill",
    badge: "Popular",
    estimatedWeeks: "10–14 weeks",
    isFeatured: true,
    sections: makeSections("python", "Python", [
      {
        section: "1. Core Syntax & Data Structures",
        items: [
          {
            title: "Python Basics & Control Flow",
            desc: "Variables, types, conditionals, loops, functions, f-strings, and clean PEP 8 style.",
            hours: "6 hrs",
            subTopics: ["Variables & Types", "Conditionals & Loops", "Functions & *args", "Type Hints"],
          },
          {
            title: "Built-in Collections & Comprehensions",
            desc: "Choose the right structure for speed and clarity: lists, tuples, sets, dicts, slicing, and comprehensions.",
            hours: "6 hrs",
            subTopics: ["Lists & Tuples", "Dicts & Sets", "Comprehensions", "Sorting & Lambdas"],
          },
        ],
      },
      {
        section: "2. Intermediate Python & Tooling",
        items: [
          {
            title: "OOP, Decorators & Generators",
            desc: "Classes, dataclasses, dunder methods, super()/MRO, decorators, context managers, and lazy iterators.",
            hours: "8 hrs",
            subTopics: ["Classes & Dataclasses", "Decorators", "Generators (yield)", "with Context Managers"],
          },
          {
            title: "Environments & Packaging",
            desc: "Isolate dependencies cleanly using uv/venv/pip and manage modern pyproject.toml configs.",
            hours: "4 hrs",
            subTopics: ["venv / uv", "pip & lockfiles", "pyproject.toml", "Ruff Formatting"],
          },
        ],
      },
      {
        section: "3. Web APIs, Testing & Concurrency",
        items: [
          {
            title: "FastAPI / Django & Pydantic",
            desc: "Build typed REST APIs, validate inputs automatically, generate OpenAPI docs, and connect PostgreSQL.",
            hours: "12 hrs",
            subTopics: ["FastAPI", "Pydantic Models", "SQLAlchemy", "Django Basics"],
          },
          {
            title: "Asyncio & Automated Testing",
            desc: "Handle concurrent I/O with async/await and protect code quality using pytest fixtures and mocks.",
            core: false,
            hours: "6 hrs",
            subTopics: ["asyncio", "pytest", "Fixtures & Mocking", "Coverage"],
          },
        ],
      },
    ]),
  },
  {
    slug: "javascript",
    title: "JavaScript",
    shortDescription:
      "Master modern ES2025+ JavaScript — scope, closures, prototypes, DOM, event loop, Fetch API, modules, and clean patterns.",
    category: "skill",
    badge: "Popular",
    estimatedWeeks: "8–12 weeks",
    sections: makeSections("javascript", "JavaScript", [
      {
        section: "1. Language Core",
        items: [
          {
            title: "Values, Types & Control Flow",
            desc: "Primitives vs references, strict equality (===), coercion pitfalls, loops, and truthy/falsy rules.",
            hours: "5 hrs",
            subTopics: ["let / const", "Data Types", "=== vs ==", "Truthy & Falsy"],
          },
          {
            title: "Functions, Scope & Closures",
            desc: "Lexical scope, hoisting, arrow functions, `this` binding, destructuring, and practical closures.",
            hours: "8 hrs",
            subTopics: ["Closures", "Arrow Functions", "this Binding", "Spread / Rest"],
          },
        ],
      },
      {
        section: "2. Browser, DOM & Async",
        items: [
          {
            title: "DOM Manipulation & Events",
            desc: "Select nodes, update UI safely, delegate click/input events, and persist small state in localStorage.",
            hours: "8 hrs",
            subTopics: ["querySelector", "Event Delegation", "Forms API", "localStorage"],
          },
          {
            title: "Event Loop, Promises & Fetch",
            desc: "Understand microtasks vs macrotasks, async/await, error handling, and JSON REST requests.",
            hours: "8 hrs",
            subTopics: ["Microtask Queue", "Promises", "async / await", "Fetch API"],
          },
        ],
      },
      {
        section: "3. Modern Tooling & Quality",
        items: [
          {
            title: "ES Modules, Classes & Debugging",
            desc: "Split code into imports/exports, inspect memory/network in DevTools, and prepare for TypeScript.",
            hours: "6 hrs",
            subTopics: ["import / export", "Array Methods", "Browser DevTools", "Error Handling"],
          },
        ],
      },
    ]),
  },
  {
    slug: "typescript",
    title: "TypeScript",
    shortDescription:
      "Add rock-solid static typing to JavaScript apps — type narrowing, generics, utility types, React typing, and strict tsconfig.",
    category: "skill",
    estimatedWeeks: "4–6 weeks",
    sections: makeSections("typescript", "TypeScript", [
      {
        section: "1. Type System Essentials",
        items: [
          {
            title: "Primitives, Objects & Unions",
            desc: "Infer types automatically, model optional properties, discriminated unions, and avoid `any`.",
            hours: "5 hrs",
            subTopics: ["interface vs type", "Union & Intersection", "unknown vs any", "Literal Types"],
          },
          {
            title: "Narrowing & Functions",
            desc: "Use typeof, instanceof, `in`, and custom type guards to make runtime checks type-safe.",
            hours: "4 hrs",
            subTopics: ["Type Guards", "Exhaustive switch", "Overloads", "Strict Null Checks"],
          },
        ],
      },
      {
        section: "2. Reusable & Advanced Types",
        items: [
          {
            title: "Generics & Utility Types",
            desc: "Write flexible functions/hooks using generics, `Partial`, `Pick`, `Omit`, `Record`, and `ReturnType`.",
            hours: "6 hrs",
            subTopics: ["Generics <T>", "keyof & typeof", "Pick / Omit / Partial", "Zod Inference"],
          },
          {
            title: "Configuring tsconfig & Tooling",
            desc: "Enable strict mode, path aliases, moduleResolution, and type-only imports across Next.js/Node.",
            core: false,
            hours: "3 hrs",
            subTopics: ["strict: true", "Path Aliases", "Declaration Files (.d.ts)"],
          },
        ],
      },
    ]),
  },
  {
    slug: "react",
    title: "React",
    shortDescription:
      "Build fast, maintainable user interfaces with React components, hooks, rendering optimization, routing, and forms.",
    category: "skill",
    badge: "Popular",
    estimatedWeeks: "8–10 weeks",
    sections: makeSections("react", "React", [
      {
        section: "1. Components & Core Hooks",
        items: [
          {
            title: "JSX, Props & State",
            desc: "Think in reusable components, lift state cleanly, render lists with stable keys, and handle events.",
            hours: "8 hrs",
            subTopics: ["Components & Props", "useState", "Conditional Rendering", "List Keys"],
          },
          {
            title: "Effects, Refs & Custom Hooks",
            desc: "Sync external systems with useEffect properly, avoid stale closures, and extract reusable logic.",
            hours: "8 hrs",
            subTopics: ["useEffect Cleanup", "useRef", "Custom Hooks", "useReducer"],
          },
        ],
      },
      {
        section: "2. Data, State & Performance",
        items: [
          {
            title: "Context, Zustand & TanStack Query",
            desc: "Separate client UI state from cached server state for effortless loading, retries, and optimistic updates.",
            hours: "8 hrs",
            subTopics: ["Context API", "Zustand", "TanStack Query", "React Hook Form + Zod"],
          },
          {
            title: "Rendering & Testing",
            desc: "Profile re-renders, use Error Boundaries & Suspense, and test user behavior with Testing Library.",
            core: false,
            hours: "6 hrs",
            subTopics: ["useMemo / useCallback", "Suspense", "Error Boundaries", "Vitest + RTL"],
          },
        ],
      },
    ]),
  },
  {
    slug: "sql",
    title: "SQL",
    shortDescription:
      "Query and design relational databases confidently — filtering, joins, aggregations, CTEs, window functions, and indexes.",
    category: "skill",
    badge: "Popular",
    estimatedWeeks: "4–6 weeks",
    sections: makeSections("sql", "SQL", [
      {
        section: "1. Querying Basics",
        items: [
          {
            title: "SELECT, Filtering & Sorting",
            desc: "Retrieve exact slices using WHERE, AND/OR, IN, BETWEEN, LIKE, NULL handling, and ORDER BY/LIMIT.",
            hours: "4 hrs",
            subTopics: ["SELECT & WHERE", "IS NULL", "ORDER BY & LIMIT", "DISTINCT"],
          },
          {
            title: "Joins & Aggregations",
            desc: "Combine related tables cleanly and compute metrics with GROUP BY, HAVING, COUNT, SUM, and AVG.",
            hours: "6 hrs",
            subTopics: ["INNER / LEFT JOIN", "GROUP BY & HAVING", "Foreign Keys", "UNION"],
          },
        ],
      },
      {
        section: "2. Intermediate Analytics & Design",
        items: [
          {
            title: "Subqueries, CTEs & Window Functions",
            desc: "Write readable multi-step queries with WITH CTEs and calculate rankings/running totals with OVER().",
            hours: "7 hrs",
            subTopics: ["CTEs (WITH)", "ROW_NUMBER / RANK", "LAG / LEAD", "CASE WHEN"],
          },
          {
            title: "Indexes, Transactions & Safety",
            desc: "Ensure atomic writes with BEGIN/COMMIT, prevent slow full-table scans, and inspect EXPLAIN plans.",
            hours: "5 hrs",
            subTopics: ["B-Tree Indexes", "ACID Transactions", "EXPLAIN ANALYZE", "Constraints"],
          },
        ],
      },
    ]),
  },
  {
    slug: "docker",
    title: "Docker",
    shortDescription:
      "Package apps consistently from laptop to production using images, multi-stage Dockerfiles, volumes, networks, and Compose.",
    category: "skill",
    estimatedWeeks: "3–4 weeks",
    sections: makeSections("docker", "Docker", [
      {
        section: "1. Containers & Images",
        items: [
          {
            title: "Container Basics & CLI",
            desc: "Understand images vs containers, port mapping, environment variables, logs, and interactive shells.",
            hours: "4 hrs",
            subTopics: ["docker run / ps", "docker logs / exec", "Port Mapping", "Image Tags"],
          },
          {
            title: "Writing Clean Dockerfiles",
            desc: "Optimize layer caching, use `.dockerignore`, multi-stage builds, and run as a non-root user.",
            hours: "5 hrs",
            subTopics: ["Layer Caching", "Multi-stage Builds", ".dockerignore", "Non-root USER"],
          },
        ],
      },
      {
        section: "2. Multi-Service Stacks",
        items: [
          {
            title: "Docker Compose, Volumes & Networks",
            desc: "Run app + PostgreSQL + Redis together locally with persistent volumes and isolated bridge networks.",
            hours: "5 hrs",
            subTopics: ["compose.yaml", "Named Volumes", "Healthchecks", "Bridge Networks"],
          },
        ],
      },
    ]),
  },
  {
    slug: "datastructures-and-algorithms",
    title: "Data Structures & Algorithms",
    shortDescription:
      "Structured prep roadmap for coding interviews and strong CS fundamentals — Big-O, core structures, trees, graphs, and DP.",
    category: "skill",
    badge: "Popular",
    estimatedWeeks: "12–16 weeks",
    sections: makeSections("datastructures-and-algorithms", "DSA", [
      {
        section: "1. Complexity & Linear Structures",
        items: [
          {
            title: "Time & Space Complexity (Big-O)",
            desc: "Estimate runtime growth and memory trade-offs before writing code.",
            hours: "3 hrs",
            subTopics: ["O(1) to O(n!)", "Amortized Time", "Recursion Stack Space"],
          },
          {
            title: "Arrays, Strings & Hash Maps",
            desc: "Solve the highest-frequency interview problems using two pointers, sliding window, and prefix sums.",
            hours: "12 hrs",
            subTopics: ["Two Pointers", "Sliding Window", "Prefix Sums", "Hash Maps & Sets"],
          },
          {
            title: "Stacks, Queues & Linked Lists",
            desc: "Pointer manipulation, monotonic stacks, BFS queues, and LRU cache intuition.",
            hours: "8 hrs",
            subTopics: ["Fast & Slow Pointers", "Monotonic Stack", "Deque"],
          },
        ],
      },
      {
        section: "2. Trees, Graphs & Optimization",
        items: [
          {
            title: "Binary Search, Trees & Heaps",
            desc: "Divide-and-conquer search, DFS/BFS traversals, BST invariants, and top-K priority queues.",
            hours: "14 hrs",
            subTopics: ["Binary Search", "DFS & BFS", "BST Validation", "Min/Max Heaps"],
          },
          {
            title: "Graphs & Dynamic Programming",
            desc: "Topological sort, shortest paths (Dijkstra), Union-Find, memoization, and bottom-up DP tables.",
            core: false,
            hours: "16 hrs",
            subTopics: ["Topo Sort", "Dijkstra", "Union-Find", "1D & 2D DP"],
          },
        ],
      },
    ]),
  },
];
