"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  FileBadge2,
  Printer,
  ExternalLink,
  Award,
  FolderKanban,
  Map,
  Flame,
  MessageCircle,
} from "lucide-react";
import { LearningShell } from "@/components/LearningShell";
import { ALL_ROADMAPS } from "@/lib/roadmapsData";
import { CERTIFICATIONS_DATA } from "@/lib/certificationsData";
import { PROJECTS_DATA } from "@/lib/coursesAndGuidesData";
import {
  computeStreakDays,
  getActivityLog,
  getCertStatusMap,
  getCustomRoadmaps,
  getProjectStatusMap,
  getRoadmapProgressMap,
  getStudyLogs,
  getWeeklyGoalSettings,
  saveWeeklyGoalSettings,
  type CertStatusValue,
  type ProjectTrackerRecord,
} from "@/lib/learningProgress";
import type { NodeStatus, RoadmapItem } from "@/types/learningHub";

export default function ProofPortfolioPage() {
  const [name, setName] = useState("ParallelLearn Learner");
  const [headline, setHeadline] = useState("Aspiring Data Analyst & AI Builder");
  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState("");

  const [roadmapProgress, setRoadmapProgress] = useState<Record<string, Record<string, NodeStatus>>>({});
  const [customRoadmaps, setCustomRoadmaps] = useState<RoadmapItem[]>([]);
  const [projectMap, setProjectMap] = useState<Record<string, ProjectTrackerRecord>>({});
  const [certMap, setCertMap] = useState<Record<string, CertStatusValue>>({});
  const [streak, setStreak] = useState(0);
  const [hours, setHours] = useState(0);

  useEffect(() => {
    const goals = getWeeklyGoalSettings();
    if (goals.learnerName) setName(goals.learnerName);
    setRoadmapProgress(getRoadmapProgressMap());
    setCustomRoadmaps(getCustomRoadmaps());
    setProjectMap(getProjectStatusMap());
    setCertMap(getCertStatusMap());
    setStreak(computeStreakDays(getActivityLog()));
    const mins = getStudyLogs().reduce((s, e) => s + e.minutes, 0);
    setHours(Math.round((mins / 60) * 10) / 10);
  }, []);

  const activeRoadmaps = useMemo(() => {
    const list = [...customRoadmaps, ...ALL_ROADMAPS];
    return list
      .map((rm) => {
        const prog = roadmapProgress[rm.slug] ?? {};
        const done = Object.values(prog).filter((s) => s === "done").length;
        const total = rm.sections.reduce((acc, s) => acc + s.nodes.length, 0);
        return { rm, done, total, pct: total > 0 ? Math.round((done / total) * 100) : 0 };
      })
      .filter((r) => r.done > 0)
      .sort((a, b) => b.pct - a.pct);
  }, [customRoadmaps, roadmapProgress]);

  const trackedProjects = PROJECTS_DATA.filter((p) => !!projectMap[p.id]);
  const trackedCerts = CERTIFICATIONS_DATA.filter((c) => !!certMap[c.id]);

  function handleSaveName(nextName: string) {
    setName(nextName);
    const goals = getWeeklyGoalSettings();
    saveWeeklyGoalSettings({ ...goals, learnerName: nextName });
  }

  const shareText = `Check out my ParallelLearn Proof Portfolio (${name} — ${headline}): ${activeRoadmaps.length} active roadmaps, ${trackedProjects.length} tracked projects, ${trackedCerts.length} certifications, ${streak}-day streak!`;

  return (
    <LearningShell>
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Controls (hidden on print) */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between print:hidden">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-900 bg-yellow-200 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-slate-950 shadow-[0_2px_0_#0f172a]">
              <FileBadge2 className="h-3.5 w-3.5" />
              Shareable Proof Portfolio
            </span>
            <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900">
              Your 1-Page Proof of Readiness
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Auto-compiled from your tracked roadmaps, shipped projects, and certifications — ideal for freshers and career returners.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pl-btn-whatsapp"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Share
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="pl-btn-primary min-h-[38px] px-4 text-xs"
            >
              <Printer className="h-4 w-4" />
              Print / Save PDF
            </button>
          </div>
        </div>

        {/* Profile Edit Bar (hidden on print) */}
        <div className="pl-card grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4 print:hidden">
          <input
            className="pl-input text-xs"
            placeholder="Full Name"
            value={name}
            onChange={(e) => handleSaveName(e.target.value)}
          />
          <input
            className="pl-input text-xs"
            placeholder="Target Role Headline"
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
          />
          <input
            className="pl-input text-xs"
            placeholder="GitHub URL (optional)"
            value={github}
            onChange={(e) => setGithub(e.target.value)}
          />
          <input
            className="pl-input text-xs"
            placeholder="LinkedIn URL (optional)"
            value={linkedin}
            onChange={(e) => setLinkedin(e.target.value)}
          />
        </div>

        {/* Printable 1-Page Proof Card */}
        <article className="rounded-2xl border-2 border-slate-900 bg-white p-6 shadow-[0_4px_0_#0f172a] sm:p-8 print:border print:shadow-none">
          <header className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">{name || "Learner"}</h2>
              <p className="text-sm font-semibold text-indigo-700">{headline}</p>
              <div className="mt-2 flex flex-wrap gap-3 text-xs font-medium text-slate-600">
                {github && (
                  <a href={github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-indigo-600">
                    GitHub <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                {linkedin && (
                  <a href={linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-indigo-600">
                    LinkedIn <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>

            <div className="flex gap-3 text-center">
              <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2">
                <p className="text-lg font-extrabold tabular-nums text-amber-900 flex items-center justify-center gap-1">
                  <Flame className="h-4 w-4 text-amber-600" />
                  {streak}d
                </p>
                <p className="text-[10px] font-bold uppercase text-amber-800">Streak</p>
              </div>
              <div className="rounded-xl bg-indigo-50 border border-indigo-200 px-3 py-2">
                <p className="text-lg font-extrabold tabular-nums text-indigo-900">{hours}h</p>
                <p className="text-[10px] font-bold uppercase text-indigo-700">Logged</p>
              </div>
            </div>
          </header>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <section>
              <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                <Map className="h-4 w-4 text-indigo-600" />
                Roadmap Mastery
              </h3>
              {activeRoadmaps.length === 0 ? (
                <p className="mt-2 text-xs text-slate-500">
                  Start checking off topics in{" "}
                  <Link href="/roadmaps" className="text-indigo-600 underline">
                    /roadmaps
                  </Link>{" "}
                  to populate this section.
                </p>
              ) : (
                <ul className="mt-3 space-y-2.5">
                  {activeRoadmaps.map((item) => (
                    <li key={item.rm.slug}>
                      <div className="flex justify-between text-xs font-bold text-slate-800">
                        <span>{item.rm.title}</span>
                        <span className="tabular-nums text-emerald-700">
                          {item.done}/{item.total} ({item.pct}%)
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: `${item.pct}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section>
              <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                <Award className="h-4 w-4 text-emerald-600" />
                Certifications &amp; Credentials
              </h3>
              {trackedCerts.length === 0 ? (
                <p className="mt-2 text-xs text-slate-500">
                  Mark certifications as Studying or Certified in{" "}
                  <Link href="/certifications" className="text-indigo-600 underline">
                    /certifications
                  </Link>.
                </p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {trackedCerts.map((c) => (
                    <li key={c.id} className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs">
                      <p className="font-bold text-slate-900">{c.name}</p>
                      <p className="text-slate-600">
                        {c.provider} · <strong className="capitalize text-emerald-700">{certMap[c.id]}</strong>
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          <section className="mt-6 border-t border-slate-200 pt-5">
            <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600">
              <FolderKanban className="h-4 w-4 text-indigo-600" />
              Shipped &amp; Active Projects
            </h3>
            {trackedProjects.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                Track a project on{" "}
                <Link href="/projects" className="text-indigo-600 underline">
                  /projects
                </Link>{" "}
                to showcase GitHub links and milestones here.
              </p>
            ) : (
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {trackedProjects.map((p) => {
                  const rec = projectMap[p.id];
                  return (
                    <div key={p.id} className="rounded-xl border border-slate-200 p-3.5 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-bold text-slate-900">{p.title}</p>
                        <span className="rounded bg-yellow-200 px-1.5 py-0.5 text-[10px] font-bold capitalize text-slate-900">
                          {rec.status}
                        </span>
                      </div>
                      <p className="mt-1 text-slate-600">
                        {rec.milestonesDone?.length ?? 0}/{p.milestones.length} milestones completed
                      </p>
                      {rec.url && (
                        <a
                          href={rec.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1 font-bold text-indigo-600 hover:underline"
                        >
                          View Repo / Demo <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <footer className="mt-6 border-t border-slate-100 pt-3 text-center text-[10.5px] font-medium text-slate-400">
            Generated with ParallelLearn (Technopie Consultant Pvt. Ltd.) · Proof of continuous learning
          </footer>
        </article>
      </div>
    </LearningShell>
  );
}
