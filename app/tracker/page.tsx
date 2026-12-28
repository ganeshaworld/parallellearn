"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  Flame,
  Target,
  Map,
  FolderKanban,
  GraduationCap,
  CheckSquare,
  Clock,
  Plus,
  Trash2,
  Download,
  Upload,
  MessageCircle,
  ExternalLink,
  RotateCcw,
} from "lucide-react";
import { LearningShell } from "@/components/LearningShell";
import { ALL_ROADMAPS } from "@/lib/roadmapsData";
import { COURSES_DATA, GUIDES_DATA, PROJECTS_DATA } from "@/lib/coursesAndGuidesData";
import {
  addStudyLog,
  computeStreakDays,
  deleteStudyLog,
  exportAllTrackingData,
  getActivityLog,
  getChecklistProgressMap,
  getCourseProgressMap,
  getCustomRoadmaps,
  getProjectStatusMap,
  getRoadmapProgressMap,
  getStudyLogs,
  getWeeklyGoalSettings,
  importAllTrackingData,
  resetRoadmapProgress,
  saveWeeklyGoalSettings,
  type ProjectTrackerRecord,
} from "@/lib/learningProgress";
import { normalizeWhatsAppPhone } from "@/lib/whatsapp";
import { formatShortDate } from "@/lib/utils";
import type {
  ActivityEvent,
  NodeStatus,
  RoadmapItem,
  StudyLogEntry,
  WeeklyGoalSettings,
} from "@/types/learningHub";
import { Toast, type ToastMessage } from "@/components/Toast";

