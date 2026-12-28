"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  X,
  ArrowRight,
  Map,
  Sparkles,
  Trash2,
} from "lucide-react";
import { LearningShell } from "@/components/LearningShell";
import { ALL_ROADMAPS } from "@/lib/roadmapsData";
import {
  deleteCustomRoadmap,
  getCustomRoadmaps,
  getRoadmapProgressMap,
  saveCustomRoadmap,
} from "@/lib/learningProgress";
import { slugify } from "@/lib/utils";
import type { NodeStatus, RoadmapCategory, RoadmapItem } from "@/types/learningHub";

const TABS: Array<{ id: "all" | RoadmapCategory; label: string }> = [
  { id: "all", label: "All Roadmaps" },
  { id: "role", label: "Role-based" },
  { id: "skill", label: "Skill-based" },
  { id: "academic", label: "Exam & School" },
  { id: "best-practice", label: "Best Practices" },
  { id: "custom", label: "Custom" },
];

export default function RoadmapsHubPage() {
  const [category, setCategory] = useState<"all" | RoadmapCategory>("all");
  const [query, setQuery] = useState("");
  const [progressMap, setProgressMap] = useState<Record<string, Record<string, NodeStatus>>>({});
  const [customRoadmaps, setCustomRoadmaps] = useState<RoadmapItem[]>([]);
  const [showCreator, setShowCreator] = useState(false);

  // Custom roadmap builder state
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newTopicsText, setNewTopicsText] = useState(
    "Foundations\nCore Concepts\nPractice Problems\nMock Test & Review"
  );
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    setProgressMap(getRoadmapProgressMap());
    setCustomRoadmaps(getCustomRoadmaps());
  }, []);

  const combined = useMemo(() => [...customRoadmaps, ...ALL_ROADMAPS], [customRoadmaps]);

  const deferredQuery = useDeferredValue(query);
  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return combined.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [combined, category, deferredQuery]);

  function getPercent(item: RoadmapItem): number {
    const total = item.sections.reduce((acc, s) => acc + s.nodes.length, 0);
    if (total === 0) return 0;
    const prog = progressMap[item.slug] ?? {};
    const done = Object.values(prog).filter((st) => st === "done").length;
    return Math.round((done / total) * 100);
  }

  function handleCreateCustom(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = newTitle.trim();
    const lines = newTopicsText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    if (trimmed.length < 2) {
      setFormError("Please enter a roadmap title.");
      return;
    }
    if (lines.length === 0) {
      setFormError("Add at least one step/topic (one per line).");
      return;
    }

    const slug = `${slugify(trimmed) || "custom-path"}-${Math.random().toString(36).slice(2, 6)}`;
    const roadmap: RoadmapItem = {
      slug,
      title: trimmed,
      shortDescription: newDesc.trim() || "Custom learning path created in ParallelLearn.",
      category: "custom",
      badge: "Custom",
      createdBy: "You",
      sections: [
        {
          id: `${slug}-s1`,
          title: "Learning Path",
          nodes: lines.map((line, idx) => ({
            id: `${slug}-n${idx + 1}`,
            title: line,
            description: `Study and master "${line}" as part of ${trimmed}.`,
            importance: "core",
            resources: [
              {
                title: `Search guides for ${line}`,
                url: `https://duckduckgo.com/?q=${encodeURIComponent(`${line} ${trimmed}`)}`,
                type: "docs",
              },
            ],
          })),
        },
      ],
    };

    const updated = saveCustomRoadmap(roadmap);
    setCustomRoadmaps(updated);
    setShowCreator(false);
    setNewTitle("");
    setNewDesc("");
    setFormError(null);
    setCategory("custom");
  }

  function handleDeleteCustom(slug: string, e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const updated = deleteCustomRoadmap(slug);
    setCustomRoadmaps(updated);
  }

  return (
    <LearningShell>
      <div className="space-y-6">
        {/* Hero */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              <Map className="h-3.5 w-3.5" />
              {combined.length} Interactive Roadmaps
            </span>
            <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900">
              Developer &amp; Exam Roadmaps
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
              Pick a role, skill, or board exam path. Track every topic, ask the AI Tutor, and link directly to practice quizzes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCreator(true)}
            className="pl-btn-primary shrink-0 text-sm"
          >
            <Plus className="h-4 w-4" />
            Create Custom Roadmap
          </button>
        </div>

        {/* Search & Filter */}
        <div className="pl-card p-4 space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              className="pl-input pl-10"
              placeholder="Search roadmaps (e.g., Frontend, Python, AI Engineer, Class 10 Maths)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const count =
                tab.id === "all"
                  ? combined.length
                  : combined.filter((r) => r.category === tab.id).length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    category === tab.id
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="pl-card p-10 text-center">
            <p className="text-sm font-medium text-slate-600">
              No roadmaps match your filter yet.
            </p>
            {category === "custom" && (
              <button
                type="button"
                onClick={() => setShowCreator(true)}
                className="pl-btn-primary mt-4 text-sm"
              >
                <Plus className="h-4 w-4" />
                Create your first custom roadmap
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => {
              const pct = getPercent(item);
              const totalNodes = item.sections.reduce((acc, s) => acc + s.nodes.length, 0);
              return (
                <Link
                  key={item.slug}
                  href={`/roadmaps/${item.slug}`}
                  className="pl-card group flex flex-col justify-between p-5 transition hover:border-slate-900 hover:shadow-[0_3px_0_#0f172a]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                        {item.category === "best-practice"
                          ? "Best Practice"
                          : item.category === "academic"
                          ? "Exam / School"
                          : item.category}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {item.badge && (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              item.badge === "New"
                                ? "bg-indigo-100 text-indigo-700"
                                : item.badge === "Quiz Linked"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                        {item.category === "custom" && (
                          <button
                            type="button"
                            onClick={(e) => handleDeleteCustom(item.slug, e)}
                            className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                            aria-label={`Delete ${item.title}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <h2 className="mt-2 text-base font-bold text-slate-900 group-hover:text-indigo-600">
                      {item.title}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {item.shortDescription}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-500">
                        {totalNodes} topics · {pct > 0 ? `${pct}% done` : item.estimatedWeeks || "Self-paced"}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-600" />
                    </div>
                    {pct > 0 && (
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Create Custom Roadmap Modal */}
      {showCreator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="pl-card w-full max-w-lg p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <Sparkles className="h-5 w-5 text-indigo-600" />
                Create Custom Roadmap
              </h2>
              <button
                type="button"
                onClick={() => setShowCreator(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCustom} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Roadmap Title *
                </label>
                <input
                  className="pl-input mt-1"
                  placeholder="e.g., Batch A — 30-Day Physics Revision"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Short Description
                </label>
                <input
                  className="pl-input mt-1"
                  placeholder="What will learners achieve?"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Topics / Steps (one per line) *
                </label>
                <textarea
                  rows={5}
                  className="pl-input mt-1 font-mono text-xs"
                  value={newTopicsText}
                  onChange={(e) => setNewTopicsText(e.target.value)}
                />
              </div>

              {formError && (
                <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                  {formError}
                </p>
              )}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreator(false)}
                  className="pl-btn-secondary text-sm"
                >
                  Cancel
                </button>
                <button type="submit" className="pl-btn-primary text-sm">
                  Save Roadmap
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </LearningShell>
  );
}
