-- ── BACKFILL PROFILES ────────────────────────────────────────────────
-- Backfill profiles for auth users created before on_auth_user_created trigger.
insert into public.profiles (id, full_name, email, avatar_url)
select
  u.id,
  u.raw_user_meta_data->>'full_name',
  u.email,
  u.raw_user_meta_data->>'avatar_url'
from auth.users u
left join public.profiles p on p.id = u.id
where p.id is null
on conflict (id) do nothing;

-- Re-apply trigger in case initial migration was applied without it.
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

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- ── FIX TEAM_MEMBERS FK CONSTRAINT NAMES ────────────────────────────
-- Fix ambiguous PostgREST embed: team_members has two FK columns referencing
-- profiles (user_id + invited_by). Give them explicit constraint names so
-- callers can use the hint syntax  ?select=...!<constraint_name>(...)  to
-- unambiguously choose which relationship to embed.
alter table team_members
  drop constraint if exists team_members_user_id_fkey,
  drop constraint if exists team_members_invited_by_fkey,
  add constraint team_members_user_id_fkey
    foreign key (user_id)     references profiles(id) on delete cascade,
  add constraint team_members_invited_by_fkey
    foreign key (invited_by)  references profiles(id) on delete set null;
