/*
 * Every text of NEXORA AI in 4 languages. Add a language = add a column here (checked by `npm test`).
 * Hassaniya (hsn) is an approximation written by the team, not a validated translation:
 * the interface says so wherever Hassaniya is used.
 */
import type { AiLang } from './types';

type T = Record<AiLang, string>;
const s = (fr: string, en: string, ar: string, hsn: string): T => ({ fr, en, ar, hsn });

export const AI_LANG_META: Record<AiLang, { label: string; name: string; speech: string }> = {
  fr: { label: 'FR', name: 'Français', speech: 'fr-FR' },
  en: { label: 'EN', name: 'English', speech: 'en-GB' },
  ar: { label: 'ع', name: 'العربية', speech: 'ar-SA' },
  hsn: { label: 'حس', name: 'الحسانية', speech: 'ar-SA' },
};

export const AS = {
  // ── shell ──
  brand: s('NEXORA AI', 'NEXORA AI', 'NEXORA AI', 'NEXORA AI'),
  brandSub: s('Intelligence for Everyone', 'Intelligence for Everyone', 'ذكاء للجميع', 'ذكاء لكل حد'),
  tagline: s(
    'L’intelligence artificielle accessible à tous, partout, même sans Internet.',
    'Artificial intelligence for everyone, everywhere, even without Internet.',
    'ذكاء اصطناعي في متناول الجميع، في كل مكان، حتى بدون إنترنت.',
    'ذكاء اصطناعي لكل حد، فكل مكان، ولو ما كان إنترنت.',
  ),
  tabChat: s('Assistant', 'Assistant', 'المساعد', 'المساعد'),
  tabLibrary: s('Documents', 'Documents', 'الوثائق', 'الوثايق'),
  tabModes: s('En ligne / hors ligne', 'Online / offline', 'متصل / غير متصل', 'متصل / ماهو متصل'),
  tabDemo: s('Démo & mesures', 'Demo & metrics', 'العرض والقياسات', 'العرض والقياسات'),
  subnav: s('Sections de NEXORA AI', 'NEXORA AI sections', 'أقسام NEXORA AI', 'أقسام NEXORA AI'),
  online: s('En ligne', 'Online', 'متصل', 'متصل'),
  offline: s('Hors ligne', 'Offline', 'غير متصل', 'ماهو متصل'),
  offlineReady: s('Prêt hors ligne', 'Ready offline', 'جاهز دون اتصال', 'واجد بلا إنترنت'),
  offlineNotReady: s('Hors ligne : pas encore prêt', 'Offline: not ready yet', 'العمل دون اتصال غير جاهز بعد', 'بلا إنترنت: ماهو واجد ذرك'),
  simulated: s('(simulé)', '(simulated)', '(محاكاة)', '(محاكاة)'),
  hsnWarn: s(
    'Hassaniya : traduction approximative rédigée par l’équipe, à relire par un locuteur natif.',
    'Hassaniya: approximate translation written by the team, to be checked by a native speaker.',
    'الحسانية: ترجمة تقريبية من إعداد الفريق، تحتاج إلى مراجعة من متحدث أصلي.',
    'الحسانية: ترجمة تقريبية من الفريق، لازم يراجعه حد يتكلم الحسانية.',
  ),
  museumFallback: s(
    '', '',
    'محتوى المتحف متوفر حاليًا بالفرنسية والإنجليزية. يمكنك طرح أسئلتك بالعربية على NEXORA AI.',
    'محتوى المتحف ذرك بالفرنسية والإنجليزية. اسأل NEXORA AI بالحسانية ولا بالعربية.',
  ),
  askAi: s('Demander à NEXORA AI', 'Ask NEXORA AI', 'اسأل NEXORA AI', 'اسأل NEXORA AI'),

  // ── chat ──
  inputLabel: s('Votre question', 'Your question', 'سؤالك', 'سؤالك'),
  placeholder: s(
    'Posez une question, ou collez un texte à résumer…',
    'Ask a question, or paste a text to summarise…',
    'اطرح سؤالاً، أو الصق نصًا لتلخيصه…',
    'اسأل، ولا حط نص باش نلخصو…',
  ),
  send: s('Envoyer', 'Send', 'إرسال', 'ارسل'),
  newChat: s('Nouvelle conversation', 'New conversation', 'محادثة جديدة', 'محادثة جديدة'),
  history: s('Historique', 'History', 'السجل', 'السجل'),
  noHistory: s('Aucune conversation enregistrée.', 'No saved conversation.', 'لا توجد محادثات محفوظة.', 'ما كاين حت محادثة.'),
  deleteConv: s('Supprimer cette conversation', 'Delete this conversation', 'حذف هذه المحادثة', 'امسح ذي المحادثة'),
  clearAll: s('Effacer toutes les conversations', 'Delete all conversations', 'حذف جميع المحادثات', 'امسح كامل المحادثات'),
  confirmClear: s('Confirmer l’effacement', 'Confirm deletion', 'تأكيد الحذف', 'أكد المسح'),
  cancel: s('Annuler', 'Cancel', 'إلغاء', 'خلّي'),
  cleared: s('Conversations effacées de cet appareil.', 'Conversations deleted from this device.', 'تم حذف المحادثات من هذا الجهاز.', 'المحادثات تمسحو من ذا الجهاز.'),
  copy: s('Copier', 'Copy', 'نسخ', 'انسخ'),
  copied: s('Copié', 'Copied', 'تم النسخ', 'تنسخ'),
  copyFail: s('Copie impossible', 'Copy failed', 'تعذر النسخ', 'ما تنسخ'),
  read: s('Écouter', 'Listen', 'استمع', 'اسمع'),
  stop: s('Arrêter', 'Stop', 'إيقاف', 'وگف'),
  noVoice: s(
    'Aucune voix de synthèse disponible pour cette langue sur cet appareil.',
    'No speech voice is available for this language on this device.',
    'لا يتوفر صوت قراءة لهذه اللغة على هذا الجهاز.',
    'ما كاين صوت لذي اللغة فذا الجهاز.',
  ),
  you: s('Vous', 'You', 'أنت', 'انت'),
  thinking: s('Recherche dans les documents locaux…', 'Searching local documents…', 'جارٍ البحث في الوثائق المحلية…', 'نفتش فالوثايق المحلية…'),
  suggestTitle: s('Essayez par exemple', 'Try for example', 'جرّب مثلاً', 'جرب مثلا'),
  welcomeTitle: s('Bonjour, je suis NEXORA AI', 'Hello, I am NEXORA AI', 'مرحبًا، أنا NEXORA AI', 'مرحبا، أنا NEXORA AI'),
  welcomeText: s(
    'Le guide du musée HUMANITY 2046. Je réponds à partir de documents enregistrés sur votre appareil : je fonctionne aussi sans Internet. Je ne suis pas un grand modèle de langage, et je le dis quand je ne sais pas.',
    'The guide of the HUMANITY 2046 museum. I answer from documents stored on your device, so I also work without Internet. I am not a large language model, and I say so when I do not know.',
    'دليل متحف HUMANITY 2046. أجيب انطلاقًا من وثائق محفوظة على جهازك، لذلك أعمل أيضًا بدون إنترنت. لست نموذجًا لغويًا كبيرًا، وأقول ذلك عندما لا أعرف.',
    'دليل متحف HUMANITY 2046. نجاوب من وثايق محفوظة فجهازك، ونخدم ولو ما كان إنترنت. ماني نموذج لغوي كبير، وانگول إلين ما نعرف.',
  ),
  confidence: s('Fiabilité', 'Reliability', 'درجة الثقة', 'الثقة'),
  confHigh: s('élevée', 'high', 'مرتفعة', 'زينة'),
  confMid: s('moyenne', 'medium', 'متوسطة', 'متوسطة'),
  confLow: s('faible', 'low', 'منخفضة', 'ضعيفة'),
  sources: s('Sources', 'Sources', 'المصادر', 'المصادر'),
  openPage: s('Ouvrir', 'Open', 'فتح', 'افتح'),
  answeredIn: s('Réponse locale en {ms} ms', 'Local answer in {ms} ms', 'إجابة محلية في {ms} ملّي ثانية', 'جواب محلي ف {ms} ملي ثانية'),
  engineNote: s(
    'Moteur local : règles + recherche documentaire (BM25). Aucun modèle distant, aucune donnée envoyée.',
    'Local engine: rules + document search (BM25). No remote model, no data sent.',
    'محرك محلي: قواعد + بحث في الوثائق (BM25). لا نموذج بعيد ولا إرسال للبيانات.',
    'محرك محلي: قواعد + تفتيش فالوثايق (BM25). ما كاين نموذج بعيد، وما يتصيفط حت شي.',
  ),
  privacyLine: s(
    'Vos conversations restent sur cet appareil (IndexedDB). Rien n’est envoyé à un serveur.',
    'Your conversations stay on this device (IndexedDB). Nothing is sent to a server.',
    'تبقى محادثاتك على هذا الجهاز (IndexedDB). لا يُرسل أي شيء إلى خادم.',
    'محادثاتك تگعد فذا الجهاز (IndexedDB). ما يتصيفط حت شي لخادم.',
  ),
  storageMemory: s(
    'Stockage local indisponible (navigation privée ?) : les conversations seront perdues à la fermeture de l’onglet.',
    'Local storage unavailable (private browsing?): conversations will be lost when the tab closes.',
    'التخزين المحلي غير متاح (تصفح خاص؟): ستضيع المحادثات عند إغلاق الصفحة.',
    'التخزين المحلي ماهو متاح: المحادثات يمشو إلين تسكر الصفحة.',
  ),
  untitled: s('Conversation', 'Conversation', 'محادثة', 'محادثة'),
  replyLang: s('Langue des réponses', 'Answer language', 'لغة الإجابات', 'لغة الجواب'),

  // ── library ──
  libTitle: s('Base documentaire locale', 'Local document base', 'قاعدة الوثائق المحلية', 'قاعدة الوثايق المحلية'),
  libIntro: s(
    'Tout ce que NEXORA AI sait est ici, sur votre appareil. Ajoutez vos propres textes (cours, notices, articles) : ils sont indexés localement et ne quittent jamais l’appareil.',
    'Everything NEXORA AI knows is here, on your device. Add your own texts (lessons, leaflets, articles): they are indexed locally and never leave the device.',
    'كل ما يعرفه NEXORA AI موجود هنا على جهازك. أضف نصوصك (دروس، نشرات، مقالات): تُفهرس محليًا ولا تغادر الجهاز أبدًا.',
    'كامل اللي يعرف NEXORA AI هون فجهازك. زيد نصوصك (دروس، أوراق، مقالات): تتفهرس محليا وما تخرج من الجهاز.',
  ),
  libBuiltin: s('Documents intégrés', 'Built-in documents', 'الوثائق المدمجة', 'الوثايق المدمجة'),
  libMine: s('Mes documents', 'My documents', 'وثائقي', 'وثايقي'),
  libNone: s('Aucun document ajouté pour l’instant.', 'No document added yet.', 'لم تُضف أي وثيقة بعد.', 'ما زدت حت وثيقة ذرك.'),
  libAdd: s('Ajouter un document', 'Add a document', 'إضافة وثيقة', 'زيد وثيقة'),
  libDocTitle: s('Titre', 'Title', 'العنوان', 'العنوان'),
  libDocText: s('Texte', 'Text', 'النص', 'النص'),
  libFile: s('…ou choisir un fichier texte (.txt, .md)', '…or choose a text file (.txt, .md)', '…أو اختر ملفًا نصيًا (.txt, .md)', '…ولا اختار ملف نص (.txt, .md)'),
  libSave: s('Indexer localement', 'Index locally', 'فهرسة محليًا', 'فهرس محليا'),
  libDelete: s('Supprimer', 'Delete', 'حذف', 'امسح'),
  libSummarize: s('Résumer', 'Summarise', 'تلخيص', 'لخص'),
  libAsk: s('Interroger', 'Ask', 'اسأل', 'اسأل'),
  libSaved: s('Document indexé : {n} documents au total.', 'Document indexed: {n} documents in total.', 'تمت الفهرسة: {n} وثيقة في المجموع.', 'تفهرست: {n} وثيقة فالمجموع.'),
  libTooBig: s('Texte trop long (100 000 caractères au plus).', 'Text too long (100,000 characters at most).', 'النص طويل جدًا (100000 حرف كحد أقصى).', 'النص طويل بزاف (100000 حرف أكثر شي).'),
  libNeed: s('Ajoutez un titre et au moins 40 caractères de texte.', 'Add a title and at least 40 characters of text.', 'أضف عنوانًا و40 حرفًا على الأقل.', 'زيد عنوان و40 حرف على الأقل.'),
  libKinds: s('Musée : {m} · Guide : {g} · Sujet national : {n} · Les vôtres : {u}', 'Museum: {m} · Guide: {g} · National topic: {n} · Yours: {u}', 'المتحف: {m} · الدليل: {g} · الموضوع الوطني: {n} · وثائقك: {u}', 'المتحف: {m} · الدليل: {g} · الموضوع الوطني: {n} · وثايقك: {u}'),
  libFilter: s('Filtrer les documents', 'Filter documents', 'تصفية الوثائق', 'صفّي الوثايق'),

  // ── modes ──
  modesTitle: s('Ce qui marche en ligne et hors ligne', 'What works online and offline', 'ما يعمل مع الاتصال وبدونه', 'شنهو اللي يخدم بالإنترنت وبلاه'),
  modesIntro: s(
    'Après une première visite, l’application est enregistrée sur l’appareil. Voici, sans exagération, ce qui fonctionne dans chaque mode.',
    'After a first visit, the app is stored on the device. Here is, without exaggeration, what works in each mode.',
    'بعد الزيارة الأولى، يُحفظ التطبيق على الجهاز. إليك بدون مبالغة ما يعمل في كل وضع.',
    'من بعد أول زيارة، التطبيق يتحفظ فالجهاز. هذا، بلا زيادة، اللي يخدم فكل حالة.',
  ),
  modeFeature: s('Fonction', 'Feature', 'الوظيفة', 'الوظيفة'),
  modeOn: s('En ligne', 'Online', 'متصل', 'متصل'),
  modeOff: s('Hors ligne', 'Offline', 'غير متصل', 'ماهو متصل'),
  yes: s('Oui', 'Yes', 'نعم', 'آه'),
  no: s('Non', 'No', 'لا', 'لا'),
  partial: s('Partiel', 'Partial', 'جزئي', 'شي منو'),
  queued: s('Mis en file, envoyé au retour du réseau', 'Queued, sent when back online', 'في قائمة الانتظار، يُرسل عند عودة الاتصال', 'فالانتظار، يتصيفط إلين يرجع الإنترنت'),
  privacyTitle: s('Données et moteur', 'Data and engine', 'البيانات والمحرك', 'البيانات والمحرك'),
  safariTitle: s('Safari et iPhone', 'Safari and iPhone', 'Safari وiPhone', 'Safari وiPhone'),
  safariText: s(
    'Sur iPhone, ajoutez le site à l’écran d’accueil (Partager → Sur l’écran d’accueil) : Safari peut effacer les données d’un site non installé après 7 jours sans visite. Le bouton « Conserver les données » demande au navigateur de ne pas les effacer, quand il le permet.',
    'On iPhone, add the site to the home screen (Share → Add to Home Screen): Safari may erase the data of a site that is not installed after 7 days without a visit. The "Keep data" button asks the browser not to erase it, when it allows.',
    'على iPhone، أضف الموقع إلى الشاشة الرئيسية (مشاركة ← إضافة إلى الشاشة الرئيسية): قد يحذف Safari بيانات موقع غير مثبت بعد 7 أيام دون زيارة. زر «الاحتفاظ بالبيانات» يطلب من المتصفح عدم حذفها إن سمح بذلك.',
    'فiPhone، زيد الموقع للشاشة الرئيسية (مشاركة ← الشاشة الرئيسية): Safari يمكن يمسح بيانات موقع ماهو مثبت من بعد 7 أيام بلا زيارة. زر «احفظ البيانات» يطلب من المتصفح ما يمسحها، إلين يقبل.',
  ),
  install: s('Installer l’application', 'Install the app', 'تثبيت التطبيق', 'ثبّت التطبيق'),
  persist: s('Conserver les données', 'Keep data', 'الاحتفاظ بالبيانات', 'احفظ البيانات'),
  persistYes: s('Le navigateur conservera les données.', 'The browser will keep the data.', 'سيحتفظ المتصفح بالبيانات.', 'المتصفح ألا يحفظ البيانات.'),
  persistNo: s('Le navigateur n’a pas accordé le stockage persistant (il décide seul, souvent après installation).', 'The browser did not grant persistent storage (it decides on its own, often after install).', 'لم يمنح المتصفح التخزين الدائم (يقرر بنفسه، غالبًا بعد التثبيت).', 'المتصفح ما عط التخزين الدايم (هو اللي يقرر، أغلب المرات من بعد التثبيت).'),
  persistNA: s('Non pris en charge par ce navigateur.', 'Not supported by this browser.', 'غير مدعوم في هذا المتصفح.', 'ماهو مدعوم فذا المتصفح.'),

  // ── demo ──
  demoTitle: s('Démonstration et mesures réelles', 'Demo and real measurements', 'العرض والقياسات الحقيقية', 'العرض والقياسات الحقيقية'),
  demoIntro: s(
    'Toutes les valeurs sont mesurées maintenant, dans ce navigateur. Quand une mesure n’existe pas sur ce navigateur, c’est écrit « indisponible ».',
    'Every value is measured now, in this browser. When a measurement does not exist in this browser, it says "unavailable".',
    'كل القيم مقاسة الآن في هذا المتصفح. عندما لا يوفر المتصفح قياسًا ما، يُكتب «غير متاح».',
    'كامل القيم مقاسة ذرك فذا المتصفح. إلين ما كان قياس، يتكتب «ماهو متاح».',
  ),
  na: s('indisponible', 'unavailable', 'غير متاح', 'ماهو متاح'),
  reset: s('Recommencer', 'Start again', 'إعادة البدء', 'عاود من الأول'),
  refresh: s('Mesurer à nouveau', 'Measure again', 'إعادة القياس', 'عاود القياس'),
  mStatus: s('Réseau', 'Network', 'الشبكة', 'الشبكة'),
  mSw: s('Service Worker', 'Service Worker', 'Service Worker', 'Service Worker'),
  mSwActive: s('actif, contrôle la page', 'active, controls the page', 'نشط ويتحكم في الصفحة', 'خدام'),
  mSwInstalling: s('installé, actif au prochain chargement', 'installed, active on next load', 'مثبت، ينشط عند التحميل التالي', 'مثبت، يخدم فالتحميل الجاي'),
  mSwNone: s('non enregistré (mode développement ou navigateur non compatible)', 'not registered (dev mode or unsupported browser)', 'غير مسجل (وضع التطوير أو متصفح غير مدعوم)', 'ماهو مسجل'),
  mCache: s('Fichiers en cache hors ligne', 'Files cached for offline', 'الملفات المخزنة للعمل دون اتصال', 'الملفات المخزنة'),
  mCacheVal: s('{n} fichiers · {size}', '{n} files · {size}', '{n} ملف · {size}', '{n} ملف · {size}'),
  mStorage: s('Stockage utilisé / quota', 'Storage used / quota', 'التخزين المستخدم / الحصة', 'التخزين المستعمل / الحصة'),
  mDocs: s('Documents indexés', 'Indexed documents', 'الوثائق المفهرسة', 'الوثايق المفهرسة'),
  mDocsVal: s('{n} documents · {t} termes · index construit en {ms} ms', '{n} documents · {t} terms · index built in {ms} ms', '{n} وثيقة · {t} مصطلح · بُني الفهرس في {ms} ملّي ثانية', '{n} وثيقة · {t} كلمة · الفهرس تبنى ف {ms} ملي ثانية'),
  mConvs: s('Conversations locales', 'Local conversations', 'المحادثات المحلية', 'المحادثات المحلية'),
  mConvsVal: s('{n} conversations · {m} messages', '{n} conversations · {m} messages', '{n} محادثة · {m} رسالة', '{n} محادثة · {m} رسالة'),
  mResp: s('Temps de réponse mesuré', 'Measured response time', 'زمن الاستجابة المقاس', 'وقت الجواب المقاس'),
  mRespVal: s('médiane {med} ms · max {max} ms · {n} réponses', 'median {med} ms · max {max} ms · {n} answers', 'الوسيط {med} ملّي ثانية · الأقصى {max} · {n} إجابة', 'الوسط {med} ملي ثانية · الأكثر {max} · {n} جواب'),
  mRespNone: s('aucune réponse encore : lancez le test ci-dessous', 'no answer yet: run the test below', 'لا إجابات بعد: شغّل الاختبار أدناه', 'ما كاين جواب ذرك: شغل الاختبار التحت'),
  mMem: s('Mémoire JavaScript (tas)', 'JavaScript memory (heap)', 'ذاكرة JavaScript', 'ذاكرة JavaScript'),
  mMemNA: s('indisponible : seul Chrome/Edge expose cette mesure', 'unavailable: only Chrome/Edge expose this', 'غير متاح: فقط Chrome وEdge يوفران هذا القياس', 'ماهو متاح: غير Chrome وEdge'),
  mRes: s('Ressources chargées sur cette page', 'Resources loaded on this page', 'الموارد المحملة في هذه الصفحة', 'الموارد المحملة فذي الصفحة'),
  mResVal: s('{n} fichiers · transférés {tx} · décompressés {dec}', '{n} files · transferred {tx} · decoded {dec}', '{n} ملف · المنقول {tx} · بعد فك الضغط {dec}', '{n} ملف · المنقول {tx} · مفكوك {dec}'),
  mNet: s('Requêtes vers d’autres serveurs depuis l’ouverture', 'Requests to other servers since opening', 'طلبات إلى خوادم أخرى منذ الفتح', 'طلبات لخوادم أخرى من الفتح'),
  mBiggest: s('Plus gros fichiers', 'Largest files', 'أكبر الملفات', 'أكبر الملفات'),
  mSync: s('Synchronisation', 'Sync', 'المزامنة', 'المزامنة'),
  mSyncVal: s('{n} envoi(s) en attente · dernier envoi : {last}', '{n} pending send(s) · last sent: {last}', '{n} إرسال معلق · آخر إرسال: {last}', '{n} فالانتظار · آخر إرسال: {last}'),
  never: s('jamais', 'never', 'أبدًا', 'ابدا'),
  syncNow: s('Synchroniser maintenant', 'Sync now', 'زامن الآن', 'زامن ذرك'),
  selfTest: s('Tester le fonctionnement hors ligne', 'Test offline operation', 'اختبار العمل دون اتصال', 'اختبر الخدمة بلا إنترنت'),
  selfTestIntro: s(
    'Ce test coupe l’accès réseau de l’application (simulation), puis vérifie réellement : page en cache, moteur de réponses, stockage local et recherche. Pour une preuve complète devant le jury, activez aussi le mode avion (scénarios ci-dessous).',
    'This test cuts the app’s network access (simulation), then really checks: cached page, answer engine, local storage and search. For full proof in front of the jury, also switch on airplane mode (scenarios below).',
    'يقطع هذا الاختبار وصول التطبيق إلى الشبكة (محاكاة)، ثم يتحقق فعليًا من: الصفحة المخزنة، محرك الإجابات، التخزين المحلي والبحث. لإثبات كامل أمام لجنة التحكيم، فعّل أيضًا وضع الطيران (السيناريوهات أدناه).',
    'ذا الاختبار يگطع الشبكة عن التطبيق (محاكاة)، ويتأكد بصح من: الصفحة المخزنة، محرك الأجوبة، التخزين المحلي والتفتيش. باش تبين للجنة، شعل حت وضع الطيران.',
  ),
  running: s('Test en cours…', 'Running…', 'جارٍ الاختبار…', 'الاختبار ماشي…'),
  pass: s('réussi', 'passed', 'نجح', 'نجح'),
  fail: s('échec', 'failed', 'فشل', 'فشل'),
  tCache: s('Page d’accueil servie depuis le cache', 'Home page served from cache', 'الصفحة الرئيسية من التخزين المؤقت', 'الصفحة الرئيسية من الكاش'),
  tEngine: s('Réponse du moteur local sans réseau', 'Local engine answer without network', 'إجابة المحرك المحلي دون شبكة', 'جواب المحرك المحلي بلا شبكة'),
  tStore: s('Écriture puis lecture IndexedDB', 'IndexedDB write then read', 'كتابة ثم قراءة IndexedDB', 'كتابة وقراية IndexedDB'),
  tSearch: s('Recherche dans {n} documents', 'Search in {n} documents', 'بحث في {n} وثيقة', 'تفتيش ف {n} وثيقة'),
  tNet: s('Appel réseau bloqué proprement (message clair, pas de plantage)', 'Network call blocked cleanly (clear message, no crash)', 'حجب طلب الشبكة بشكل سليم (رسالة واضحة دون انهيار)', 'طلب الشبكة تحبس بلا مشاكل'),
  simOffline: s('Simuler hors ligne dans l’app', 'Simulate offline in the app', 'محاكاة عدم الاتصال في التطبيق', 'حاكي بلا إنترنت'),
  simOn: s('Simulation hors ligne active : l’application ne fait plus aucune requête réseau.', 'Offline simulation on: the app makes no network request.', 'محاكاة عدم الاتصال مفعلة: لا يرسل التطبيق أي طلب شبكة.', 'المحاكاة شاعلة: التطبيق ما يرسل حت طلب.'),
  scenTitle: s('Scénario de démonstration devant le jury', 'Demo scenario for the jury', 'سيناريو العرض أمام لجنة التحكيم', 'سيناريو العرض قدام اللجنة'),
  scenA: s('A · Connexion active : ouvrir NEXORA AI, poser une question.', 'A · Online: open NEXORA AI, ask a question.', 'أ · الاتصال نشط: افتح NEXORA AI واطرح سؤالاً.', 'أ · الإنترنت شاعل: افتح NEXORA AI واسأل.'),
  scenB: s('B · Activer le mode avion (ou couper le Wi-Fi).', 'B · Switch on airplane mode (or turn Wi-Fi off).', 'ب · فعّل وضع الطيران (أو أوقف الواي فاي).', 'ب · شعل وضع الطيران (ولا طفي الواي فاي).'),
  scenC: s('C · Hors ligne : poser une question, résumer un texte, recharger la page.', 'C · Offline: ask a question, summarise a text, reload the page.', 'ج · دون اتصال: اطرح سؤالاً، لخّص نصًا، أعد تحميل الصفحة.', 'ج · بلا إنترنت: اسأل، لخص نص، عاود حمل الصفحة.'),
  scenD: s('D · Rétablir la connexion : les envois en attente partent seuls.', 'D · Back online: pending sends go out on their own.', 'د · أعد الاتصال: تُرسل العناصر المعلقة تلقائيًا.', 'د · رجع الإنترنت: اللي فالانتظار يتصيفط وحدو.'),
  scenSeen: s('observé', 'observed', 'تمت ملاحظته', 'تشاف'),
  scenWait: s('en attente', 'waiting', 'في الانتظار', 'فالانتظار'),
  bytes: s('o', 'B', 'بايت', 'بايت'),
};

