import { useState } from 'react';
import { Check, LogIn, LogOut, X } from 'lucide-react';
import { btn } from '../ui';
import { parseDescription } from '../lib/proposal';
import { listPending, review, signIn, type Idea } from '../lib/api';
import { useLang } from '../lib/lang';
import type { L } from '../data/types';

const A = {
  title: { fr: 'Modération des idées', en: 'Idea moderation' },
  note: {
    fr: 'Réservé aux modérateurs. Les droits sont vérifiés par la base de données (table admins), pas par cette page.',
    en: 'For moderators only. Rights are checked by the database (admins table), not by this page.',
  },
  email: { fr: 'E-mail', en: 'Email' },
  password: { fr: 'Mot de passe', en: 'Password' },
  login: { fr: 'Se connecter', en: 'Sign in' },
  logout: { fr: 'Se déconnecter', en: 'Sign out' },
  bad: { fr: 'Connexion refusée.', en: 'Sign-in refused.' },
  none: { fr: 'Aucune idée en attente (ou compte sans droits de modération).', en: 'No pending ideas (or this account has no moderation rights).' },
  approve: { fr: 'Valider', en: 'Approve' },
  reject: { fr: 'Refuser', en: 'Reject' },
  denied: { fr: 'Action refusée par la base de données.', en: 'Action refused by the database.' },
  problem: { fr: 'Pourquoi c’est important', en: 'Why it matters' },
  impact: { fr: 'Effet', en: 'Impact' },
  year: { fr: 'Année', en: 'Year' },
  by: { fr: 'Auteur / institution', en: 'Author / institution' },
  source: { fr: 'Source (à vérifier avant validation)', en: 'Source (check before approving)' },
  wlang: { fr: 'Langue', en: 'Language' },
} satisfies Record<string, L>;

export default function Admin() {
  const { lang } = useLang();
  const s = (k: keyof typeof A) => A[k][lang];
  const [token, setToken] = useState<string | null>(null); // kept in memory only
  const [items, setItems] = useState<Idea[] | null>(null);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  async function login(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const f = new FormData(ev.currentTarget);
    setBusy(true); setMsg('');
    try {
      const tok = await signIn(String(f.get('email')), String(f.get('password')));
      setToken(tok);
      setItems(await listPending(tok));
    } catch { setMsg(s('bad')); }
    setBusy(false);
  }

  async function act(id: string, status: 'approved' | 'rejected') {
    if (!token) return;
    setBusy(true); setMsg('');
    try {
      if (await review(token, id, status)) setItems((xs) => xs?.filter((x) => x.id !== id) ?? null);
      else setMsg(s('denied'));
    } catch { setMsg(s('denied')); }
    setBusy(false);
  }

  const inp = 'w-full rounded-2xl border border-navy/15 bg-ivory px-4 py-3 focus:border-emerald focus:outline-none';
  return (
    <section className="admin wrap max-w-4xl py-14" aria-labelledby="ad-h">
      <h1 id="ad-h" className="font-display text-4xl text-navy">{s('title')}</h1>
      <p className="mt-3 text-muted">{s('note')}</p>
      {!token ? (
        <form className="mt-8 max-w-md space-y-4 rounded-3xl border border-navy/10 bg-paper p-6 shadow-card" onSubmit={login}>
          <label className="block space-y-2"><span className="font-semibold text-navy">{s('email')}</span><input className={inp} name="email" type="email" required autoComplete="username" dir="ltr" /></label>
          <label className="block space-y-2"><span className="font-semibold text-navy">{s('password')}</span><input className={inp} name="password" type="password" required autoComplete="current-password" dir="ltr" /></label>
          <button className={btn.dark} disabled={busy}><LogIn aria-hidden size={18} />{s('login')}</button>
        </form>
      ) : (
        <>
          <p className="mt-6"><button type="button" className={btn.ghost} onClick={() => { setToken(null); setItems(null); }}><LogOut aria-hidden size={16} />{s('logout')}</button></p>
          {items && items.length === 0 && <p className="mt-6">{s('none')}</p>}
          <ul className="mt-6 space-y-4">
            {items?.map((i) => (
              <li key={i.id} className="idea space-y-2 rounded-3xl border border-navy/10 bg-paper p-6 shadow-card" dir="auto">
                <p className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${i.world === 'future' ? 'bg-future-50 text-future-700' : 'bg-emerald-50 text-emerald-700'}`}>
                  {i.world === 'future' ? (lang === 'fr' ? 'Idée pour l’avenir (hypothèse)' : 'Idea for the future (hypothesis)') : (lang === 'fr' ? 'Réussite proposée' : 'Suggested achievement')}
                </p>
                <h2 className="font-display text-xl text-navy">{i.title}</h2>
                {(() => {
                  const d = parseDescription(i.description);
                  return (
                    <>
                      <p>{d.short}</p>
                      <p><b>{s('problem')}:</b> {i.problem}</p>
                      {d.impact && <p><b>{s('impact')}:</b> {d.impact}</p>}
                      <p className="text-sm">
                        {d.year && <>{s('year')}: {d.year} · </>}
                        {d.by && <>{s('by')}: {d.by} · </>}
                        {d.lang && <>{s('wlang')}: {d.lang}</>}
                      </p>
                      {d.source && <p className="break-all text-sm">{s('source')}: <a className="text-emerald-700 underline" href={d.source} target="_blank" rel="noopener noreferrer nofollow" dir="ltr">{d.source}</a></p>}
                    </>
                  );
                })()}
                <p className="text-sm text-muted">{i.author_name ?? '—'} · {i.category_id} · {new Date(i.created_at).toLocaleString(lang)}</p>
                <p className="flex flex-wrap gap-3 pt-2">
                  <button type="button" className={btn.dark} disabled={busy} onClick={() => act(i.id, 'approved')}><Check aria-hidden size={16} />{s('approve')}</button>
                  <button type="button" className={btn.ghost} disabled={busy} onClick={() => act(i.id, 'rejected')}><X aria-hidden size={16} />{s('reject')}</button>
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="form-msg error mt-4 font-medium text-danger" role="status">{msg}</p>
    </section>
  );
}
