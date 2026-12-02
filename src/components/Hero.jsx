import { useState } from 'react';
import { price } from '../engine/voice.js';

export default function Hero({ p, voice, archetype }) {
  const [img, setImg] = useState(0);
  const [size, setSize] = useState(null);
  const [added, setAdded] = useState(false);
  const [broken, setBroken] = useState(false);
  const images = archetype.key === 'flash' ? p.images.slice(0, 1) : p.images;

  return (
    <header className={`hero hero-${archetype.key}`}>
      <div className="hero-media">
        {broken ? (
          <div className="img-fallback" style={{ '--swatch': p.color?.hex || 'var(--accent)' }}>
            <span className="swatch" />
            <b>{p.nature}</b>
            <small>{p.color?.label} · photo sur decathlon.fr</small>
          </div>
        ) : (
          <img key={images[img]} src={images[img]} alt={p.name} onError={() => setBroken(true)} />
        )}
        {!broken && images.length > 1 && (
          <div className="thumbs">
            {images.map((src, i) => (
              <button key={src} className={i === img ? 'on' : ''} onClick={() => setImg(i)} aria-label={`Image ${i + 1}`}>
                <img src={src} alt="" loading="lazy" onError={(e) => { e.currentTarget.parentElement.style.display = 'none'; }} />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="hero-copy">
        <p className="kicker">{voice.kicker}</p>
        <h1>{voice.headline}</h1>
        <p className="sub">{voice.sub}</p>
        <div className="price-row">
          <span className="price">{price(p.price, p.currency)}</span>
          {p.previousPrice && <s>{price(p.previousPrice, p.currency)}</s>}
          {voice.unitNote && <small>{voice.unitNote}</small>}
        </div>
        <div className="sizes" role="radiogroup" aria-label="Taille">
          {p.sizes.map((s) => (
            <button key={s.label} role="radio" aria-checked={size === s.label} disabled={!s.available}
              className={size === s.label ? 'on' : ''} onClick={() => setSize(s.label)}>{s.label}</button>
          ))}
        </div>
        <button className="cta" disabled={!p.inStock} onClick={() => { setAdded(true); setTimeout(() => setAdded(false), 1800); }}>
          {!p.inStock ? 'Bientôt de retour' : added ? '✓ Ajouté' : voice.cta}
        </button>
        {p.variants.length > 1 && (
          <div className="variants">
            {p.variants.map((v, i) => <span key={i} title={v.label} style={{ background: v.hex }} />)}
          </div>
        )}
      </div>
    </header>
  );
}
