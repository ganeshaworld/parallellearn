"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, CheckCircle2 } from "lucide-react";
import { ALL_ROADMAPS } from "@/lib/roadmapsData";
import { getRoadmapProgressMap } from "@/lib/learningProgress";
import type { NodeStatus, RoadmapCategory } from "@/types/learningHub";

const PICKER_TABS: Array<{ id: RoadmapCategory; label: string }> = [
  { id: "role", label: "Role-based" },
  { id: "skill", label: "Skill-based" },
  { id: "academic", label: "School & Exams" },
  { id: "best-practice", label: "Best Practices" },
];

const FEATURED_SLUGS: Record<RoadmapCategory, string[]> = {
  role: [
    "frontend",
    "backend",
    "full-stack",
    "ai-engineer",
    "devops",
    "data-analyst",
    "cyber-security",
    "machine-learning",
    "software-architect",
  ],
  skill: [
    "git-github-beginner",
    "nodejs",
    "python",
    "javascript",
    "typescript",
    "react",
    "sql",
    "docker",
    "datastructures-and-algorithms",
    "system-design",
    "prompt-engineering",
    "ai-agents",
  ],
  academic: ["class-10-maths", "class-10-science", "jee-foundation"],
  "best-practice": [
    "api-security",
    "frontend-performance",
    "backend-performance",
    "aws-best-practices",
    "code-review-best-practices",
  ],
  custom: [],
};

export function HomeRoadmapPicker() {
  const [tab, setTab] = useState<RoadmapCategory>("skill");
  const [progressMap, setProgressMap] = useState<Record<string, Record<string, NodeStatus>>>({});

  useEffect(() => {
    setProgressMap(getRoadmapProgressMap());
  }, []);

  const slugs = FEATURED_SLUGS[tab];
  const items = slugs
    .map((slug) => ALL_ROADMAPS.find((r) => r.slug === slug))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  function getPct(slug: string, totalNodes: number): number {
    if (totalNodes === 0) return 0;
    const prog = progressMap[slug] ?? {};
    const done = Object.values(prog).filter((s) => s === "done").length;
    return Math.round((done / totalNodes) * 100);
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
            Step 1 · Select Your Roadmap
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Pick a Path to Start Today
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Interactive flowcharts with sub-topics, free resources, status tracking, and linked quizzes.
          </p>
        </div>
        <Link
          href="/roadmaps"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:underline shrink-0"
        >
          Browse all {ALL_ROADMAPS.length} roadmaps
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Category Switcher */}
      <div className="mt-6 flex flex-wrap gap-2">
        {PICKER_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-full border-2 px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
              tab === t.id
                ? "border-slate-900 bg-yellow-300 text-slate-950 shadow-[0_2px_0_#0f172a]"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-900"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tactile Roadmap Grid */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const totalNodes = item.sections.reduce((sum, s) => sum + s.nodes.length, 0);
          const pct = getPct(item.slug, totalNodes);

          return (
            <Link
              key={item.slug}
              href={`/roadmaps/${item.slug}`}
              className="group flex flex-col justify-between rounded-xl border-2 border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-slate-900 hover:shadow-[0_3px_0_#0f172a]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-extrabold text-slate-900 group-hover:text-indigo-700">
                    {item.title}
                  </h3>
                  {pct > 0 ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold tabular-nums text-emerald-800">
                      <CheckCircle2 className="h-3 w-3" />
                      {pct}%
                    </span>
                  ) : item.badge ? (
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold ${
                        item.badge === "New"
                          ? "bg-indigo-100 text-indigo-700"
                          : item.badge === "Quiz Linked"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-yellow-200 text-slate-900"
                      }`}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {item.shortDescription}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                <span>
                  {totalNodes} milestones · {item.estimatedWeeks || "Self-paced"}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-slate-900" />
              </div>

              {pct > 0 && (
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              )}
            </Link>
          );
        })}

        {/* Create Custom Roadmap CTA tile */}
        <Link
          href="/roadmaps"
          className="flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-4 text-center transition hover:border-indigo-500 hover:bg-indigo-50/50"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white border border-slate-200 text-indigo-600">
            <Plus className="h-4 w-4" />
          </span>
          <p className="text-sm font-bold text-slate-900">Create Custom Roadmap</p>
          <p className="text-[11px] text-slate-500">
            Design a custom path for your batch or exam
          </p>
        </Link>
      </div>
    </section>
  );
}
