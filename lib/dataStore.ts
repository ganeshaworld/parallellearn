import type {
  Batch,
  DashboardSnapshot,
  Question,
  Student,
  Submission,
  TestRecord,
  Workspace,
  WorkspaceMode,
} from "@/types";
import { createClient } from "@/lib/supabase/client";
import { getInitialDemoSnapshot } from "@/lib/demoData";
import { evaluateAttempt } from "@/lib/scoring";
import { createId, generateUniqueSlug, isSupabaseConfigured } from "@/lib/utils";

const DEMO_STORAGE_KEY = "parallellearn_demo_v1";

function readDemoStore(): DashboardSnapshot {
  if (typeof window === "undefined") {
    return getInitialDemoSnapshot();
  }
  try {
    const raw = window.localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) {
      const initial = getInitialDemoSnapshot();
      window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw) as DashboardSnapshot;
    return { ...parsed, isDemo: true };
  } catch {
    return getInitialDemoSnapshot();
  }
}

function writeDemoStore(snapshot: DashboardSnapshot): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      DEMO_STORAGE_KEY,
      JSON.stringify({ ...snapshot, isDemo: true })
    );
  } catch {
    // Ignore storage quota errors in restricted browsers
  }
}

export function resetDemoStore(): DashboardSnapshot {
  const initial = getInitialDemoSnapshot();
  writeDemoStore(initial);
  return initial;
}

