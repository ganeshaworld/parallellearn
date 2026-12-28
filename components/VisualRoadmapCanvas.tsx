"use client";

import Link from "next/link";
import {
  CheckCircle2,
  Circle,
  Clock,
  SkipForward,
  PlayCircle,
  Flag,
  Trophy,
  ChevronDown,
} from "lucide-react";
import type { NodeStatus, RoadmapItem, RoadmapNode } from "@/types/learningHub";

interface VisualRoadmapCanvasProps {
  roadmap: RoadmapItem;
  nodeProgress: Record<string, NodeStatus>;
  onSelectNode: (node: RoadmapNode) => void;
  onCycleStatus: (nodeId: string, current: NodeStatus) => void;
}

function StatusDotButton({
  status,
  title,
  onClick,
}: {
  status: NodeStatus;
  title: string;
  onClick: (e: React.MouseEvent) => void;
}) {
  const styles =
    status === "done"
      ? "border-emerald-700 bg-emerald-600 text-white"
      : status === "in_progress"
      ? "border-indigo-700 bg-indigo-600 text-white"
      : status === "skipped"
      ? "border-amber-700 bg-amber-500 text-white"
      : "border-slate-500 bg-white text-slate-400 hover:border-slate-900 hover:text-slate-700";

  return (
    <button
      type="button"
      onClick={onClick}
      title={`Mark status (${status.replace("_", " ")}) — click to cycle`}
      aria-label={`Cycle completion status for ${title}`}
      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition cursor-pointer ${styles}`}
    >
      {status === "done" ? (
        <CheckCircle2 className="h-3.5 w-3.5" />
      ) : status === "in_progress" ? (
        <Clock className="h-3 w-3" />
      ) : status === "skipped" ? (
        <SkipForward className="h-3 w-3" />
      ) : (
        <Circle className="h-3 w-3" />
      )}
    </button>
  );
}

export function VisualRoadmapCanvas({
  roadmap,
  nodeProgress,
  onSelectNode,
  onCycleStatus,
}: VisualRoadmapCanvasProps) {
  let globalNodeCounter = 0;

  return (
    <div className="pl-roadmap-canvas overflow-hidden rounded-2xl border-2 border-slate-900/15 px-4 py-8 shadow-sm sm:px-8 sm:py-10">
      {/* Start Milestone */}
      <div className="flex flex-col items-center">
        <span className="inline-flex items-center gap-2 rounded-full border-2 border-slate-900 bg-slate-900 px-5 py-2 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_2px_0_#64748b]">
          <Flag className="h-3.5 w-3.5 text-yellow-300" />
          Start Here · {roadmap.title}
        </span>
        <div className="h-6 w-0.5 bg-slate-900" />
      </div>

      {/* Sections & Spine */}
      <div className="mx-auto max-w-4xl">
        {roadmap.sections.map((section, sIdx) => (
          <div key={section.id} className="relative">
            {/* Section Title Milestone */}
            <div className="flex flex-col items-center">
              <div className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-900 bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-slate-900 shadow-[0_2px_0_#0f172a] sm:text-sm">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-indigo-600 text-[11px] font-bold text-white">
                  {sIdx + 1}
                </span>
                {section.title}
              </div>
              <div className="h-5 w-0.5 bg-slate-900" />
            </div>

            {/* DESKTOP: Alternating Left / Center Spine / Right Flowchart */}
            <div className="hidden md:block">
              {section.nodes.map((node, nIdx) => {
                const status: NodeStatus = nodeProgress[node.id] ?? "todo";
                const subs = node.subTopics ?? [];
                const leftSubs = subs.filter((_, i) => i % 2 === 0);
                const rightSubs = subs.filter((_, i) => i % 2 === 1);
                const isLastInRoadmap =
                  sIdx === roadmap.sections.length - 1 &&
                  nIdx === section.nodes.length - 1;
                const alignSide = globalNodeCounter % 2 === 0 ? "left" : "right";
                globalNodeCounter++;

                const nodeDoneClass =
                  status === "done"
                    ? "!bg-emerald-100 !border-emerald-700 !shadow-[0_2px_0_#047857]"
                    : status === "in_progress"
                    ? "!bg-indigo-100 !border-indigo-700 !shadow-[0_2px_0_#4338ca]"
                    : status === "skipped"
                    ? "!bg-slate-100 !border-slate-500 !opacity-75"
                    : "";

                // When only 1-2 subtopics, place them cleanly on the alternating side for iconic roadmap.sh rhythm
                const displayLeft = subs.length <= 2 && alignSide === "right" ? [] : subs.length <= 2 ? subs : leftSubs;
                const displayRight = subs.length <= 2 && alignSide === "right" ? subs : subs.length <= 2 ? [] : rightSubs;

                return (
                  <div key={node.id} className="flex flex-col items-center">
                    <div className="grid w-full grid-cols-[1fr_270px_1fr] items-center">
                      {/* Left Branches */}
                      <div className="flex flex-col items-end gap-2 pr-0">
                        {displayLeft.map((sub) => (
                          <div key={sub} className="flex w-full items-center justify-end">
                            <button
                              type="button"
                              onClick={() => onSelectNode(node)}
                              className="pl-node-sub max-w-[220px] rounded-lg px-3 py-1.5 text-right text-xs font-semibold leading-snug transition cursor-pointer"
                            >
                              {sub}
                            </button>
                            <span className="h-0 w-7 shrink-0 border-t-2 border-dashed border-slate-500" />
                          </div>
                        ))}
                      </div>

                      {/* Center Spine Node */}
                      <div className="relative flex flex-col items-center">
                        <div
                          className={`group flex w-full items-center justify-between gap-2 rounded-xl px-4 py-3 transition ${
                            node.importance === "core"
                              ? "pl-node-core"
                              : "pl-node-recommended"
                          } ${nodeDoneClass}`}
                        >
                          <button
                            type="button"
                            onClick={() => onSelectNode(node)}
                            className="flex-1 text-left cursor-pointer"
                          >
                            <p className="text-[13.5px] font-bold leading-tight text-slate-900">
                              {node.title}
                            </p>
                            <div className="mt-1 flex items-center gap-2 text-[10.5px] font-semibold text-slate-700">
                              {node.estimatedHours && <span>{node.estimatedHours}</span>}
                              {node.quizSlug && (
                                <span className="inline-flex items-center gap-0.5 rounded bg-emerald-700 px-1.5 py-0.2 text-[9.5px] text-white">
                                  <PlayCircle className="h-2.5 w-2.5" />
                                  Quiz
                                </span>
                              )}
                            </div>
                          </button>
                          <StatusDotButton
                            status={status}
                            title={node.title}
                            onClick={(e) => {
                              e.stopPropagation();
                              onCycleStatus(node.id, status);
                            }}
                          />
                        </div>
                      </div>

                      {/* Right Branches */}
                      <div className="flex flex-col items-start gap-2 pl-0">
                        {displayRight.map((sub) => (
                          <div key={sub} className="flex w-full items-center justify-start">
                            <span className="h-0 w-7 shrink-0 border-t-2 border-dashed border-slate-500" />
                            <button
                              type="button"
                              onClick={() => onSelectNode(node)}
                              className="pl-node-sub max-w-[220px] rounded-lg px-3 py-1.5 text-left text-xs font-semibold leading-snug transition cursor-pointer"
                            >
                              {sub}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Vertical Spine Connector */}
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-0.5 bg-slate-900 ${
                          isLastInRoadmap ? "h-6" : "h-7"
                        }`}
                      />
                      {!isLastInRoadmap && (
                        <ChevronDown className="-mt-2.5 h-4 w-4 text-slate-900" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* MOBILE: Crisp Vertical Left-Spine Layout (Zero Horizontal Scroll) */}
            <div className="ml-3 space-y-3 border-l-2 border-slate-900 pb-6 pl-4 md:hidden">
              {section.nodes.map((node) => {
                const status: NodeStatus = nodeProgress[node.id] ?? "todo";
                const nodeDoneClass =
                  status === "done"
                    ? "!bg-emerald-100 !border-emerald-700"
                    : status === "in_progress"
                    ? "!bg-indigo-100 !border-indigo-700"
                    : status === "skipped"
                    ? "!bg-slate-100 !border-slate-500 !opacity-75"
                    : "";

                return (
                  <div key={node.id} className="relative">
                    <span className="absolute -left-[22px] top-4 h-2.5 w-2.5 rounded-full border-2 border-slate-900 bg-yellow-300" />
                    <div
                      className={`rounded-xl p-3.5 ${
                        node.importance === "core"
                          ? "pl-node-core"
                          : "pl-node-recommended"
                      } ${nodeDoneClass}`}
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <button
                          type="button"
                          onClick={() => onSelectNode(node)}
                          className="flex-1 text-left"
                        >
                          <p className="text-sm font-bold text-slate-900">
                            {node.title}
                          </p>
                          <p className="mt-0.5 text-[11px] font-medium text-slate-700">
                            {node.estimatedHours || "Self-paced"}
                            {node.quizSlug ? " · Quiz linked" : ""}
                          </p>
                        </button>
                        <StatusDotButton
                          status={status}
                          title={node.title}
                          onClick={(e) => {
                            e.stopPropagation();
                            onCycleStatus(node.id, status);
                          }}
                        />
                      </div>

                      {node.subTopics && node.subTopics.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {node.subTopics.map((sub) => (
                            <button
                              key={sub}
                              type="button"
                              onClick={() => onSelectNode(node)}
                              className="pl-node-sub rounded-md px-2 py-1 text-[11px] font-semibold"
                            >
                              {sub}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* End Milestone */}
      <div className="flex flex-col items-center pt-1">
        <div className="inline-flex flex-col items-center gap-2 rounded-2xl border-2 border-slate-900 bg-slate-900 px-6 py-4 text-center text-white shadow-[0_3px_0_#4f46e5] sm:flex-row sm:gap-4 sm:text-left">
          <Trophy className="h-6 w-6 shrink-0 text-yellow-300" />
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-yellow-300">
              Finish Line · Keep Building
            </p>
            <p className="mt-0.5 text-xs text-slate-200">
              Test your mastery with a quiz or build a project from the Projects hub.
            </p>
          </div>
          <Link
            href="/projects"
            className="shrink-0 rounded-lg bg-yellow-300 px-3.5 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-yellow-200"
          >
            Build Projects →
          </Link>
        </div>
      </div>
    </div>
  );
}
