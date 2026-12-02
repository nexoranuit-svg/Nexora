import { useLayoutEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import products from './data/products.json';
import { profile as buildProfile } from './engine/profiler.js';
import { buildTheme } from './engine/theme.js';
import { voice as buildVoice } from './engine/voice.js';
import Hero from './components/Hero.jsx';
import Modules from './components/Modules.jsx';
import WhyPanel from './components/WhyPanel.jsx';
import NationalTheme from './theme-national/NationalTheme.jsx';

const MODES = [['auto', 'Auto'], ['debutant', 'Débutant'], ['expert', 'Expert']];

// Transition « caméléon » : View Transitions API si dispo, sinon simple fondu CSS
const transition = (fn) =>
  document.startViewTransition ? document.startViewTransition(() => flushSync(fn)) : fn();

export default function App() {
  const [idx, setIdx] = useState(() => {
    // ?p=velo ou #velo (les liens d'artefact ne gardent que le #)
    const q = new URLSearchParams(location.search).get('p') || location.hash.slice(1);
    return Math.max(0, products.findIndex((p) => p.id === q));
  });
  const [mode, setMode] = useState('auto');
  const [why, setWhy] = useState(false);

  const p = products[idx];
  const prof = useMemo(() => buildProfile(p, mode), [p, mode]);
  const theme = useMemo(() => buildTheme(p, prof.archetype), [p, prof.archetype]);
  const v = useMemo(() => buildVoice(p, prof.archetype, mode), [p, prof.archetype, mode]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    for (const [k, val] of Object.entries(theme)) {
      if (k.startsWith('--')) root.style.setProperty(k, val);
      else root.setAttribute(k, val);
    }
    root.dataset.archetype = prof.archetype.key;
    document.title = `${p.name} | Smart description`;
  }, [theme, prof.archetype.key, p.name]);

  return (
    <>
      <nav className="topbar">
        <div className="switch" role="tablist" aria-label="Produit">
          {products.map((x, i) => (
            <button key={x.id} role="tab" aria-selected={i === idx} className={i === idx ? 'on' : ''}
              onClick={() => { transition(() => setIdx(i)); try { history.replaceState(null, '', `#${x.id}`); } catch {} }}>
              {x.nature}
            </button>
          ))}
        </div>
        <div className="switch small" role="radiogroup" aria-label="Profil lecteur">
          {MODES.map(([k, l]) => (
            <button key={k} role="radio" aria-checked={mode === k} className={mode === k ? 'on' : ''}
              onClick={() => transition(() => setMode(k))}>{l}</button>
          ))}
        </div>
        <button className="why-btn" onClick={() => setWhy((w) => !w)}>🦎 Pourquoi cette page ?</button>
      </nav>

      <main className="page" key={p.id}>
        <Hero p={p} voice={v} archetype={prof.archetype} />
        <NationalTheme product={p} profile={prof} />
        <div className={`modules modules-${prof.archetype.key}`}>
          <Modules ids={prof.modules} p={p} voice={v} archetype={prof.archetype} mode={mode} />
        </div>
      </main>

      {why && <WhyPanel profile={prof} onClose={() => setWhy(false)} />}
    </>
  );
}
