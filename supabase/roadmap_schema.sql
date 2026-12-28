-- =============================================================================
-- ParallelLearn — Optional Learning Hub Schema (roadmap.sh-style features)
-- Run AFTER supabase/schema.sql if you want cloud-synced roadmap progress,
-- custom roadmaps, project tracking, and newsletter subscriptions.
-- =============================================================================

create table if not exists public.roadmap_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  roadmap_slug text not null check (char_length(trim(roadmap_slug)) between 1 and 120),
  node_id text not null check (char_length(trim(node_id)) between 1 and 120),
  status text not null check (status in ('in_progress', 'done', 'skipped')),
  updated_at timestamptz not null default now(),
  unique (user_id, roadmap_slug, node_id)
);

create index if not exists idx_roadmap_progress_user_slug
  on public.roadmap_progress(user_id, roadmap_slug);

create table if not exists public.custom_roadmaps (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title text not null check (char_length(trim(title)) between 2 and 140),
  short_description text not null default '',
  sections_json jsonb not null default '[]'::jsonb
    check (jsonb_typeof(sections_json) = 'array'),
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_custom_roadmaps_owner_id on public.custom_roadmaps(owner_id);

create table if not exists public.project_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id text not null check (char_length(trim(project_id)) between 1 and 120),
  status text not null check (status in ('saved', 'building', 'completed')),
  submission_url text,
  updated_at timestamptz not null default now(),
  unique (user_id, project_id)
);

create index if not exists idx_project_progress_user_id on public.project_progress(user_id);

create table if not exists public.newsletter_subscriptions (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (char_length(trim(email)) between 5 and 254),
  tracks text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- Explicit grants + strict RLS
grant select, insert, update, delete on public.roadmap_progress to authenticated;
grant select, insert, update, delete on public.custom_roadmaps to authenticated;
grant select on public.custom_roadmaps to anon;
grant select, insert, update, delete on public.project_progress to authenticated;
grant insert on public.newsletter_subscriptions to anon, authenticated;

alter table public.roadmap_progress enable row level security;
alter table public.custom_roadmaps enable row level security;
alter table public.project_progress enable row level security;
alter table public.newsletter_subscriptions enable row level security;

drop policy if exists "roadmap_progress_own" on public.roadmap_progress;
create policy "roadmap_progress_own" on public.roadmap_progress
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "custom_roadmaps_public_select" on public.custom_roadmaps;
create policy "custom_roadmaps_public_select" on public.custom_roadmaps
  for select to anon, authenticated
  using (is_public = true);

drop policy if exists "custom_roadmaps_own" on public.custom_roadmaps;
create policy "custom_roadmaps_own" on public.custom_roadmaps
  for all to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

drop policy if exists "project_progress_own" on public.project_progress;
create policy "project_progress_own" on public.project_progress
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "newsletter_insert_anyone" on public.newsletter_subscriptions;
create policy "newsletter_insert_anyone" on public.newsletter_subscriptions
  for insert to anon, authenticated
  with check (char_length(trim(email)) >= 5);
