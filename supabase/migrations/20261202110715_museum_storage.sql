-- Applied to the Supabase project (copy kept in the repo for reference).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('museum-media', 'museum-media', true, 5242880, array['image/jpeg','image/png','image/webp','image/avif']),
  ('idea-uploads', 'idea-uploads', false, 2097152, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

-- museum-media : public en lecture (URL publique), écriture réservée aux admins
create policy "museum_media_admin_insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'museum-media' and (select public.is_admin()));
create policy "museum_media_admin_update" on storage.objects for update to authenticated
  using (bucket_id = 'museum-media' and (select public.is_admin()));
create policy "museum_media_admin_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'museum-media' and (select public.is_admin()));
create policy "museum_media_admin_select" on storage.objects for select to authenticated
  using (bucket_id = 'museum-media' and (select public.is_admin()));

-- idea-uploads : dépôt anonyme dans le dossier pending/, lecture et suppression par les admins
create policy "idea_uploads_insert" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'idea-uploads' and (storage.foldername(name))[1] = 'pending');
create policy "idea_uploads_admin_select" on storage.objects for select to authenticated
  using (bucket_id = 'idea-uploads' and (select public.is_admin()));
create policy "idea_uploads_admin_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'idea-uploads' and (select public.is_admin()));
