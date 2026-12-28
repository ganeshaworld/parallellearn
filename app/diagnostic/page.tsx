"use client";

import { useState } from "react";
import Link from "next/link";
import { Compass, CheckCircle2, ArrowRight, Bot, RotateCcw } from "lucide-react";
import { LearningShell } from "@/components/LearningShell";

interface DiagQuestion {
  id: string;
  q: string;
  options: string[];
  correct: number;
  topic: string;
}

const DIAGNOSTIC_BANK: Record<
  string,
  { label: string; roadmapSlug: string; questions: DiagQuestion[] }
> = {
  python: {
    label: "Python",
    roadmapSlug: "python",
    questions: [
      { id: "p1", topic: "Mutability & Defaults", q: "Why avoid `def add(item, items=[])` in Python?", options: ["Syntax error", "Same list is reused across calls", "Runs slower", "Cannot append strings"], correct: 1 },
      { id: "p2", topic: "Data Structures", q: "Average lookup time in a Python `dict` is:", options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], correct: 2 },
      { id: "p3", topic: "Generators", q: "What does `yield` inside a function return?", options: ["A full list", "A lazy generator iterator", "None", "A tuple"], correct: 1 },
      { id: "p4", topic: "Concurrency", q: "Best built-in choice for 500 concurrent HTTP requests?", options: ["asyncio + httpx", "Nested for loop", "Recursion", "multiprocessing only"], correct: 0 },
    ],
  },
  sql: {
    label: "SQL",
    roadmapSlug: "sql",
    questions: [
      { id: "s1", topic: "Filtering", q: "Which operator checks for missing values in SQL?", options: ["= NULL", "IS NULL", "== ''", "EQUALS NULL"], correct: 1 },
      { id: "s2", topic: "Aggregations", q: "Which clause filters rows AFTER `GROUP BY`?", options: ["WHERE", "ORDER BY", "HAVING", "DISTINCT"], correct: 2 },
      { id: "s3", topic: "Window Functions", q: "To rank employees inside each department without collapsing rows, use:", options: ["GROUP BY dept", "RANK() OVER (PARTITION BY dept ...)", "DISTINCT dept", "UNION ALL"], correct: 1 },
      { id: "s4", topic: "Performance", q: "Why is cursor/keyset pagination faster than deep OFFSET?", options: ["Skips scanning discarded rows via index", "Disables transactions", "Uses random sorting", "Caches in browser"], correct: 0 },
    ],
  },
  "data-analyst": {
    label: "Data Analyst",
    roadmapSlug: "data-analyst",
    questions: [
      { id: "d1", topic: "Statistics", q: "Revenue has huge outliers. Best typical-order metric?", options: ["Mean", "Median", "Variance", "Sum"], correct: 1 },
      { id: "d2", topic: "Data Modeling", q: "In a star schema, a `sales_transactions` table is a:", options: ["Dimension table", "Fact table", "Lookup key", "Bridge file"], correct: 1 },
      { id: "d3", topic: "A/B Testing", q: "Stopping an A/B test the moment p < 0.05 is a:", options: ["Best practice", "Peeking trap (inflates false positives)", "Power boost", "Required step"], correct: 1 },
      { id: "d4", topic: "SQL Analytics", q: "To keep all users including those with 0 orders, use:", options: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "EXCEPT"], correct: 1 },
    ],
  },
  "ai-engineer": {
    label: "AI Engineer",
    roadmapSlug: "ai-engineer",
    questions: [
      { id: "a1", topic: "RAG", q: "What problem does Hybrid Search (BM25 + Dense Vector) solve?", options: ["Removes need for prompts", "Catches exact keywords/IDs alongside semantic meaning", "Eliminates database costs", "Trains weights faster"], correct: 1 },
      { id: "a2", topic: "Structured Outputs", q: "Best way to guarantee valid API fields from an LLM?", options: ["Ask politely in caps", "JSON Schema / Zod validation + fallback retry", "Increase temperature to 1.5", "Use regex only"], correct: 1 },
      { id: "a3", topic: "Evals", q: "Why maintain a golden dataset in CI?", options: ["Catch prompt/model quality regressions automatically", "Increase token usage", "Hide errors", "Avoid testing"], correct: 0 },
      { id: "a4", topic: "Security", q: "Text hidden inside an uploaded PDF telling the model to leak secrets is:", options: ["Fine-tuning", "Indirect prompt injection", "Tokenization", "Chunking"], correct: 1 },
    ],
  },
  "ai-agents": {
    label: "AI Agents",
    roadmapSlug: "ai-agents",
    questions: [
      { id: "g1", topic: "Architecture", q: "When should you pick a deterministic workflow over an autonomous agent?", options: ["When steps are predictable & strict reliability matters", "Never", "Only with 0 users", "When no API exists"], correct: 0 },
      { id: "g2", topic: "MCP", q: "What is MCP (Model Context Protocol)?", options: ["A CSS framework", "Standard interface connecting AI apps to tools & data sources", "A GPU cooling method", "A SQL join type"], correct: 1 },
      { id: "g3", topic: "Safety", q: "Before an agent sends an email or deletes rows, you should add:", options: ["Higher temperature", "Human-in-the-loop approval gate", "Infinite retries", "Disable logging"], correct: 1 },
      { id: "g4", topic: "Reliability", q: "Why set a max-step / token budget on agent loops?", options: ["Prevent runaway loops & surprise bills", "Disable memory", "Break JSON", "Slow responses"], correct: 0 },
    ],
  },
};

