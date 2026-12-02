// Interface : la palette se calcule depuis la couleur réelle du produit
// (colorHexa) + l'archétype. Rien n'est figé par produit.

const hexToRgb = (h) => {
  const n = parseInt(h.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const luminance = (h) => {
  const [r, g, b] = hexToRgb(h).map((c) => c / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const mix = (a, b, t) => {
  const A = hexToRgb(a), B = hexToRgb(b);
  return '#' + A.map((c, i) => Math.round(c + (B[i] - c) * t).toString(16).padStart(2, '0')).join('');
};

const BASE = {
  flash: { accent: '#3643BA', bg: '#F4F6FF', surface: '#FFFFFF', ink: '#101330', radius: '22px', font: "'Rubik', system-ui, sans-serif", motion: 'bouncy' },
  balanced: { accent: '#3643BA', bg: '#F5F5F2', surface: '#FFFFFF', ink: '#1C1C1C', radius: '14px', font: "'Inter', system-ui, sans-serif", motion: 'smooth' },
  expert: { accent: '#7A5C3A', bg: '#141210', surface: '#1F1C19', ink: '#F2ECE4', radius: '6px', font: "'Space Grotesk', system-ui, sans-serif", motion: 'slow' },
};

export function buildTheme(product, archetype) {
  const base = { ...BASE[archetype.key] };
  const hex = product.color?.hex;
  // Couleur produit exploitable (ni quasi-noire ni quasi-blanche) -> elle devient l'accent
  if (hex) {
    const L = luminance(hex);
    if (L > 0.08 && L < 0.92) {
      base.accent = archetype.key === 'expert' ? hex : mix(hex, '#000000', 0.25);
      if (archetype.key === 'expert') base.bg = mix('#141210', hex, 0.06);
    }
  }
  const dark = luminance(base.bg) < 0.5;
  return {
    '--accent': base.accent,
    '--accent-soft': mix(base.accent, base.bg, 0.82),
    '--bg': base.bg,
    '--surface': base.surface,
    '--ink': base.ink,
    '--muted': mix(base.ink, base.bg, 0.45),
    '--line': mix(base.ink, base.bg, 0.85),
    '--on-accent': luminance(base.accent) > 0.55 ? '#141210' : '#FFFFFF',
    '--radius': base.radius,
    '--font': base.font,
    '--hero-ink': dark ? '#FFFFFF' : base.ink,
    'data-motion': base.motion,
  };
}
