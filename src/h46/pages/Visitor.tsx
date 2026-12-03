import { useState } from 'react';
import { useI18n } from '../i18n';
import type { Key } from '../i18n';
import { href } from '../router';
import { ROOMS, WORKS, YEARS, roomById, t3, textOf, workById, worksOfRoom, type Work } from '../data';
import { usePersisted, usePrefs, DEFAULT_PREFS } from '../store';
import { useFavorites, useHistory, useYearsVisited } from '../visits';
import { audio, DEFAULT_SOUND, type SoundPrefs } from '../audio/museumAudio';
import { WorkCard } from '../ui/WorkCard';
import { Icon } from '../ui/icons';
import { PageHead } from './Explore';
import { GuideAvatar } from '../guide/Guide';
import { useGuide } from '../guide/GuideContext';

/* ───────────── Quiz (questions generated from the collection) ───────────── */
interface Q { text: string; options: string[]; answer: string; work: Work }

const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

function makeQuiz(t: (k: Key, v?: Record<string, string | number>) => string, content: 'fr' | 'en' | 'ar'): Q[] {
  return shuffle(WORKS).slice(0, 10).map((w, i) => {
    const name = textOf(w, content).name;
    const type = i % 4;
    if (type === 0) {
      const others = shuffle(YEARS.filter((y) => y !== w.year)).slice(0, 3).map(String);
      return { text: t('quiz.qYear', { x: name }), options: shuffle([String(w.year), ...others]), answer: String(w.year), work: w };
    }
    if (type === 1) {
      const r = t3(roomById(w.room)!.name, content);
      const others = shuffle(ROOMS.filter((x) => x.id !== w.room && x.id !== 'future')).slice(0, 3).map((x) => t3(x.name, content));
      return { text: t('quiz.qRoom', { x: name }), options: shuffle([r, ...others]), answer: r, work: w };
    }
    if (type === 2) {
      const a = w.fiction ? t('quiz.fiction') : t('quiz.history');
      return { text: t('quiz.qFiction', { x: name }), options: [t('quiz.history'), t('quiz.fiction')], answer: a, work: w };
    }
    const real = w.fiction ? WORKS.filter((x) => !x.fiction) : [w];
    const target = real.includes(w) ? w : shuffle(real)[0];
    const tn = textOf(target, content);
    const others = shuffle(WORKS.filter((x) => x.id !== target.id && !x.fiction)).slice(0, 3).map((x) => textOf(x, content).people);
    return { text: t('quiz.qWho', { x: tn.name }), options: shuffle([tn.people, ...others]), answer: tn.people, work: target };
  });
}

export function Quiz() {
  const { t, content } = useI18n();
  const [qs, setQs] = useState<Q[] | null>(null);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [best, setBest] = usePersisted('quiz.best', 0);
  const start = () => { setQs(makeQuiz(t, content)); setI(0); setScore(0); setPicked(null); };
  const q = qs?.[i];
  const pick = (o: string) => {
    if (picked || !q) return;
    setPicked(o);
    if (o === q.answer) { setScore((s) => s + 1); audio.success(); } else audio.fail();
  };
  const next = () => {
    if (!qs) return;
    if (i + 1 >= qs.length) { setBest(Math.max(best, score)); setI(qs.length); }
    else { setI(i + 1); setPicked(null); }
  };
  return (
    <div className="page narrow-page">
      <PageHead title={t('quiz.title')} intro={t('quiz.intro')} />
      {!qs && (
        <div className="center">
          <button className="btn-gold big" onClick={start}>{t('quiz.start')}</button>
          {best > 0 && <p className="muted">{t('quiz.best', { s: best })}</p>}
        </div>
      )}
      {qs && q && (
        <div className="quiz panel">
          <p className="muted small">{t('quiz.q', { i: i + 1, n: qs.length })} · {t('quiz.score', { s: score, n: qs.length })}</p>
          <h2>{q.text}</h2>
          <div className="quiz-opts">
            {q.options.map((o) => (
              <button key={o} onClick={() => pick(o)} disabled={!!picked}
                className={`quiz-opt${picked ? (o === q.answer ? ' good' : o === picked ? ' bad' : '') : ''}`}>{o}</button>
            ))}
          </div>
          {picked && (
            <div className="quiz-fb" role="status">
              <p>{picked === q.answer ? t('quiz.correct') : t('quiz.wrong', { a: q.answer })}</p>
              <a href={href('work', q.work.id)} className="small">{textOf(q.work, content).name} →</a>
              <button className="btn-gold" onClick={next}>{t('quiz.nextQ')}</button>
            </div>
          )}
        </div>
      )}
      {qs && !q && (
        <div className="quiz panel center">
          <h2>{t('quiz.score', { s: score, n: qs.length })}</h2>
          <p className="muted">{t('quiz.best', { s: Math.max(best, score) })}</p>
          <button className="btn-gold" onClick={start}>{t('quiz.restart')}</button>
        </div>
      )}
    </div>
  );
}