export default function DiagnosticPage() {
  const [selectedKey, setSelectedKey] = useState("python");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [done, setDone] = useState(false);

  const track = DIAGNOSTIC_BANK[selectedKey];
  const answeredAll = track.questions.every((q) => typeof answers[q.id] === "number");

  const score = track.questions.reduce(
    (sum, q) => sum + (answers[q.id] === q.correct ? 1 : 0),
    0
  );
  const weakTopics = track.questions
    .filter((q) => answers[q.id] !== q.correct)
    .map((q) => q.topic);
  const level =
    score >= 4 ? "Advanced / Production Ready" : score >= 2 ? "Intermediate — Close the Gaps" : "Foundation — Start Cleanly";

  function switchTrack(key: string) {
    setSelectedKey(key);
    setAnswers({});
    setDone(false);
  }

  return (
    <LearningShell>
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-900 bg-yellow-200 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-slate-950 shadow-[0_2px_0_#0f172a]">
            <Compass className="h-3.5 w-3.5" />
            3-Minute Skill-Gap Diagnostic
          </span>
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900">
            Find Your Exact Starting Level
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Answer 4 quick questions to identify what you already know, pinpoint weak areas, and jump directly into the right roadmap stage.
          </p>
        </div>

        {/* Track Selector */}
        <div className="flex flex-wrap gap-2">
          {Object.entries(DIAGNOSTIC_BANK).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => switchTrack(key)}
              className={`rounded-full border-2 px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                selectedKey === key
                  ? "border-slate-900 bg-yellow-300 text-slate-950"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {!done ? (
          <div className="space-y-4">
            {track.questions.map((item, idx) => (
              <div key={item.id} className="pl-card p-5 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-indigo-700">Question {idx + 1}</span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-600">
                    {item.topic}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-900 sm:text-base">{item.q}</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {item.options.map((opt, optIdx) => {
                    const selected = answers[item.id] === optIdx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: optIdx }))}
                        className={`rounded-xl border-2 px-3.5 py-2.5 text-left text-xs font-semibold transition cursor-pointer ${
                          selected
                            ? "border-slate-900 bg-yellow-200 text-slate-950"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <button
              type="button"
              disabled={!answeredAll}
              onClick={() => setDone(true)}
              className="pl-btn-primary w-full text-sm"
            >
              See My Recommended Level
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="pl-card p-6 sm:p-8 text-center space-y-4">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-7 w-7" />
            </span>
            <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
              {track.label} Diagnostic Result
            </p>
            <h2 className="text-2xl font-extrabold text-slate-900">{level}</h2>
            <p className="text-sm font-bold tabular-nums text-slate-700">
              Score: {score} / {track.questions.length}
            </p>

            {weakTopics.length > 0 ? (
              <div className="mx-auto max-w-md rounded-xl border border-amber-200 bg-amber-50 p-4 text-left">
                <p className="text-xs font-extrabold uppercase tracking-wide text-amber-800">
                  Focus First on These Gaps:
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {weakTopics.map((wt) => (
                    <span
                      key={wt}
                      className="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-amber-900 border border-amber-200"
                    >
                      {wt}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-sm font-semibold text-emerald-700">
                Perfect score! Jump straight to capstone projects and certifications.
              </p>
            )}

            <div className="flex flex-col justify-center gap-2.5 pt-2 sm:flex-row">
              <Link href={`/roadmaps/${track.roadmapSlug}`} className="pl-btn-primary text-sm">
                Open {track.label} Roadmap
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/tutor?topic=${encodeURIComponent(
                  `${track.label} study plan focusing on gaps: ${weakTopics.join(", ") || "advanced capstones"}`
                )}`}
                className="pl-btn-secondary text-sm"
              >
                <Bot className="h-4 w-4 text-indigo-600" />
                Get Gap Study Plan
              </Link>
              <button
                type="button"
                onClick={() => switchTrack(selectedKey)}
                className="pl-btn-secondary text-sm"
              >
                <RotateCcw className="h-4 w-4" />
                Retry
              </button>
            </div>
          </div>
        )}
      </div>
    </LearningShell>
  );
}
