-- Trevs Design — Supabase schema + row-level security
-- Run in Supabase SQL editor. Storage buckets: `proofs` (private), `portfolio` (public read).

create extension if not exists pgcrypto;

-- Admin allowlist (emails also listed in ADMIN_EMAILS env var)
create table if not exists public.admins (
  email text primary key
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null default 'client' check (role in ('client', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  whatsapp text,
  service text,
  budget text,
  deadline date,
  message text not null,
  attachment_path text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  client_email text not null,
  title text not null,
  service text,
  status text not null default 'active',
  revision_rounds_included integer not null default 2,
  revision_rounds_used integer not null default 0,
  deposit_confirmed boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.milestones (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  stage text not null check (stage in ('Discover', 'Define', 'Design', 'Deliver')),
  status text not null default 'pending',
  due_date date,
  notes text,
  position integer not null default 0
);

create table if not exists public.proofs (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  milestone_id uuid references public.milestones(id) on delete set null,
  title text not null,
  file_path text not null,
  version integer not null default 1,
  status text not null default 'awaiting-review',
  created_at timestamptz not null default now()
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  proof_id uuid not null references public.proofs(id) on delete cascade,
  author_email text not null,
  pin_x numeric not null check (pin_x between 0 and 1),
  pin_y numeric not null check (pin_y between 0 and 1),
  body text not null,
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text,
  image_path text,
  concept boolean not null default true,
  summary text,
  problem text,
  response text,
  layers jsonb not null default '[]'::jsonb,
  published boolean not null default false,
  position integer not null default 0
);

create table if not exists public.packages (
  slug text primary key,
  price_min integer not null,
  price_max integer,
  updated_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;
alter table public.projects enable row level security;
alter table public.milestones enable row level security;
alter table public.proofs enable row level security;
alter table public.comments enable row level security;
alter table public.portfolio_items enable row level security;
alter table public.packages enable row level security;
alter table public.admins enable row level security;
alter table public.profiles enable row level security;

-- Helpers
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where email = auth.jwt() ->> 'email');
$$;

create or replace function public.owns_project(p_project_id uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.projects p
    where p.id = p_project_id and p.client_email = auth.jwt() ->> 'email'
  );
$$;

-- Admin policies
create policy "admin all enquiries" on public.enquiries for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all projects" on public.projects for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all milestones" on public.milestones for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all proofs" on public.proofs for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all comments" on public.comments for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all portfolio" on public.portfolio_items for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all packages" on public.packages for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin read admins" on public.admins for select to authenticated using (public.is_admin());

-- Client project room policies: a client sees ONLY their own project rows.
create policy "client own projects" on public.projects for select to authenticated using (client_email = auth.jwt() ->> 'email');
create policy "client own milestones" on public.milestones for select to authenticated using (public.owns_project(project_id));
create policy "client own proofs" on public.proofs for select to authenticated using (public.owns_project(project_id));
create policy "client update own proofs" on public.proofs for update to authenticated using (public.owns_project(project_id)) with check (public.owns_project(project_id));
create policy "client own comments" on public.comments for all to authenticated using (
  exists (select 1 from public.proofs pr where pr.id = proof_id and public.owns_project(pr.project_id))
) with check (
  exists (select 1 from public.proofs pr where pr.id = proof_id and public.owns_project(pr.project_id))
);

-- Public read for published portfolio + package prices
create policy "public published portfolio" on public.portfolio_items for select to anon, authenticated using (published = true);
create policy "public packages" on public.packages for select to anon, authenticated using (true);

-- ---------------------------------------------------------------------------
-- Privileges required by the Supabase API roles (applied after table creation)
-- ---------------------------------------------------------------------------
grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to service_role;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant select on public.portfolio_items, public.packages to anon;
grant execute on all functions in schema public to anon, authenticated, service_role;

-- Seed the studio owner as admin (also listed in ADMIN_EMAILS).
insert into public.admins (email) values ('orjiuchechitrevor@gmail.com') on conflict (email) do nothing;

-- ---------------------------------------------------------------------------
-- Storage buckets + policies
-- Buckets created in the dashboard: `proofs` (private), `portfolio` (public).
-- ---------------------------------------------------------------------------
drop policy if exists "admin manage proofs" on storage.objects;
create policy "admin manage proofs" on storage.objects for all to authenticated
  using (bucket_id = 'proofs' and public.is_admin())
  with check (bucket_id = 'proofs' and public.is_admin());
drop policy if exists "admin manage portfolio" on storage.objects;
create policy "admin manage portfolio" on storage.objects for all to authenticated
  using (bucket_id = 'portfolio' and public.is_admin())
  with check (bucket_id = 'portfolio' and public.is_admin());
drop policy if exists "public read portfolio" on storage.objects;
create policy "public read portfolio" on storage.objects for select to anon, authenticated
  using (bucket_id = 'portfolio');
