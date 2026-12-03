import { useState } from 'react';
import { IconCheck as Check, IconLogin as LogIn, IconLogout as LogOut, IconX as X } from '@tabler/icons-react';
import { parseDescription } from '../lib/proposal';
import { listPending, review, signIn, type Idea } from '../lib/api';
import { useLang } from '../lib/lang';
import type { L } from '../data/types';

const A = {
  title: { fr: 'Modération des idées', ar: 'مراجعة الأفكار', en: 'Idea moderation' },
  note: {
    fr: 'Réservé aux modérateurs. Les droits sont vérifiés par la base de données (table admins), pas par cette page.',
    ar: 'مخصص للمشرفين. تتحقق قاعدة البيانات من الصلاحيات (جدول admins)، لا هذه الصفحة.',
    en: 'For moderators only. Rights are checked by the database (admins table), not by this page.',
  },
  email: { fr: 'E-mail', ar: 'البريد الإلكتروني', en: 'Email' },
  password: { fr: 'Mot de passe', ar: 'كلمة المرور', en: 'Password' },
  login: { fr: 'Se connecter', ar: 'تسجيل الدخول', en: 'Sign in' },
  logout: { fr: 'Se déconnecter', ar: 'تسجيل الخروج', en: 'Sign out' },
  bad: { fr: 'Connexion refusée.', ar: 'رُفض تسجيل الدخول.', en: 'Sign-in refused.' },
  none: { fr: 'Aucune idée en attente (ou compte sans droits de modération).', ar: 'لا توجد أفكار قيد الانتظار (أو الحساب بلا صلاحيات مراجعة).', en: 'No pending ideas (or this account has no moderation rights).' },
  approve: { fr: 'Valider', ar: 'اعتماد', en: 'Approve' },
  reject: { fr: 'Refuser', ar: 'رفض', en: 'Reject' },
  denied: { fr: 'Action refusée par la base de données.', ar: 'رفضت قاعدة البيانات الإجراء.', en: 'Action refused by the database.' },
  problem: { fr: 'Pourquoi c’est important', ar: 'لماذا هو مهم', en: 'Why it matters' },
  impact: { fr: 'Effet', ar: 'الأثر', en: 'Impact' },
  year: { fr: 'Année', ar: 'السنة', en: 'Year' },
  by: { fr: 'Auteur / institution', ar: 'المؤلف / المؤسسة', en: 'Author / institution' },
  source: { fr: 'Source (à vérifier avant validation)', ar: 'المصدر (يُتحقق منه قبل الاعتماد)', en: 'Source (check before approving)' },
  wlang: { fr: 'Langue', ar: 'اللغة', en: 'Language' },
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

  return (
    <section className="wrap page admin" aria-labelledby="ad-h">
      <h1 id="ad-h">{s('title')}</h1>
      <p className="muted">{s('note')}</p>
      {!token ? (
        <form className="form narrow" onSubmit={login}>
          <label><span>{s('email')}</span><input name="email" type="email" required autoComplete="username" dir="ltr" /></label>
          <label><span>{s('password')}</span><input name="password" type="password" required autoComplete="current-password" dir="ltr" /></label>
          <button className="btn" disabled={busy}><LogIn aria-hidden stroke={1.75} size={18} />{s('login')}</button>
        </form>
      ) : (
        <>
          <p><button type="button" className="btn ghost sm" onClick={() => { setToken(null); setItems(null); }}><LogOut aria-hidden stroke={1.75} size={16} />{s('logout')}</button></p>
          {items && items.length === 0 && <p>{s('none')}</p>}
          <ul className="idea-list">
            {items?.map((i) => (
              <li key={i.id} className="idea" dir="auto">
                <h2 className="h4">{i.title}</h2>
                {(() => {
                  const d = parseDescription(i.description);
                  return (
                    <>
                      <p>{d.short}</p>
                      <p><b>{s('problem')}:</b> {i.problem}</p>
                      {d.impact && <p><b>{s('impact')}:</b> {d.impact}</p>}
                      <p className="small">
                        {d.year && <>{s('year')}: {d.year} · </>}
                        {d.by && <>{s('by')}: {d.by} · </>}
                        {d.lang && <>{s('wlang')}: {d.lang}</>}
                      </p>
                      {d.source && <p className="small">{s('source')}: <a href={d.source} target="_blank" rel="noopener noreferrer nofollow" dir="ltr">{d.source}</a></p>}
                    </>
                  );
                })()}
                <p className="muted small">{i.author_name ?? '—'} · {i.category_id} · {new Date(i.created_at).toLocaleString(lang)}</p>
                <p className="row">
                  <button type="button" className="btn sm" disabled={busy} onClick={() => act(i.id, 'approved')}><Check aria-hidden stroke={1.75} size={16} />{s('approve')}</button>
                  <button type="button" className="btn ghost sm" disabled={busy} onClick={() => act(i.id, 'rejected')}><X aria-hidden stroke={1.75} size={16} />{s('reject')}</button>
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="form-msg error" role="status">{msg}</p>
    </section>
  );
}
