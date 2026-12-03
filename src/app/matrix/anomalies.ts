import type { L } from '../data/types';

const t = (fr: string, en: string): L => ({ fr, en });

/* ─────────────────────────────────────────────────────────────────────────────
 * BUG IN THE MATRIX — deliberate anomalies, hidden in the museum on purpose.
 *
 * Story: the Lost Archive was rebuilt by an automatic restorer. It smoothed, copied and
 * "corrected" what it did not understand, and left traces. Visitors are invited to find them.
 *
 * Rules the team set itself:
 *  - no documented fact, date, figure or source of the collection is altered: every anomaly lives in
 *    the interface or in the fiction layer (the Lost Archive story);
 *  - each anomaly can be found by observation alone, with an optional hint;
 *  - the final report gives the true information back, so nobody leaves misinformed.
 * ──────────────────────────────────────────────────────────────────────────── */
export type AnomalyId = 'echo-room' | 'curator' | 'minute' | 'clock' | 'self-source' | 'fragment-2047' | 'logo';

export interface Anomaly {
  id: AnomalyId;
  /** short name shown once found */
  title: L;
  /** where to look (link), shown in the hint and in the report */
  href: string;
  where: L;
  /** a nudge, never the answer */
  hint: L;
  /** what is wrong, and what is true */
  truth: L;
  /** why it is there: the narrative intent */
  intent: L;
}

