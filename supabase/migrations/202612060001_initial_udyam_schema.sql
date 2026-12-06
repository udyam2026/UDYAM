-- UDYAM 2.0: authenticated user and persistent business data.
-- Run this migration in Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  preferred_language text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.business_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  profile jsonb not null default '{}'::jsonb,
  pathway text not null default 'BUILD' check (pathway in ('BUILD', 'EXPAND', 'INVEST')),
  onboarding_messages jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.business_conversations (
  id uuid primary key default gen_random_uuid(),
  business_profile_id uuid not null references public.business_profiles(id) on delete cascade,
  agent text not null check (agent in ('UDYAM', 'KUBER', 'SETU')),
  messages jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists business_profiles_user_id_idx on public.business_profiles(user_id);
create index if not exists business_conversations_profile_id_idx on public.business_conversations(business_profile_id);

alter table public.user_profiles enable row level security;
alter table public.business_profiles enable row level security;
alter table public.business_conversations enable row level security;

drop policy if exists "Users can read their own profile" on public.user_profiles;
create policy "Users can read their own profile" on public.user_profiles
  for select to authenticated using (auth.uid() = id);
drop policy if exists "Users can insert their own profile" on public.user_profiles;
create policy "Users can insert their own profile" on public.user_profiles
  for insert to authenticated with check (auth.uid() = id);
drop policy if exists "Users can update their own profile" on public.user_profiles;
create policy "Users can update their own profile" on public.user_profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "Users can manage their own business profile" on public.business_profiles;
create policy "Users can manage their own business profile" on public.business_profiles
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "Users can manage conversations for their business" on public.business_conversations;
create policy "Users can manage conversations for their business" on public.business_conversations
  for all to authenticated
  using (exists (select 1 from public.business_profiles bp where bp.id = business_profile_id and bp.user_id = auth.uid()))
  with check (exists (select 1 from public.business_profiles bp where bp.id = business_profile_id and bp.user_id = auth.uid()));

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.user_profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create unique index if not exists business_conversations_profile_agent_uidx on public.business_conversations(business_profile_id, agent);
