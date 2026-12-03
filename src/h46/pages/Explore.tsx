import { useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import type { Key } from '../i18n';
import { LANGUAGES } from '../i18n';
import { href, go } from '../router';
import {
  ROOMS, WORKS, YEARS, YEAR_CONTEXT, eraOf, randomWork, roomById, searchWorks, t3, textOf, worksOfRoom, worksOfYear,
  type Era, type Kind, type Room,
} from '../data';
import { WorkCard } from '../ui/WorkCard';
import { WorkArt } from '../art/WorkArt';
import { Icon } from '../ui/icons';
import { useGuide } from '../guide/GuideContext';
import { useHistory, useYearsVisited } from '../visits';
import { Particles } from '../ui/Particles';

export function PageHead({ title, intro, kicker }: { title: string; intro?: string; kicker?: string }) {
  return (
    <header className="page-head">
      {kicker && <p className="kicker">{kicker}</p>}
      <h1 tabIndex={-1} className="page-title">{title}</h1>
      {intro && <p className="lead">{intro}</p>}
      <div className="ornament" aria-hidden="true"><i /><b>✦</b><i /></div>
    </header>
  );
}

/* ───────────── Home ───────────── */
export function Home() {
  const { t, content } = useI18n();
  const guide = useGuide();
  const { hist } = useHistory();
  const featured = useMemo(() => ['crispr', 'black-hole-image', 'mrna-vaccine', 'alphafold', 'jwst', 'paris-agreement', 'nuit-info-2026', 'mars-departure']
    .map((id) => WORKS.find((w) => w.id === id)!).filter(Boolean), []);
  const last = hist[0] && WORKS.find((w) => w.id === hist[0].id);
  return (
    <div className="home">
      <section className="hero">
        <Particles density={1.2} />
        <div className="hero-sweep" aria-hidden="true" />
        <div className="hero-cols" aria-hidden="true"><i /><i /></div>
        <div className="hero-inner">
          <p className="kicker">{t('home.kicker')}</p>
          <h1 className="hero-title" tabIndex={-1}><span>HUMANITY</span> <b>2046</b></h1>
          <p className="hero-tag">{t('tagline')}</p>
          <p className="hero-slogan">{t('slogan')}</p>
          <p className="lead">{t('home.lead')}</p>
          <div className="row-btns center">
            <button className="btn-gold big" onClick={() => { guide.setOpen(true); }}>{t('home.cta')}</button>
            <a className="btn-ghost big" href={href('years')}>{t('home.cta2')}</a>
          </div>
          {last && <a className="resume" href={href('work', last.id)}><Icon name="clock" size={16} /> {t('home.resume')} : {textOf(last, content).name}</a>}
          <dl className="stats">
            <div><dt>{t('home.statWorks')}</dt><dd>{WORKS.length}</dd></div>
            <div><dt>{t('home.statYears')}</dt><dd>41</dd></div>
            <div><dt>{t('home.statRooms')}</dt><dd>8</dd></div>
            <div><dt>{t('home.statLangs')}</dt><dd>{LANGUAGES.length}</dd></div>
          </dl>
        </div>
      </section>

      <section className="sec">
        <h2 className="sec-title">{t('home.mission')}</h2>
        <p className="lead narrow">{t('home.missionText')}</p>
        <div className="era-strip">
          <a href={href('timeline')} className="era-card past"><b>{t('era.pastRange')}</b><span>{t('badge.history')}</span></a>
          <a href={href('year', 2026)} className="era-card present"><b>{t('era.presentRange')}</b><span>{t('badge.present')}</span></a>
          <a href={href('room', 'future')} className="era-card future"><b>{t('era.futureRange')}</b><span>{t('badge.fiction')}</span></a>
        </div>
      </section>

      <section className="sec">
        <h2 className="sec-title">{t('home.featured')}</h2>
        <div className="card-grid">{featured.map((w) => <WorkCard key={w.id} work={w} />)}</div>
        <div className="row-btns center">
          <a className="btn-ghost" href={href('work', randomWork().id)}><Icon name="dice" size={16} /> {t('home.random')}</a>
          <a className="btn-ghost" href={href('inventions')}>{t('nav.inventions')} →</a>
        </div>
      </section>

      <section className="sec">
        <h2 className="sec-title">{t('home.roomsTitle')}</h2>
        <RoomGrid />
      </section>

      <section className="sec duo">
        <div className="panel feature">
          <h2>{t('home.changeLife')}</h2>
          <p>{t('home.changeLifeText')}</p>
          <a className="btn-gold" href={href('propose')}>{t('home.changeLifeCta')}</a>
        </div>
        <div className="panel feature im">
          <h2>{t('im.title')}</h2>
          <p>{t('home.immersiveText')}</p>
          <a className="btn-ghost" href={href('3d')}><Icon name="cube" size={16} /> {t('im.enter')}</a>
        </div>
      </section>
    </div>
  );
}

export function RoomGrid() {
  const { t, content } = useI18n();
  return (
    <div className="room-grid">
      {ROOMS.map((r) => (
        <a key={r.id} className={`room-card r-${r.id}`} href={href('room', r.id)} style={{ ['--hue' as string]: r.hue }}>
          <span className="rc-n">{t('rooms.room', { n: r.n })}</span>
          <Icon name={r.icon} size={34} className="rc-icon" />
          <h3>{t3(r.name, content)}</h3>
          <p>{t3(r.intro, content)}</p>
          <span className="rc-count">{t('rooms.works', { n: worksOfRoom(r.id).length })}</span>
        </a>
      ))}
    </div>
  );
}

/* ───────────── Years ───────────── */
export function Years() {
  const { t, content } = useI18n();
  const { years } = useYearsVisited();
  return (
    <div className="page">
      <PageHead title={t('years.title')} intro={t('years.intro')} />
      {(['past', 'present', 'future'] as Era[]).map((era) => (
        <section key={era} className={`year-era era-${era}`}>
          <h2 className="sec-title small">{t(`era.${era}Range` as Key)}</h2>
          <div className="year-grid">
            {YEARS.filter((y) => eraOf(y) === era).map((y) => {
              const ws = worksOfYear(y);
              return (
                <a key={y} href={href('year', y)} className={`year-tile${years.includes(y) ? ' visited' : ''}`}>
                  <b>{y}</b>
                  <span>{textOf(ws[0], content).name}</span>
                  <small>{t('years.works', { n: ws.length })}</small>
                </a>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export function YearView({ year }: { year: number }) {
  const { t, content } = useI18n();
  const guide = useGuide();
  const { mark } = useYearsVisited();
  const ws = worksOfYear(year);
  const era = eraOf(year);
  useEffect(() => { mark(year); }, [year]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest('input,textarea')) return;
      const rtl = document.dir === 'rtl';
      if (e.key === (rtl ? 'ArrowLeft' : 'ArrowRight') && year < 2046) go('year', year + 1);
      if (e.key === (rtl ? 'ArrowRight' : 'ArrowLeft') && year > 2006) go('year', year - 1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [year]);
  return (
    <div className={`page year-view era-${era}`}>
      <Particles violet={era === 'future'} density={0.6} />
      <nav className="year-pager">
        {year > 2006 ? <a href={href('year', year - 1)} aria-label={t('years.prevYear')}><Icon name="left" /> {year - 1}</a> : <span />}
        <a href={href('years')} className="small">{t('years.title')}</a>
        {year < 2046 ? <a href={href('year', year + 1)} aria-label={t('years.nextYear')}>{year + 1} <Icon name="right" /></a> : <span />}
      </nav>
      <PageHead kicker={t(`era.${era}` as Key)} title={String(year)} />
      {era === 'future' && <div className="fiction-banner" role="note"><Icon name="spark" size={18} /> {t('badge.fiction')}</div>}
      <section className="panel year-context">
        <h2>{t('years.context')}</h2>
        <p lang={content}>{t3(YEAR_CONTEXT[year], content)}</p>
        <button className="btn-ghost small" onClick={() => guide.startTour('year', year)}><Icon name="voice" size={16} /> {t('years.tour')}</button>
      </section>
      <div className="card-grid">{ws.map((w) => <WorkCard key={w.id} work={w} />)}</div>
    </div>
  );
}

/* ───────────── Timeline ───────────── */
export function Timeline() {
  const { t, content } = useI18n();
  const [sel, setSel] = useState(2012);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    track.current?.querySelector<HTMLElement>(`[data-y="${sel}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }, [sel]);
  const onKey = (e: React.KeyboardEvent) => {
    const rtl = document.dir === 'rtl';
    if (e.key === (rtl ? 'ArrowLeft' : 'ArrowRight')) { e.preventDefault(); setSel((y) => Math.min(2046, y + 1)); }
    if (e.key === (rtl ? 'ArrowRight' : 'ArrowLeft')) { e.preventDefault(); setSel((y) => Math.max(2006, y - 1)); }
    if (e.key === 'Home') setSel(2006);
    if (e.key === 'End') setSel(2046);
  };
  const ws = worksOfYear(sel);
  return (
    <div className="page">
      <PageHead title={t('timeline.title')} intro={t('timeline.intro')} />
      <div className="tl" role="listbox" aria-label={t('timeline.title')} tabIndex={0} onKeyDown={onKey} aria-activedescendant={`tl-${sel}`}>
        <div className="tl-track" ref={track}>
          {YEARS.map((y) => (
            <button key={y} id={`tl-${y}`} data-y={y} role="option" aria-selected={sel === y} tabIndex={-1}
              className={`tl-year era-${eraOf(y)}${sel === y ? ' on' : ''}`} onClick={() => setSel(y)}>
              <span className="tl-dot" /><b>{y}</b>
              <small>{worksOfYear(y).length}</small>
            </button>
          ))}
        </div>
      </div>
      <p className="tiny muted center">{t('timeline.keys')}</p>
      <section className={`tl-detail era-${eraOf(sel)}`}>
        <h2>{sel} <span className="muted">· {t(`era.${eraOf(sel)}` as Key)}</span></h2>
        <p lang={content}>{t3(YEAR_CONTEXT[sel], content)}</p>
        <div className="card-grid">{ws.map((w) => <WorkCard key={w.id} work={w} />)}</div>
        <a className="btn-ghost" href={href('year', sel)}>{t('years.title')} · {sel} →</a>
      </section>
    </div>
  );
}

/* ───────────── Rooms ───────────── */
export function Rooms() {
  const { t } = useI18n();
  return (
    <div className="page">
      <PageHead title={t('rooms.title')} intro={t('rooms.intro')} />
      <RoomGrid />
    </div>
  );
}

export function RoomView({ room }: { room: Room }) {
  const { t, content } = useI18n();
  const guide = useGuide();
  const ws = worksOfRoom(room.id);
  return (
    <div className={`page room-view r-${room.id}`} style={{ ['--hue' as string]: room.hue }}>
      <Particles violet={room.id === 'future'} density={0.7} />
      <div className="room-arch" aria-hidden="true"><i /><i /><i /><i /></div>
      <PageHead kicker={t('rooms.room', { n: room.n })} title={t3(room.name, content)} intro={t3(room.intro, content)} />
      {room.id === 'future' && <div className="fiction-banner" role="note"><Icon name="spark" size={18} /> {t('badge.fiction')}</div>}
      <div className="row-btns center">
        <button className="btn-gold" onClick={() => guide.startTour('room', room.id)}><Icon name="voice" size={16} /> {t('g.start')}</button>
      </div>
      <div className="card-grid">{ws.map((w) => <WorkCard key={w.id} work={w} />)}</div>
      <nav className="room-nav">
        {ROOMS.filter((r) => r.id !== room.id).map((r) => (
          <a key={r.id} className="chip" href={href('room', r.id)} style={{ ['--hue' as string]: r.hue }}>{r.n}. {t3(r.name, content)}</a>
        ))}
      </nav>
    </div>
  );
}

/* ───────────── Collection: search + filters ───────────── */
export function Collection() {
  const { t, content } = useI18n();
  const [q, setQ] = useState('');
  const [year, setYear] = useState('');
  const [room, setRoom] = useState('');
  const [era, setEra] = useState('');
  const [imp, setImp] = useState('');
  const [kind, setKind] = useState('');
  const list = useMemo(() => searchWorks(q, content).filter((w) =>
    (!year || w.year === Number(year)) &&
    (!room || (room === 'future' ? w.fiction : w.room === room)) &&
    (!era || eraOf(w.year) === era) &&
    (!imp || w.importance === Number(imp)) &&
    (!kind || w.kind === kind),
  ), [q, year, room, era, imp, kind, content]);
  const reset = () => { setQ(''); setYear(''); setRoom(''); setEra(''); setImp(''); setKind(''); };
  const kinds: Kind[] = ['invention', 'discovery', 'exploration', 'agreement', 'concept'];
  return (
    <div className="page">
      <PageHead title={t('col.title')} />
      <div className="filters panel" role="search">
        <label className="search-field big">
          <Icon name="search" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('col.search')} aria-label={t('col.search')} />
        </label>
        <div className="filter-row">
          <Sel label={t('col.year')} value={year} set={setYear} opts={YEARS.map((y) => [String(y), String(y)])} />
          <Sel label={t('col.room')} value={room} set={setRoom} opts={ROOMS.map((r) => [r.id, `${r.n}. ${t3(r.name, content)}`])} />
          <Sel label={t('col.period')} value={era} set={setEra} opts={(['past', 'present', 'future'] as Era[]).map((e) => [e, t(`era.${e}Range` as Key)])} />
          <Sel label={t('col.importance')} value={imp} set={setImp} opts={[['3', t('imp.3')], ['2', t('imp.2')], ['1', t('imp.1')]]} />
          <Sel label={t('col.kind')} value={kind} set={setKind} opts={kinds.map((k) => [k, t(`kind.${k}` as Key)])} />
          <button className="btn-ghost small" onClick={reset}>{t('reset')}</button>
        </div>
      </div>
      <p className="muted" aria-live="polite">{t('col.results', { n: list.length })}</p>
      {list.length ? <div className="card-grid">{list.map((w) => <WorkCard key={w.id} work={w} />)}</div> : <p className="empty">{t('col.none')}</p>}
    </div>
  );
}

function Sel({ label, value, set, opts }: { label: string; value: string; set: (v: string) => void; opts: [string, string][] }) {
  const { t } = useI18n();
  return (
    <label className="sel">
      <span>{label}</span>
      <select value={value} onChange={(e) => set(e.target.value)}>
        <option value="">{t('all')}</option>
        {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}

/* ───────────── Interactive map ───────────── */
export function MuseumMap() {
  const { t, content } = useI18n();
  const { hist } = useHistory();
  const seen = new Set(hist.map((h) => h.id));
  // 8 rooms around a central gallery
  const pos: Record<string, [number, number]> = {
    tech: [40, 40], health: [230, 40], planet: [420, 40], space: [610, 40],
    mobility: [40, 300], knowledge: [230, 300], culture: [420, 300], future: [610, 300],
  };
  return (
    <div className="page">
      <PageHead title={t('map.title')} intro={t('map.intro')} />
      <div className="map-wrap">
        <svg viewBox="0 0 800 520" className="museum-map" role="group" aria-label={t('map.title')}>
          <defs>
            <linearGradient id="mapg" x1="0" x2="1"><stop offset="0" stopColor="#f3d48c" /><stop offset="1" stopColor="#b8862f" /></linearGradient>
          </defs>
          <rect x="20" y="210" width="760" height="70" rx="10" className="map-hall" />
          <text x="400" y="252" textAnchor="middle" className="map-label">{t('map.hall')}</text>
          <a href={href('years')}><rect x="20" y="210" width="760" height="70" rx="10" fill="transparent" /></a>
          <g>
            <rect x="360" y="460" width="80" height="44" rx="6" className="map-door" />
            <text x="400" y="487" textAnchor="middle" className="map-label small">{t('map.entrance')}</text>
            <line x1="400" y1="460" x2="400" y2="280" className="map-path" />
          </g>
          {ROOMS.map((r) => {
            const [x, y] = pos[r.id];
            const ws = worksOfRoom(r.id);
            const p = ws.filter((w) => seen.has(w.id)).length / ws.length;
            return (
              <a key={r.id} href={href('room', r.id)} aria-label={`${t3(r.name, content)} — ${Math.round(p * 100)} %`}>
                <g className="map-room" style={{ ['--hue' as string]: r.hue }}>
                  <line x1={x + 75} y1={y < 200 ? y + 150 : y} x2={x + 75} y2={y < 200 ? 210 : 280} className="map-path" />
                  <rect x={x} y={y} width="150" height="150" rx="12" />
                  <text x={x + 75} y={y + 36} textAnchor="middle" className="map-n">{r.n}</text>
                  <foreignObject x={x + 8} y={y + 44} width="134" height="70">
                    <p className="map-name">{t3(r.name, content)}</p>
                  </foreignObject>
                  <rect x={x + 15} y={y + 128} width="120" height="6" rx="3" className="map-bar" />
                  <rect x={x + 15} y={y + 128} width={120 * p} height="6" rx="3" fill="url(#mapg)" />
                </g>
              </a>
            );
          })}
        </svg>
      </div>
      <h2 className="sec-title small">{t('nav.years')}</h2>
      <div className="year-mini">
        {YEARS.map((y) => <a key={y} href={href('year', y)} className={`era-${eraOf(y)}`}>{y}</a>)}
      </div>
    </div>
  );
}

/* ───────────── Mini artwork strip used on several pages ───────────── */
export function ArtStrip({ ids }: { ids: string[] }) {
  const { content } = useI18n();
  return (
    <div className="art-strip">
      {ids.map((id) => {
        const w = WORKS.find((x) => x.id === id);
        if (!w) return null;
        const x = textOf(w, content);
        return <a key={id} href={href('work', id)} title={x.name}><WorkArt work={w} alt={x.alt} /></a>;
      })}
    </div>
  );
}

export const roomOr404 = (id?: string) => (id ? roomById(id) : undefined);
