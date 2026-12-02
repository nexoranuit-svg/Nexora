-- Applied to the Supabase project (copy kept in the repo for reference).
-- ───────── Tables de contenu ─────────
create table public.categories (
  id text primary key check (id ~ '^[a-z0-9-]{2,40}$'),
  label text not null check (char_length(label) between 1 and 80),
  icon text not null default '✦',
  description text,
  sort int not null default 0
);

create table public.inventions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]{2,80}$'),
  world text not null check (world in ('past','future')),
  status text not null default 'published' check (status in ('draft','published')),
  featured boolean not null default false,
  title text not null check (char_length(title) between 1 and 140),
  year int not null,
  date_label text,
  date_type text not null default 'milestone'
    check (date_type in ('invention','discovery','launch','approval','milestone','concept')),
  category_id text not null references public.categories(id) on update cascade,
  country text, inventor text,
  icon text not null default '✦',
  summary text not null,
  story text, how_it_works text, problem text, impact text, benefits text, risks text,
  maturity smallint check (maturity between 1 and 5),
  model text, related_slug text, wiki text, image_url text, image_credit text,
  sort int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- Garde-fou : un concept futur ne peut jamais être daté dans le passé, et inversement
  constraint world_year_coherence check (
    (world = 'past' and year between 1900 and 2026 and date_type <> 'concept') or
    (world = 'future' and year between 2027 and 2100 and date_type = 'concept')
  )
);
create index inventions_world_year_idx on public.inventions (world, year);
create index inventions_category_idx on public.inventions (category_id);

create table public.sources (
  id bigint generated always as identity primary key,
  invention_id uuid not null references public.inventions(id) on delete cascade,
  label text not null check (char_length(label) between 1 and 200),
  url text not null check (url ~ '^https?://'),
  sort int not null default 0
);
create index sources_invention_idx on public.sources (invention_id);

create table public.media (
  id bigint generated always as identity primary key,
  invention_id uuid not null references public.inventions(id) on delete cascade,
  url text not null check (url ~ '^https?://'),
  caption text, credit text,
  sort int not null default 0
);
create index media_invention_idx on public.media (invention_id);

-- ───────── Administration ─────────
create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins where user_id = (select auth.uid())) $$;

-- ───────── Contributions des visiteurs ─────────
create table public.submissions (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 100),
  description text not null check (char_length(description) between 10 and 1200),
  problem text not null check (char_length(problem) between 5 and 600),
  category_id text not null references public.categories(id) on update cascade,
  world text not null check (world in ('past','future')),
  image_path text check (image_path is null or image_path ~ '^[a-zA-Z0-9/_.-]{1,200}$'),
  author_name text check (author_name is null or char_length(author_name) <= 60),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  reviewer_note text,
  public_image_url text,
  user_id uuid default auth.uid(),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);
create index submissions_status_idx on public.submissions (status, created_at desc);

-- ───────── Données personnelles des visiteurs (chacun ne voit que les siennes) ─────────
create table public.favorites (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  invention_id uuid not null references public.inventions(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, invention_id)
);
create index favorites_invention_idx on public.favorites (invention_id);

create table public.ratings (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  invention_id uuid not null references public.inventions(id) on delete cascade,
  score smallint not null check (score between 1 and 5),
  updated_at timestamptz not null default now(),
  primary key (user_id, invention_id)
);
create index ratings_invention_idx on public.ratings (invention_id);

create table public.progress (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  memory smallint not null default 100 check (memory between 0 and 100),
  visited text[] not null default '{}',
  tour_done boolean not null default false,
  challenges int not null default 0,
  updated_at timestamptz not null default now()
);

-- ───────── Statistiques anonymes ─────────
create table public.page_views (
  id bigint generated always as identity primary key,
  path text not null check (char_length(path) between 1 and 200),
  world text check (world in ('portal','past','future','lab','other')),
  invention_slug text check (invention_slug is null or invention_slug ~ '^[a-z0-9-]{2,80}$'),
  created_at timestamptz not null default now()
);
create index page_views_created_idx on public.page_views (created_at desc);

create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
create trigger inventions_touch before update on public.inventions
  for each row execute function public.touch_updated_at();

-- ───────── RLS ─────────
alter table public.categories enable row level security;
alter table public.inventions enable row level security;
alter table public.sources enable row level security;
alter table public.media enable row level security;
alter table public.admins enable row level security;
alter table public.submissions enable row level security;
alter table public.favorites enable row level security;
alter table public.ratings enable row level security;
alter table public.progress enable row level security;
alter table public.page_views enable row level security;

