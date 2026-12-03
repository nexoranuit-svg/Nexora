import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import type { Key } from '../i18n';
import { langInfo } from '../i18n';
import { href, go } from '../router';
import { roomById, nextWork, t3, textOf, eraOf, type Work, type WorkText } from '../data';
import { WorkArt, type ArtView } from '../art/WorkArt';
import { audio } from '../audio/museumAudio';
import { usePrefs } from '../store';
import { useFavorites, useHistory, useYearsVisited } from '../visits';
import { useGuide } from '../guide/GuideContext';
import { EraBadge } from '../ui/WorkCard';
import { Icon } from '../ui/icons';

/** Cinematic opening: light → glass slides → reveal. Skipped with reduced motion. */
function Showcase({ work, onDone }: { work: Work; onDone: () => void }) {
  const { t, content } = useI18n();
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    audio.showcaseOpen();
    const a = window.setTimeout(() => setPhase(1), 350);
    const b = window.setTimeout(() => { setPhase(2); audio.reveal(); }, 1100);
    const c = window.setTimeout(onDone, 1900);
    return () => [a, b, c].forEach(clearTimeout);
  }, [onDone]);
  const x = textOf(work, content);
  return (
    <div className={`showcase ph-${phase}${work.fiction ? ' fiction' : ''}`} aria-live="polite">
      <div className="sc-beam" aria-hidden="true" />
      <div className="sc-case">
        <div className="sc-glass l" /><div className="sc-glass r" />
        <WorkArt work={work} alt={x.alt} className="sc-art" />
      </div>
      <p className="sc-label">{t('w.opening')}</p>
      <button className="door-skip" onClick={onDone}>{t('door.skip')}</button>
    </div>
  );
}

const VIEWS: [ArtView, Key][] = [['overall', 'w.viewOverall'], ['detail', 'w.viewDetail'], ['blueprint', 'w.viewBlueprint'], ['timeline', 'w.viewTimeline']];

