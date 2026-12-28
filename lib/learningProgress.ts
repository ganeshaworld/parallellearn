import type {
  ActivityEvent,
  NodeStatus,
  RoadmapItem,
  StudyLogEntry,
  WeeklyGoalSettings,
} from "@/types/learningHub";
import { createId } from "./utils";

const KEYS = {
  roadmapProgress: "pl_roadmap_progress_v1",
  customRoadmaps: "pl_custom_roadmaps_v1",
  courseProgress: "pl_course_progress_v1",
  projectStatus: "pl_project_status_v1",
  checklistProgress: "pl_checklist_progress_v1",
  newsletter: "pl_newsletter_v1",
  studyLogs: "pl_study_logs_v1",
  activityLog: "pl_activity_log_v1",
  goalSettings: "pl_goal_settings_v1",
  certStatus: "pl_cert_status_v1",
  streakPause: "pl_streak_pause_v1",
};

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota restrictions
  }
}

// -----------------------------------------------------------------------------
// Activity Log (powers streak & 7-day heatmap automatically)
// -----------------------------------------------------------------------------
export function getActivityLog(): ActivityEvent[] {
  return readJson<ActivityEvent[]>(KEYS.activityLog, []);
}

export function recordActivity(kind: ActivityEvent["kind"], label: string): void {
  const existing = getActivityLog();
  const next: ActivityEvent[] = [
    { id: createId("act"), kind, label, date: new Date().toISOString() },
    ...existing,
  ].slice(0, 200);
  writeJson(KEYS.activityLog, next);
}

// -----------------------------------------------------------------------------
// Roadmap Progress
// -----------------------------------------------------------------------------
export function getRoadmapProgressMap(): Record<string, Record<string, NodeStatus>> {
  return readJson(KEYS.roadmapProgress, {});
}

export function setRoadmapNodeStatus(
  roadmapSlug: string,
  nodeId: string,
  status: NodeStatus,
  label?: string
): Record<string, NodeStatus> {
  const all = getRoadmapProgressMap();
  const current = { ...(all[roadmapSlug] ?? {}) };
  if (status === "todo") {
    delete current[nodeId];
  } else {
    current[nodeId] = status;
  }
  all[roadmapSlug] = current;
  writeJson(KEYS.roadmapProgress, all);
  if (status === "done") {
    recordActivity("roadmap", label ? `Completed "${label}" (${roadmapSlug})` : `Completed node in ${roadmapSlug}`);
  }
  return current;
}

export function resetRoadmapProgress(roadmapSlug: string): void {
  const all = getRoadmapProgressMap();
  delete all[roadmapSlug];
  writeJson(KEYS.roadmapProgress, all);
}

export function getCustomRoadmaps(): RoadmapItem[] {
  return readJson(KEYS.customRoadmaps, []);
}

export function saveCustomRoadmap(roadmap: RoadmapItem): RoadmapItem[] {
  const list = getCustomRoadmaps();
  const next = [roadmap, ...list.filter((r) => r.slug !== roadmap.slug)];
  writeJson(KEYS.customRoadmaps, next);
  recordActivity("roadmap", `Created custom roadmap "${roadmap.title}"`);
  return next;
}

export function deleteCustomRoadmap(slug: string): RoadmapItem[] {
  const next = getCustomRoadmaps().filter((r) => r.slug !== slug);
  writeJson(KEYS.customRoadmaps, next);
  return next;
}

// -----------------------------------------------------------------------------
// Courses Progress
// -----------------------------------------------------------------------------
export function getCourseProgressMap(): Record<string, string[]> {
  return readJson(KEYS.courseProgress, {});
}

export function toggleCourseLessonDone(
  courseSlug: string,
  lessonId: string,
  label?: string
): string[] {
  const all = getCourseProgressMap();
  const existing = new Set(all[courseSlug] ?? []);
  let added = false;
  if (existing.has(lessonId)) {
    existing.delete(lessonId);
  } else {
    existing.add(lessonId);
    added = true;
  }
  const updated = Array.from(existing);
  all[courseSlug] = updated;
  writeJson(KEYS.courseProgress, all);
  if (added) {
    recordActivity("course", label ? `Finished lesson "${label}"` : `Completed lesson in ${courseSlug}`);
  }
  return updated;
}

// -----------------------------------------------------------------------------
// Project Portfolio Tracking (Status + Milestones + GitHub/Demo URL + Notes)
// -----------------------------------------------------------------------------
export type ProjectStatusValue = "saved" | "building" | "completed";

