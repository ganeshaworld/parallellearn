export type WorkspaceMode = "institute" | "personal";

export interface Workspace {
  id: string;
  owner_id: string;
  name: string;
  mode: WorkspaceMode;
  logo_url: string | null;
  created_at: string;
}

export interface Batch {
  id: string;
  workspace_id: string;
  name: string;
  subject: string;
  grade_level: string;
  created_at: string;
}

export interface Student {
  id: string;
  workspace_id: string;
  batch_id: string | null;
  name: string;
  roll_no: string;
  parent_whatsapp: string;
  created_at: string;
}

export interface Question {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  subTopic: string;
  explanation: string;
}

export interface TestRecord {
  id: string;
  workspace_id: string;
  batch_id: string | null;
  slug: string;
  title: string;
  topic: string;
  questions_json: Question[];
  is_published: boolean;
  created_at: string;
}

export interface Submission {
  id: string;
  test_id: string;
  student_id: string | null;
  student_name: string;
  student_identifier: string;
  answers_json: Record<string, number>;
  score: number;
  total_questions: number;
  weak_topics: string[];
  strong_topics: string[];
  submitted_at: string;
}

export interface DashboardSnapshot {
  workspace: Workspace | null;
  batches: Batch[];
  students: Student[];
  tests: TestRecord[];
  submissions: Submission[];
  isDemo: boolean;
}

export interface GenerateQuestionsInput {
  topic: string;
  subTopics: string[];
  count: number;
  gradeLevel?: string;
  difficulty?: "easy" | "medium" | "hard";
}

export interface GenerateQuestionsResult {
  questions: Question[];
  provider: "gemini" | "mock";
  note?: string;
}

export type ReportLanguage = "en" | "hi";