create policy categories_read on public.categories for select to anon, authenticated using (true);
create policy categories_admin_ins on public.categories for insert to authenticated with check ((select public.is_admin()));
create policy categories_admin_upd on public.categories for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy categories_admin_del on public.categories for delete to authenticated using ((select public.is_admin()));

create policy inventions_read on public.inventions for select to anon, authenticated
  using (status = 'published' or (select public.is_admin()));
create policy inventions_admin_ins on public.inventions for insert to authenticated with check ((select public.is_admin()));
create policy inventions_admin_upd on public.inventions for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy inventions_admin_del on public.inventions for delete to authenticated using ((select public.is_admin()));

create policy sources_read on public.sources for select to anon, authenticated using (
  (select public.is_admin()) or exists (select 1 from public.inventions i where i.id = invention_id and i.status = 'published'));
create policy sources_admin_ins on public.sources for insert to authenticated with check ((select public.is_admin()));
create policy sources_admin_upd on public.sources for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy sources_admin_del on public.sources for delete to authenticated using ((select public.is_admin()));

create policy media_read on public.media for select to anon, authenticated using (
  (select public.is_admin()) or exists (select 1 from public.inventions i where i.id = invention_id and i.status = 'published'));
create policy media_admin_ins on public.media for insert to authenticated with check ((select public.is_admin()));
create policy media_admin_upd on public.media for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy media_admin_del on public.media for delete to authenticated using ((select public.is_admin()));

-- Admins : chacun peut seulement vérifier sa propre ligne ; aucune écriture via l'API
create policy admins_self on public.admins for select to authenticated using (user_id = (select auth.uid()));

-- Propositions : dépôt ouvert, toujours en attente ; lecture et modération par les admins
create policy submissions_insert on public.submissions for insert to anon, authenticated
  with check (status = 'pending' and reviewed_at is null and reviewer_note is null and public_image_url is null
              and (user_id is null or user_id = (select auth.uid())));
create policy submissions_admin_read on public.submissions for select to authenticated using ((select public.is_admin()));
create policy submissions_admin_upd on public.submissions for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy submissions_admin_del on public.submissions for delete to authenticated using ((select public.is_admin()));

create policy favorites_own on public.favorites for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy favorites_admin_read on public.favorites for select to authenticated using ((select public.is_admin()));
create policy ratings_own on public.ratings for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy ratings_admin_read on public.ratings for select to authenticated using ((select public.is_admin()));
create policy progress_own on public.progress for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy page_views_insert on public.page_views for insert to anon, authenticated with check (true);
create policy page_views_admin_read on public.page_views for select to authenticated using ((select public.is_admin()));

-- ───────── Fonctions publiques en lecture seule ─────────
-- Idées approuvées : colonnes publiques uniquement (jamais user_id ni note de modération)
create or replace function public.approved_ideas()
returns table (id uuid, title text, description text, problem text, category_id text, world text,
               author_name text, image_url text, created_at timestamptz)
language sql stable security definer set search_path = ''
as $$
  select s.id, s.title, s.description, s.problem, s.category_id, s.world, s.author_name,
         s.public_image_url, s.created_at
  from public.submissions s where s.status = 'approved'
  order by s.reviewed_at desc nulls last limit 60
$$;

-- Moyenne des notes par œuvre (agrégats anonymes)
create or replace function public.rating_stats()
returns table (invention_id uuid, average numeric, votes int)
language sql stable security definer set search_path = ''
as $$
  select r.invention_id, round(avg(r.score)::numeric, 2), count(*)::int
  from public.ratings r group by r.invention_id
$$;

grant usage on schema public to anon, authenticated;
grant select on public.categories, public.inventions, public.sources, public.media to anon, authenticated;
grant insert, update, delete on public.categories, public.inventions, public.sources, public.media to authenticated;
grant select on public.admins to authenticated;
grant insert on public.submissions to anon, authenticated;
grant select, update, delete on public.submissions to authenticated;
grant select, insert, update, delete on public.favorites, public.ratings, public.progress to authenticated;
grant insert on public.page_views to anon, authenticated;
grant select on public.page_views to authenticated;
revoke execute on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;
revoke execute on function public.approved_ideas() from public;
grant execute on function public.approved_ideas() to anon, authenticated;
revoke execute on function public.rating_stats() from public;
grant execute on function public.rating_stats() to anon, authenticated;
