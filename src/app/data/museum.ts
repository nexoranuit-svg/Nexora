import type { L } from './types';
import type { StrandId } from './thread';
import { LINKS, STRANDS_OF } from './thread';
import { SORTED } from './exhibits';

const t = (fr: string, en: string): L => ({ fr, en });

/* ─────────────────────────────────────────────────────────────────────────────
 * THE LOST ARCHIVE — the museum's framing story. It is FICTION and always shown as such ("récit");
 * the entries it points to keep their own status (documented fact or imagined scenario).
 * ──────────────────────────────────────────────────────────────────────────── */
export const ARCHIVE = {
  label: t('Récit', 'Story'),
  title: t('The Lost Archive', 'The Lost Archive'),
  lines: [
    t('2046. Des visiteurs reviennent en 2026 avec des souvenirs du futur.', '2046. Visitors travel back to 2026 with memories of the future.'),
    t('Mais ces souvenirs s’effacent. Il ne reste que des fragments.', 'But those memories are fading. Only fragments remain.'),
    t('Leur mission : les sauver, les vérifier, et les transmettre pour inspirer l’humanité.', 'Their mission: save them, check them, and pass them on to inspire humanity.'),
  ],
  note: t(
    'Ce récit est une fiction qui sert de fil conducteur. Les fragments d’avant 2027 renvoient à des faits documentés et sourcés ; ceux d’après 2026 sont des scénarios imaginés.',
    'This story is a fiction that guides the visit. Fragments from before 2027 lead to documented, sourced facts; those after 2026 are imagined scenarios.',
  ),
  howTo: t('Touchez un fragment pour le sauver avant qu’il ne s’efface.', 'Touch a fragment to save it before it fades.'),
  saved: t('{n} fragment(s) sauvé(s) sur {m}', '{n} of {m} fragment(s) saved'),
  saveAll: t('Sauver tous les fragments', 'Save every fragment'),
  verified: t('Vérifié par des sources', 'Checked against sources'),
  uncertain: t('Souvenir incertain — scénario', 'Uncertain memory — scenario'),
  done: t('Archive restaurée. À vous de la transmettre.', 'Archive restored. Now it is yours to pass on.'),
  facts: t('Faits vérifiés', 'Checked facts'),
  scenarios: t('Souvenirs incertains (scénarios)', 'Uncertain memories (scenarios)'),
  rooms: t('Salles restaurées', 'Rooms restored'),
  roomDone: t('{r} : salle restaurée', '{r}: room restored'),
  visitRoom: t('Visiter la salle', 'Visit the room'),
  skip: t('Passer le récit', 'Skip the story'),
  saveRest: t('Restaurer les fragments restants', 'Restore the remaining fragments'),
  summaryTitle: t('Ce que vous avez sauvé', 'What you saved'),
  summaryFacts: t('{n} faits documentés, de {a} à {b}, appuyés par {s} sources.', '{n} documented facts, from {a} to {b}, backed by {s} sources.'),
  summaryScenarios: t('{n} souvenirs incertains, de {a} à {b} : des hypothèses, pas des faits.', '{n} uncertain memories, from {a} to {b}: hypotheses, not facts.'),
  summaryNext: t('Où aller maintenant ?', 'Where next?'),
  review: t('Revoir les fragments', 'See the fragments again'),
  restart: t('Recommencer', 'Start again'),
};

/* ─────────────────────────────────────────────────────────────────────────────
 * MUSEUM ROOMS — five rooms built from the editorial impact threads (src/app/data/thread.ts).
 * An entry is in a room when one of its threads belongs to that room.
 * ──────────────────────────────────────────────────────────────────────────── */