export interface ProjectTrackerRecord {
  status: ProjectStatusValue;
  url?: string;
  notes?: string;
  milestonesDone?: number[];
  updatedAt?: string;
}

export function getProjectStatusMap(): Record<string, ProjectTrackerRecord> {
  return readJson(KEYS.projectStatus, {});
}

export function setProjectStatus(
  projectId: string,
  status: ProjectStatusValue | null,
  patch?: { url?: string; notes?: string; label?: string }
): Record<string, ProjectTrackerRecord> {
  const all = getProjectStatusMap();
  if (!status) {
    delete all[projectId];
  } else {
    const prev = all[projectId];
    all[projectId] = {
      status,
      url: patch?.url !== undefined ? patch.url : prev?.url,
      notes: patch?.notes !== undefined ? patch.notes : prev?.notes,
      milestonesDone: prev?.milestonesDone ?? [],
      updatedAt: new Date().toISOString(),
    };
    if (status === "completed" && prev?.status !== "completed") {
      recordActivity("project", patch?.label ? `Built project "${patch.label}"` : `Completed project ${projectId}`);
    }
  }
  writeJson(KEYS.projectStatus, all);
  return all;
}

export function saveProjectMeta(
  projectId: string,
  patch: { url?: string; notes?: string }
): Record<string, ProjectTrackerRecord> {
  const all = getProjectStatusMap();
  const prev = all[projectId] ?? { status: "building" as ProjectStatusValue, milestonesDone: [] };
  all[projectId] = {
    ...prev,
    url: patch.url !== undefined ? patch.url : prev.url,
    notes: patch.notes !== undefined ? patch.notes : prev.notes,
    updatedAt: new Date().toISOString(),
  };
  writeJson(KEYS.projectStatus, all);
  return all;
}

export function toggleProjectMilestone(
  projectId: string,
  milestoneIdx: number,
  totalMilestones: number,
  projectTitle?: string
): Record<string, ProjectTrackerRecord> {
  const all = getProjectStatusMap();
  const prev = all[projectId] ?? { status: "building" as ProjectStatusValue, milestonesDone: [] };
  const set = new Set(prev.milestonesDone ?? []);
  let added = false;
  if (set.has(milestoneIdx)) {
    set.delete(milestoneIdx);
  } else {
    set.add(milestoneIdx);
    added = true;
  }
  const done = Array.from(set).sort((a, b) => a - b);
  const nextStatus: ProjectStatusValue =
    totalMilestones > 0 && done.length >= totalMilestones
      ? "completed"
      : done.length > 0 && prev.status === "saved"
      ? "building"
      : prev.status;

  all[projectId] = {
    ...prev,
    status: nextStatus,
    milestonesDone: done,
    updatedAt: new Date().toISOString(),
  };
  writeJson(KEYS.projectStatus, all);
  if (added) {
    recordActivity(
      "project",
      projectTitle
        ? `Milestone ${milestoneIdx + 1} done on "${projectTitle}"`
        : `Checked milestone on ${projectId}`
    );
  }
  return all;
}

// -----------------------------------------------------------------------------
// Best-Practice Checklist Progress
// -----------------------------------------------------------------------------
export function getChecklistProgressMap(): Record<string, number[]> {
  return readJson(KEYS.checklistProgress, {});
}

export function toggleChecklistItem(guideSlug: string, index: number): number[] {
  const all = getChecklistProgressMap();
  const set = new Set(all[guideSlug] ?? []);
  let added = false;
  if (set.has(index)) {
    set.delete(index);
  } else {
    set.add(index);
    added = true;
  }
  const updated = Array.from(set).sort((a, b) => a - b);
  all[guideSlug] = updated;
  writeJson(KEYS.checklistProgress, all);
  if (added) {
    recordActivity("checklist", `Checked best-practice item in ${guideSlug}`);
  }
  return updated;
}

// -----------------------------------------------------------------------------
// Manual Study Session Logs & Weekly Goals
// -----------------------------------------------------------------------------
export function getStudyLogs(): StudyLogEntry[] {
  return readJson<StudyLogEntry[]>(KEYS.studyLogs, []);
}

export function addStudyLog(entry: Omit<StudyLogEntry, "id" | "date">): StudyLogEntry[] {
  const list = getStudyLogs();
  const created: StudyLogEntry = {
    ...entry,
    id: createId("log"),
    date: new Date().toISOString(),
  };
  const next = [created, ...list];
  writeJson(KEYS.studyLogs, next);
  recordActivity("study_log", `Logged ${entry.minutes}m on "${entry.topic}"`);
  return next;
}

