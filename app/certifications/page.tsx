"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  ExternalLink,
  Search,
  CheckCircle2,
  Clock,
  Bookmark,
  Sparkles,
  Flame,
} from "lucide-react";
import { LearningShell } from "@/components/LearningShell";
import { CERTIFICATIONS_DATA, type CertificationItem } from "@/lib/certificationsData";
import {
  getCertStatusMap,
  setCertStatus,
  type CertStatusValue,
} from "@/lib/learningProgress";

const TRACKS: Array<"All" | CertificationItem["track"] | "Free Only"> = [
  "All",
  "Free Only",
  "AI & Agents",
  "SQL & Data",
  "Python",
  "Cloud & DevOps",
  "Security",
];

export default function CertificationsPage() {
  const [track, setTrack] = useState<(typeof TRACKS)[number]>("All");
  const [query, setQuery] = useState("");
  const [statusMap, setStatusMap] = useState<Record<string, CertStatusValue>>({});

  useEffect(() => {
    setStatusMap(getCertStatusMap());
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q) setQuery(q);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CERTIFICATIONS_DATA.filter((cert) => {
      if (track === "Free Only" && cert.costTier !== "Free") return false;
      if (track !== "All" && track !== "Free Only" && cert.track !== track) return false;
      if (!q) return true;
      return (
        cert.name.toLowerCase().includes(q) ||
        cert.provider.toLowerCase().includes(q) ||
        cert.keyDomains.some((d) => d.toLowerCase().includes(q))
      );
    });
  }, [track, query]);

  const certifiedCount = Object.values(statusMap).filter((s) => s === "certified").length;
  const studyingCount = Object.values(statusMap).filter((s) => s === "studying").length;

  function handleSetStatus(cert: CertificationItem, value: CertStatusValue) {
    const current = statusMap[cert.id];
    const next = setCertStatus(cert.id, current === value ? null : value, cert.name);
    setStatusMap({ ...next });
  }

  return (
    <LearningShell>
      <div className="space-y-6">
        {/* Hero */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-900 bg-yellow-200 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-slate-950 shadow-[0_2px_0_#0f172a]">
              <Award className="h-3.5 w-3.5" />
              World-Class Credentials Guide
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              High-ROI Certifications for the Next 5–10 Years
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
              Globally respected free and paid certifications across Python, SQL, Data Analytics, AI Engineering, AI Agents, Cloud &amp; Security — mapped straight to your ParallelLearn roadmaps.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold shrink-0">
            <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-emerald-800 tabular-nums">
              {certifiedCount} Certified
            </span>
            {studyingCount > 0 && (
              <span className="rounded-md bg-indigo-100 px-2.5 py-1 text-indigo-800 tabular-nums">
                {studyingCount} Studying
              </span>
            )}
          </div>
        </div>

        {/* Pro Tip Strategy Strip */}
        <div className="pl-roadmap-canvas rounded-2xl border-2 border-slate-900/15 p-4 sm:p-5">
          <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-slate-900">
            <Sparkles className="h-4 w-4 text-indigo-600" />
            Recommended Free-First Student Strategy
          </p>
          <div className="mt-2 grid gap-2 text-xs text-slate-700 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <strong>1. Start Free (Month 1–2):</strong> Finish <em>Harvard CS50P</em> or <em>freeCodeCamp Python</em> + <em>Hugging Face / DeepLearning.AI</em> courses with real GitHub projects.
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <strong>2. Ship 3 Portfolio Projects:</strong> Hiring managers trust working deployed projects (e.g., Hybrid RAG, SQL Cohort Dashboard) more than badges alone.
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <strong>3. Add 1 Pro Exam (Month 3–6):</strong> Pick <strong>PL-300</strong> (Data), <strong>AWS AI Practitioner</strong> (AI), <strong>SAA-C03</strong> (Cloud), or <strong>CKA</strong> (DevOps).
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="pl-card p-4 space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              className="pl-input pl-10"
              placeholder="Search certifications (e.g., PL-300, AWS, CS50P, Hugging Face, CKA)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {TRACKS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTrack(t)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                  track === t
                    ? "border-slate-900 bg-yellow-300 text-slate-950"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((cert) => {
            const st = statusMap[cert.id];
            return (
              <div
                key={cert.id}
                className="pl-card flex flex-col justify-between p-5 transition hover:border-slate-900 hover:shadow-[0_3px_0_#0f172a]"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[10.5px] font-bold text-indigo-700">
                        {cert.track}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10.5px] font-bold ${
                          cert.costTier === "Free"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {cert.costTier}
                      </span>
                      {cert.highDemand5to10Yr && (
                        <span className="inline-flex items-center gap-0.5 rounded-md bg-yellow-200 px-2 py-0.5 text-[10px] font-extrabold text-slate-950">
                          <Flame className="h-2.5 w-2.5 text-amber-700" />
                          Top 5–10 Yr ROI
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-medium text-slate-500">
                      {cert.level}
                    </span>
                  </div>

                  <h2 className="mt-2.5 text-base font-extrabold text-slate-900">
                    {cert.name}
                  </h2>
                  <p className="text-xs font-semibold text-slate-500">
                    {cert.provider} · Prep: {cert.prepWeeks} · Validity: {cert.validity}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {cert.whyItMatters}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cert.keyDomains.map((d) => (
                      <span
                        key={d}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10.5px] font-medium text-slate-700"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 space-y-3 border-t border-slate-100 pt-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex gap-1.5">
                      {([
                        { id: "interested", label: "Save", icon: Bookmark },
                        { id: "studying", label: "Studying", icon: Clock },
                        { id: "certified", label: "Certified", icon: CheckCircle2 },
                      ] as const).map(({ id, label, icon: Icon }) => {
                        const active = st === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => handleSetStatus(cert, id)}
                            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                              active
                                ? id === "certified"
                                  ? "border-emerald-600 bg-emerald-100 text-emerald-800"
                                  : "border-indigo-600 bg-indigo-100 text-indigo-800"
                                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                            }`}
                          >
                            <Icon className="h-3 w-3" />
                            {label}
                          </button>
                        );
                      })}
                    </div>

                    <a
                      href={cert.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline"
                    >
                      Official Site
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="font-semibold text-slate-400">Prepare via:</span>
                    {cert.relatedRoadmaps.slice(0, 3).map((slug) => (
                      <Link
                        key={slug}
                        href={`/roadmaps/${slug}`}
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-700 hover:bg-indigo-100 hover:text-indigo-700"
                      >
                        /roadmaps/{slug}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </LearningShell>
  );
}
