import { memo, useId } from 'react';
import type { Work } from '../data/types';
import { MOTIFS } from './motifs';

export type ArtView = 'overall' | 'detail' | 'blueprint' | 'timeline';

interface Props {
  work: Work;
  view?: ArtView;
  /** accessible description (the work's `alt` text) */
  alt: string;
  className?: string;
  /** milestone labels for the evolution view */
  steps?: string[];
}

/** Original museum illustration for a work, generated as SVG (no external image needed). */
export const WorkArt = memo(function WorkArt({ work, view = 'overall', alt, className, steps }: Props) {
  const raw = useId().replace(/:/g, '');
  const id = (n: string) => `${raw}-${n}`;
  const u = (n: string) => `url(#${id(n)})`;
  const motif = MOTIFS[work.art] ?? MOTIFS.core;
  const future = !!work.fiction;
  const present = work.year === 2026;
  const bgA = future ? '#2a1450' : present ? '#1c2440' : '#14213f';
  const bgB = future ? '#0c0620' : present ? '#0a0f1e' : '#070b18';
  const blueprint = view === 'blueprint';
  const vb = view === 'detail' ? '50 50 100 100' : '0 0 200 200';

  if (view === 'timeline') {
    const labels = (steps ?? []).slice(0, 4);
    const n = Math.max(labels.length, 3);
    return (
      <svg viewBox="0 0 400 200" role="img" aria-label={alt} className={className}>
        <title>{alt}</title>
        <defs><Defs id={id} future={future} /></defs>
        <rect width="400" height="200" fill={bgB} />
        <line x1="20" y1="170" x2="380" y2="170" stroke="#f3d48c" strokeOpacity=".5" />
        {Array.from({ length: n }, (_, i) => {
          const cx = 20 + ((i + 0.5) * 360) / n;
          const s = 0.35 + (i / Math.max(n - 1, 1)) * 0.3;
          return (
            <g key={i}>
              <g transform={`translate(${cx - 100 * s} ${90 - 100 * s}) scale(${s})`} opacity={0.45 + (i / n) * 0.55}>
                {motif(u)}
              </g>
              <circle cx={cx} cy="170" r="5" fill={u('g')} />
              {labels[i] && (
                <text x={cx} y="190" fontSize="10" fill="#e9e2cf" textAnchor="middle" fontFamily="Inter, sans-serif">
                  {labels[i].replace(/^✦\s*/, '').slice(0, 26)}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    );
  }

  return (
    <svg viewBox={vb} role="img" aria-label={alt} className={className} data-view={view}>
      <title>{alt}</title>
      <defs>
        <Defs id={id} future={future} />
        <filter id={id('bp')}>
          <feColorMatrix type="matrix" values="0 0 0 0 0.75  0 0 0 0 0.88  0 0 0 0 1  0.33 0.33 0.33 0 0" />
        </filter>
        <pattern id={id('grid')} width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M10 0H0V10" fill="none" stroke="#9fc4ff" strokeOpacity=".18" strokeWidth=".6" />
        </pattern>
      </defs>
      {blueprint ? (
        <>
          <rect width="200" height="200" fill="#0d2a55" />
          <rect width="200" height="200" fill={u('grid')} />
        </>
      ) : (
        <>
          <rect width="200" height="200" fill={u('bg')} />
          <circle cx="100" cy="96" r="80" fill={u('halo')} />
        </>
      )}
      <g filter={blueprint ? u('bp') : undefined}>{motif(u)}</g>
      {blueprint && (
        <g fill="none" stroke="#cfe4ff" strokeOpacity=".7" strokeWidth=".6" fontFamily="monospace" fontSize="6">
          <path d="M10 190 H190 M10 186 V194 M190 186 V194" />
          <text x="100" y="186" textAnchor="middle" fill="#cfe4ff" stroke="none">{work.id.toUpperCase()} · {work.year}</text>
        </g>
      )}
      {!blueprint && view === 'overall' && (
        <rect x="3" y="3" width="194" height="194" rx="6" fill="none" stroke={u('g')} strokeWidth="2" opacity=".7" />
      )}
      {/* background gradient colours depend on era */}
      <defs>
        <radialGradient id={id('bg')} cx="50%" cy="40%" r="75%">
          <stop offset="0" stopColor={bgA} />
          <stop offset="1" stopColor={bgB} />
        </radialGradient>
      </defs>
    </svg>
  );
});

function Defs({ id, future }: { id: (n: string) => string; future: boolean }) {
  return (
    <>
      <linearGradient id={id('g')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff1c4" />
        <stop offset=".45" stopColor="#e2b453" />
        <stop offset="1" stopColor="#8d6420" />
      </linearGradient>
      <linearGradient id={id('s')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset=".5" stopColor="#c3c9d6" />
        <stop offset="1" stopColor="#7a8396" />
      </linearGradient>
      <linearGradient id={id('b')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1f4f8f" />
        <stop offset="1" stopColor="#0a1a3a" />
      </linearGradient>
      <linearGradient id={id('v')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#d6b4ff" />
        <stop offset="1" stopColor="#5b2a9a" />
      </linearGradient>
      <radialGradient id={id('w')}>
        <stop offset="0" stopColor="#fff7d6" />
        <stop offset=".5" stopColor="#ffc861" stopOpacity=".8" />
        <stop offset="1" stopColor="#ff9a3c" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={id('c')}>
        <stop offset="0" stopColor="#e9fbff" />
        <stop offset="1" stopColor="#36b6ff" />
      </radialGradient>
      <radialGradient id={id('halo')}>
        <stop offset="0" stopColor={future ? '#b48cff' : '#f3d48c'} stopOpacity=".28" />
        <stop offset="1" stopColor={future ? '#b48cff' : '#f3d48c'} stopOpacity="0" />
      </radialGradient>
      <marker id={id('arrow')} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M0 0 L10 5 L0 10z" fill="#f3d48c" />
      </marker>
    </>
  );
}
