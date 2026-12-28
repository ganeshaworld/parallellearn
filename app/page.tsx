import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Map,
  Bot,
  GraduationCap,
  FolderKanban,
  BookOpenText,
  Activity,
  GitBranch,
  Award,
  Flame,
  HeartHandshake,
  Compass,
  FileBadge2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HomeRoadmapPicker } from "@/components/HomeRoadmapPicker";
import { HomeStudyPlanWidget } from "@/components/HomeStudyPlanWidget";
import { HomePersonaSelector } from "@/components/HomePersonaSelector";
import { ALL_ROADMAPS } from "@/lib/roadmapsData";

const FACILITIES = [
  {
    href: "/roadmaps",
    title: "Visual Flowcharts & Roadmaps",
    cta: "Open Roadmaps",
    desc: `${ALL_ROADMAPS.length} role, skill, exam & custom roadmaps with dot-grid spine flowcharts, branching sub-topics, checklist toggle, and slide-over resources.`,
    icon: Map,
    badge: `${ALL_ROADMAPS.length} Tracks`,
  },
  {
    href: "/tracker",
    title: "Unified Progress Tracker",
    cta: "Open Tracker",
    desc: "Daily streaks, 7-day activity chart, weekly goals, study session logger, active roadmap resume, JSON backup/restore, and WhatsApp progress share.",
    icon: Activity,
    badge: "Live Sync",
  },
  {
    href: "/projects",
    title: "Guided Portfolio Projects",
    cta: "Browse Projects",
    desc: "Connected Beginner → Intermediate → Advanced build path with full problem briefs, architecture hints, checkable milestones, rubric, and GitHub URLs.",
    icon: FolderKanban,
    badge: "8 Briefs",
  },
  {
    href: "/tutor",
    title: "Free AI Tutor",
    cta: "Ask AI Tutor",
    desc: "Ask doubts, generate custom 7-day study plans, practice interview prompts, and drill weak topics using free built-in mode or optional Gemini API key.",
    icon: Bot,
    badge: "Free Tier",
  },
  {
    href: "/courses",
    title: "Courses & Lesson Packs",
    cta: "Explore Courses",
    desc: "Structured video courses (System Design, Linux, LLMs) and hands-on lesson packs with interactive syllabus drawers and module completion bars.",
    icon: GraduationCap,
    badge: "9 Courses",
  },
  {
    href: "/guides",
    title: "Guides, Interviews & Checklists",
    cta: "Read Guides",
    desc: "Concise engineering guides, expandable interview Q&A flashcards, and interactive best-practice checklists saved automatically.",
    icon: BookOpenText,
    badge: "Q&A + Lists",
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1">
        {/* Hero — Primary Focus: Roadmaps, Study Plan & Tracking */}
        <section className="pl-roadmap-canvas border-b border-slate-200">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-18">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-slate-900 bg-yellow-200 px-3.5 py-1 text-xs font-extrabold text-slate-950 shadow-[0_2px_0_#0f172a]">
                <GitBranch className="h-3.5 w-3.5" />
                Visual Roadmaps · 7-Day Study Plans · Live Progress Tracking
              </span>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
                Choose Your Roadmap. Follow a Clear{" "}
                <span className="underline decoration-yellow-300 decoration-[6px] underline-offset-4">
                  Study Plan
                </span>
                . Track Mastery.
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                Everything students, working professionals, and career break returners need in one 100% free platform — interactive flowchart roadmaps, weekly study plans, portfolio projects, world-class certifications, AI Tutor, and a printable Proof Portfolio.
              </p>

              <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <Link href="/roadmaps" className="pl-btn-primary px-6 py-3 text-base">
                  <Map className="h-4.5 w-4.5" />
                  Select a Roadmap
                  <ArrowRight className="h-4.5 w-4.5" />
                </Link>
                <Link href="/tracker" className="pl-btn-secondary px-6 py-3 text-base">
                  <Activity className="h-4.5 w-4.5 text-indigo-600" />
                  Open My Tracker
                </Link>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  {ALL_ROADMAPS.length} Interactive Roadmaps
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Free AI Tutor &amp; Study Plans
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Daily Streaks &amp; Backup
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  1-Page Proof Portfolio
                </span>
              </div>
            </div>

            {/* Compact 3-Step Visual Journey Strip */}
            <div className="mx-auto mt-10 grid max-w-4xl gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
              {[
                { step: "1", title: "Pick a Roadmap", sub: "Role, skill, or exam flowchart", href: "/roadmaps", bg: "bg-yellow-200 border-slate-900" },
                { step: "2", title: "Follow Study Plan", sub: "Daily topics, videos & AI Tutor", href: "/tutor", bg: "bg-white border-slate-900" },
                { step: "3", title: "Track & Share", sub: "Streaks, quizzes & WhatsApp report", href: "/tracker", bg: "bg-emerald-100 border-emerald-800" },
              ].map((item, idx) => (
                <div key={item.step} className="contents">
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3 shadow-[0_2px_0_#0f172a] transition hover:-translate-y-0.5 ${item.bg}`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-xs font-extrabold text-yellow-300">
                      {item.step}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-slate-900">{item.title}</p>
                      <p className="text-[11px] font-medium text-slate-700 truncate">{item.sub}</p>
                    </div>
                  </Link>
                  {idx < 2 && (
                    <div className="hidden h-0.5 w-6 border-t-2 border-dashed border-slate-700 md:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* High-Demand 5–10 Year Flagship Mastery Tracks */}
        <section className="border-b border-slate-200 bg-slate-900 text-white">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="inline-flex items-center gap-1.5 rounded-md bg-yellow-300 px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-950">
                  <Flame className="h-3 w-3" />
                  Highest Demand · Next 5–10 Years
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Industry-Ready Flagship Masterpaths
                </h2>
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                  Deep Beginner → Advanced → Production roadmaps with capstone projects and world-class certifications.
                </p>
              </div>
              <Link
                href="/certifications"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-slate-900 hover:bg-yellow-200"
              >
                <Award className="h-4 w-4 text-indigo-600" />
                Certifications Guide →
              </Link>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { slug: "python", title: "Python", sub: "Basics → Async, FastAPI & AI" },
                { slug: "sql", title: "SQL", sub: "Queries → Indexing & Warehouses" },
                { slug: "data-analyst", title: "Data Analyst", sub: "Excel, SQL, Python, BI & A/B" },
                { slug: "ai-engineer", title: "AI Engineer", sub: "LLMs, Hybrid RAG, Evals & Ops" },
                { slug: "ai-agents", title: "AI Agents", sub: "MCP, Memory, Multi-Agent & Safety" },
              ].map((t) => (
                <Link
                  key={t.slug}
                  href={`/roadmaps/${t.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-slate-700 bg-slate-800/90 p-4 transition hover:-translate-y-0.5 hover:border-yellow-300 hover:bg-slate-800"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-yellow-300">
                      Full Masterpath
                    </span>
                    <h3 className="mt-1 text-base font-extrabold text-white group-hover:text-yellow-300">
                      {t.title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-snug text-slate-300">
                      {t.sub}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-indigo-300 group-hover:text-yellow-300">
                    Open Track →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Tailored Persona Selector (Student / Working Pro / Career Returner / Institute) */}
        <HomePersonaSelector />

        {/* STEP 1: Interactive Roadmap Selector */}
        <HomeRoadmapPicker />

        {/* STEP 2: Interactive 7-Day Study Plan Preview */}
        <HomeStudyPlanWidget />

        {/* STEP 3: All Important Facilities */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                Step 3 · Complete Learning Toolkit
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Every Important Facility in One Place
              </h2>
            </div>
            <Link
              href="/community"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:underline"
            >
              Newsletters &amp; Changelog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.map(({ href, title, cta, desc, icon: Icon, badge }) => (
              <Link
                key={href}
                href={href}
                className="pl-card group flex flex-col justify-between p-5 transition hover:-translate-y-0.5 hover:border-slate-900 hover:shadow-[0_3px_0_#0f172a]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-indigo-50 text-indigo-600 transition group-hover:border-slate-900 group-hover:bg-yellow-200 group-hover:text-slate-950">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-600">
                      {badge}
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-base font-extrabold text-slate-900 group-hover:text-indigo-700">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {desc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-indigo-600">
                  {cta}
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Career Break Comeback, Diagnostic & Proof Portfolio Spotlight */}
        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
            <div className="grid gap-5 md:grid-cols-3">
              <Link
                href="/comeback"
                className="pl-card group flex flex-col justify-between p-6 transition hover:-translate-y-0.5 hover:border-slate-900 hover:shadow-[0_3px_0_#0f172a]"
              >
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <HeartHandshake className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3.5 text-lg font-extrabold text-slate-900 group-hover:text-emerald-700">
                    Career Comeback Hub
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    Flexible 45/60/90-day re-entry plans, a 60-second Gap-Story Interview Builder, compassionate Streak Pause, and accountability buddy check-ins.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                  Open Comeback Hub
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/diagnostic"
                className="pl-card group flex flex-col justify-between p-6 transition hover:-translate-y-0.5 hover:border-slate-900 hover:shadow-[0_3px_0_#0f172a]"
              >
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
                    <Compass className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3.5 text-lg font-extrabold text-slate-900 group-hover:text-indigo-700">
                    3-Min Skill-Gap Diagnostic
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    Test your starting level across Python, SQL, Data Analyst, AI Engineer, and AI Agents to pinpoint gaps and jump into the right roadmap stage.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-indigo-700">
                  Take Skill Check
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/portfolio"
                className="pl-card group flex flex-col justify-between p-6 transition hover:-translate-y-0.5 hover:border-slate-900 hover:shadow-[0_3px_0_#0f172a]"
              >
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-yellow-300">
                    <FileBadge2 className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3.5 text-lg font-extrabold text-slate-900 group-hover:text-indigo-700">
                    1-Page Proof Portfolio
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    Auto-compiles tracked roadmap mastery, shipped GitHub projects, certifications, and streaks into a printable PDF resume proof card.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-indigo-700">
                  Open Proof Portfolio
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>

            {/* Bottom Quick Action Banner */}
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border-2 border-slate-900 bg-slate-900 p-6 text-white shadow-[0_4px_0_#4f46e5] sm:flex-row sm:items-center">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-yellow-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  100% Free-Tier Platform
                </p>
                <h3 className="mt-1 text-xl font-extrabold">
                  Ready to follow your first visual roadmap?
                </h3>
                <p className="mt-0.5 text-xs text-slate-300">
                  Start with Python, SQL, Data Analyst, AI Engineer, or AI Agents — zero sign-up required to track locally.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Link
                  href="/roadmaps/ai-agents"
                  className="rounded-xl bg-yellow-300 px-4 py-2.5 text-sm font-extrabold text-slate-950 hover:bg-yellow-200"
                >
                  AI Agents Track
                </Link>
                <Link
                  href="/roadmaps/python"
                  className="rounded-xl border border-slate-600 bg-slate-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-700"
                >
                  Python Roadmap
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-50 px-4 py-8 text-xs text-slate-600">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-bold text-slate-900">
              ParallelLearn — A product by Technopie Consultant Pvt. Ltd.
            </p>
            <p className="mt-0.5 text-slate-500">
              Visual Roadmaps · Study Plans · Progress Tracking · Free-Tier Next.js &amp; Supabase
            </p>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 font-semibold text-slate-600">
            <Link href="/roadmaps" className="hover:text-slate-900">Roadmaps</Link>
            <Link href="/comeback" className="hover:text-slate-900">Comeback Hub</Link>
            <Link href="/diagnostic" className="hover:text-slate-900">Skill Check</Link>
            <Link href="/portfolio" className="hover:text-slate-900">Portfolio</Link>
            <Link href="/tracker" className="hover:text-slate-900">Tracker</Link>
            <Link href="/projects" className="hover:text-slate-900">Projects</Link>
            <Link href="/certifications" className="hover:text-slate-900">Certifications</Link>
            <Link href="/courses" className="hover:text-slate-900">Courses</Link>
            <Link href="/guides" className="hover:text-slate-900">Guides</Link>
            <Link href="/tutor" className="hover:text-slate-900">AI Tutor</Link>
            <Link href="/community" className="hover:text-slate-900">Community</Link>
            <Link href="/dashboard" className="hover:text-indigo-600">Dashboard</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
