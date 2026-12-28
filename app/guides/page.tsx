"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpenText,
  ChevronDown,
  ChevronUp,
  CheckSquare,
  Square,
  HelpCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import { LearningShell } from "@/components/LearningShell";
import { GUIDES_DATA } from "@/lib/coursesAndGuidesData";
import { getChecklistProgressMap, toggleChecklistItem } from "@/lib/learningProgress";
import type { GuideItem } from "@/types/learningHub";

export default function GuidesPage() {
  const [kind, setKind] = useState<"all" | "textual" | "interview" | "best-practice">("all");
  const [activeGuide, setActiveGuide] = useState<GuideItem | null>(null);
  const [openQaIds, setOpenQaIds] = useState<Record<string, boolean>>({});
  const [checkMap, setCheckMap] = useState<Record<string, number[]>>({});

  useEffect(() => {
    setCheckMap(getChecklistProgressMap());
  }, []);

  const filtered = GUIDES_DATA.filter((g) => kind === "all" || g.kind === kind);

  function toggleQa(id: string) {
    setOpenQaIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handleCheck(slug: string, idx: number) {
    const updated = toggleChecklistItem(slug, idx);
    setCheckMap((prev) => ({ ...prev, [slug]: updated }));
  }

  return (
    <LearningShell>
      <div className="space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            <BookOpenText className="h-3.5 w-3.5" />
            Guides, Interview Prep &amp; Checklists
          </span>
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900">
            Engineering Guides &amp; Best Practices
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
            Succinct textual guides, expandable interview Q&amp;A flashcards, and interactive best-practice checklists.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "All Resources" },
            { id: "textual", label: "Textual Guides" },
            { id: "interview", label: "Interview Q&A" },
            { id: "best-practice", label: "Best-Practice Checklists" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setKind(tab.id as typeof kind)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                kind === tab.id
                  ? "bg-indigo-600 text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((guide) => {
            const checkedCount = (checkMap[guide.slug] ?? []).length;
            const totalChecklist = guide.checklist?.length ?? 0;

            return (
              <div
                key={guide.slug}
                className="pl-card flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        guide.kind === "interview"
                          ? "bg-amber-50 text-amber-800"
                          : guide.kind === "best-practice"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-indigo-50 text-indigo-700"
                      }`}
                    >
                      {guide.kind === "interview" ? (
                        <HelpCircle className="h-3 w-3" />
                      ) : guide.kind === "best-practice" ? (
                        <ShieldCheck className="h-3 w-3" />
                      ) : (
                        <BookOpenText className="h-3 w-3" />
                      )}
                      {guide.kind === "interview"
                        ? "Interview Q&A"
                        : guide.kind === "best-practice"
                        ? "Checklist"
                        : "Guide"}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {guide.category} · {guide.readTime}
                    </span>
                  </div>

                  <h2 className="mt-3 text-base font-bold text-slate-900">
                    {guide.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {guide.summary}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                  <span className="text-[11px] font-medium text-slate-500">
                    {guide.kind === "best-practice"
                      ? `${checkedCount}/${totalChecklist} checked`
                      : guide.kind === "interview"
                      ? `${guide.qaList?.length ?? 0} questions`
                      : guide.publishedAt}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveGuide(guide)}
                    className="pl-btn-primary min-h-[36px] px-3.5 py-1.5 text-xs"
                  >
                    {guide.kind === "interview"
                      ? "Practice Q&A"
                      : guide.kind === "best-practice"
                      ? "Open Checklist"
                      : "Read Guide"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Guide Reader / Interview Q&A / Checklist Modal */}
      {activeGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="pl-card flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
                  {activeGuide.category} · {activeGuide.readTime}
                </p>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  {activeGuide.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                aria-label="Close guide"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {activeGuide.content?.map((para, idx) => (
                <p key={idx} className="text-sm leading-relaxed text-slate-700">
                  {para}
                </p>
              ))}

              {activeGuide.qaList && (
                <div className="space-y-2.5">
                  {activeGuide.qaList.map((qa) => {
                    const isOpen = !!openQaIds[qa.id];
                    return (
                      <div
                        key={qa.id}
                        className="rounded-xl border border-slate-200 bg-slate-50/70"
                      >
                        <button
                          type="button"
                          onClick={() => toggleQa(qa.id)}
                          className="flex w-full items-center justify-between gap-3 p-4 text-left cursor-pointer"
                        >
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wide text-indigo-600">
                              {qa.difficulty}
                            </span>
                            <p className="mt-0.5 text-sm font-semibold text-slate-900">
                              {qa.question}
                            </p>
                          </div>
                          {isOpen ? (
                            <ChevronUp className="h-4 w-4 shrink-0 text-slate-500" />
                          ) : (
                            <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="border-t border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-700 rounded-b-xl">
                            {qa.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {activeGuide.checklist && (
                <div className="space-y-2">
                  {activeGuide.checklist.map((item, idx) => {
                    const checked = (checkMap[activeGuide.slug] ?? []).includes(idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleCheck(activeGuide.slug, idx)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition cursor-pointer ${
                          checked
                            ? "border-emerald-200 bg-emerald-50/60 text-emerald-950"
                            : "border-slate-200 bg-white text-slate-800 hover:border-indigo-200"
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600" />
                        ) : (
                          <Square className="mt-0.5 h-4.5 w-4.5 shrink-0 text-slate-300" />
                        )}
                        <span className={checked ? "line-through opacity-80" : ""}>
                          {item}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-200 p-4">
              <Link
                href={`/tutor?topic=${encodeURIComponent(activeGuide.category)}`}
                className="pl-btn-primary text-xs min-h-[38px]"
              >
                Ask AI Tutor about this
              </Link>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                className="pl-btn-secondary text-xs min-h-[38px]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </LearningShell>
  );
}
