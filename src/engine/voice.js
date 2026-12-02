// Discours : mêmes données, ton différent selon l'archétype et le mode lecteur.
// Point d'extension : remplacer ces gabarits par un appel LLM (voir README).

const fmt = (n, cur = 'EUR') =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: cur, maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
export const price = fmt;

const firstSentence = (s = '') => s.split(/(?<=[.?!])\s|\n/)[0].trim();
const cap = (s = '') => s.charAt(0).toUpperCase() + s.slice(1);

export function voice(p, archetype, mode) {
  const beginner = mode === 'debutant';
  const sportsList = p.sports.slice(0, 3).join(', ');
  const extra = p.sports.length - 3;

  if (archetype.key === 'flash') {
    const unit = p.quantity > 1 ? fmt(p.price / p.quantity, p.currency) : null;
    return {
      kicker: `${cap(p.nature)} · ${p.brand}`,
      headline: p.quantity > 1
        ? `${p.quantity} paires. ${fmt(p.price, p.currency)}. Zéro prise de tête.`
        : `${fmt(p.price, p.currency)}. Et c'est réglé.`,
      sub: beginner
        ? `Pensée pour ${p.designedFor?.replace(/\.$/, '')}. Vous enfilez, vous jouez.`
        : `${p.benefits.map((b) => b.label).join(' · ')}.`,
      cta: 'Ajouter en 1 clic',
      unitNote: unit ? `soit ${unit} la paire` : null,
      sportsTitle: extra > 0 ? `Une seule ${p.nature?.replace(/s$/, '')} pour ${p.sports.length} sports` : `Pour le ${sportsList}`,
      reviewsTitle: `${p.reviews.count.toLocaleString('fr-FR')} sportifs l'ont déjà adoptée`,
    };
  }

  if (archetype.key === 'expert') {
    return {
      kicker: `${p.brand} · ${cap(p.nature)}`,
      headline: firstSentence(p.catchline) || p.name,
      sub: beginner
        ? `${p.designedFor} On vous guide pas à pas : taille, équipement, entretien.`
        : p.catchline.split('\n').slice(1).join(' ') || p.designedFor,
      cta: 'Configurer mon vélo',
      unitNote: p.stores ? `Disponible dans ${p.stores} magasins · essai possible` : null,
      sportsTitle: `Terrain de jeu : ${sportsList}`,
      reviewsTitle: `${p.reviews.count} avis vérifiés de pratiquants`,
    };
  }

  return {
    kicker: `${cap(p.nature)} · ${p.brand}`,
    headline: p.name,
    sub: firstSentence(p.catchline) || p.designedFor,
    cta: 'Ajouter au panier',
    unitNote: null,
    sportsTitle: `Idéal pour ${sportsList}`,
    reviewsTitle: `${p.reviews.count} avis clients`,
  };
}
