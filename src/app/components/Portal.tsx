import { useState } from 'react';
import { motion } from 'motion/react';
import { SORTED } from '../data/exhibits';
import type { Exhibit } from '../data/types';
import { useLang } from '../lib/lang';
import { exhibitHref } from '../lib/router';

/*
 * THE 2046 TIME PORTAL — the museum's visual signature.
 * A ring of 41 year ticks (2006 → 2046). Every entry of the collection is a point on it, coloured by era:
 * documented (emerald), 2026 (amber), imagined scenario (future blue, hollow). The amber hand points to the
 * present; "crossing the portal" turns it to 2046. Everything is drawn from the data — nothing decorative.
 */
const C = 200;
const R = 150;
const FIRST = 2006;
const LAST = 2046;
const START = -78; // degrees; leaves a gap at the top, where 2006 and 2046 face each other
const SWEEP = 336;

export const angle = (y: number) => START + ((y - FIRST) / (LAST - FIRST)) * SWEEP;
const pt = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
};
const arc = (y0: number, y1: number, r: number) => {
  const [x0, yA] = pt(angle(y0), r);
  const [x1, yB] = pt(angle(y1), r);
  const large = angle(y1) - angle(y0) > 180 ? 1 : 0;
  return `M${x0.toFixed(1)} ${yA.toFixed(1)} A${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${yB.toFixed(1)}`;
};

// points stacked outwards when several entries share a year
const POINTS: { e: Exhibit; x: number; y: number }[] = (() => {
  const seen: Record<number, number> = {};
  return SORTED.map((e) => {
    const k = (seen[e.year] = (seen[e.year] ?? -1) + 1);
    const [x, y] = pt(angle(e.year), R + 16 + k * 13);
    return { e, x, y };
  });
})();
const YEARS = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i);

const DOT = { past: 'fill-emerald-300', present: 'fill-amber', future: 'fill-navy stroke-future-300 [stroke-width:2]' } as const;

export default function Portal({ crossed }: { crossed: boolean }) {
  const { lang, t } = useLang();
  const [active, setActive] = useState<Exhibit | null>(null);
  const hand = crossed ? angle(2046) : angle(2026);

  return (
    <div className="portal relative mx-auto aspect-square w-full max-w-[520px]" data-portal={crossed ? 'crossed' : 'idle'}>
      {/* soft glow behind the ring */}
      <div aria-hidden className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgb(19_132_119/0.35),transparent_70%)] blur-2xl" />
      <motion.svg viewBox="0 0 400 400" role="group" aria-label={t('portalLabel', { n: SORTED.length })} className="relative h-full w-full overflow-visible"
        initial={{ opacity: 0, scale: 0.92, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
        {/* slow-turning outer guide ring */}
        <motion.circle cx={C} cy={C} r={R + 52} fill="none" className="stroke-white/10" strokeWidth={1} strokeDasharray="2 7"
          style={{ originX: '50%', originY: '50%' }} animate={{ rotate: 360 }} transition={{ duration: 120, repeat: Infinity, ease: 'linear' }} />
        {/* era arcs */}
        <motion.path d={arc(2006, 2025.5, R)} fill="none" className="stroke-emerald" strokeWidth={6} strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease: 'easeInOut' }} />
        <path d={arc(2025.5, 2026.5, R)} fill="none" className="stroke-amber" strokeWidth={8} strokeLinecap="round" />
        <motion.path d={arc(2026.5, 2046, R)} fill="none" className="stroke-future-300" strokeWidth={3} strokeDasharray="5 6"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: 0.5, ease: 'easeInOut' }} />
        {/* year ticks */}
        {YEARS.map((y) => {
          const dec = y % 10 === 6;
          const [x0, y0] = pt(angle(y), R - (dec ? 14 : 7));
          const [x1, y1] = pt(angle(y), R);
          return <line key={y} x1={x0} y1={y0} x2={x1} y2={y1} className={`p-tick ${dec ? 'stroke-ivory/70' : 'stroke-ivory/25'}`} strokeWidth={dec ? 1.6 : 1} />;
        })}
        {[2006, 2016, 2026, 2036, 2046].map((y) => {
          const [x, yy] = pt(angle(y), R - 30);
          return <text key={y} x={x} y={yy} textAnchor="middle" dominantBaseline="middle"
            className={`font-sans text-[11px] font-semibold ${y === 2026 ? 'fill-amber-300' : 'fill-mist'}`}>{y}</text>;
        })}
        {/* the hand: 2026 → 2046 */}
        <g style={{ transformBox: 'view-box', transformOrigin: `${C}px ${C}px`, transform: `rotate(${hand}deg)` }}
          className="p-hand transition-transform duration-[1200ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none">
          <line x1={C + 58} y1={C} x2={C + R - 46} y2={C} className="stroke-amber" strokeWidth={2.5} strokeLinecap="round" />
          <circle cx={C + 58} cy={C} r={3} className="fill-amber" />
        </g>
        {/* the collection */}
        {POINTS.map(({ e, x, y }, i) => (
          <a key={e.id} href={exhibitHref(e.id)} aria-label={`${e.year} · ${e.title[lang]}`} className={`p-dot ${e.era} group cursor-pointer outline-none`}
            onMouseEnter={() => setActive(e)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(e)} onBlur={() => setActive(null)}>
            <circle cx={x} cy={y} r={11} fill="transparent" />
            <motion.circle cx={x} cy={y} r={e.era === 'present' ? 6.5 : 5} className={`${DOT[e.era]} transition-[r] duration-200 group-hover:[r:8] group-focus-visible:[r:8]`}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + i * 0.025 }} />
            <circle cx={x} cy={y} r={11} fill="none" className="stroke-amber opacity-0 group-focus-visible:opacity-100" strokeWidth={2} />
          </a>
        ))}
      </motion.svg>
      <div className="portal-core pointer-events-none absolute inset-[30%] grid place-content-center text-center" aria-hidden="true">
        {active ? (
          <>
            <span className={`font-display text-3xl font-semibold ${active.era === 'future' ? 'text-future-300' : active.era === 'present' ? 'text-amber-300' : 'text-emerald-300'}`}>{active.year}</span>
            <span className="mt-1 text-sm leading-snug text-ivory">{active.title[lang]}</span>
          </>
        ) : (
          <>
            <motion.span key={crossed ? 'b' : 'a'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              className="font-display text-5xl font-semibold tracking-tight text-ivory sm:text-6xl">{crossed ? '2046' : '2026'}</motion.span>
            <span className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">{crossed ? t('portalArrived') : t('portalNow')}</span>
          </>
        )}
      </div>
    </div>
  );
}
