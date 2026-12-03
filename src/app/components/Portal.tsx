import { useState } from 'react';
import { SORTED } from '../data/exhibits';
import type { Exhibit } from '../data/types';
import { useLang } from '../lib/lang';
import { exhibitHref } from '../lib/router';

/*
 * THE 2046 TIME PORTAL — the museum's visual signature.
 * A ring of 41 year ticks (2006 → 2046). Every entry of the collection is a point on it, coloured by era:
 * documented (petrol), 2026 (copper), imagined scenario (cobalt, hollow). The copper hand points to the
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

export default function Portal({ crossed }: { crossed: boolean }) {
  const { lang, t } = useLang();
  const [active, setActive] = useState<Exhibit | null>(null);
  const hand = crossed ? angle(2046) : angle(2026);

  return (
    <div className={`portal${crossed ? ' crossed' : ''}`} dir="ltr">
      <svg viewBox="0 0 400 400" role="group" aria-label={t('portalLabel', { n: SORTED.length })}>
        {/* era arcs */}
        <path d={arc(2006, 2025.5, R)} className="p-arc past" />
        <path d={arc(2025.5, 2026.5, R)} className="p-arc present" />
        <path d={arc(2026.5, 2046, R)} className="p-arc future" />
        {/* year ticks */}
        {YEARS.map((y) => {
          const dec = y % 10 === 6;
          const [x0, y0] = pt(angle(y), R - (dec ? 14 : 7));
          const [x1, y1] = pt(angle(y), R);
          return <line key={y} x1={x0} y1={y0} x2={x1} y2={y1} className={`p-tick${dec ? ' dec' : ''}`} />;
        })}
        {[2006, 2016, 2026, 2036, 2046].map((y) => {
          const [x, yy] = pt(angle(y), R - 30);
          return <text key={y} x={x} y={yy} className={`p-year${y === 2026 ? ' now' : ''}`} textAnchor="middle" dominantBaseline="middle">{y}</text>;
        })}
        {/* the hand: 2026 → 2046 */}
        <g className="p-hand" style={{ transform: `rotate(${hand}deg)` }}>
          <line x1={C + 58} y1={C} x2={C + R - 46} y2={C} />
          <circle cx={C + 58} cy={C} r={3} />
        </g>
        {/* the collection */}
        {POINTS.map(({ e, x, y }) => (
          <a key={e.id} href={exhibitHref(e.id)} className={`p-dot ${e.era}`} aria-label={`${e.year} · ${e.title[lang]}`}
            onMouseEnter={() => setActive(e)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(e)} onBlur={() => setActive(null)}>
            <circle cx={x} cy={y} r={11} className="hit" />
            <circle cx={x} cy={y} r={e.era === 'present' ? 6.5 : 5} className="dot" />
          </a>
        ))}
      </svg>
      <div className="portal-core" aria-hidden="true" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {active ? (
          <>
            <span className={`pc-era ${active.era}`}>{active.year}</span>
            <span className="pc-title">{active.title[lang]}</span>
          </>
        ) : (
          <>
            <span className="pc-big">{crossed ? '2046' : '2026'}</span>
            <span className="pc-sub">{crossed ? t('portalArrived') : t('portalNow')}</span>
          </>
        )}
      </div>
    </div>
  );
}
