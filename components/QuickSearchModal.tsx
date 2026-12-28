"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  X,
  Map,
  Award,
  GraduationCap,
  FolderKanban,
  BookOpenText,
  Activity,
  Bot,
  ArrowRight,
  PlayCircle,
} from "lucide-react";
import { ALL_ROADMAPS } from "@/lib/roadmapsData";
import { CERTIFICATIONS_DATA } from "@/lib/certificationsData";
import { COURSES_DATA, GUIDES_DATA, PROJECTS_DATA } from "@/lib/coursesAndGuidesData";

interface SearchEntry {
  id: string;
  label: string;
  sub: string;
  href: string;
  kind: "Tool" | "Roadmap" | "Certification" | "Course" | "Project" | "Guide";
}

const STATIC_TOOLS: SearchEntry[] = [
  { id: "tool-comeback", label: "Career Comeback Hub", sub: "90-day re-entry plans, gap-story coach & streak pause", href: "/comeback", kind: "Tool" },
  { id: "tool-diagnostic", label: "3-Min Skill-Gap Diagnostic", sub: "Find your exact starting level in Python/SQL/Data/AI", href: "/diagnostic", kind: "Tool" },
  { id: "tool-portfolio", label: "1-Page Proof Portfolio", sub: "Printable resume proof of roadmaps, projects & certs", href: "/portfolio", kind: "Tool" },
  { id: "tool-tracker", label: "My Progress Tracker", sub: "Streaks, weekly goals, study logs & backup", href: "/tracker", kind: "Tool" },
  { id: "tool-tutor", label: "AI Tutor", sub: "Ask doubts, get 7-day study plans & practice tips", href: "/tutor", kind: "Tool" },
  { id: "tool-dash", label: "My Learning Dashboard", sub: "Overview of active roadmaps, projects, certs & streak", href: "/dashboard", kind: "Tool" },
];

const KIND_ICON = {
  Tool: Activity,
  Roadmap: Map,
  Certification: Award,
  Course: GraduationCap,
  Project: FolderKanban,
  Guide: BookOpenText,
};

export function QuickSearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);

  const index = useMemo<SearchEntry[]>(() => {
    const rms: SearchEntry[] = ALL_ROADMAPS.map((r) => ({
      id: `rm-${r.slug}`,
      label: r.title,
      sub: `${r.category.replace("-", " ")} · ${r.shortDescription}`,
      href: `/roadmaps/${r.slug}`,
      kind: "Roadmap",
    }));
    const certs: SearchEntry[] = CERTIFICATIONS_DATA.map((c) => ({
      id: `ct-${c.id}`,
      label: c.name,
      sub: `${c.provider} · ${c.costTier} · ${c.track}`,
      href: `/certifications?q=${encodeURIComponent(c.provider)}`,
      kind: "Certification",
    }));
    const courses: SearchEntry[] = COURSES_DATA.map((c) => ({
      id: `cr-${c.slug}`,
      label: c.title,
      sub: `${c.totalLessons} items · ${c.totalDuration}`,
      href: "/courses",
      kind: "Course",
    }));
    const projs: SearchEntry[] = PROJECTS_DATA.map((p) => ({
      id: `pr-${p.id}`,
      label: p.title,
      sub: `${p.difficulty} · ${p.track}`,
      href: "/projects",
      kind: "Project",
    }));
    const guides: SearchEntry[] = GUIDES_DATA.map((g) => ({
      id: `gd-${g.slug}`,
      label: g.title,
      sub: `${g.category} · ${g.readTime}`,
      href: "/guides",
      kind: "Guide",
    }));
    return [...STATIC_TOOLS, ...rms, ...certs, ...courses, ...projs, ...guides];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [
        ...STATIC_TOOLS.slice(0, 4),
        ...index.filter((e) =>
          ["rm-python", "rm-sql", "rm-data-analyst", "rm-ai-engineer", "rm-ai-agents", "rm-git-github-beginner"].includes(e.id)
        ),
      ];
    }
    return index
      .filter(
        (e) =>
          e.label.toLowerCase().includes(q) ||
          e.sub.toLowerCase().includes(q) ||
          e.kind.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [index, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  function handleSelect(entry: SearchEntry) {
    onClose();
    router.push(entry.href);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (results.length > 0 ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => (results.length > 0 ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter" && results[activeIdx]) {
      e.preventDefault();
      handleSelect(results[activeIdx]);
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/45 px-4 pt-16 backdrop-blur-xs sm:pt-24"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick search across ParallelLearn"
        className="w-full max-w-xl overflow-hidden rounded-2xl border-2 border-slate-900 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3">
          <Search className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
            placeholder="Jump to any roadmap, cert, project, course, or quiz..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            aria-label="Close search"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No matches for &ldquo;{query}&rdquo;. Try{" "}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  router.push(`/tutor?topic=${encodeURIComponent(query)}`);
                }}
                className="font-bold text-indigo-600 hover:underline cursor-pointer"
              >
                asking the AI Tutor →
              </button>
            </div>
          ) : (
            results.map((entry, idx) => {
              const Icon = entry.id.startsWith("tool-demo")
                ? PlayCircle
                : entry.id === "tool-tutor"
                ? Bot
                : KIND_ICON[entry.kind];
              const active = idx === activeIdx;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => handleSelect(entry)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition cursor-pointer ${
                    active ? "bg-indigo-50 text-indigo-950" : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        active ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{entry.label}</p>
                      <p className="truncate text-[11px] text-slate-500">{entry.sub}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="hidden rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 sm:inline">
                      {entry.kind}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2 text-[11px] text-slate-500">
          <span>Use ↑ ↓ to navigate · Enter to open · Esc to close</span>
          <span className="font-semibold text-slate-700">Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
