export type RoadmapCategory = "role" | "skill" | "best-practice" | "academic" | "custom";

export type NodeStatus = "todo" | "in_progress" | "done" | "skipped";

export interface RoadmapResource {
  title: string;
  url: string;
  type: "docs" | "article" | "video" | "course" | "practice";
}

export interface RoadmapNode {
  id: string;
  title: string;
  description: string;
  importance: "core" | "recommended" | "optional";
  estimatedHours?: string;
  subTopics?: string[];
  resources: RoadmapResource[];
  quizSlug?: string;
}

export interface RoadmapSection {
  id: string;
  title: string;
  description?: string;
  nodes: RoadmapNode[];
}

export interface RoadmapItem {
  slug: string;
  title: string;
  shortDescription: string;
  category: RoadmapCategory;
  badge?: string;
  estimatedWeeks?: string;
  isFeatured?: boolean;
  sections: RoadmapSection[];
  createdBy?: string;
}

export interface CourseLesson {
  id: string;
  title: string;
  duration: string;
  type: "video" | "lesson" | "project";
  summary: string;
}

export interface CourseItem {
  slug: string;
  title: string;
  description: string;
  kind: "video-course" | "lesson-pack";
  level: "Beginner" | "Intermediate" | "All Levels";
  totalLessons: number;
  projectCount?: number;
  totalDuration: string;
  tags: string[];
  relatedRoadmap?: string;
  lessons: CourseLesson[];
}

export interface ProjectIdea {
  id: string;
  title: string;
  summary: string;
  problemStatement: string;
  track: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedHours: string;
  skills: string[];
  techStack: string[];
  deliverables: string[];
  milestones: string[];
  architectureHint: string;
  evaluationCriteria: string[];
  relatedRoadmap?: string;
}

export interface InterviewQA {
  id: string;
  question: string;
  answer: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

export interface GuideItem {
  slug: string;
  title: string;
  summary: string;
  kind: "textual" | "interview" | "best-practice";
  category: string;
  readTime: string;
  publishedAt: string;
  content?: string[];
  checklist?: string[];
  qaList?: InterviewQA[];
}

export interface ChangelogEntry {
  date: string;
  title: string;
  summary: string;
  tags: string[];
}

export interface TutorMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  provider?: "gemini" | "mock";
  timestamp: string;
}

export interface StudyLogEntry {
  id: string;
  topic: string;
  category: "roadmap" | "project" | "course" | "quiz" | "revision";
  minutes: number;
  notes: string;
  date: string; // ISO string
}

export interface ActivityEvent {
  id: string;
  kind: "roadmap" | "project" | "course" | "checklist" | "study_log";
  label: string;
  date: string; // ISO string
}

export interface WeeklyGoalSettings {
  learnerName: string;
  parentWhatsApp: string;
  weeklyTopicsGoal: number;
  weeklyHoursGoal: number;
}