export default function TrackerPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [roadmapProgress, setRoadmapProgress] = useState<Record<string, Record<string, NodeStatus>>>({});
  const [customRoadmaps, setCustomRoadmaps] = useState<RoadmapItem[]>([]);
  const [courseProgress, setCourseProgress] = useState<Record<string, string[]>>({});
  const [projectMap, setProjectMap] = useState<Record<string, ProjectTrackerRecord>>({});
  const [checklistMap, setChecklistMap] = useState<Record<string, number[]>>({});
  const [studyLogs, setStudyLogs] = useState<StudyLogEntry[]>([]);
  const [activity, setActivity] = useState<ActivityEvent[]>([]);
  const [goals, setGoals] = useState<WeeklyGoalSettings>({
    learnerName: "",
    parentWhatsApp: "",
    weeklyTopicsGoal: 6,
    weeklyHoursGoal: 8,
  });
  const [editingGoals, setEditingGoals] = useState(false);
  const [reportLang, setReportLang] = useState<"en" | "hi">("en");
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Study Log form
  const [logTopic, setLogTopic] = useState("");
  const [logCategory, setLogCategory] = useState<StudyLogEntry["category"]>("roadmap");
  const [logMinutes, setLogMinutes] = useState(45);
  const [logNotes, setLogNotes] = useState("");

  function reloadAll() {
    setRoadmapProgress(getRoadmapProgressMap());
    setCustomRoadmaps(getCustomRoadmaps());
    setCourseProgress(getCourseProgressMap());
    setProjectMap(getProjectStatusMap());
    setChecklistMap(getChecklistProgressMap());
    setStudyLogs(getStudyLogs());
    setActivity(getActivityLog());
    setGoals(getWeeklyGoalSettings());
  }

  useEffect(() => {
    reloadAll();
  }, []);

  const allRoadmaps = useMemo(
    () => [...customRoadmaps, ...ALL_ROADMAPS],
    [customRoadmaps]
  );

  // Summary KPIs
  const totalTopicsDone = Object.values(roadmapProgress).reduce(
    (sum, map) => sum + Object.values(map).filter((s) => s === "done").length,
    0
  );
  const totalTopicsInProg = Object.values(roadmapProgress).reduce(
    (sum, map) => sum + Object.values(map).filter((s) => s === "in_progress").length,
    0
  );
  const activeRoadmaps = useMemo(() => {
    return allRoadmaps
      .map((rm) => {
        const prog = roadmapProgress[rm.slug] ?? {};
        const vals = Object.values(prog);
        const done = vals.filter((s) => s === "done").length;
        const inProg = vals.filter((s) => s === "in_progress").length;
        const skipped = vals.filter((s) => s === "skipped").length;
        const total = rm.sections.reduce((acc, s) => acc + s.nodes.length, 0);
        return {
          roadmap: rm,
          done,
          inProg,
          skipped,
          total,
          pct: total > 0 ? Math.round((done / total) * 100) : 0,
        };
      })
      .filter((item) => item.done + item.inProg + item.skipped > 0)
      .sort((a, b) => b.pct - a.pct);
  }, [allRoadmaps, roadmapProgress]);

  const projectsDone = PROJECTS_DATA.filter((p) => projectMap[p.id]?.status === "completed").length;
  const projectsBuilding = PROJECTS_DATA.filter((p) => projectMap[p.id]?.status === "building").length;
  const lessonsDone = Object.values(courseProgress).reduce((sum, arr) => sum + arr.length, 0);
  const totalCourseLessons = COURSES_DATA.reduce((sum, c) => sum + c.lessons.length, 0);
  const checklistsDone = Object.values(checklistMap).reduce((sum, arr) => sum + arr.length, 0);
  const totalChecklistItems = GUIDES_DATA.reduce((sum, g) => sum + (g.checklist?.length ?? 0), 0);

  const totalMinutesLogged = studyLogs.reduce((sum, e) => sum + e.minutes, 0);
  const streakDays = computeStreakDays(activity);

  // Last 7 days activity bars
  const last7Days = useMemo(() => {
    const days: Array<{ key: string; label: string; count: number; minutes: number }> = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString("en-IN", { weekday: "short" });
      const count = activity.filter((a) => a.date.slice(0, 10) === key).length;
      const minutes = studyLogs
        .filter((s) => s.date.slice(0, 10) === key)
        .reduce((sum, s) => sum + s.minutes, 0);
      days.push({ key, label, count, minutes });
    }
    return days;
  }, [activity, studyLogs]);

  const weeklyHoursLogged = Math.round(
    (last7Days.reduce((s, d) => s + d.minutes, 0) / 60) * 10
  ) / 10;
  const weeklyActionsDone = last7Days.reduce((s, d) => s + d.count, 0);
  const maxDayCount = Math.max(1, ...last7Days.map((d) => d.count));

  function handleAddStudyLog(e: React.FormEvent) {
    e.preventDefault();
    if (!logTopic.trim()) return;
    addStudyLog({
      topic: logTopic.trim(),
      category: logCategory,
      minutes: Math.max(5, Math.min(600, Number(logMinutes) || 30)),
      notes: logNotes.trim(),
    });
    setLogTopic("");
    setLogNotes("");
    setLogMinutes(45);
    reloadAll();
    setToast({ type: "success", text: "Study session logged!" });
  }

  function handleDeleteLog(id: string) {
    deleteStudyLog(id);
    reloadAll();
  }

  function handleSaveGoals(e: React.FormEvent) {
    e.preventDefault();
    saveWeeklyGoalSettings(goals);
    setEditingGoals(false);
    setToast({ type: "success", text: "Weekly goals updated!" });
  }

  function handleExportBackup() {
    const json = exportAllTrackingData();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `parallellearn-tracker-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setToast({ type: "success", text: "Tracking backup exported as JSON!" });
  }

  function handleImportBackup(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importAllTrackingData(String(reader.result ?? ""));
      if (!res.ok) {
        setToast({ type: "error", text: res.error ?? "Import failed." });
      } else {
        reloadAll();
        setToast({ type: "success", text: "Tracking backup restored!" });
      }
      if (fileInputRef.current) fileInputRef.current.value = "";
    };
    reader.readAsText(file);
  }

  function handleResetRoadmap(slug: string, title: string) {
    if (!window.confirm(`Reset all tracked progress for "${title}"?`)) return;
    resetRoadmapProgress(slug);
    reloadAll();
    setToast({ type: "success", text: `Progress reset for ${title}.` });
  }

  const displayName = goals.learnerName.trim() || "Learner";
  const phone = normalizeWhatsAppPhone(goals.parentWhatsApp);
  const waText =
    reportLang === "hi"
      ? `साप्ताहिक अध्ययन ट्रैकर रिपोर्ट (ParallelLearn) - ${displayName}: ${totalTopicsDone} रोडमैप विषय पूर्ण, ${projectsDone}/${PROJECTS_DATA.length} प्रोजेक्ट्स पूर्ण, ${lessonsDone} पाठ पूर्ण, ${weeklyHoursLogged} घंटे इस सप्ताह (${streakDays} दिन की स्ट्रीक)!`
      : `Weekly Study Tracker Report (ParallelLearn) - ${displayName}: ${totalTopicsDone} roadmap topics done, ${projectsDone}/${PROJECTS_DATA.length} projects built, ${lessonsDone} course lessons done, ${weeklyHoursLogged} hrs logged this week (${streakDays}-day streak).`;
  const waUrl = phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent(waText)}`
    : `https://wa.me/?text=${encodeURIComponent(waText)}`;

  return (
    <LearningShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-yellow-200 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-900">
              <Activity className="h-3.5 w-3.5" />
              Unified Tracking System
            </span>
            <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900">
              My Learning Progress Tracker
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
              Track every roadmap topic, project milestone, course lesson, study session, streak, and weekly goal — with instant JSON backup and WhatsApp sharing.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExportBackup}
              className="pl-btn-secondary min-h-[38px] px-3 py-1.5 text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              Backup JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="pl-btn-secondary min-h-[38px] px-3 py-1.5 text-xs"
            >
              <Upload className="h-3.5 w-3.5" />
              Restore
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={handleImportBackup}
            />
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setReportLang("en")}
                className={`rounded-md px-2 py-1 cursor-pointer ${
                  reportLang === "en" ? "bg-slate-900 text-white" : "text-slate-600"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setReportLang("hi")}
                className={`rounded-md px-2 py-1 cursor-pointer ${
                  reportLang === "hi" ? "bg-slate-900 text-white" : "text-slate-600"
                }`}
              >
                हिन्दी
              </button>
            </div>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pl-btn-whatsapp"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Share Weekly Summary
            </a>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          <div className="pl-card p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Streak</span>
              <Flame className="h-4 w-4 text-amber-500" />
            </div>
            <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900">
              {streakDays}d
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">Active days in a row</p>
          </div>

          <div className="pl-card p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Roadmap Topics</span>
              <Map className="h-4 w-4 text-indigo-600" />
            </div>
            <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900">
              {totalTopicsDone}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              {totalTopicsInProg} in progress
            </p>
          </div>

          <div className="pl-card p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Projects Built</span>
              <FolderKanban className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900">
              {projectsDone}/{PROJECTS_DATA.length}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              {projectsBuilding} building now
            </p>
          </div>

          <div className="pl-card p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Courses &amp; Guides</span>
              <GraduationCap className="h-4 w-4 text-indigo-600" />
            </div>
            <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900">
              {lessonsDone}/{totalCourseLessons}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              {checklistsDone}/{totalChecklistItems} checklist items
            </p>
          </div>

          <div className="pl-card p-4 col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Hours Logged</span>
              <Clock className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900">
              {(totalMinutesLogged / 60).toFixed(1)}h
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              {weeklyHoursLogged}h this week
            </p>
          </div>
        </div>

        {/* 7-Day Activity + Weekly Goal + Study Session Logger */}
        <div className="grid gap-6 lg:grid-cols-5">
          {/* 7-Day Heatmap & Goals */}
          <section className="pl-card p-5 space-y-5 lg:col-span-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Target className="h-4.5 w-4.5 text-indigo-600" />
                <h2 className="text-base font-bold text-slate-900">
                  Last 7 Days Activity &amp; Weekly Goals
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditingGoals((v) => !v)}
                className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
              >
                {editingGoals ? "Close" : "Edit Goals"}
              </button>
            </div>

            {editingGoals && (
              <form
                onSubmit={handleSaveGoals}
                className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2"
              >
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700">
                    Your Name (for WhatsApp report)
                  </label>
                  <input
                    className="pl-input mt-1 bg-white text-xs"
                    placeholder="e.g., Aarav Sharma"
                    value={goals.learnerName}
                    onChange={(e) => setGoals({ ...goals, learnerName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700">
                    Parent / Mentor WhatsApp
                  </label>
                  <input
                    className="pl-input mt-1 bg-white text-xs"
                    placeholder="e.g., 9876543210"
                    value={goals.parentWhatsApp}
                    onChange={(e) => setGoals({ ...goals, parentWhatsApp: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700">
                    Weekly Actions Goal
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    className="pl-input mt-1 bg-white text-xs"
                    value={goals.weeklyTopicsGoal}
                    onChange={(e) =>
                      setGoals({ ...goals, weeklyTopicsGoal: Number(e.target.value) || 6 })
                    }
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700">
                    Weekly Hours Goal
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={80}
                    className="pl-input mt-1 bg-white text-xs"
                    value={goals.weeklyHoursGoal}
                    onChange={(e) =>
                      setGoals({ ...goals, weeklyHoursGoal: Number(e.target.value) || 8 })
                    }
                  />
                </div>
                <button type="submit" className="pl-btn-primary sm:col-span-2 text-xs min-h-[38px]">
                  Save Weekly Goals
                </button>
              </form>
            )}

            {/* 7-day bars */}
            <div className="grid grid-cols-7 gap-2 items-end h-32 pt-4">
              {last7Days.map((day) => {
                const heightPct = day.count === 0 ? 6 : Math.max(18, Math.round((day.count / maxDayCount) * 100));
                return (
                  <div key={day.key} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <span className="text-[10px] font-bold tabular-nums text-slate-500">
                      {day.count > 0 ? day.count : ""}
                    </span>
                    <div
                      title={`${day.label}: ${day.count} actions, ${day.minutes}m logged`}
                      className={`w-full rounded-lg border transition ${
                        day.count > 0
                          ? "bg-emerald-500 border-emerald-700"
                          : "bg-slate-100 border-slate-200"
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                    <span className="text-[11px] font-semibold text-slate-600">
                      {day.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Goal progress bars */}
            <div className="grid gap-4 sm:grid-cols-2 pt-2 border-t border-slate-100">
              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700">Weekly Check-offs</span>
                  <span className="tabular-nums text-indigo-700">
                    {weeklyActionsDone} / {goals.weeklyTopicsGoal}
                  </span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-600"
                    style={{
                      width: `${Math.min(100, Math.round((weeklyActionsDone / Math.max(1, goals.weeklyTopicsGoal)) * 100))}%`,
                    }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700">Weekly Study Hours</span>
                  <span className="tabular-nums text-emerald-700">
                    {weeklyHoursLogged} / {goals.weeklyHoursGoal}h
                  </span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{
                      width: `${Math.min(100, Math.round((weeklyHoursLogged / Math.max(1, goals.weeklyHoursGoal)) * 100))}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Log Study Session Form */}
          <form onSubmit={handleAddStudyLog} className="pl-card p-5 space-y-3 lg:col-span-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Plus className="h-4.5 w-4.5 text-indigo-600" />
              Log Study Session
            </h2>
            <p className="text-xs text-slate-500">
              Record offline reading, coaching classes, or coding sessions.
            </p>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Topic / Chapter *</label>
              <input
                className="pl-input mt-1 text-sm"
                placeholder="e.g., Node.js Streams & Buffers"
                value={logTopic}
                onChange={(e) => setLogTopic(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Category</label>
                <select
                  className="pl-input mt-1 text-xs"
                  value={logCategory}
                  onChange={(e) => setLogCategory(e.target.value as StudyLogEntry["category"])}
                >
                  <option value="roadmap">Roadmap</option>
                  <option value="project">Project</option>
                  <option value="course">Course / Video</option>
                  <option value="quiz">Quiz / Test</option>
                  <option value="revision">Revision</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Minutes</label>
                <input
                  type="number"
                  min={5}
                  max={600}
                  className="pl-input mt-1 text-sm"
                  value={logMinutes}
                  onChange={(e) => setLogMinutes(Number(e.target.value) || 30)}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Key Takeaway / Note</label>
              <input
                className="pl-input mt-1 text-xs"
                placeholder="What did you learn or need to revise?"
                value={logNotes}
                onChange={(e) => setLogNotes(e.target.value)}
              />
            </div>

            <button type="submit" className="pl-btn-primary w-full text-sm">
              <Plus className="h-4 w-4" />
              Save Session
            </button>
          </form>
        </div>

        {/* Active Roadmaps Progress Table */}
        <section className="pl-card p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900">
              Active Roadmaps ({activeRoadmaps.length})
            </h2>
            <Link href="/roadmaps" className="text-xs font-semibold text-indigo-600 hover:underline">
              Browse all roadmaps →
            </Link>
          </div>

          {activeRoadmaps.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
              You haven&apos;t tracked any roadmap topics yet. Open{" "}
              <Link href="/roadmaps/nodejs" className="font-semibold text-indigo-600 hover:underline">
                Node.js
              </Link>{" "}
              or{" "}
              <Link href="/roadmaps/git-github-beginner" className="font-semibold text-indigo-600 hover:underline">
                Git &amp; GitHub Beginner
              </Link>{" "}
              to check off your first milestone!
            </div>
          ) : (
            <div className="mt-4 divide-y divide-slate-100">
              {activeRoadmaps.map((item) => (
                <div
                  key={item.roadmap.slug}
                  className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/roadmaps/${item.roadmap.slug}`}
                        className="font-bold text-slate-900 hover:text-indigo-600"
                      >
                        {item.roadmap.title}
                      </Link>
                      <span className="rounded bg-yellow-200 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-slate-900">
                        {item.pct}%
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {item.done}/{item.total} completed
                      {item.inProg > 0 ? ` · ${item.inProg} in progress` : ""}
                      {item.skipped > 0 ? ` · ${item.skipped} skipped` : ""}
                    </p>
                    <div className="mt-2 h-2 max-w-md overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Link
                      href={`/roadmaps/${item.roadmap.slug}`}
                      className="pl-btn-secondary min-h-[34px] px-3 py-1 text-xs"
                    >
                      Resume
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleResetRoadmap(item.roadmap.slug, item.roadmap.title)}
                      className="rounded-lg border border-slate-200 p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                      aria-label={`Reset ${item.roadmap.title}`}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Project Portfolio Tracker & Recent Logs */}
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="pl-card p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900">
                Tracked Projects
              </h2>
              <Link href="/projects" className="text-xs font-semibold text-indigo-600 hover:underline">
                Open Projects →
              </Link>
            </div>
            <div className="mt-4 space-y-2.5">
              {PROJECTS_DATA.filter((p) => !!projectMap[p.id]).length === 0 ? (
                <p className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-500">
                  Bookmark or start building a project on{" "}
                  <Link href="/projects" className="font-semibold text-indigo-600 hover:underline">
                    /projects
                  </Link>{" "}
                  to track milestones and GitHub links here.
                </p>
              ) : (
                PROJECTS_DATA.filter((p) => !!projectMap[p.id]).map((proj) => {
                  const rec = projectMap[proj.id];
                  const mDone = rec.milestonesDone?.length ?? 0;
                  return (
                    <div
                      key={proj.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-slate-900 truncate">
                          {proj.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          Status: <strong className="capitalize">{rec.status}</strong> · {mDone}/{proj.milestones.length} milestones
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        {rec.url && (
                          <a
                            href={rec.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg border border-slate-200 bg-white p-1.5 text-indigo-600 hover:bg-indigo-50"
                            aria-label={`Open ${proj.title} link`}
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <Link
                          href="/projects"
                          className="text-xs font-semibold text-indigo-600 hover:underline"
                        >
                          Manage
                        </Link>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>

          <section className="pl-card p-5">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CheckSquare className="h-4.5 w-4.5 text-emerald-600" />
              Recent Study Logs &amp; Activity
            </h2>

            {studyLogs.length === 0 && activity.length === 0 ? (
              <p className="mt-4 rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-500">
                No activity logged yet. Check off a roadmap node or log your first study session above!
              </p>
            ) : (
              <div className="mt-4 space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {studyLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-start justify-between gap-2 rounded-xl border border-indigo-100 bg-indigo-50/40 p-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-slate-900">
                        {log.topic} · <span className="text-indigo-700">{log.minutes} min</span>
                      </p>
                      {log.notes && <p className="mt-0.5 text-slate-600">{log.notes}</p>}
                      <p className="mt-1 text-[10px] uppercase tracking-wide text-slate-400">
                        {log.category} · {formatShortDate(log.date)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteLog(log.id)}
                      className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                      aria-label="Delete study log"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}

                {activity.slice(0, 12).map((act) => (
                  <div
                    key={act.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-white px-3 py-2 text-xs text-slate-700"
                  >
                    <span className="truncate">{act.label}</span>
                    <span className="shrink-0 text-[10px] text-slate-400">
                      {formatShortDate(act.date)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </LearningShell>
  );
}