export const ANOMALIES: Anomaly[] = [
  {
    id: 'echo-room',
    title: t('La salle 6 sur 5', 'Room 6 of 5'),
    href: '#/rooms/environment',
    where: t('Salles : la salle « suivante » après la dernière', 'Rooms: the "next" room after the last one'),
    hint: t('Combien de salles compte le musée ? Comptez-les en marchant, jusqu’au bout du couloir.', 'How many rooms does the museum have? Count them as you walk, to the end of the corridor.'),
    truth: t('Le musée compte 5 salles. Après la salle de l’environnement, le couloir mène à une « salle 06/5 » : une copie de la salle des sciences, photo inversée comme dans un miroir.', 'The museum has 5 rooms. After the environment room, the corridor leads to a "room 06/5": a copy of the science room, its photo flipped as in a mirror.'),
    intent: t('Un déjà-vu : le restaurateur automatique a recopié ce qu’il connaissait déjà au lieu d’admettre que le couloir s’arrêtait.', 'A déjà vu: the automatic restorer copied what it already knew instead of admitting the corridor ended.'),
  },
  {
    id: 'curator',
    title: t('Cinq conservateurs, une seule phrase', 'Five curators, one sentence'),
    href: '#/rooms/health',
    where: t('Le mot du conservateur, en bas de chaque salle', 'The curator’s note, at the bottom of every room'),
    hint: t('Chaque salle a son conservateur. Ont-ils vraiment chacun leur plume ?', 'Each room has its own curator. Does each of them really write in their own voice?'),
    truth: t('Les cinq « mots du conservateur » sont signés par cinq personnes différentes, mais le texte est identique au mot près, et il ne dit rien de précis.', 'The five "curator’s notes" are signed by five different people, but the text is word-for-word identical and says nothing specific.'),
    intent: t('L’uniformité des textes générés : une phrase lisse qui pourrait être partout, à l’opposé des fiches du musée, toutes écrites pour une seule œuvre.', 'The sameness of generated text: a smooth sentence that could be anywhere, unlike the museum’s entries, each written for one work.'),
  },
  {
    id: 'minute',
    title: t('La minute de 61 secondes', 'The 61-second minute'),
    href: '#/tours/1',
    where: t('Visites guidées : la visite d’1 minute', 'Guided tours: the 1-minute tour'),
    hint: t('Une minute, c’est combien de secondes, déjà ? Lancez la visite la plus courte et regardez le compteur.', 'How many seconds are in a minute again? Start the shortest tour and watch the counter.'),
    truth: t('La visite « 1 min » compte 3 étapes de 20 s, soit 60 s. Son compteur démarre pourtant à 61 s.', 'The "1 min" tour has 3 stops of 20 s, so 60 s. Its counter still starts at 61 s.'),
    intent: t('Le temps du musée n’est pas tout à fait le nôtre : une seconde de trop, comme un saut dans l’enregistrement.', 'Museum time is not quite ours: one second too many, like a skip in a recording.'),
  },
  {
    id: 'clock',
    title: t('L’horloge qui recule', 'The clock that runs backwards'),
    href: '#/',
    where: t('Pied de page, sur toutes les pages', 'Footer, on every page'),
    hint: t('Le musée affiche son heure. Regardez-la… longtemps.', 'The museum shows its time. Watch it… for a while.'),
    truth: t('« L’heure du musée » démarre à l’heure réelle, puis recule d’une seconde à chaque seconde.', '"Museum time" starts at the real time, then goes back one second every second.'),
    intent: t('Un musée qui voyage de 2046 vers 2026 : son horloge remonte le temps, littéralement.', 'A museum travelling from 2046 back to 2026: its clock literally runs back in time.'),
  },
  {
    id: 'self-source',
    title: t('La source qui se cite elle-même', 'The source that cites itself'),
    href: '#/method',
    where: t('Méthode & sources : « Les sources »', 'Method & sources: "Sources"'),
    hint: t('Qui vérifie les vérificateurs ? Lisez la méthode jusqu’au bout des sources.', 'Who checks the checkers? Read the method to the end of the sources.'),
    truth: t('La méthode affirme que le musée a été vérifié par… HUMANITY 2046 lui-même, « consulté le 3 décembre 2046 ». Une source circulaire, datée du futur. Les 46 vraies sources, elles, sont toutes externes.', 'The method claims the museum was checked by… HUMANITY 2046 itself, "accessed on 3 December 2046". A circular source, dated in the future. The 46 real sources are all external.'),
    intent: t('Le piège de l’information qui ne renvoie qu’à elle-même : exactement ce que le reste du musée refuse.', 'The trap of information that only points back to itself: exactly what the rest of the museum refuses to do.'),
  },
  {
    id: 'fragment-2047',
    title: t('Le fragment de 2047', 'The 2047 fragment'),
    href: '#/',
    where: t('Accueil : écran final de The Lost Archive', 'Home: final screen of The Lost Archive'),
    hint: t('Le musée s’arrête en 2046. Vraiment tout ? Restaurez toute l’archive pour le savoir.', 'The museum stops in 2046. Does everything? Restore the whole archive to find out.'),
    truth: t('L’archive compte 29 fragments, de 2007 à 2045. Une fois restaurée, son résumé mentionne pourtant un fragment 30/29, daté de 2047 : hors des bornes du musée.', 'The archive holds 29 fragments, from 2007 to 2045. Once restored, its summary still mentions a fragment 30/29, dated 2047: outside the museum’s bounds.'),
    intent: t('Un souvenir qui vient d’après la fin : le récit laisse une porte ouverte, sans jamais le présenter comme un fait.', 'A memory from after the end: the story leaves a door open, without ever presenting it as a fact.'),
  },
  {
    id: 'logo',
    title: t('Le logo dans le miroir', 'The mirrored logo'),
    href: '#/',
    where: t('En-tête et pied de page', 'Header and footer'),
    hint: t('Le musée signe deux fois chaque page, en haut et en bas. Les deux signatures sont-elles identiques ?', 'The museum signs every page twice, at the top and at the bottom. Are both signatures the same?'),
    truth: t('Dans le logo du haut, le point ambre (2026) est en bas à droite ; dans celui du bas, il est en bas à gauche et l’anneau tourne dans l’autre sens.', 'In the top logo, the amber dot (2026) is at the bottom right; in the bottom one it is at the bottom left and the ring turns the other way.'),
    intent: t('Une identité visuelle qui ne se ressemble plus d’un bout à l’autre de la page : un reflet qui n’obéit pas.', 'A visual identity that no longer matches from one end of the page to the other: a reflection that does not obey.'),
  },
];

export const ANOMALY_BY_ID = Object.fromEntries(ANOMALIES.map((a) => [a.id, a])) as Record<AnomalyId, Anomaly>;

