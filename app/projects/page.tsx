"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FolderKanban,
  Clock,
  CheckCircle2,
  Bookmark,
  Hammer,
  X,
  CheckSquare,
  Square,
  ExternalLink,
  Layers,
  ShieldCheck,
  Activity,
} from "lucide-react";
import { LearningShell } from "@/components/LearningShell";
import { PROJECTS_DATA } from "@/lib/coursesAndGuidesData";
import {
  getProjectStatusMap,
  saveProjectMeta,
  setProjectStatus,
  toggleProjectMilestone,
  type ProjectStatusValue,
  type ProjectTrackerRecord,
} from "@/lib/learningProgress";
import type { ProjectIdea } from "@/types/learningHub";
import { Toast, type ToastMessage } from "@/components/Toast";

export default function ProjectsPage() {
  const [difficulty, setDifficulty] = useState<"All" | "Beginner" | "Intermediate" | "Advanced">("All");
  const [statuses, setStatuses] = useState<Record<string, ProjectTrackerRecord>>({});
  const [activeProject, setActiveProject] = useState<ProjectIdea | null>(null);
  const [draftUrl, setDraftUrl] = useState("");
  const [draftNotes, setDraftNotes] = useState("");
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    setStatuses(getProjectStatusMap());
  }, []);

  useEffect(() => {
    if (!activeProject) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveProject(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeProject]);

  const filtered = PROJECTS_DATA.filter(
    (p) => difficulty === "All" || p.difficulty === difficulty
  );

  const completedCount = PROJECTS_DATA.filter((p) => statuses[p.id]?.status === "completed").length;
  const buildingCount = PROJECTS_DATA.filter((p) => statuses[p.id]?.status === "building").length;
  const beginnerDone = PROJECTS_DATA.filter(
    (p) => p.difficulty === "Beginner" && statuses[p.id]?.status === "completed"
  ).length;
  const interDone = PROJECTS_DATA.filter(
    (p) => p.difficulty === "Intermediate" && statuses[p.id]?.status === "completed"
  ).length;
  const advDone = PROJECTS_DATA.filter(
    (p) => p.difficulty === "Advanced" && statuses[p.id]?.status === "completed"
  ).length;

  function openProjectDrawer(project: ProjectIdea) {
    setActiveProject(project);
    const rec = statuses[project.id];
    setDraftUrl(rec?.url ?? "");
    setDraftNotes(rec?.notes ?? "");
  }

  function updateStatus(project: ProjectIdea, status: ProjectStatusValue | "") {
    const next = setProjectStatus(project.id, status === "" ? null : status, {
      label: project.title,
    });
    setStatuses({ ...next });
  }

  function handleToggleMilestone(project: ProjectIdea, idx: number) {
    const next = toggleProjectMilestone(
      project.id,
      idx,
      project.milestones.length,
      project.title
    );
    setStatuses({ ...next });
  }

  function handleSaveProjectMeta(e: React.FormEvent) {
    e.preventDefault();
    if (!activeProject) return;
    const next = saveProjectMeta(activeProject.id, {
      url: draftUrl.trim(),
      notes: draftNotes.trim(),
    });
    setStatuses({ ...next });
    setToast({ type: "success", text: "Saved project link & build notes!" });
  }

  return (
    <LearningShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-yellow-200 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-900">
              <FolderKanban className="h-3.5 w-3.5" />
              Guided Portfolio Projects
            </span>
            <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900">
              Learn by Building Real Projects
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
              Click any project for the full problem brief, architecture hint, step-by-step milestone checklist, evaluation rubric, and GitHub URL tracker.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-emerald-800 tabular-nums">
              {completedCount}/{PROJECTS_DATA.length} Built
            </span>
            {buildingCount > 0 && (
              <span className="rounded-md bg-indigo-100 px-2.5 py-1 text-indigo-800 tabular-nums">
                {buildingCount} In Progress
              </span>
            )}
            <Link
              href="/tracker"
              className="pl-btn-secondary min-h-[32px] px-3 py-1 text-xs"
            >
              <Activity className="h-3.5 w-3.5 text-indigo-600" />
              Open Tracker
            </Link>
          </div>
        </div>

        {/* Connected Project Progression Path (roadmap.sh-inspired) */}
        <div className="pl-roadmap-canvas rounded-2xl border-2 border-slate-900/15 p-4 sm:p-5">
          <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
            {[
              {
                lvl: "Beginner" as const,
                count: `${beginnerDone}/${PROJECTS_DATA.filter((p) => p.difficulty === "Beginner").length}`,
                tone: "bg-emerald-50 border-emerald-700",
              },
              {
                lvl: "Intermediate" as const,
                count: `${interDone}/${PROJECTS_DATA.filter((p) => p.difficulty === "Intermediate").length}`,
                tone: "bg-yellow-100 border-slate-900",
              },
              {
                lvl: "Advanced" as const,
                count: `${advDone}/${PROJECTS_DATA.filter((p) => p.difficulty === "Advanced").length}`,
                tone: "bg-indigo-50 border-indigo-700",
              },
            ].map((step, i) => (
              <div key={step.lvl} className="contents">
                <button
                  type="button"
                  onClick={() => setDifficulty(difficulty === step.lvl ? "All" : step.lvl)}
                  className={`flex items-center justify-between rounded-xl border-2 px-4 py-3 text-left transition cursor-pointer ${
                    difficulty === step.lvl
                      ? `${step.tone} shadow-[0_2px_0_#0f172a]`
                      : "border-slate-300 bg-white hover:border-slate-900"
                  }`}
                >
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                      Stage {i + 1}
                    </p>
                    <p className="text-sm font-extrabold text-slate-900">{step.lvl}</p>
                  </div>
                  <span className="rounded-md border border-slate-200 bg-white/90 px-2 py-0.5 text-xs font-bold tabular-nums text-slate-800">
                    {step.count}
                  </span>
                </button>
                {i < 2 && (
                  <div className="hidden h-0.5 w-8 border-t-2 border-dashed border-slate-700 md:block" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["All", "Beginner", "Intermediate", "Advanced"] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setDifficulty(lvl)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                difficulty === lvl
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((project) => {
            const rec = statuses[project.id];
            const current = rec?.status ?? "";
            const mDone = rec?.milestonesDone?.length ?? 0;
            const mTotal = project.milestones.length;
            const mPct = mTotal > 0 ? Math.round((mDone / mTotal) * 100) : 0;

            return (
              <div
                key={project.id}
                className="pl-card flex flex-col justify-between p-5 transition hover:border-slate-900 hover:shadow-[0_3px_0_#0f172a]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold text-indigo-600">
                      {project.track}
                    </span>
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          project.difficulty === "Beginner"
                            ? "bg-emerald-50 text-emerald-700"
                            : project.difficulty === "Intermediate"
                            ? "bg-amber-50 text-amber-800"
                            : "bg-rose-50 text-rose-700"
                        }`}
                      >
                        {project.difficulty}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                        <Clock className="h-3 w-3" />
                        {project.estimatedHours}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openProjectDrawer(project)}
                    className="mt-2 text-left cursor-pointer group"
                  >
                    <h2 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600">
                      {project.title}
                    </h2>
                  </button>
                  <p className="mt-1 text-sm text-slate-600">{project.summary}</p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Milestone progress strip */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600">
                      <span>Milestones ({mDone}/{mTotal})</span>
                      <span className="tabular-nums text-emerald-700">{mPct}%</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all"
                        style={{ width: `${mPct}%` }}
                      />
                    </div>
                  </div>

                  <ul className="mt-3 space-y-1 text-xs text-slate-600">
                    {project.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                  <div className="flex gap-1.5">
                    {([
                      { id: "saved", label: "Save", icon: Bookmark },
                      { id: "building", label: "Building", icon: Hammer },
                      { id: "completed", label: "Done", icon: CheckCircle2 },
                    ] as const).map(({ id, label, icon: Icon }) => {
                      const active = current === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => updateStatus(project, active ? "" : id)}
                          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                            active
                              ? id === "completed"
                                ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                                : "border-indigo-500 bg-indigo-50 text-indigo-700"
                              : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => openProjectDrawer(project)}
                    className="text-xs font-bold text-indigo-600 hover:underline cursor-pointer"
                  >
                    Full Brief &amp; Milestones →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Rich Project Brief & Milestone Tracker Drawer */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-yellow-50 p-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-600">
                  {activeProject.track} · {activeProject.difficulty} · {activeProject.estimatedHours}
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                  {activeProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-lg p-1.5 text-slate-600 hover:bg-yellow-100 cursor-pointer"
                aria-label="Close project brief"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Problem Statement
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {activeProject.problemStatement}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600">
                  <Layers className="h-3.5 w-3.5 text-indigo-600" />
                  Architecture Flow Hint
                </p>
                <p className="mt-1.5 font-mono text-xs text-slate-800">
                  {activeProject.architectureHint}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Step-by-Step Milestones (Auto-tracked)
                </p>
                <div className="mt-2 space-y-2">
                  {activeProject.milestones.map((m, idx) => {
                    const checked = (statuses[activeProject.id]?.milestonesDone ?? []).includes(idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleToggleMilestone(activeProject, idx)}
                        className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left text-xs transition cursor-pointer ${
                          checked
                            ? "border-emerald-200 bg-emerald-50/70 text-emerald-950"
                            : "border-slate-200 bg-white text-slate-800 hover:border-indigo-200"
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        ) : (
                          <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
                        )}
                        <span className={checked ? "line-through opacity-80" : "font-medium"}>
                          {m}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Evaluation Rubric
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                  {activeProject.evaluationCriteria.map((c) => (
                    <li key={c} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <form onSubmit={handleSaveProjectMeta} className="space-y-3 border-t border-slate-200 pt-4">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Your Build Link &amp; Notes
                </p>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600">
                    GitHub / Live Demo URL
                  </label>
                  <div className="mt-1 flex gap-2">
                    <input
                      type="url"
                      className="pl-input text-xs"
                      placeholder="https://github.com/you/project"
                      value={draftUrl}
                      onChange={(e) => setDraftUrl(e.target.value)}
                    />
                    {draftUrl && (
                      <a
                        href={draftUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pl-btn-secondary px-3"
                        aria-label="Open project URL"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600">
                    Personal Notes / Reflection
                  </label>
                  <textarea
                    rows={3}
                    className="pl-input mt-1 text-xs"
                    placeholder="What bugs did you solve? What would you improve next?"
                    value={draftNotes}
                    onChange={(e) => setDraftNotes(e.target.value)}
                  />
                </div>
                <button type="submit" className="pl-btn-primary w-full text-xs min-h-[38px]">
                  Save Link &amp; Notes
                </button>
              </form>
            </div>

            <div className="flex gap-2.5 border-t border-slate-200 p-4">
              {activeProject.relatedRoadmap && (
                <Link
                  href={`/roadmaps/${activeProject.relatedRoadmap}`}
                  className="pl-btn-secondary flex-1 text-xs min-h-[38px]"
                >
                  Open Roadmap
                </Link>
              )}
              <Link
                href={`/tutor?topic=${encodeURIComponent(activeProject.title)}`}
                className="pl-btn-primary flex-1 text-xs min-h-[38px]"
              >
                Ask AI Tutor
              </Link>
            </div>
          </div>
        </div>
      )}

      <Toast toast={toast} onClose={() => setToast(null)} />
    </LearningShell>
  );
}
