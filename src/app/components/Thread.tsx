import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Link2 } from 'lucide-react';
import { BY_ID, SORTED } from '../data/exhibits';
import { LINKS, STRANDS, STRANDS_OF, type StrandId } from '../data/thread';
import type { Exhibit } from '../data/types';
import { ICONS } from '../icons';
import { useLang } from '../lib/lang';
import { exhibitHref } from '../lib/router';
import { ARROW, EraBadge, StrandTag } from '../ui';

/*
 * THE THREAD OF HUMANITY — every entry on the lane of the lives it touches (an editorial classification),
 * along a 2006 → 2046 scale. Amber arcs appear only where one entry's own text cites the other (LINKS).
 * Desktop: horizontal lanes. Small screens: a vertical timeline, one row per entry.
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

const NODE = {
  past: 'bg-emerald border-emerald',
  present: 'bg-amber border-amber size-[18px]',
  future: 'bg-ivory border-future border-dashed',
} as const;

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

const chip = 'inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-all duration-300';
const chipOn = 'border-navy bg-navy text-ivory shadow-card';
const chipOff = 'border-navy/15 bg-paper text-ink hover:border-navy/40';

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
      <div className="thread-filter flex flex-wrap gap-2" role="group" aria-label={t('threadFilter')}>
        <button type="button" aria-pressed={!active} className={`${chip} ${!active ? chipOn : chipOff}`} onClick={() => onStrand('')}>{t('threadAll')}</button>
        {STRANDS.map((s) => {
          const Icon = ICONS[s.icon];
          return (
            <button key={s.id} type="button" aria-pressed={active === s.id} className={`${chip} ${active === s.id ? chipOn : chipOff}`}
              onClick={() => onStrand(active === s.id ? '' : s.id)}>
              <Icon aria-hidden size={16} strokeWidth={1.75} />{s.name[lang]}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-sm font-medium text-muted" role="status">{t('threadCount', { n: count })}</p>
      {wide
        ? <Lanes active={active} sel={sel} setSel={setSel} on={on} />
        : <Rows active={active} sel={sel} setSel={setSel} on={on} H2={H2} />}
      {wide && <Detail id={sel} H2={H2} />}
      <p className="thread-note mt-6 max-w-3xl border-l-2 border-amber pl-4 text-sm leading-relaxed text-muted">{t('threadNote')}</p>
    </div>
  );
}

interface ViewProps { active: StrandId | ''; sel: string | null; setSel: (id: string | null) => void; on: (e: Exhibit) => boolean }

function Lanes({ active, sel, setSel, on }: ViewProps) {
  const { lang } = useLang();
  const x = (y: number) => 3 + ((y - FIRST) / (LAST - FIRST)) * 94;
  const yOf = (s: StrandId, dy = 0) => TOP + LANE_OF[s] * LANE + LANE / 2 + dy;
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const [focus, setFocus] = useState(0);
  useEffect(() => { if (sel) setFocus(INDEX[sel]); }, [sel]);

  const onKey = (ev: React.KeyboardEvent) => {
    let i = focus;
    if (ev.key === 'ArrowRight') i = Math.min(NODES.length - 1, focus + 1);
    else if (ev.key === 'ArrowLeft') i = Math.max(0, focus - 1);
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
    <div className="lanes mt-6 grid grid-cols-[150px_1fr] overflow-hidden rounded-3xl border border-navy/10 bg-paper p-4 shadow-card" style={{ height: H + 32 }}>
      <ol aria-hidden="true" style={{ paddingTop: TOP }}>
        {STRANDS.map((s) => (
          <li key={s.id} style={{ height: LANE }}
            className={`flex items-center text-xs font-semibold uppercase tracking-wider transition-opacity ${active === s.id ? 'text-navy' : active ? 'text-muted opacity-40' : 'text-muted'}`}>
            {s.name[lang]}
          </li>
        ))}
      </ol>
      <div className="relative">
        {([['past', 2006, 2025.5, 'bg-emerald/[0.07]'], ['future', 2026.5, 2046, 'hatch']] as const).map(([k, a, b, c]) => (
          <span key={k} className={`absolute bottom-0 top-0 ${c}`} style={{ left: `${x(a)}%`, width: `${x(b) - x(a)}%` }} />
        ))}
        <span className="absolute bottom-0 top-5 w-0.5 -translate-x-1/2 bg-amber" style={{ left: `${x(2026)}%` }} />
        {[2006, 2016, 2026, 2036, 2046].map((y) => (
          <span key={y} className={`absolute top-0 -translate-x-1/2 text-xs font-bold ${y === 2026 ? 'text-amber-700' : 'text-muted'}`} style={{ left: `${x(y)}%` }}>{y}</span>
        ))}
        {STRANDS.map((s, i) => (
          <span key={s.id} aria-hidden className="absolute inset-x-0 border-t border-navy/[0.06]" style={{ top: TOP + i * LANE + LANE / 2 }} />
        ))}
        <svg viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible" style={{ height: H }}>
          {lanes.map((ns, i) => ns.length > 1 && (
            <polyline key={i} fill="none" vectorEffect="non-scaling-stroke" strokeWidth={2}
              className={`stroke-navy/25 transition-opacity ${active && STRANDS[i].id !== active ? 'opacity-20' : ''}`}
              points={ns.map((n) => `${x(n.e.year)},${yOf(n.main, n.dy)}`).join(' ')} />
          ))}
          {NODES.filter((n) => n.second).map((n) => (
            <line key={n.e.id} vectorEffect="non-scaling-stroke" strokeDasharray="3 4" strokeWidth={1.5}
              className={`stroke-navy/30 ${on(n.e) ? '' : 'opacity-20'}`} x1={x(n.e.year)} x2={x(n.e.year)} y1={yOf(n.main, n.dy)} y2={yOf(n.second!)} />
          ))}
          {LINKS.map((l) => {
            const a = NODES[INDEX[l.from]], b = NODES[INDEX[l.to]];
            const x0 = x(a.e.year), y0 = yOf(a.main, a.dy), x1 = x(b.e.year), y1 = yOf(b.main, b.dy);
            const lift = Math.max(18, Math.abs(x1 - x0) * 1.2);
            const hot = sel === l.from || sel === l.to;
            return <path key={l.from + l.to} fill="none" vectorEffect="non-scaling-stroke" strokeWidth={hot ? 3 : 1.75}
              className={`cited stroke-amber transition-all ${hot ? 'hot opacity-100' : 'opacity-60'}`} d={`M${x0} ${y0} Q${(x0 + x1) / 2} ${Math.min(y0, y1) - lift} ${x1} ${y1}`} />;
          })}
        </svg>
        {NODES.filter((n) => n.second).map((n) => (
          <span key={n.e.id} aria-hidden="true" className={`absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-navy/40 bg-paper ${on(n.e) ? '' : 'opacity-20'}`}
            style={{ left: `${x(n.e.year)}%`, top: yOf(n.second!) }} />
        ))}
        {NODES.map((n, i) => (
          <button key={n.e.id} ref={(el) => { btns.current[i] = el; }} type="button" tabIndex={i === focus ? 0 : -1}
            className={`node ${n.e.era}${on(n.e) ? '' : ' dim opacity-20'} absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all duration-300 hover:scale-150 aria-pressed:scale-150 aria-pressed:ring-4 aria-pressed:ring-amber/40 ${NODE[n.e.era]}`}
            aria-pressed={sel === n.e.id}
            aria-label={`${n.e.year} · ${n.e.title[lang]}`} title={`${n.e.year} · ${n.e.title[lang]}`}
            style={{ left: `${x(n.e.year)}%`, top: yOf(n.main, n.dy) }}
            onKeyDown={onKey} onFocus={() => setFocus(i)} onClick={() => setSel(sel === n.e.id ? null : n.e.id)} />
        ))}
      </div>
    </div>
  );
}

const RAIL = { past: 'bg-emerald', present: 'bg-amber', future: 'border-2 border-dashed border-future bg-ivory' } as const;

function Rows({ sel, setSel, on, H2 }: ViewProps & { H2: 'h2' }) {
  const { lang } = useLang();
  return (
    <ol className="rows relative mt-6 border-l-2 border-navy/10 pl-0">
      {NODES.map((n) => (
        <li key={n.e.id} className={`row-item ${n.e.era} relative pl-6 transition-opacity ${on(n.e) ? '' : 'dim opacity-30'}`}>
          <span aria-hidden className={`absolute -left-[7px] top-[18px] size-3 rounded-full ${RAIL[n.e.era]}`} />
          <button type="button" aria-expanded={sel === n.e.id} onClick={() => setSel(sel === n.e.id ? null : n.e.id)}
            className="flex min-h-12 w-full items-baseline gap-3 py-2 text-left">
            <span className="w-11 shrink-0 font-display text-lg font-semibold text-navy">{n.e.year}</span>
            <span className="text-[0.95rem] font-medium leading-snug text-ink">{n.e.title[lang]}</span>
          </button>
          <AnimatePresence initial={false}>
            {sel === n.e.id && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <Detail id={n.e.id} H2={H2} inline />
              </motion.div>
            )}
          </AnimatePresence>
        </li>
      ))}
    </ol>
  );
}

function Detail({ id, H2, inline = false }: { id: string | null; H2: 'h2'; inline?: boolean }) {
  const { lang, t } = useLang();
  const e = id ? BY_ID[id] : null;
  if (!e) return <p className="thread-detail empty mt-6 rounded-3xl border border-dashed border-navy/20 p-6 text-center text-muted" aria-live="polite">{t('threadSelect')}</p>;
  const [main, second] = STRANDS_OF[e.id];
  const links = LINKS.filter((l) => l.from === e.id || l.to === e.id);
  const Icon = ICONS[e.icon];
  const H = (inline ? 'h4' : H2 === 'h2' ? 'h3' : 'h4') as 'h3';
  return (
    <motion.div key={e.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className={`thread-detail ${e.era} ${inline ? 'mb-4 mt-1' : 'mt-6'} rounded-3xl border border-navy/10 bg-paper p-6 shadow-card`} aria-live="polite">
      <p className="flex flex-wrap items-center gap-3"><span className="font-display text-2xl font-semibold text-navy">{e.year}</span><EraBadge era={e.era} /></p>
      <H className="mt-2 flex items-center gap-2 font-display text-xl text-navy">{Icon && <Icon aria-hidden size={22} strokeWidth={1.75} className="shrink-0 text-emerald-700" />}{e.title[lang]}</H>
      <p className="mt-3 flex flex-wrap gap-2"><StrandTag id={main} />{second && <StrandTag id={second} second />}</p>
      <p className="mt-4 max-w-3xl leading-relaxed text-muted">{e.why[lang]}</p>
      {links.length > 0 && (
        <div className="mt-5 rounded-2xl bg-amber-50 p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-amber-700"><Link2 aria-hidden size={16} />{t('threadLinks')}</p>
          <ul className="mt-2 space-y-2 text-sm">
            {links.map((l) => {
              const other = BY_ID[l.from === e.id ? l.to : l.from];
              return (
                <li key={l.from + l.to}>
                  <a className="font-semibold text-navy underline underline-offset-2" href={exhibitHref(other.id)}>{other.year} · {other.title[lang]}</a>
                  <span className="block text-muted">{l.label[lang]} <small>{t('threadCitedIn', { t: BY_ID[l.cite.id].title[lang] })}</small></span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      <a className="group/btn mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-700 underline-offset-4 hover:underline" href={exhibitHref(e.id)}>
        {t('threadOpen')}<ArrowRight aria-hidden size={16} className={ARROW} />
      </a>
    </motion.div>
  );
}
