import { useEffect, useMemo, useState } from 'react';
import { price } from '../engine/voice.js';

const Section = ({ title, children, className = '' }) => (
  <section className={`module ${className}`}>
    {title && <h2>{title}</h2>}
    {children}
  </section>
);

function Promo({ p }) {
  const end = new Date(p.discountEnd).getTime();
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const left = Math.max(0, end - now);
  if (!left) return null;
  const d = Math.floor(left / 864e5), h = Math.floor(left / 36e5) % 24, m = Math.floor(left / 6e4) % 60, s = Math.floor(left / 1e3) % 60;
  return (
    <Section className="promo">
      <div className="promo-badge">−{p.discountRate}%</div>
      <div>
        <strong>Vous économisez {price(p.previousPrice - p.price, p.currency)}</strong>
        <p>Offre valable encore</p>
      </div>
      <div className="countdown" aria-label="Temps restant">
        {[[d, 'j'], [h, 'h'], [m, 'min'], [s, 's']].map(([v, u]) => (
          <span key={u}><b>{String(v).padStart(2, '0')}</b>{u}</span>
        ))}
      </div>
    </Section>
  );
}

function Benefits({ p, archetype }) {
  return (
    <Section title={archetype.key === 'expert' ? 'Ce qui fait la différence' : 'Pourquoi vous allez l’aimer'}>
      <div className={`benefits benefits-${archetype.key}`}>
        {p.benefits.map((b) => (
          <article key={b.label}>
            <h3>{b.label}</h3>
            <p>{b.value}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Pack({ p }) {
  const [sessions, setSessions] = useState(2);
  const pairs = sessions + 1; // une paire par séance + une de rechange pendant le lavage
  const packs = Math.ceil(pairs / p.quantity);
  return (
    <Section title="Combien de lots vous faut-il ?" className="pack">
      <label>
        Je joue <b>{sessions}</b> fois par semaine
        <input type="range" min="1" max="7" value={sessions} onChange={(e) => setSessions(+e.target.value)} />
      </label>
      <div className="pack-result">
        <div className="socks" aria-hidden>{'🧦'.repeat(Math.min(packs * p.quantity, 21))}</div>
        <p>
          <b>{packs} lot{packs > 1 ? 's' : ''}</b> ({packs * p.quantity} paires) pour tourner sans stress :{' '}
          <b>{price(packs * p.price, p.currency)}</b>
        </p>
      </div>
    </Section>
  );
}

function Sports({ p, voice }) {
  return (
    <Section title={voice.sportsTitle}>
      <ul className="chips">
        {p.sports.map((s, i) => <li key={s} style={{ '--i': i }}>{s}</li>)}
      </ul>
    </Section>
  );
}

function Stars({ value }) {
  return (
    <span className="stars" style={{ '--v': value / 5 }} aria-label={`${value} sur 5`}>★★★★★</span>
  );
}

function Reviews({ p, voice }) {
  return (
    <Section title={voice.reviewsTitle} className="reviews">
      <div className="rating">
        <b>{p.reviews.notation?.toFixed(1)}</b><span>/5</span>
        <Stars value={p.reviews.notation} />
      </div>
    </Section>
  );
}

function SizeAdvisor({ p }) {
  const g = p.sizeGuide;
  const lo = g.rows[0].min, hi = g.rows.at(-1).max;
  const [h, setH] = useState(Math.round((lo + hi) / 2));
  const matches = g.rows.filter((r) => h >= r.min && h <= r.max);
  // Entre 2 tailles -> les données conseillent la plus petite
  const pick = matches[0];
  const between = matches.length > 1;
  return (
    <Section title="Trouvez votre taille" className="size">
      <label>
        Je mesure <b>{h} cm</b>
        <input type="range" min={lo - 4} max={hi + 4} value={h} onChange={(e) => setH(+e.target.value)} />
      </label>
      <div className="size-grid">
        {g.rows.map((r) => (
          <div key={r.size} className={r === pick ? 'on' : ''}>
            <b>{r.size}</b>
            <small>{r.min}–{r.max} cm</small>
          </div>
        ))}
      </div>
      <p className="size-verdict">
        {pick ? (
          <>Taille conseillée : <b>{pick.size}</b>{between && ' (vous êtes entre 2 tailles : la plus petite sera plus maniable sur les chemins)'}</>
        ) : 'Hors du guide : venez essayer en magasin.'}
      </p>
    </Section>
  );
}

function Specs({ p, mode }) {
  const [open, setOpen] = useState(0);
  const items = p.functionalities.filter((f) => f !== p.sizeGuide && !/TAILLE/i.test(f.title));
  return (
    <Section title="Fiche technique" className="specs">
      {items.map((f, i) => (
        <details key={f.title} open={i === open} onToggle={(e) => e.target.open && setOpen(i)}>
          <summary>{f.title.charAt(0) + f.title.slice(1).toLowerCase()}</summary>
          {f.intro.map((t) => <p key={t}>{t}</p>)}
          {mode !== 'debutant' && f.specs.length > 0 && (
            <dl>{f.specs.map((s) => <div key={s.k + s.v}><dt>{s.k}</dt><dd>{s.v}</dd></div>)}</dl>
          )}
          {mode !== 'debutant' && f.bullets.length > 0 && (
            <ul>{f.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          )}
        </details>
      ))}
      {p.manualUrl && <a className="link" href={p.manualUrl} target="_blank" rel="noreferrer">Notice d'utilisation (PDF) ↗</a>}
    </Section>
  );
}

function Box({ p }) {
  return (
    <Section title="Dans le carton" className="box">
      <ul>{p.boxContents.items.map((i) => <li key={i}>{i}</li>)}</ul>
    </Section>
  );
}

function Warranty({ p }) {
  const w = p.warranty;
  const parts = w.parts.length ? w.parts : [{ duration: `${w.years} an${w.years > 1 ? 's' : ''}`, part: 'le produit' }];
  const years = (d) => (/vie/.test(d) ? 10 : parseInt(d, 10) || w.years);
  return (
    <Section title="Garantie" className="warranty">
      {parts.map((x) => (
        <div key={x.part} className="w-row">
          <span>{x.part}</span>
          <div className="w-bar"><i style={{ width: `${(years(x.duration) / 10) * 100}%` }} /></div>
          <b>{x.duration}</b>
        </div>
      ))}
    </Section>
  );
}

function Climate({ p }) {
  const c = p.climate;
  const parts = [['production', 'Fabrication'], ['transport', 'Transport'], ['use', 'Utilisation'], ['endOfLife', 'Fin de vie']]
    .filter(([k]) => c[k] > 0);
  const sum = parts.reduce((n, [k]) => n + c[k], 0);
  return (
    <Section title="Impact climat" className="climate">
      <p className="big">{c.total.toLocaleString('fr-FR')} <small>kg CO₂e</small></p>
      <div className="stack">
        {parts.map(([k, l]) => <i key={k} style={{ flex: c[k] / sum }} title={`${l} : ${c[k]} kg`} />)}
      </div>
      <ul className="legend">{parts.map(([k, l]) => <li key={k}>{l} : {c[k]} kg</li>)}</ul>
      <p className="muted">≈ {Math.round(c.total / 0.2)} km en voiture thermique (ordre de grandeur, ~0,2 kg/km).</p>
    </Section>
  );
}

function Care({ p }) {
  return (
    <Section title="Entretien" className="care">
      <ul>{[...p.care, ...p.storage].map((c) => <li key={c}>{c}</li>)}</ul>
      {p.usageRestriction && <p className="warn">⚠ {p.usageRestriction}</p>}
    </Section>
  );
}

const REGISTRY = {
  promo: Promo, benefits: Benefits, pack: Pack, sports: Sports, reviews: Reviews,
  size: SizeAdvisor, specs: Specs, box: Box, warranty: Warranty, climate: Climate, care: Care,
};

export default function Modules({ ids, ...props }) {
  const list = useMemo(() => ids.filter((id) => REGISTRY[id]), [ids]);
  return list.map((id, i) => {
    const C = REGISTRY[id];
    return <div key={`${props.p.id}-${id}`} className="reveal" style={{ '--d': `${i * 60}ms` }}><C {...props} /></div>;
  });
}