export function deleteStudyLog(id: string): StudyLogEntry[] {
  const next = getStudyLogs().filter((e) => e.id !== id);
  writeJson(KEYS.studyLogs, next);
  return next;
}

export function getWeeklyGoalSettings(): WeeklyGoalSettings {
  return readJson<WeeklyGoalSettings>(KEYS.goalSettings, {
    learnerName: "",
    parentWhatsApp: "",
    weeklyTopicsGoal: 6,
    weeklyHoursGoal: 8,
  });
}

export function saveWeeklyGoalSettings(settings: WeeklyGoalSettings): void {
  writeJson(KEYS.goalSettings, settings);
}

// -----------------------------------------------------------------------------
// Certifications Tracker
// -----------------------------------------------------------------------------
export type CertStatusValue = "interested" | "studying" | "certified";

export function getCertStatusMap(): Record<string, CertStatusValue> {
  return readJson(KEYS.certStatus, {});
}

export function setCertStatus(
  certId: string,
  status: CertStatusValue | null,
  label?: string
): Record<string, CertStatusValue> {
  const all = getCertStatusMap();
  if (!status) {
    delete all[certId];
  } else {
    all[certId] = status;
    if (status === "certified") {
      recordActivity("checklist", label ? `Earned certification: ${label}` : `Earned certification ${certId}`);
    }
  }
  writeJson(KEYS.certStatus, all);
  return all;
}

// -----------------------------------------------------------------------------
// Newsletter
// -----------------------------------------------------------------------------
export function saveNewsletterSubscription(email: string, tracks: string[]): void {
  const list = readJson<Array<{ email: string; tracks: string[]; createdAt: string }>>(
    KEYS.newsletter,
    []
  );
  const filtered = list.filter((entry) => entry.email.toLowerCase() !== email.toLowerCase());
  writeJson(KEYS.newsletter, [
    { email: email.trim(), tracks, createdAt: new Date().toISOString() },
    ...filtered,
  ]);
}

// -----------------------------------------------------------------------------
// Full JSON Backup Export / Import for Personal Tracking Data
// -----------------------------------------------------------------------------
export function exportAllTrackingData(): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      app: "ParallelLearn",
      version: 1,
      data: {
        roadmapProgress: getRoadmapProgressMap(),
        customRoadmaps: getCustomRoadmaps(),
        courseProgress: getCourseProgressMap(),
        projectStatus: getProjectStatusMap(),
        checklistProgress: getChecklistProgressMap(),
        studyLogs: getStudyLogs(),
        activityLog: getActivityLog(),
        goalSettings: getWeeklyGoalSettings(),
      },
    },
    null,
    2
  );
}

export function importAllTrackingData(rawJson: string): { ok: boolean; error?: string } {
  try {
    const parsed = JSON.parse(rawJson) as { data?: Record<string, unknown> };
    const data = parsed?.data;
    if (!data || typeof data !== "object") {
      return { ok: false, error: "Invalid backup file format (missing data object)." };
    }
    if (data.roadmapProgress) writeJson(KEYS.roadmapProgress, data.roadmapProgress);
    if (data.customRoadmaps) writeJson(KEYS.customRoadmaps, data.customRoadmaps);
    if (data.courseProgress) writeJson(KEYS.courseProgress, data.courseProgress);
    if (data.projectStatus) writeJson(KEYS.projectStatus, data.projectStatus);
    if (data.checklistProgress) writeJson(KEYS.checklistProgress, data.checklistProgress);
    if (data.studyLogs) writeJson(KEYS.studyLogs, data.studyLogs);
    if (data.activityLog) writeJson(KEYS.activityLog, data.activityLog);
    if (data.goalSettings) writeJson(KEYS.goalSettings, data.goalSettings);
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not parse JSON backup file." };
  }
}

// -----------------------------------------------------------------------------
// Compassionate Streak Pause (for parents, caregivers & career break returners)
// -----------------------------------------------------------------------------
export interface StreakPauseState {
  paused: boolean;
  reason?: string;
  since?: string;
}

export function getStreakPauseState(): StreakPauseState {
  return readJson(KEYS.streakPause, { paused: false });
}

export function setStreakPauseState(state: StreakPauseState): void {
  writeJson(KEYS.streakPause, state);
}

export function computeStreakDays(activity: ActivityEvent[]): number {
  if (activity.length === 0) return 0;
  const days = new Set(activity.map((a) => a.date.slice(0, 10)));
  let streak = 0;
  const cursor = new Date();
  // Allow streak to continue if user practiced today or yesterday
  const todayKey = cursor.toISOString().slice(0, 10);
  if (!days.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (days.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
