import { useEffect, useRef, useState } from 'react';
import { Lightbulb, Send } from 'lucide-react';
import { THEMES, THEME, THEME_OF_CATEGORY } from '../data/themes';
import { LIMITS, listApproved, submitIdea, type Idea } from '../lib/api';
import { useLang } from '../lib/lang';

const COOLDOWN_KEY = 'h46.lastIdea';
const COOLDOWN_MS = 60_000;

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'wait' | 'invalid';

/** Visitor ideas: sent as "pending"; only ideas approved by a moderator are listed. */
export default function Ideas() {
  const { lang, t } = useLang();
  const [status, setStatus] = useState<Status>('idle');
  const [ideas, setIdeas] = useState<Idea[] | null>(null);
  const [loadErr, setLoadErr] = useState(false);
  const box = useRef<HTMLElement>(null);

  // Load approved ideas only when the section comes near the screen.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ctrl = new AbortController();
    const load = () => listApproved(ctrl.signal).then(setIdeas).catch((e) => { if (e.name !== 'AbortError') setLoadErr(true); });
    if (!('IntersectionObserver' in window)) { load(); return () => ctrl.abort(); }
    const io = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { io.disconnect(); load(); } }, { rootMargin: '400px' });
    io.observe(el);
    return () => { io.disconnect(); ctrl.abort(); };
  }, []);

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const f = new FormData(ev.currentTarget);
    if (f.get('website')) { setStatus('sent'); return; } // honeypot: bots fill hidden fields
    const v = {
      title: String(f.get('title') ?? '').trim(),
      problem: String(f.get('problem') ?? '').trim(),
      description: String(f.get('description') ?? '').trim(),
      category_id: THEME[(f.get('theme') as keyof typeof THEME) ?? 'digital']?.category ?? 'technology',
      author_name: String(f.get('author') ?? '').trim(),
    };
    const within = (s: string, [a, b]: readonly [number, number]) => s.length >= a && s.length <= b;
    if (!within(v.title, LIMITS.title) || !within(v.problem, LIMITS.problem) || !within(v.description, LIMITS.description) || !within(v.author_name, LIMITS.author)) {
      setStatus('invalid'); return;
    }
    try {
      const last = Number(localStorage.getItem(COOLDOWN_KEY) ?? 0);
      if (Date.now() - last < COOLDOWN_MS) { setStatus('wait'); return; }
    } catch { /* storage blocked */ }
    setStatus('sending');
    try {
      await submitIdea(v);
      try { localStorage.setItem(COOLDOWN_KEY, String(Date.now())); } catch { /* ignore */ }
      (ev.target as HTMLFormElement).reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  const msg: Partial<Record<Status, string>> = { sent: t('fSent'), error: t('fError'), wait: t('fWait'), invalid: t('fInvalid') };
  const chars = (k: keyof typeof LIMITS) => t('fChars', { min: LIMITS[k][0], max: LIMITS[k][1] });

  return (
    <section ref={box} id="ideas" className="wrap section ideas" aria-labelledby="ideas-h">
      <h2 id="ideas-h"><Lightbulb aria-hidden size={22} />{t('ideasTitle')}</h2>
      <p className="muted">{t('ideasIntro')}</p>
      <div className="ideas-grid">
        <form className="form" onSubmit={onSubmit}>
          <label>
            <span>{t('fTitle')} <small>({chars('title')})</small></span>
            <input id="idea-title" name="title" required minLength={LIMITS.title[0]} maxLength={LIMITS.title[1]} autoComplete="off" />
          </label>
          <label>
            <span>{t('fProblem')} <small>({chars('problem')})</small></span>
            <textarea name="problem" required rows={2} minLength={LIMITS.problem[0]} maxLength={LIMITS.problem[1]} />
          </label>
          <label>
            <span>{t('fDesc')} <small>({chars('description')})</small></span>
            <textarea name="description" required rows={4} minLength={LIMITS.description[0]} maxLength={LIMITS.description[1]} />
          </label>
          <div className="form-row">
            <label>
              <span>{t('fTheme')}</span>
              <select name="theme" defaultValue="digital">
                {THEMES.map((th) => <option key={th.id} value={th.id}>{th.name[lang]}</option>)}
              </select>
            </label>
            <label>
              <span>{t('fName')}</span>
              <input name="author" maxLength={LIMITS.author[1]} autoComplete="given-name" />
            </label>
          </div>
          <label className="hp" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <p className="muted small">{t('fPrivacy')}</p>
          <button className="btn" type="submit" disabled={status === 'sending'}>
            <Send aria-hidden size={18} className="flip" />{status === 'sending' ? t('fSending') : t('fSend')}
          </button>
          <p className={`form-msg ${status}`} role="status" aria-live="polite">{msg[status] ?? ''}</p>
        </form>

        <div className="approved">
          <h3>{t('approvedTitle')}</h3>
          {loadErr ? <p className="muted">{t('approvedError')}</p>
            : ideas === null ? <p className="muted">{t('loading')}</p>
            : ideas.length === 0 ? <p className="muted">{t('approvedNone')}</p>
            : (
              <ul className="idea-list">
                {ideas.map((i) => (
                  <li key={i.id} className="idea" dir="auto">
                    <p className="idea-tag"><span className="badge badge-future">{t('ideaTag')}</span> <span className="muted small">{THEME[THEME_OF_CATEGORY[i.category_id] ?? 'digital'].name[lang]}</span></p>
                    <h4>{i.title}</h4>
                    <p>{i.problem}</p>
                    <p className="muted small">{i.description}</p>
                    {i.author_name && <p className="small">{t('approvedBy', { name: i.author_name })}</p>}
                  </li>
                ))}
              </ul>
            )}
        </div>
      </div>
    </section>
  );
}
