import type { L } from './types';

const t = (fr: string, en: string): L => ({ fr, en });

/* ─────────────────────────────────────────────────────────────────────────────
 * THE THREAD OF HUMANITY
 * Each work is placed on one or two "strands" of human impact. This is an editorial
 * classification by the museum team (shown as such on the site), not a causal claim.
 * ──────────────────────────────────────────────────────────────────────────── */
export type StrandId = 'health' | 'knowledge' | 'technology' | 'environment' | 'communication' | 'exploration' | 'society';

export interface Strand { id: StrandId; name: L; short: L; icon: string }

export const STRANDS: Strand[] = [
  { id: 'health', name: t('Santé', 'Health'), short: t('Santé', 'Health'), icon: 'HeartPulse' },
  { id: 'knowledge', name: t('Science & connaissance', 'Science & knowledge'), short: t('Science', 'Science'), icon: 'Atom' },
  { id: 'technology', name: t('Technologie', 'Technology'), short: t('Technologie', 'Technology'), icon: 'Cpu' },
  { id: 'environment', name: t('Environnement', 'Environment'), short: t('Environnement', 'Environment'), icon: 'Leaf' },
  { id: 'communication', name: t('Communication', 'Communication'), short: t('Communication', 'Communication'), icon: 'MessagesSquare' },
  { id: 'exploration', name: t('Exploration', 'Exploration'), short: t('Exploration', 'Exploration'), icon: 'Compass' },
  { id: 'society', name: t('Société & culture', 'Society & culture'), short: t('Société', 'Society'), icon: 'Users' },
];
export const STRAND: Record<StrandId, Strand> = Object.fromEntries(STRANDS.map((s) => [s.id, s])) as Record<StrandId, Strand>;

/** First strand = the lane the work sits on in the Thread; the second (optional) is used for filtering. */
export const STRANDS_OF: Record<string, StrandId[]> = {
  iphone: ['communication', 'technology'],
  mpesa: ['society', 'communication'],
  'deep-learning': ['technology', 'knowledge'],
  alphafold: ['knowledge', 'health'],
  crispr: ['health', 'knowledge'],
  mrna: ['health'],
  'car-t': ['health'],
  'malaria-vaccine': ['health', 'society'],
  'digital-bridge': ['health', 'technology'],
  casgevy: ['health'],
  higgs: ['knowledge'],
  'gravitational-waves': ['knowledge', 'exploration'],
  'black-hole-image': ['knowledge', 'exploration'],
  ingenuity: ['exploration', 'technology'],
  webb: ['exploration', 'knowledge'],
  dart: ['exploration', 'society'],
  'chandrayaan-3': ['exploration'],
  'artemis-ii': ['exploration'],
  perovskite: ['environment', 'technology'],
  'paris-agreement': ['environment', 'society'],
  'fusion-ignition': ['environment', 'knowledge'],
  'speech-translation': ['communication', 'technology'],
  'cancer-blood-test': ['health'],
  'air-water': ['environment', 'society'],
  'plastic-enzymes': ['environment'],
  'moon-station': ['exploration'],
  'bioprinted-kidney': ['health'],
  'thought-to-text': ['communication', 'health'],
  'fusion-plant': ['environment'],
};

/* ─────────────────────────────────────────────────────────────────────────────
 * CITED LINKS — a link exists only where a work's own text names the other one.
 * `cite` points to that text and `needle` is the words that must appear in it
 * (checked by `npm test`), so no relationship is invented.
 * ──────────────────────────────────────────────────────────────────────────── */
export interface Link {
  from: string;
  to: string;
  cite: { id: string; field: 'what' | 'impact' | 'basis'; needle: L };
  label: L;
}

export const LINKS: Link[] = [
  {
    from: 'crispr', to: 'casgevy',
    cite: { id: 'casgevy', field: 'what', needle: t('ciseaux CRISPR', 'CRISPR scissors') },
    label: t('Casgevy est le premier traitement autorisé fondé sur CRISPR.', 'Casgevy is the first approved treatment based on CRISPR.'),
  },
  {
    from: 'fusion-ignition', to: 'fusion-plant',
    cite: { id: 'fusion-plant', field: 'basis', needle: t('L\'ignition a été obtenue en 2022', 'Ignition was achieved in 2022') },
    label: t('Le scénario de centrale part de l’ignition de 2022.', 'The power-plant scenario starts from the 2022 ignition.'),
  },
  {
    from: 'chandrayaan-3', to: 'moon-station',
    cite: { id: 'moon-station', field: 'basis', needle: t('Chandrayaan-3', 'Chandrayaan-3') },
    label: t('La station imaginée s’appuie sur l’alunissage près du pôle Sud.', 'The imagined station builds on the landing near the south pole.'),
  },
  {
    from: 'artemis-ii', to: 'moon-station',
    cite: { id: 'moon-station', field: 'basis', needle: t('Artemis II', 'Artemis II') },
    label: t('Artemis II a ramené des humains autour de la Lune en 2026.', 'Artemis II took humans back around the Moon in 2026.'),
  },
];
