-- -- DROP ALL TABLES
-- drop trigger if exists on_team_created on teams;
-- drop trigger if exists on_auth_user_created on auth.users;
-- drop function if exists handle_new_team() cascade;
-- drop function if exists handle_new_user() cascade;
-- drop function if exists update_updated_at_column() cascade;
-- drop function if exists get_my_team_ids() cascade;
-- drop function if exists get_my_admin_team_ids() cascade;
-- drop table if exists activity_log cascade;
-- drop table if exists messages cascade;
-- drop table if exists workflows cascade;
-- drop table if exists tasks cascade;
-- drop table if exists documents cascade;
-- drop table if exists team_members cascade;
-- drop table if exists teams cascade;
-- drop table if exists profiles cascade;
-- -- END DROP ALL TABLES

-- ═══════════════════════════════════════════════════════════════════
-- PaalStack Nexus — Initial Schema
-- ═══════════════════════════════════════════════════════════════════

-- ── PROFILES ────────────────────────────────────────────────────────
create table profiles (
  id          uuid references auth.users on delete cascade primary key,
  full_name   text,
  avatar_url  text,
  email       text,
  created_at  timestamptz default now() not null,
  updated_at  timestamptz default now() not null
);
alter table profiles enable row level security;

-- Own profile access
create policy "profiles: own select"  on profiles for select  using (auth.uid() = id);
create policy "profiles: own update"  on profiles for update  using (auth.uid() = id) with check (auth.uid() = id);
create policy "profiles: own insert"  on profiles for insert  with check (auth.uid() = id);

-- Team peers can read each other's profiles (needed for assignee lookups)
create policy "profiles: team peer select" on profiles for select using (
  id in (
    select user_id from team_members
    where team_id in (select team_id from team_members where user_id = auth.uid())
  )
);

-- Trigger: create/update profile on auth.users insert.
-- Uses ON CONFLICT upsert so re-migrations and OAuth re-logins are safe.
create or replace function handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, full_name, email, avatar_url)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.email,
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do update
    set full_name  = coalesce(excluded.full_name,  profiles.full_name),
        email      = coalesce(excluded.email,      profiles.email),
        avatar_url = coalesce(excluded.avatar_url, profiles.avatar_url),
        updated_at = now();
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- ── TEAMS ────────────────────────────────────────────────────────────
-- Policies that reference team_members are added after that table exists.
create table teams (
  id          uuid default gen_random_uuid() primary key,
  name        text not null,
  owner_id    uuid references profiles(id) on delete cascade not null,
  created_at  timestamptz default now() not null,
  updated_at  timestamptz default now() not null
);
alter table teams enable row level security;

-- ── TEAM MEMBERS ─────────────────────────────────────────────────────
create table team_members (
  id          uuid default gen_random_uuid() primary key,
  team_id     uuid references teams(id) on delete cascade not null,
  user_id     uuid references profiles(id) on delete cascade not null,
  role        text not null default 'member' check (role in ('owner', 'admin', 'member')),
  invited_by  uuid references profiles(id),
  joined_at   timestamptz default now() not null,
  unique(team_id, user_id)
);
alter table team_members enable row level security;

-- ─── Security-definer helpers ────────────────────────────────────────
-- These bypass RLS on team_members, preventing infinite recursion in
-- any policy that needs to check the current user's membership or role.

create or replace function get_my_team_ids()
returns setof uuid language sql security definer stable set search_path = public as $$
  select team_id from team_members where user_id = auth.uid()
$$;

create or replace function get_my_admin_team_ids()
returns setof uuid language sql security definer stable set search_path = public as $$
  select team_id from team_members
  where user_id = auth.uid() and role in ('owner', 'admin')
$$;

revoke execute on function get_my_team_ids()       from public;
revoke execute on function get_my_admin_team_ids() from public;
grant  execute on function get_my_team_ids()       to authenticated;
grant  execute on function get_my_admin_team_ids() to authenticated;

-- ─── team_members policies ───────────────────────────────────────────
create policy "team_members: member select" on team_members for select using (
  user_id = auth.uid()
  or team_id in (select get_my_team_ids())
);

-- Single INSERT policy: owner bootstrapping themselves OR admin adding others.
create policy "team_members: insert" on team_members for insert with check (
  -- Team owner adds themselves (used by handle_new_team trigger + direct owner action)
  (user_id = auth.uid() and exists (
    select 1 from teams where id = team_id and owner_id = auth.uid()
  ))
  or
  -- Admin/owner adds anyone
  team_id in (select get_my_admin_team_ids())
);

create policy "team_members: update role" on team_members for update
  using  (team_id in (select get_my_admin_team_ids()))
  with check (team_id in (select get_my_admin_team_ids()));

create policy "team_members: delete" on team_members for delete using (
  user_id = auth.uid()
  or team_id in (select get_my_admin_team_ids())
);

-- ─── TEAMS policies (team_members now exists) ────────────────────────
create policy "teams: member select" on teams for select using (
  id in (select get_my_team_ids())
  or owner_id = auth.uid()
);
create policy "teams: owner update" on teams for update
  using     (owner_id = auth.uid())
  with check (owner_id = auth.uid());
create policy "teams: create"       on teams for insert with check (auth.uid() = owner_id);
create policy "teams: owner delete" on teams for delete using (owner_id = auth.uid());

-- Trigger: auto-insert team owner as 'owner' member on team creation.
create or replace function handle_new_team()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into team_members (team_id, user_id, role)
  values (new.id, new.owner_id, 'owner')
  on conflict (team_id, user_id) do nothing;
  return new;
end;
$$;
create trigger on_team_created
  after insert on teams
  for each row execute procedure handle_new_team();