export interface Room { id: string; strands: StrandId[]; name: L; intro: L; cover: string }
export const ROOMS: Room[] = [
  { id: 'science', strands: ['knowledge'], cover: 'black-hole-image', name: t('Salle des sciences', 'Science room'),
    intro: t('Des découvertes qui ont changé ce que nous savons de la matière, du vivant et de l’Univers.', 'Discoveries that changed what we know about matter, life and the Universe.') },
  { id: 'health', strands: ['health'], cover: 'mrna', name: t('Salle de la santé', 'Health room'),
    intro: t('Soigner, prévenir, réparer : des traitements et des vaccins nouveaux, puis des scénarios pour demain.', 'Healing, preventing, repairing: new treatments and vaccines, then scenarios for tomorrow.') },
  { id: 'space', strands: ['exploration'], cover: 'artemis-ii', name: t('Salle de l’espace', 'Space room'),
    intro: t('Des machines et des équipages qui vont toujours plus loin : de Mars à la Lune, jusqu’aux scénarios de 2040.', 'Machines and crews going ever further: from Mars to the Moon, up to the scenarios of 2040.') },
  { id: 'technology', strands: ['technology', 'communication'], cover: 'iphone', name: t('Salle des technologies', 'Technology room'),
    intro: t('Des outils qui ont changé notre façon de communiquer, de payer, de calculer et de nous comprendre.', 'Tools that changed how we communicate, pay, compute and understand each other.') },
  { id: 'environment', strands: ['environment'], cover: 'perovskite', name: t('Salle de l’environnement', 'Environment room'),
    intro: t('Énergie, climat, eau et déchets : des engagements, des percées et des pistes pour une planète vivable.', 'Energy, climate, water and waste: commitments, breakthroughs and paths to a liveable planet.') },
];

/* ─────────────────────────────────────────────────────────────────────────────
 * UNUSUAL COLLECTIONS — editorial groupings. Each angle is taken from the entries' own texts.
 * ──────────────────────────────────────────────────────────────────────────── */
export interface Collection { id: string; name: L; angle: L; ids: string[] }
export const COLLECTIONS: Collection[] = [
  { id: 'invisible', name: t('Voir l’invisible', 'Seeing the invisible'),
    angle: t('Une particule, une vibration de l’espace-temps, l’ombre d’un trou noir, une lumière infrarouge, la forme d’une protéine : rien de tout cela ne se voit à l’œil nu.', 'A particle, a ripple in space-time, the shadow of a black hole, infrared light, the shape of a protein: none of it can be seen with the naked eye.'),
    ids: ['higgs', 'gravitational-waves', 'black-hole-image', 'webb', 'alphafold'] },
  { id: 'tiny', name: t('Minuscules et décisifs', 'Tiny and decisive'),
    angle: t('Des ciseaux pour l’ADN, des cellules reprogrammées, un ARN messager, des vaccins : la médecine se joue à l’échelle des molécules et des cellules.', 'Scissors for DNA, reprogrammed cells, messenger RNA, vaccines: medicine now works at the scale of molecules and cells.'),
    ids: ['crispr', 'car-t', 'mrna', 'malaria-vaccine', 'casgevy'] },
  { id: 'far', name: t('Des machines très loin de nous', 'Machines far from home'),
    angle: t('Un hélicoptère sur Mars, un télescope à 1,5 million de km, une sonde qui percute un astéroïde, un robot près du pôle Sud lunaire : sans personne à bord.', 'A helicopter on Mars, a telescope 1.5 million km away, a probe that strikes an asteroid, a rover near the lunar south pole: with nobody on board.'),
    ids: ['ingenuity', 'webb', 'dart', 'chandrayaan-3'] },
  { id: 'sun', name: t('Apprendre du Soleil', 'Learning from the Sun'),
    angle: t('Capter sa lumière, reproduire la fusion qui se produit en son cœur, utiliser sa chaleur pour tirer de l’eau de l’air.', 'Capturing its light, recreating the fusion at its core, using its heat to draw water from the air.'),
    ids: ['perovskite', 'fusion-ignition', 'air-water', 'fusion-plant'] },
  { id: 'pocket', name: t('Dans la poche', 'In your pocket'),
    angle: t('Un téléphone tactile, de l’argent envoyé par SMS, puis — en scénario — un écouteur qui traduit.', 'A touchscreen phone, money sent by text message, then — as a scenario — an earpiece that translates.'),
    ids: ['iphone', 'mpesa', 'speech-translation'] },
  { id: 'echoes', name: t('Une idée, deux époques', 'One idea, two times'),
    angle: t('Des paires où le texte d’une entrée cite l’autre : une découverte et ce qu’elle a permis, ou ce qu’elle pourrait permettre.', 'Pairs where one entry’s text names the other: a discovery and what it enabled, or what it might enable.'),
    ids: [...new Set(LINKS.flatMap((l) => [l.from, l.to]))] },
];

