"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  GraduationCap,
  PlayCircle,
  BookOpen,
  CheckCircle2,
  Circle,
  X,
  ArrowRight,
  Clock,
} from "lucide-react";
import { LearningShell } from "@/components/LearningShell";
import { COURSES_DATA } from "@/lib/coursesAndGuidesData";
import { getCourseProgressMap, toggleCourseLessonDone } from "@/lib/learningProgress";
import type { CourseItem } from "@/types/learningHub";

export default function CoursesPage() {
  const [filter, setFilter] = useState<"all" | "video-course" | "lesson-pack">("all");
  const [progress, setProgress] = useState<Record<string, string[]>>({});
  const [activeCourse, setActiveCourse] = useState<CourseItem | null>(null);

  useEffect(() => {
    setProgress(getCourseProgressMap());
  }, []);

  const filtered = COURSES_DATA.filter((c) => filter === "all" || c.kind === filter);

  function handleToggleLesson(courseSlug: string, lessonId: string, label?: string) {
    const updated = toggleCourseLessonDone(courseSlug, lessonId, label);
    setProgress((prev) => ({ ...prev, [courseSlug]: updated }));
  }

  return (
    <LearningShell>
      <div className="space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            <GraduationCap className="h-3.5 w-3.5" />
            Courses &amp; Lesson Packs
          </span>
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900">
            Structured Video Courses &amp; Lessons
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
            Follow step-by-step video courses and hands-on lesson packs with built-in progress check-offs.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: `All (${COURSES_DATA.length})` },
            {
              id: "video-course",
              label: `Video Courses (${COURSES_DATA.filter((c) => c.kind === "video-course").length})`,
            },
            {
              id: "lesson-pack",
              label: `Lesson Packs (${COURSES_DATA.filter((c) => c.kind === "lesson-pack").length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as typeof filter)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                filter === tab.id
                  ? "bg-indigo-600 text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => {
            const doneIds = progress[course.slug] ?? [];
            const pct =
              course.lessons.length > 0
                ? Math.round((doneIds.length / course.lessons.length) * 100)
                : 0;
            return (
              <div
                key={course.slug}
                className="pl-card flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                      {course.kind === "video-course" ? (
                        <PlayCircle className="h-3 w-3" />
                      ) : (
                        <BookOpen className="h-3 w-3" />
                      )}
                      {course.kind === "video-course" ? "Video Course" : "Lesson Pack"}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500">
                      {course.level}
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-bold text-slate-900">
                    {course.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {course.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-slate-500">
                    <span>
                      {course.totalLessons}{" "}
                      {course.kind === "video-course" ? "videos" : "lessons"}
                    </span>
                    {course.projectCount && <span>· {course.projectCount} projects</span>}
                    <span className="inline-flex items-center gap-1">
                      · <Clock className="h-3 w-3" /> {course.totalDuration}
                    </span>
                  </div>
                </div>

                <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                  {pct > 0 && (
                    <div>
                      <div className="flex justify-between text-[11px] font-semibold text-emerald-700">
                        <span>Progress</span>
                        <span>{pct}%</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveCourse(course)}
                      className="pl-btn-primary flex-1 min-h-[38px] text-xs"
                    >
                      Open Syllabus
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    {course.relatedRoadmap && (
                      <Link
                        href={`/roadmaps/${course.relatedRoadmap}`}
                        className="pl-btn-secondary min-h-[38px] px-3 text-xs"
                      >
                        Roadmap
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Course Syllabus Drawer */}
      {activeCourse && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
                  {activeCourse.kind === "video-course" ? "Video Course" : "Lesson Pack"}
                </p>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  {activeCourse.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveCourse(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                aria-label="Close course syllabus"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              <p className="text-sm text-slate-600">{activeCourse.description}</p>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500 pt-2">
                Check off completed modules
              </p>

              {activeCourse.lessons.map((lesson) => {
                const done = (progress[activeCourse.slug] ?? []).includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => handleToggleLesson(activeCourse.slug, lesson.id, lesson.title)}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition cursor-pointer ${
                      done
                        ? "border-emerald-200 bg-emerald-50/50"
                        : "border-slate-200 bg-white hover:border-indigo-200"
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-900">
                          {lesson.title}
                        </p>
                        <span className="shrink-0 text-[11px] text-slate-500">
                          {lesson.duration}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">{lesson.summary}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2 border-t border-slate-200 p-4">
              <Link
                href={`/tutor?topic=${encodeURIComponent(activeCourse.title)}`}
                className="pl-btn-primary flex-1 text-sm"
              >
                Ask AI Tutor
              </Link>
              <Link href="/tracker" className="pl-btn-secondary text-sm">
                My Tracker
              </Link>
            </div>
          </div>
        </div>
      )}
    </LearningShell>
  );
}