export type AsKey = keyof typeof AS;

export function as(lang: AiLang, k: AsKey, v?: Record<string, string | number>): string {
  let out = AS[k][lang] || AS[k].fr;
  if (v) for (const [a, b] of Object.entries(v)) out = out.split(`{${a}}`).join(String(b));
  return out;
}

/** Suggested questions, per language. Each one is answerable by the local documents. */
export const SUGGEST: Record<AiLang, string[]> = {
  fr: ['Explique-moi CRISPR simplement', 'Quelles salles visiter en 5 minutes ?', 'Résume l’œuvre sur le télescope James Webb', 'Traduis « vaccin » en arabe', 'Fais-moi un quiz sur l’ARN messager', 'Que fonctionne sans Internet ?'],
  en: ['Explain CRISPR simply', 'Which tour lasts 5 minutes?', 'Summarise the James Webb telescope work', 'Translate "vaccine" into Arabic', 'Quiz me on mRNA', 'What works without Internet?'],
  ar: ['اشرح لي اللقاح بالحمض النووي الريبي المرسال', 'ما هي الزيارات المتاحة في المتحف؟', 'ترجم «تلسكوب» إلى الفرنسية', 'ما الذي يعمل بدون إنترنت؟', 'كيف تحمي بياناتي؟', 'ما هو الذكاء الاصطناعي المقتصد؟'],
  hsn: ['شنهو الذكاء الاصطناعي المقتصد؟', 'شنهو اللي يخدم بلا إنترنت؟', 'ترجم «لقاح» للفرنسية', 'كيفاش نزور المتحف؟'],
};
