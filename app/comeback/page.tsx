"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  HeartHandshake,
  CalendarDays,
  Copy,
  Check,
  Bot,
  PauseCircle,
  PlayCircle,
  MessageCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { LearningShell } from "@/components/LearningShell";
import {
  getStreakPauseState,
  setStreakPauseState,
  type StreakPauseState,
} from "@/lib/learningProgress";

const COMEBACK_PLANS = [
  {
    id: "da-90",
    title: "90-Day Data Analyst Re-Entry",
    audience: "Non-tech break, finance/ops background, or returning parents",
    pace: "45 min / day · 5 days/week",
    roadmapSlug: "data-analyst",
    certName: "Microsoft Power BI PL-300 (or Google Data Analytics free audit)",
    months: [
      "Month 1: Spreadsheets, KPI framing, & Core SQL (SELECT, JOINs, GROUP BY)",
      "Month 2: Window functions, CTEs, Python (pandas), & 1 SQL cohort case study",
      "Month 3: Power BI dashboards, A/B testing basics, portfolio + mock interviews",
    ],
  },
  {
    id: "py-ai-60",
    title: "60-Day Python & AI Agents Refresh",
    audience: "Software devs returning after a 1–5 yr sabbatical or layoff",
    pace: "60 min / day · flexible weekends",
    roadmapSlug: "ai-agents",
    certName: "Hugging Face LLM & Agents Course (Free) + AWS AIF-C01",
    months: [
      "Weeks 1–3: Modern Python 3.12+, Pydantic, async APIs & FastAPI refresh",
      "Weeks 4–6: Context engineering, Hybrid RAG (pgvector), & MCP tool calling",
      "Weeks 7–8: Ship 1 cited RAG or Agent repo with evals + update Proof Portfolio",
    ],
  },
  {
    id: "ops-ai-45",
    title: "45-Day AI-Augmented Ops & Productivity",
    audience: "Freshers, career switchers & non-coding roles going AI-first",
    pace: "30 min / day · zero stress",
    roadmapSlug: "prompt-engineering",
    certName: "DeepLearning.AI Short Courses (Free)",
    months: [
      "Weeks 1–2: Structured prompting, context packing & safe privacy habits",
      "Weeks 3–4: Automating weekly reports, SQL copilot basics & sheets workflows",
      "Weeks 5–6: Build 2 before/after workflow case studies to show employers",
    ],
  },
];

