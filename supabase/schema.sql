-- =============================================================================
-- ParallelLearn — Supabase PostgreSQL Schema & Row Level Security (RLS)
-- Product by Technopie Consultant Pvt. Ltd.
--
-- Run this script in your Supabase SQL Editor (Project -> SQL Editor -> New Query).
-- Safe to run on a fresh project. Uses Supabase Postgres best practices:
--   - RLS enabled on all public tables
--   - Explicit TO authenticated / TO anon clauses (no deprecated auth.role())
--   - (select auth.uid()) wrapper for cached per-statement RLS evaluation
--   - WITH CHECK on all INSERT / UPDATE policies to prevent ownership spoofing
--   - Explicit indexes on all foreign keys and lookup columns
-- =============================================================================

-- Ensure pgcrypto is available for gen_random_uuid() (enabled by default in Supabase)
create extension if not exists pgcrypto;

-- -----------------------------------------------------------------------------
-- 1. WORKSPACES
-- -----------------------------------------------------------------------------
create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 2 and 120),
  mode text not null check (mode in ('institute', 'personal')),
  logo_url text,
  created_at timestamptz not null default now()
);

create index if not exists idx_workspaces_owner_id on public.workspaces(owner_id);

-- -----------------------------------------------------------------------------
-- 2. BATCHES (or Subjects for Personal Study workspaces)
-- -----------------------------------------------------------------------------
create table if not exists public.batches (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 120),
  subject text not null check (char_length(trim(subject)) between 1 and 100),
  grade_level text not null default '' check (char_length(grade_level) <= 60),
  created_at timestamptz not null default now()
);

create index if not exists idx_batches_workspace_id on public.batches(workspace_id);

-- -----------------------------------------------------------------------------
-- 3. STUDENTS
-- -----------------------------------------------------------------------------
create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  batch_id uuid references public.batches(id) on delete set null,
  name text not null check (char_length(trim(name)) between 1 and 120),
  roll_no text not null default '' check (char_length(roll_no) <= 40),
  parent_whatsapp text not null default '' check (char_length(parent_whatsapp) <= 24),
  created_at timestamptz not null default now()
);

create index if not exists idx_students_workspace_id on public.students(workspace_id);
create index if not exists idx_students_batch_id on public.students(batch_id);

-- -----------------------------------------------------------------------------
-- 4. TESTS
-- Each question in questions_json MUST follow:
-- { "id", "question", "options": [A, B, C, D], "correctIndex", "subTopic", "explanation" }
-- -----------------------------------------------------------------------------
create table if not exists public.tests (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  batch_id uuid references public.batches(id) on delete set null,
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title text not null check (char_length(trim(title)) between 2 and 160),
  topic text not null check (char_length(trim(topic)) between 1 and 120),
  questions_json jsonb not null default '[]'::jsonb
    check (jsonb_typeof(questions_json) = 'array'),
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_tests_workspace_id on public.tests(workspace_id);
create index if not exists idx_tests_batch_id on public.tests(batch_id);
create index if not exists idx_tests_published_slug on public.tests(slug) where is_published = true;

-- -----------------------------------------------------------------------------
-- 5. SUBMISSIONS (Open no-login inserts for published tests)
-- -----------------------------------------------------------------------------
create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  test_id uuid not null references public.tests(id) on delete cascade,
  student_id uuid references public.students(id) on delete set null,
  student_name text not null check (char_length(trim(student_name)) between 1 and 120),
  student_identifier text not null check (char_length(trim(student_identifier)) between 1 and 60),
  answers_json jsonb not null default '{}'::jsonb
    check (jsonb_typeof(answers_json) = 'object'),
  score integer not null check (score >= 0),
  total_questions integer not null check (total_questions > 0),
  weak_topics text[] not null default '{}',
  strong_topics text[] not null default '{}',
  submitted_at timestamptz not null default now(),
  constraint chk_score_lte_total check (score <= total_questions)
);

create index if not exists idx_submissions_test_id on public.submissions(test_id);
create index if not exists idx_submissions_student_id on public.submissions(student_id);
create index if not exists idx_submissions_submitted_at on public.submissions(submitted_at desc);

-- -----------------------------------------------------------------------------
-- DATA API GRANTS (Explicit access + RLS enforces row-level authorization)
-- -----------------------------------------------------------------------------
grant usage on schema public to anon, authenticated;

grant select, insert, update, delete on public.workspaces to authenticated;
grant select, insert, update, delete on public.batches to authenticated;
grant select, insert, update, delete on public.students to authenticated;
grant select, insert, update, delete on public.tests to authenticated;
grant select, insert, delete on public.submissions to authenticated;

-- Anonymous students can read published tests and submit quiz answers
grant select on public.tests to anon;
grant insert on public.submissions to anon;

-- -----------------------------------------------------------------------------
-- ENABLE ROW LEVEL SECURITY ON ALL TABLES
-- -----------------------------------------------------------------------------
alter table public.workspaces enable row level security;
alter table public.batches enable row level security;
alter table public.students enable row level security;
alter table public.tests enable row level security;
alter table public.submissions enable row level security;

-- -----------------------------------------------------------------------------
-- RLS POLICIES: WORKSPACES
-- -----------------------------------------------------------------------------
drop policy if exists "workspaces_select_own" on public.workspaces;
create policy "workspaces_select_own"
  on public.workspaces for select
  to authenticated
  using ((select auth.uid()) = owner_id);

drop policy if exists "workspaces_insert_own" on public.workspaces;
create policy "workspaces_insert_own"
  on public.workspaces for insert
  to authenticated
  with check ((select auth.uid()) = owner_id);

drop policy if exists "workspaces_update_own" on public.workspaces;
create policy "workspaces_update_own"
  on public.workspaces for update
  to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

