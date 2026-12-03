/*
 * The NEXORA guide: short texts written by the team about the museum, the app and digital skills.
 * They carry no external source on purpose: the assistant labels them "NEXORA guide (written by the team)".
 * One entry per language; `g(id, lang, title, body, tags, href)`.
 */
import type { Doc } from '../types';

const g = (id: string, lang: Doc['lang'], title: string, body: string, tags = '', href?: string): Doc =>
  ({ id: `guide:${id}:${lang}`, kind: 'guide', lang, title, body, tags, href });

export const GUIDE: Doc[] = [
  // ── What NEXORA AI is ──
  g('about', 'fr', 'Qu’est-ce que NEXORA AI ?',
    'NEXORA AI est l’assistant du musée HUMANITY 2046. Il répond à partir d’une base documentaire enregistrée sur votre appareil : les 29 œuvres du musée avec leurs sources, ce guide, et les documents que vous ajoutez. Il fonctionne avec un moteur local fait de règles et d’une recherche documentaire (BM25), sans grand modèle de langage et sans serveur. Il sait expliquer une notion, résumer un texte, traduire des termes grâce à un glossaire, proposer un quiz, orienter dans le musée et répondre aux questions fréquentes. Quand les documents ne couvrent pas une question, il le dit au lieu d’inventer.',
    'assistant ia chatbot nexora qui es-tu capacites fonctionnalites aide', '#/ai'),
  g('about', 'en', 'What is NEXORA AI?',
    'NEXORA AI is the assistant of the HUMANITY 2046 museum. It answers from a document base stored on your device: the 29 museum works with their sources, this guide, and the documents you add. It runs a local engine made of rules and document search (BM25), with no large language model and no server. It can explain a notion, summarise a text, translate terms with a glossary, offer a quiz, guide you through the museum and answer frequent questions. When the documents do not cover a question, it says so instead of making something up.',
    'assistant ai chatbot nexora who are you features help', '#/ai'),
  g('about', 'ar', 'ما هو NEXORA AI؟',
    'NEXORA AI هو مساعد متحف HUMANITY 2046. يجيب انطلاقًا من قاعدة وثائق محفوظة على جهازك: أعمال المتحف التسعة والعشرون مع مصادرها، وهذا الدليل، والوثائق التي تضيفها. يعمل بمحرك محلي يتكون من قواعد وبحث في الوثائق (BM25)، دون نموذج لغوي كبير ودون خادم. يستطيع شرح مفهوم، وتلخيص نص، وترجمة مصطلحات بواسطة معجم، واقتراح اختبار، والإرشاد داخل المتحف، والإجابة عن الأسئلة الشائعة. وعندما لا تغطي الوثائق سؤالًا ما، يقول ذلك بدل أن يختلق إجابة.',
    'مساعد ذكاء اصطناعي من انت ماذا تستطيع مساعدة', '#/ai'),
  g('about', 'hsn', 'شنهو NEXORA AI؟',
    'NEXORA AI هو مساعد متحف HUMANITY 2046. يجاوب من وثايق محفوظة فجهازك: أعمال المتحف، والدليل، والوثايق اللي تزيد انت. يخدم بمحرك محلي، بلا نموذج لغوي كبير وبلا خادم. يشرح، يلخص، يترجم كلمات، يعطي اختبار، ويوريك المتحف. وإلين ما يعرف، يگول ما نعرف.',
    'مساعد شنهو انت', '#/ai'),

  // ── Offline ──
  g('offline', 'fr', 'Utiliser NEXORA sans Internet',
    'Après une première visite en ligne, le site est enregistré sur l’appareil par un Service Worker : pages, code, polices et base documentaire. Vous pouvez ensuite activer le mode avion et continuer à poser des questions, résumer des textes, traduire des termes, faire un quiz, consulter vos conversations et parcourir le musée. Les photos déjà vues restent disponibles. Ce qui demande un serveur ne fonctionne pas hors ligne : lire les idées publiées par les visiteurs et la modération. Une proposition d’idée envoyée hors ligne est gardée sur l’appareil et partira automatiquement au retour de la connexion. Sur iPhone, ajoutez le site à l’écran d’accueil pour que Safari ne l’efface pas.',
    'hors ligne offline sans internet mode avion connexion reseau pwa installer cache', '#/ai/modes'),
  g('offline', 'en', 'Using NEXORA without Internet',
    'After a first visit online, the site is stored on the device by a Service Worker: pages, code, fonts and the document base. You can then switch on airplane mode and keep asking questions, summarising texts, translating terms, taking a quiz, reading your conversations and visiting the museum. Photos you already viewed stay available. What needs a server does not work offline: reading ideas published by visitors and moderation. An idea submitted offline is kept on the device and sent automatically when the connection returns. On iPhone, add the site to the home screen so that Safari does not erase it.',
    'offline without internet airplane mode network pwa install cache', '#/ai/modes'),
  g('offline', 'ar', 'استعمال NEXORA بدون إنترنت',
    'بعد زيارة أولى مع الاتصال، يحفظ Service Worker الموقع على الجهاز: الصفحات والشيفرة والخطوط وقاعدة الوثائق. يمكنك بعد ذلك تفعيل وضع الطيران ومواصلة طرح الأسئلة، وتلخيص النصوص، وترجمة المصطلحات، وإجراء الاختبارات، وقراءة محادثاتك، وزيارة المتحف. تبقى الصور التي شاهدتها متاحة. أما ما يحتاج إلى خادم فلا يعمل دون اتصال: قراءة أفكار الزوار المنشورة والإشراف. الفكرة المرسلة دون اتصال تُحفظ على الجهاز وتُرسل تلقائيًا عند عودة الاتصال. على iPhone، أضف الموقع إلى الشاشة الرئيسية حتى لا يحذفه Safari.',
    'بدون انترنت دون اتصال وضع الطيران شبكة تثبيت يعمل', '#/ai/modes'),
  g('offline', 'hsn', 'NEXORA بلا إنترنت',
    'من بعد أول زيارة بالإنترنت، الموقع يتحفظ فالجهاز. من بعد تگدر تشعل وضع الطيران وتواصل: تسأل، تلخص، تترجم، تدير اختبار، تشوف محادثاتك وتزور المتحف. اللي يحتاج خادم ما يخدم بلا إنترنت. الفكرة اللي ترسل بلا إنترنت تگعد فالجهاز وتتصيفط إلين يرجع الإنترنت. فiPhone زيد الموقع للشاشة الرئيسية.',
    'بلا انترنت وضع الطيران يخدم', '#/ai/modes'),

  // ── Privacy ──
  g('privacy', 'fr', 'Vos données et votre vie privée',
    'NEXORA AI ne demande ni compte, ni nom, ni adresse. Les conversations et les documents ajoutés sont stockés uniquement sur cet appareil, dans IndexedDB, et ne sont jamais envoyés à un serveur. Le bouton « Effacer toutes les conversations » les supprime définitivement. Le seul envoi vers un serveur est volontaire : une proposition d’idée au musée, avec le prénom facultatif que vous choisissez de donner. Les réponses indiquent leur fiabilité et leurs sources ; NEXORA AI ne fabrique jamais de source.',
    'donnees personnelles vie privee confidentialite rgpd effacer supprimer stocker securite', '#/ai/modes'),
  g('privacy', 'en', 'Your data and privacy',
    'NEXORA AI asks for no account, no name and no address. Conversations and added documents are stored only on this device, in IndexedDB, and are never sent to a server. The "Delete all conversations" button removes them for good. The only data sent to a server is voluntary: an idea submitted to the museum, with the optional first name you choose to give. Answers show their reliability and their sources; NEXORA AI never makes up a source.',
    'personal data privacy gdpr delete storage security', '#/ai/modes'),
  g('privacy', 'ar', 'بياناتك وخصوصيتك',
    'لا يطلب NEXORA AI حسابًا ولا اسمًا ولا عنوانًا. تُخزن المحادثات والوثائق المضافة على هذا الجهاز فقط، في IndexedDB، ولا تُرسل أبدًا إلى خادم. زر «حذف جميع المحادثات» يمحوها نهائيًا. الإرسال الوحيد إلى خادم يكون طوعيًا: فكرة تقترحها على المتحف، مع الاسم الاختياري الذي تختار إعطاءه. تبيّن الإجابات درجة ثقتها ومصادرها، ولا يختلق NEXORA AI أي مصدر.',
    'بيانات بياناتي شخصية خصوصية حماية تحمي حذف تخزين امان', '#/ai/modes'),
  g('privacy', 'hsn', 'بياناتك',
    'NEXORA AI ما يطلب حساب ولا اسم. المحادثات والوثايق يگعدو غير فذا الجهاز وما يتصيفطو لحت خادم. زر «امسح كامل المحادثات» يمسحهم نهائيا. ما يخترع حت مصدر.',
    'بيانات خصوصية امسح', '#/ai/modes'),

  // ── Frugal AI ──
  g('frugal', 'fr', 'L’IA frugale, c’est quoi ?',
    'Une IA frugale rend un service utile en consommant le moins possible : moins de calcul, de mémoire, de réseau et d’énergie. Au lieu d’appeler un grand modèle sur un serveur lointain, on choisit la méthode la plus simple qui suffit : des règles, une recherche par mots-clés, un petit modèle quantifié ou un algorithme classique. NEXORA AI applique ce principe : son moteur tient en quelques kilo-octets, indexe toute la base en quelques millisecondes et répond sans connexion. Les avantages : rapidité sur des téléphones modestes, coût presque nul, données qui restent sur l’appareil et fonctionnement là où le réseau est faible.',
    'ia frugale sobriete numerique energie leger petit modele quantifie green it ecologie', '#/ai/demo'),
  g('frugal', 'en', 'What is frugal AI?',
    'A frugal AI delivers a useful service while consuming as little as possible: less computing, memory, network and energy. Instead of calling a large model on a distant server, it picks the simplest method that is enough: rules, keyword search, a small quantised model or a classic algorithm. NEXORA AI follows this idea: its engine weighs a few kilobytes, indexes the whole base in a few milliseconds and answers without a connection. The benefits: speed on modest phones, almost zero cost, data that stays on the device, and it works where the network is weak.',
    'frugal ai digital sobriety energy lightweight small quantised model green', '#/ai/demo'),
  g('frugal', 'ar', 'ما هو الذكاء الاصطناعي المقتصد؟',
    'الذكاء الاصطناعي المقتصد يقدم خدمة مفيدة بأقل استهلاك ممكن: حساب أقل، وذاكرة أقل، وشبكة أقل، وطاقة أقل. بدل استدعاء نموذج كبير على خادم بعيد، نختار أبسط طريقة كافية: قواعد، أو بحث بالكلمات المفتاحية، أو نموذج صغير مضغوط، أو خوارزمية تقليدية. يطبق NEXORA AI هذا المبدأ: محركه لا يتجاوز بضعة كيلوبايتات، ويفهرس القاعدة كلها في أجزاء من الثانية، ويجيب دون اتصال. الفوائد: سرعة على الهواتف البسيطة، وتكلفة شبه منعدمة، وبيانات تبقى على الجهاز، وعمل حيث تكون الشبكة ضعيفة.',
    'ذكاء اصطناعي مقتصد خفيف طاقة نموذج صغير', '#/ai/demo'),
  g('frugal', 'hsn', 'شنهو الذكاء الاصطناعي المقتصد؟',
    'الذكاء الاصطناعي المقتصد يعطي خدمة نافعة ويستهلك شوي: حساب شوي، ذاكرة شوي، شبكة شوي، وطاقة شوي. NEXORA AI يخدم هكذا: محرك صغير، سريع، ويجاوب بلا إنترنت، حتى فالتلفونات البسيطة.',
    'مقتصد خفيف طاقة', '#/ai/demo'),

  // ── Visiting the museum ──
  g('visit', 'fr', 'Comment visiter le musée HUMANITY 2046',
    'Le musée rassemble 29 entrées de 2006 à 2046 : 21 réussites documentées avec leurs sources et 8 scénarios d’avenir, toujours signalés comme hypothèses. Pour visiter : les Salles (sciences, santé, espace, technologies, environnement), les Collections insolites, les Visites guidées de 1, 3, 5 ou 7 minutes, la Galerie du futur pour les scénarios, Explorer pour chercher et filtrer, Contribuer pour proposer une idée, et Méthode & sources pour comprendre comment les faits sont vérifiés.',
    'musee visiter salles collections visites guidees galerie futur explorer parcours plan orienter', '#/'),
  g('visit', 'en', 'How to visit the HUMANITY 2046 museum',
    'The museum gathers 29 entries from 2006 to 2046: 21 documented achievements with their sources and 8 future scenarios, always labelled as hypotheses. To visit: the Rooms (science, health, space, technology, environment), the Unusual collections, Guided tours of 1, 3, 5 or 7 minutes, the Future gallery for scenarios, Explore to search and filter, Contribute to suggest an idea, and Method & sources to see how facts are checked.',
    'museum visit rooms collections guided tours future gallery explore map', '#/'),
  g('visit', 'ar', 'كيف تزور متحف HUMANITY 2046',
    'يضم المتحف 29 عملًا من 2006 إلى 2046: 21 إنجازًا موثقًا بمصادره و8 سيناريوهات مستقبلية، مع الإشارة دائمًا إلى أنها فرضيات. للزيارة: القاعات (العلوم، الصحة، الفضاء، التكنولوجيا، البيئة)، والمجموعات الغريبة، والزيارات الموجهة لمدة 1 أو 3 أو 5 أو 7 دقائق، ورواق المستقبل للسيناريوهات، وصفحة الاستكشاف للبحث، وصفحة المساهمة لاقتراح فكرة، وصفحة المنهج والمصادر لفهم طريقة التحقق من المعلومات.',
    'متحف زيارة قاعات مجموعات زيارات موجهة رواق المستقبل استكشاف', '#/'),
  g('visit', 'hsn', 'كيفاش تزور المتحف',
    'المتحف فيه 29 عمل من 2006 حتى 2046: 21 إنجاز صحيح بمصادرو و8 سيناريوهات للمستقبل. زور القاعات، المجموعات، الزيارات الموجهة (1، 3، 5 ولا 7 دقايق)، ورواق المستقبل.',
    'متحف زيارة قاعات', '#/'),

  // ── Facts vs scenarios, checking a source ──
  g('sources', 'fr', 'Faits, scénarios et sources : comment vérifier',
    'Une réussite documentée (2006–2026) ne dit que ce que ses sources confirment : communiqué officiel, article scientifique évalué par des pairs (avec un DOI) ou page d’une institution. Un scénario (2027–2046) est une hypothèse : ses sources décrivent la science d’aujourd’hui, pas une preuve que cela arrivera. Pour vérifier une information : qui la publie, à quelle date, cite-t-elle une étude, d’autres sources indépendantes disent-elles la même chose ? Une encyclopédie seule ne suffit pas.',
    'source verifier information fiable fake news doi article scientifique scenario fait hypothese methode', '#/method'),
  g('sources', 'en', 'Facts, scenarios and sources: how to check',
    'A documented achievement (2006–2026) only states what its sources confirm: official release, peer-reviewed paper (with a DOI) or an institution’s page. A scenario (2027–2046) is a hypothesis: its sources describe today’s science, not proof that it will happen. To check a piece of information: who publishes it, when, does it cite a study, do other independent sources say the same? An encyclopaedia alone is not enough.',
    'source check information reliable fake news doi paper scenario fact hypothesis method', '#/method'),
  g('sources', 'ar', 'الحقائق والسيناريوهات والمصادر: كيف تتحقق',
    'الإنجاز الموثق (2006–2026) لا يذكر إلا ما تؤكده مصادره: بيان رسمي، أو مقال علمي محكّم (مع رقم DOI)، أو صفحة مؤسسة. أما السيناريو (2027–2046) ففرضية: مصادره تصف علم اليوم، وليست دليلًا على أنه سيحدث. للتحقق من معلومة: من ينشرها؟ ومتى؟ هل تستند إلى دراسة؟ وهل تقول مصادر مستقلة أخرى الشيء نفسه؟ الموسوعة وحدها لا تكفي.',
    'مصدر تحقق معلومة موثوقة اخبار كاذبة سيناريو حقيقة', '#/method'),

  // ── AI basics ──
  g('ai-basics', 'fr', 'L’intelligence artificielle expliquée simplement',
    'L’intelligence artificielle regroupe des programmes qui accomplissent des tâches qu’on associe à l’intelligence : reconnaître une image, comprendre une phrase, traduire, recommander. L’apprentissage automatique consiste à apprendre ces tâches à partir d’exemples plutôt qu’avec des règles écrites à la main. Les grands modèles de langage génèrent du texte en prédisant le mot suivant ; ils peuvent se tromper avec assurance, ce qu’on appelle une hallucination. C’est pourquoi il faut toujours vérifier les sources. Une IA n’est ni magique ni neutre : elle dépend de ses données, de son énergie et de ceux qui la conçoivent.',
    'intelligence artificielle ia machine learning apprentissage automatique reseau neurones llm chatgpt modele langage hallucination', '#/exhibit/deep-learning'),
  g('ai-basics', 'en', 'Artificial intelligence explained simply',
    'Artificial intelligence covers programs that perform tasks we associate with intelligence: recognising an image, understanding a sentence, translating, recommending. Machine learning means learning these tasks from examples rather than from hand-written rules. Large language models generate text by predicting the next word; they can be confidently wrong, which is called a hallucination. That is why sources must always be checked. An AI is neither magic nor neutral: it depends on its data, its energy and the people who design it.',
    'artificial intelligence ai machine learning neural network llm language model hallucination', '#/exhibit/deep-learning'),
  g('ai-basics', 'ar', 'الذكاء الاصطناعي ببساطة',
    'الذكاء الاصطناعي مجموعة برامج تنجز مهامًا نربطها بالذكاء: التعرف على صورة، فهم جملة، الترجمة، الاقتراح. التعلم الآلي يعني تعلم هذه المهام من أمثلة بدل قواعد مكتوبة يدويًا. النماذج اللغوية الكبيرة تولّد النص بتوقع الكلمة التالية، وقد تخطئ بثقة، وهذا ما يسمى «الهلوسة». لذلك يجب دائمًا التحقق من المصادر. الذكاء الاصطناعي ليس سحرًا ولا محايدًا: إنه يعتمد على بياناته وطاقته ومن يصممه.',
    'ذكاء اصطناعي تعلم الي شبكة عصبية نموذج لغوي هلوسة', '#/exhibit/deep-learning'),

  // ── Studying ──
  g('study', 'fr', 'Bien apprendre : méthodes pour étudiants',
    'Trois méthodes ont fait leurs preuves. Le rappel actif : se tester au lieu de relire, par exemple avec le quiz de NEXORA AI. La répétition espacée : revoir une notion après un jour, puis trois, puis une semaine. L’explication simple : réexpliquer une notion avec ses propres mots, comme à un enfant ; là où on bloque, on sait ce qu’il faut revoir. Résumer un cours en quelques phrases clés aide aussi à retenir l’essentiel.',
    'etudier apprendre reviser memoriser examen etudiant cours methode quiz conseil', '#/ai'),
  g('study', 'en', 'Learning well: methods for students',
    'Three methods have proven themselves. Active recall: test yourself instead of rereading, for example with the NEXORA AI quiz. Spaced repetition: review a notion after one day, then three, then a week. Simple explanation: explain a notion again in your own words, as to a child; where you get stuck shows what to review. Summarising a lesson in a few key sentences also helps you keep the essentials.',
    'study learn revise memorise exam student lesson method quiz tips', '#/ai'),
  g('study', 'ar', 'كيف تتعلم جيدًا: طرق للطلاب',
    'ثلاث طرق أثبتت فعاليتها. الاسترجاع النشط: اختبر نفسك بدل إعادة القراءة، مثلًا باختبار NEXORA AI. التكرار المتباعد: راجع المفهوم بعد يوم، ثم ثلاثة أيام، ثم أسبوع. الشرح المبسط: أعد شرح المفهوم بكلماتك كأنك تشرحه لطفل؛ حيث تتوقف تعرف ما يجب مراجعته. وتلخيص الدرس في جمل أساسية قليلة يساعد على حفظ الأهم.',
    'دراسة تعلم مراجعة حفظ امتحان طالب درس طريقة', '#/ai'),

  // ── Digital safety ──
  g('safety', 'fr', 'Sécurité numérique : les bons réflexes',
    'Utilisez un mot de passe long et différent pour chaque compte, idéalement avec un gestionnaire de mots de passe, et activez la double authentification. Méfiez-vous des messages qui pressent d’agir, demandent un code reçu par SMS ou contiennent un lien inattendu : c’est souvent de l’hameçonnage. Ne communiquez jamais un code de vérification. Mettez à jour votre téléphone et vos applications.',
    'securite mot de passe hameconnage phishing arnaque code sms compte piratage', ''),
  g('safety', 'en', 'Digital safety: good habits',
    'Use a long, different password for each account, ideally with a password manager, and turn on two-factor authentication. Be wary of messages that rush you, ask for a code received by text, or contain an unexpected link: it is often phishing. Never share a verification code. Keep your phone and apps up to date.',
    'security password phishing scam code sms account hacked', ''),
  g('safety', 'ar', 'الأمان الرقمي: عادات جيدة',
    'استعمل كلمة مرور طويلة ومختلفة لكل حساب، ويفضل بمدير كلمات المرور، وفعّل التحقق بخطوتين. احذر الرسائل التي تستعجلك أو تطلب رمزًا وصلك عبر رسالة قصيرة أو تحتوي رابطًا غير متوقع: غالبًا ما تكون تصيدًا احتياليًا. لا تشارك أبدًا رمز التحقق. حدّث هاتفك وتطبيقاتك.',
    'امان كلمة مرور تصيد احتيال رمز حساب اختراق', ''),

  // ── PWA ──
  g('pwa', 'fr', 'Une application web progressive (PWA), c’est quoi ?',
    'Une PWA est un site web qui s’installe comme une application : icône sur l’écran d’accueil, ouverture en plein écran et fonctionnement hors ligne grâce à un Service Worker, un petit programme qui garde une copie des fichiers. Pas besoin de magasin d’applications, et la mise à jour se fait seule. Pour installer NEXORA : sur Android ou ordinateur, menu du navigateur puis « Installer l’application » ; sur iPhone, Partager puis « Sur l’écran d’accueil ».',
    'pwa application web installer service worker ecran accueil', '#/ai/modes'),
  g('pwa', 'en', 'What is a progressive web app (PWA)?',
    'A PWA is a website that installs like an app: icon on the home screen, full-screen launch and offline use thanks to a Service Worker, a small program that keeps a copy of the files. No app store needed, and updates happen on their own. To install NEXORA: on Android or a computer, browser menu then "Install app"; on iPhone, Share then "Add to Home Screen".',
    'pwa web app install service worker home screen', '#/ai/modes'),
  g('pwa', 'ar', 'ما هو تطبيق الويب التقدمي (PWA)؟',
    'تطبيق الويب التقدمي موقع يُثبّت مثل التطبيق: أيقونة على الشاشة الرئيسية، وفتح بملء الشاشة، وعمل دون اتصال بفضل Service Worker، وهو برنامج صغير يحتفظ بنسخة من الملفات. لا حاجة إلى متجر تطبيقات، والتحديث يتم تلقائيًا. لتثبيت NEXORA: على أندرويد أو الحاسوب، قائمة المتصفح ثم «تثبيت التطبيق»؛ وعلى iPhone، مشاركة ثم «إضافة إلى الشاشة الرئيسية».',
    'تطبيق ويب تثبيت شاشة رئيسية', '#/ai/modes'),
];