export function WorkPage({ work }: { work: Work }) {
  const { t, content } = useI18n();
  const [prefs] = usePrefs();
  const [opening, setOpening] = useState(!prefs.reduceMotion);
  const [closing, setClosing] = useState(false);
  const [view, setView] = useState<ArtView>('overall');
  const [copied, setCopied] = useState(false);
  const { has, toggle } = useFavorites();
  const { push } = useHistory();
  const { mark } = useYearsVisited();
  const guide = useGuide();
  const x = textOf(work, content);
  const room = roomById(work.room)!;
  const prev = nextWork(work.id, -1);
  const next = nextWork(work.id, 1);
  const top = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    push(work.id);
    mark(work.year);
    guide.setCurrent(work.id);
    setView('overall');
    setOpening(!prefs.reduceMotion);
    window.scrollTo({ top: 0 });
    return () => guide.setCurrent(undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [work.id]);

  useEffect(() => { if (!opening) top.current?.focus({ preventScroll: true }); }, [opening, work.id]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest('input,textarea,select')) return;
      if (e.key === 'ArrowRight') go('work', (document.dir === 'rtl' ? prev : next).id);
      if (e.key === 'ArrowLeft') go('work', (document.dir === 'rtl' ? next : prev).id);
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });

  const close = () => {
    audio.close();
    if (prefs.reduceMotion) { history.length > 1 ? history.back() : go('inventions'); return; }
    setClosing(true);
    window.setTimeout(() => (history.length > 1 ? history.back() : go('inventions')), 420);
  };

  const share = async () => {
    const url = location.href;
    try {
      if (navigator.share) await navigator.share({ title: `${x.name} — HUMANITY 2046`, url });
      else { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    } catch { /* cancelled */ }
  };

  const L = (f: keyof WorkText) => x.langOf(f);
  const P = ({ f, k }: { f: keyof WorkText; k: Key }) => {
    const v = x[f];
    if (!v || (Array.isArray(v) && !v.length)) return null;
    return (
      <section className="ws-block" lang={L(f)}>
        <h3>{t(k)}</h3>
        {Array.isArray(v) ? <ul>{v.map((s, i) => <li key={i} className={s.startsWith('✦') ? 'imagined' : ''}>{s}</li>)}</ul> : <p>{v}</p>}
      </section>
    );
  };

  return (
    <article className={`work-page era-${eraOf(work.year)}${closing ? ' closing' : ''}`} style={{ ['--hue' as string]: room.hue }}>
      {opening && <Showcase work={work} onDone={() => setOpening(false)} />}

      <nav className="ws-nav" aria-label={t('w.room')}>
        <button className="btn-ghost small" onClick={close}><Icon name="left" size={16} /> {t('back')}</button>
        <a className="crumb" href={href('room', room.id)}>{t('rooms.room', { n: room.n })} · {t3(room.name, content)}</a>
        <a className="crumb" href={href('year', work.year)}>{work.year}</a>
      </nav>

      {work.fiction && <div className="fiction-banner" role="note"><Icon name="spark" size={18} /> {t('badge.fiction')}</div>}
      {x.partial && <p className="lang-notice small" role="note"><Icon name="info" size={14} /> {t('lang.noticeContent', { lang: langInfo('fr').native })} ({t('lang.partial').toLowerCase()})</p>}

      <header className="ws-hero">
        <div className="ws-media">
          <div className="ws-frame">
            <WorkArt work={work} view={view} alt={x.alt} className="ws-art" steps={x.milestones} />
          </div>
          <div className="ws-views" role="tablist" aria-label={t('w.gallery')}>
            {VIEWS.map(([v, k]) => (
              <button key={v} role="tab" aria-selected={view === v} className={`thumb${view === v ? ' on' : ''}`} onClick={() => setView(v)}>
                <WorkArt work={work} view={v} alt="" steps={x.milestones} className="thumb-art" />
                <span>{t(k)}</span>
              </button>
            ))}
          </div>
          <p className="tiny muted">{t('w.illustration')}</p>
        </div>

        <div className="ws-head">
          <div className="ws-badges">
            <EraBadge work={work} long />
            <span className="badge">{t(`kind.${work.kind}` as Key)}</span>
            <span className="badge">{t(`imp.${work.importance}` as Key)}</span>
          </div>
          <p className="ws-year">{work.year}</p>
          <h1 ref={top} tabIndex={-1} lang={L('name')}>{x.name}</h1>
          <dl className="ws-facts">
            <div><dt>{t('w.category')}</dt><dd lang={L('category')}>{x.category}</dd></div>
            <div><dt>{t('w.room')}</dt><dd><a href={href('room', room.id)}>{t3(room.name, content)}</a></dd></div>
            <div><dt>{t('w.place')}</dt><dd lang={L('place')}>{x.place}</dd></div>
            <div><dt>{t('w.people')}</dt><dd lang={L('people')}>{x.people}</dd></div>
          </dl>
          {work.fiction && work.feasibility && (
            <div className="feasibility">
              <span>{t('w.feasibility')}</span>
              <span className="meter" aria-label={`${work.feasibility} / 5`}>{[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= work.feasibility! ? 'on' : ''} />)}</span>
              <small className="muted">{t('w.feasibilityNote')}</small>
            </div>
          )}
          <p className="ws-overview" lang={L('overview')}>{x.overview}</p>
          <div className="ws-actions">
            <button className={`btn-ghost${has(work.id) ? ' on' : ''}`} onClick={() => { toggle(work.id); audio.click(); }} aria-pressed={has(work.id)}>
              <Icon name="star" size={16} /> {has(work.id) ? t('w.favRemove') : t('w.favAdd')}
            </button>
            <button className="btn-ghost" onClick={share}><Icon name="share" size={16} /> {copied ? t('w.copied') : t('w.share')}</button>
            <button className="btn-gold" onClick={() => guide.startTour('work', work.id)}><Icon name="voice" size={16} /> {t('w.listen')}</button>
            {work.link3d && <a className="btn-ghost" href={`#/future/${work.link3d}`}><Icon name="cube" size={16} /> {t('w.see3d')}</a>}
          </div>
        </div>
      </header>

      <section className="takeaways panel" lang={L('takeaways')}>
        <h2>{t('w.takeaways')}</h2>
        <ol>{x.takeaways.map((s, i) => <li key={i}>{s}</li>)}</ol>
      </section>

      <div className="ws-grid">
        <P f="context" k={work.fiction ? 'w.scienceBasis' : 'w.context'} />
        <P f="origin" k="w.origin" />
        <P f="problem" k="w.problem" />
        <P f="how" k="w.how" />
        <P f="tech" k="w.tech" />
        <P f="milestones" k="w.milestones" />
        <P f="innovations" k="w.innovations" />
        <P f="importance" k="w.importance" />
        <P f="advantages" k="w.advantages" />
        <P f="limits" k="w.limits" />
        <P f="risks" k="w.risks" />
        <P f="economic" k="w.economic" />
        <P f="social" k="w.social" />
        <P f="environmental" k="w.environmental" />
        <P f="evolution" k="w.evolution" />
        <P f="future" k="w.future" />
        <P f="anecdote" k="w.anecdote" />
      </div>

      <section className="guide-tip panel" lang={L('tip')}>
        <img src={`${import.meta.env.BASE_URL}guide/guide-avatar.webp`} alt="" width={64} height={64} />
        <div><h2>{t('w.guideTip').toUpperCase()}</h2><p>{x.tip}</p></div>
      </section>

      <section className="ws-media-sec">
        <h2>{t('w.media')}</h2>
        {work.videos?.length ? (
          work.videos.map((v) => (
            <figure key={v.id} className="video">
              <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}`} title={v.title} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen />
              <figcaption className="small muted">{v.title} — {v.credit}</figcaption>
            </figure>
          ))
        ) : (
          <>
            <p className="muted">{t('w.noVideo')}</p>
            <AnimatedPresentation work={work} />
          </>
        )}
        <div className="row-btns">
          <a className="btn-ghost" target="_blank" rel="noopener noreferrer" href={`https://www.youtube.com/results?search_query=${encodeURIComponent(work.query + ' documentary')}`}>
            <Icon name="external" size={16} /> {t('w.searchVideo')}
          </a>
          <a className="btn-ghost" target="_blank" rel="noopener noreferrer" href={`https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(work.query)}`}>
            <Icon name="external" size={16} /> {t('w.commons')}
          </a>
        </div>
      </section>

      <section className="sources">
        <h2>{t('w.sources')}</h2>
        <ul>
          {work.sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label} <Icon name="external" size={12} /></a></li>
          ))}
        </ul>
      </section>

      <nav className="ws-pager" aria-label={`${t('prev')} / ${t('next')}`}>
        <a href={href('work', prev.id)} className="pager prev"><Icon name="left" /><span><small>{t('prev')} · {prev.year}</small>{textOf(prev, content).name}</span></a>
        <a href={href('work', next.id)} className="pager next"><span><small>{t('next')} · {next.year}</small>{textOf(next, content).name}</span><Icon name="right" /></a>
      </nav>
    </article>
  );
}

