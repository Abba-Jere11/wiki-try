
-- 1) Create the leaders table
create table if not exists public.leaders (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text not null,
  bio text,
  email text,
  phone text,
  image text,
  slug text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Ensure slug is unique for clean URLs
create unique index if not exists leaders_slug_key on public.leaders (slug);

-- 2) Enable RLS
alter table public.leaders enable row level security;

-- 3) RLS policies
-- Anyone can view leaders
drop policy if exists "Anyone can view leaders" on public.leaders;
create policy "Anyone can view leaders"
  on public.leaders
  for select
  using (true);

-- Authenticated users can insert leaders
drop policy if exists "Authenticated users can insert leaders" on public.leaders;
create policy "Authenticated users can insert leaders"
  on public.leaders
  for insert
  to authenticated
  with check (true);

-- Authenticated users can update leaders
drop policy if exists "Authenticated users can update leaders" on public.leaders;
create policy "Authenticated users can update leaders"
  on public.leaders
  for update
  to authenticated
  using (true);

-- Authenticated users can delete leaders
drop policy if exists "Authenticated users can delete leaders" on public.leaders;
create policy "Authenticated users can delete leaders"
  on public.leaders
  for delete
  to authenticated
  using (true);
