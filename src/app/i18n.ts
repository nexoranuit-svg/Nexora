import type { L, Lang } from './data/types';

export const LANGS: { id: Lang; label: string; name: string }[] = [
  { id: 'fr', label: 'FR', name: 'Français' },
  { id: 'ar', label: 'ع', name: 'العربية' },
  { id: 'en', label: 'EN', name: 'English' },
];

/** Interface strings. Every key must exist in the three languages (checked by `npm test`). */
export const UI = {
  skip: { fr: 'Aller au contenu', ar: 'انتقل إلى المحتوى', en: 'Skip to content' },
  brandSub: { fr: 'Musée des réussites humaines', ar: 'متحف إنجازات البشرية', en: 'Museum of human achievements' },
  navHome: { fr: 'Accueil', ar: 'الرئيسية', en: 'Home' },
  navExplore: { fr: 'Explorer', ar: 'استكشف', en: 'Explore' },
  navMethod: { fr: 'Méthode & sources', ar: 'المنهجية والمصادر', en: 'Method & sources' },
  langLabel: { fr: 'Langue', ar: 'اللغة', en: 'Language' },

  heroKicker: { fr: 'La Nuit de l’Info 2026', ar: 'ليلة المعلوميات 2026', en: 'La Nuit de l’Info 2026' },
  heroTitle: { fr: '40 ans de réussites humaines, de 2006 à 2046', ar: 'أربعون عامًا من إنجازات البشرية، من 2006 إلى 2046', en: '40 years of human achievements, from 2006 to 2046' },
  heroText: {
    fr: 'Nous sommes en 2046. Ce musée rassemble ce que l’humanité a réellement accompli depuis 2006 — avec ses sources — et ce qu’elle pourrait accomplir d’ici 2046, présenté comme des scénarios, jamais comme des faits.',
    ar: 'نحن في عام 2046. يجمع هذا المتحف ما أنجزته البشرية فعلًا منذ 2006 — مع مصادره — وما قد تنجزه حتى 2046، معروضًا كسيناريوهات محتملة، لا كحقائق.',
    en: 'It is 2046. This museum gathers what humanity has really achieved since 2006 — with its sources — and what it might achieve by 2046, shown as scenarios, never as facts.',
  },
  ctaExplore: { fr: 'Explorer les {n} œuvres', ar: 'استكشف الأعمال الـ{n}', en: 'Explore the {n} works' },

  eraPast: { fr: 'Réalisé', ar: 'إنجاز موثّق', en: 'Achieved' },
  eraPresent: { fr: '2026 · actualité', ar: '2026 · الحاضر', en: '2026 · now' },
  eraFuture: { fr: 'Scénario', ar: 'سيناريو محتمل', en: 'Scenario' },
  eraPastLong: { fr: 'Réalisé et documenté (2006–2025)', ar: 'إنجازات تحققت وموثّقة (2006–2025)', en: 'Achieved and documented (2006–2025)' },
  eraPresentLong: { fr: 'Aujourd’hui : 2026, documenté', ar: 'اليوم: 2026، موثّق', en: 'Today: 2026, documented' },
  eraFutureLong: { fr: 'Scénarios imaginés (2027–2046) — pas des faits', ar: 'سيناريوهات متخيَّلة (2027–2046) — ليست حقائق', en: 'Imagined scenarios (2027–2046) — not facts' },
  legendTitle: { fr: 'Comment lire le musée', ar: 'كيف تقرأ المتحف', en: 'How to read the museum' },
  legendPast: {
    fr: 'Chaque œuvre réalisée cite des sources officielles ou scientifiques.',
    ar: 'كل إنجاز متحقق مرفق بمصادر رسمية أو علمية.',
    en: 'Every achieved work cites official or scientific sources.',
  },
  legendFuture: {
    fr: 'Les scénarios sont des projections : leurs sources décrivent la science actuelle, pas une preuve que cela arrivera.',
    ar: 'السيناريوهات توقّعات: مصادرها تصف العلم الحالي، وليست دليلًا على أن ذلك سيحدث.',
    en: 'Scenarios are projections: their sources describe today’s science, not proof that it will happen.',
  },

  journeyTitle: { fr: 'Le voyage de l’humanité en 60 secondes', ar: 'رحلة الإنسانية في 60 ثانية', en: 'Humanity’s journey in 60 seconds' },
  journeyIntro: {
    fr: 'Trois étapes : un exploit réel, une mission accomplie en 2026, puis un futur possible.',
    ar: 'ثلاث محطات: إنجاز حقيقي، ثم مهمة اكتملت في 2026، ثم مستقبل محتمل.',
    en: 'Three stops: a real feat, a mission completed in 2026, then a possible future.',
  },
  journeyStep: { fr: 'Étape {n} sur 3', ar: 'المحطة {n} من 3', en: 'Stop {n} of 3' },
  journeyPrev: { fr: 'Étape précédente', ar: 'المحطة السابقة', en: 'Previous stop' },
  journeyNext: { fr: 'Étape suivante', ar: 'المحطة التالية', en: 'Next stop' },
  journeyPause: { fr: 'Pause', ar: 'إيقاف مؤقت', en: 'Pause' },
  journeyPlay: { fr: 'Lecture', ar: 'تشغيل', en: 'Play' },
  journeySkip: { fr: 'Passer le voyage', ar: 'تخطَّ الرحلة', en: 'Skip the journey' },
  journeyOpen: { fr: 'Voir l’œuvre complète', ar: 'اعرض العمل كاملًا', en: 'See the full work' },
  journeyEndTitle: { fr: 'Et vous ?', ar: 'وأنت؟', en: 'And you?' },
  journeyEndQ: {
    fr: 'Quelle réussite aimeriez-vous voir dans ce musée en 2046 ?',
    ar: 'أي إنجاز تتمنى أن تراه في هذا المتحف عام 2046؟',
    en: 'Which achievement would you like to see in this museum in 2046?',
  },
  journeyRestart: { fr: 'Recommencer', ar: 'أعد الرحلة', en: 'Restart' },

  worksOne: { fr: '1 œuvre', ar: 'عمل واحد', en: '1 work' },
  worksCount: { fr: '{n} œuvres', ar: '{n} عملًا', en: '{n} works' },
  seeAll: { fr: 'Tout voir', ar: 'عرض الكل', en: 'See all' },

  fPrivacy: {
    fr: 'N’indiquez aucune donnée personnelle (adresse, téléphone…). Aucun compte n’est nécessaire.',
    ar: 'لا تكتب أي بيانات شخصية (عنوان، هاتف…). لا حاجة إلى حساب.',
    en: 'Do not include personal data (address, phone…). No account is needed.',
  },
  fSend: { fr: 'Envoyer pour relecture', ar: 'أرسل للمراجعة', en: 'Send for review' },
  fSending: { fr: 'Envoi…', ar: 'جارٍ الإرسال…', en: 'Sending…' },
  fError: {
    fr: 'L’envoi a échoué. Vérifiez votre connexion et réessayez.',
    ar: 'تعذّر الإرسال. تحقّق من اتصالك وأعد المحاولة.',
    en: 'Sending failed. Check your connection and try again.',
  },
  fWait: { fr: 'Merci de patienter une minute avant un nouvel envoi.', ar: 'يرجى الانتظار دقيقة قبل إرسال جديد.', en: 'Please wait a minute before sending again.' },
  approvedNone: { fr: 'Aucune idée validée pour l’instant.', ar: 'لا توجد أفكار معتمدة حتى الآن.', en: 'No approved ideas yet.' },
  approvedError: { fr: 'Les idées n’ont pas pu être chargées.', ar: 'تعذّر تحميل الأفكار.', en: 'Ideas could not be loaded.' },
  approvedBy: { fr: 'par {name}', ar: 'من {name}', en: 'by {name}' },
  loading: { fr: 'Chargement…', ar: 'جارٍ التحميل…', en: 'Loading…' },

  exploreTitle: { fr: 'Explorer la collection', ar: 'استكشف المجموعة', en: 'Explore the collection' },
  searchLabel: { fr: 'Rechercher une œuvre', ar: 'ابحث عن عمل', en: 'Search for a work' },
  searchPh: { fr: 'ex. vaccin, Lune, IA…', ar: 'مثال: لقاح، القمر، ذكاء اصطناعي…', en: 'e.g. vaccine, Moon, AI…' },
  filterEra: { fr: 'Période', ar: 'الفترة', en: 'Period' },
  filterTheme: { fr: 'Thème', ar: 'المجال', en: 'Theme' },
  all: { fr: 'Tout', ar: 'الكل', en: 'All' },
  results: { fr: '{n} résultat(s)', ar: 'النتائج: {n}', en: '{n} result(s)' },
  noResults: { fr: 'Aucune œuvre ne correspond. Essayez un autre mot.', ar: 'لا يوجد عمل مطابق. جرّب كلمة أخرى.', en: 'No work matches. Try another word.' },
  reset: { fr: 'Effacer les filtres', ar: 'امسح عوامل التصفية', en: 'Clear filters' },

  back: { fr: 'Retour à la collection', ar: 'العودة إلى المجموعة', en: 'Back to the collection' },
  qWhat: { fr: 'Que s’est-il passé ?', ar: 'ماذا حدث؟', en: 'What happened?' },
  qWhatFuture: { fr: 'Ce que nous imaginons', ar: 'ما نتخيّله', en: 'What we imagine' },
  qHow: { fr: 'Comment ça marche ?', ar: 'كيف يعمل؟', en: 'How does it work?' },
  qWhy: { fr: 'Pourquoi c’est important ?', ar: 'لماذا هو مهم؟', en: 'Why does it matter?' },
  qImpact: { fr: 'Effet sur les gens', ar: 'أثره على الناس', en: 'Effect on people' },
  qImpactFuture: { fr: 'Effet possible sur les gens', ar: 'الأثر المحتمل على الناس', en: 'Possible effect on people' },
  qLimits: { fr: 'Limites et défis', ar: 'الحدود والتحديات', en: 'Limits and challenges' },
  qBasis: { fr: 'Ce qui existe déjà aujourd’hui', ar: 'ما هو موجود اليوم فعلًا', en: 'What already exists today' },
  qSources: { fr: 'Sources', ar: 'المصادر', en: 'Sources' },
  humanQ: { fr: 'Question humaine', ar: 'سؤال إنساني', en: 'Human question' },
  scenarioBanner: {
    fr: 'Scénario imaginé — ceci n’est pas arrivé. Les sources ci-dessous décrivent la science actuelle ; elles ne prouvent pas que cette invention verra le jour.',
    ar: 'سيناريو متخيَّل — هذا لم يحدث. المصادر أدناه تصف العلم الحالي، ولا تثبت أن هذا الاختراع سيتحقق.',
    en: 'Imagined scenario — this has not happened. The sources below describe current science; they do not prove that this invention will happen.',
  },
  maturity: { fr: 'Maturité scientifique : {n}/5', ar: 'النضج العلمي: {n}/5', en: 'Scientific maturity: {n}/5' },
  srcAuthor: { fr: 'Auteur(s)', ar: 'المؤلف', en: 'Author(s)' },
  srcNoAuthor: { fr: 'Auteur non précisé', ar: 'المؤلف غير محدد', en: 'Author not stated' },
  srcPublisher: { fr: 'Éditeur', ar: 'الناشر', en: 'Publisher' },
  kindInstitution: { fr: 'Source institutionnelle', ar: 'مصدر مؤسسي', en: 'Institutional source' },
  kindPaper: { fr: 'Article scientifique évalué par des pairs', ar: 'مقال علمي محكَّم', en: 'Peer-reviewed paper' },
  kindSecondary: { fr: 'Source secondaire', ar: 'مصدر ثانوي', en: 'Secondary source' },
  srcLangNote: {
    fr: 'Les sources sont citées dans leur langue d’origine (souvent l’anglais).',
    ar: 'المصادر مذكورة بلغتها الأصلية (غالبًا الإنجليزية).',
    en: 'Sources are cited in their original language.',
  },
  opensNew: { fr: '(nouvel onglet)', ar: '(علامة تبويب جديدة)', en: '(new tab)' },
  prevWork: { fr: 'Œuvre précédente', ar: 'العمل السابق', en: 'Previous work' },
  nextWork: { fr: 'Œuvre suivante', ar: 'العمل التالي', en: 'Next work' },
  artAlt: { fr: 'Illustration originale : {t}', ar: 'رسم أصلي: {t}', en: 'Original illustration: {t}' },
  notFound: { fr: 'Cette page n’existe pas.', ar: 'هذه الصفحة غير موجودة.', en: 'This page does not exist.' },

  navSuggest: { fr: 'Proposer', ar: 'اقترح', en: 'Suggest' },
  ctaPortal: { fr: 'Franchir le portail (60 s)', ar: 'اعبر البوابة (60 ثانية)', en: 'Step through the portal (60 s)' },
  portalLabel: { fr: 'Le portail du temps : {n} entrées de 2006 à 2046', ar: 'بوابة الزمن: {n} عملًا من 2006 إلى 2046', en: 'The time portal: {n} entries from 2006 to 2046' },
  portalHint: { fr: 'Survolez un point, ou parcourez-les au clavier, pour lire son titre.', ar: 'مرّر المؤشر فوق نقطة، أو تنقّل بينها بلوحة المفاتيح، لقراءة عنوانها.', en: 'Hover over a point, or move through them with the keyboard, to read its title.' },
  portalNow: { fr: 'Vous êtes ici', ar: 'أنت هنا', en: 'You are here' },
  portalArrived: { fr: 'Bienvenue en 2046', ar: 'مرحبًا بك في 2046', en: 'Welcome to 2046' },
  legendPresent: {
    fr: '2026 est l’année charnière : documentée et sourcée, comme le passé.',
    ar: 'عام 2026 هو نقطة التحوّل: موثّق بالمصادر، مثل الماضي.',
    en: '2026 is the turning point: documented and sourced, like the past.',
  },

  threadTitle: { fr: 'Le fil de l’humanité', ar: 'خيط الإنسانية', en: 'The thread of humanity' },
  threadIntro: {
    fr: 'Chaque entrée est placée sur le fil des vies qu’elle touche. Choisissez un fil pour suivre son histoire de 2006 à 2046.',
    ar: 'يوضع كل عمل على خيط الحياة التي يمسّها. اختر خيطًا لتتبّع قصته من 2006 إلى 2046.',
    en: 'Each entry sits on the thread of the lives it touches. Pick a thread to follow its story from 2006 to 2046.',
  },
  threadNote: {
    fr: 'Ce classement est un choix éditorial de l’équipe, pas une relation de cause à effet. Seuls les liens en cuivre relient deux entrées, parce que le texte de l’une cite l’autre.',
    ar: 'هذا التصنيف اختيار تحريري من الفريق، وليس علاقة سبب ونتيجة. الروابط النحاسية وحدها تصل بين عملين، لأن نصّ أحدهما يذكر الآخر.',
    en: 'This classification is an editorial choice by the team, not a cause-and-effect claim. Only the copper links join two entries, because one entry’s text names the other.',
  },
  threadFilter: { fr: 'Choisir un fil', ar: 'اختر خيطًا', en: 'Pick a thread' },
  threadAll: { fr: 'Tous les fils', ar: 'كل الخيوط', en: 'All threads' },
  threadSelect: { fr: 'Choisissez un point du fil pour lire son histoire.', ar: 'اختر نقطة على الخيط لتقرأ قصتها.', en: 'Pick a point on the thread to read its story.' },
  threadOpen: { fr: 'Ouvrir la fiche', ar: 'افتح البطاقة', en: 'Open the entry' },
  threadLinks: { fr: 'Liens cités', ar: 'روابط موثّقة بالنص', en: 'Cited links' },
  threadCitedIn: { fr: 'Cité dans la fiche « {t} »', ar: 'مذكور في بطاقة «{t}»', en: 'Cited in the entry “{t}”' },
  threadMain: { fr: 'fil principal', ar: 'الخيط الرئيسي', en: 'main thread' },
  threadSecond: { fr: 'fil secondaire', ar: 'خيط ثانوي', en: 'secondary thread' },
  threadCount: { fr: '{n} entrées sur ce fil', ar: 'عدد الأعمال على هذا الخيط: {n}', en: '{n} entries on this thread' },

  futuresTitle: { fr: 'Deux futurs, une humanité', ar: 'مستقبلان وإنسانية واحدة', en: 'Two futures, one humanity' },
  futuresIntro: {
    fr: 'Pour quatre scénarios, nous imaginons deux chemins. Aucun n’est une prévision : ce sont des hypothèses pour réfléchir à nos choix.',
    ar: 'نتخيّل لأربعة سيناريوهات مسارين. لا أحد منهما تنبّؤ: إنها فرضيات للتفكير في خياراتنا.',
    en: 'For four scenarios, we imagine two paths. Neither is a forecast: they are hypotheses to think about our choices.',
  },
  futuresBanner: { fr: 'Hypothèse — deux chemins imaginés, pas des prévisions.', ar: 'فرضية — مساران متخيَّلان، لا تنبّؤات.', en: 'Hypothesis — two imagined paths, not forecasts.' },
  hypothesis: { fr: 'Hypothèse', ar: 'فرضية', en: 'Hypothesis' },
  futuresPick: { fr: 'Choisir un chemin', ar: 'اختر مسارًا', en: 'Pick a path' },
  futuresScenario: { fr: 'Choisir un scénario', ar: 'اختر سيناريو', en: 'Pick a scenario' },
  futuresBright: { fr: 'Chemin prometteur', ar: 'المسار الواعد', en: 'Promising path' },
  futuresHard: { fr: 'Chemin difficile', ar: 'المسار الصعب', en: 'Challenging path' },
  futuresFork: { fr: 'Le carrefour', ar: 'مفترق الطرق', en: 'The crossroads' },

  viewLabel: { fr: 'Affichage', ar: 'طريقة العرض', en: 'View' },
  viewThread: { fr: 'Fil', ar: 'الخيط', en: 'Thread' },
  viewIndex: { fr: 'Index', ar: 'الفهرس', en: 'Index' },
  filterStrand: { fr: 'Fil d’impact', ar: 'خيط الأثر', en: 'Impact thread' },

  factLabel: { fr: 'Fait documenté', ar: 'واقعة موثّقة', en: 'Documented fact' },
  scenarioLabel: { fr: 'Scénario imaginé', ar: 'سيناريو متخيَّل', en: 'Imagined scenario' },
  exOnThread: { fr: 'Sur le fil de l’humanité', ar: 'على خيط الإنسانية', en: 'On the thread of humanity' },
  exSameStrand: { fr: 'Sur le même fil', ar: 'على الخيط نفسه', en: 'On the same thread' },
  srcType: { fr: 'Type', ar: 'النوع', en: 'Type' },
  srcYear: { fr: 'Année', ar: 'السنة', en: 'Year' },

  sgTitle: { fr: 'Proposer une réussite', ar: 'اقترح إنجازًا', en: 'Suggest an achievement' },
  sgIntro: {
    fr: 'Une réussite réelle, entre 2006 et 2026, manque au musée ? Proposez-la. L’équipe la vérifie avant toute publication.',
    ar: 'هل ينقص المتحفَ إنجازٌ حقيقي بين 2006 و2026؟ اقترحه. يتحقق منه الفريق قبل أي نشر.',
    en: 'Is a real achievement from 2006 to 2026 missing from the museum? Suggest it. The team checks it before anything is published.',
  },
  sgStep: { fr: 'Étape {n} sur {m}', ar: 'الخطوة {n} من {m}', en: 'Step {n} of {m}' },
  sgS1: { fr: 'L’essentiel', ar: 'الأساس', en: 'The essentials' },
  sgS2: { fr: 'Son importance', ar: 'أهميته', en: 'Why it matters' },
  sgS3: { fr: 'La source', ar: 'المصدر', en: 'The source' },
  sgS4: { fr: 'Relire et envoyer', ar: 'المراجعة والإرسال', en: 'Review and send' },
  sgNext: { fr: 'Continuer', ar: 'متابعة', en: 'Continue' },
  sgBack: { fr: 'Étape précédente', ar: 'الخطوة السابقة', en: 'Previous step' },
  sgEdit: { fr: 'Modifier', ar: 'تعديل', en: 'Edit' },
  sgAgain: { fr: 'Faire une autre proposition', ar: 'قدّم اقتراحًا آخر', en: 'Make another suggestion' },
  sgExample: { fr: 'Exemple', ar: 'مثال', en: 'Example' },
  fTitle: { fr: 'Nom de la réussite', ar: 'اسم الإنجاز', en: 'Name of the achievement' },
  fTitleEx: {
    fr: 'Premier vaccin contre le paludisme recommandé par l’OMS',
    ar: 'أول لقاح ضد الملاريا توصي به منظمة الصحة العالمية',
    en: 'First malaria vaccine recommended by the WHO',
  },
  fYear: { fr: 'Année', ar: 'السنة', en: 'Year' },
  fYearHint: { fr: 'Entre 2006 et 2026.', ar: 'بين 2006 و2026.', en: 'Between 2006 and 2026.' },
  fField: { fr: 'Domaine', ar: 'المجال', en: 'Field' },
  fShort: { fr: 'Qu’est-ce qui a été accompli ?', ar: 'ما الذي أُنجز؟', en: 'What was achieved?' },
  fShortHint: { fr: 'Une ou deux phrases : qui, quoi, où.', ar: 'جملة أو جملتان: من، وماذا، وأين.', en: 'One or two sentences: who, what, where.' },
  fWhy: { fr: 'Pourquoi est-ce important ?', ar: 'لماذا هو مهم؟', en: 'Why does it matter?' },
  fWhyHint: { fr: 'Quel problème humain cela aide-t-il à résoudre ?', ar: 'ما المشكلة الإنسانية التي يساعد على حلّها؟', en: 'Which human problem does it help to solve?' },
  fImpact: { fr: 'Effet concret sur la vie des gens', ar: 'الأثر الملموس في حياة الناس', en: 'Real effect on people’s lives' },
  fImpactHint: { fr: 'Qui en bénéficie, où, et comment le sait-on ?', ar: 'من يستفيد، وأين، وكيف نعرف ذلك؟', en: 'Who benefits, where, and how do we know?' },
  fSource: { fr: 'Lien vers une source fiable', ar: 'رابط مصدر موثوق', en: 'Link to a reliable source' },
  fSourceHint: {
    fr: 'Une institution (agence, université, OMS…) ou un article scientifique, de préférence. Le lien commence par https://',
    ar: 'يُفضَّل مصدر مؤسسي (وكالة، جامعة، منظمة الصحة العالمية…) أو مقال علمي. يبدأ الرابط بـ https://',
    en: 'Preferably an institution (agency, university, WHO…) or a scientific paper. The link starts with https://',
  },
  fBy: { fr: 'Auteur ou institution à l’origine de la réussite', ar: 'صاحب الإنجاز أو المؤسسة', en: 'Author or institution behind the achievement' },
  fLang: { fr: 'Langue dans laquelle vous écrivez', ar: 'اللغة التي تكتب بها', en: 'Language you are writing in' },
  fName: { fr: 'Votre prénom (facultatif, affiché si la proposition est acceptée)', ar: 'اسمك الأول (اختياري، يُعرض إذا قُبل الاقتراح)', en: 'Your first name (optional, shown if the suggestion is accepted)' },
  fOptional: { fr: 'facultatif', ar: 'اختياري', en: 'optional' },
  chkTitle: { fr: 'Avant de continuer, vérifiez chaque point :', ar: 'قبل المتابعة، تحقّق من كل نقطة:', en: 'Before continuing, check each point:' },
  chkDoc: { fr: 'La réussite est documentée publiquement.', ar: 'الإنجاز موثّق علنًا.', en: 'The achievement is publicly documented.' },
  chkSrc: { fr: 'Ma source est fiable et accessible.', ar: 'مصدري موثوق ومتاح.', en: 'My source is reliable and accessible.' },
  chkHuman: { fr: 'Elle a un effet humain réel.', ar: 'له أثر إنساني حقيقي.', en: 'It has a real human impact.' },
  chkDate: { fr: 'Sa date est claire.', ar: 'تاريخه واضح.', en: 'Its date is clear.' },
  chkReal: { fr: 'C’est une réussite réelle, pas une annonce ou un projet.', ar: 'إنه إنجاز حقيقي، لا إعلان ولا مشروع.', en: 'It is a real achievement, not an announcement or a plan.' },
  errRequired: { fr: 'Ce champ est obligatoire.', ar: 'هذا الحقل مطلوب.', en: 'This field is required.' },
  errMin: { fr: 'Au moins {n} caractères.', ar: '{n} حرفًا على الأقل.', en: 'At least {n} characters.' },
  errMax: { fr: 'Au plus {n} caractères.', ar: '{n} حرفًا على الأكثر.', en: 'At most {n} characters.' },
  errYear: { fr: 'Indiquez une année entre 2006 et 2026.', ar: 'اكتب سنة بين 2006 و2026.', en: 'Enter a year between 2006 and 2026.' },
  errUrl: { fr: 'Indiquez un lien complet qui commence par https://', ar: 'اكتب رابطًا كاملًا يبدأ بـ https://', en: 'Enter a full link starting with https://' },
  errCheck: { fr: 'Cochez chaque point pour continuer.', ar: 'ضع علامة على كل نقطة للمتابعة.', en: 'Tick each point to continue.' },
  errFix: { fr: 'Corrigez les champs signalés : {n}.', ar: 'صحّح الحقول المشار إليها: {n}.', en: 'Fix the marked fields: {n}.' },
  sgReviewNote: {
    fr: 'L’équipe vérifie la source, la date et l’effet humain. Une proposition n’est jamais présentée comme un fait du musée : si elle est acceptée, elle apparaît comme « proposition de visiteur ».',
    ar: 'يتحقق الفريق من المصدر والتاريخ والأثر الإنساني. لا يُعرض الاقتراح أبدًا على أنه حقيقة من المتحف: إذا قُبل، يظهر بوصفه «اقتراح زائر».',
    en: 'The team checks the source, the date and the human impact. A suggestion is never shown as a museum fact: if accepted, it appears as a “visitor suggestion”.',
  },
  fSent: {
    fr: 'Merci ! Votre proposition est enregistrée « en attente de relecture ». Elle n’est pas publiée : elle le sera seulement si l’équipe la valide.',
    ar: 'شكرًا! سُجّل اقتراحك «بانتظار المراجعة». لم يُنشر: سيُنشر فقط إذا اعتمده الفريق.',
    en: 'Thank you! Your suggestion is saved as “awaiting review”. It is not published: it will be only if the team approves it.',
  },
  approvedTitle: { fr: 'Propositions de visiteurs acceptées', ar: 'اقتراحات الزوار المقبولة', en: 'Accepted visitor suggestions' },
  approvedNote: {
    fr: 'Relues et acceptées par l’équipe, ces propositions ne font pas partie de la collection sourcée du musée.',
    ar: 'راجعها الفريق وقبلها، لكنها ليست جزءًا من مجموعة المتحف الموثّقة بالمصادر.',
    en: 'Reviewed and accepted by the team, these suggestions are not part of the museum’s sourced collection.',
  },
  ideaTag: { fr: 'Proposition de visiteur', ar: 'اقتراح زائر', en: 'Visitor suggestion' },
  ideaSource: { fr: 'Source proposée', ar: 'المصدر المقترح', en: 'Suggested source' },
  homeSuggestTitle: { fr: 'Il manque une réussite ?', ar: 'هل ينقص إنجاز ما؟', en: 'Is an achievement missing?' },
  homeErasTitle: { fr: 'Trois temps, trois couleurs', ar: 'ثلاثة أزمنة وثلاثة ألوان', en: 'Three times, three colours' },

  footer: {
    fr: 'Projet pour La Nuit de l’Info 2026. Textes et illustrations originaux ; icônes Tabler (licence MIT) ; polices du système de votre appareil.',
    ar: 'مشروع لليلة المعلوميات 2026. نصوص ورسوم أصلية؛ أيقونات Tabler (رخصة MIT)؛ خطوط النظام في جهازك.',
    en: 'Project for La Nuit de l’Info 2026. Original texts and illustrations; Tabler icons (MIT licence); your device’s system fonts.',
  },
} satisfies Record<string, L>;

