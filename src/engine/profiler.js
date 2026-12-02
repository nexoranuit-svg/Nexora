// Le cœur du « caméléon » : on ne code AUCUN produit en dur.
// On mesure des signaux dans les données, puis on choisit un archétype
// qui pilote l'interface (thème), le discours (ton) et les fonctionnalités (modules).

const clamp = (x) => Math.max(0, Math.min(1, x));

export function measure(p) {
  const specCount = p.functionalities.reduce((n, f) => n + f.specs.length + f.bullets.length, 0);
  return {
    // 0 = achat d'impulsion, 1 = gros investissement
    commitment: clamp(Math.log10(Math.max(p.price, 1)) / 3),
    // richesse technique du discours produit
    complexity: clamp((p.functionalities.length + p.benefits.length / 2 + specCount / 20) / 14),
    // poids de la preuve sociale
    socialProof: clamp(Math.log10(Math.max(p.reviews.count, 1)) / 4),
    // un produit, beaucoup de sports ?
    versatility: clamp(p.sports.length / 8),
    // le choix de taille est-il un vrai enjeu ?
    sizeCritical: p.sizeGuide ? 1 : p.sizes.length > 4 ? 0.5 : 0,
    // promo avec date de fin dans le futur
    urgency: p.discountEnd && new Date(p.discountEnd) > new Date() ? 1 : 0,
    // données environnementales disponibles
    eco: p.climate ? 1 : 0,
  };
}

export const ARCHETYPES = {
  flash: {
    key: 'flash',
    label: 'Essentiel malin',
    pitch: "Petit prix, gros volume d'avis : on rassure vite et on fait acheter en 2 clics.",
  },
  expert: {
    key: 'expert',
    label: 'Investissement technique',
    pitch: 'Achat réfléchi : on explique, on rassure, on aide à choisir la bonne taille.',
  },
  balanced: {
    key: 'balanced',
    label: 'Équilibré',
    pitch: "Ni impulsif ni expert : l'essentiel d'abord, le détail à la demande.",
  },
};

export function classify(m) {
  const techScore = m.commitment * 0.6 + m.complexity * 0.4;
  if (techScore > 0.6) return ARCHETYPES.expert;
  if (techScore < 0.35) return ARCHETYPES.flash;
  return ARCHETYPES.balanced;
}

// Ordre des modules : chaque module a un score de pertinence calculé
// à partir des signaux. Ceux sans données sont écartés.
export function planModules(p, m, archetype, mode) {
  const expertMode = mode === 'expert';
  const candidates = [
    { id: 'promo', score: m.urgency * 0.95, when: !!p.discountEnd },
    { id: 'benefits', score: 0.8, when: p.benefits.length > 0 },
    { id: 'pack', score: m.commitment < 0.3 && p.quantity > 1 ? 0.85 : 0, when: p.quantity > 1 },
    { id: 'sports', score: m.versatility * 0.8, when: p.sports.length > 1 },
    { id: 'reviews', score: 0.4 + m.socialProof * 0.5 - m.commitment * 0.2, when: p.reviews.count > 0 },
    { id: 'size', score: m.sizeCritical * 0.9, when: !!p.sizeGuide },
    { id: 'specs', score: m.complexity * (expertMode ? 1 : 0.6), when: p.functionalities.length > 1 || expertMode },
    { id: 'box', score: 0.5, when: !!p.boxContents },
    { id: 'warranty', score: 0.3 + m.commitment * 0.4, when: !!p.warranty.years },
    { id: 'climate', score: m.eco * 0.55, when: !!p.climate },
    { id: 'care', score: expertMode ? 0.4 : 0.2, when: p.care.length > 0 },
  ];
  return candidates
    .filter((c) => c.when && c.score > 0.1)
    .sort((a, b) => b.score - a.score)
    .map((c) => c.id);
}

export function profile(p, mode = 'auto') {
  const metrics = measure(p);
  const archetype = classify(metrics);
  return { metrics, archetype, modules: planModules(p, metrics, archetype, mode) };
}
