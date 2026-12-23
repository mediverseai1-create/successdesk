-- SuccessDesk schema. Run in the Supabase SQL editor.

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, message text not null,
  created_at timestamptz not null default now()
);
alter table public.contact_messages enable row level security;
-- No public policies: written only by the server with the service-role key.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  company text,
  plan text not null default 'free' check (plan in ('free','growth','scale','enterprise')),
  ai_used integer not null default 0,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
drop policy if exists "own profile read" on public.profiles;
create policy "own profile read" on public.profiles for select using (auth.uid() = id);
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
-- Users may edit only name/company. Plan and usage change only via the service role.
revoke update on public.profiles from authenticated, anon;
grant update (full_name, company) on public.profiles to authenticated;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''));
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create table if not exists public.accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  name text not null check (char_length(name) between 1 and 120),
  contact_email text,
  arr numeric(12,2) not null default 0 check (arr >= 0),
  health integer not null default 70 check (health between 0 and 100),
  renewal_date date,
  notes text,
  created_at timestamptz not null default now()
);
create index if not exists accounts_user_idx on public.accounts (user_id, created_at desc);
alter table public.accounts enable row level security;
drop policy if exists "own accounts" on public.accounts;
create policy "own accounts" on public.accounts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  account_id uuid references public.accounts(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  due_date date,
  done boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists tasks_user_idx on public.tasks (user_id, done, due_date);
alter table public.tasks enable row level security;
drop policy if exists "own tasks" on public.tasks;
create policy "own tasks" on public.tasks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists public.sage_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  question text not null check (char_length(question) <= 1000),
  answer text not null,
  created_at timestamptz not null default now()
);
create index if not exists sage_messages_user_idx on public.sage_messages (user_id, created_at desc);
alter table public.sage_messages enable row level security;
drop policy if exists "own sage read" on public.sage_messages;
create policy "own sage read" on public.sage_messages for select using (auth.uid() = user_id);
drop policy if exists "own sage insert" on public.sage_messages;
create policy "own sage insert" on public.sage_messages for insert with check (auth.uid() = user_id);

-- Table privileges (newer Supabase projects do not grant these by default). RLS still applies.
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on public.profiles, public.accounts, public.tasks, public.sage_messages to authenticated;
grant all on public.profiles, public.accounts, public.tasks, public.sage_messages, public.contact_messages to service_role;
-- Re-apply the profile column restriction after the broad grant above.
revoke update on public.profiles from authenticated, anon;
grant update (full_name, company) on public.profiles to authenticated;

-- Stripe webhook support
alter table public.profiles add column if not exists stripe_customer_id text;
alter table public.profiles add column if not exists stripe_subscription_id text;
create index if not exists profiles_stripe_sub_idx on public.profiles (stripe_subscription_id);

create table if not exists public.stripe_events (
  id text primary key,
  type text not null,
  note text,
  created_at timestamptz not null default now()
);
alter table public.stripe_events enable row level security;
grant all on public.stripe_events to service_role;
