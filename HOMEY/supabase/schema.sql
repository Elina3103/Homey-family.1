-- HOMEY cloud schema. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.families (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'Наша семья',
  created_by uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create table if not exists public.family_members (
  family_id uuid not null references public.families(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'parent' check (role in ('parent','member')),
  joined_at timestamptz not null default now(),
  primary key (family_id,user_id)
);
create table if not exists public.family_data (
  family_id uuid primary key references public.families(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.families enable row level security;
alter table public.family_members enable row level security;
alter table public.family_data enable row level security;

create or replace function public.is_family_member(fid uuid)
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.family_members fm where fm.family_id=fid and fm.user_id=auth.uid()); $$;

create policy "members can read their families" on public.families for select using (public.is_family_member(id));
create policy "authenticated users can create family" on public.families for insert with check (created_by=auth.uid());
create policy "members can read family membership" on public.family_members for select using (user_id=auth.uid() or public.is_family_member(family_id));
create policy "users can join own membership" on public.family_members for insert with check (user_id=auth.uid());
create policy "members can read family data" on public.family_data for select using (public.is_family_member(family_id));
create policy "members can update family data" on public.family_data for insert with check (public.is_family_member(family_id));
create policy "members can modify family data" on public.family_data for update using (public.is_family_member(family_id)) with check (public.is_family_member(family_id));

-- Create the first family after signing up, replacing USER_UUID with auth.users.id:
-- insert into public.families(name,created_by) values ('Наша семья','USER_UUID') returning id;
-- insert into public.family_members(family_id,user_id) values ('FAMILY_UUID','USER_UUID');
-- insert into public.family_data(family_id,payload) values ('FAMILY_UUID','{}'::jsonb);
-- Invite another parent by adding their auth user id to family_members after they sign up.