/** Interface text of the investigation. */
export const MX = {
  claim: t('Ce musée ne contient aucune erreur.', 'This museum contains no errors.'),
  claimMore: t('Si vous pensez en avoir vu une, ouvrez une enquête.', 'If you think you have seen one, open an investigation.'),
  open: t('Ouvrir une enquête', 'Open an investigation'),
  report: t('Signaler une anomalie', 'Report an anomaly'),
  notebook: t('Carnet d’enquête', 'Investigation notebook'),
  count: t('{n}/{m} anomalies', '{n}/{m} anomalies'),
  intro: t('Le musée a été restauré par une machine. Elle a laissé des traces : des choses qui ne collent pas. Mode enquête actif : touchez ou activez (Entrée) ce qui vous semble anormal.', 'The museum was restored by a machine. It left traces: things that do not add up. Investigation mode is on: tap or activate (Enter) whatever seems wrong.'),
  paused: t('Enquête en pause : les anomalies ne réagissent plus.', 'Investigation paused: anomalies no longer react.'),
  unknown: t('Anomalie non trouvée', 'Anomaly not found'),
  hint: t('Un indice', 'A hint'),
  noHint: t('Plus d’indice : vous avez tout ce qu’il faut.', 'No more hints: you have everything you need.'),
  look: t('Aller voir', 'Go and look'),
  pause: t('Mettre en pause', 'Pause'),
  resume: t('Reprendre l’enquête', 'Resume'),
  reveal: t('Tout révéler', 'Reveal everything'),
  revealConfirm: t('Voir toutes les réponses ? L’enquête sera terminée.', 'See every answer? The investigation will end.'),
  restart: t('Recommencer l’enquête', 'Restart the investigation'),
  close: t('Fermer', 'Close'),
  found: t('Anomalie trouvée : {a} ({n}/{m})', 'Anomaly found: {a} ({n}/{m})'),
  already: t('Déjà dans votre carnet : {a}', 'Already in your notebook: {a}'),
  reportTitle: t('Rapport du restaurateur', 'The restorer’s report'),
  reportIntro: t('Voici toutes les anomalies laissées dans le musée, avec ce qui est vrai. Aucune œuvre, date ou source de la collection n’a été modifiée.', 'Here is every anomaly left in the museum, with what is true. No work, date or source of the collection was changed.'),
  reportWon: t('Vous avez tout trouvé, avec {h} indice(s). L’archive vous remercie.', 'You found everything, with {h} hint(s). The archive thanks you.'),
  whereL: t('Où', 'Where'),
  truthL: t('Ce qui cloche, et ce qui est vrai', 'What is wrong, and what is true'),
  intentL: t('Pourquoi', 'Why'),
  clock: t('Heure du musée', 'Museum time'),
  curatorH: t('Le mot du conservateur', 'The curator’s note'),
  curatorText: t('Ici, chaque avancée raconte une histoire unique d’innovation, de collaboration et d’espoir, et nous invite à imaginer ensemble un avenir meilleur pour tous.', 'Here, every breakthrough tells a unique story of innovation, collaboration and hope, and invites us to imagine together a better future for all.'),
  selfSource: t('Contrôle final : ce musée a été vérifié par HUMANITY 2046 (HUMANITY 2046, 2046), consulté le 3 décembre 2046.', 'Final check: this museum was verified by HUMANITY 2046 (HUMANITY 2046, 2046), accessed on 3 December 2046.'),
  ghost: t('Fragment 30/29 · 2047 — « Le musée ferme ses portes. » Origine inconnue.', 'Fragment 30/29 · 2047 — "The museum closes its doors." Origin unknown.'),
};

/** Curators of the five rooms: five names, one sentence (anomaly "curator"). */
export const CURATORS: Record<string, string> = {
  science: 'Inès Morel',
  health: 'Samuel Okafor',
  space: 'Léa Fontaine',
  technology: 'Yuki Tanaka',
  environment: 'Hugo Marchand',
};

/** The hidden sixth room (anomaly "echo-room"). */
export const ECHO_ROOM = 'echo';
