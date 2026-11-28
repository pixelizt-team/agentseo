-- Pixelizt SEO Agent · first database setup (Phase 1)
-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run.

-- ---------------------------------------------------------------
-- Team access
-- Only people listed here can see or change anything.
-- Add a teammate:  insert into team_members (email) values ('name@example.com');
-- ---------------------------------------------------------------
create table if not exists team_members (
  email text primary key,
  added_at timestamptz not null default now()
);
alter table team_members enable row level security;

create or replace function is_team_member()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from team_members
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

create policy "team can read team list" on team_members
  for select to authenticated using (is_team_member());

-- ---------------------------------------------------------------
-- Tables (from CLAUDE.md)
-- ---------------------------------------------------------------
create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  site_url text,
  repo text,
  gbp_url text,
  status text not null default 'new',
  created_by uuid references auth.users (id) default auth.uid(),
  created_at timestamptz not null default now()
);

create table if not exists uploads (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients (id) on delete cascade,
  kind text not null check (kind in (
    'keyword_sheet', 'client_doc', 'image', 'whatsapp', 'wireframe', 'tally', 'other'
  )),
  file_name text not null,
  file_path text not null,
  size_bytes bigint,
  parsed_text text,
  uploaded_by uuid references auth.users (id) default auth.uid(),
  created_at timestamptz not null default now()
);

create table if not exists facts (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients (id) on delete cascade,
  fact text not null,
  source text not null,
  status text not null default 'ok' check (status in ('ok', 'conflict', 'verify')),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists pages (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients (id) on delete cascade,
  url text not null,
  type text not null check (type in ('existing', 'new', 'conditional')),
  primary_keyword text,
  keywords text[] not null default '{}',
  status text not null default 'draft',
  created_at timestamptz not null default now()
);

create table if not exists elements (
  id uuid primary key default gen_random_uuid(),
  page_id uuid not null references pages (id) on delete cascade,
  selector text,
  current_text text,
  new_text text,
  length_now int,
  length_new int,
  fit_tested boolean not null default false,
  note text,
  created_at timestamptz not null default now()
);

create table if not exists jobs (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients (id) on delete cascade,
  step text not null,
  status text not null default 'queued' check (status in ('queued', 'running', 'done', 'failed')),
  log text,
  started_at timestamptz,
  finished_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists outputs (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients (id) on delete cascade,
  kind text not null,
  file_path text not null,
  version int not null default 1,
  created_at timestamptz not null default now()
);

create index if not exists uploads_client_idx on uploads (client_id);
create index if not exists facts_client_idx on facts (client_id);
create index if not exists pages_client_idx on pages (client_id);
create index if not exists elements_page_idx on elements (page_id);
create index if not exists jobs_client_idx on jobs (client_id);
create index if not exists outputs_client_idx on outputs (client_id);

-- ---------------------------------------------------------------
-- Row-level security: team members only, on every table
-- ---------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array['clients','uploads','facts','pages','elements','jobs','outputs'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists "team full access" on %I', t);
    execute format(
      'create policy "team full access" on %I for all to authenticated
         using (is_team_member()) with check (is_team_member())', t);
  end loop;
end $$;

-- ---------------------------------------------------------------
-- File storage: private bucket for client uploads
-- Files are saved as  <client_id>/<random>-<file name>
-- ---------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit)
values ('client-uploads', 'client-uploads', false, 52428800) -- 50 MB per file
on conflict (id) do nothing;

drop policy if exists "team reads client uploads" on storage.objects;
create policy "team reads client uploads" on storage.objects
  for select to authenticated
  using (bucket_id = 'client-uploads' and is_team_member());

drop policy if exists "team adds client uploads" on storage.objects;
create policy "team adds client uploads" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'client-uploads' and is_team_member());

drop policy if exists "team removes client uploads" on storage.objects;
create policy "team removes client uploads" on storage.objects
  for delete to authenticated
  using (bucket_id = 'client-uploads' and is_team_member());
