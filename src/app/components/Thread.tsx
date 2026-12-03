import { useEffect, useMemo, useRef, useState } from 'react';
import { IconArrowRight, IconLink } from '@tabler/icons-react';
import { BY_ID, SORTED } from '../data/exhibits';
import { LINKS, STRANDS, STRANDS_OF, type StrandId } from '../data/thread';
import type { Exhibit } from '../data/types';
import { ICONS } from '../icons';
import { useLang } from '../lib/lang';
import { exhibitHref } from '../lib/router';
import { EraBadge, StrandTag } from '../ui';

/*
 * THE THREAD OF HUMANITY — every entry on the lane of the lives it touches (an editorial classification),
 * along a 2006 → 2046 scale. Copper arcs appear only where one entry's own text cites the other (LINKS).
 * Desktop: horizontal lanes. Small screens: a vertical "subway map", one row per entry.
 */
const FIRST = 2006;
const LAST = 2046;
const LANE = 52;
const TOP = 34;
const H = TOP + STRANDS.length * LANE;
const LANE_OF = Object.fromEntries(STRANDS.map((s, i) => [s.id, i])) as Record<StrandId, number>;

// entries sharing a year on the same lane are nudged apart vertically
const NODES = (() => {
  const seen: Record<string, number> = {};
  return SORTED.map((e) => {
    const [main, second] = STRANDS_OF[e.id];
    const k = `${main}:${e.year}`;
    const n = (seen[k] = (seen[k] ?? -1) + 1);
    return { e, main, second, dy: n === 0 ? 0 : n % 2 ? 13 : -13 };
  });
})();
const INDEX = Object.fromEntries(NODES.map((n, i) => [n.e.id, i]));