export default function ComebackHubPage() {
  const [breakDuration, setBreakDuration] = useState("2 years");
  const [breakReason, setBreakReason] = useState("family and caregiving responsibilities");
  const [targetRole, setTargetRole] = useState("Data Analyst");
  const [recentProof, setRecentProof] = useState(
    "completed SQL + Python projects and built a live revenue cohort dashboard"
  );
  const [copied, setCopied] = useState(false);

  const [pauseState, setPauseState] = useState<StreakPauseState>({ paused: false });

  useEffect(() => {
    setPauseState(getStreakPauseState());
  }, []);

  const gapStory = `I took a planned ${breakDuration} career break focused on ${breakReason}. During that time I stayed organized and curious, and over the last few months I intentionally ramped up for ${targetRole} roles — I ${recentProof}. I'm refreshed, fully available, and excited to contribute immediately with up-to-date skills.`;

  function handleCopyStory() {
    navigator.clipboard.writeText(gapStory).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handleTogglePause() {
    const next: StreakPauseState = pauseState.paused
      ? { paused: false }
      : {
          paused: true,
          reason: "Personal / caregiving pause",
          since: new Date().toISOString().slice(0, 10),
        };
    setStreakPauseState(next);
    setPauseState(next);
  }

  const buddyShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `Hi! I'm restarting my career targeting ${targetRole} using ParallelLearn's Career Comeback Hub. Could we do a quick 5-minute Sunday check-in on my weekly roadmap goal?`
  )}`;

  return (
    <LearningShell>
      <div className="space-y-8">
        {/* Hero */}
        <section className="pl-roadmap-canvas rounded-2xl border-2 border-slate-900/15 p-6 sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-slate-900 bg-yellow-200 px-3 py-1 text-xs font-extrabold text-slate-950 shadow-[0_2px_0_#0f172a]">
            <HeartHandshake className="h-3.5 w-3.5" />
            Career Comeback Hub · Zero Judgment, Clear Proof
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Returning After a Career Break? Start Strong Here.
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Whether you stepped away for parenting, health, higher studies, or a layoff — employers care about <strong>what you can build today</strong>. Follow a realistic part-time plan, craft a confident gap story, and publish your proof portfolio.
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <Link href="/diagnostic" className="pl-btn-primary text-sm">
              Take 3-Min Skill Check
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/portfolio" className="pl-btn-secondary text-sm">
              Open Proof Portfolio
            </Link>
            <button
              type="button"
              onClick={handleTogglePause}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 px-4 py-2 text-xs font-bold transition cursor-pointer ${
                pauseState.paused
                  ? "border-amber-600 bg-amber-100 text-amber-900"
                  : "border-slate-300 bg-white text-slate-700 hover:border-slate-900"
              }`}
            >
              {pauseState.paused ? (
                <>
                  <PlayCircle className="h-4 w-4 text-amber-700" />
                  Streak Paused ({pauseState.since}) — Resume
                </>
              ) : (
                <>
                  <PauseCircle className="h-4 w-4 text-slate-600" />
                  Pause Streak (Grace Mode)
                </>
              )}
            </button>
          </div>
        </section>

        {/* 3 Flexible Re-Entry Plans */}
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              Curated Flexible Re-Entry Plans
            </h2>
            <p className="text-xs text-slate-600 sm:text-sm">
              Realistic daily pacing designed for busy parents, caregivers, and professionals switching tracks.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {COMEBACK_PLANS.map((plan) => (
              <div
                key={plan.id}
                className="pl-card flex flex-col justify-between p-5 transition hover:border-slate-900 hover:shadow-[0_3px_0_#0f172a]"
              >
                <div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-[10.5px] font-bold text-emerald-800">
                    <CalendarDays className="h-3 w-3" />
                    {plan.pace}
                  </span>
                  <h3 className="mt-2.5 text-lg font-extrabold text-slate-900">
                    {plan.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">{plan.audience}</p>
                  <ul className="mt-4 space-y-2 text-xs text-slate-700">
                    {plan.months.map((step) => (
                      <li key={step} className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
                        {step}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[11px] font-semibold text-indigo-700">
                    Target Cert: {plan.certName}
                  </p>
                </div>

                <Link
                  href={`/roadmaps/${plan.roadmapSlug}`}
                  className="pl-btn-primary mt-5 w-full text-xs min-h-[38px]"
                >
                  Open Visual Roadmap →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* 60-Second Gap-Story Builder */}
        <section className="pl-card p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                <Sparkles className="h-3.5 w-3.5" />
                Confidence Tool
              </p>
              <h2 className="mt-0.5 text-xl font-extrabold text-slate-900">
                60-Second Gap-Story Interview Builder
              </h2>
              <p className="text-xs text-slate-600">
                Answer &ldquo;Tell me about the gap on your resume&rdquo; calmly, honestly, and with recent proof.
              </p>
            </div>
            <a
              href={buddyShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pl-btn-whatsapp"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Invite Accountability Buddy
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Break Duration</label>
              <input
                className="pl-input mt-1 text-sm"
                value={breakDuration}
                onChange={(e) => setBreakDuration(e.target.value)}
                placeholder="e.g., 18 months"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Target Role</label>
              <input
                className="pl-input mt-1 text-sm"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g., Data Analyst / Python Developer"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Brief Reason (keep simple &amp; positive)</label>
              <input
                className="pl-input mt-1 text-sm"
                value={breakReason}
                onChange={(e) => setBreakReason(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Recent Proof of Readiness</label>
              <input
                className="pl-input mt-1 text-sm"
                value={recentProof}
                onChange={(e) => setRecentProof(e.target.value)}
              />
            </div>
          </div>

          <div className="rounded-xl border-2 border-slate-900 bg-yellow-50 p-4">
            <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-600">
              Your Interview Script
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-900">
              &ldquo;{gapStory}&rdquo;
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopyStory}
                className="pl-btn-primary min-h-[38px] px-3.5 text-xs"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied!" : "Copy Script"}
              </button>
              <Link
                href={`/tutor?topic=${encodeURIComponent(`Mock interview coaching for my career break story targeting ${targetRole}: ${gapStory}`)}`}
                className="pl-btn-secondary min-h-[38px] px-3.5 text-xs"
              >
                <Bot className="h-3.5 w-3.5 text-indigo-600" />
                Practice with AI Tutor
              </Link>
            </div>
          </div>
        </section>
      </div>
    </LearningShell>
  );
}