export async function loadDashboardSnapshot(): Promise<DashboardSnapshot> {
  if (!isSupabaseConfigured()) {
    return readDemoStore();
  }

  const supabase = createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("Please sign in to access your workspace.");
  }

  const { data: workspaces, error: wsError } = await supabase
    .from("workspaces")
    .select("*")
    .eq("owner_id", user.id)
    .order("created_at", { ascending: true })
    .limit(1);

  if (wsError) throw new Error(wsError.message);

  const workspace = (workspaces?.[0] as Workspace | undefined) ?? null;
  if (!workspace) {
    return {
      workspace: null,
      batches: [],
      students: [],
      tests: [],
      submissions: [],
      isDemo: false,
    };
  }

  const [batchesRes, studentsRes, testsRes] = await Promise.all([
    supabase
      .from("batches")
      .select("*")
      .eq("workspace_id", workspace.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("students")
      .select("*")
      .eq("workspace_id", workspace.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("tests")
      .select("*")
      .eq("workspace_id", workspace.id)
      .order("created_at", { ascending: false }),
  ]);

  if (batchesRes.error) throw new Error(batchesRes.error.message);
  if (studentsRes.error) throw new Error(studentsRes.error.message);
  if (testsRes.error) throw new Error(testsRes.error.message);

  const tests = (testsRes.data ?? []) as TestRecord[];
  const testIds = tests.map((t) => t.id);

  let submissions: Submission[] = [];
  if (testIds.length > 0) {
    const subsRes = await supabase
      .from("submissions")
      .select("*")
      .in("test_id", testIds)
      .order("submitted_at", { ascending: false });

    if (subsRes.error) throw new Error(subsRes.error.message);
    submissions = (subsRes.data ?? []) as Submission[];
  }

  return {
    workspace,
    batches: (batchesRes.data ?? []) as Batch[],
    students: (studentsRes.data ?? []) as Student[],
    tests,
    submissions,
    isDemo: false,
  };
}

export async function createWorkspaceRecord(
  name: string,
  mode: WorkspaceMode
): Promise<Workspace> {
  if (!isSupabaseConfigured()) {
    const store = readDemoStore();
    const workspace: Workspace = {
      id: store.workspace?.id ?? "demo-workspace-1",
      owner_id: "demo-owner",
      name: name.trim(),
      mode,
      logo_url: null,
      created_at: new Date().toISOString(),
    };
    writeDemoStore({ ...store, workspace });
    return workspace;
  }

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated.");

  const { data, error } = await supabase
    .from("workspaces")
    .insert({
      owner_id: user.id,
      name: name.trim(),
      mode,
    })
    .select("*")
    .single();

  if (error) throw new Error(error.message);
  return data as Workspace;
}

export async function updateWorkspaceMode(
  workspaceId: string,
  name: string,
  mode: WorkspaceMode
): Promise<Workspace> {
  if (!isSupabaseConfigured()) {
    const store = readDemoStore();
    const updated: Workspace = {
      ...(store.workspace ?? getInitialDemoSnapshot().workspace!),
      name: name.trim(),
      mode,
    };
    writeDemoStore({ ...store, workspace: updated });
    return updated;
  }

  const supabase = createClient();
  const { data, error } = await supabase
    .from("workspaces")
    .update({ name: name.trim(), mode })
    .eq("id", workspaceId)
    .select("*")
    .single();

  if (error) throw new Error(error.message);
  return data as Workspace;
}

export async function createBatchRecord(
  workspaceId: string,
  input: { name: string; subject: string; grade_level: string }
): Promise<Batch> {
  if (!isSupabaseConfigured()) {
    const store = readDemoStore();
    const batch: Batch = {
      id: createId("batch"),
      workspace_id: workspaceId,
      name: input.name.trim(),
      subject: input.subject.trim(),
      grade_level: input.grade_level.trim(),
      created_at: new Date().toISOString(),
    };
    writeDemoStore({ ...store, batches: [batch, ...store.batches] });
    return batch;
  }

  const supabase = createClient();
  const { data, error } = await supabase
    .from("batches")
    .insert({
      workspace_id: workspaceId,
      name: input.name.trim(),
      subject: input.subject.trim(),
      grade_level: input.grade_level.trim(),
    })
    .select("*")
    .single();

  if (error) throw new Error(error.message);
  return data as Batch;
}

export async function deleteBatchRecord(batchId: string): Promise<void> {
  if (!isSupabaseConfigured()) {
    const store = readDemoStore();
    writeDemoStore({
      ...store,
      batches: store.batches.filter((b) => b.id !== batchId),
      students: store.students.map((s) =>
        s.batch_id === batchId ? { ...s, batch_id: null } : s
      ),
    });
    return;
  }

  const supabase = createClient();
  const { error } = await supabase.from("batches").delete().eq("id", batchId);
  if (error) throw new Error(error.message);
}

export async function createStudentRecord(
  workspaceId: string,
  input: { name: string; roll_no: string; parent_whatsapp: string; batch_id: string | null }
): Promise<Student> {
  if (!isSupabaseConfigured()) {
    const store = readDemoStore();
    const student: Student = {
      id: createId("stu"),
      workspace_id: workspaceId,
      batch_id: input.batch_id,
      name: input.name.trim(),
      roll_no: input.roll_no.trim(),
      parent_whatsapp: input.parent_whatsapp.trim(),
      created_at: new Date().toISOString(),
    };
    writeDemoStore({ ...store, students: [student, ...store.students] });
    return student;
  }

  const supabase = createClient();
  const { data, error } = await supabase
    .from("students")
    .insert({
      workspace_id: workspaceId,
      batch_id: input.batch_id,
      name: input.name.trim(),
      roll_no: input.roll_no.trim(),
      parent_whatsapp: input.parent_whatsapp.trim(),
    })
    .select("*")
    .single();

  if (error) throw new Error(error.message);
  return data as Student;
}

export async function createStudentsBulkRecords(
  workspaceId: string,
  batchId: string | null,
  rows: Array<{ name: string; roll_no: string; parent_whatsapp: string }>
): Promise<Student[]> {
  if (!isSupabaseConfigured()) {
    const store = readDemoStore();
    const now = new Date().toISOString();
    const newStudents: Student[] = rows.map((r) => ({
      id: createId("stu"),
      workspace_id: workspaceId,
      batch_id: batchId,
      name: r.name.trim(),
      roll_no: r.roll_no.trim(),
      parent_whatsapp: r.parent_whatsapp.trim(),
      created_at: now,
    }));
    writeDemoStore({ ...store, students: [...newStudents, ...store.students] });
    return newStudents;
  }

  const supabase = createClient();
  const { data, error } = await supabase
    .from("students")
    .insert(
      rows.map((r) => ({
        workspace_id: workspaceId,
        batch_id: batchId,
        name: r.name.trim(),
        roll_no: r.roll_no.trim(),
        parent_whatsapp: r.parent_whatsapp.trim(),
      }))
    )
    .select("*");

  if (error) throw new Error(error.message);
  return (data ?? []) as Student[];
}

export async function deleteStudentRecord(studentId: string): Promise<void> {
  if (!isSupabaseConfigured()) {
    const store = readDemoStore();
    writeDemoStore({
      ...store,
      students: store.students.filter((s) => s.id !== studentId),
    });
    return;
  }

  const supabase = createClient();
  const { error } = await supabase.from("students").delete().eq("id", studentId);
  if (error) throw new Error(error.message);
}

export async function createTestRecord(
  workspaceId: string,
  input: {
    title: string;
    topic: string;
    batch_id: string | null;
    slug?: string;
    questions_json: Question[];
    is_published: boolean;
  }
): Promise<TestRecord> {
  const slug = input.slug?.trim() || generateUniqueSlug(input.title);

  if (!isSupabaseConfigured()) {
    const store = readDemoStore();
    const test: TestRecord = {
      id: createId("test"),
      workspace_id: workspaceId,
      batch_id: input.batch_id,
      slug,
      title: input.title.trim(),
      topic: input.topic.trim(),
      questions_json: input.questions_json,
      is_published: input.is_published,
      created_at: new Date().toISOString(),
    };
    writeDemoStore({ ...store, tests: [test, ...store.tests] });
    return test;
  }

  const supabase = createClient();
  const { data, error } = await supabase
    .from("tests")
    .insert({
      workspace_id: workspaceId,
      batch_id: input.batch_id,
      slug,
      title: input.title.trim(),
      topic: input.topic.trim(),
      questions_json: input.questions_json,
      is_published: input.is_published,
    })
    .select("*")
    .single();

  if (error) throw new Error(error.message);
  return data as TestRecord;
}

export async function toggleTestPublishRecord(
  testId: string,
  isPublished: boolean
): Promise<void> {
  if (!isSupabaseConfigured()) {
    const store = readDemoStore();
    writeDemoStore({
      ...store,
      tests: store.tests.map((t) =>
        t.id === testId ? { ...t, is_published: isPublished } : t
      ),
    });
    return;
  }

  const supabase = createClient();
  const { error } = await supabase
    .from("tests")
    .update({ is_published: isPublished })
    .eq("id", testId);

  if (error) throw new Error(error.message);
}

export async function deleteTestRecord(testId: string): Promise<void> {
  if (!isSupabaseConfigured()) {
    const store = readDemoStore();
    writeDemoStore({
      ...store,
      tests: store.tests.filter((t) => t.id !== testId),
      submissions: store.submissions.filter((s) => s.test_id !== testId),
    });
    return;
  }

  const supabase = createClient();
  const { error } = await supabase.from("tests").delete().eq("id", testId);
  if (error) throw new Error(error.message);
}

export async function findTestForStudentBySlug(
  slug: string
): Promise<{ test: TestRecord | null; isDemo: boolean }> {
  if (!isSupabaseConfigured()) {
    const store = readDemoStore();
    const match = store.tests.find((t) => t.slug === slug && t.is_published) ?? null;
    return { test: match, isDemo: true };
  }

  const supabase = createClient();
  const { data, error } = await supabase
    .from("tests")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return { test: (data as TestRecord | null) ?? null, isDemo: false };
}

export function saveDemoSubmissionLocal(
  test: TestRecord,
  studentName: string,
  studentIdentifier: string,
  answers: Record<string, number>
): Submission {
  const result = evaluateAttempt(test.questions_json, answers);
  const store = readDemoStore();
  const matchedStudent = store.students.find(
    (s) =>
      s.roll_no.toLowerCase() === studentIdentifier.trim().toLowerCase() ||
      s.name.toLowerCase() === studentName.trim().toLowerCase()
  );

  const submission: Submission = {
    id: createId("sub"),
    test_id: test.id,
    student_id: matchedStudent?.id ?? null,
    student_name: studentName.trim(),
    student_identifier: studentIdentifier.trim(),
    answers_json: answers,
    score: result.score,
    total_questions: result.totalQuestions,
    weak_topics: result.weakTopics,
    strong_topics: result.strongTopics,
    submitted_at: new Date().toISOString(),
  };

  writeDemoStore({ ...store, submissions: [submission, ...store.submissions] });
  return submission;
}
