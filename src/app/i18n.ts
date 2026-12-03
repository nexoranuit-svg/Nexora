import type { L, Lang } from './data/types';

export const LANGS: { id: Lang; label: string; name: string }[] = [
  { id: 'fr', label: 'FR', name: 'Français' },
  { id: 'en', label: 'EN', name: 'English' },
];

/** Interface strings. Every key must exist in the two languages (checked by `npm test`). */
export const UI = {
  skip: { fr: 'Aller au contenu', en: 'Skip to content' },
  brandSub: { fr: 'Musée des réussites humaines', en: 'Museum of human achievements' },
  navHome: { fr: 'Accueil', en: 'Home' },
  navExplore: { fr: 'Explorer', en: 'Explore' },
  navMethod: { fr: 'Méthode & sources', en: 'Method & sources' },
  langLabel: { fr: 'Langue', en: 'Language' },

  heroKicker: { fr: 'Musée numérique · 2006 — 2046', en: 'Digital museum · 2006 — 2046' },
  heroTitle: { fr: '40 ans de réussites humaines, de 2006 à 2046', en: '40 years of human achievements, from 2006 to 2046' },
  heroText: {
    fr: 'Nous sommes en 2046. Ce musée rassemble ce que l’humanité a réellement accompli depuis 2006 — avec ses sources — et ce qu’elle pourrait accomplir d’ici 2046, présenté comme des scénarios, jamais comme des faits.',
    en: 'It is 2046. This museum gathers what humanity has really achieved since 2006 — with its sources — and what it might achieve by 2046, shown as scenarios, never as facts.',
  },
  ctaExplore: { fr: 'Explorer les {n} œuvres', en: 'Explore the {n} works' },

  eraPast: { fr: 'Réalisé', en: 'Achieved' },
  eraPresent: { fr: '2026 · actualité', en: '2026 · now' },
  eraFuture: { fr: 'Scénario', en: 'Scenario' },
  eraPastLong: { fr: 'Réalisé et documenté (2006–2025)', en: 'Achieved and documented (2006–2025)' },
  eraPresentLong: { fr: 'Aujourd’hui : 2026, documenté', en: 'Today: 2026, documented' },
  eraFutureLong: { fr: 'Scénarios imaginés (2027–2046) — pas des faits', en: 'Imagined scenarios (2027–2046) — not facts' },
  legendTitle: { fr: 'Comment lire le musée', en: 'How to read the museum' },
  legendPast: {
    fr: 'Chaque œuvre réalisée cite des sources officielles ou scientifiques.',
    en: 'Every achieved work cites official or scientific sources.',
  },
  legendFuture: {
    fr: 'Les scénarios sont des projections : leurs sources décrivent la science actuelle, pas une preuve que cela arrivera.',
    en: 'Scenarios are projections: their sources describe today’s science, not proof that it will happen.',
  },

  journeyTitle: { fr: 'Le voyage de l’humanité en 60 secondes', en: 'Humanity’s journey in 60 seconds' },
  journeyIntro: {
    fr: 'Trois étapes : un exploit réel, une mission accomplie en 2026, puis un futur possible.',
    en: 'Three stops: a real feat, a mission completed in 2026, then a possible future.',
  },
  journeyPrev: { fr: 'Étape précédente', en: 'Previous stop' },
  journeyNext: { fr: 'Étape suivante', en: 'Next stop' },
  journeyPause: { fr: 'Pause', en: 'Pause' },
  journeyPlay: { fr: 'Lecture', en: 'Play' },
  journeySkip: { fr: 'Passer le voyage', en: 'Skip the journey' },
  journeyOpen: { fr: 'Voir l’œuvre complète', en: 'See the full work' },
  journeyEndTitle: { fr: 'Et vous ?', en: 'And you?' },
  journeyEndQ: {
    fr: 'Quelle réussite aimeriez-vous voir dans ce musée en 2046 ?',
    en: 'Which achievement would you like to see in this museum in 2046?',
  },
  journeyRestart: { fr: 'Recommencer', en: 'Restart' },

  worksOne: { fr: '1 œuvre', en: '1 work' },
  worksCount: { fr: '{n} œuvres', en: '{n} works' },
  seeAll: { fr: 'Tout voir', en: 'See all' },

  fPrivacy: {
    fr: 'N’indiquez aucune donnée personnelle (adresse, téléphone…). Aucun compte n’est nécessaire.',
    en: 'Do not include personal data (address, phone…). No account is needed.',
  },
  fSend: { fr: 'Envoyer pour relecture', en: 'Send for review' },
  fSending: { fr: 'Envoi…', en: 'Sending…' },
  fError: {
    fr: 'L’envoi a échoué. Vérifiez votre connexion et réessayez.',
    en: 'Sending failed. Check your connection and try again.',
  },
  fWait: { fr: 'Merci de patienter une minute avant un nouvel envoi.', en: 'Please wait a minute before sending again.' },
  approvedNone: { fr: 'Aucune idée validée pour l’instant.', en: 'No approved ideas yet.' },
  approvedError: { fr: 'Les idées n’ont pas pu être chargées.', en: 'Ideas could not be loaded.' },
  approvedBy: { fr: 'par {name}', en: 'by {name}' },
  loading: { fr: 'Chargement…', en: 'Loading…' },

  exploreTitle: { fr: 'Explorer la collection', en: 'Explore the collection' },
  searchLabel: { fr: 'Rechercher une œuvre', en: 'Search for a work' },
  searchPh: { fr: 'ex. vaccin, Lune, IA…', en: 'e.g. vaccine, Moon, AI…' },
  filterEra: { fr: 'Période', en: 'Period' },
  filterTheme: { fr: 'Thème', en: 'Theme' },
  all: { fr: 'Tout', en: 'All' },
  results: { fr: '{n} résultat(s)', en: '{n} result(s)' },
  noResults: { fr: 'Aucune œuvre ne correspond. Essayez un autre mot.', en: 'No work matches. Try another word.' },
  reset: { fr: 'Effacer les filtres', en: 'Clear filters' },

  back: { fr: 'Retour à la collection', en: 'Back to the collection' },
  qWhat: { fr: 'Que s’est-il passé ?', en: 'What happened?' },
  qWhatFuture: { fr: 'Ce que nous imaginons', en: 'What we imagine' },
  qHow: { fr: 'Comment ça marche ?', en: 'How does it work?' },
  qWhy: { fr: 'Pourquoi c’est important ?', en: 'Why does it matter?' },
  qImpact: { fr: 'Effet sur les gens', en: 'Effect on people' },
  qImpactFuture: { fr: 'Effet possible sur les gens', en: 'Possible effect on people' },
  qLimits: { fr: 'Limites et défis', en: 'Limits and challenges' },
  qBasis: { fr: 'Ce qui existe déjà aujourd’hui', en: 'What already exists today' },
  qSources: { fr: 'Sources', en: 'Sources' },
  humanQ: { fr: 'Question humaine', en: 'Human question' },
  scenarioBanner: {
    fr: 'Scénario imaginé — ceci n’est pas arrivé. Les sources ci-dessous décrivent la science actuelle ; elles ne prouvent pas que cette invention verra le jour.',
    en: 'Imagined scenario — this has not happened. The sources below describe current science; they do not prove that this invention will happen.',
  },
  maturity: { fr: 'Maturité scientifique : {n}/5', en: 'Scientific maturity: {n}/5' },
  srcAuthor: { fr: 'Auteur(s)', en: 'Author(s)' },
  srcNoAuthor: { fr: 'Auteur non précisé', en: 'Author not stated' },
  srcPublisher: { fr: 'Éditeur', en: 'Publisher' },
  kindInstitution: { fr: 'Source institutionnelle', en: 'Institutional source' },
  kindPaper: { fr: 'Article scientifique évalué par des pairs', en: 'Peer-reviewed paper' },
  kindSecondary: { fr: 'Source secondaire', en: 'Secondary source' },
  srcLangNote: {
    fr: 'Les sources sont citées dans leur langue d’origine (souvent l’anglais).',
    en: 'Sources are cited in their original language.',
  },
  opensNew: { fr: '(nouvel onglet)', en: '(new tab)' },
  prevWork: { fr: 'Œuvre précédente', en: 'Previous work' },
  nextWork: { fr: 'Œuvre suivante', en: 'Next work' },
  artAlt: { fr: 'Illustration originale : {t}', en: 'Original illustration: {t}' },
  notFound: { fr: 'Cette page n’existe pas.', en: 'This page does not exist.' },

  ctaPortal: { fr: 'Franchir le portail (60 s)', en: 'Step through the portal (60 s)' },
  portalLabel: { fr: 'Le portail du temps : {n} entrées de 2006 à 2046', en: 'The time portal: {n} entries from 2006 to 2046' },
  portalHint: { fr: 'Survolez un point, ou parcourez-les au clavier, pour lire son titre.', en: 'Hover over a point, or move through them with the keyboard, to read its title.' },
  portalNow: { fr: 'Vous êtes ici', en: 'You are here' },
  portalArrived: { fr: 'Bienvenue en 2046', en: 'Welcome to 2046' },
  legendPresent: {
    fr: '2026 est l’année charnière : documentée et sourcée, comme le passé.',
    en: '2026 is the turning point: documented and sourced, like the past.',
  },

  threadTitle: { fr: 'Le fil de l’humanité', en: 'The thread of humanity' },
  threadIntro: {
    fr: 'Chaque entrée est placée sur le fil des vies qu’elle touche. Choisissez un fil pour suivre son histoire de 2006 à 2046.',
    en: 'Each entry sits on the thread of the lives it touches. Pick a thread to follow its story from 2006 to 2046.',
  },
  threadNote: {
    fr: 'Ce classement est un choix éditorial de l’équipe, pas une relation de cause à effet. Seuls les liens en cuivre relient deux entrées, parce que le texte de l’une cite l’autre.',
    en: 'This classification is an editorial choice by the team, not a cause-and-effect claim. Only the copper links join two entries, because one entry’s text names the other.',
  },
  threadFilter: { fr: 'Choisir un fil', en: 'Pick a thread' },
  threadAll: { fr: 'Tous les fils', en: 'All threads' },
  threadSelect: { fr: 'Choisissez un point du fil pour lire son histoire.', en: 'Pick a point on the thread to read its story.' },
  threadOpen: { fr: 'Ouvrir la fiche', en: 'Open the entry' },
  threadLinks: { fr: 'Liens cités', en: 'Cited links' },
  threadCitedIn: { fr: 'Cité dans la fiche « {t} »', en: 'Cited in the entry “{t}”' },
  threadMain: { fr: 'fil principal', en: 'main thread' },
  threadSecond: { fr: 'fil secondaire', en: 'secondary thread' },
  threadCount: { fr: '{n} entrées sur ce fil', en: '{n} entries on this thread' },

  futuresTitle: { fr: 'Deux futurs, une humanité', en: 'Two futures, one humanity' },
  futuresIntro: {
    fr: 'Pour quatre scénarios, nous imaginons deux chemins. Aucun n’est une prévision : ce sont des hypothèses pour réfléchir à nos choix.',
    en: 'For four scenarios, we imagine two paths. Neither is a forecast: they are hypotheses to think about our choices.',
  },
  futuresBanner: { fr: 'Hypothèse — deux chemins imaginés, pas des prévisions.', en: 'Hypothesis — two imagined paths, not forecasts.' },
  hypothesis: { fr: 'Hypothèse', en: 'Hypothesis' },
  futuresPick: { fr: 'Choisir un chemin', en: 'Pick a path' },
  futuresScenario: { fr: 'Choisir un scénario', en: 'Pick a scenario' },
  futuresBright: { fr: 'Chemin prometteur', en: 'Promising path' },
  futuresHard: { fr: 'Chemin difficile', en: 'Challenging path' },
  futuresFork: { fr: 'Le carrefour', en: 'The crossroads' },

  viewLabel: { fr: 'Affichage', en: 'View' },
  viewThread: { fr: 'Fil', en: 'Thread' },
  viewIndex: { fr: 'Index', en: 'Index' },
  filterStrand: { fr: 'Fil d’impact', en: 'Impact thread' },

  factLabel: { fr: 'Fait documenté', en: 'Documented fact' },
  scenarioLabel: { fr: 'Scénario imaginé', en: 'Imagined scenario' },
  exOnThread: { fr: 'Sur le fil de l’humanité', en: 'On the thread of humanity' },
  exSameStrand: { fr: 'Sur le même fil', en: 'On the same thread' },
  srcType: { fr: 'Type', en: 'Type' },
  srcYear: { fr: 'Année', en: 'Year' },

  sgTitle: { fr: 'Proposer une réussite', en: 'Suggest an achievement' },
  sgIntro: {
    fr: 'Une réussite réelle, entre 2006 et 2026, manque au musée ? Proposez-la. L’équipe la vérifie avant toute publication.',
    en: 'Is a real achievement from 2006 to 2026 missing from the museum? Suggest it. The team checks it before anything is published.',
  },
  sgStep: { fr: 'Étape {n} sur {m}', en: 'Step {n} of {m}' },
  sgS1: { fr: 'L’essentiel', en: 'The essentials' },
  sgS2: { fr: 'Son importance', en: 'Why it matters' },
  sgS3: { fr: 'La source', en: 'The source' },
  sgS4: { fr: 'Relire et envoyer', en: 'Review and send' },
  sgNext: { fr: 'Continuer', en: 'Continue' },
  sgBack: { fr: 'Étape précédente', en: 'Previous step' },
  sgEdit: { fr: 'Modifier', en: 'Edit' },
  sgAgain: { fr: 'Faire une autre proposition', en: 'Make another suggestion' },
  sgExample: { fr: 'Exemple', en: 'Example' },
  fTitle: { fr: 'Nom de la réussite', en: 'Name of the achievement' },
  fTitleEx: {
    fr: 'Premier vaccin contre le paludisme recommandé par l’OMS',
    en: 'First malaria vaccine recommended by the WHO',
  },
  fYear: { fr: 'Année', en: 'Year' },
  fYearHint: { fr: 'Entre 2006 et 2026.', en: 'Between 2006 and 2026.' },
  fField: { fr: 'Domaine', en: 'Field' },
  fShort: { fr: 'Qu’est-ce qui a été accompli ?', en: 'What was achieved?' },
  fShortHint: { fr: 'Une ou deux phrases : qui, quoi, où.', en: 'One or two sentences: who, what, where.' },
  fWhy: { fr: 'Pourquoi est-ce important ?', en: 'Why does it matter?' },
  fWhyHint: { fr: 'Quel problème humain cela aide-t-il à résoudre ?', en: 'Which human problem does it help to solve?' },
  fImpact: { fr: 'Effet concret sur la vie des gens', en: 'Real effect on people’s lives' },
  fImpactHint: { fr: 'Qui en bénéficie, où, et comment le sait-on ?', en: 'Who benefits, where, and how do we know?' },
  fSource: { fr: 'Lien vers une source fiable', en: 'Link to a reliable source' },
  fSourceHint: {
    fr: 'Une institution (agence, université, OMS…) ou un article scientifique, de préférence. Le lien commence par https://',
    en: 'Preferably an institution (agency, university, WHO…) or a scientific paper. The link starts with https://',
  },
  fBy: { fr: 'Auteur ou institution à l’origine de la réussite', en: 'Author or institution behind the achievement' },
  fLang: { fr: 'Langue dans laquelle vous écrivez', en: 'Language you are writing in' },
  fName: { fr: 'Votre prénom (facultatif, affiché si la proposition est acceptée)', en: 'Your first name (optional, shown if the suggestion is accepted)' },
  fOptional: { fr: 'facultatif', en: 'optional' },
  chkTitle: { fr: 'Avant de continuer, vérifiez chaque point :', en: 'Before continuing, check each point:' },
  chkDoc: { fr: 'La réussite est documentée publiquement.', en: 'The achievement is publicly documented.' },
  chkSrc: { fr: 'Ma source est fiable et accessible.', en: 'My source is reliable and accessible.' },
  chkHuman: { fr: 'Elle a un effet humain réel.', en: 'It has a real human impact.' },
  chkDate: { fr: 'Sa date est claire.', en: 'Its date is clear.' },
  chkReal: { fr: 'C’est une réussite réelle, pas une annonce ou un projet.', en: 'It is a real achievement, not an announcement or a plan.' },
  errRequired: { fr: 'Ce champ est obligatoire.', en: 'This field is required.' },
  errMin: { fr: 'Au moins {n} caractères.', en: 'At least {n} characters.' },
  errMax: { fr: 'Au plus {n} caractères.', en: 'At most {n} characters.' },
  errYear: { fr: 'Indiquez une année entre 2006 et 2026.', en: 'Enter a year between 2006 and 2026.' },
  errUrl: { fr: 'Indiquez un lien complet qui commence par https://', en: 'Enter a full link starting with https://' },
  errCheck: { fr: 'Cochez chaque point pour continuer.', en: 'Tick each point to continue.' },
  errFix: { fr: 'Corrigez les champs signalés : {n}.', en: 'Fix the marked fields: {n}.' },
  sgReviewNote: {
    fr: 'L’équipe vérifie la source, la date et l’effet humain. Une proposition n’est jamais présentée comme un fait du musée : si elle est acceptée, elle apparaît comme « proposition de visiteur ».',
    en: 'The team checks the source, the date and the human impact. A suggestion is never shown as a museum fact: if accepted, it appears as a “visitor suggestion”.',
  },
  fSent: {
    fr: 'Merci ! Votre proposition est enregistrée « en attente de relecture ». Elle n’est pas publiée : elle le sera seulement si l’équipe la valide.',
    en: 'Thank you! Your suggestion is saved as “awaiting review”. It is not published: it will be only if the team approves it.',
  },
  approvedTitle: { fr: 'Propositions de visiteurs acceptées', en: 'Accepted visitor suggestions' },
  approvedNote: {
    fr: 'Relues et acceptées par l’équipe, ces propositions ne font pas partie de la collection sourcée du musée.',
    en: 'Reviewed and accepted by the team, these suggestions are not part of the museum’s sourced collection.',
  },
  ideaTag: { fr: 'Proposition de visiteur', en: 'Visitor suggestion' },
  ideaSource: { fr: 'Source proposée', en: 'Suggested source' },
  homeSuggestTitle: { fr: 'Il manque une réussite ?', en: 'Is an achievement missing?' },
  homeErasTitle: { fr: 'Trois temps, trois couleurs', en: 'Three times, three colours' },

  navRooms: { fr: 'Salles', en: 'Rooms' },
  navCollections: { fr: 'Collections', en: 'Collections' },
  navTours: { fr: 'Visites', en: 'Tours' },
  navFuture: { fr: 'Galerie du futur', en: 'Future gallery' },
  navBuild: { fr: 'Contribuer', en: 'Contribute' },
  navMethodShort: { fr: 'Méthode', en: 'Method' },

  archiveEyebrow: { fr: 'The Lost Archive · récit', en: 'The Lost Archive · story' },
  archiveCta: { fr: 'Sauver les souvenirs', en: 'Save the memories' },
  expEyebrow: { fr: 'Le musée', en: 'The museum' },
  expTitle: { fr: 'Six façons de visiter', en: 'Six ways to visit' },
  expRooms: { fr: '5 salles', en: '5 rooms' },
  expCollections: { fr: '{n} collections', en: '{n} collections' },
  expTours: { fr: '1 · 3 · 5 · 7 min', en: '1 · 3 · 5 · 7 min' },
  expFuture: { fr: '{n} hypothèses', en: '{n} hypotheses' },
  expBuild: { fr: 'Votre idée', en: 'Your idea' },
  expExplore: { fr: '{n} entrées', en: '{n} entries' },

  roomsTitle: { fr: 'Les salles du musée', en: 'The museum rooms' },
  roomsIntro: {
    fr: 'Cinq salles thématiques. Une entrée peut apparaître dans deux salles : le classement est un choix éditorial.',
    en: 'Five themed rooms. An entry may appear in two rooms: the arrangement is an editorial choice.',
  },
  roomEnter: { fr: 'Entrer dans la salle', en: 'Enter the room' },
  roomOther: { fr: 'Autres salles', en: 'Other rooms' },
  roomFacts: { fr: '{n} documentées', en: '{n} documented' },
  roomScenarios: { fr: '{n} scénarios', en: '{n} scenarios' },

  colTitle: { fr: 'Collections insolites', en: 'Unusual collections' },
  colIntro: {
    fr: 'Les mêmes réussites, vues sous un angle inattendu. Chaque angle s’appuie sur le texte des fiches.',
    en: 'The same achievements, seen from an unexpected angle. Each angle relies on the entries’ own texts.',
  },
  colOpen: { fr: 'Voir la collection', en: 'View the collection' },

  toursTitle: { fr: 'Visites guidées', en: 'Guided tours' },
  toursIntro: {
    fr: 'Choisissez votre temps. La visite avance seule ; vous pouvez la mettre en pause, revenir en arrière ou la quitter.',
    en: 'Choose your time. The tour moves on by itself; you can pause it, go back or leave it.',
  },
  tourMin: { fr: '{n} min', en: '{n} min' },
  tourStops: { fr: '{n} étapes', en: '{n} stops' },
  tourStart: { fr: 'Commencer la visite', en: 'Start the tour' },
  tourStop: { fr: 'Étape {n} sur {m}', en: 'Stop {n} of {m}' },
  tourQuit: { fr: 'Quitter la visite', en: 'Leave the tour' },
  tourEnd: { fr: 'Fin de la visite', en: 'End of the tour' },
  tourOther: { fr: 'Choisir une autre visite', en: 'Choose another tour' },

  fgTitle: { fr: 'Galerie du futur', en: 'Future gallery' },
  fgIntro: {
    fr: 'Huit scénarios imaginés entre 2027 et 2046. Aucun n’est une prévision : chacun indique ce qui existe déjà et sa maturité scientifique.',
    en: 'Eight scenarios imagined between 2027 and 2046. None is a forecast: each states what already exists and its scientific maturity.',
  },
  fgBanner: { fr: 'Hypothèses — rien de ce qui suit n’est arrivé.', en: 'Hypotheses — nothing below has happened.' },
  fgSortYear: { fr: 'Par année', en: 'By year' },
  fgSortMat: { fr: 'Par maturité', en: 'By maturity' },
  fgSort: { fr: 'Trier', en: 'Sort' },
  fgImagine: { fr: 'Ce que nous imaginons', en: 'What we imagine' },
  fgToday: { fr: 'Ce qui existe aujourd’hui', en: 'What exists today' },
  fgLimits: { fr: 'Ce qui reste difficile', en: 'What remains hard' },
  fgOpen: { fr: 'Lire le scénario complet', en: 'Read the full scenario' },
  fgPick: { fr: 'Choisir un scénario', en: 'Pick a scenario' },

  bfTitle: { fr: 'Construire l’avenir', en: 'Build the future' },
  bfIntro: {
    fr: 'Quelle réussite aimeriez-vous voir dans ce musée en 2046 ? Proposez une idée pour l’avenir. Elle restera présentée comme une hypothèse.',
    en: 'Which achievement would you like to see in this museum in 2046? Suggest an idea for the future. It will always be shown as a hypothesis.',
  },
  bfTabFuture: { fr: 'Une idée pour l’avenir', en: 'An idea for the future' },
  bfTabPast: { fr: 'Une réussite qui manque', en: 'A missing achievement' },
  bfS1: { fr: 'Votre idée', en: 'Your idea' },
  bfS2: { fr: 'Le problème et l’effet', en: 'The problem and the effect' },
  bfS3: { fr: 'Ce qui existe déjà', en: 'What already exists' },
  bfFTitle: { fr: 'Nom de votre idée', en: 'Name of your idea' },
  bfFTitleEx: { fr: 'Des pansements qui signalent une infection', en: 'Bandages that signal an infection' },
  bfYear: { fr: 'Horizon', en: 'Horizon' },
  bfYearHint: { fr: 'Une année entre 2027 et 2046.', en: 'A year between 2027 and 2046.' },
  bfShort: { fr: 'Décrivez votre idée', en: 'Describe your idea' },
  bfShortHint: { fr: 'Ce qu’elle ferait, pour qui, où.', en: 'What it would do, for whom, where.' },
  bfWhy: { fr: 'Quel problème humain résoudrait-elle ?', en: 'Which human problem would it solve?' },
  bfWhyHint: { fr: 'Un problème réel d’aujourd’hui.', en: 'A real problem of today.' },
  bfImpact: { fr: 'Comment changerait-elle la vie des gens ?', en: 'How would it change people’s lives?' },
  bfImpactHint: { fr: 'Restez concret : un geste, un lieu, une personne.', en: 'Stay concrete: a gesture, a place, a person.' },
  bfSource: { fr: 'Lien vers une recherche actuelle (facultatif)', en: 'Link to current research (optional)' },
  bfSourceHint: {
    fr: 'Si une recherche existe déjà, indiquez un lien fiable qui commence par https://',
    en: 'If research already exists, give a reliable link starting with https://',
  },
  bfChkIdea: { fr: 'Je comprends que mon idée sera présentée comme une hypothèse, pas comme un fait.', en: 'I understand my idea will be shown as a hypothesis, not as a fact.' },
  bfChkHuman: { fr: 'Elle vise un bénéfice humain réel.', en: 'It aims at a real human benefit.' },
  bfChkSafe: { fr: 'Elle ne nuit à personne et ne vise personne.', en: 'It harms no one and targets no one.' },
  bfReviewNote: {
    fr: 'L’équipe relit chaque idée. Si elle est acceptée, elle apparaît comme « idée de visiteur — hypothèse », jamais comme un fait ou un scénario du musée.',
    en: 'The team reads every idea. If accepted, it appears as a “visitor idea — hypothesis”, never as a fact or a museum scenario.',
  },
  bfSent: {
    fr: 'Merci ! Votre idée est enregistrée « en attente de relecture ». Elle ne sera publiée que si l’équipe la valide.',
    en: 'Thank you! Your idea is saved as “awaiting review”. It will be published only if the team approves it.',
  },
  bfApprovedTitle: { fr: 'Idées de visiteurs acceptées', en: 'Accepted visitor ideas' },
  bfApprovedNote: {
    fr: 'Des hypothèses proposées par des visiteurs et relues par l’équipe. Elles ne font pas partie des scénarios du musée.',
    en: 'Hypotheses suggested by visitors and reviewed by the team. They are not part of the museum’s scenarios.',
  },
  ideaTagFuture: { fr: 'Idée de visiteur — hypothèse', en: 'Visitor idea — hypothesis' },
  errYearF: { fr: 'Indiquez une année entre 2027 et 2046.', en: 'Enter a year between 2027 and 2046.' },

  footer: {
    fr: 'Textes originaux. Photographies documentaires sous licence libre, créditées à leurs auteurs (Wikimedia Commons) ; illustrations originales pour les scénarios ; icônes Lucide (licence ISC).',
    en: 'Original texts. Documentary photographs under free licences, credited to their authors (Wikimedia Commons); original illustrations for scenarios; Lucide icons (ISC licence).',
  },
  photoBy: { fr: 'Photo :', en: 'Photo:' },
  menuOpen: { fr: 'Ouvrir le menu', en: 'Open menu' },
  menuClose: { fr: 'Fermer le menu', en: 'Close menu' },
  homeFeatured: { fr: 'En salle d’exposition', en: 'In the gallery' },
  homeFeaturedText: {
    fr: 'Des entrées documentées, chacune avec ses sources — et des scénarios clairement signalés comme imaginés.',
    en: 'Documented entries, each with its sources — and scenarios clearly marked as imagined.',
  },
  statWorks: { fr: 'entrées', en: 'entries' },
  statFacts: { fr: 'réussites documentées', en: 'documented achievements' },
  statScenarios: { fr: 'scénarios imaginés', en: 'imagined scenarios' },
  statSources: { fr: 'sources citées', en: 'cited sources' },
  creditsTitle: { fr: 'Crédits photographiques', en: 'Photo credits' },
  creditsIntro: {
    fr: 'Chaque photographie provient de Wikimedia Commons. Auteur, licence et page d’origine sont repris tels qu’indiqués sur la page du fichier.',
    en: 'Every photograph comes from Wikimedia Commons. Author, licence and original page are copied as stated on the file page.',
  },
  readMore: { fr: 'Lire la fiche', en: 'Read the entry' },
  sgSuccessTitle: { fr: 'Proposition reçue', en: 'Suggestion received' },
  sgQueuedTitle: { fr: 'Enregistrée hors ligne', en: 'Saved offline' },
  sgQueued: {
    fr: 'Pas de connexion : votre proposition est gardée sur cet appareil et partira automatiquement dès le retour du réseau.',
    en: 'No connection: your suggestion is kept on this device and will be sent automatically as soon as the network returns.',
  },
} satisfies Record<string, L>;

/** Database categories (public.categories.id) offered in the suggestion form, with translated labels. */
export const FIELDS: { id: string; name: L }[] = [
  { id: 'medicine', name: { fr: 'Médecine & santé', en: 'Medicine & health' } },
  { id: 'space', name: { fr: 'Espace', en: 'Space' } },
  { id: 'energy', name: { fr: 'Énergie & climat', en: 'Energy & climate' } },
  { id: 'ai', name: { fr: 'Intelligence artificielle', en: 'Artificial intelligence' } },
  { id: 'technology', name: { fr: 'Technologie', en: 'Technology' } },
  { id: 'communications', name: { fr: 'Communication', en: 'Communication' } },
  { id: 'engineering', name: { fr: 'Ingénierie', en: 'Engineering' } },
  { id: 'everyday', name: { fr: 'Vie quotidienne', en: 'Everyday life' } },
];

export type UIKey = keyof typeof UI;

export function tr(lang: Lang, key: UIKey, vars?: Record<string, string | number>): string {
  let s = UI[key][lang];
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

/** lower-case and strip accents, for search */
export function fold(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, ' ');
}
