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
  ctaJourney: { fr: 'Commencer le voyage (60 s)', ar: 'ابدأ الرحلة (60 ثانية)', en: 'Start the journey (60 s)' },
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

  homeErasTitle: { fr: 'Trois temps, un même fil', ar: 'ثلاثة أزمنة وخيط واحد', en: 'Three times, one thread' },
  worksOne: { fr: '1 œuvre', ar: 'عمل واحد', en: '1 work' },
  worksCount: { fr: '{n} œuvres', ar: '{n} عملًا', en: '{n} works' },
  seeAll: { fr: 'Tout voir', ar: 'عرض الكل', en: 'See all' },

  ideasTitle: { fr: 'Proposez une réussite pour 2046', ar: 'اقترح إنجازًا لعام 2046', en: 'Suggest an achievement for 2046' },
  ideasIntro: {
    fr: 'Votre idée est relue par l’équipe avant toute publication. Seules les idées validées apparaissent ici.',
    ar: 'تُراجع فكرتك من قبل الفريق قبل أي نشر. لا تظهر هنا إلا الأفكار المعتمدة.',
    en: 'Your idea is reviewed by the team before anything is published. Only approved ideas appear here.',
  },
  fTitle: { fr: 'Titre de l’idée', ar: 'عنوان الفكرة', en: 'Idea title' },
  fProblem: { fr: 'Quel problème humain résout-elle ?', ar: 'ما المشكلة الإنسانية التي تحلّها؟', en: 'Which human problem does it solve?' },
  fDesc: { fr: 'Comment fonctionnerait-elle ?', ar: 'كيف ستعمل؟', en: 'How would it work?' },
  fTheme: { fr: 'Thème', ar: 'المجال', en: 'Theme' },
  fName: { fr: 'Votre prénom (facultatif, sera affiché)', ar: 'اسمك الأول (اختياري، سيُعرض)', en: 'Your first name (optional, will be shown)' },
  fChars: { fr: '{min}–{max} caractères', ar: 'من {min} إلى {max} حرفًا', en: '{min}–{max} characters' },
  fPrivacy: {
    fr: 'N’indiquez aucune donnée personnelle (adresse, téléphone…). Aucun compte n’est nécessaire.',
    ar: 'لا تكتب أي بيانات شخصية (عنوان، هاتف…). لا حاجة إلى حساب.',
    en: 'Do not include personal data (address, phone…). No account is needed.',
  },
  fSend: { fr: 'Envoyer pour relecture', ar: 'أرسل للمراجعة', en: 'Send for review' },
  fSending: { fr: 'Envoi…', ar: 'جارٍ الإرسال…', en: 'Sending…' },
  fSent: {
    fr: 'Merci ! Votre idée est en attente de relecture. Elle apparaîtra ici si elle est validée.',
    ar: 'شكرًا! فكرتك بانتظار المراجعة، وستظهر هنا إذا اعتُمدت.',
    en: 'Thank you! Your idea is awaiting review. It will appear here if approved.',
  },
  fError: {
    fr: 'L’envoi a échoué. Vérifiez votre connexion et réessayez.',
    ar: 'تعذّر الإرسال. تحقّق من اتصالك وأعد المحاولة.',
    en: 'Sending failed. Check your connection and try again.',
  },
  fWait: { fr: 'Merci de patienter une minute avant un nouvel envoi.', ar: 'يرجى الانتظار دقيقة قبل إرسال جديد.', en: 'Please wait a minute before sending again.' },
  fInvalid: { fr: 'Vérifiez la longueur des champs.', ar: 'تحقّق من طول الحقول.', en: 'Check the length of the fields.' },
  approvedTitle: { fr: 'Idées des visiteurs, validées', ar: 'أفكار الزوار المعتمدة', en: 'Visitors’ ideas, approved' },
  approvedNone: { fr: 'Aucune idée validée pour l’instant.', ar: 'لا توجد أفكار معتمدة حتى الآن.', en: 'No approved ideas yet.' },
  approvedError: { fr: 'Les idées n’ont pas pu être chargées.', ar: 'تعذّر تحميل الأفكار.', en: 'Ideas could not be loaded.' },
  approvedBy: { fr: 'par {name}', ar: 'من {name}', en: 'by {name}' },
  ideaTag: { fr: 'Idée de visiteur', ar: 'فكرة زائر', en: 'Visitor idea' },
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

  footer: {
    fr: 'Projet pour La Nuit de l’Info 2026. Textes et illustrations originaux ; icônes Lucide (licence ISC) ; polices du système de votre appareil.',
    ar: 'مشروع لليلة المعلوميات 2026. نصوص ورسوم أصلية؛ أيقونات Lucide (رخصة ISC)؛ خطوط النظام في جهازك.',
    en: 'Project for La Nuit de l’Info 2026. Original texts and illustrations; Lucide icons (ISC licence); your device’s system fonts.',
  },
} satisfies Record<string, L>;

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
