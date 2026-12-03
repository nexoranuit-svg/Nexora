/* One original illustration per work, drawn on a 200×200 canvas.
 * `u(name)` returns url(#…) for the gradients defined in WorkArt (g = gold, s = silver,
 * b = deep blue, v = violet, r = red, w = warm glow, c = cyan glow). */
import type { ReactElement } from 'react';

type U = (n: string) => string;
type Motif = (u: U) => ReactElement;

const G = '#f3d48c';
const GD = '#b8862f';
const INK = '#0b1020';

const star = (cx: number, cy: number, r: number, k = 0) => (
  <circle key={k} cx={cx} cy={cy} r={r} fill="#fff" opacity={0.85} />
);
const stars = (n: number, seed = 1) =>
  Array.from({ length: n }, (_, i) => {
    const x = (Math.sin(i * 12.9898 + seed) * 43758.5453) % 1;
    const y = (Math.sin(i * 78.233 + seed) * 12345.678) % 1;
    return star(Math.abs(x) * 200, Math.abs(y) * 120, (i % 3) * 0.4 + 0.4, i);
  });

export const MOTIFS: Record<string, Motif> = {
  ipsc: (u) => (
    <g>
      <circle cx="100" cy="100" r="30" fill={u('w')} stroke={G} strokeWidth="2" />
      <circle cx="100" cy="100" r="11" fill={u('g')} />
      {[[40, 45, '#ff8a8a'], [160, 45, '#8ad4ff'], [40, 155, '#ffd27a'], [160, 155, '#b59cff']].map(([x, y, c], i) => (
        <g key={i}>
          <path d={`M${100 + (Number(x) - 100) * 0.38} ${100 + (Number(y) - 100) * 0.38} L${Number(x) - (Number(x) - 100) * 0.25} ${Number(y) - (Number(y) - 100) * 0.25}`} stroke={G} strokeWidth="2" markerEnd={u('arrow')} />
          <circle cx={x} cy={y} r="15" fill={String(c)} opacity="0.85" stroke="#fff" strokeOpacity=".5" />
          <circle cx={x} cy={y} r="5" fill="#fff" opacity=".6" />
        </g>
      ))}
    </g>
  ),
  phone: (u) => (
    <g>
      <rect x="62" y="22" width="76" height="156" rx="16" fill="#111" stroke={u('s')} strokeWidth="3" />
      <rect x="69" y="40" width="62" height="114" rx="3" fill={u('b')} />
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={74 + (i % 4) * 14} y={46 + Math.floor(i / 4) * 16} width="10" height="10" rx="3"
          fill={['#ffb347', '#6fd3ff', '#9cff8a', '#ff7aa8', G][i % 5]} opacity=".9" />
      ))}
      <circle cx="100" cy="166" r="6" fill="none" stroke="#666" strokeWidth="1.5" />
      <rect x="90" y="30" width="20" height="3" rx="1.5" fill="#444" />
    </g>
  ),
  ring: (u) => (
    <g>
      <ellipse cx="100" cy="110" rx="78" ry="44" fill="none" stroke={u('g')} strokeWidth="7" />
      <ellipse cx="100" cy="110" rx="78" ry="44" fill="none" stroke="#fff" strokeWidth="1" opacity=".5" strokeDasharray="4 8" />
      {[[22, 110], [178, 110], [100, 66], [100, 154]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="11" fill="#1b2a4a" stroke={G} strokeWidth="2" />
          <circle cx={x} cy={y} r="4" fill={u('c')} />
        </g>
      ))}
      <path d="M60 40 l10 -12 l10 12 M120 40 l10 -12 l10 12" stroke={G} fill="none" opacity=".35" />
    </g>
  ),
  telescope: (u) => (
    <g>
      {stars(18, 3)}
      <circle cx="160" cy="45" r="18" fill={u('w')} />
      <rect x="62" y="70" width="38" height="78" rx="6" fill={u('s')} transform="rotate(-25 81 109)" />
      <rect x="96" y="92" width="64" height="20" fill={u('g')} transform="rotate(-25 128 102)" />
      <path d="M20 175 q 40 -30 80 0 t 80 0" stroke={G} strokeWidth="2" fill="none" />
      <path d="M95 175 v 8 h 10 v -8" stroke={G} strokeWidth="2" fill="none" />
    </g>
  ),
  ev: (u) => (
    <g>
      <path d="M30 128 q 6 -28 30 -32 l 26 -18 q 14 -8 34 -8 h 18 q 16 0 30 14 l 12 12 q 12 2 14 14 v 18 h -164 z" fill={u('b')} stroke={G} strokeWidth="2" />
      <path d="M92 78 h 26 l 16 18 h -58 z" fill="#9fd8ff" opacity=".55" />
      <circle cx="66" cy="140" r="15" fill="#111" stroke={G} strokeWidth="3" />
      <circle cx="146" cy="140" r="15" fill="#111" stroke={G} strokeWidth="3" />
      <path d="M180 110 q 14 10 10 40 l 0 20" stroke={u('g')} strokeWidth="4" fill="none" />
      <rect x="182" y="168" width="14" height="22" rx="3" fill={u('s')} />
      <path d="M112 112 l-6 10 h8 l-6 10" stroke={G} strokeWidth="2" fill="none" />
    </g>
  ),
  watson: (u) => (
    <g>
      <circle cx="100" cy="100" r="52" fill={u('b')} stroke={G} strokeWidth="2" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${100 - 52 * Math.cos((i / 9) * Math.PI)} ${100} q 0 ${-40 + i * 9} ${52 * Math.cos((i / 9) * Math.PI)} -52`}
          stroke={u('g')} strokeWidth="2" fill="none" opacity=".85" />
      ))}
      {['?', '!', '?'].map((c, i) => (
        <text key={i} x={30 + i * 66} y={i === 1 ? 32 : 180} fontSize="22" fill={G} textAnchor="middle" fontFamily="serif">{c}</text>
      ))}
    </g>
  ),
  dna: (u) => (
    <g>
      {Array.from({ length: 12 }, (_, i) => {
        const y = 20 + i * 14;
        const x1 = 100 + 40 * Math.sin(i * 0.7);
        const x2 = 100 - 40 * Math.sin(i * 0.7);
        return (
          <g key={i}>
            <line x1={x1} y1={y} x2={x2} y2={y} stroke={['#ff7a7a', '#7ad0ff', '#9cff8a', G][i % 4]} strokeWidth="3" opacity=".8" />
            <circle cx={x1} cy={y} r="5" fill={u('g')} />
            <circle cx={x2} cy={y} r="5" fill={u('s')} />
          </g>
        );
      })}
      <g transform="translate(130 92) rotate(-20)">
        <circle cx="0" cy="0" r="9" fill="none" stroke="#fff" strokeWidth="3" />
        <circle cx="0" cy="24" r="9" fill="none" stroke="#fff" strokeWidth="3" />
        <path d="M7 6 L52 -10 M7 18 L52 34" stroke="#fff" strokeWidth="3" />
      </g>
    </g>
  ),
  rover: (u) => (
    <g>
      <rect x="0" y="150" width="200" height="50" fill="#a5452a" />
      <path d="M0 150 q 50 -20 100 0 t 100 -10 v 10 h -200z" fill="#c4643c" />
      <rect x="55" y="98" width="90" height="28" rx="4" fill={u('s')} stroke={G} />
      <rect x="120" y="62" width="6" height="38" fill={u('s')} />
      <rect x="112" y="54" width="24" height="12" rx="2" fill="#ddd" />
      <circle cx="125" cy="60" r="3" fill={u('c')} />
      <path d="M60 126 l -10 16 M100 126 v 16 M140 126 l 10 16" stroke="#888" strokeWidth="3" />
      {[48, 100, 152].map((x) => <circle key={x} cx={x} cy="150" r="10" fill="#222" stroke={G} strokeWidth="2" />)}
      <circle cx="40" cy="40" r="10" fill="#f5d1a0" opacity=".6" />
    </g>
  ),
  petri: (u) => (
    <g>
      <ellipse cx="100" cy="150" rx="70" ry="18" fill="#cfe9ff" opacity=".35" stroke="#fff" strokeOpacity=".6" />
      <ellipse cx="100" cy="146" rx="62" ry="13" fill="#ffd6e0" opacity=".35" />
      <path d="M50 118 q 50 -50 100 0 z" fill={u('g')} />
      <rect x="48" y="118" width="104" height="9" rx="3" fill="#7a3b25" />
      <rect x="50" y="127" width="100" height="6" fill="#7fc36b" />
      <path d="M48 135 h 104 q -4 10 -52 10 q -48 0 -52 -10z" fill={u('g')} />
      {[70, 90, 112, 128].map((x, i) => <circle key={i} cx={x} cy={i % 2 ? 98 : 104} r="1.8" fill="#fff8" />)}
      <path d="M30 150 q 0 -130 70 -130 q 70 0 70 130" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="2" />
    </g>
  ),
  comet: (u) => (
    <g>
      {stars(22, 5)}
      <path d="M20 40 Q 90 80 120 110" stroke={u('c')} strokeWidth="18" opacity=".25" strokeLinecap="round" />
      <path d="M100 98 q 18 -24 40 -8 q 10 -16 26 -2 q 14 16 -4 30 q 6 22 -22 22 q -24 6 -34 -14 q -18 -10 -6 -28z" fill="#4a4440" stroke="#8a7f72" />
      <rect x="40" y="130" width="24" height="12" fill={u('s')} />
      <rect x="20" y="133" width="18" height="6" fill={u('b')} stroke={G} strokeWidth=".7" />
      <rect x="66" y="133" width="18" height="6" fill={u('b')} stroke={G} strokeWidth=".7" />
      <path d="M140 92 l 0 -8 m -6 14 l -6 6 m 18 -6 l 6 6" stroke={G} strokeWidth="2" />
      <rect x="133" y="84" width="14" height="10" fill={u('g')} />
    </g>
  ),
  globe: (u) => (
    <g>
      <circle cx="100" cy="100" r="55" fill={u('b')} stroke={G} strokeWidth="2" />
      <path d="M70 70 q 20 -10 30 5 q 10 10 -5 20 q -15 5 -10 20 q 5 15 -10 15 q -15 -5 -15 -25 q 0 -25 10 -35z M120 120 q 15 -10 25 5 q 0 15 -15 20 q -15 0 -10 -25z" fill="#5fbf7a" opacity=".85" />
      <path d="M100 45 q -55 55 0 110 M100 45 q 55 55 0 110 M45 100 h 110" stroke="#fff" opacity=".2" fill="none" />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI + Math.PI * 0.05;
        return <ellipse key={i} cx={100 - 68 * Math.cos(a)} cy={100 + 68 * Math.sin(a)} rx="8" ry="4" fill={u('g')} transform={`rotate(${(a * 180) / Math.PI + 90} ${100 - 68 * Math.cos(a)} ${100 + 68 * Math.sin(a)})`} />;
      })}
      <rect x="168" y="40" width="10" height="80" rx="5" fill="#fff" opacity=".85" />
      <rect x="170" y="75" width="6" height="43" rx="3" fill="#ff6b5b" />
      <circle cx="173" cy="124" r="9" fill="#ff6b5b" />
    </g>
  ),
  booster: (u) => (
    <g>
      <rect x="88" y="20" width="24" height="120" rx="4" fill="#f2f2f2" stroke="#aaa" />
      <rect x="88" y="40" width="24" height="4" fill="#333" />
      {[86, 114].map((x) => <rect key={x} x={x - 3} y="24" width="6" height="10" fill="#555" />)}
      <path d="M88 135 l -22 26 M112 135 l 22 26 M95 140 l -6 22 M105 140 l 6 22" stroke="#333" strokeWidth="3" />
      <path d="M92 140 q 8 40 16 0 q -4 50 -8 60 q -4 -10 -8 -60z" fill={u('w')} />
      <rect x="20" y="182" width="160" height="6" fill={u('g')} />
      <circle cx="100" cy="185" r="14" fill="none" stroke={G} strokeWidth="2" />
    </g>
  ),
  go: (u) => (
    <g>
      <rect x="30" y="30" width="140" height="140" fill="#c8963e" stroke={GD} strokeWidth="3" />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} stroke="#4a2d0c" strokeWidth=".8">
          <line x1={38 + i * 15.5} y1="38" x2={38 + i * 15.5} y2="162" />
          <line x1="38" y1={38 + i * 15.5} x2="162" y2={38 + i * 15.5} />
        </g>
      ))}
      {[[2, 2, 1], [3, 2, 0], [4, 3, 1], [3, 4, 0], [5, 5, 1], [6, 3, 0], [2, 6, 1], [5, 2, 0], [4, 5, 0], [6, 6, 1]].map(([x, y, b], i) => (
        <circle key={i} cx={38 + x * 15.5} cy={38 + y * 15.5} r="6.5" fill={b ? '#111' : '#f7f3ea'} stroke={b ? '#555' : '#bbb'} />
      ))}
      <circle cx={38 + 5 * 15.5} cy={38 + 4 * 15.5} r="9" fill="none" stroke={u('c')} strokeWidth="2.5" />
    </g>
  ),
  solarplane: (u) => (
    <g>
      <path d="M0 175 q 50 -22 100 0 t 100 -6 v 31 h -200z" fill="#d8a85a" opacity=".6" />
      <circle cx="160" cy="40" r="16" fill={u('w')} />
      <rect x="8" y="88" width="184" height="12" rx="4" fill={u('b')} stroke={G} />
      {Array.from({ length: 23 }, (_, i) => <rect key={i} x={10 + i * 8} y="90" width="6" height="8" fill={u('g')} opacity=".85" />)}
      <rect x="94" y="96" width="12" height="40" fill="#eee" />
      <path d="M84 136 h 32 l -16 -6z" fill="#eee" />
      {[40, 75, 125, 160].map((x) => <circle key={x} cx={x} cy="102" r="4" fill="#ddd" />)}
    </g>
  ),
  attention: () => (
    <g>
      {Array.from({ length: 36 }, (_, i) => {
        const r = Math.floor(i / 6);
        const c = i % 6;
        const v = Math.abs(Math.sin(r * 1.7 + c * 2.3)) * (r === c ? 1 : 0.7);
        return <rect key={i} x={44 + c * 20} y={44 + r * 20} width="18" height="18" rx="2" fill={G} opacity={0.15 + v * 0.85} />;
      })}
      {['Le', 'chat', 'dort', 'sur', 'le', 'lit'].map((w, i) => (
        <g key={i} fontSize="8" fill="#fff" fontFamily="sans-serif">
          <text x="40" y={56 + i * 20} textAnchor="end">{w}</text>
          <text x={53 + i * 20} y="38" textAnchor="middle">{w}</text>
        </g>
      ))}
    </g>
  ),
  dome: (u) => (
    <g>
      <rect x="0" y="150" width="200" height="50" fill={u('b')} />
      {Array.from({ length: 8 }, (_, i) => <line key={i} x1={i * 28} y1="160" x2={i * 28 + 14} y2="160" stroke="#fff" strokeOpacity=".3" />)}
      <path d="M20 120 q 80 -80 160 0 z" fill={u('s')} opacity=".9" />
      {Array.from({ length: 40 }, (_, i) => {
        const a = Math.PI * (i / 39);
        const rr = 20 + (i % 4) * 18;
        return <path key={i} d={`M${100 - rr * Math.cos(a) * 1.5} ${120 - rr * Math.sin(a) * 0.9} l 3 -5 l 3 5 l -3 5z`} fill={u('g')} opacity=".9" />;
      })}
      <rect x="40" y="120" width="120" height="30" fill="#e9e3d6" />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={50 + i * 9} y1="126" x2={52 + i * 9} y2="150" stroke={G} strokeOpacity=".7" />)}
    </g>
  ),
  robotaxi: (u) => (
    <g>
      {[70, 52, 34].map((r, i) => <ellipse key={i} cx="100" cy="120" rx={r * 1.6} ry={r * 0.55} fill="none" stroke={u('g')} strokeOpacity={0.3 + i * 0.25} strokeWidth="1.5" />)}
      <path d="M40 130 q 4 -22 26 -26 l 18 -14 q 10 -6 24 -6 h 10 q 14 0 24 10 l 12 10 q 10 2 12 12 v 14 h -126z" fill="#f4f4f4" stroke="#aaa" />
      <rect x="92" y="70" width="18" height="14" rx="6" fill="#333" />
      <circle cx="101" cy="77" r="4" fill={u('c')} />
      <circle cx="70" cy="140" r="12" fill="#222" />
      <circle cx="138" cy="140" r="12" fill="#222" />
    </g>
  ),
  blackhole: (u) => (
    <g>
      <circle cx="100" cy="100" r="62" fill={u('w')} opacity=".35" />
      <circle cx="100" cy="100" r="48" fill="none" stroke="#ffb347" strokeWidth="18" opacity=".9" />
      <path d="M52 100 a 48 48 0 0 1 96 0" fill="none" stroke="#ffe0a0" strokeWidth="10" opacity=".7" />
      <circle cx="100" cy="100" r="34" fill="#000" />
      <circle cx="100" cy="100" r="58" fill="none" stroke={u('g')} strokeWidth="1" opacity=".5" />
    </g>
  ),
  antenna: (u) => (
    <g>
      <path d="M100 40 L 80 180 M100 40 L120 180 M86 140 h 28 M90 110 h 20 M94 80 h 12" stroke={u('s')} strokeWidth="4" />
      <rect x="92" y="34" width="16" height="30" rx="3" fill={u('g')} />
      {[20, 34, 48].map((r, i) => (
        <g key={i} fill="none" stroke={u('c')} strokeWidth="2.5" opacity={1 - i * 0.25}>
          <path d={`M${100 - r} ${50 - r * 0.6} q ${-r * 0.5} ${r * 0.6} 0 ${r * 1.2}`} />
          <path d={`M${100 + r} ${50 - r * 0.6} q ${r * 0.5} ${r * 0.6} 0 ${r * 1.2}`} />
        </g>
      ))}
      <rect x="20" y="150" width="20" height="34" rx="4" fill="#222" stroke={G} />
      <rect x="160" y="150" width="20" height="34" rx="4" fill="#222" stroke={G} />
    </g>
  ),
  vial: (u) => (
    <g>
      <rect x="76" y="40" width="48" height="16" rx="3" fill={u('s')} />
      <path d="M78 56 h 44 v 110 q 0 14 -22 14 q -22 0 -22 -14z" fill="#cfe9ff" fillOpacity=".25" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
      <path d="M80 110 h 40 v 56 q 0 12 -20 12 q -20 0 -20 -12z" fill={u('c')} opacity=".4" />
      <path d="M90 70 q 20 10 0 20 q -20 10 0 20 q 20 10 0 20 q -20 10 0 20" stroke={u('g')} strokeWidth="4" fill="none" />
      {[[40, 70], [160, 90], [36, 140], [162, 150], [150, 50]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="10" fill="none" stroke={G} strokeWidth="2" opacity=".7" />
      ))}
    </g>
  ),
  mirror: (u) => {
    const hex = (cx: number, cy: number, k: number) => (
      <polygon key={k} points={Array.from({ length: 6 }, (_, i) => `${cx + 14 * Math.cos((Math.PI / 3) * i)},${cy + 14 * Math.sin((Math.PI / 3) * i)}`).join(' ')}
        fill={u('g')} stroke="#7a5a1a" strokeWidth="1" />
    );
    const pts: [number, number][] = [[100, 72], [79, 84], [121, 84], [79, 108], [121, 108], [100, 96], [100, 120], [58, 96], [142, 96], [58, 72], [142, 72], [100, 48], [79, 60], [121, 60], [58, 120], [142, 120], [79, 132], [121, 132]];
    return (
      <g>
        <path d="M20 170 L 100 145 L 180 170 L 100 190z" fill={u('s')} opacity=".85" />
        <path d="M30 172 L 100 152 L 170 172" stroke="#c8b6ff" fill="none" opacity=".6" />
        {pts.map(([x, y], i) => hex(x, y, i))}
        <circle cx="100" cy="96" r="3" fill="#333" />
      </g>
    );
  },
  protein: (u) => (
    <g>
      <path d="M30 150 C 40 100, 70 170, 80 120 S 60 60, 100 70 S 150 40, 140 90 S 180 150, 130 150 S 90 120, 70 160" stroke={u('g')} strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M100 70 q 6 -8 12 0 q 6 8 12 0 q 6 -8 12 0" stroke="#ff9ec4" strokeWidth="6" fill="none" />
      <path d="M120 140 l 30 -10 l -6 -6 M120 150 l 30 -10" stroke="#7ad0ff" strokeWidth="6" fill="none" />
    </g>
  ),
  chat: (u) => (
    <g>
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={40 + (i % 4) * 40} cy={130 + Math.floor(i / 4) * 20} r="4" fill={u('c')} />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <line key={i} x1={40 + (i % 4) * 40} y1="130" x2={40 + ((i + 1) % 4) * 40} y2="150" stroke={G} strokeOpacity=".35" />
      ))}
      <rect x="22" y="30" width="96" height="40" rx="14" fill={u('g')} />
      <path d="M40 70 l -6 14 l 18 -14z" fill={G} />
      <rect x="82" y="78" width="96" height="36" rx="14" fill="#fff" opacity=".9" />
      {[0, 1, 2].map((i) => <rect key={i} x={36} y={40 + i * 9} width={60 - i * 14} height="4" rx="2" fill={INK} opacity=".6" />)}
      {[0, 1].map((i) => <rect key={i} x={96} y={88 + i * 10} width={66 - i * 18} height="4" rx="2" fill={INK} opacity=".5" />)}
    </g>
  ),
  fusion: (u) => (
    <g>
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return <line key={i} x1={100 + 95 * Math.cos(a)} y1={100 + 95 * Math.sin(a)} x2={100 + 22 * Math.cos(a)} y2={100 + 22 * Math.sin(a)} stroke={i % 2 ? '#7ad0ff' : '#c8a0ff'} strokeWidth="2" opacity=".8" />;
      })}
      <rect x="86" y="80" width="28" height="40" rx="10" fill={u('g')} />
      <circle cx="100" cy="100" r="9" fill={u('w')} />
      <circle cx="100" cy="100" r="40" fill="none" stroke={G} strokeOpacity=".3" strokeDasharray="2 6" />
    </g>
  ),
  bloodcell: () => (
    <g>
      {[[45, 70], [70, 120], [40, 150]].map(([x, y], i) => (
        <path key={i} d={`M${x - 24} ${y} q 24 -30 48 0 q -24 -14 -48 0z`} fill="#c0392b" stroke="#ff8a7a" />
      ))}
      <path d="M95 100 h 20 l -6 -6 m 6 6 l -6 6" stroke={G} strokeWidth="3" fill="none" />
      {[[150, 60], [165, 110], [140, 150]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="22" fill="#e74c3c" stroke="#ffb0a0" />
          <circle cx={x} cy={y} r="9" fill="#a93226" />
        </g>
      ))}
    </g>
  ),
  lander: (u) => (
    <g>
      {stars(14, 9)}
      <circle cx="160" cy="36" r="14" fill="#3b82c4" />
      <path d="M150 32 q 8 -4 12 4 q -6 6 -12 -4z" fill="#5fbf7a" />
      <path d="M0 150 q 60 -10 100 0 t 100 -6 v 56 h -200z" fill="#8a8a8a" />
      <ellipse cx="50" cy="170" rx="18" ry="5" fill="#6d6d6d" />
      <rect x="70" y="100" width="50" height="34" fill={u('g')} stroke="#7a5a1a" />
      <path d="M70 134 l -14 18 M120 134 l 14 18 M84 134 l -4 18 M106 134 l 4 18" stroke="#ccc" strokeWidth="3" />
      <rect x="86" y="88" width="18" height="12" fill={u('s')} />
      <rect x="140" y="150" width="22" height="10" fill={u('s')} />
      <circle cx="143" cy="162" r="3" fill="#333" /><circle cx="159" cy="162" r="3" fill="#333" />
    </g>
  ),
  cathedral: (u) => (
    <g>
      <rect x="40" y="60" width="40" height="120" fill="#e8dcc0" stroke="#a8946a" />
      <rect x="120" y="60" width="40" height="120" fill="#e8dcc0" stroke="#a8946a" />
      <rect x="80" y="90" width="40" height="90" fill="#ddd0b0" stroke="#a8946a" />
      <circle cx="100" cy="112" r="13" fill={u('v')} stroke={GD} strokeWidth="2" />
      {Array.from({ length: 8 }, (_, i) => <line key={i} x1="100" y1="112" x2={100 + 13 * Math.cos(i * 0.785)} y2={112 + 13 * Math.sin(i * 0.785)} stroke={G} />)}
      <path d="M90 180 v -24 q 10 -14 20 0 v 24" fill="#3a2b18" />
      <path d="M100 90 L 100 14" stroke={u('g')} strokeWidth="4" />
      <path d="M92 90 L 100 20 L 108 90z" fill={u('g')} opacity=".85" />
      {[52, 64, 132, 144].map((x) => <rect key={x} x={x} y="76" width="6" height="22" rx="3" fill="#6d5a3a" />)}
    </g>
  ),
  observatory: (u) => (
    <g>
      <path d="M-10 60 Q 100 20 210 80" stroke={u('g')} strokeWidth="26" opacity=".18" fill="none" />
      {stars(26, 11)}
      <path d="M0 190 L 60 120 L 100 140 L 150 100 L 200 150 V 200 H 0z" fill="#3a3530" />
      <rect x="120" y="96" width="44" height="22" fill="#eee" />
      <path d="M118 96 q 24 -32 48 0z" fill={u('s')} />
      <rect x="138" y="72" width="8" height="18" fill="#222" />
    </g>
  ),
  ocean: (u) => (
    <g>
      <rect x="0" y="0" width="200" height="200" fill={u('b')} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${30 + i * 10} q 25 -6 50 0 t 50 0 t 50 0 t 50 0`} stroke="#fff" strokeOpacity={0.25 - i * 0.05} fill="none" />)}
      <path d="M40 100 q 40 -30 100 -6 q 18 6 26 -10 q 4 14 -6 24 q 10 6 14 18 q -16 -6 -22 -2 q -40 26 -100 10 q -14 -4 -12 -34z" fill={u('g')} />
      <circle cx="68" cy="98" r="2.5" fill={INK} />
      {[[30, 160], [90, 170], [150, 158]].map(([x, y], i) => (
        <polygon key={i} points={`${x},${y - 14} ${x + 14},${y} ${x},${y + 14} ${x - 14},${y}`} fill="none" stroke={u('c')} strokeWidth="2" />
      ))}
    </g>
  ),
  orion: (u) => (
    <g>
      {stars(18, 13)}
      <circle cx="140" cy="100" r="42" fill="#cfcfcf" />
      {[[128, 88, 7], [152, 112, 5], [146, 80, 4]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#aaa" />)}
      <circle cx="26" cy="160" r="12" fill="#3b82c4" />
      <path d="M36 152 Q 100 20 190 100 Q 120 190 40 166" stroke={G} strokeDasharray="4 5" fill="none" />
      <g transform="translate(70 50) rotate(30)">
        <path d="M0 0 l 14 -10 h 4 v 20 h -4z" fill={u('s')} />
        <rect x="18" y="-8" width="16" height="16" fill={u('g')} />
        <rect x="34" y="-2" width="20" height="4" fill={u('b')} stroke={G} strokeWidth=".6" />
        <rect x="18" y="-24" width="4" height="16" fill={u('b')} stroke={G} strokeWidth=".6" />
      </g>
    </g>
  ),
  moonclock: (u) => (
    <g>
      {stars(16, 17)}
      <circle cx="100" cy="108" r="56" fill={u('g')} />
      <circle cx="122" cy="96" r="50" fill="#0b1638" />
      <circle cx="100" cy="108" r="56" fill="none" stroke={G} strokeWidth="3" />
      <rect x="92" y="42" width="16" height="12" rx="3" fill={u('g')} />
      <path d="M100 108 L 100 70 M100 108 L 124 116" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <text x="100" y="185" textAnchor="middle" fontSize="16" fill={G} fontFamily="monospace">16:39</text>
      {[60, 80, 70].map((x, i) => <circle key={i} cx={x} cy={90 + i * 18} r={4 + i} fill="#c9a24c" />)}
    </g>
  ),
  earbud: (u) => (
    <g>
      <path d="M70 90 q 0 -36 36 -36 q 30 0 30 30 q 0 20 -20 26 l -6 40 q -2 10 -12 10 q -10 0 -10 -10 l 0 -34 q -18 -6 -18 -26z" fill={u('s')} stroke={G} strokeWidth="2" />
      <circle cx="108" cy="84" r="9" fill={u('g')} />
      {['ب', 'A', 'ߞ', '文', 'ñ', 'ي'].map((c, i) => (
        <text key={i} x={150 + (i % 2) * 22} y={50 + i * 22} fontSize="16" fill={G} opacity={1 - i * 0.12} fontFamily="serif">{c}</text>
      ))}
      {[16, 28].map((r) => <path key={r} d={`M${140} ${84 - r} q ${r} ${r} 0 ${2 * r}`} stroke={u('c')} strokeWidth="2" fill="none" />)}
    </g>
  ),
  desal: (u) => (
    <g>
      <rect x="0" y="150" width="90" height="50" fill={u('b')} />
      <path d="M0 150 q 22 -6 45 0 t 45 0" stroke="#fff" strokeOpacity=".5" fill="none" />
      <circle cx="40" cy="40" r="16" fill={u('w')} />
      <rect x="70" y="110" width="70" height="40" rx="4" fill={u('s')} stroke={G} />
      <path d="M70 110 l 10 -26 h 70 l -10 26z" fill={u('b')} stroke={G} />
      {Array.from({ length: 5 }, (_, i) => <line key={i} x1={82 + i * 14} y1="86" x2={74 + i * 14} y2="108" stroke={G} strokeOpacity=".6" />)}
      <path d="M140 140 q 20 0 24 20 v 20" stroke="#7ad0ff" strokeWidth="5" fill="none" />
      <path d="M150 184 h 40 l -4 12 h -32z" fill="#c8963e" />
      <path d="M164 160 q -3 6 0 9 q 3 -3 0 -9z" fill="#7ad0ff" />
    </g>
  ),
  breath: (u) => (
    <g>
      <rect x="110" y="60" width="50" height="90" rx="12" fill="#cfe9ff" fillOpacity=".2" stroke={u('g')} strokeWidth="3" />
      <rect x="118" y="72" width="34" height="26" rx="3" fill={u('b')} />
      <path d="M121 92 l 6 -8 l 6 4 l 6 -12 l 6 6 l 4 -4" stroke={u('c')} strokeWidth="2" fill="none" />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={125 + (i % 2) * 20} cy={115 + Math.floor(i / 2) * 18} r="5" fill={i === 1 ? '#ff7a7a' : G} />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M30 ${80 + i * 14} q 30 -10 70 6`} stroke="#fff" strokeOpacity={0.6 - i * 0.15} strokeWidth="3" fill="none" strokeLinecap="round" />)}
    </g>
  ),
  battery: (u) => (
    <g>
      <rect x="40" y="50" width="120" height="110" rx="10" fill="#cfe9ff" fillOpacity=".12" stroke={u('s')} strokeWidth="3" />
      <rect x="84" y="38" width="32" height="12" rx="3" fill={u('s')} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x="48" y={60 + i * 16} width="104" height="10" rx="2" fill={i % 2 ? u('g') : '#8fa6c8'} opacity={i % 2 ? 0.95 : 0.6} />)}
      {[[70, 80], [110, 110], [90, 140], [130, 70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill={u('c')} />)}
    </g>
  ),
  cement: (u) => (
    <g>
      <path d="M40 70 L 120 50 L 170 80 L 170 150 L 90 175 L 40 145z" fill="#8f8f8f" />
      <path d="M40 70 L 90 95 L 170 80 M90 95 L 90 175" stroke="#6b6b6b" fill="none" />
      {[[60, 110], [80, 140], [120, 120], [140, 100], [150, 140], [110, 80]].map(([x, y], i) => (
        <polygon key={i} points={`${x},${y - 8} ${x + 6},${y} ${x},${y + 8} ${x - 6},${y}`} fill={u('g')} />
      ))}
      <text x="22" y="40" fontSize="16" fill="#fff" opacity=".7" fontFamily="sans-serif">CO₂</text>
      <path d="M40 44 q 16 6 20 24" stroke="#fff" strokeOpacity=".5" fill="none" />
    </g>
  ),
  tutor: (u) => (
    <g>
      <rect x="20" y="24" width="160" height="80" rx="4" fill="#1f3b2c" stroke="#7a5a1a" strokeWidth="4" />
      <text x="40" y="60" fill="#fff" opacity=".75" fontSize="16" fontFamily="serif">a² + b² = c²</text>
      <text x="40" y="88" fill="#fff" opacity=".6" fontSize="14" fontFamily="serif">أ ب ت · A B C</text>
      <path d="M40 170 q 60 -20 60 -30 q 0 10 60 30 v 8 q -60 -16 -60 -16 q 0 0 -60 16z" fill={u('g')} />
      <circle cx="100" cy="126" r="12" fill={u('w')} />
    </g>
  ),
  shield: (u) => (
    <g>
      <path d="M100 30 L 160 52 V 100 Q 160 150 100 176 Q 40 150 40 100 V 52z" fill={u('g')} fillOpacity=".35" stroke={u('g')} strokeWidth="4" />
      {[[30, 40], [176, 70], [24, 160], [178, 160]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="11" fill={['#ff7a7a', '#7ad0ff', '#9cff8a', '#c8a0ff'][i]} opacity=".85" />
          {Array.from({ length: 8 }, (_, k) => <line key={k} x1={x} y1={y} x2={x + 15 * Math.cos(k * 0.785)} y2={y + 15 * Math.sin(k * 0.785)} stroke="#fff" strokeOpacity=".6" />)}
        </g>
      ))}
      <path d="M100 70 v 60 M70 100 h 60" stroke="#fff" strokeWidth="8" opacity=".85" />
    </g>
  ),
  h2plane: (u) => (
    <g>
      <path d="M30 104 q 0 -10 20 -10 h 100 q 20 0 30 10 q -10 10 -30 10 h -100 q -20 0 -20 -10z" fill="#f4f4f4" stroke="#aaa" />
      <path d="M90 104 l -20 40 h 16 l 34 -40z" fill={u('g')} />
      <path d="M90 104 l -20 -40 h 16 l 34 40z" fill={u('g')} opacity=".7" />
      <path d="M40 100 l -14 -22 h 10 l 16 22z" fill={u('s')} />
      <text x="118" y="108" fontSize="10" fill={GD} fontFamily="sans-serif" fontWeight="bold">H₂</text>
      {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={22 - i * 3} cy={104 + (i % 2 ? 5 : -5)} r={2.2 - i * 0.2} fill="#7ad0ff" />)}
    </g>
  ),
  brain: (u) => (
    <g>
      <path d="M60 170 v -30 q -30 -10 -30 -50 q 0 -50 60 -56 q 60 -2 66 50 q 2 20 -10 30 l 6 18 h -12 v 18 q 0 10 -14 10 h -16 v 10z" fill="#cfe9ff" fillOpacity=".15" stroke="#fff" strokeOpacity=".6" strokeWidth="2" />
      <path d="M70 70 q 10 -20 30 -10 q 20 -16 34 4 q 14 10 4 26 q 6 20 -16 22 q -10 14 -30 4 q -20 6 -24 -14 q -14 -12 2 -32z" fill={u('g')} opacity=".85" />
      {[0, 1, 2].map((i) => <path key={i} d={`M150 ${70 + i * 18} h 30`} stroke={u('c')} strokeWidth="2" strokeDasharray="3 3" />)}
      <rect x="160" y="40" width="34" height="20" rx="8" fill="#fff" opacity=".9" />
      <path d="M168 60 l -4 8 l 10 -8z" fill="#fff" opacity=".9" />
    </g>
  ),
  moonbase: (u) => (
    <g>
      {stars(18, 21)}
      <circle cx="40" cy="40" r="14" fill="#3b82c4" />
      <path d="M0 140 q 50 -14 100 -4 t 100 4 v 60 h -200z" fill="#7d7d7d" />
      <ellipse cx="150" cy="170" rx="40" ry="10" fill="#222" />
      {[[50, 132], [86, 128], [122, 132]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x - 18} ${y} q 18 -26 36 0z`} fill={u('g')} stroke="#7a5a1a" />
          <rect x={x - 3} y={y - 8} width="6" height="4" fill={u('c')} />
        </g>
      ))}
      <rect x="160" y="96" width="4" height="40" fill="#ccc" />
      <rect x="146" y="86" width="32" height="12" fill={u('b')} stroke={G} strokeWidth=".7" />
    </g>
  ),
  dnaarchive: (u) => (
    <g>
      <rect x="66" y="24" width="68" height="16" rx="4" fill={u('s')} />
      <path d="M70 40 h 60 v 120 q 0 20 -30 20 q -30 0 -30 -20z" fill="#cfe9ff" fillOpacity=".15" stroke="#fff" strokeOpacity=".6" strokeWidth="2" />
      {Array.from({ length: 9 }, (_, i) => {
        const y = 54 + i * 13;
        const s = Math.sin(i * 0.8) * 18;
        return (
          <g key={i}>
            <line x1={100 - s} y1={y} x2={100 + s} y2={y} stroke={G} strokeOpacity=".6" />
            <text x={100 - s} y={y + 3} fontSize="8" fill={G} textAnchor="middle" fontFamily="monospace">{'ACGT'[i % 4]}</text>
            <text x={100 + s} y={y + 3} fontSize="8" fill="#9fe0ff" textAnchor="middle" fontFamily="monospace">{'TGCA'[i % 4]}</text>
          </g>
        );
      })}
      {[[30, 150], [170, 150]].map(([x, y], i) => <rect key={i} x={x - 10} y={y - 14} width="20" height="28" rx="2" fill={u('g')} opacity=".7" />)}
    </g>
  ),
  robot: (u) => (
    <g>
      <rect x="74" y="34" width="52" height="44" rx="20" fill="#f4f4f4" stroke={u('g')} strokeWidth="2" />
      <rect x="82" y="48" width="36" height="14" rx="7" fill="#ffb347" />
      <rect x="70" y="84" width="60" height="64" rx="16" fill="#f4f4f4" stroke={u('g')} strokeWidth="2" />
      <circle cx="100" cy="112" r="8" fill={u('c')} />
      <path d="M130 94 q 26 4 36 22" stroke="#f4f4f4" strokeWidth="12" strokeLinecap="round" fill="none" />
      <circle cx="168" cy="118" r="7" fill={u('g')} />
      <path d="M70 94 q -16 20 -12 44" stroke="#f4f4f4" strokeWidth="12" strokeLinecap="round" fill="none" />
      <rect x="78" y="148" width="16" height="34" rx="6" fill="#ddd" />
      <rect x="106" y="148" width="16" height="34" rx="6" fill="#ddd" />
    </g>
  ),
  coral: (u) => (
    <g>
      <rect x="0" y="0" width="200" height="200" fill={u('b')} />
      <path d="M0 180 q 50 -10 100 0 t 100 0 v 20 h -200z" fill="#c8a46a" />
      {[[50, '#ff9ec4'], [100, G], [150, '#ffb36b']].map(([x, c], i) => (
        <g key={i} stroke={String(c)} strokeWidth="6" strokeLinecap="round" fill="none">
          <path d={`M${x} 180 v -40 M${x} 150 l -18 -24 M${x} 146 l 20 -30 M${Number(x) - 18} 126 v -18 M${Number(x) + 20} 116 l 8 -16`} />
        </g>
      ))}
      {[[30, 60], [80, 40], [140, 70], [170, 40]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} q 10 -8 20 0 q -10 8 -20 0 l -6 -5 v 10z`} fill={i % 2 ? '#7ad0ff' : G} />
      ))}
    </g>
  ),
  quantum: (u) => (
    <g>
      {[[40, 160, 30], [52, 148, 52], [64, 136, 76], [76, 124, 100]].map(([x1, w, y], i) => (
        <rect key={i} x={x1} y={y} width={w - x1 + 40 - i * 0} height="10" rx="3" fill={u('g')} transform={`translate(${-i * 0} 0)`} opacity={0.95 - i * 0.1} />
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M${56 + i * 9} 40 q ${(i % 3) * 4 - 4} 40 ${0} 70`} stroke={u('s')} strokeWidth="1.5" fill="none" />
      ))}
      <rect x="84" y="150" width="32" height="24" rx="3" fill="#222" stroke={G} strokeWidth="2" />
      <circle cx="100" cy="162" r="6" fill={u('c')} />
      <path d="M100 110 v 40" stroke={G} strokeWidth="2" />
    </g>
  ),
  hologram: (u) => (
    <g>
      <path d="M50 180 h 100 l -10 -16 h -80z" fill="#6d4c2a" />
      <path d="M70 164 L 40 30 M130 164 L 160 30" stroke={u('c')} strokeOpacity=".3" strokeWidth="2" />
      <path d="M40 30 h 120 L 130 164 h -60z" fill={u('c')} opacity=".08" />
      <g opacity=".85" fill="none" stroke={u('g')} strokeWidth="2.5">
        <circle cx="100" cy="58" r="14" />
        <path d="M86 76 q 14 8 28 0 l 6 40 l -6 36 h -28 l -6 -36z" />
        <path d="M80 92 l -12 24 M120 92 l 10 20" />
      </g>
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1="66" y1={46 + i * 20} x2="134" y2={46 + i * 20} stroke="#9fe0ff" strokeOpacity=".2" />)}
    </g>
  ),
  vactrain: (u) => (
    <g>
      <path d="M0 170 q 50 -16 100 0 t 100 0 v 30 h -200z" fill="#d8a85a" opacity=".6" />
      <rect x="0" y="80" width="200" height="44" rx="22" fill="#cfe9ff" fillOpacity=".15" stroke={u('g')} strokeWidth="3" />
      <path d="M40 92 h 100 q 24 0 30 10 q -6 10 -30 10 h -100z" fill={u('s')} />
      <rect x="60" y="96" width="60" height="8" rx="4" fill={u('b')} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={2 + i * 8} y1={96 + i * 3} x2={30 + i * 4} y2={96 + i * 3} stroke="#fff" strokeOpacity=".5" />)}
      {[30, 80, 130, 180].map((x) => <rect key={x} x={x} y="124" width="6" height="46" fill={u('s')} />)}
    </g>
  ),
  organ: (u) => (
    <g>
      <rect x="92" y="20" width="16" height="40" rx="3" fill={u('s')} />
      <path d="M96 60 l 4 14 l 4 -14z" fill={u('g')} />
      <path d="M100 74 v 14" stroke={u('g')} strokeWidth="3" />
      <path d="M80 100 q -30 0 -30 36 q 0 40 36 40 q 14 0 14 -16 q 0 -10 -8 -16 q 8 -8 8 -20 q 0 -24 -20 -24z" fill="#e07a7a" fillOpacity=".6" stroke="#ff9ea0" />
      <path d="M120 100 q 30 0 30 36 q 0 40 -36 40 q -14 0 -14 -16 q 0 -10 8 -16 q -8 -8 -8 -20 q 0 -24 20 -24z" fill="none" stroke={u('g')} strokeWidth="1.5" strokeDasharray="4 3" />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1="58" y1={110 + i * 10} x2="96" y2={110 + i * 10} stroke="#fff" strokeOpacity=".25" />)}
    </g>
  ),
  tokamak: (u) => (
    <g>
      <ellipse cx="100" cy="104" rx="80" ry="46" fill="none" stroke={u('s')} strokeWidth="18" />
      <ellipse cx="100" cy="104" rx="80" ry="46" fill="none" stroke={u('v')} strokeWidth="8" opacity=".9" />
      <ellipse cx="100" cy="104" rx="80" ry="46" fill="none" stroke="#ff9ec4" strokeWidth="2" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <rect key={i} x={100 + 80 * Math.cos(a) - 5} y={104 + 46 * Math.sin(a) - 16} width="10" height="32" rx="3" fill={u('g')} opacity=".85" />;
      })}
      <rect x="90" y="70" width="20" height="68" rx="6" fill={u('g')} />
    </g>
  ),
  core: (u) => (
    <g>
      <circle cx="100" cy="100" r="60" fill={u('w')} opacity=".35" />
      <circle cx="100" cy="100" r="30" fill={u('g')} />
      <circle cx="100" cy="100" r="44" fill="none" stroke={G} strokeDasharray="3 5" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        const x = 100 + 72 * Math.cos(a);
        const y = 100 + 72 * Math.sin(a);
        return (
          <g key={i}>
            <line x1={100 + 32 * Math.cos(a)} y1={100 + 32 * Math.sin(a)} x2={x} y2={y} stroke={G} strokeOpacity=".5" />
            <circle cx={x} cy={y} r="9" fill="#13203f" stroke={u('c')} strokeWidth="2" />
            <circle cx={x} cy={y - 2} r="2.5" fill="#fff" /><path d={`M${x - 4} ${y + 5} q 4 -5 8 0`} stroke="#fff" fill="none" />
          </g>
        );
      })}
    </g>
  ),
  mars: (u) => (
    <g>
      {stars(22, 29)}
      <circle cx="40" cy="160" r="30" fill="#3b82c4" />
      <path d="M22 150 q 14 -8 24 4 q -10 12 -24 -4z" fill="#5fbf7a" />
      <circle cx="165" cy="40" r="22" fill="#c1440e" />
      <circle cx="158" cy="34" r="4" fill="#8e2f08" />
      <path d="M60 140 Q 120 120 150 60" stroke={G} strokeDasharray="4 5" fill="none" />
      <g transform="translate(104 96) rotate(-40)">
        <rect x="-6" y="-26" width="12" height="44" rx="5" fill={u('s')} />
        <path d="M-6 -26 q 6 -14 12 0z" fill={u('g')} />
        <path d="M-6 12 l -8 10 h 8z M6 12 l 8 10 h -8z" fill={u('g')} />
        <path d="M-4 20 q 4 20 8 0z" fill={u('w')} />
      </g>
    </g>
  ),
};
