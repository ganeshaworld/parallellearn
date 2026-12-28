"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarDays, Clock, ArrowRight, Bot, CheckCircle2, Download } from "lucide-react";
import { downloadStudyPlanIcs } from "@/lib/calendarExport";

const PLAN_OPTIONS = [
  { slug: "git-github-beginner", label: "Git & GitHub Beginner" },
  { slug: "nodejs", label: "Node.js" },
  { slug: "frontend", label: "Frontend Developer" },
  { slug: "python", label: "Python" },
  { slug: "ai-engineer", label: "AI Engineer" },
  { slug: "class-10-maths", label: "Class 10 Maths" },
];

const DAILY_PACES = [
  { mins: 30, label: "30 min / day", style: "Steady pace" },
  { mins: 60, label: "1 hr / day", style: "Recommended" },
  { mins: 120, label: "2 hrs / day", style: "Fast track" },
];

function buildSevenDayPlan(topicLabel: string, mins: number) {
  const depth = mins >= 120 ? "deep build + practice" : mins >= 60 ? "learn + practice" : "bite-sized focus";
  return [
    { day: "Day 1", focus: `Core Fundamentals (${topicLabel})`, detail: `Map the big picture & check off Section 1 on the visual roadmap (${depth}).` },
    { day: "Day 2", focus: "Setup & Core Syntax / Concepts", detail: `Read official docs, run examples, and log ${mins} min in your Tracker.` },
    { day: "Day 3", focus: "Hands-On Practice Drills", detail: "Solve guided exercises and ask the AI Tutor to simplify any tricky sub-topic." },
    { day: "Day 4", focus: "Mini Project Milestone 1", detail: "Start a matching portfolio project and check off your first 2 milestones." },
    { day: "Day 5", focus: "Self-Test & Weak Areas", detail: "Take a quick MCQ quiz to surface weak sub-topics automatically." },
    { day: "Day 6", focus: "Weak-Topic Revision", detail: "Use Retry Weak Topics + review best-practice checklists in Guides." },
    { day: "Day 7", focus: "Weekly Review & Share", detail: "Check your 7-day streak in /tracker and share your progress on WhatsApp." },
  ];
}

export function HomeStudyPlanWidget() {
  const [selectedSlug, setSelectedSlug] = useState("nodejs");
  const [dailyMins, setDailyMins] = useState(60);

  const currentTrack =
    PLAN_OPTIONS.find((p) => p.slug === selectedSlug) ?? PLAN_OPTIONS[0];
  const plan = buildSevenDayPlan(currentTrack.label, dailyMins);

  return (
    <section className="border-y border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-5 lg:items-start">
          {/* Controls */}
          <div className="space-y-5 lg:col-span-2">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                Step 2 · Instant Study Plan
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Turn Any Roadmap Into a 7-Day Study Plan
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Pick a track and your daily study time to preview a followable weekly schedule linked straight to quizzes, projects, and the Progress Tracker.
              </p>
            </div>

            <div>
              <label
                htmlFor="home-plan-track"
                className="block text-xs font-bold uppercase tracking-wide text-slate-600"
              >
                Choose Track
              </label>
              <select
                id="home-plan-track"
                className="pl-input mt-1.5 font-semibold"
                value={selectedSlug}
                onChange={(e) => setSelectedSlug(e.target.value)}
              >
                {PLAN_OPTIONS.map((opt) => (
                  <option key={opt.slug} value={opt.slug}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                Daily Study Time
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {DAILY_PACES.map((pace) => {
                  const active = dailyMins === pace.mins;
                  return (
                    <button
                      key={pace.mins}
                      type="button"
                      onClick={() => setDailyMins(pace.mins)}
                      className={`rounded-xl border-2 p-2.5 text-center transition cursor-pointer ${
                        active
                          ? "border-slate-900 bg-yellow-200 text-slate-950 shadow-[0_2px_0_#0f172a]"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400"
                      }`}
                    >
                      <p className="text-xs font-extrabold">{pace.label}</p>
                      <p className="mt-0.5 text-[10px] font-medium text-slate-600">
                        {pace.style}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
              <Link
                href={`/roadmaps/${currentTrack.slug}`}
                className="pl-btn-primary text-sm"
              >
                Start {currentTrack.label} Roadmap
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/tutor?topic=${encodeURIComponent(`7-day study plan for ${currentTrack.label} (${dailyMins} min/day)`)}`}
                className="pl-btn-secondary text-sm"
              >
                <Bot className="h-4 w-4 text-indigo-600" />
                Customize with AI Tutor
              </Link>
            </div>
          </div>

          {/* 7-Day Blueprint Preview */}
          <div className="pl-roadmap-canvas rounded-2xl border-2 border-slate-900/15 p-5 sm:p-6 lg:col-span-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4.5 w-4.5 text-indigo-600" />
                <p className="text-sm font-extrabold text-slate-900">
                  {currentTrack.label} · 7-Day Plan
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-md bg-yellow-200 px-2.5 py-0.5 text-xs font-bold text-slate-900">
                <Clock className="h-3 w-3" />
                {Math.round(((dailyMins * 7) / 60) * 10) / 10} hrs total
              </span>
            </div>

            <ol className="mt-4 space-y-2.5">
              {plan.map((item) => (
                <li
                  key={item.day}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5"
                >
                  <span className="mt-0.5 shrink-0 rounded-md border border-slate-900 bg-yellow-200 px-2 py-0.5 text-[11px] font-extrabold text-slate-950">
                    {item.day}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-900 sm:text-sm">
                      {item.focus}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-slate-200" />
                </li>
              ))}
            </ol>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() =>
                  downloadStudyPlanIcs(
                    currentTrack.label,
                    plan.map((item, idx) => ({
                      dayOffset: idx,
                      title: `${item.day}: ${item.focus}`,
                      description: item.detail,
                      durationMinutes: dailyMins,
                    }))
                  )
                }
                className="pl-btn-secondary min-h-[34px] px-3 py-1 text-xs"
              >
                <Download className="h-3.5 w-3.5" />
                Add to Calendar (.ics)
              </button>
              <Link
                href="/tracker"
                className="text-xs font-bold text-indigo-700 hover:underline"
              >
                Track daily minutes &amp; streaks in My Tracker →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
