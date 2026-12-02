-- Livre d'or du futur : souvenirs proposés par les visiteurs
create table if not exists public.souvenirs (
  id bigint generated always as identity primary key,
  titre text not null check (char_length(titre) between 1 and 80),
  annee int not null check (annee between 2027 and 2046),
  texte text not null check (char_length(texte) between 1 and 300),
  signature text check (signature is null or char_length(signature) <= 40),
  created_at timestamptz not null default now()
);

alter table public.souvenirs enable row level security;

-- Lecture publique
create policy "souvenirs_lecture_publique" on public.souvenirs
  for select to anon, authenticated using (true);

-- Ajout public (pas de modification ni de suppression)
create policy "souvenirs_ajout_public" on public.souvenirs
  for insert to anon, authenticated with check (true);
