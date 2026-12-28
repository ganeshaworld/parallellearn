"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Map,
  Flame,
  FolderKanban,
  Award,
  ArrowRight,
  Compass,
  HeartHandshake,
  FileBadge2,
  Bot,
  Activity,
  Clock,
} from "lucide-react";
import { ALL_ROADMAPS } from "@/lib/roadmapsData";
import { CERTIFICATIONS_DATA } from "@/lib/certificationsData";
import { PROJECTS_DATA } from "@/lib/coursesAndGuidesData";
import { useAuthUser } from "@/lib/useAuthUser";
import {
  computeStreakDays,
  getActivityLog,
  getCertStatusMap,
  getCustomRoadmaps,
  getProjectStatusMap,
  getRoadmapProgressMap,
  getStudyLogs,
  getWeeklyGoalSettings,
  type CertStatusValue,
  type ProjectTrackerRecord,
} from "@/lib/learningProgress";
import type { NodeStatus, RoadmapItem } from "@/types/learningHub";

export default function DashboardPage() {
  const { user, displayName: authName, email: authEmail } = useAuthUser();
  const [name, setName] = useState("Learner");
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

  const welcomeName = user ? authName : name;

  const topicsDone = Object.values(roadmapProgress).reduce(
    (sum, m) => sum + Object.values(m).filter((s) => s === "done").length,
    0
  );
  const projectsDone = PROJECTS_DATA.filter((p) => projectMap[p.id]?.status === "completed").length;
  const projectsActive = PROJECTS_DATA.filter((p) => projectMap[p.id]?.status === "building").length;
  const certsStudying = Object.values(certMap).filter((s) => s === "studying").length;
  const certsEarned = Object.values(certMap).filter((s) => s === "certified").length;

  const activeRoadmaps = useMemo(() => {
    const all = [...customRoadmaps, ...ALL_ROADMAPS];
    return all
      .map((rm) => {
        const prog = roadmapProgress[rm.slug] ?? {};
        const done = Object.values(prog).filter((s) => s === "done").length;
        const total = rm.sections.reduce((acc, s) => acc + s.nodes.length, 0);
        return { rm, done, total, pct: total > 0 ? Math.round((done / total) * 100) : 0 };
      })
      .filter((r) => r.done > 0)
      .sort((a, b) => b.pct - a.pct);
  }, [customRoadmaps, roadmapProgress]);

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-yellow-200 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-900">
              Personal Learning Workspace
            </span>
            {authEmail && (
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 border border-emerald-200">
                Signed in as {authEmail}
              </span>
            )}
          </div>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Welcome back, {welcomeName}
          </h1>
          <p className="mt-0.5 text-sm text-slate-600">
            Stay consistent with your roadmap, capstone projects, certifications, and weekly study goals.
          </p>
        </div>

        <Link href="/roadmaps" className="pl-btn-primary shrink-0 text-sm">
          <Map className="h-4 w-4" />
          Browse Roadmaps
        </Link>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="pl-card p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Streak</span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900 sm:text-3xl">
            {streak}d
          </p>
          <p className="mt-1 text-xs text-slate-500">{hours}h logged total</p>
        </div>

        <div className="pl-card p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Roadmap Topics</span>
            <Map className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900 sm:text-3xl">
            {topicsDone}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {activeRoadmaps.length} active path{activeRoadmaps.length === 1 ? "" : "s"}
          </p>
        </div>

        <div className="pl-card p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Projects Built</span>
            <FolderKanban className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900 sm:text-3xl">
            {projectsDone}/{PROJECTS_DATA.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">{projectsActive} building now</p>
        </div>

        <div className="pl-card p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Certifications</span>
            <Award className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900 sm:text-3xl">
            {certsEarned}/{CERTIFICATIONS_DATA.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">{certsStudying} studying</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { href: "/diagnostic", title: "3-Min Skill Check", sub: "Find your starting level", icon: Compass },
          { href: "/tracker", title: "My Tracker", sub: "Log hours & weekly goals", icon: Activity },
          { href: "/comeback", title: "Comeback Hub", sub: "Re-entry plans & gap story", icon: HeartHandshake },
          { href: "/portfolio", title: "Proof Portfolio", sub: "1-page printable resume", icon: FileBadge2 },
        ].map(({ href, title, sub, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="pl-card flex items-center gap-3 p-4 transition hover:border-slate-900 hover:shadow-[0_2px_0_#0f172a]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="font-bold text-sm text-slate-900 truncate">{title}</p>
              <p className="text-xs text-slate-500 truncate">{sub}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Active Roadmaps & Next Steps */}
      <div className="grid gap-6 lg:grid-cols-5">
        <section className="pl-card p-5 lg:col-span-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900">Continue Your Roadmaps</h2>
            <Link href="/roadmaps" className="text-xs font-bold text-indigo-600 hover:underline">
              All {ALL_ROADMAPS.length} roadmaps →
            </Link>
          </div>

          {activeRoadmaps.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-slate-200 p-8 text-center">
              <p className="text-sm font-semibold text-slate-700">No active roadmap yet</p>
              <p className="mt-1 text-xs text-slate-500">
                Start with one of the top 5–10 year high-demand masterpaths:
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {["python", "sql", "data-analyst", "ai-engineer", "ai-agents"].map((slug) => (
                  <Link
                    key={slug}
                    href={`/roadmaps/${slug}`}
                    className="rounded-lg border border-slate-900 bg-yellow-200 px-3 py-1.5 text-xs font-extrabold capitalize text-slate-950 hover:bg-yellow-300"
                  >
                    {slug.replace("-", " ")}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-4 divide-y divide-slate-100">
              {activeRoadmaps.map((item) => (
                <div key={item.rm.slug} className="flex items-center justify-between gap-3 py-3.5">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-slate-900 truncate">{item.rm.title}</p>
                      <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-emerald-800">
                        {item.pct}%
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {item.done}/{item.total} milestones completed
                    </p>
                    <div className="mt-1.5 h-1.5 max-w-sm overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-emerald-500" style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                  <Link
                    href={`/roadmaps/${item.rm.slug}`}
                    className="pl-btn-secondary min-h-[34px] shrink-0 px-3 py-1 text-xs"
                  >
                    Resume
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="pl-card p-5 space-y-3 lg:col-span-2">
          <div className="flex items-center gap-2">
            <Clock className="h-4.5 w-4.5 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">Recommended Next Moves</h2>
          </div>
          <div className="space-y-2.5 text-xs">
            <Link
              href="/tutor"
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-semibold text-slate-800 hover:border-slate-900 hover:bg-white"
            >
              <span className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-indigo-600" />
                Ask AI Tutor for a custom study plan
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </Link>
            <Link
              href="/certifications"
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-semibold text-slate-800 hover:border-slate-900 hover:bg-white"
            >
              <span className="flex items-center gap-2">
                <Award className="h-4 w-4 text-emerald-600" />
                Pick a free or high-ROI certification
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </Link>
            <Link
              href="/projects"
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-semibold text-slate-800 hover:border-slate-900 hover:bg-white"
            >
              <span className="flex items-center gap-2">
                <FolderKanban className="h-4 w-4 text-indigo-600" />
                Ship a portfolio capstone project
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