/** Animated slideshow built from the sheet (used when no verified video exists). */
function AnimatedPresentation({ work }: { work: Work }) {
  const { t, content } = useI18n();
  const [prefs] = usePrefs();
  const x = textOf(work, content);
  const slides: { k: Key; v: string; view: ArtView }[] = [
    { k: 'w.overview', v: x.overview, view: 'overall' },
    { k: 'w.problem', v: x.problem, view: 'detail' },
    { k: 'w.how', v: x.how, view: 'blueprint' },
    { k: 'w.milestones', v: x.milestones.join(' → '), view: 'timeline' },
    { k: 'w.importance', v: x.importance, view: 'overall' },
  ];
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(!prefs.reduceMotion);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, [play, slides.length]);
  useEffect(() => setI(0), [work.id]);
  const s = slides[i];
  return (
    <figure className="anim-pres" aria-roledescription="carousel" aria-label={t('w.animated')}>
      <div className="ap-stage" key={i}>
        <WorkArt work={work} view={s.view} alt={x.alt} steps={x.milestones} className="ap-art" />
        <figcaption className="ap-cap">
          <b>{t(s.k)}</b>
          <span>{s.v}</span>
        </figcaption>
      </div>
      <div className="ap-ctrl">
        <button className="icon-btn" onClick={() => setI((i - 1 + slides.length) % slides.length)} aria-label={t('prev')}><Icon name="left" size={16} /></button>
        <button className="icon-btn" onClick={() => setPlay((p) => !p)} aria-label={play ? t('g.pause') : t('g.resume')}><Icon name={play ? 'pause' : 'play'} size={16} /></button>
        <button className="icon-btn" onClick={() => setI((i + 1) % slides.length)} aria-label={t('next')}><Icon name="right" size={16} /></button>
        <span className="small muted">{t('w.step', { i: i + 1, n: slides.length })} · {t('w.animated')}</span>
      </div>
    </figure>
  );
}
