-- VisionVault schema. Run once in Supabase → SQL Editor. Idempotent where practical.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text, org_name text, plan text not null default 'free' check (plan in ('free','starter','team','enterprise')),
  credits_used int not null default 0, created_at timestamptz not null default now()
);
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null, status text not null default 'active', stripe_session_id text unique, stripe_customer text,
  amount_cents int, created_at timestamptz not null default now()
);
create table if not exists public.datasets (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, description text, created_at timestamptz not null default now()
);
create table if not exists public.assets (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  dataset_id uuid not null references public.datasets(id) on delete cascade,
  filename text not null, storage_path text not null, mime text, size_bytes bigint default 0,
  width int, height int, tags text[] not null default '{}', caption text, metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  dataset_id uuid references public.datasets(id) on delete set null,
  name text not null, ontology jsonb not null default '[]', created_at timestamptz not null default now()
);
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  asset_id uuid not null references public.assets(id) on delete cascade,
  status text not null default 'todo' check (status in ('todo','in_review','done','rejected')),
  annotations jsonb not null default '[]', updated_at timestamptz not null default now(),
  unique (project_id, asset_id)
);
create table if not exists public.eval_tasks (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  prompt text not null, output_a text not null, output_b text not null,
  preference int check (preference between -2 and 2), ai_verdict jsonb, created_at timestamptz not null default now()
);
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  title text not null, body text, read boolean not null default false, created_at timestamptz not null default now()
);
create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null, credits int not null default 1, created_at timestamptz not null default now()
);

-- Row Level Security: every row is private to its owner.
do $$ declare t text; begin
  foreach t in array array['datasets','assets','projects','tasks','eval_tasks','notifications','usage_events','subscriptions'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "own rows" on public.%I', t);
    if t in ('subscriptions','usage_events') then
      execute format('create policy "own rows" on public.%I for select using (auth.uid() = user_id)', t);
      if t = 'usage_events' then execute 'create policy "own insert" on public.usage_events for insert with check (auth.uid() = user_id)'; end if;
    else
      execute format('create policy "own rows" on public.%I for all using (auth.uid() = user_id) with check (auth.uid() = user_id)', t);
    end if;
  end loop;
end $$;
alter table public.profiles enable row level security;
drop policy if exists "own profile read" on public.profiles; drop policy if exists "own profile update" on public.profiles;
create policy "own profile read" on public.profiles for select using (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id and plan = (select plan from public.profiles where id = auth.uid()) and credits_used = (select credits_used from public.profiles where id = auth.uid()));
-- plan/credits can only be changed server-side (service role / security-definer functions), never by the client.
create or replace function public.bump_credits(n int) returns void language sql security definer set search_path = public as
$$ update public.profiles set credits_used = credits_used + n where id = auth.uid() $$;
revoke all on function public.bump_credits(int) from public; grant execute on function public.bump_credits(int) to authenticated;

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as
$$ begin insert into public.profiles (id, full_name) values (new.id, coalesce(new.raw_user_meta_data->>'full_name','')) on conflict do nothing; return new; end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Storage bucket (private) + per-user folder policies
insert into storage.buckets (id, name, public) values ('assets','assets', false) on conflict do nothing;
drop policy if exists "assets own read" on storage.objects; drop policy if exists "assets own write" on storage.objects; drop policy if exists "assets own delete" on storage.objects;
create policy "assets own read" on storage.objects for select using (bucket_id='assets' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "assets own write" on storage.objects for insert with check (bucket_id='assets' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "assets own delete" on storage.objects for delete using (bucket_id='assets' and (storage.foldername(name))[1] = auth.uid()::text);

-- Public lead capture (demo requests, contact, newsletter): anonymous INSERT only, no reads.
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(), kind text not null check (kind in ('demo','contact','newsletter')),
  email text not null, name text, company text, interest text, message text, created_at timestamptz not null default now()
);
alter table public.leads enable row level security;
drop policy if exists "anyone can submit" on public.leads;
create policy "anyone can submit" on public.leads for insert to anon, authenticated with check (true);