drop policy if exists "workspaces_delete_own" on public.workspaces;
create policy "workspaces_delete_own"
  on public.workspaces for delete
  to authenticated
  using ((select auth.uid()) = owner_id);

-- -----------------------------------------------------------------------------
-- RLS POLICIES: BATCHES
-- -----------------------------------------------------------------------------
drop policy if exists "batches_select_own" on public.batches;
create policy "batches_select_own"
  on public.batches for select
  to authenticated
  using (
    exists (
      select 1 from public.workspaces w
      where w.id = batches.workspace_id
        and w.owner_id = (select auth.uid())
    )
  );

drop policy if exists "batches_insert_own" on public.batches;
create policy "batches_insert_own"
  on public.batches for insert
  to authenticated
  with check (
    exists (
      select 1 from public.workspaces w
      where w.id = batches.workspace_id
        and w.owner_id = (select auth.uid())
    )
  );

drop policy if exists "batches_update_own" on public.batches;
create policy "batches_update_own"
  on public.batches for update
  to authenticated
  using (
    exists (
      select 1 from public.workspaces w
      where w.id = batches.workspace_id
        and w.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.workspaces w
      where w.id = batches.workspace_id
        and w.owner_id = (select auth.uid())
    )
  );

drop policy if exists "batches_delete_own" on public.batches;
create policy "batches_delete_own"
  on public.batches for delete
  to authenticated
  using (
    exists (
      select 1 from public.workspaces w
      where w.id = batches.workspace_id
        and w.owner_id = (select auth.uid())
    )
  );

-- -----------------------------------------------------------------------------
-- RLS POLICIES: STUDENTS
-- -----------------------------------------------------------------------------
drop policy if exists "students_select_own" on public.students;
create policy "students_select_own"
  on public.students for select
  to authenticated
  using (
    exists (
      select 1 from public.workspaces w
      where w.id = students.workspace_id
        and w.owner_id = (select auth.uid())
    )
  );

drop policy if exists "students_insert_own" on public.students;
create policy "students_insert_own"
  on public.students for insert
  to authenticated
  with check (
    exists (
      select 1 from public.workspaces w
      where w.id = students.workspace_id
        and w.owner_id = (select auth.uid())
    )
  );

drop policy if exists "students_update_own" on public.students;
create policy "students_update_own"
  on public.students for update
  to authenticated
  using (
    exists (
      select 1 from public.workspaces w
      where w.id = students.workspace_id
        and w.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.workspaces w
      where w.id = students.workspace_id
        and w.owner_id = (select auth.uid())
    )
  );

drop policy if exists "students_delete_own" on public.students;
create policy "students_delete_own"
  on public.students for delete
  to authenticated
  using (
    exists (
      select 1 from public.workspaces w
      where w.id = students.workspace_id
        and w.owner_id = (select auth.uid())
    )
  );

-- -----------------------------------------------------------------------------
-- RLS POLICIES: TESTS
-- -----------------------------------------------------------------------------
-- Public (anon + authenticated) can view published tests by link
drop policy if exists "tests_select_published" on public.tests;
create policy "tests_select_published"
  on public.tests for select
  to anon, authenticated
  using (is_published = true);

-- Workspace owners can also view their unpublished draft tests
drop policy if exists "tests_select_own" on public.tests;
create policy "tests_select_own"
  on public.tests for select
  to authenticated
  using (
    exists (
      select 1 from public.workspaces w
      where w.id = tests.workspace_id
        and w.owner_id = (select auth.uid())
    )
  );

drop policy if exists "tests_insert_own" on public.tests;
create policy "tests_insert_own"
  on public.tests for insert
  to authenticated
  with check (
    exists (
      select 1 from public.workspaces w
      where w.id = tests.workspace_id
        and w.owner_id = (select auth.uid())
    )
  );

drop policy if exists "tests_update_own" on public.tests;
create policy "tests_update_own"
  on public.tests for update
  to authenticated
  using (
    exists (
      select 1 from public.workspaces w
      where w.id = tests.workspace_id
        and w.owner_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.workspaces w
      where w.id = tests.workspace_id
        and w.owner_id = (select auth.uid())
    )
  );

drop policy if exists "tests_delete_own" on public.tests;
create policy "tests_delete_own"
  on public.tests for delete
  to authenticated
  using (
    exists (
      select 1 from public.workspaces w
      where w.id = tests.workspace_id
        and w.owner_id = (select auth.uid())
    )
  );

-- -----------------------------------------------------------------------------
-- RLS POLICIES: SUBMISSIONS
-- -----------------------------------------------------------------------------
-- Anyone (no login required) may submit answers ONLY to a published test
drop policy if exists "submissions_insert_published_test" on public.submissions;
create policy "submissions_insert_published_test"
  on public.submissions for insert
  to anon, authenticated
  with check (
    exists (
      select 1 from public.tests t
      where t.id = submissions.test_id
        and t.is_published = true
    )
  );

-- Only the workspace owner can view submissions for their tests
drop policy if exists "submissions_select_own_workspace" on public.submissions;
create policy "submissions_select_own_workspace"
  on public.submissions for select
  to authenticated
  using (
    exists (
      select 1
      from public.tests t
      join public.workspaces w on w.id = t.workspace_id
      where t.id = submissions.test_id
        and w.owner_id = (select auth.uid())
    )
  );

-- Only the workspace owner can delete submissions for their tests
drop policy if exists "submissions_delete_own_workspace" on public.submissions;
create policy "submissions_delete_own_workspace"
  on public.submissions for delete
  to authenticated
  using (
    exists (
      select 1
      from public.tests t
      join public.workspaces w on w.id = t.workspace_id
      where t.id = submissions.test_id
        and w.owner_id = (select auth.uid())
    )
  );
