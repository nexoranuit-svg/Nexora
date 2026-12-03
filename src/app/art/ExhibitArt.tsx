import { memo, useId } from 'react';
import type { Era } from '../data/types';
import { MOTIFS } from './motifs';

/**
 * Original illustration of an exhibit, drawn as inline SVG (no external image).
 * Rendered only on the exhibit page, inside a box with fixed aspect ratio (no layout shift).
 */
export const ExhibitArt = memo(function ExhibitArt({ art, era, label }: { art: string; era: Era; label: string }) {
  const raw = useId().replace(/:/g, '');
  const id = (n: string) => `${raw}-${n}`;
  const u = (n: string) => `url(#${id(n)})`;
  const motif = MOTIFS[art] ?? MOTIFS.core;
  const future = era === 'future';
  const bg = era === 'future' ? ['#1b2350', '#0b0f26'] : era === 'present' ? ['#3a2418', '#150c07'] : ['#103a3e', '#071a1c'];
  const glow = future ? '#9fb0ff' : era === 'present' ? '#f0b48a' : '#9fd6cf';
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={label} className="art-svg">
      <title>{label}</title>
      <defs>
        <radialGradient id={id('bg')} cx="50%" cy="40%" r="75%">
          <stop offset="0" stopColor={bg[0]} />
          <stop offset="1" stopColor={bg[1]} />
        </radialGradient>
        <linearGradient id={id('g')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1c4" /><stop offset=".45" stopColor="#e2b453" /><stop offset="1" stopColor="#8d6420" />
        </linearGradient>
        <linearGradient id={id('s')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" /><stop offset=".5" stopColor="#c3c9d6" /><stop offset="1" stopColor="#7a8396" />
        </linearGradient>
        <linearGradient id={id('b')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f4f8f" /><stop offset="1" stopColor="#0a1a3a" />
        </linearGradient>
        <linearGradient id={id('v')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c7d0ff" /><stop offset="1" stopColor="#3a4fb8" />
        </linearGradient>
        <linearGradient id={id('r')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffb3a1" /><stop offset="1" stopColor="#b3262b" />
        </linearGradient>
        <radialGradient id={id('w')}>
          <stop offset="0" stopColor="#fff7d6" /><stop offset=".5" stopColor="#ffc861" stopOpacity=".8" /><stop offset="1" stopColor="#ff9a3c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id('c')}>
          <stop offset="0" stopColor="#e9fbff" /><stop offset="1" stopColor="#36b6ff" />
        </radialGradient>
        <radialGradient id={id('halo')}>
          <stop offset="0" stopColor={glow} stopOpacity=".26" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
        <marker id={id('arrow')} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L10 5 L0 10z" fill="#f3d48c" />
        </marker>
      </defs>
      <rect width="200" height="200" fill={u('bg')} />
      <circle cx="100" cy="96" r="80" fill={u('halo')} />
      {motif(u)}
      {future && <rect x="3" y="3" width="194" height="194" rx="6" fill="none" stroke="#9fb0ff" strokeDasharray="6 5" strokeWidth="1.5" opacity=".8" />}
    </svg>
  );
});