/* ─────────────────────────────────────────────────────────────────────────────
 * GUIDED TOURS — 1, 3, 5 or 7 minutes. Chronological, ending with imagined scenarios.
 * ──────────────────────────────────────────────────────────────────────────── */
export interface Tour { minutes: 1 | 3 | 5 | 7; name: L; intro: L; stepSec: number; ids: string[] }
export const TOURS: Tour[] = [
  { minutes: 1, stepSec: 20, name: t('L’essentiel', 'The essentials'),
    intro: t('Trois étapes : un exploit réel, une mission accomplie en 2026, un futur possible.', 'Three stops: a real feat, a mission completed in 2026, a possible future.'),
    ids: ['chandrayaan-3', 'artemis-ii', 'moon-station'] },
  { minutes: 3, stepSec: 30, name: t('Les grands tournants', 'The turning points'),
    intro: t('Six étapes, de la physique à la médecine, jusqu’à un scénario de santé.', 'Six stops, from physics to medicine, up to a health scenario.'),
    ids: ['higgs', 'crispr', 'mrna', 'webb', 'artemis-ii', 'cancer-blood-test'] },
  { minutes: 5, stepSec: 30, name: t('Le tour du musée', 'Around the museum'),
    intro: t('Dix étapes à travers toutes les salles.', 'Ten stops through every room.'),
    ids: ['iphone', 'mpesa', 'crispr', 'paris-agreement', 'black-hole-image', 'mrna', 'webb', 'fusion-ignition', 'artemis-ii', 'air-water'] },
  { minutes: 7, stepSec: 30, name: t('La grande visite', 'The grand tour'),
    intro: t('Quatorze étapes, de 2007 à 2045.', 'Fourteen stops, from 2007 to 2045.'),
    ids: ['iphone', 'mpesa', 'perovskite', 'deep-learning', 'crispr', 'higgs', 'gravitational-waves', 'mrna', 'ingenuity', 'dart', 'casgevy', 'artemis-ii', 'plastic-enzymes', 'fusion-plant'] },
];

/** Entries of a room, in chronological order. */
export function roomEntries(r: Room) {
  return SORTED.filter((e) => (STRANDS_OF[e.id] ?? []).some((s) => r.strands.includes(s)));
}
export const ROOM_BY_ID: Record<string, Room> = Object.fromEntries(ROOMS.map((r) => [r.id, r]));

/* ─────────────────────────────────────────────────────────────────────────────
 * MEMORY MAP — the connections of one entry, from the project's own data only:
 *  - cited: the text of one entry names the other (LINKS, checked by npm test);
 *  - editorial: the two entries share an impact thread (an editorial classification, not a cause).
 * No other relationship is drawn.
 * ──────────────────────────────────────────────────────────────────────────── */
export interface Relation { id: string; kind: 'cited' | 'editorial'; strands: StrandId[]; link?: (typeof LINKS)[number] }
export function relations(id: string, perSide = 3): { before: Relation[]; after: Relation[] } {
  const pos = (x: string) => SORTED.findIndex((e) => e.id === x);
  const me = pos(id);
  const mine = STRANDS_OF[id] ?? [];
  const cited: Relation[] = LINKS.filter((l) => l.from === id || l.to === id)
    .map((l) => ({ id: l.from === id ? l.to : l.from, kind: 'cited' as const, strands: (STRANDS_OF[l.from === id ? l.to : l.from] ?? []).filter((s) => mine.includes(s)), link: l }));
  const editorial: Relation[] = SORTED.filter((e) => e.id !== id && !cited.some((c) => c.id === e.id))
    .map((e) => ({ id: e.id, kind: 'editorial' as const, strands: (STRANDS_OF[e.id] ?? []).filter((s) => mine.includes(s)) }))
    .filter((r) => r.strands.length > 0);
  const side = (before: boolean) => {
    const keep = (r: Relation) => (before ? pos(r.id) < me : pos(r.id) > me);
    const near = editorial.filter(keep).sort((a, b) => Math.abs(pos(a.id) - me) - Math.abs(pos(b.id) - me)).slice(0, perSide);
    return [...cited.filter(keep), ...near].sort((a, b) => pos(a.id) - pos(b.id));
  };
  return { before: side(true), after: side(false) };
}