/* ───────────── Favourites, history, progress ───────────── */
export function VisitorSpace() {
  const { t, content } = useI18n();
  const { fav, clear: clearFav } = useFavorites();
  const { hist, clear: clearHist } = useHistory();
  const { years } = useYearsVisited();
  const seen = new Set(hist.map((h) => h.id));
  const pct = Math.round((seen.size / WORKS.length) * 100);
  return (
    <div className="page">
      <PageHead title={t('prog.title')} intro={t('localOnly')} />
      <section className="panel progress">
        <div className="prog-ring" style={{ ['--p' as string]: pct }}><b>{pct}%</b></div>
        <div>
          <p>{t('prog.text', { v: seen.size, n: WORKS.length })}</p>
          <p>{t('prog.years', { v: years.length })}</p>
          <h3>{t('prog.rooms')}</h3>
          <ul className="prog-rooms">
            {ROOMS.map((r) => {
              const ws = worksOfRoom(r.id);
              const v = ws.filter((w) => seen.has(w.id)).length;
              return (
                <li key={r.id} style={{ ['--hue' as string]: r.hue }}>
                  <span>{r.n}. {t3(r.name, content)}</span>
                  <span className="bar"><i style={{ width: `${(v / ws.length) * 100}%` }} /></span>
                  <small>{v}/{ws.length}</small>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="sec">
        <h2 className="sec-title small">{t('fav.title')}</h2>
        {fav.length ? (
          <>
            <div className="card-grid">{fav.map((id) => workById(id)).filter(Boolean).map((w) => <WorkCard key={w!.id} work={w!} />)}</div>
            <button className="btn-ghost small" onClick={clearFav}>{t('clear')}</button>
          </>
        ) : <p className="empty">{t('fav.empty')}</p>}
      </section>

      <section className="sec">
        <h2 className="sec-title small">{t('hist.title')}</h2>
        {hist.length ? (
          <>
            <ol className="hist-list">
              {hist.slice(0, 30).map((h) => {
                const w = workById(h.id);
                if (!w) return null;
                return (
                  <li key={h.id}>
                    <a href={href('work', w.id)}>{w.year} · {textOf(w, content).name}</a>
                    <time className="muted small">{new Date(h.at).toLocaleString()}</time>
                  </li>
                );
              })}
            </ol>
            <button className="btn-ghost small" onClick={clearHist}>{t('clear')}</button>
          </>
        ) : <p className="empty">{t('hist.empty')}</p>}
      </section>
    </div>
  );
}

/* ───────────── Guestbook (stored in this browser only) ───────────── */
interface Entry { id: number; name: string; msg: string; at: number; lang: string }
export function Guestbook() {
  const { t, lang } = useI18n();
  const [entries, setEntries] = usePersisted<Entry[]>('guestbook', []);
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const [ok, setOk] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !msg.trim()) return;
    setEntries([{ id: Date.now(), name: name.trim().slice(0, 40), msg: msg.trim().slice(0, 500), at: Date.now(), lang }, ...entries].slice(0, 200));
    setName(''); setMsg(''); setOk(true); audio.success();
    setTimeout(() => setOk(false), 3000);
  };
  return (
    <div className="page narrow-page">
      <PageHead title={t('gb.title')} intro={t('gb.intro')} />
      <form className="panel form" onSubmit={submit}>
        <label>{t('gb.name')}<input required maxLength={40} value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label>{t('gb.message')}<textarea required maxLength={500} rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
        <button className="btn-gold" type="submit"><Icon name="pen" size={16} /> {t('gb.sign')}</button>
        <p className="tiny muted">{t('localOnly')}</p>
        {ok && <p className="ok" role="status">{t('gb.thanks')}</p>}
      </form>
      <div className="gb-list">
        {entries.length === 0 && <p className="empty">{t('gb.empty')}</p>}
        {entries.map((e) => (
          <blockquote key={e.id} className="gb-entry" lang={e.lang}>
            <p>{e.msg}</p>
            <footer>— {e.name} · <time>{new Date(e.at).toLocaleDateString()}</time></footer>
          </blockquote>
        ))}
      </div>
    </div>
  );
}

/* ───────────── Invention proposals ───────────── */
interface Proposal { id: number; name: string; desc: string; problem: string; year: string; utility: string; author: string; at: number }
export function Propose() {
  const { t } = useI18n();
  const [items, setItems] = usePersisted<Proposal[]>('proposals', []);
  const empty = { name: '', desc: '', problem: '', year: '2046', utility: '', author: '' };
  const [f, setF] = useState(empty);
  const [msg, setMsg] = useState('');
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name.trim() || !f.desc.trim() || !f.problem.trim() || !f.utility.trim()) { setMsg(t('pr.required')); return; }
    setItems([{ ...f, id: Date.now(), at: Date.now() }, ...items].slice(0, 100));
    setF(empty); setMsg(t('pr.saved')); audio.reveal();
  };
  const exportJson = () => {
    const blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'humanity2046-propositions.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  return (
    <div className="page narrow-page">
      <PageHead title={t('pr.title')} intro={t('pr.intro')} kicker={t('home.changeLife')} />
      <form className="panel form" onSubmit={submit}>
        <label>{t('pr.name')} *<input maxLength={80} value={f.name} onChange={set('name')} required /></label>
        <label>{t('pr.desc')} *<textarea rows={3} maxLength={600} value={f.desc} onChange={set('desc')} required /></label>
        <label>{t('pr.problem')} *<textarea rows={2} maxLength={400} value={f.problem} onChange={set('problem')} required /></label>
        <div className="two">
          <label>{t('pr.year')}<input type="number" min={2026} max={2100} value={f.year} onChange={set('year')} /></label>
          <label>{t('pr.author')}<input maxLength={40} value={f.author} onChange={set('author')} /></label>
        </div>
        <label>{t('pr.utility')} *<textarea rows={2} maxLength={400} value={f.utility} onChange={set('utility')} required /></label>
        <button className="btn-gold" type="submit"><Icon name="bulb" size={16} /> {t('pr.submit')}</button>
        <p className="tiny muted">{t('localOnly')}</p>
        {msg && <p className="ok" role="status">{msg}</p>}
      </form>
      <section className="sec">
        <h2 className="sec-title small">{t('pr.gallery')}</h2>
        {items.length === 0 && <p className="empty">{t('pr.empty')}</p>}
        <div className="prop-grid">
          {items.map((p) => (
            <article key={p.id} className="prop-card panel">
              <span className="badge fiction">{t('era.future')} · {p.year}</span>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <p className="small"><b>{t('pr.problem')} :</b> {p.problem}</p>
              <p className="small"><b>{t('pr.utility')} :</b> {p.utility}</p>
              {p.author && <p className="muted small">— {p.author}</p>}
              <button className="btn-link small" onClick={() => setItems(items.filter((x) => x.id !== p.id))}>{t('pr.delete')}</button>
            </article>
          ))}
        </div>
        {items.length > 0 && <button className="btn-ghost small" onClick={exportJson}><Icon name="download" size={16} /> {t('pr.export')}</button>}
      </section>
    </div>
  );
}

