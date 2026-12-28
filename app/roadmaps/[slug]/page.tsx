"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  SkipForward,
  ExternalLink,
  Bot,
  PlayCircle,
  Download,
  MessageCircle,
  X,
  GitBranch,
  ListChecks,
  Award,
} from "lucide-react";
import { LearningShell } from "@/components/LearningShell";
import { VisualRoadmapCanvas } from "@/components/VisualRoadmapCanvas";
import { findRoadmapBySlug } from "@/lib/roadmapsData";
import { getProjectsForRoadmap } from "@/lib/detailed/roadmapProjects";
import { getCertificationsForRoadmap } from "@/lib/certificationsData";
import {
  getCustomRoadmaps,
  getProjectStatusMap,
  getRoadmapProgressMap,
  setProjectStatus,
  setRoadmapNodeStatus,
  type ProjectTrackerRecord,
} from "@/lib/learningProgress";
import type { NodeStatus, RoadmapItem, RoadmapNode } from "@/types/learningHub";

const STATUS_META: Record<
  NodeStatus,
  { label: string; badge: string; icon: typeof Circle }
> = {
  todo: { label: "Not Started", badge: "bg-slate-100 text-slate-600", icon: Circle },
  in_progress: { label: "In Progress", badge: "bg-indigo-100 text-indigo-700", icon: Clock },
  done: { label: "Completed", badge: "bg-emerald-100 text-emerald-700", icon: CheckCircle2 },
  skipped: { label: "Skipped", badge: "bg-amber-100 text-amber-800", icon: SkipForward },
};

const NEXT_STATUS: Record<NodeStatus, NodeStatus> = {
  todo: "in_progress",
  in_progress: "done",
  done: "skipped",
  skipped: "todo",
};