function useWide() {
  const q = '(min-width: 900px)';
  const [wide, setWide] = useState(() => typeof matchMedia === 'function' && matchMedia(q).matches);
  useEffect(() => {
    const m = matchMedia(q);
    const on = () => setWide(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return wide;
}

export default function Thread({ strand, onStrand, headingLevel = 2 }: { strand: string; onStrand: (s: string) => void; headingLevel?: 2 | 3 }) {
  const { lang, t } = useLang();
  const wide = useWide();
  const [sel, setSel] = useState<string | null>(null);
  const active = (STRANDS.some((s) => s.id === strand) ? strand : '') as StrandId | '';
  const on = (e: Exhibit) => !active || STRANDS_OF[e.id].includes(active);
  const count = active ? SORTED.filter(on).length : SORTED.length;
  const H2 = `h${headingLevel}` as 'h2';

  return (
    <div className="thread">
      <div className="thread-filter" role="group" aria-label={t('threadFilter')}>
        <button type="button" aria-pressed={!active} onClick={() => onStrand('')}>{t('threadAll')}</button>
        {STRANDS.map((s) => {
          const Icon = ICONS[s.icon];
          return (
            <button key={s.id} type="button" className={`s-${s.id}`} aria-pressed={active === s.id} onClick={() => onStrand(active === s.id ? '' : s.id)}>
              <Icon aria-hidden size={16} stroke={1.5} />{s.name[lang]}
            </button>
          );
        })}
      </div>
      <p className="thread-count" role="status">{t('threadCount', { n: count })}</p>
      {wide
        ? <Lanes active={active} sel={sel} setSel={setSel} on={on} />
        : <Rows active={active} sel={sel} setSel={setSel} on={on} H2={H2} />}
      {wide && <Detail id={sel} H2={H2} />}
      <p className="thread-note">{t('threadNote')}</p>
    </div>
  );
}

interface ViewProps { active: StrandId | ''; sel: string | null; setSel: (id: string | null) => void; on: (e: Exhibit) => boolean }

function Lanes({ active, sel, setSel, on }: ViewProps) {
  const { lang } = useLang();
  const rtl = lang === 'ar';
  const x = (y: number) => { const v = 3 + ((y - FIRST) / (LAST - FIRST)) * 94; return rtl ? 100 - v : v; };
  const yOf = (s: StrandId, dy = 0) => TOP + LANE_OF[s] * LANE + LANE / 2 + dy;
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const [focus, setFocus] = useState(0);
  useEffect(() => { if (sel) setFocus(INDEX[sel]); }, [sel]);

  const onKey = (ev: React.KeyboardEvent) => {
    const fwd = rtl ? 'ArrowLeft' : 'ArrowRight';
    const back = rtl ? 'ArrowRight' : 'ArrowLeft';
    let i = focus;
    if (ev.key === fwd) i = Math.min(NODES.length - 1, focus + 1);
    else if (ev.key === back) i = Math.max(0, focus - 1);
    else if (ev.key === 'Home') i = 0;
    else if (ev.key === 'End') i = NODES.length - 1;
    else if (ev.key === 'Escape') { setSel(null); return; }
    else return;
    ev.preventDefault();
    setFocus(i);
    btns.current[i]?.focus();
  };

  const lanes = useMemo(() => STRANDS.map((s) => NODES.filter((n) => n.main === s.id)), []);

  return (
    <div className="lanes" style={{ height: H }}>
      <ol className="lane-labels" aria-hidden="true">
        {STRANDS.map((s) => <li key={s.id} className={active === s.id ? 'on' : active ? 'dim' : ''} style={{ height: LANE }}>{s.name[lang]}</li>)}
      </ol>
      <div className="plot">
        {([['past', 2006, 2025.5], ['future', 2026.5, 2046]] as const).map(([k, a, b]) => (
          <span key={k} className={`band ${k}`} style={{ left: `${Math.min(x(a), x(b))}%`, width: `${Math.abs(x(b) - x(a))}%` }} />
        ))}
        <span className="now-line" style={{ left: `${x(2026)}%` }} />
        {[2006, 2016, 2026, 2036, 2046].map((y) => <span key={y} className={`axis-y${y === 2026 ? ' now' : ''}`} style={{ left: `${x(y)}%` }}>{y}</span>)}
        <svg viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" aria-hidden="true">
          {lanes.map((ns, i) => ns.length > 1 && (
            <polyline key={i} className={`lane-line${active && STRANDS[i].id !== active ? ' dim' : ''}`}
              points={ns.map((n) => `${x(n.e.year)},${yOf(n.main, n.dy)}`).join(' ')} />
          ))}
          {NODES.filter((n) => n.second).map((n) => (
            <line key={n.e.id} className={`second-link${on(n.e) ? '' : ' dim'}`} x1={x(n.e.year)} x2={x(n.e.year)} y1={yOf(n.main, n.dy)} y2={yOf(n.second!)} />
          ))}
          {LINKS.map((l) => {
            const a = NODES[INDEX[l.from]], b = NODES[INDEX[l.to]];
            const x0 = x(a.e.year), y0 = yOf(a.main, a.dy), x1 = x(b.e.year), y1 = yOf(b.main, b.dy);
            const lift = Math.max(18, Math.abs(x1 - x0) * 1.2);
            return <path key={l.from + l.to} className={`cited${sel === l.from || sel === l.to ? ' hot' : ''}`} d={`M${x0} ${y0} Q${(x0 + x1) / 2} ${Math.min(y0, y1) - lift} ${x1} ${y1}`} />;
          })}
        </svg>
        {NODES.filter((n) => n.second).map((n) => (
          <span key={n.e.id} aria-hidden="true" className={`ring ${n.e.era}${on(n.e) ? '' : ' dim'}`} style={{ left: `${x(n.e.year)}%`, top: yOf(n.second!) }} />
        ))}
        {NODES.map((n, i) => (
          <button key={n.e.id} ref={(el) => { btns.current[i] = el; }} type="button" tabIndex={i === focus ? 0 : -1}
            className={`node ${n.e.era}${on(n.e) ? '' : ' dim'}`} aria-pressed={sel === n.e.id}
            aria-label={`${n.e.year} · ${n.e.title[lang]}`} title={`${n.e.year} · ${n.e.title[lang]}`}
            style={{ left: `${x(n.e.year)}%`, top: yOf(n.main, n.dy) }}
            onKeyDown={onKey} onFocus={() => setFocus(i)} onClick={() => setSel(sel === n.e.id ? null : n.e.id)} />
        ))}
      </div>
    </div>
  );
}

function Rows({ sel, setSel, on, H2 }: ViewProps & { H2: 'h2' }) {
  const { lang } = useLang();
  return (
    <ol className="rows">
      {NODES.map((n) => (
        <li key={n.e.id} className={`row-item ${n.e.era}${on(n.e) ? '' : ' dim'}`}>
          <button type="button" aria-expanded={sel === n.e.id} onClick={() => setSel(sel === n.e.id ? null : n.e.id)}>
            <span className="r-year">{n.e.year}</span>
            <span className="rail" aria-hidden="true">
              {STRANDS.map((s) => (
                <span key={s.id} className={s.id === n.main ? 'main' : s.id === n.second ? 'sec' : ''} />
              ))}
            </span>
            <span className="r-title">{n.e.title[lang]}</span>
          </button>
          {sel === n.e.id && <Detail id={n.e.id} H2={H2} inline />}
        </li>
      ))}
    </ol>
  );
}

function Detail({ id, H2, inline = false }: { id: string | null; H2: 'h2'; inline?: boolean }) {
  const { lang, t } = useLang();
  const e = id ? BY_ID[id] : null;
  if (!e) return <p className="thread-detail empty" aria-live="polite">{t('threadSelect')}</p>;
  const [main, second] = STRANDS_OF[e.id];
  const links = LINKS.filter((l) => l.from === e.id || l.to === e.id);
  const Icon = ICONS[e.icon];
  const H = (inline ? 'h4' : H2 === 'h2' ? 'h3' : 'h4') as 'h3';
  return (
    <div className={`thread-detail ${e.era}`} aria-live="polite">
      <p className="td-meta"><span className="td-year">{e.year}</span><EraBadge era={e.era} /></p>
      <H className="td-title">{Icon && <Icon aria-hidden size={22} stroke={1.5} />}{e.title[lang]}</H>
      <p className="td-strands"><StrandTag id={main} />{second && <StrandTag id={second} second />}</p>
      <p>{e.why[lang]}</p>
      {links.length > 0 && (
        <div className="td-links">
          <p className="td-links-h"><IconLink aria-hidden size={16} stroke={1.5} />{t('threadLinks')}</p>
          <ul>
            {links.map((l) => {
              const other = BY_ID[l.from === e.id ? l.to : l.from];
              return (
                <li key={l.from + l.to}>
                  <a href={exhibitHref(other.id)}>{other.year} · {other.title[lang]}</a>
                  <span>{l.label[lang]} <small>{t('threadCitedIn', { t: BY_ID[l.cite.id].title[lang] })}</small></span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      <a className="link strong" href={exhibitHref(e.id)}>{t('threadOpen')}<IconArrowRight aria-hidden size={16} stroke={1.75} className="flip" /></a>
    </div>
  );
}