/* ───────────── Settings: sound + accessibility ───────────── */
export function Settings({ onReplayDoor }: { onReplayDoor: () => void }) {
  const { t } = useI18n();
  const [prefs, setPrefs] = usePrefs();
  const [snd, setSnd] = usePersisted<SoundPrefs>('sound', DEFAULT_SOUND);
  const upd = (p: Partial<SoundPrefs>) => { audio.unlock(); audio.setPrefs(p); setSnd({ ...snd, ...p }); };
  const Toggle = ({ k, label }: { k: 'reduceMotion' | 'lightFx' | 'contrast' | 'doorEveryVisit' | 'captions'; label: string }) => (
    <label className="toggle"><input type="checkbox" checked={prefs[k]} onChange={(e) => setPrefs({ ...prefs, [k]: e.target.checked })} /><span>{label}</span></label>
  );
  return (
    <div className="page narrow-page">
      <PageHead title={t('settings')} />
      <section className="panel form">
        <h2>{t('snd.title')}</h2>
        <label className="toggle"><input type="checkbox" checked={!snd.muted} onChange={(e) => { upd({ muted: !e.target.checked }); if (e.target.checked) audio.startMusic(); }} /><span>{t('snd.on')}</span></label>
        {(['master', 'music', 'sfx'] as const).map((k) => (
          <label key={k} className="range">{t(`snd.${k}` as Key)} <output>{Math.round(snd[k] * 100)}%</output>
            <input type="range" min={0} max={1} step={0.05} value={snd[k]} onChange={(e) => upd({ [k]: Number(e.target.value) })} onPointerUp={() => k === 'sfx' ? audio.reveal() : k === 'music' && audio.startMusic()} />
          </label>
        ))}
        <Toggle k="captions" label={t('snd.captions')} />
      </section>
      <section className="panel form">
        <h2>{t('a11y.title')}</h2>
        <Toggle k="reduceMotion" label={t('a11y.motion')} />
        <Toggle k="lightFx" label={t('a11y.light')} />
        <Toggle k="contrast" label={t('a11y.contrast')} />
        <Toggle k="doorEveryVisit" label={t('a11y.door')} />
        <label className="range">{t('a11y.text')} <output>{Math.round(prefs.textScale * 100)}%</output>
          <input type="range" min={0.9} max={1.4} step={0.1} value={prefs.textScale} onChange={(e) => setPrefs({ ...prefs, textScale: Number(e.target.value) })} />
        </label>
        <div className="row-btns">
          <button className="btn-ghost small" onClick={onReplayDoor}><Icon name="door" size={16} /> {t('door.replay')}</button>
          <button className="btn-ghost small" onClick={() => setPrefs(DEFAULT_PREFS)}>{t('reset')}</button>
        </div>
      </section>
    </div>
  );
}

