import { registerSender } from './outbox';
/*
 * Visitor ideas, stored in the existing Supabase table public.submissions.
 * Only the PUBLIC publishable key is used here. Row Level Security decides everything:
 *  - anyone may INSERT an idea, which is forced to status 'pending';
 *  - anyone may READ approved ideas only, and only public columns;
 *  - reading pending ideas and approving/rejecting requires a signed-in user listed in public.admins.
 * The secret (service_role) key is never used in the browser.
 */
const URL_ = (import.meta.env.VITE_SUPABASE_URL as string | undefined) ?? 'https://vrjsxmgjkqrxaapwyhdi.supabase.co';
const KEY = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ?? 'sb_publishable_EjAyVWTGNL72wolfqQ1UtQ_9xW6Sf6X';

export interface Idea {
  id: string;
  title: string;
  description: string;
  problem: string;
  category_id: string;
  author_name: string | null;
  world?: 'past' | 'future';
  created_at: string;
  status?: string;
}

const PUBLIC_COLS = 'id,title,description,problem,category_id,world,author_name,created_at';

function headers(token?: string): HeadersInit {
  return { apikey: KEY, Authorization: `Bearer ${token ?? KEY}`, 'Content-Type': 'application/json' };
}

async function ok(r: Response) {
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r;
}

export async function listApproved(world: 'past' | 'future', signal?: AbortSignal): Promise<Idea[]> {
  const r = await fetch(`${URL_}/rest/v1/submissions?select=${PUBLIC_COLS}&status=eq.approved&world=eq.${world}&order=created_at.desc&limit=12`, { headers: headers(), signal });
  return (await ok(r)).json();
}

/** Sends a suggestion. The database forces status 'pending'; nothing is public until a moderator approves it. */
export async function submitIdea(row: { title: string; problem: string; description: string; category_id: string; author_name: string | null; world: 'past' | 'future' }) {
  await ok(await fetch(`${URL_}/rest/v1/submissions`, {
    method: 'POST',
    headers: { ...headers(), Prefer: 'return=minimal' },
    body: JSON.stringify(row),
  }));
}

// Ideas queued offline (lib/outbox.ts) are sent with the same call when the network returns.
registerSender('idea', (b) => submitIdea(b as Parameters<typeof submitIdea>[0]));

/* ── Admin (moderation). Authorisation is enforced by the database (is_admin()), not by this page. ── */
export async function signIn(email: string, password: string): Promise<string> {
  const r = await fetch(`${URL_}/auth/v1/token?grant_type=password`, { method: 'POST', headers: headers(), body: JSON.stringify({ email, password }) });
  const j = await (await ok(r)).json();
  return j.access_token as string;
}

export async function listPending(token: string): Promise<Idea[]> {
  const r = await fetch(`${URL_}/rest/v1/submissions?select=${PUBLIC_COLS},status&status=eq.pending&order=created_at.asc&limit=100`, { headers: headers(token) });
  return (await ok(r)).json();
}

export async function review(token: string, id: string, status: 'approved' | 'rejected'): Promise<boolean> {
  const r = await fetch(`${URL_}/rest/v1/submissions?id=eq.${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { ...headers(token), Prefer: 'return=representation' },
    body: JSON.stringify({ status, reviewed_at: new Date().toISOString() }),
  });
  const rows = await (await ok(r)).json();
  return Array.isArray(rows) && rows.length === 1; // 0 rows = not an admin (RLS)
}
