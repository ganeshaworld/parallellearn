"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  FileBadge2,
  Download,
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
import { useAuthUser } from "@/lib/useAuthUser";
import { downloadPortfolioPdf } from "@/lib/portfolioPdf";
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
  const { user, displayName: authName, email: authEmail } = useAuthUser();

  const [name, setName] = useState("ParallelLearn Learner");
  const [headline, setHeadline] = useState("Aspiring Data Analyst & AI Builder");
  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [downloading, setDownloading] = useState(false);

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

  useEffect(() => {
    if (user && authName && name === "ParallelLearn Learner") {
      setName(authName);
    }
  }, [user, authName, name]);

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

  async function handleDownloadPdf() {
    setDownloading(true);
    try {
      await downloadPortfolioPdf({
        name: name || authName || "Learner",
        headline,
        email: authEmail || undefined,
        github: github.trim() || undefined,
        linkedin: linkedin.trim() || undefined,
        streakDays: streak,
        hoursLogged: hours,
        roadmaps: activeRoadmaps.map((r) => ({
          title: r.rm.title,
          done: r.done,
          total: r.total,
          pct: r.pct,
        })),
        certifications: trackedCerts.map((c) => ({
          name: c.name,
          provider: c.provider,
          status: certMap[c.id],
        })),
        projects: trackedProjects.map((p) => ({
          title: p.title,
          status: projectMap[p.id].status,
          done: projectMap[p.id].milestonesDone?.length ?? 0,
          total: p.milestones.length,
          url: projectMap[p.id].url,
        })),
      });
    } finally {
      setDownloading(false);
    }
  }

  const shareText = `Check out my ParallelLearn Proof Portfolio (${name} — ${headline}): ${activeRoadmaps.length} active roadmaps, ${trackedProjects.length} tracked projects, ${trackedCerts.length} certifications, ${streak}-day streak! Built on https://parallelskills.vercel.app (by www.technopie.in)`;

  return (
    <LearningShell>
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Controls (hidden on print) */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between print:hidden">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-900 bg-yellow-200 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-slate-950 shadow-[0_2px_0_#0f172a]">
              <FileBadge2 className="h-3.5 w-3.5" />
              PDF Proof Portfolio
            </span>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Your 1-Page Proof of Readiness
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Download as a crisp, recruiter-ready PDF file — auto-compiled from your roadmaps, projects, and certifications.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={downloading}
              onClick={handleDownloadPdf}
              className="pl-btn-primary min-h-[40px] px-4 text-xs sm:text-sm"
            >
              <Download className="h-4 w-4" />
              {downloading ? "Generating PDF..." : "Download PDF"}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="pl-btn-secondary min-h-[40px] px-3 text-xs"
            >
              <Printer className="h-4 w-4" />
              <span className="hidden sm:inline">Print</span>
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pl-btn-whatsapp min-h-[40px]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Share
            </a>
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

        {/* Branded 1-Page Proof Card */}
        <article className="overflow-hidden rounded-2xl border-2 border-slate-900 bg-white shadow-[0_4px_0_#0f172a] print:border print:shadow-none">
          <div className="border-b-4 border-yellow-300 bg-slate-900 p-6 text-white sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-yellow-300">
                  ParallelLearn · Proof Portfolio · www.technopie.in
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold truncate">{name || "Learner"}</h2>
                <p className="text-sm font-semibold text-indigo-200">{headline}</p>
                <div className="mt-2.5 flex flex-wrap gap-3 text-xs font-medium text-slate-300">
                  {authEmail && <span className="truncate">{authEmail}</span>}
                  {github && (
                    <a href={github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-yellow-300">
                      GitHub <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {linkedin && (
                    <a href={linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-yellow-300">
                      LinkedIn <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex gap-2.5 text-center shrink-0">
                <div className="rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2">
                  <p className="text-lg font-extrabold tabular-nums text-yellow-300 flex items-center justify-center gap-1">
                    <Flame className="h-4 w-4" />
                    {streak}d
                  </p>
                  <p className="text-[10px] font-bold uppercase text-slate-400">Streak</p>
                </div>
                <div className="rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2">
                  <p className="text-lg font-extrabold tabular-nums text-white">{hours}h</p>
                  <p className="text-[10px] font-bold uppercase text-slate-400">Logged</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <section>
                <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                  <Map className="h-4 w-4" />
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
                          <span className="truncate pr-2">{item.rm.title}</span>
                          <span className="shrink-0 tabular-nums text-emerald-700">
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
                <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                  <Award className="h-4 w-4" />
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

            <section className="border-t border-slate-200 pt-5">
              <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                <FolderKanban className="h-4 w-4" />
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
                          <p className="font-bold text-slate-900 truncate">{p.title}</p>
                          <span className="shrink-0 rounded bg-yellow-200 px-1.5 py-0.5 text-[10px] font-bold capitalize text-slate-900">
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
                            className="mt-1.5 inline-flex items-center gap-1 font-bold text-indigo-600 hover:underline truncate max-w-full"
                          >
                            View Repo / Demo <ExternalLink className="h-3 w-3 shrink-0" />
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            <footer className="border-t border-slate-100 pt-4 text-center text-[11px] font-medium text-slate-500">
              Verified via ParallelLearn · A Product by{" "}
              <strong className="text-slate-800">Technopie Consultant Pvt. Ltd.</strong> ·{" "}
              <a
                href="https://www.technopie.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-indigo-600 hover:underline"
              >
                www.technopie.in
              </a>
            </footer>
          </div>
        </article>
      </div>
    </LearningShell>
  );
}