/* ───────────── About ───────────── */
export function About() {
  const { t, tl } = useI18n();
  return (
    <div className="page narrow-page about-page">
      <PageHead title={t('about.title')} intro={t('slogan')} />
      <section className="panel"><p>{t('about.text')}</p></section>
      <section className="panel"><h2>{t('about.trust')}</h2><ul>{tl('about.trustItems').map((s) => <li key={s}>{s}</li>)}</ul></section>
      <section className="panel"><h2>{t('about.how')}</h2><ul>{tl('about.howItems').map((s) => <li key={s}>{s}</li>)}</ul></section>
      <section className="panel guide-about">
        <img src={`${import.meta.env.BASE_URL}guide/guide-portrait.webp`} alt={t('g.name')} loading="lazy" />
        <div><h2>{t('g.name')}</h2><p>{t('about.guide')}</p><p className="small muted">{t('g.local')}</p></div>
      </section>
      <section className="panel">
        <h2>{t('about.subject')}</h2>
        <p><a href="https://www.nuitdelinfo.com/" target="_blank" rel="noopener noreferrer">La Nuit de l'Info <Icon name="external" size={12} /></a></p>
        <p className="muted small">{t('about.team')}</p>
      </section>
    </div>
  );
}

/* ───────────── The Guide's page ───────────── */
export function GuidePage() {
  const { t } = useI18n();
  const g = useGuide();
  return (
    <div className="page narrow-page guide-page">
      <PageHead title={t('g.name')} intro={t('g.role')} />
      <div className="guide-hero panel">
        <GuideAvatar size="lg" />
        <div>
          <p className="lead">{t('g.hello')}</p>
          <p>{t('g.intro', { n: WORKS.length })}</p>
          <p className="small muted">{t('g.local')}</p>
          <div className="mode-cards">
            <button className="mode-card" onClick={() => { g.setVisible(true); g.setOpen(true); g.setMode('voice'); }}>
              <Icon name="voice" /><span><b>{t('g.voice')}</b><small>{t('g.voiceDesc')}</small></span>
            </button>
            <button className="mode-card" onClick={() => { g.setVisible(true); g.setOpen(true); g.setMode('text'); }}>
              <Icon name="chat" /><span><b>{t('g.text')}</b><small>{t('g.textDesc')}</small></span>
            </button>
          </div>
          <div className="row-btns">
            <button className="btn-gold" onClick={() => g.startTour('museum')}><Icon name="play" size={16} /> {t('g.start')}</button>
            <button className="btn-ghost" onClick={() => g.setVisible(!g.visible)}>{g.visible ? t('g.hide') : t('g.show')}</button>
          </div>
        </div>
      </div>
      <ul className="state-list" aria-label="states">
        {(['welcome', 'speaking', 'listening', 'thinking', 'explaining', 'surprised', 'pointing'] as const).map((s) => (
          <li key={s}><span className={`dot st-${s}`} />{t(`g.state.${s}` as Key)}</li>
        ))}
      </ul>
    </div>
  );
}

export function NotFound() {
  const { t } = useI18n();
  return (
    <div className="page narrow-page center">
      <PageHead title="404" intro={t('err.notFound')} />
      <a className="btn-gold" href="#/">{t('nav.home')}</a>
    </div>
  );
}

