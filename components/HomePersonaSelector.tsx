"use client";

import { useState } from "react";
import Link from "next/link";
import {
  GraduationCap,
  Briefcase,
  HeartHandshake,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

type PersonaId = "student" | "pro" | "comeback";

const PERSONAS: Record<
  PersonaId,
  {
    label: string;
    icon: typeof GraduationCap;
    headline: string;
    summary: string;
    bullets: string[];
    primaryHref: string;
    primaryLabel: string;
    secondaryHref: string;
    secondaryLabel: string;
  }
> = {
  student: {
    label: "Student / Fresher",
    icon: GraduationCap,
    headline: "Build Placement & Career Readiness From Zero",
    summary:
      "Follow visual roadmaps for Python, SQL, Data Analytics, AI Engineering, or AI Agents — verify your level with the Skill Check, earn free certs (CS50P, Hugging Face), and build a 1-page Proof Portfolio.",
    bullets: [
      "94 step-by-step flowcharts with sub-topics & free docs",
      "3-min skill-gap diagnostic + targeted study plans",
      "Free printable Proof Portfolio for resumes & internships",
    ],
    primaryHref: "/diagnostic",
    primaryLabel: "Take 3-Min Skill Check",
    secondaryHref: "/portfolio",
    secondaryLabel: "Open Proof Portfolio",
  },
  pro: {
    label: "Working Professional",
    icon: Briefcase,
    headline: "Upskill Into High-Demand AI & Data Roles After 9–5",
    summary:
      "Skip basics you already know, focus on production AI Agents, Hybrid RAG, SQL tuning, Kubernetes & System Design, and export daily study blocks straight to your calendar.",
    bullets: [
      "Beginner → Production masterpaths (next 5–10 yr demand)",
      "1-click .ics Google Calendar export for 30–60 min/day blocks",
      "High-ROI certifications guide (PL-300, AIF-C01, SAA-C03, CKA)",
    ],
    primaryHref: "/roadmaps/ai-engineer",
    primaryLabel: "Open AI Engineer Path",
    secondaryHref: "/certifications",
    secondaryLabel: "Explore Certifications",
  },
  comeback: {
    label: "Career Break Returner",
    icon: HeartHandshake,
    headline: "Restart Your Career With Confidence & Fresh Proof",
    summary:
      "Flexible 45-to-90-day re-entry plans built for parents, caregivers, sabbatical returners & switchers — with a Gap-Story Interview Coach and pause-friendly streaks.",
    bullets: [
      "Zero-burnout 30–45 min/day re-entry plans",
      "60-Second Gap-Story builder + AI Tutor mock practice",
      "Compassionate Streak Pause (Grace Mode) & buddy check-ins",
    ],
    primaryHref: "/comeback",
    primaryLabel: "Open Career Comeback Hub",
    secondaryHref: "/portfolio",
    secondaryLabel: "Build Proof Portfolio",
  },
};

export function HomePersonaSelector() {
  const [selected, setSelected] = useState<PersonaId>("student");
  const current = PERSONAS[selected];

  return (
    <section className="mx-auto max-w-6xl px-4 pt-10 pb-2 sm:px-6">
      <div className="rounded-2xl border-2 border-slate-900 bg-white p-5 shadow-[0_3px_0_#0f172a] sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
            Tailored For Your Goal — Who Are You?
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(PERSONAS) as PersonaId[]).map((id) => {
              const Icon = PERSONAS[id].icon;
              const active = selected === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelected(id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                    active
                      ? "border-slate-900 bg-yellow-300 text-slate-950"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {PERSONAS[id].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid gap-5 border-t border-slate-100 pt-5 md:grid-cols-3 md:items-center">
          <div className="md:col-span-2">
            <h2 className="text-xl font-extrabold text-slate-900">{current.headline}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{current.summary}</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-semibold text-slate-700">
              {current.bullets.map((b) => (
                <li key={b} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <Link href={current.primaryHref} className="pl-btn-primary text-sm">
              {current.primaryLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href={current.secondaryHref} className="pl-btn-secondary text-sm">
              {current.secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
