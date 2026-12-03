-- HUMANITY 2046 — show approved visitor ideas publicly, nothing else.
-- Applied to project musee-2046 on 2026-12-03 (migration "public_read_approved_ideas").
-- Existing policies are kept: anon/authenticated may INSERT only 'pending' rows (submissions_insert);
-- admins (public.is_admin()) read/update/delete everything.

-- 1. Anonymous visitors may read only the public columns (never user_id, reviewer_note, image paths).
revoke select on public.submissions from anon;
grant select (id, title, description, problem, category_id, world, author_name, status, created_at)
  on public.submissions to anon;

-- 2. ...and only rows that a moderator approved.
drop policy if exists submissions_public_read_approved on public.submissions;
create policy submissions_public_read_approved on public.submissions
  for select to anon using (status = 'approved');

-- 3. Defence in depth: the public roles never need TRUNCATE.
revoke truncate on public.submissions from anon, authenticated;

-- Tested as role anon inside a rolled-back transaction:
--   insert pending → ok · pending row visible → 0 rows · after approval → visible
--   insert with status 'approved' → denied (42501) · select user_id / reviewer_note → denied
--   update → 0 rows affected