export default function RoadmapDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = typeof params.slug === "string" ? params.slug : "";

  const [roadmap, setRoadmap] = useState<RoadmapItem | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [nodeProgress, setNodeProgress] = useState<Record<string, NodeStatus>>({});
  const [selectedNode, setSelectedNode] = useState<RoadmapNode | null>(null);
  const [viewMode, setViewMode] = useState<"flowchart" | "checklist">("flowchart");
  const [projectStatuses, setProjectStatuses] = useState<Record<string, ProjectTrackerRecord>>({});

  useEffect(() => {
    const builtIn = findRoadmapBySlug(slug);
    const custom = getCustomRoadmaps().find((r) => r.slug === slug);
    setRoadmap(builtIn ?? custom ?? null);
    setNodeProgress(getRoadmapProgressMap()[slug] ?? {});
    setProjectStatuses(getProjectStatusMap());
    setLoaded(true);
  }, [slug]);

  useEffect(() => {
    if (!selectedNode) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setSelectedNode(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedNode]);

  function updateStatus(nodeId: string, status: NodeStatus) {
    const label = roadmap?.sections
      .flatMap((s) => s.nodes)
      .find((n) => n.id === nodeId)?.title;
    const next = setRoadmapNodeStatus(slug, nodeId, status, label);
    setNodeProgress(next);
  }

  function cycleStatus(nodeId: string, current: NodeStatus) {
    updateStatus(nodeId, NEXT_STATUS[current]);
  }

  function handleExportProgress() {
    if (!roadmap) return;
    const blob = new Blob(
      [
        JSON.stringify(
          { roadmap: roadmap.slug, title: roadmap.title, progress: nodeProgress },
          null,
          2
        ),
      ],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${roadmap.slug}-progress.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!loaded) {
    return (
      <LearningShell>
        <div className="h-64 animate-pulse rounded-2xl bg-slate-200/70" />
      </LearningShell>
    );
  }

  if (!roadmap) {
    return (
      <LearningShell>
        <div className="pl-card mx-auto max-w-md p-8 text-center">
          <h1 className="text-lg font-bold text-slate-900">Roadmap Not Found</h1>
          <p className="mt-2 text-sm text-slate-600">
            We couldn&apos;t locate this learning path.
          </p>
          <Link href="/roadmaps" className="pl-btn-primary mt-5 text-sm">
            Browse All Roadmaps
          </Link>
        </div>
      </LearningShell>
    );
  }

  const allNodes = roadmap.sections.flatMap((s) => s.nodes);
  const doneCount = allNodes.filter((n) => nodeProgress[n.id] === "done").length;
  const inProgCount = allNodes.filter((n) => nodeProgress[n.id] === "in_progress").length;
  const skippedCount = allNodes.filter((n) => nodeProgress[n.id] === "skipped").length;
  const pct = allNodes.length > 0 ? Math.round((doneCount / allNodes.length) * 100) : 0;

  const waShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `ParallelLearn Roadmap Progress — ${roadmap.title}: ${doneCount}/${allNodes.length} topics completed (${pct}%). In progress: ${inProgCount}.`
  )}`;

  return (
    <LearningShell>
      <div className="space-y-5">
        {/* Top Breadcrumb + Mode Bar (roadmap.sh-inspired) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/roadmaps"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Roadmaps
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={waShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pl-btn-whatsapp"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Share Progress
            </a>
            <button
              type="button"
              onClick={handleExportProgress}
              className="pl-btn-secondary min-h-[38px] px-3 py-1.5 text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </button>
          </div>
        </div>

        {/* Hero Card */}
        <div className="pl-card overflow-hidden">
          <div className="p-6 sm:p-7">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-slate-300 bg-yellow-200 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-900">
                    {roadmap.category.replace("-", " ")} Roadmap
                  </span>
                  {roadmap.estimatedWeeks && (
                    <span className="text-xs font-medium text-slate-500">
                      Est. {roadmap.estimatedWeeks}
                    </span>
                  )}
                </div>
                <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  {roadmap.title}
                </h1>
                <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                  {roadmap.shortDescription}
                </p>
              </div>

              {/* Action Tabs: Roadmap | AI Tutor */}
              <div className="inline-flex shrink-0 whitespace-nowrap rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs font-bold self-start">
                <button
                  type="button"
                  onClick={() => setViewMode("flowchart")}
                  className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg px-3 py-2 transition cursor-pointer ${
                    viewMode === "flowchart"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <GitBranch className="h-3.5 w-3.5 shrink-0" />
                  Flowchart
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("checklist")}
                  className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg px-3 py-2 transition cursor-pointer ${
                    viewMode === "checklist"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <ListChecks className="h-3.5 w-3.5 shrink-0" />
                  Checklist
                </button>
                <Link
                  href={`/tutor?topic=${encodeURIComponent(roadmap.title)}`}
                  className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg px-3 py-2 text-indigo-700 hover:bg-indigo-50"
                >
                  <Bot className="h-3.5 w-3.5 shrink-0" />
                  AI Tutor
                </Link>
              </div>
            </div>
          </div>

          {/* Signature Progress + Legend Strip */}
          <div className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50 px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="rounded-md bg-yellow-300 px-2 py-0.5 font-extrabold tabular-nums text-slate-950">
                {pct}% DONE
              </span>
              <span className="text-slate-700 tabular-nums">
                {doneCount} of {allNodes.length} done
              </span>
              {inProgCount > 0 && (
                <span className="text-indigo-700 tabular-nums">
                  · {inProgCount} in progress
                </span>
              )}
              {skippedCount > 0 && (
                <span className="text-amber-700 tabular-nums">
                  · {skippedCount} skipped
                </span>
              )}
              <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all duration-200"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-4 rounded-xs border-2 border-slate-900 bg-yellow-200" />
                Core Path
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-4 rounded-xs border border-slate-600 bg-amber-50" />
                Recommended
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-4 rounded-xs border border-dashed border-slate-500 bg-slate-50" />
                Sub-topic
              </span>
              <span className="text-slate-400">
                Tip: Click circle to cycle status
              </span>
            </div>
          </div>
        </div>

        {/* Main View: Visual Flowchart OR Structured Checklist */}
        {viewMode === "flowchart" ? (
          <VisualRoadmapCanvas
            roadmap={roadmap}
            nodeProgress={nodeProgress}
            onSelectNode={(node) => setSelectedNode(node)}
            onCycleStatus={cycleStatus}
          />
        ) : (
          <div className="space-y-5">
            {roadmap.sections.map((section, sIdx) => (
              <section key={section.id} className="pl-card p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-yellow-300">
                    {sIdx + 1}
                  </span>
                  <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                    {section.title}
                  </h2>
                </div>

                <div className="mt-4 divide-y divide-slate-100">
                  {section.nodes.map((node) => {
                    const status: NodeStatus = nodeProgress[node.id] ?? "todo";
                    const meta = STATUS_META[status];
                    const Icon = meta.icon;

                    return (
                      <div
                        key={node.id}
                        className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedNode(node)}
                          className="flex flex-1 items-start gap-3 text-left cursor-pointer"
                        >
                          <Icon
                            className={`mt-0.5 h-5 w-5 shrink-0 ${
                              status === "done"
                                ? "text-emerald-600"
                                : status === "in_progress"
                                ? "text-indigo-600"
                                : status === "skipped"
                                ? "text-amber-600"
                                : "text-slate-300"
                            }`}
                          />
                          <div>
                            <p className="font-semibold text-slate-900 hover:text-indigo-600">
                              {node.title}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-600">
                              {node.description}
                            </p>
                          </div>
                        </button>

                        <div className="flex shrink-0 items-center gap-2 pl-8 sm:pl-0">
                          {node.quizSlug && (
                            <Link
                              href={`/test/${node.quizSlug}`}
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                            >
                              <PlayCircle className="h-3.5 w-3.5" />
                              Quiz
                            </Link>
                          )}
                          <select
                            aria-label={`Status for ${node.title}`}
                            value={status}
                            onChange={(e) =>
                              updateStatus(node.id, e.target.value as NodeStatus)
                            }
                            className={`rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold outline-none cursor-pointer ${meta.badge}`}
                          >
                            <option value="todo">Not Started</option>
                            <option value="in_progress">In Progress</option>
                            <option value="done">Completed</option>
                            <option value="skipped">Skipped</option>
                          </select>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* High-Demand Industry Projects for THIS Roadmap */}
        <section className="pl-card p-6 space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">
                Industry-Demanded Capstone Builds
              </p>
              <h2 className="mt-0.5 text-xl font-extrabold text-slate-900">
                Recommended Projects for {roadmap.title}
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">
                Stand out in interviews and portfolios by shipping these real-world projects. Track status right into your Progress Tracker.
              </p>
            </div>
            <Link
              href="/projects"
              className="text-xs font-bold text-indigo-600 hover:underline shrink-0"
            >
              View all guided projects →
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {getProjectsForRoadmap(roadmap.slug, roadmap.title, roadmap.category).map(
              (proj) => {
                const currentStatus = projectStatuses[proj.id]?.status;
                return (
                  <div
                    key={proj.id}
                    className="flex flex-col justify-between rounded-xl border-2 border-slate-200 bg-slate-50/50 p-4 transition hover:border-slate-900"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md bg-yellow-200 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-slate-900">
                          {proj.demand}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500">
                          {proj.difficulty} · {proj.hours}
                        </span>
                      </div>
                      <h3 className="mt-2 text-base font-extrabold text-slate-900">
                        {proj.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {proj.summary}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {proj.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[10.5px] font-semibold text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <ul className="mt-3 space-y-1 text-xs text-slate-700">
                        {proj.features.map((feat) => (
                          <li key={feat} className="flex items-center gap-1.5">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
                      <div className="flex gap-1.5">
                        {(["saved", "building", "completed"] as const).map((st) => {
                          const active = currentStatus === st;
                          return (
                            <button
                              key={st}
                              type="button"
                              onClick={() => {
                                const next = setProjectStatus(
                                  proj.id,
                                  active ? null : st,
                                  { label: proj.title }
                                );
                                setProjectStatuses({ ...next });
                              }}
                              className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold capitalize transition cursor-pointer ${
                                active
                                  ? st === "completed"
                                    ? "border-emerald-600 bg-emerald-100 text-emerald-800"
                                    : "border-indigo-600 bg-indigo-100 text-indigo-800"
                                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                              }`}
                            >
                              {st === "saved" ? "Save" : st === "building" ? "Building" : "Done"}
                            </button>
                          );
                        })}
                      </div>
                      <Link
                        href={`/tutor?topic=${encodeURIComponent(`Architecture & steps for ${proj.title}`)}`}
                        className="text-xs font-bold text-indigo-600 hover:underline"
                      >
                        Ask AI Tutor →
                      </Link>
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </section>

        {/* Recommended World-Class Certifications */}
        {(() => {
          const certs = getCertificationsForRoadmap(roadmap.slug);
          if (certs.length === 0) return null;
          return (
            <section className="pl-card p-6 space-y-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                    <Award className="h-3.5 w-3.5" />
                    Industry-Recognized Credentials
                  </p>
                  <h2 className="mt-0.5 text-xl font-extrabold text-slate-900">
                    World-Class Certifications for {roadmap.title}
                  </h2>
                </div>
                <Link
                  href="/certifications"
                  className="text-xs font-bold text-indigo-600 hover:underline shrink-0"
                >
                  All certifications guide →
                </Link>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {certs.slice(0, 4).map((cert) => (
                  <a
                    key={cert.id}
                    href={cert.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-slate-900 hover:bg-white"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                        <span
                          className={`rounded px-2 py-0.5 ${
                            cert.costTier === "Free"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-yellow-200 text-slate-900"
                          }`}
                        >
                          {cert.costTier}
                        </span>
                        <span className="rounded bg-slate-200/70 px-2 py-0.5 text-slate-700">
                          {cert.level} · {cert.prepWeeks}
                        </span>
                      </div>
                      <h3 className="mt-2 text-sm font-extrabold text-slate-900">
                        {cert.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                        {cert.whyItMatters}
                      </p>
                    </div>
                    <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-indigo-600">
                      {cert.provider} — Official Site
                      <ExternalLink className="h-3 w-3" />
                    </span>
                  </a>
                ))}
              </div>
            </section>
          );
        })()}
      </div>

      {/* Topic Detail Slide-Over Drawer */}
      {selectedNode && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs"
          onClick={() => setSelectedNode(null)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-yellow-50 p-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-600">
                  {roadmap.title}
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                  {selectedNode.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNode(null)}
                className="rounded-lg p-1.5 text-slate-600 hover:bg-yellow-100 cursor-pointer"
                aria-label="Close topic details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              <p className="text-sm leading-relaxed text-slate-700">
                {selectedNode.description}
              </p>

              {selectedNode.subTopics && selectedNode.subTopics.length > 0 && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Key Concepts Inside This Step
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedNode.subTopics.map((sub) => (
                      <Link
                        key={sub}
                        href={`/tutor?topic=${encodeURIComponent(`${selectedNode.title} — ${sub}`)}`}
                        className="pl-node-sub rounded-lg px-2.5 py-1 text-xs font-semibold"
                      >
                        {sub} →
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Update Your Progress
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(["todo", "in_progress", "done", "skipped"] as NodeStatus[]).map(
                    (st) => {
                      const active = (nodeProgress[selectedNode.id] ?? "todo") === st;
                      return (
                        <button
                          key={st}
                          type="button"
                          onClick={() => updateStatus(selectedNode.id, st)}
                          className={`rounded-xl border-2 px-3 py-2 text-xs font-bold transition cursor-pointer ${
                            active
                              ? "border-slate-900 bg-yellow-200 text-slate-900"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          {STATUS_META[st].label}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Free Learning Resources
                </p>
                <div className="mt-2 space-y-2">
                  {selectedNode.resources.map((res) => (
                    <a
                      key={res.title}
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40"
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                            res.type === "video"
                              ? "bg-rose-100 text-rose-700"
                              : res.type === "docs"
                              ? "bg-indigo-100 text-indigo-700"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {res.type}
                        </span>
                        <span>{res.title}</span>
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-2.5 border-t border-slate-200 p-4">
              <Link
                href={`/tutor?topic=${encodeURIComponent(selectedNode.title)}`}
                className="pl-btn-primary flex-1 text-sm"
              >
                <Bot className="h-4 w-4" />
                Ask AI Tutor
              </Link>
              {selectedNode.quizSlug ? (
                <Link
                  href={`/test/${selectedNode.quizSlug}`}
                  className="pl-btn-secondary text-sm"
                >
                  Take Quiz
                </Link>
              ) : (
                <Link href="/diagnostic" className="pl-btn-secondary text-sm">
                  Skill Check
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </LearningShell>
  );
}