/** Database categories (public.categories.id) offered in the suggestion form, with translated labels. */
export const FIELDS: { id: string; name: L }[] = [
  { id: 'medicine', name: { fr: 'Médecine & santé', ar: 'الطب والصحة', en: 'Medicine & health' } },
  { id: 'space', name: { fr: 'Espace', ar: 'الفضاء', en: 'Space' } },
  { id: 'energy', name: { fr: 'Énergie & climat', ar: 'الطاقة والمناخ', en: 'Energy & climate' } },
  { id: 'ai', name: { fr: 'Intelligence artificielle', ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence' } },
  { id: 'technology', name: { fr: 'Technologie', ar: 'التكنولوجيا', en: 'Technology' } },
  { id: 'communications', name: { fr: 'Communication', ar: 'الاتصالات', en: 'Communication' } },
  { id: 'engineering', name: { fr: 'Ingénierie', ar: 'الهندسة', en: 'Engineering' } },
  { id: 'everyday', name: { fr: 'Vie quotidienne', ar: 'الحياة اليومية', en: 'Everyday life' } },
];

export type UIKey = keyof typeof UI;

export function tr(lang: Lang, key: UIKey, vars?: Record<string, string | number>): string {
  let s = UI[key][lang];
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

/** lower-case, strip Latin accents and Arabic diacritics / letter variants for search */
export function fold(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u064B-\u0655\u0670\u0640]/g, '') // Arabic short vowels, hamza marks, tatweel
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[’']/g, ' ');
}