-- ── DOCUMENTS ────────────────────────────────────────────────────────
create table documents (
  id          uuid default gen_random_uuid() primary key,
  title       text not null default 'Untitled Document',
  content     jsonb,
  user_id     uuid references profiles(id) on delete cascade not null,
  team_id     uuid references teams(id) on delete set null,
  is_public   boolean default false not null,
  tags        text[] default '{}',
  created_at  timestamptz default now() not null,
  updated_at  timestamptz default now() not null
);
alter table documents enable row level security;

create policy "documents: select" on documents for select using (
  user_id = auth.uid()
  or is_public = true
  or team_id in (select get_my_team_ids())
);
create policy "documents: insert" on documents for insert
  with check (auth.uid() = user_id);
create policy "documents: update" on documents for update
  using (
    user_id = auth.uid()
    or team_id in (select get_my_admin_team_ids())
  )
  with check (
    user_id = auth.uid()
    or team_id in (select get_my_admin_team_ids())
  );
create policy "documents: delete" on documents for delete
  using (user_id = auth.uid());

-- ── TASKS ─────────────────────────────────────────────────────────────
create table tasks (
  id           uuid default gen_random_uuid() primary key,
  title        text not null,
  description  text,
  status       text not null default 'todo'   check (status   in ('todo', 'in_progress', 'review', 'done')),
  priority     text not null default 'medium' check (priority in ('low', 'medium', 'high', 'urgent')),
  due_date     timestamptz,
  user_id      uuid references profiles(id) on delete cascade not null,
  assignee_id  uuid references profiles(id) on delete set null,
  team_id      uuid references teams(id)    on delete set null,
  document_id  uuid references documents(id) on delete set null,
  tags         text[] default '{}',
  position     integer default 0,
  created_at   timestamptz default now() not null,
  updated_at   timestamptz default now() not null
);
alter table tasks enable row level security;

create policy "tasks: select" on tasks for select using (
  user_id = auth.uid()
  or assignee_id = auth.uid()
  or team_id in (select get_my_team_ids())
);
create policy "tasks: insert" on tasks for insert
  with check (auth.uid() = user_id);
create policy "tasks: update" on tasks for update
  using (
    user_id = auth.uid()
    or assignee_id = auth.uid()
    or team_id in (select get_my_admin_team_ids())
  )
  with check (
    user_id = auth.uid()
    or assignee_id = auth.uid()
    or team_id in (select get_my_admin_team_ids())
  );
create policy "tasks: delete" on tasks for delete
  using (user_id = auth.uid());

-- ── WORKFLOWS ────────────────────────────────────────────────────────
create table workflows (
  id          uuid default gen_random_uuid() primary key,
  name        text not null default 'Untitled Workflow',
  description text,
  nodes       jsonb default '[]',
  edges       jsonb default '[]',
  user_id     uuid references profiles(id) on delete cascade not null,
  team_id     uuid references teams(id)    on delete set null,
  is_active   boolean default false not null,
  created_at  timestamptz default now() not null,
  updated_at  timestamptz default now() not null
);
alter table workflows enable row level security;

create policy "workflows: select" on workflows for select using (
  user_id = auth.uid()
  or team_id in (select get_my_team_ids())
);
create policy "workflows: insert" on workflows for insert
  with check (auth.uid() = user_id);
create policy "workflows: update" on workflows for update
  using (
    user_id = auth.uid()
    or team_id in (select get_my_admin_team_ids())
  )
  with check (
    user_id = auth.uid()
    or team_id in (select get_my_admin_team_ids())
  );
create policy "workflows: delete" on workflows for delete
  using (user_id = auth.uid());

-- ── MESSAGES ─────────────────────────────────────────────────────────
create table messages (
  id                  uuid default gen_random_uuid() primary key,
  role                text not null check (role in ('user', 'assistant', 'system')),
  content             text not null,
  user_id             uuid references profiles(id) on delete cascade not null,
  document_context_id uuid references documents(id) on delete set null,
  metadata            jsonb default '{}',
  created_at          timestamptz default now() not null
);
alter table messages enable row level security;

create policy "messages: select" on messages for select using (user_id = auth.uid());
create policy "messages: insert" on messages for insert with check (auth.uid() = user_id);
create policy "messages: delete" on messages for delete using (user_id = auth.uid());

-- ── ACTIVITY LOG ─────────────────────────────────────────────────────
create table activity_log (
  id           uuid default gen_random_uuid() primary key,
  user_id      uuid references profiles(id) on delete cascade not null,
  team_id      uuid references teams(id)    on delete set null,
  action       text not null,
  entity_type  text not null check (entity_type in ('document', 'task', 'workflow', 'message', 'team', 'profile', 'member')),
  entity_id    uuid,
  metadata     jsonb default '{}',
  created_at   timestamptz default now() not null
);
alter table activity_log enable row level security;

create policy "activity_log: select" on activity_log for select using (
  user_id = auth.uid()
  or team_id in (select get_my_team_ids())
);
create policy "activity_log: insert" on activity_log for insert
  with check (auth.uid() = user_id);

-- ── UPDATED_AT TRIGGERS ───────────────────────────────────────────────
create or replace function update_updated_at_column()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at   before update on profiles   for each row execute procedure update_updated_at_column();
create trigger teams_updated_at      before update on teams      for each row execute procedure update_updated_at_column();
create trigger documents_updated_at  before update on documents  for each row execute procedure update_updated_at_column();
create trigger tasks_updated_at      before update on tasks      for each row execute procedure update_updated_at_column();
create trigger workflows_updated_at  before update on workflows  for each row execute procedure update_updated_at_column();
