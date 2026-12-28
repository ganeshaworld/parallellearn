"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Clock,
  RotateCcw,
  Trophy,
  AlertTriangle,
  Sparkles,
} from "lucide-react";
import type { Question, TestRecord } from "@/types";
import { saveDemoSubmissionLocal } from "@/lib/dataStore";
import { findDemoTestBySlug } from "@/lib/demoData";
import { evaluateAttempt, type ScoreResult } from "@/lib/scoring";
import { calcPercent, isSupabaseConfigured } from "@/lib/utils";
import { Logo } from "@/components/Logo";

type PublicQuestion = Pick<Question, "id" | "question" | "options" | "subTopic">;
type SafeTest = {
  id: string;
  slug: string;
  title: string;
  topic: string;
  questions: PublicQuestion[];
};

type Phase = "intro" | "quiz" | "result";

export default function StudentTestPage() {
  const params = useParams<{ slug: string }>();
  const slug = typeof params.slug === "string" ? params.slug : "";

  const [test, setTest] = useState<SafeTest | null>(null);
  const [reviewQuestions, setReviewQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Student info
  const [studentName, setStudentName] = useState("");
  const [studentIdentifier, setStudentIdentifier] = useState("");
  const [timerMinutes, setTimerMinutes] = useState<number>(0);

  // Quiz state
  const [phase, setPhase] = useState<Phase>("intro");
  const [activeQuestions, setActiveQuestions] = useState<PublicQuestion[]>([]);
  const [isRetryMode, setIsRetryMode] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Result state
  const [result, setResult] = useState<ScoreResult | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setLoadError(null);
      try {
        // Fetch sanitized test payload from server API (no answer keys exposed!)
        const response = await fetch(`/api/tests/${encodeURIComponent(slug)}`);
        if (!response.ok) {
          // Demo localStorage fallback for freshly created tests before Supabase is connected
          if (!isSupabaseConfigured()) {
            const raw = window.localStorage.getItem("parallellearn_demo_v1");
            const parsed = raw ? (JSON.parse(raw) as { tests?: TestRecord[] }) : null;
            const localMatch = parsed?.tests?.find((t) => t.slug === slug && t.is_published);
            if (localMatch && active) {
              setTest({
                id: localMatch.id,
                slug: localMatch.slug,
                title: localMatch.title,
                topic: localMatch.topic,
                questions: localMatch.questions_json.map(({ id, question, options, subTopic }) => ({
                  id,
                  question,
                  options,
                  subTopic,
                })),
              });
              setActiveQuestions(localMatch.questions_json);
              setReviewQuestions(localMatch.questions_json);
              return;
            }
          }
          throw new Error("This test link was not found or is not published yet.");
        }
        const data = (await response.json()) as { test: SafeTest };
        if (!active) return;
        setTest(data.test);
        setActiveQuestions(data.test.questions);
      } catch (err) {
        if (!active) return;
        setLoadError(
          err instanceof Error ? err.message : "Could not load this test."
        );
      } finally {
        if (active) setLoading(false);
      }
    }
    if (slug) load();
    return () => {
      active = false;
    };
  }, [slug]);

  const finishQuiz = useCallback(
    async (finalAnswers: Record<string, number>) => {
      if (!test) return;

      // Retry-weak-topics mode grades against already-unlocked review questions
      if (isRetryMode) {
        const retryPool = reviewQuestions.filter((q) =>
          activeQuestions.some((aq) => aq.id === q.id)
        );
        const evalRes = evaluateAttempt(retryPool, finalAnswers);
        setResult(evalRes);
        setPhase("result");
        setSecondsLeft(null);
        return;
      }

      setSubmitting(true);
      setSubmitError(null);
      try {
        if (!isSupabaseConfigured()) {
          const demoFull =
            findDemoTestBySlug(test.slug) ??
            ({
              id: test.id,
              workspace_id: "demo",
              batch_id: null,
              slug: test.slug,
              title: test.title,
              topic: test.topic,
              questions_json: reviewQuestions,
              is_published: true,
              created_at: new Date().toISOString(),
            } as TestRecord);

          saveDemoSubmissionLocal(demoFull, studentName, studentIdentifier, finalAnswers);
          setReviewQuestions(demoFull.questions_json);
          setResult(evaluateAttempt(demoFull.questions_json, finalAnswers));
          setPhase("result");
          setSecondsLeft(null);
          return;
        }

        const response = await fetch("/api/submissions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            testSlug: test.slug,
            studentName: studentName.trim(),
            studentIdentifier: studentIdentifier.trim(),
            answers: finalAnswers,
          }),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Could not submit your answers.");
        }

        setReviewQuestions((data.review ?? []) as Question[]);
        setResult(data.evaluation as ScoreResult);
        setPhase("result");
        setSecondsLeft(null);
      } catch (err) {
        setSubmitError(
          err instanceof Error ? err.message : "Submission failed. Please retry."
        );
      } finally {
        setSubmitting(false);
      }
    },
    [test, isRetryMode, activeQuestions, reviewQuestions, studentName, studentIdentifier]
  );

  // Optional countdown timer
  useEffect(() => {
    if (phase !== "quiz" || secondsLeft === null) return;
    if (secondsLeft <= 0) {
      finishQuiz(answers);
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, secondsLeft, answers, finishQuiz]);

  function handleStartQuiz(e: React.FormEvent) {
    e.preventDefault();
    if (!test) return;
    if (!studentName.trim() || !studentIdentifier.trim()) return;
    setActiveQuestions(test.questions);
    setIsRetryMode(false);
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
    setSecondsLeft(timerMinutes > 0 ? timerMinutes * 60 : null);
    setPhase("quiz");
  }

  function handleRetryWeakTopics() {
    if (!test || !result) return;
    const weakSet = new Set(result.weakTopics);
    const weakQuestions = reviewQuestions.filter((q) =>
      weakSet.has(q.subTopic)
    );
    if (weakQuestions.length === 0) return;

    setActiveQuestions(weakQuestions);
    setIsRetryMode(true);
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
    setSecondsLeft(null);
    setPhase("quiz");
  }

  function formatTimer(secs: number): string {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <p className="text-sm font-medium text-slate-600">Loading test...</p>
      </div>
    );
  }

  if (loadError || !test) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4 text-center">
        <Logo href="/" />
        <div className="pl-card mt-6 max-w-md p-6">
          <h1 className="text-lg font-bold text-slate-900">Test Unavailable</h1>
          <p className="mt-2 text-sm text-slate-600">
            {loadError ?? "We couldn't find this test link."}
          </p>
          <Link href="/" className="pl-btn-primary mt-5 text-sm">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const currentQuestion = activeQuestions[currentIndex];
  const answeredCount = activeQuestions.filter(
    (q) => typeof answers[q.id] === "number"
  ).length;
  const progressPercent =
    activeQuestions.length > 0
      ? Math.round(((currentIndex + 1) / activeQuestions.length) * 100)
      : 0;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Minimal Distraction-Free Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-2xl items-center justify-between gap-3 px-4">
          <Logo href="/" compact />
          <div className="min-w-0 flex-1 text-center">
            <p className="truncate text-sm font-bold text-slate-900">
              {test.title}
            </p>
            {isRetryMode && (
              <p className="text-[11px] font-semibold text-amber-700">
                Weak-Topics Practice Mode
              </p>
            )}
          </div>
          {phase === "quiz" && secondsLeft !== null ? (
            <span
              className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold tabular-nums ${
                secondsLeft < 60
                  ? "bg-rose-50 text-rose-700"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {formatTimer(secondsLeft)}
            </span>
          ) : (
            <span className="w-9 shrink-0" />
          )}
        </div>
        {phase === "quiz" && (
          <div className="h-1 w-full bg-slate-100">
            <div
              className="h-full bg-indigo-600 transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-6 sm:py-8">
        {/* PHASE 1: INTRO */}
        {phase === "intro" && (
          <div className="pl-card p-6 sm:p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              <Sparkles className="h-3.5 w-3.5" />
              {test.topic} · {test.questions.length} Questions
            </span>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
              {test.title}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              No login required. Enter your details below to start and get instant topic-wise feedback with explanations.
            </p>

            <form onSubmit={handleStartQuiz} className="mt-6 space-y-4">
              <div>
                <label htmlFor="s-name" className="block text-sm font-semibold text-slate-800">
                  Full Name *
                </label>
                <input
                  id="s-name"
                  required
                  className="pl-input mt-1.5"
                  placeholder="Enter your name"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="s-id" className="block text-sm font-semibold text-slate-800">
                  Roll Number or Phone *
                </label>
                <input
                  id="s-id"
                  required
                  className="pl-input mt-1.5"
                  placeholder="e.g., 10A-01 or 9876543210"
                  value={studentIdentifier}
                  onChange={(e) => setStudentIdentifier(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="s-timer" className="block text-sm font-semibold text-slate-800">
                  Timer (Optional)
                </label>
                <select
                  id="s-timer"
                  className="pl-input mt-1.5"
                  value={timerMinutes}
                  onChange={(e) => setTimerMinutes(Number(e.target.value))}
                >
                  <option value={0}>Untimed — Learn at your own pace</option>
                  <option value={5}>5 Minutes</option>
                  <option value={10}>10 Minutes</option>
                  <option value={15}>15 Minutes</option>
                </select>
              </div>

              <button type="submit" className="pl-btn-primary mt-2 w-full py-3 text-base">
                Start Quiz
                <ArrowRight className="h-4.5 w-4.5" />
              </button>
            </form>
          </div>
        )}

        {/* PHASE 2: QUIZ */}
        {phase === "quiz" && currentQuestion && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>
                Question {currentIndex + 1} of {activeQuestions.length}
              </span>
              <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-slate-700">
                {currentQuestion.subTopic}
              </span>
            </div>

            <div className="pl-card p-5 sm:p-7">
              <h2 className="text-lg font-bold leading-snug text-slate-900 sm:text-xl">
                {currentQuestion.question}
              </h2>

              <div className="mt-5 space-y-2.5">
                {currentQuestion.options.map((option, optIdx) => {
                  const selected = answers[currentQuestion.id] === optIdx;
                  const letter = String.fromCharCode(65 + optIdx);
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [currentQuestion.id]: optIdx,
                        }))
                      }
                      className={`flex min-h-[52px] w-full items-center gap-3.5 rounded-xl border px-4 py-3 text-left text-sm font-medium transition cursor-pointer ${
                        selected
                          ? "border-indigo-600 bg-indigo-50 text-indigo-950 ring-2 ring-indigo-600/20"
                          : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                          selected
                            ? "bg-indigo-600 text-white"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="leading-snug">{option}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {submitError && (
              <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-700">
                {submitError}
              </p>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="pl-btn-secondary text-sm"
              >
                <ArrowLeft className="h-4 w-4" />
                Prev
              </button>

              {currentIndex < activeQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) =>
                      Math.min(activeQuestions.length - 1, i + 1)
                    )
                  }
                  className="pl-btn-primary text-sm"
                >
                  Next
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => finishQuiz(answers)}
                  className="pl-btn-primary bg-emerald-600 hover:bg-emerald-700 text-sm"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {submitting
                    ? "Submitting..."
                    : `Submit (${answeredCount}/${activeQuestions.length})`}
                </button>
              )}
            </div>

            {/* Quick question jumper */}
            <div className="flex flex-wrap justify-center gap-1.5 pt-2">
              {reviewQuestions
                .filter((rq) => activeQuestions.some((aq) => aq.id === rq.id))
                .map((q, idx) => {
                const isAnswered = typeof answers[q.id] === "number";
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-8 w-8 rounded-lg text-xs font-bold tabular-nums transition cursor-pointer ${
                      isCurrent
                        ? "bg-indigo-600 text-white"
                        : isAnswered
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-white border border-slate-200 text-slate-600"
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* PHASE 3: INSTANT RESULT */}
        {phase === "result" && result && (
          <div className="space-y-5">
            <div className="pl-card p-6 text-center sm:p-8">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <Trophy className="h-7 w-7" />
              </span>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                {isRetryMode ? "Practice Complete" : "Result Saved"} · {studentName}
              </p>
              <h1 className="mt-1 text-4xl font-extrabold tabular-nums text-slate-900">
                {result.score} / {result.totalQuestions}
              </h1>
              <p className="mt-1 text-sm font-semibold text-indigo-600">
                {calcPercent(result.score, result.totalQuestions)}% Accuracy
              </p>

              {/* Strong vs Weak Topic Chips */}
              <div className="mt-6 grid gap-3 text-left sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-800">
                    <CheckCircle2 className="h-4 w-4" />
                    Strong Topics
                  </p>
                  {result.strongTopics.length === 0 ? (
                    <p className="mt-2 text-xs text-emerald-700">
                      Keep practicing to unlock strong topics!
                    </p>
                  ) : (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {result.strongTopics.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-emerald-800 shadow-xs"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-800">
                    <AlertTriangle className="h-4 w-4" />
                    Weak Topics
                  </p>
                  {result.weakTopics.length === 0 ? (
                    <p className="mt-2 text-xs text-amber-800">
                      Zero weak topics — awesome mastery!
                    </p>
                  ) : (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {result.weakTopics.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-amber-900 shadow-xs"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
                {result.weakTopics.length > 0 && (
                  <button
                    type="button"
                    onClick={handleRetryWeakTopics}
                    className="pl-btn-primary bg-amber-600 hover:bg-amber-700 text-sm"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Retry Weak Topics
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setPhase("intro");
                    setIsRetryMode(false);
                    setActiveQuestions(test.questions);
                  }}
                  className="pl-btn-secondary text-sm"
                >
                  Retake Full Test
                </button>
              </div>
            </div>

            {/* Answer Review with Explanations */}
            <div className="pl-card divide-y divide-slate-100">
              <div className="px-5 py-3.5">
                <h2 className="text-base font-bold text-slate-900">
                  Answer Review &amp; Explanations
                </h2>
              </div>

              {reviewQuestions
                .filter((rq) => activeQuestions.some((aq) => aq.id === rq.id))
                .map((q, idx) => {
                const chosen = answers[q.id];
                const isCorrect = chosen === q.correctIndex;
                return (
                  <div key={q.id} className="p-5 space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold text-slate-900">
                        {idx + 1}. {q.question}
                      </p>
                      {isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                      ) : (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                      )}
                    </div>

                    <div className="text-xs space-y-1">
                      <p className="text-slate-600">
                        Your answer:{" "}
                        <strong className={isCorrect ? "text-emerald-700" : "text-rose-700"}>
                          {typeof chosen === "number"
                            ? `${String.fromCharCode(65 + chosen)}. ${q.options[chosen]}`
                            : "Skipped"}
                        </strong>
                      </p>
                      {!isCorrect && (
                        <p className="text-emerald-700">
                          Correct answer:{" "}
                          <strong>
                            {String.fromCharCode(65 + q.correctIndex)}.{" "}
                            {q.options[q.correctIndex]}
                          </strong>
                        </p>
                      )}
                    </div>

                    <div className="rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                      <span className="font-semibold text-slate-900">
                        Explanation ({q.subTopic}):
                      </span>{" "}
                      {q.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
