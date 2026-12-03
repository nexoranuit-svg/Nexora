import type { Exhibit, L } from './types';
import { S } from './sources';

const t = (fr: string, ar: string, en: string): L => ({ fr, ar, en });

/*
 * The collection. Rules (checked by `npm test`):
 *  - documented works (2006–2026) only state facts found in their sources;
 *  - scenarios (2027–2046) are labelled everywhere, carry a maturity score and a "what exists today" basis;
 *  - every work has at least one institutional or peer-reviewed source, and all text in FR, AR and EN.
 */
export const EXHIBITS: Exhibit[] = [
  // ─────────────────────────── Numérique & société ───────────────────────────
  {
    id: 'iphone', era: 'past', year: 2007, theme: 'digital', icon: 'DeviceMobile', art: 'phone',
    title: t('Le smartphone tactile', 'الهاتف الذكي اللمسي', 'The touchscreen smartphone'),
    date: t('Présenté le 9 janvier 2007', 'قُدِّم في 9 يناير 2007', 'Unveiled on 9 January 2007'),
    by: t('Apple (États-Unis)', 'شركة آبل (الولايات المتحدة)', 'Apple (United States)'),
    what: t(
      "Apple présente l'iPhone : un téléphone sans clavier physique, piloté avec les doigts, qui réunit téléphone, baladeur et navigateur internet.",
      'قدّمت آبل جهاز آيفون: هاتف بلا لوحة مفاتيح مادية، يُستخدم بالأصابع، ويجمع الهاتف ومشغّل الموسيقى ومتصفح الإنترنت.',
      'Apple unveils the iPhone: a phone with no physical keyboard, controlled with the fingers, combining a phone, a music player and a web browser.',
    ),
    how: t(
      "Un écran « multipoint » détecte plusieurs doigts à la fois grâce à de petites variations électriques. Le logiciel transforme ces gestes (glisser, pincer, toucher) en commandes.",
      'تلتقط شاشة «متعددة اللمس» عدة أصابع في الوقت نفسه عبر تغيّرات كهربائية صغيرة، ويحوّل البرنامج هذه الحركات (السحب، التكبير، اللمس) إلى أوامر.',
      'A "multi-touch" screen senses several fingers at once through tiny electrical changes. Software turns these gestures (swipe, pinch, tap) into commands.',
    ),
    why: t(
      "Il a fixé le modèle du smartphone moderne et ouvert l'ère des applications.",
      'رسّخ نموذج الهاتف الذكي الحديث وفتح عصر التطبيقات.',
      'It set the template for the modern smartphone and opened the era of apps.',
    ),
    impact: t(
      "Cartes, paiements, traduction, cours en ligne : pour beaucoup de personnes, le téléphone est devenu le principal accès à internet.",
      'الخرائط والدفع والترجمة والدروس عبر الإنترنت: أصبح الهاتف لدى كثيرين الوسيلةَ الأولى للوصول إلى الإنترنت.',
      'Maps, payments, translation, online lessons: for many people, the phone has become their main way onto the internet.',
    ),
    limits: t(
      "Prix élevé, déchets électroniques, extraction de métaux rares et temps d'écran difficile à maîtriser.",
      'السعر المرتفع، والنفايات الإلكترونية، واستخراج المعادن النادرة، ووقت الشاشة الذي يصعب التحكم فيه.',
      'High prices, electronic waste, mining of rare metals and screen time that is hard to control.',
    ),
    question: t(
      'Un même objet peut-il nous rapprocher des autres… et nous en éloigner ?',
      'هل يمكن لجهاز واحد أن يقرّبنا من الآخرين… وأن يُبعدنا عنهم في الوقت نفسه؟',
      'Can the same object bring us closer to others… and pull us apart?',
    ),
    sources: [S.appleIphone],
  },
  {
    id: 'mpesa', era: 'past', year: 2007, theme: 'digital', icon: 'CashBanknote', art: 'antenna',
    title: t("L'argent mobile M-Pesa", 'المال عبر الهاتف: إم-بيسا', 'Mobile money: M-Pesa'),
    date: t('Lancé en 2007 au Kenya', 'أُطلق سنة 2007 في كينيا', 'Launched in 2007 in Kenya'),
    by: t('Safaricom et Vodafone (Kenya)', 'سفاريكوم وفودافون (كينيا)', 'Safaricom and Vodafone (Kenya)'),
    what: t(
      "Au Kenya, on peut déposer, envoyer et recevoir de l'argent avec un simple téléphone, sans compte en banque.",
      'في كينيا أصبح بالإمكان إيداع المال وإرساله واستلامه بهاتف بسيط، دون حساب مصرفي.',
      'In Kenya, people can deposit, send and receive money with a basic phone, without a bank account.',
    ),
    how: t(
      "Des commerçants agréés échangent des billets contre de l'argent électronique lié au numéro de téléphone. Les transferts se font par SMS, puis l'argent est retiré chez un autre commerçant.",
      'يستبدل تجار معتمدون الأوراق النقدية بمال إلكتروني مرتبط برقم الهاتف. تتم التحويلات برسائل قصيرة، ثم يُسحب المال لدى تاجر آخر.',
      'Licensed shopkeepers swap cash for electronic money linked to the phone number. Transfers are made by text message, and the money is withdrawn at another shop.',
    ),
    why: t(
      "Il apporte des services financiers à des millions de personnes que les banques ne servaient pas.",
      'أوصل الخدمات المالية إلى ملايين الأشخاص الذين لم تكن البنوك تخدمهم.',
      'It brought financial services to millions of people whom banks did not serve.',
    ),
    impact: t(
      "Une étude publiée dans Science (2016) montre que l'accès à l'argent mobile a augmenté la consommation des ménages kényans et réduit le nombre de foyers en extrême pauvreté, en particulier ceux dirigés par des femmes.",
      'أظهرت دراسة نُشرت في مجلة «ساينس» (2016) أن الوصول إلى المال عبر الهاتف رفع استهلاك الأسر الكينية وقلّل عدد الأسر في فقر مدقع، خاصة الأسر التي تعيلها نساء.',
      'A study published in Science (2016) shows that access to mobile money raised Kenyan household consumption and reduced the number of households in extreme poverty, especially those headed by women.',
    ),
    limits: t(
      "Frais sur chaque opération, dépendance à un opérateur, fraudes, et besoin d'une couverture réseau.",
      'رسوم على كل عملية، والاعتماد على مشغّل واحد، والاحتيال، والحاجة إلى تغطية الشبكة.',
      'Fees on every transaction, dependence on one operator, fraud, and the need for network coverage.',
    ),
    question: t(
      "Si l'argent peut voyager par SMS, qu'est-ce qui empêche encore certaines personnes d'en profiter ?",
      'إذا كان المال يستطيع السفر برسالة قصيرة، فما الذي لا يزال يمنع بعض الناس من الاستفادة منه؟',
      'If money can travel by text message, what still keeps some people from benefiting?',
    ),
    sources: [S.suriJack],
  },
  {
    id: 'deep-learning', era: 'past', year: 2012, theme: 'digital', icon: 'Network', art: 'attention',
    title: t("L'apprentissage profond", 'التعلّم العميق', 'Deep learning'),
    date: t('Présenté en décembre 2012 (conférence NeurIPS)', 'قُدِّم في ديسمبر 2012 (مؤتمر NeurIPS)', 'Presented in December 2012 (NeurIPS conference)'),
    by: t('Alex Krizhevsky, Ilya Sutskever, Geoffrey Hinton (Université de Toronto)', 'أليكس كريجيفسكي وإيليا سوتسكيفر وجيفري هينتون (جامعة تورنتو)', 'Alex Krizhevsky, Ilya Sutskever, Geoffrey Hinton (University of Toronto)'),
    what: t(
      "Un réseau de neurones artificiels, entraîné sur plus d'un million d'images, reconnaît des objets bien mieux que les méthodes précédentes.",
      'شبكة عصبية اصطناعية، دُرِّبت على أكثر من مليون صورة، تتعرّف على الأشياء أفضل بكثير من الطرق السابقة.',
      'An artificial neural network, trained on more than a million images, recognises objects far better than earlier methods.',
    ),
    how: t(
      "Des couches de « neurones » mathématiques ajustent leurs connexions à partir d'exemples étiquetés. Des processeurs graphiques (GPU) rendent cet entraînement assez rapide.",
      'تعدّل طبقات من «الخلايا العصبية» الرياضية روابطها انطلاقاً من أمثلة مصنَّفة، وتجعل معالجات الرسوميات (GPU) هذا التدريب سريعاً بما يكفي.',
      'Layers of mathematical "neurons" adjust their connections from labelled examples. Graphics processors (GPUs) make this training fast enough.',
    ),
    why: t(
      "Ce résultat lance la vague de l'apprentissage profond, à la base de la reconnaissance vocale, de la traduction automatique et de l'IA générative. Le prix Nobel de physique 2024 a récompensé les travaux fondateurs de ce domaine.",
      'أطلقت هذه النتيجة موجة التعلّم العميق التي تقوم عليها اليوم أنظمة التعرّف على الصوت والترجمة الآلية والذكاء الاصطناعي التوليدي. وقد كرّمت جائزة نوبل للفيزياء 2024 الأعمال المؤسِّسة لهذا المجال.',
      'This result launched the deep-learning wave behind speech recognition, machine translation and generative AI. The 2024 Nobel Prize in Physics rewarded the founding work of this field.',
    ),
    impact: t(
      'Recherche de photos, sous-titres automatiques, aide à la lecture des images médicales : ces outils sont entrés dans la vie quotidienne.',
      'البحث في الصور، والترجمة النصية التلقائية، والمساعدة على قراءة الصور الطبية: دخلت هذه الأدوات الحياة اليومية.',
      'Photo search, automatic captions, help reading medical images: these tools have entered daily life.',
    ),
    limits: t(
      "Grande consommation d'énergie, données parfois biaisées, décisions difficiles à expliquer et risques de détournement (fausses images).",
      'استهلاك كبير للطاقة، وبيانات منحازة أحياناً، وقرارات يصعب تفسيرها، ومخاطر إساءة الاستخدام (الصور المزيّفة).',
      'High energy use, sometimes biased data, decisions that are hard to explain, and risks of misuse (fake images).',
    ),
    question: t(
      'Une machine qui reconnaît une image la comprend-elle vraiment ?',
      'هل الآلة التي تتعرّف على صورة تفهمها حقاً؟',
      'Does a machine that recognises an image really understand it?',
    ),
    sources: [S.alexnet, S.nobelPhys2024],
  },
  // ─────────────────────────── Santé & vivant ───────────────────────────
  {
    id: 'alphafold', era: 'past', year: 2020, theme: 'health', icon: 'Cube3dSphere', art: 'protein',
    title: t('AlphaFold prédit la forme des protéines', 'ألفافولد يتنبأ بشكل البروتينات', 'AlphaFold predicts protein shapes'),
    date: t('Résultats présentés fin 2020, publiés en 2021', 'عُرضت النتائج أواخر 2020 ونُشرت في 2021', 'Results presented in late 2020, published in 2021'),
    by: t('Google DeepMind (John Jumper, Demis Hassabis et leur équipe)', 'غوغل ديب مايند (جون جمبر وديميس هسابيس وفريقهما)', 'Google DeepMind (John Jumper, Demis Hassabis and team)'),
    what: t(
      "Un programme d'intelligence artificielle prédit la forme en 3D d'une protéine à partir de sa seule « recette » chimique, avec une précision proche des expériences.",
      'برنامج ذكاء اصطناعي يتنبأ بالشكل الثلاثي الأبعاد للبروتين انطلاقاً من «وصفته» الكيميائية وحدها، بدقة تقارب التجارب المخبرية.',
      'An artificial-intelligence program predicts the 3D shape of a protein from its chemical "recipe" alone, with accuracy close to laboratory experiments.',
    ),
    how: t(
      "Le réseau a appris sur des milliers de structures connues comment les éléments d'une protéine (les acides aminés) s'attirent et se replient.",
      'تعلّمت الشبكة من آلاف البنى المعروفة كيف تتجاذب عناصر البروتين (الأحماض الأمينية) وكيف تنطوي.',
      'The network learned from thousands of known structures how the building blocks of a protein (amino acids) attract each other and fold.',
    ),
    why: t(
      "La forme d'une protéine décide de son rôle dans le corps. La déterminer en laboratoire pouvait prendre des mois ou des années. Ce travail a reçu le prix Nobel de chimie 2024.",
      'شكل البروتين هو ما يحدد دوره في الجسم، وكان تحديده في المختبر يستغرق شهوراً أو سنوات. نال هذا العمل جائزة نوبل للكيمياء 2024.',
      "A protein's shape decides its role in the body. Determining it in the lab could take months or years. This work received the 2024 Nobel Prize in Chemistry.",
    ),
    impact: t(
      'Des chercheurs du monde entier utilisent ces prédictions pour étudier des maladies, concevoir des enzymes ou préparer des médicaments.',
      'يستخدم باحثون في أنحاء العالم هذه التنبؤات لدراسة الأمراض وتصميم الإنزيمات وتحضير الأدوية.',
      'Researchers around the world use these predictions to study diseases, design enzymes or prepare medicines.',
    ),
    limits: t(
      "Une prédiction n'est pas une preuve : elle doit souvent être vérifiée par l'expérience, et elle est moins fiable pour les protéines très mobiles.",
      'التنبؤ ليس دليلاً: كثيراً ما يجب التحقق منه بالتجربة، وهو أقل موثوقية مع البروتينات كثيرة الحركة.',
      'A prediction is not proof: it often has to be checked by experiment, and it is less reliable for very flexible proteins.',
    ),
    question: t(
      "Quand une IA aide à découvrir, à qui revient le mérite de la découverte ?",
      'عندما يساعد الذكاء الاصطناعي على الاكتشاف، لمن يعود فضل الاكتشاف؟',
      'When an AI helps make a discovery, who deserves the credit?',
    ),
    sources: [S.jumper, S.nobelChem2024],
  },
  {
    id: 'crispr', era: 'past', year: 2012, theme: 'health', icon: 'Dna2', art: 'dna',
    title: t('Les ciseaux génétiques CRISPR-Cas9', 'المقصّ الجيني كريسبر-كاس9', 'CRISPR-Cas9 genetic scissors'),
    date: t('Publié dans Science en août 2012', 'نُشر في مجلة «ساينس» في أغسطس 2012', 'Published in Science in August 2012'),
    by: t('Emmanuelle Charpentier, Jennifer Doudna et leurs équipes', 'إيمانويل شاربنتييه وجينيفر دودنا وفريقاهما', 'Emmanuelle Charpentier, Jennifer Doudna and their teams'),
    what: t(
      "Deux chercheuses montrent qu'un système de défense des bactéries peut être programmé pour couper l'ADN à un endroit précis.",
      'أثبتت باحثتان أن نظاماً دفاعياً لدى البكتيريا يمكن برمجته لقصّ الحمض النووي في موضع محدد.',
      'Two researchers show that a bacterial defence system can be programmed to cut DNA at a precise location.',
    ),
    how: t(
      "Un petit ARN « guide » conduit la protéine Cas9 vers la séquence d'ADN voulue, qu'elle coupe. En réparant la coupure, la cellule permet de désactiver ou de corriger un gène.",
      'يقود حمض نووي ريبي «دليل» صغير بروتينَ كاس9 إلى تسلسل الحمض النووي المطلوب فيقصّه. وعندما تُصلح الخلية القطع، يصبح بالإمكان تعطيل جين أو تصحيحه.',
      'A small "guide" RNA leads the Cas9 protein to the chosen DNA sequence, which it cuts. As the cell repairs the cut, a gene can be switched off or corrected.',
    ),
    why: t(
      "Modifier un gène devient plus rapide, moins cher et accessible à beaucoup de laboratoires. Prix Nobel de chimie 2020.",
      'أصبح تعديل الجينات أسرع وأرخص ومتاحاً لعدد كبير من المختبرات. جائزة نوبل للكيمياء 2020.',
      'Editing a gene became faster, cheaper and accessible to many laboratories. Nobel Prize in Chemistry 2020.',
    ),
    impact: t(
      'Recherche médicale, plantes plus résistantes et premiers traitements de maladies génétiques (voir Casgevy, 2023).',
      'البحث الطبي، ونباتات أكثر مقاومة، وأولى علاجات الأمراض الوراثية (انظر كاسجيفي، 2023).',
      'Medical research, hardier crops and the first treatments for genetic diseases (see Casgevy, 2023).',
    ),
    limits: t(
      "Coupures parfois au mauvais endroit, et grandes questions éthiques : modifier l'ADN d'embryons humains toucherait aussi les générations suivantes.",
      'قصّ أحياناً في الموضع الخطأ، وأسئلة أخلاقية كبرى: تعديل الحمض النووي لأجنّة بشرية سيمسّ الأجيال اللاحقة أيضاً.',
      'Cuts sometimes in the wrong place, and big ethical questions: editing the DNA of human embryos would also affect future generations.',
    ),
    question: t(
      'Jusqu’où avons-nous le droit de modifier le vivant, et qui doit en décider ?',
      'إلى أي حدّ يحق لنا تعديل الكائنات الحية، ومن يجب أن يقرّر ذلك؟',
      'How far do we have the right to modify living things, and who should decide?',
    ),
    sources: [S.jinek, S.nobelChem2020],
  },
  {
    id: 'mrna', era: 'past', year: 2020, theme: 'health', icon: 'Vaccine', art: 'vial',
    title: t('Les vaccins à ARN messager', 'لقاحات الحمض النووي الريبي المرسال', 'Messenger RNA vaccines'),
    date: t('Décembre 2020 : premiers vaccins à ARNm contre la Covid-19', 'ديسمبر 2020: أولى لقاحات mRNA ضد كوفيد-19', 'December 2020: first mRNA vaccines against Covid-19'),
    by: t('Travaux de Katalin Karikó et Drew Weissman ; vaccins de BioNTech-Pfizer et Moderna', 'أبحاث كاتالين كاريكو ودرو وايسمان؛ لقاحات بيونتيك-فايزر وموديرنا', 'Research by Katalin Karikó and Drew Weissman; vaccines by BioNTech-Pfizer and Moderna'),
    what: t(
      "Des vaccins d'un nouveau type, conçus et testés en moins d'un an, protègent contre les formes graves de la Covid-19.",
      'لقاحات من نوع جديد، صُمِّمت واختُبرت في أقل من سنة، تحمي من الأشكال الخطيرة لكوفيد-19.',
      'A new kind of vaccine, designed and tested in less than a year, protects against severe Covid-19.',
    ),
    how: t(
      "Le vaccin apporte aux cellules un « mode d'emploi » (l'ARN messager) pour fabriquer une protéine inoffensive du virus. Le système immunitaire apprend à la reconnaître, puis l'ARN se dégrade.",
      'يحمل اللقاح إلى الخلايا «دليل تعليمات» (الحمض النووي الريبي المرسال) لصنع بروتين غير ضار من الفيروس، فيتعلم جهاز المناعة التعرّف عليه، ثم يتحلّل الحمض.',
      'The vaccine gives cells an "instruction sheet" (messenger RNA) to make a harmless virus protein. The immune system learns to recognise it, then the RNA breaks down.',
    ),
    why: t(
      "Karikó et Weissman ont découvert comment modifier l'ARN pour qu'il ne déclenche pas d'inflammation : une clé de cette réussite, récompensée par le prix Nobel de médecine 2023.",
      'اكتشف كاريكو ووايسمان كيف يُعدَّل الحمض النووي الريبي كي لا يسبب التهاباً، وهو مفتاح هذا النجاح الذي كُرِّم بجائزة نوبل للطب 2023.',
      'Karikó and Weissman found how to modify RNA so that it does not trigger inflammation — a key to this success, recognised by the 2023 Nobel Prize in Medicine.',
    ),
    impact: t(
      "Le grand essai clinique publié fin 2020 a montré une forte protection. La même technique est étudiée pour d'autres maladies infectieuses et certains cancers.",
      'أظهرت التجربة السريرية الكبرى المنشورة أواخر 2020 حماية قوية، وتُدرس التقنية نفسها لأمراض معدية أخرى وبعض أنواع السرطان.',
      'The large clinical trial published in late 2020 showed strong protection. The same technique is being studied for other infectious diseases and some cancers.',
    ),
    limits: t(
      "Conservation au froid, accès très inégal entre pays riches et pauvres, effets secondaires rares, et méfiance d'une partie du public.",
      'الحاجة إلى التبريد، والوصول غير المتكافئ بين الدول الغنية والفقيرة، وآثار جانبية نادرة، وعدم ثقة جزء من الناس.',
      'Cold storage, very unequal access between rich and poor countries, rare side effects, and distrust among part of the public.',
    ),
    question: t(
      'Une découverte qui sauve des vies doit-elle arriver partout en même temps ?',
      'هل يجب أن يصل اكتشاف ينقذ الأرواح إلى كل مكان في الوقت نفسه؟',
      'Should a life-saving discovery reach everyone at the same time?',
    ),
    sources: [S.nobelMed2023, S.polack],
  },
  {
    id: 'car-t', era: 'past', year: 2017, theme: 'health', icon: 'Microscope', art: 'ipsc',
    title: t('Les cellules CAR-T contre le cancer', 'خلايا CAR-T لمحاربة السرطان', 'CAR-T cells against cancer'),
    date: t('30 août 2017 : première autorisation par la FDA (États-Unis)', '30 أغسطس 2017: أول ترخيص من إدارة الغذاء والدواء الأمريكية', '30 August 2017: first approval by the US FDA'),
    by: t('Novartis, à partir de recherches universitaires', 'نوفارتيس، انطلاقاً من أبحاث جامعية', 'Novartis, building on university research'),
    what: t(
      "Pour la première fois, un traitement utilise les propres cellules immunitaires d'un patient, modifiées, pour combattre une leucémie de l'enfant et du jeune adulte.",
      'للمرة الأولى، يستخدم علاجٌ خلايا المناعة الخاصة بالمريض بعد تعديلها لمحاربة سرطان الدم لدى الأطفال والشباب.',
      "For the first time, a treatment uses a patient's own modified immune cells to fight a leukaemia of children and young adults.",
    ),
    how: t(
      "On prélève des globules blancs (lymphocytes T), on leur ajoute un récepteur qui reconnaît les cellules cancéreuses, on les multiplie, puis on les réinjecte.",
      'تُؤخذ خلايا دم بيضاء (الخلايا اللمفاوية التائية)، ويُضاف إليها مستقبِل يتعرّف على الخلايا السرطانية، ثم تُكثَّر وتُعاد إلى جسم المريض.',
      'White blood cells (T cells) are collected, given a receptor that recognises cancer cells, multiplied, then infused back.',
    ),
    why: t(
      "C'est un « médicament vivant » : une nouvelle famille de traitements contre le cancer.",
      'إنه «دواء حي»: عائلة جديدة من علاجات السرطان.',
      'It is a "living drug": a new family of cancer treatments.',
    ),
    impact: t(
      "Dans l'essai publié en 2018, une majorité de jeunes patients dont la leucémie résistait aux autres traitements sont entrés en rémission.",
      'في التجربة المنشورة سنة 2018، دخل أغلب المرضى الشباب الذين قاوم سرطانهم العلاجات الأخرى في مرحلة هدوء المرض.',
      'In the trial published in 2018, most young patients whose leukaemia resisted other treatments went into remission.',
    ),
    limits: t(
      "Effets secondaires parfois graves, coût très élevé, fabrication pour un seul patient à la fois, efficacité surtout contre des cancers du sang.",
      'آثار جانبية خطيرة أحياناً، وتكلفة مرتفعة جداً، وتصنيع لمريض واحد في كل مرة، وفعالية تقتصر غالباً على سرطانات الدم.',
      'Sometimes severe side effects, very high cost, made for one patient at a time, effective mainly against blood cancers.',
    ),
    question: t(
      'Notre propre corps peut-il devenir notre médicament ?',
      'هل يمكن أن يصبح جسمنا نفسه دواءنا؟',
      'Can our own body become our medicine?',
    ),
    sources: [S.fdaKymriah, S.maude],
  },
  {
    id: 'malaria-vaccine', era: 'past', year: 2021, theme: 'health', icon: 'VaccineBottle', art: 'shield',
    title: t('Le premier vaccin contre le paludisme', 'أول لقاح ضد الملاريا', 'The first malaria vaccine'),
    date: t("6 octobre 2021 : recommandation de l'OMS", '6 أكتوبر 2021: توصية منظمة الصحة العالمية', '6 October 2021: WHO recommendation'),
    by: t('Organisation mondiale de la Santé ; vaccin RTS,S/AS01', 'منظمة الصحة العالمية؛ لقاح RTS,S/AS01', 'World Health Organization; RTS,S/AS01 vaccine'),
    what: t(
      "L'OMS recommande pour la première fois un vaccin contre le paludisme pour les enfants des régions à risque. Un second vaccin, R21/Matrix-M, est recommandé en octobre 2023.",
      'أوصت منظمة الصحة العالمية للمرة الأولى بلقاح ضد الملاريا للأطفال في المناطق المعرّضة للخطر، ثم أوصت بلقاح ثانٍ هو R21/Matrix-M في أكتوبر 2023.',
      'WHO recommends a malaria vaccine for children in at-risk regions for the first time. A second vaccine, R21/Matrix-M, is recommended in October 2023.',
    ),
    how: t(
      "Le vaccin apprend au système immunitaire à reconnaître le parasite Plasmodium falciparum juste après la piqûre du moustique, avant qu'il ne se multiplie.",
      'يعلّم اللقاح جهاز المناعة التعرّف على طفيل المتصورة المنجلية بعد لسعة البعوضة مباشرة، قبل أن يتكاثر.',
      'The vaccine teaches the immune system to recognise the Plasmodium falciparum parasite just after the mosquito bite, before it multiplies.',
    ),
    why: t(
      "Le paludisme tue surtout de jeunes enfants, en majorité en Afrique. Ce vaccin ajoute une arme à la moustiquaire et aux traitements.",
      'تقتل الملاريا الأطفال الصغار خصوصاً، وأغلبهم في أفريقيا. ويضيف هذا اللقاح سلاحاً جديداً إلى الناموسيات والعلاجات.',
      'Malaria mostly kills young children, the majority in Africa. This vaccine adds a weapon to bed nets and treatments.',
    ),
    impact: t(
      "La recommandation s'appuie sur un programme pilote au Ghana, au Kenya et au Malawi, qui avait atteint plus de 900 000 enfants depuis 2019.",
      'استندت التوصية إلى برنامج تجريبي في غانا وكينيا وملاوي وصل إلى أكثر من 900 ألف طفل منذ 2019.',
      'The recommendation is based on a pilot programme in Ghana, Kenya and Malawi that had reached more than 900,000 children since 2019.',
    ),
    limits: t(
      "Protection partielle, plusieurs doses nécessaires, production encore limitée : le vaccin ne remplace pas les autres moyens de prévention.",
      'حماية جزئية، والحاجة إلى عدة جرعات، وإنتاج لا يزال محدوداً: اللقاح لا يغني عن وسائل الوقاية الأخرى.',
      'Partial protection, several doses needed, still limited production: the vaccine does not replace other prevention tools.',
    ),
    question: t(
      "Pourquoi certaines maladies reçoivent-elles moins d'attention que d'autres ?",
      'لماذا تحظى بعض الأمراض باهتمام أقل من غيرها؟',
      'Why do some diseases receive less attention than others?',
    ),
    sources: [S.whoRtss, S.whoR21],
  },
  {
    id: 'digital-bridge', era: 'past', year: 2023, theme: 'health', icon: 'Walk', art: 'robot',
    title: t('Remarcher grâce à un pont numérique', 'المشي من جديد بفضل جسر رقمي', 'Walking again through a digital bridge'),
    date: t('Publié dans Nature en mai 2023', 'نُشر في مجلة «نيتشر» في مايو 2023', 'Published in Nature in May 2023'),
    by: t('Équipes de Grégoire Courtine et Jocelyne Bloch (Suisse) et du centre Clinatec (France)', 'فرق غريغوار كورتين وجوسلين بلوخ (سويسرا) ومركز كليناتك (فرنسا)', 'Teams of Grégoire Courtine and Jocelyne Bloch (Switzerland) and the Clinatec centre (France)'),
    what: t(
      "Un homme paralysé après un accident de la moelle épinière se tient debout et remarche de façon naturelle grâce à une liaison sans fil entre son cerveau et sa moelle épinière.",
      'رجل أصيب بالشلل بعد حادث في النخاع الشوكي يقف ويمشي من جديد بشكل طبيعي بفضل وصلة لاسلكية بين دماغه ونخاعه الشوكي.',
      'A man paralysed after a spinal-cord injury stands and walks naturally again thanks to a wireless link between his brain and his spinal cord.',
    ),
    how: t(
      "Des implants lisent l'intention de bouger dans le cerveau ; un algorithme la traduit et stimule électriquement la moelle épinière sous la blessure.",
      'تقرأ غرسات نيّة الحركة في الدماغ، فيترجمها برنامج ويحفّز كهربائياً النخاع الشوكي أسفل موضع الإصابة.',
      'Implants read the intention to move in the brain; an algorithm translates it and electrically stimulates the spinal cord below the injury.',
    ),
    why: t(
      'Le « pont » rétablit une communication que la blessure avait coupée, au lieu de la contourner.',
      'يعيد «الجسر» تواصلاً قطعته الإصابة بدلاً من الالتفاف عليه.',
      'The "bridge" restores communication that the injury had cut, instead of working around it.',
    ),
    impact: t(
      "Le participant monte des escaliers et utilise le système chez lui ; le dispositif est resté fiable pendant plus d'un an.",
      'يصعد المشارك الدرج ويستخدم النظام في بيته، وقد ظل الجهاز موثوقاً لأكثر من سنة.',
      'The participant climbs stairs and uses the system at home; the device remained reliable for more than a year.',
    ),
    limits: t(
      "Un seul participant à ce stade, une chirurgie lourde et un coût élevé : il faudra de nombreux essais avant un usage courant.",
      'مشارك واحد فقط حتى الآن، وجراحة كبيرة، وتكلفة مرتفعة: يلزم إجراء تجارب كثيرة قبل الاستخدام الواسع.',
      'Only one participant so far, major surgery and high cost: many trials will be needed before routine use.',
    ),
    question: t(
      'Quand une machine relie notre cerveau à notre corps, où s’arrête l’humain ?',
      'عندما تربط آلة دماغنا بجسمنا، أين ينتهي الإنسان؟',
      'When a machine connects our brain to our body, where does the human end?',
    ),
    sources: [S.lorach],
  },
  {
    id: 'casgevy', era: 'past', year: 2023, theme: 'health', icon: 'Droplet', art: 'bloodcell',
    title: t('Casgevy, premier traitement CRISPR autorisé', 'كاسجيفي، أول علاج بتقنية كريسبر يُرخَّص', 'Casgevy, the first approved CRISPR treatment'),
    date: t('8 décembre 2023 : autorisation par la FDA (États-Unis)', '8 ديسمبر 2023: ترخيص إدارة الغذاء والدواء الأمريكية', '8 December 2023: approval by the US FDA'),
    by: t('Vertex Pharmaceuticals et CRISPR Therapeutics', 'فيرتكس للأدوية وكريسبر ثيرابيوتكس', 'Vertex Pharmaceuticals and CRISPR Therapeutics'),
    what: t(
      "Onze ans après la découverte des ciseaux CRISPR, un premier traitement fondé sur cette technique est autorisé, contre la drépanocytose.",
      'بعد أحد عشر عاماً من اكتشاف مقصّ كريسبر، رُخِّص أول علاج يعتمد على هذه التقنية لعلاج فقر الدم المنجلي.',
      'Eleven years after the discovery of CRISPR scissors, a first treatment based on the technique is approved, for sickle cell disease.',
    ),
    how: t(
      "On prélève des cellules souches du sang du patient et on les modifie pour qu'elles produisent davantage d'hémoglobine fœtale, qui empêche les globules rouges de se déformer. Elles sont ensuite réinjectées.",
      'تُؤخذ خلايا جذعية من دم المريض وتُعدَّل لتنتج مزيداً من الهيموغلوبين الجنيني الذي يمنع تشوّه كريات الدم الحمراء، ثم تُعاد إلى الجسم.',
      "The patient's blood stem cells are collected and edited so they produce more fetal haemoglobin, which keeps red blood cells from deforming. They are then infused back.",
    ),
    why: t(
      "C'est la preuve qu'on peut soigner une maladie génétique humaine en corrigeant l'ADN.",
      'إنه الدليل على إمكان علاج مرض وراثي بشري بتصحيح الحمض النووي.',
      'It is proof that a human genetic disease can be treated by editing DNA.',
    ),
    impact: t(
      "Selon la FDA, sur 31 patients suivis assez longtemps, 29 n'ont plus eu de crise douloureuse grave pendant au moins douze mois consécutifs.",
      'بحسب إدارة الغذاء والدواء الأمريكية، لم يتعرّض 29 من أصل 31 مريضاً تمت متابعتهم مدة كافية لأي نوبة ألم حادة طوال 12 شهراً متتالية على الأقل.',
      'According to the FDA, of 31 patients followed long enough, 29 had no severe pain crisis for at least twelve consecutive months.',
    ),
    limits: t(
      "Coût extrêmement élevé, chimiothérapie lourde avant la greffe, hôpitaux très spécialisés. Or la drépanocytose touche surtout l'Afrique, où ce traitement reste presque inaccessible.",
      'تكلفة مرتفعة جداً، وعلاج كيميائي قاسٍ قبل الزرع، ومستشفيات متخصصة جداً. بينما يصيب فقر الدم المنجلي أفريقيا خصوصاً، حيث يكاد هذا العلاج يكون بعيد المنال.',
      'Extremely high cost, heavy chemotherapy before the transplant, highly specialised hospitals. Yet sickle cell disease mostly affects Africa, where this treatment remains almost out of reach.',
    ),
    question: t(
      "À quoi sert un traitement révolutionnaire si ceux qui en ont le plus besoin ne peuvent pas l'obtenir ?",
      'ما فائدة علاج ثوري إذا كان من هم في أشد الحاجة إليه لا يستطيعون الحصول عليه؟',
      'What good is a revolutionary treatment if those who need it most cannot get it?',
    ),
    sources: [S.fdaCasgevy, S.frangoul],
  },
  // ─────────────────────────── Univers & espace ───────────────────────────
  {
    id: 'higgs', era: 'past', year: 2012, theme: 'universe', icon: 'Atom2', art: 'ring',
    title: t('La découverte du boson de Higgs', 'اكتشاف بوزون هيغز', 'The discovery of the Higgs boson'),
    date: t('Annoncée le 4 juillet 2012 au CERN', 'أُعلن في 4 يوليو 2012 في سيرن', 'Announced on 4 July 2012 at CERN'),
    by: t('Expériences ATLAS et CMS, Grand collisionneur de hadrons (CERN)', 'تجربتا أطلس وCMS، مصادم الهادرونات الكبير (سيرن)', 'ATLAS and CMS experiments, Large Hadron Collider (CERN)'),
    what: t(
      "Des milliers de physiciens observent une particule prédite près de cinquante ans plus tôt : le boson de Higgs.",
      'رصد آلاف الفيزيائيين جسيماً تنبأت به النظرية قبل نحو خمسين عاماً: بوزون هيغز.',
      'Thousands of physicists observe a particle predicted almost fifty years earlier: the Higgs boson.',
    ),
    how: t(
      "Le plus grand accélérateur du monde fait se percuter des protons. Des détecteurs géants cherchent, parmi des milliards de collisions, les rares traces laissées par cette particule.",
      'يصدم أكبر مسرّع في العالم البروتونات ببعضها، وتبحث كواشف عملاقة بين مليارات الاصطدامات عن الآثار النادرة التي يتركها هذا الجسيم.',
      "The world's largest accelerator smashes protons together. Giant detectors search billions of collisions for the rare traces left by this particle.",
    ),
    why: t(
      "Elle confirme le mécanisme qui donne leur masse aux particules élémentaires. Prix Nobel de physique 2013 pour François Englert et Peter Higgs.",
      'يؤكد الاكتشاف الآلية التي تمنح الجسيمات الأولية كتلتها. جائزة نوبل للفيزياء 2013 لفرانسوا إنغلير وبيتر هيغز.',
      'It confirms the mechanism that gives elementary particles their mass. Nobel Prize in Physics 2013 for François Englert and Peter Higgs.',
    ),
    impact: t(
      "Aucun objet du quotidien ne vient directement de cette découverte, mais elle montre ce que des scientifiques de nombreux pays accomplissent ensemble.",
      'لا يأتي أي شيء من حياتنا اليومية مباشرة من هذا الاكتشاف، لكنه يبيّن ما يمكن أن يحققه علماء من دول كثيرة معاً.',
      'No everyday object comes directly from this discovery, but it shows what scientists from many countries achieve together.',
    ),
    limits: t(
      'Coût très élevé des grands instruments ; beaucoup de questions restent ouvertes, comme la nature de la matière noire.',
      'التكلفة المرتفعة جداً للأجهزة الكبرى، ولا تزال أسئلة كثيرة مطروحة، مثل طبيعة المادة المظلمة.',
      'Very high cost of large instruments; many questions remain open, such as the nature of dark matter.',
    ),
    question: t(
      'À quoi sert une découverte qui ne change rien à notre quotidien ?',
      'ما فائدة اكتشاف لا يغيّر شيئاً في حياتنا اليومية؟',
      'What is the point of a discovery that changes nothing in our daily lives?',
    ),
    sources: [S.cernHiggs, S.atlas, S.nobelPhys2013],
  },
  {
    id: 'gravitational-waves', era: 'past', year: 2015, theme: 'universe', icon: 'WaveSine', art: 'core',
    title: t('Les ondes gravitationnelles', 'موجات الجاذبية', 'Gravitational waves'),
    date: t('Détectées le 14 septembre 2015, annoncées en février 2016', 'رُصدت في 14 سبتمبر 2015 وأُعلن عنها في فبراير 2016', 'Detected on 14 September 2015, announced in February 2016'),
    by: t('Collaborations LIGO et Virgo', 'تعاونا ليغو وفيرغو', 'LIGO and Virgo collaborations'),
    what: t(
      "Pour la première fois, on capte directement des « vibrations » de l'espace-temps, produites par la fusion de deux trous noirs.",
      'للمرة الأولى، تُلتقط مباشرة «اهتزازات» الزمكان الناتجة عن اندماج ثقبين أسودين.',
      'For the first time, "vibrations" of space-time are picked up directly, produced by two black holes merging.',
    ),
    how: t(
      "Deux détecteurs aux États-Unis envoient des lasers dans des bras de 4 km. Une onde qui passe change leur longueur d'une quantité infime, mesurée par interférence.",
      'يرسل كاشفان في الولايات المتحدة أشعة ليزر في ذراعين طول كل منهما 4 كيلومترات، وعندما تمرّ موجة يتغيّر طولهما بمقدار ضئيل جداً يُقاس بالتداخل الضوئي.',
      'Two detectors in the United States send lasers down 4 km arms. A passing wave changes their length by a tiny amount, measured by interference.',
    ),
    why: t(
      "Elle confirme une prédiction d'Einstein (1916) et ouvre une nouvelle façon « d'écouter » l'Univers. Prix Nobel de physique 2017.",
      'يؤكد الاكتشاف تنبؤاً لأينشتاين (1916) ويفتح طريقة جديدة «للإنصات» إلى الكون. جائزة نوبل للفيزياء 2017.',
      'It confirms a prediction by Einstein (1916) and opens a new way to "listen" to the Universe. Nobel Prize in Physics 2017.',
    ),
    impact: t(
      "Les astronomes étudient désormais des collisions de trous noirs et d'étoiles à neutrons invisibles aux télescopes classiques.",
      'يدرس الفلكيون الآن اصطدامات الثقوب السوداء والنجوم النيوترونية التي لا تراها المقاريب التقليدية.',
      'Astronomers now study collisions of black holes and neutron stars that ordinary telescopes cannot see.',
    ),
    limits: t(
      'Des instruments extrêmement sensibles, peu nombreux dans le monde, et perturbés par les moindres vibrations terrestres.',
      'أجهزة شديدة الحساسية، قليلة العدد في العالم، وتتأثر بأدنى الاهتزازات على الأرض.',
      'Extremely sensitive instruments, few in the world, disturbed by the smallest vibrations on Earth.',
    ),
    question: t(
      'Combien de choses existent sans que nous ayons encore les moyens de les percevoir ?',
      'كم من الأشياء موجودة دون أن نملك بعدُ وسائل إدراكها؟',
      'How many things exist that we still lack the means to perceive?',
    ),
    sources: [S.ligo, S.nobelPhys2017],
  },
  {
    id: 'black-hole-image', era: 'past', year: 2019, theme: 'universe', icon: 'Aperture', art: 'blackhole',
    title: t("La première image d'un trou noir", 'أول صورة لثقب أسود', 'The first image of a black hole'),
    date: t('Publiée le 10 avril 2019', 'نُشرت في 10 أبريل 2019', 'Released on 10 April 2019'),
    by: t('Collaboration Event Horizon Telescope (huit radiotélescopes dans le monde)', 'تعاون «تلسكوب أفق الحدث» (ثمانية مقاريب راديوية حول العالم)', 'Event Horizon Telescope collaboration (eight radio telescopes worldwide)'),
    what: t(
      "On voit pour la première fois l'ombre d'un trou noir : celui du centre de la galaxie M87, à 55 millions d'années-lumière, 6,5 milliards de fois plus massif que le Soleil.",
      'نرى للمرة الأولى ظلّ ثقب أسود: ثقب مركز مجرة M87، على بعد 55 مليون سنة ضوئية، وكتلته تفوق كتلة الشمس بـ6.5 مليار مرة.',
      'For the first time we see the shadow of a black hole: the one at the centre of galaxy M87, 55 million light-years away, 6.5 billion times the mass of the Sun.',
    ),
    how: t(
      "Des radiotélescopes répartis sur plusieurs continents observent en même temps. Combinés, ils forment un télescope virtuel de la taille de la Terre.",
      'ترصد مقاريب راديوية موزعة على عدة قارات في اللحظة نفسها، فتشكّل معاً مقراباً افتراضياً بحجم الأرض.',
      'Radio telescopes spread across several continents observe at the same moment. Combined, they form a virtual telescope the size of the Earth.',
    ),
    why: t(
      "Les trous noirs étaient connus par leurs effets ; cette image montre directement leur silhouette, comme le prévoyait la relativité générale.",
      'كانت الثقوب السوداء معروفة بآثارها، أما هذه الصورة فتُظهر هيئتها مباشرة، كما تنبأت النسبية العامة.',
      'Black holes were known through their effects; this image shows their silhouette directly, as general relativity predicted.',
    ),
    impact: t(
      "L'image a fait le tour du monde et rendu l'astrophysique visible pour un très large public.",
      'جابت الصورة العالم وجعلت الفيزياء الفلكية مرئية لجمهور واسع جداً.',
      'The image went around the world and made astrophysics visible to a very wide public.',
    ),
    limits: t(
      "L'image reste floue et demande un énorme travail de calcul ; les observations dépendent de la météo sur chaque site.",
      'تبقى الصورة ضبابية وتتطلب عملاً حسابياً ضخماً، وتعتمد الأرصاد على الطقس في كل موقع.',
      'The image is still blurry and requires huge computing work; observations depend on the weather at each site.',
    ),
    question: t(
      'Une image peut-elle changer notre façon de croire à quelque chose ?',
      'هل يمكن لصورة أن تغيّر طريقتنا في الإيمان بشيء ما؟',
      'Can an image change the way we believe in something?',
    ),
    sources: [S.esoEht, S.eht],
  },
  {
    id: 'ingenuity', era: 'past', year: 2021, theme: 'universe', icon: 'Helicopter', art: 'rover',
    title: t('Ingenuity, premier vol sur Mars', 'إنجينيوتي، أول طيران على المريخ', 'Ingenuity, the first flight on Mars'),
    date: t('19 avril 2021', '19 أبريل 2021', '19 April 2021'),
    by: t('NASA — Jet Propulsion Laboratory', 'ناسا — مختبر الدفع النفاث', 'NASA — Jet Propulsion Laboratory'),
    what: t(
      "Un petit hélicoptère réussit le premier vol motorisé et contrôlé d'un aéronef sur une autre planète.",
      'نجحت مروحية صغيرة في أول طيران مزوّد بمحرك ومتحكَّم فيه لطائرة على كوكب آخر.',
      'A small helicopter makes the first powered, controlled flight of an aircraft on another planet.',
    ),
    how: t(
      "Ses pales tournent très vite pour s'appuyer sur un air martien très peu dense. Il vole seul, car les ordres mettent plusieurs minutes à arriver de la Terre.",
      'تدور شفراته بسرعة كبيرة كي ترتكز على هواء المريخ الشديد الخفة، ويطير ذاتياً لأن الأوامر تستغرق دقائق للوصول من الأرض.',
      'Its blades spin very fast to push against the very thin Martian air. It flies on its own, because commands take minutes to arrive from Earth.',
    ),
    why: t(
      "Il prouve qu'on peut voler sur Mars : de futurs engins pourront repérer le terrain pour les robots et les humains.",
      'أثبت أن الطيران على المريخ ممكن، ويمكن لمركبات مستقبلية أن تستكشف التضاريس أمام الروبوتات والبشر.',
      'It proves that flight on Mars is possible: future craft could scout the terrain for robots and humans.',
    ),
    impact: t(
      "Prévu comme une simple démonstration, Ingenuity a effectué bien plus de vols qu'annoncé et a guidé le rover Perseverance.",
      'كان مخططاً له أن يكون مجرد عرض تقني، لكنه نفّذ رحلات أكثر بكثير مما أُعلن وساعد في توجيه المركبة برسفيرنس.',
      'Planned as a simple demonstration, Ingenuity made far more flights than announced and helped guide the Perseverance rover.',
    ),
    limits: t(
      'Un appareil expérimental et fragile, sensible à la poussière et au froid.',
      'جهاز تجريبي هش، يتأثر بالغبار والبرد.',
      'An experimental, fragile machine, sensitive to dust and cold.',
    ),
    question: t(
      "Qu'est-ce qui nous pousse à tenter ce qui semble impossible ?",
      'ما الذي يدفعنا إلى محاولة ما يبدو مستحيلاً؟',
      'What drives us to attempt what seems impossible?',
    ),
    sources: [S.jplIngenuity],
  },
  {
    id: 'webb', era: 'past', year: 2021, theme: 'universe', icon: 'Telescope', art: 'mirror',
    title: t('Le télescope spatial James-Webb', 'تلسكوب جيمس ويب الفضائي', 'The James Webb Space Telescope'),
    date: t('Lancé le 25 décembre 2021', 'أُطلق في 25 ديسمبر 2021', 'Launched on 25 December 2021'),
    by: t('NASA, avec les agences spatiales européenne (ESA) et canadienne (CSA)', 'ناسا مع وكالتي الفضاء الأوروبية (ESA) والكندية (CSA)', 'NASA, with the European (ESA) and Canadian (CSA) space agencies'),
    what: t(
      "Le plus grand télescope jamais envoyé dans l'espace observe l'Univers dans l'infrarouge, une lumière invisible à nos yeux.",
      'أكبر تلسكوب أُرسل إلى الفضاء على الإطلاق يرصد الكون بالأشعة تحت الحمراء، وهو ضوء لا تراه أعيننا.',
      'The largest telescope ever sent into space observes the Universe in infrared, a light invisible to our eyes.',
    ),
    how: t(
      "Un miroir doré fait de 18 segments se déplie dans l'espace, protégé du Soleil par un grand pare-soleil, à 1,5 million de km de la Terre.",
      'تنفتح في الفضاء مرآة ذهبية من 18 قطعة، يحميها من الشمس واقٍ كبير، على بعد 1.5 مليون كيلومتر من الأرض.',
      'A gold mirror made of 18 segments unfolds in space, shielded from the Sun by a large sunshield, 1.5 million km from Earth.',
    ),
    why: t(
      "Il voit des galaxies très lointaines, donc très anciennes, et analyse l'atmosphère de planètes autour d'autres étoiles.",
      'يرى مجرات بعيدة جداً، أي قديمة جداً، ويحلّل أغلفة كواكب تدور حول نجوم أخرى.',
      'It sees very distant, and therefore very ancient, galaxies and analyses the atmospheres of planets around other stars.',
    ),
    impact: t(
      'Ses images, diffusées librement, sont utilisées par des chercheurs du monde entier et dans les écoles.',
      'تُنشر صوره بحرّية، ويستخدمها باحثون من أنحاء العالم وفي المدارس.',
      'Its images, freely released, are used by researchers worldwide and in schools.',
    ),
    limits: t(
      'Un projet très coûteux, avec de longs retards ; trop loin pour être réparé par des astronautes.',
      'مشروع مكلف جداً، عرف تأخيرات طويلة، وهو أبعد من أن يصلحه رواد الفضاء.',
      'A very costly project with long delays; too far away to be repaired by astronauts.',
    ),
    question: t(
      "Pourquoi avons-nous besoin de regarder si loin dans le passé de l'Univers ?",
      'لماذا نحتاج إلى النظر بعيداً إلى هذا الحد في ماضي الكون؟',
      'Why do we need to look so far back into the Universe’s past?',
    ),
    sources: [S.nasaWebb],
  },
  {
    id: 'dart', era: 'past', year: 2022, theme: 'universe', icon: 'Meteor', art: 'comet',
    title: t('DART dévie un astéroïde', 'دارت تحرف مسار كويكب', 'DART deflects an asteroid'),
    date: t('Impact le 26 septembre 2022', 'الاصطدام في 26 سبتمبر 2022', 'Impact on 26 September 2022'),
    by: t('NASA', 'ناسا', 'NASA'),
    what: t(
      "Une sonde percute volontairement le petit astéroïde Dimorphos pour tester s'il est possible de modifier sa trajectoire. Le test réussit.",
      'اصطدم مسبار عمداً بالكويكب الصغير ديمورفوس لاختبار إمكان تغيير مساره، ونجح الاختبار.',
      'A spacecraft deliberately crashes into the small asteroid Dimorphos to test whether its path can be changed. The test succeeds.',
    ),
    how: t(
      "La sonde se guide seule jusqu'à la cible et la frappe à grande vitesse. Des télescopes au sol mesurent ensuite le changement de son orbite autour de l'astéroïde Didymos.",
      'يوجّه المسبار نفسه ذاتياً إلى الهدف ويضربه بسرعة كبيرة، ثم تقيس مقاريب أرضية تغيّر مداره حول الكويكب ديديموس.',
      'The spacecraft steers itself to the target and strikes it at high speed. Ground telescopes then measure the change in its orbit around the asteroid Didymos.',
    ),
    why: t(
      "C'est le premier essai réel de défense planétaire : la preuve qu'on pourrait, avec assez d'avance, détourner un astéroïde dangereux.",
      'إنه أول اختبار حقيقي للدفاع الكوكبي: دليل على أننا قد نستطيع، إذا توفر وقت كافٍ، تحويل مسار كويكب خطير.',
      'It is the first real test of planetary defence: proof that, with enough warning, a dangerous asteroid could be deflected.',
    ),
    impact: t(
      "Aucun astéroïde connu ne menace la Terre pour au moins le siècle prochain, mais l'humanité dispose désormais d'une méthode testée.",
      'لا يهدد أي كويكب معروف الأرض خلال القرن المقبل على الأقل، لكن البشرية صارت تملك طريقة مجرَّبة.',
      'No known asteroid threatens Earth for at least the next century, but humanity now has a tested method.',
    ),
    limits: t(
      "Il faut d'abord repérer les objets dangereux, des années à l'avance ; un seul test a été mené.",
      'يجب أولاً رصد الأجسام الخطيرة قبل سنوات، ولم يُجرَ سوى اختبار واحد.',
      'Dangerous objects must first be spotted years in advance; only one test has been carried out.',
    ),
    question: t(
      "Comment se protéger ensemble d'un danger qui menace toute l'humanité ?",
      'كيف نحمي أنفسنا معاً من خطر يهدد البشرية كلها؟',
      'How do we protect ourselves together from a danger that threatens all of humanity?',
    ),
    sources: [S.nasaDart, S.daly],
  },
  {
    id: 'chandrayaan-3', era: 'past', year: 2023, theme: 'universe', icon: 'Moon', art: 'lander',
    title: t("Chandrayaan-3 près du pôle Sud de la Lune", 'تشاندرايان-3 قرب القطب الجنوبي للقمر', 'Chandrayaan-3 near the Moon’s south pole'),
    date: t('Alunissage le 23 août 2023', 'الهبوط على القمر في 23 أغسطس 2023', 'Moon landing on 23 August 2023'),
    by: t("ISRO, l'agence spatiale indienne", 'منظمة أبحاث الفضاء الهندية (إسرو)', 'ISRO, the Indian Space Research Organisation'),
    what: t(
      "L'Inde pose en douceur un atterrisseur et un petit robot près du pôle Sud de la Lune.",
      'أنزلت الهند بهدوء مركبة هبوط وروبوتاً صغيراً قرب القطب الجنوبي للقمر.',
      'India softly lands a lander and a small rover near the south pole of the Moon.',
    ),
    how: t(
      "L'atterrisseur Vikram se pose seul ; le robot Pragyan en descend pour explorer. Leurs instruments mesurent la température du sol et l'activité sismique.",
      'هبطت المركبة «فيكرام» ذاتياً، ونزل منها الروبوت «براغيان» للاستكشاف، وتقيس أجهزتهما حرارة التربة والنشاط الزلزالي.',
      'The Vikram lander sets down on its own; the Pragyan rover rolls off to explore. Their instruments measure soil temperature and seismic activity.',
    ),
    why: t(
      "Le pôle Sud lunaire pourrait abriter de la glace d'eau, une ressource précieuse pour de futurs explorateurs.",
      'قد يحتوي القطب الجنوبي للقمر على جليد مائي، وهو مورد ثمين للمستكشفين في المستقبل.',
      "The lunar south pole may hold water ice, a precious resource for future explorers.",
    ),
    impact: t(
      "La mission montre qu'une agence au budget modeste peut réussir un exploit spatial, et inspire une génération d'élèves en Inde et ailleurs.",
      'تُظهر المهمة أن وكالة بميزانية متواضعة يمكنها تحقيق إنجاز فضائي، وتُلهم جيلاً من التلاميذ في الهند وخارجها.',
      'The mission shows that an agency with a modest budget can achieve a space feat, and it inspires a generation of pupils in India and beyond.',
    ),
    limits: t(
      "Fonctionnant à l'énergie solaire, les engins n'étaient prévus que pour une journée lunaire (environ deux semaines terrestres).",
      'بما أنها تعمل بالطاقة الشمسية، صُمِّمت المركبتان ليوم قمري واحد فقط (نحو أسبوعين أرضيين).',
      'Running on solar power, the craft were designed for just one lunar day (about two Earth weeks).',
    ),
    question: t(
      "L'exploration de l'espace doit-elle rester l'affaire de quelques pays ?",
      'هل يجب أن يبقى استكشاف الفضاء حكراً على بضع دول؟',
      'Should space exploration remain the business of a few countries?',
    ),
    sources: [S.isroCh3, S.isroCh3Details],
  },
  {
    id: 'artemis-ii', era: 'present', year: 2026, theme: 'universe', icon: 'Rocket', art: 'orion',
    title: t('Artemis II : des humains autour de la Lune', 'أرتيميس 2: بشر حول القمر', 'Artemis II: humans around the Moon'),
    date: t(
      'Mission accomplie : lancement le 1ᵉʳ avril 2026, retour sur Terre le 10 avril 2026',
      'مهمة مكتملة: الإطلاق في 1 أبريل 2026 والعودة إلى الأرض في 10 أبريل 2026',
      'Mission completed: launched 1 April 2026, back on Earth 10 April 2026',
    ),
    by: t('NASA avec l’Agence spatiale canadienne', 'ناسا مع وكالة الفضاء الكندية', 'NASA with the Canadian Space Agency'),
    what: t(
      "Quatre astronautes — Reid Wiseman, Victor Glover, Christina Koch (NASA) et Jeremy Hansen (Agence spatiale canadienne) — ont fait le tour de la Lune et sont revenus sur Terre le 10 avril 2026 : les premiers humains à voyager jusqu’à la Lune depuis plus d’un demi-siècle.",
      'دار أربعة روّاد فضاء — ريد وايزمان وفيكتور غلوفر وكريستينا كوك (ناسا) وجيريمي هانسن (وكالة الفضاء الكندية) — حول القمر وعادوا إلى الأرض في 10 أبريل 2026، ليكونوا أول بشر يسافرون إلى القمر منذ أكثر من نصف قرن.',
      'Four astronauts — Reid Wiseman, Victor Glover, Christina Koch (NASA) and Jeremy Hansen (Canadian Space Agency) — flew around the Moon and returned to Earth on 10 April 2026: the first humans to travel to the Moon in more than half a century.',
    ),
    how: t(
      "La fusée SLS a lancé la capsule Orion depuis le centre spatial Kennedy (Floride) le 1ᵉʳ avril. Orion a survolé la Lune le 6 avril, puis a amerri dans l’océan Pacifique, au large de San Diego, après un voyage de près de dix jours.",
      'أطلق صاروخ SLS كبسولة «أوريون» من مركز كينيدي للفضاء (فلوريدا) في 1 أبريل. حلّقت أوريون حول القمر في 6 أبريل، ثم هبطت في المحيط الهادئ قبالة سان دييغو بعد رحلة دامت نحو عشرة أيام.',
      'The SLS rocket launched the Orion capsule from Kennedy Space Center (Florida) on 1 April. Orion flew past the Moon on 6 April, then splashed down in the Pacific Ocean off San Diego after a journey of nearly ten days.',
    ),
    why: t(
      "Premier vol habité de la fusée SLS et d’Orion : l’équipage a testé les systèmes de survie et piloté le vaisseau à la main, pour préparer le retour d’astronautes à la surface de la Lune avec Artemis III et les missions suivantes.",
      'أول رحلة مأهولة لصاروخ SLS وكبسولة أوريون: اختبر الطاقم أنظمة دعم الحياة وقاد المركبة يدوياً، تمهيداً لعودة روّاد الفضاء إلى سطح القمر مع أرتيميس 3 والمهمات التالية.',
      'The first crewed flight of the SLS rocket and Orion: the crew tested the life-support systems and flew the spacecraft by hand, preparing for astronauts to return to the lunar surface with Artemis III and later missions.',
    ),
    impact: t(
      "Un record : à 252 756 milles (environ 406 770 km) de la Terre, l’équipage est allé plus loin qu’aucun humain avant lui, battant le record d’Apollo 13 (1970). Les astronautes ont rapporté plus de 7 000 images de la Lune.",
      'رقم قياسي: على بعد 252,756 ميلاً (نحو 406,770 كيلومتراً) من الأرض، ذهب الطاقم أبعد مما وصل إليه أي إنسان من قبل، متجاوزاً رقم أبولو 13 (1970). والتقط الروّاد أكثر من 7,000 صورة للقمر.',
      'A record: 252,756 miles (about 406,770 km) from Earth, the crew went farther than any humans before them, beating the Apollo 13 record (1970). The astronauts brought back more than 7,000 images of the Moon.',
    ),
    limits: t(
      "C’était un vol d’essai : personne ne s’est posé sur la Lune, l’alunissage est prévu pour les missions suivantes. Selon la NASA, l’équipage a accepté un risque important en volant le premier sur ce vaisseau.",
      'كانت رحلة تجريبية: لم يهبط أحد على القمر، فالهبوط مخطط للمهمات التالية. وبحسب ناسا، قبل الطاقم مخاطرة كبيرة بكونه أول من يطير بهذه المركبة.',
      'It was a test flight: nobody landed on the Moon; landing is planned for later missions. According to NASA, the crew accepted significant risk by being the first to fly this spacecraft.',
    ),
    question: t(
      'Retourner sur la Lune : pour quoi faire, et pour qui ?',
      'العودة إلى القمر: من أجل ماذا، ومن أجل من؟',
      'Going back to the Moon: what for, and for whom?',
    ),
    sources: [S.nasaArtemis2Return, S.nasaArtemis],
  },
  // ─────────────────────────── Planète & énergie ───────────────────────────
  {
    id: 'perovskite', era: 'past', year: 2009, theme: 'planet', icon: 'SolarPanel2', art: 'solarplane',
    title: t('Les cellules solaires pérovskites', 'الخلايا الشمسية البيروفسكايتية', 'Perovskite solar cells'),
    date: t('Publié en 2009', 'نُشر سنة 2009', 'Published in 2009'),
    by: t('Akihiro Kojima, Tsutomu Miyasaka et leurs collègues (Japon)', 'أكيهيرو كوجيما وتسوتومو ميياساكا وزملاؤهما (اليابان)', 'Akihiro Kojima, Tsutomu Miyasaka and colleagues (Japan)'),
    what: t(
      "Une équipe japonaise utilise pour la première fois des cristaux de « pérovskite » pour capter la lumière dans une cellule solaire.",
      'استخدم فريق ياباني للمرة الأولى بلورات «البيروفسكايت» لالتقاط الضوء في خلية شمسية.',
      'A Japanese team uses "perovskite" crystals to capture light in a solar cell for the first time.',
    ),
    how: t(
      "Une couche très fine de ce matériau absorbe la lumière et libère des électrons. Elle peut être fabriquée à basse température, comme une encre.",
      'تمتص طبقة رقيقة جداً من هذه المادة الضوء وتحرّر الإلكترونات، ويمكن تصنيعها في درجة حرارة منخفضة، كالحبر.',
      'A very thin layer of this material absorbs light and releases electrons. It can be made at low temperature, like an ink.',
    ),
    why: t(
      "Ces cellules pourraient devenir plus légères et moins chères que le silicium ; leur rendement a progressé très vite dans les laboratoires.",
      'قد تصبح هذه الخلايا أخف وأرخص من السيليكون، وقد ارتفعت كفاءتها بسرعة كبيرة في المختبرات.',
      'These cells could become lighter and cheaper than silicon; their efficiency has risen very quickly in laboratories.',
    ),
    impact: t(
      "Des milliers d'équipes dans le monde travaillent sur ce matériau, souvent combiné au silicium pour capter davantage de lumière.",
      'تعمل آلاف الفرق حول العالم على هذه المادة، وغالباً ما تُدمج مع السيليكون لالتقاط مزيد من الضوء.',
      'Thousands of teams worldwide work on this material, often combined with silicon to capture more light.',
    ),
    limits: t(
      "Le premier rendement était faible, et ces cellules s'abîment encore vite à l'humidité et à la chaleur ; certaines contiennent du plomb.",
      'كانت الكفاءة الأولى ضعيفة، ولا تزال هذه الخلايا تتلف بسرعة بفعل الرطوبة والحرارة، وبعضها يحتوي على الرصاص.',
      'The first efficiency was low, and these cells still degrade quickly with humidity and heat; some contain lead.',
    ),
    question: t(
      "Comment rendre l'énergie du Soleil accessible à tous, partout ?",
      'كيف نجعل طاقة الشمس في متناول الجميع، في كل مكان؟',
      "How can we make the Sun's energy available to everyone, everywhere?",
    ),
    sources: [S.kojima],
  },
  {
    id: 'paris-agreement', era: 'past', year: 2015, theme: 'planet', icon: 'World', art: 'globe',
    title: t("L'Accord de Paris sur le climat", 'اتفاق باريس للمناخ', 'The Paris Agreement on climate'),
    date: t('Adopté le 12 décembre 2015, en vigueur le 4 novembre 2016', 'اعتُمد في 12 ديسمبر 2015 ودخل حيز التنفيذ في 4 نوفمبر 2016', 'Adopted on 12 December 2015, in force on 4 November 2016'),
    by: t('Les Parties à la Convention climat des Nations unies (COP21)', 'الأطراف في اتفاقية الأمم المتحدة الإطارية بشأن تغير المناخ (COP21)', 'The Parties to the UN climate convention (COP21)'),
    what: t(
      "Presque tous les pays du monde s'engagent ensemble à limiter le réchauffement nettement sous 2 °C, en visant 1,5 °C.",
      'التزمت كل دول العالم تقريباً معاً بحصر الاحترار في ما دون درجتين مئويتين بكثير، مع السعي إلى 1.5 درجة.',
      'Almost every country in the world commits together to keeping warming well below 2 °C, aiming for 1.5 °C.',
    ),
    how: t(
      "Chaque pays présente son propre plan de réduction des émissions, le revoit à la hausse tous les cinq ans et rend compte de ses progrès.",
      'تقدّم كل دولة خطتها الخاصة لخفض الانبعاثات، وترفع طموحها كل خمس سنوات، وتقدّم تقارير عن تقدّمها.',
      'Each country submits its own plan to cut emissions, raises its ambition every five years and reports on its progress.',
    ),
    why: t(
      "Un problème mondial reçoit pour la première fois une réponse quasi universelle.",
      'تحظى مشكلة عالمية للمرة الأولى باستجابة شبه شاملة.',
      'For the first time, a global problem receives an almost universal response.',
    ),
    impact: t(
      "L'accord sert de cadre aux politiques climatiques nationales et aux investissements dans les énergies renouvelables.",
      'يشكّل الاتفاق إطاراً للسياسات المناخية الوطنية وللاستثمار في الطاقات المتجددة.',
      'The agreement frames national climate policies and investment in renewable energy.',
    ),
    limits: t(
      "Les engagements actuels des pays ne suffisent pas encore pour atteindre l'objectif, et l'accord ne prévoit pas de sanction.",
      'لا تكفي التزامات الدول الحالية بعدُ لبلوغ الهدف، ولا ينصّ الاتفاق على عقوبات.',
      "Countries' current pledges are not yet enough to reach the goal, and the agreement has no penalties.",
    ),
    question: t(
      'Comment des pays aux intérêts différents peuvent-ils décider ensemble pour la planète ?',
      'كيف يمكن لدول ذات مصالح مختلفة أن تقرّر معاً من أجل الكوكب؟',
      'How can countries with different interests decide together for the planet?',
    ),
    sources: [S.unfccc],
  },
  {
    id: 'fusion-ignition', era: 'past', year: 2022, theme: 'planet', icon: 'SunHigh', art: 'fusion',
    title: t("L'ignition de la fusion nucléaire", 'إشعال الاندماج النووي', 'Nuclear fusion ignition'),
    date: t('Expérience du 5 décembre 2022', 'تجربة 5 ديسمبر 2022', 'Experiment of 5 December 2022'),
    by: t('National Ignition Facility, Lawrence Livermore National Laboratory (États-Unis)', 'منشأة الإشعال الوطنية، مختبر لورانس ليفرمور الوطني (الولايات المتحدة)', 'National Ignition Facility, Lawrence Livermore National Laboratory (United States)'),
    what: t(
      "Pour la première fois, une réaction de fusion produit plus d'énergie que celle apportée à sa cible : 3,15 mégajoules obtenus pour 2,05 mégajoules envoyés.",
      'للمرة الأولى، ينتج تفاعل اندماج طاقة أكثر من تلك التي وصلت إلى هدفه: 3.15 ميغاجول مقابل 2.05 ميغاجول مُرسَلة.',
      'For the first time, a fusion reaction produces more energy than was delivered to its target: 3.15 megajoules out for 2.05 megajoules in.',
    ),
    how: t(
      "Des lasers très puissants compriment une minuscule capsule d'hydrogène ; ses noyaux fusionnent, comme au cœur du Soleil.",
      'تضغط أشعة ليزر شديدة القوة كبسولة هيدروجين صغيرة جداً، فتندمج أنويتها كما يحدث في قلب الشمس.',
      'Very powerful lasers compress a tiny capsule of hydrogen; its nuclei fuse, as in the heart of the Sun.',
    ),
    why: t(
      "C'est la preuve scientifique qu'une énergie de fusion est possible : abondante et sans émission de CO₂.",
      'إنه الدليل العلمي على إمكان طاقة الاندماج: طاقة وفيرة بلا انبعاثات ثاني أكسيد الكربون.',
      'It is the scientific proof that fusion energy is possible: abundant and free of CO₂ emissions.',
    ),
    impact: t(
      "Aucune électricité n'est encore produite : selon le ministère américain de l'Énergie, beaucoup de progrès restent nécessaires avant d'alimenter des maisons.",
      'لم تُنتج أي كهرباء بعد: وبحسب وزارة الطاقة الأمريكية، لا يزال يلزم تقدّم كبير قبل تزويد المنازل بالطاقة.',
      'No electricity is produced yet: according to the US Department of Energy, much progress is still needed before it can power homes.',
    ),
    limits: t(
      "Les lasers consomment bien plus d'électricité que la réaction n'en produit ; une centrale demanderait des tirs très rapides et des matériaux très résistants.",
      'تستهلك أشعة الليزر كهرباء أكثر بكثير مما ينتجه التفاعل، وتتطلب أي محطة طلقات متتالية سريعة جداً ومواد شديدة المقاومة.',
      'The lasers use far more electricity than the reaction produces; a power plant would need very rapid shots and very tough materials.',
    ),
    question: t(
      "Faut-il investir aujourd'hui dans une énergie qui ne servira peut-être que dans plusieurs décennies ?",
      'هل يجب أن نستثمر اليوم في طاقة قد لا تُستخدم إلا بعد عقود؟',
      'Should we invest today in an energy that may only be useful in several decades?',
    ),
    sources: [S.doeIgnition, S.nifPrl],
  },

  // ═══════════════════ 2027–2046 : scénarios imaginés ═══════════════════
  {
    id: 'speech-translation', era: 'future', year: 2031, theme: 'digital', icon: 'Language', art: 'earbud', maturity: 4,
    title: t('Se comprendre dans toutes les langues', 'أن نتفاهم بكل اللغات', 'Understanding each other in every language'),
    date: t('Scénario imaginé pour 2031', 'سيناريو متخيَّل لعام 2031', 'Scenario imagined for 2031'),
    by: t('Scénario du musée', 'سيناريو من المتحف', 'Museum scenario'),
    what: t(
      "Nous imaginons qu'en 2031, un petit écouteur traduit la parole presque instantanément, y compris dans des langues peu présentes sur internet.",
      'نتخيّل أنه في عام 2031، ستترجم سماعة صغيرة الكلام بشكل شبه فوري، بما في ذلك لغات قليلة الحضور على الإنترنت.',
      'We imagine that by 2031, a small earpiece translates speech almost instantly, including languages that are rare on the internet.',
    ),
    how: t(
      "Un modèle de traduction de la parole fonctionnerait directement sur l'appareil, sans connexion, en gardant la voix et le ton de la personne.",
      'سيعمل نموذج لترجمة الكلام مباشرة على الجهاز دون اتصال، مع الحفاظ على صوت المتحدث ونبرته.',
      "A speech-translation model would run directly on the device, offline, keeping the speaker's voice and tone.",
    ),
    basis: t(
      "En 2025, une équipe de recherche a publié dans Nature un système qui traduit la parole et le texte pour une centaine de langues.",
      'في 2025 نشر فريق بحثي في مجلة «نيتشر» نظاماً يترجم الكلام والنصوص لنحو مئة لغة.',
      'In 2025, a research team published in Nature a system that translates speech and text for about a hundred languages.',
    ),
    why: t(
      "Soins, école, démarches : ne plus être exclu parce qu'on ne parle pas la langue du pays.",
      'في العلاج والمدرسة والمعاملات: ألّا يُقصى أحد لأنه لا يتكلم لغة البلد.',
      "Healthcare, school, paperwork: no longer being excluded for not speaking the country's language.",
    ),
    impact: t(
      'Des migrants, des voyageurs ou des personnes sourdes (avec sous-titres) pourraient échanger plus facilement.',
      'قد يتواصل المهاجرون والمسافرون والصمّ (بالترجمة النصية) بسهولة أكبر.',
      'Migrants, travellers or deaf people (with captions) could communicate more easily.',
    ),
    limits: t(
      "Erreurs de sens, langues orales sans données, risque d'apprendre moins les langues des autres, et respect de la vie privée.",
      'أخطاء في المعنى، ولغات شفوية بلا بيانات، وخطر أن نتعلم لغات الآخرين أقل، واحترام الخصوصية.',
      "Errors in meaning, oral languages without data, the risk of learning others' languages less, and privacy.",
    ),
    question: t(
      "Si une machine traduit tout, aurons-nous encore envie d'apprendre la langue de l'autre ?",
      'إذا ترجمت الآلة كل شيء، فهل سنظل نرغب في تعلّم لغة الآخر؟',
      "If a machine translates everything, will we still want to learn each other's language?",
    ),
    sources: [S.seamless],
  },
  {
    id: 'cancer-blood-test', era: 'future', year: 2032, theme: 'health', icon: 'TestPipe', art: 'dnaarchive', maturity: 3,
    title: t('Dépister les cancers par une prise de sang', 'الكشف عن السرطان بتحليل دم', 'Screening for cancers with a blood test'),
    date: t('Scénario imaginé pour 2032', 'سيناريو متخيَّل لعام 2032', 'Scenario imagined for 2032'),
    by: t('Scénario du musée', 'سيناريو من المتحف', 'Museum scenario'),
    what: t(
      "Nous imaginons qu'en 2032, une simple prise de sang annuelle chez le médecin repère tôt de nombreux cancers.",
      'نتخيّل أنه في عام 2032، سيكشف تحليل دم سنوي بسيط لدى الطبيب عن أنواع كثيرة من السرطان في مرحلة مبكرة.',
      "We imagine that by 2032, a simple yearly blood test at the doctor's picks up many cancers early.",
    ),
    how: t(
      "Les tumeurs libèrent dans le sang de petits fragments d'ADN portant des marques chimiques particulières ; un logiciel les reconnaît et indique l'organe probablement touché.",
      'تطلق الأورام في الدم قطعاً صغيرة من الحمض النووي تحمل علامات كيميائية خاصة، فيتعرّف عليها برنامج ويحدد العضو المصاب على الأرجح.',
      'Tumours release small fragments of DNA with particular chemical marks into the blood; software recognises them and points to the organ likely affected.',
    ),
    basis: t(
      "Un test de ce type a déjà été évalué en 2021 sur plusieurs milliers de personnes : il détecte des signaux de plus de 50 types de cancer, mais rate encore de nombreux cancers débutants.",
      'قُيِّم اختبار من هذا النوع سنة 2021 على عدة آلاف من الأشخاص: يكشف إشارات أكثر من 50 نوعاً من السرطان، لكنه لا يزال يفوّت كثيراً من السرطانات في بدايتها.',
      'A test of this kind was evaluated in 2021 on several thousand people: it detects signals from more than 50 cancer types, but still misses many early cancers.',
    ),
    why: t(
      'Un cancer découvert tôt se soigne en général plus facilement.',
      'السرطان المكتشف مبكراً يُعالَج عادة بسهولة أكبر.',
      'A cancer found early is usually easier to treat.',
    ),
    impact: t(
      'Moins de diagnostics tardifs, notamment pour des cancers sans dépistage aujourd’hui.',
      'تشخيصات متأخرة أقل، خاصة لأنواع سرطان لا يوجد لها اليوم فحص مبكر.',
      'Fewer late diagnoses, especially for cancers with no screening today.',
    ),
    limits: t(
      "Fausses alertes et angoisse, cancers manqués, coût, et il reste à prouver que ce dépistage réduit vraiment la mortalité.",
      'إنذارات كاذبة وقلق، وسرطانات لا تُكتشف، وتكلفة، ولا يزال يجب إثبات أن هذا الفحص يقلّل الوفيات فعلاً.',
      'False alarms and anxiety, missed cancers, cost, and it remains to be proven that this screening really reduces deaths.',
    ),
    question: t(
      'Voudriez-vous savoir très tôt qu’une maladie se prépare, même sans certitude ?',
      'هل تودّ أن تعرف مبكراً جداً أن مرضاً ما يتكوّن، حتى من دون يقين؟',
      'Would you want to know very early that an illness may be coming, even without certainty?',
    ),
    sources: [S.klein],
  },
  {
    id: 'air-water', era: 'future', year: 2034, theme: 'planet', icon: 'CloudRain', art: 'desal', maturity: 3,
    title: t("De l'eau potable tirée de l'air", 'ماء صالح للشرب مستخرج من الهواء', 'Drinking water drawn from the air'),
    date: t('Scénario imaginé pour 2034', 'سيناريو متخيَّل لعام 2034', 'Scenario imagined for 2034'),
    by: t('Scénario du musée', 'سيناريو من المتحف', 'Museum scenario'),
    what: t(
      "Nous imaginons qu'en 2034, des capteurs posés sur les toits des écoles des régions sèches fournissent chaque jour de l'eau potable, sans électricité.",
      'نتخيّل أنه في عام 2034، ستوفّر لواقط على أسطح المدارس في المناطق الجافة ماءً صالحاً للشرب كل يوم، دون كهرباء.',
      'We imagine that by 2034, collectors on school roofs in dry regions provide drinking water every day, without electricity.',
    ),
    how: t(
      "Un matériau poreux capte l'humidité de l'air la nuit ; le jour, la chaleur du Soleil la libère et l'eau est recueillie.",
      'تلتقط مادة مسامية رطوبة الهواء ليلاً، وفي النهار تحرّرها حرارة الشمس فيُجمع الماء.',
      "A porous material traps moisture from the air at night; in the daytime, the Sun's heat releases it and the water is collected.",
    ),
    basis: t(
      "En 2017, des chercheurs ont obtenu 2,8 litres d'eau par kilogramme de matériau et par jour avec un air très sec, grâce à la seule lumière du Soleil. Ces matériaux (les MOF) ont reçu le prix Nobel de chimie 2025.",
      'في 2017 حصل باحثون على 2.8 لتر من الماء لكل كيلوغرام من المادة يومياً في هواء شديد الجفاف، بضوء الشمس وحده. ونالت هذه المواد (الأطر المعدنية العضوية) جائزة نوبل للكيمياء 2025.',
      'In 2017, researchers obtained 2.8 litres of water per kilogram of material per day in very dry air, using sunlight alone. These materials (MOFs) received the 2025 Nobel Prize in Chemistry.',
    ),
    why: t(
      "Des centaines de millions de personnes manquent d'eau potable sûre, souvent loin de tout réseau.",
      'يفتقر مئات الملايين من الناس إلى ماء شرب آمن، وغالباً ما يعيشون بعيداً عن أي شبكة.',
      'Hundreds of millions of people lack safe drinking water, often far from any network.',
    ),
    impact: t(
      "Moins de kilomètres parcourus pour chercher de l'eau, souvent par des enfants et des femmes.",
      'كيلومترات أقل تُقطع لجلب الماء، وهي مهمة يقوم بها في الغالب الأطفال والنساء.',
      'Fewer kilometres walked to fetch water, a task often done by children and women.',
    ),
    limits: t(
      "Quantités encore faibles, coût des matériaux, entretien et durabilité à prouver sur des années.",
      'كميات لا تزال ضعيفة، وتكلفة المواد، والصيانة، والمتانة التي يجب إثباتها على مدى سنوات.',
      'Still small quantities, material costs, maintenance and durability to be proven over years.',
    ),
    question: t(
      "L'eau potable devrait-elle être un droit garanti à chaque être humain ?",
      'هل يجب أن يكون الماء الصالح للشرب حقاً مضموناً لكل إنسان؟',
      'Should drinking water be a guaranteed right for every human being?',
    ),
    sources: [S.kimMof, S.nobelChem2025],
  },
  {
    id: 'plastic-enzymes', era: 'future', year: 2038, theme: 'planet', icon: 'Recycle', art: 'coral', maturity: 3,
    title: t('Des enzymes qui recyclent le plastique', 'إنزيمات تعيد تدوير البلاستيك', 'Enzymes that recycle plastic'),
    date: t('Scénario imaginé pour 2038', 'سيناريو متخيَّل لعام 2038', 'Scenario imagined for 2038'),
    by: t('Scénario du musée', 'سيناريو من المتحف', 'Museum scenario'),
    what: t(
      "Nous imaginons qu'en 2038, chaque grande ville possède une usine où des enzymes décomposent les bouteilles en plastique pour en refaire des neuves, à l'infini.",
      'نتخيّل أنه في عام 2038، ستملك كل مدينة كبيرة مصنعاً تفكّك فيه الإنزيمات الزجاجات البلاستيكية لصنع زجاجات جديدة، بلا نهاية.',
      'We imagine that by 2038, every large city has a plant where enzymes break plastic bottles down to make new ones, again and again.',
    ),
    how: t(
      "Des enzymes — des protéines qui accélèrent les réactions chimiques — découpent le plastique PET en ses briques de base, qui servent à fabriquer un plastique neuf.",
      'تقطّع الإنزيمات — وهي بروتينات تسرّع التفاعلات الكيميائية — بلاستيك PET إلى وحداته الأساسية، التي تُستعمل لصنع بلاستيك جديد.',
      'Enzymes — proteins that speed up chemical reactions — cut PET plastic into its basic building blocks, which are used to make new plastic.',
    ),
    basis: t(
      "En 2016, une bactérie capable de dégrader le plastique PET a été découverte au Japon ; en 2020, une enzyme améliorée a permis de recycler des bouteilles en laboratoire.",
      'في 2016 اكتُشفت في اليابان بكتيريا قادرة على تحليل بلاستيك PET، وفي 2020 سمح إنزيم محسَّن بإعادة تدوير زجاجات في المختبر.',
      'In 2016, a bacterium able to break down PET plastic was discovered in Japan; in 2020, an improved enzyme made it possible to recycle bottles in the lab.',
    ),
    why: t(
      "Le plastique s'accumule dans la nature ; le recycler vraiment éviterait d'en produire du nouveau à partir du pétrole.",
      'يتراكم البلاستيك في الطبيعة، وإعادة تدويره فعلاً ستجنّبنا إنتاج بلاستيك جديد من النفط.',
      'Plastic piles up in nature; truly recycling it would avoid making new plastic from oil.',
    ),
    impact: t(
      "Moins de déchets plastiques dans les rivières et les océans.",
      'نفايات بلاستيكية أقل في الأنهار والمحيطات.',
      'Less plastic waste in rivers and oceans.',
    ),
    limits: t(
      "Ne fonctionne que pour certains plastiques, demande un tri et de l'énergie ; recycler ne remplace pas le fait d'en utiliser moins.",
      'لا ينجح إلا مع بعض أنواع البلاستيك، ويتطلب فرزاً وطاقة، وإعادة التدوير لا تغني عن تقليل الاستهلاك.',
      'Works only for some plastics, needs sorting and energy; recycling does not replace using less.',
    ),
    question: t(
      'Une solution technique peut-elle nous dispenser de changer nos habitudes ?',
      'هل يمكن لحلّ تقني أن يعفينا من تغيير عاداتنا؟',
      'Can a technical fix spare us from changing our habits?',
    ),
    sources: [S.yoshida, S.tournier],
  },
  {
    id: 'moon-station', era: 'future', year: 2040, theme: 'universe', icon: 'Planet', art: 'moonbase', maturity: 3,
    title: t('Une station de recherche au pôle Sud lunaire', 'محطة أبحاث في القطب الجنوبي للقمر', 'A research station at the lunar south pole'),
    date: t('Scénario imaginé pour 2040', 'سيناريو متخيَّل لعام 2040', 'Scenario imagined for 2040'),
    by: t('Scénario du musée', 'سيناريو من المتحف', 'Museum scenario'),
    what: t(
      "Nous imaginons qu'en 2040, des scientifiques de plusieurs pays vivent quelques semaines dans une station près du pôle Sud de la Lune.",
      'نتخيّل أنه في عام 2040، سيعيش علماء من عدة دول بضعة أسابيع في محطة قرب القطب الجنوبي للقمر.',
      'We imagine that by 2040, scientists from several countries live for a few weeks in a station near the Moon’s south pole.',
    ),
    how: t(
      "La station utiliserait l'énergie solaire et la glace des cratères pour produire de l'eau et de l'oxygène.",
      'ستستخدم المحطة الطاقة الشمسية وجليد الفوهات لإنتاج الماء والأكسجين.',
      'The station would use solar power and ice from craters to produce water and oxygen.',
    ),
    basis: t(
      "En 2009, la mission LCROSS a détecté de l'eau dans un cratère du pôle Sud ; Chandrayaan-3 s'y est posé en 2023 et Artemis II a ramené des humains autour de la Lune en 2026.",
      'في 2009 رصدت مهمة LCROSS الماء في فوهة بالقطب الجنوبي، وهبطت تشاندرايان-3 هناك في 2023، وأعادت أرتيميس 2 البشر إلى مدار حول القمر في 2026.',
      'In 2009 the LCROSS mission detected water in a south-pole crater; Chandrayaan-3 landed there in 2023 and Artemis II took humans back around the Moon in 2026.',
    ),
    why: t(
      'Étudier la Lune, tester la vie loin de la Terre et préparer de plus longs voyages.',
      'دراسة القمر، واختبار الحياة بعيداً عن الأرض، والتحضير لرحلات أطول.',
      'To study the Moon, test living far from Earth and prepare for longer journeys.',
    ),
    impact: t(
      "Des technologies de recyclage de l'eau et de l'air utiles aussi sur Terre.",
      'تقنيات لإعادة تدوير الماء والهواء مفيدة على الأرض أيضاً.',
      'Water and air recycling technologies that are useful on Earth too.',
    ),
    limits: t(
      "Coût énorme, radiations, poussière lunaire, et questions de droit : à qui appartiennent les ressources de la Lune ?",
      'تكلفة هائلة، وإشعاعات، وغبار القمر، وأسئلة قانونية: لمن تعود موارد القمر؟',
      'Huge cost, radiation, lunar dust, and legal questions: who owns the Moon’s resources?',
    ),
    question: t(
      "La Lune doit-elle rester un bien commun de l'humanité ?",
      'هل يجب أن يبقى القمر ملكاً مشتركاً للبشرية؟',
      'Should the Moon remain a common good of humanity?',
    ),
    sources: [S.lcross, S.nasaArtemis, S.isroCh3],
  },
  {
    id: 'bioprinted-kidney', era: 'future', year: 2041, theme: 'health', icon: 'Printer', art: 'organ', maturity: 2,
    title: t('Un rein imprimé en 3D', 'كلية مطبوعة ثلاثياً', 'A 3D-printed kidney'),
    date: t('Scénario imaginé pour 2041', 'سيناريو متخيَّل لعام 2041', 'Scenario imagined for 2041'),
    by: t('Scénario du musée', 'سيناريو من المتحف', 'Museum scenario'),
    what: t(
      "Nous imaginons qu'en 2041, un premier rein fabriqué avec les cellules du patient est greffé, sans attente d'un donneur ni rejet.",
      'نتخيّل أنه في عام 2041، تُزرع أول كلية مصنوعة من خلايا المريض نفسه، دون انتظار متبرّع ودون رفض.',
      "We imagine that by 2041, a first kidney made from the patient's own cells is transplanted, with no wait for a donor and no rejection.",
    ),
    how: t(
      "Une imprimante dépose couche par couche des cellules vivantes et creuse de fins canaux pour que le sang irrigue le tissu.",
      'تضع طابعة طبقة فوق طبقة خلايا حية، وتحفر قنوات دقيقة كي يغذّي الدم النسيج.',
      'A printer lays down living cells layer by layer and leaves fine channels so blood can feed the tissue.',
    ),
    basis: t(
      "En 2019, des chercheurs ont fabriqué des tissus humains denses traversés de canaux où l'on peut faire circuler un liquide : une étape, encore loin d'un organe complet.",
      'في 2019 صنع باحثون أنسجة بشرية كثيفة تخترقها قنوات يمكن تمرير سائل فيها: خطوة لا تزال بعيدة عن عضو كامل.',
      'In 2019, researchers made dense human tissue crossed by channels through which fluid can flow: a step that is still far from a complete organ.',
    ),
    why: t(
      "De nombreux malades attendent des années une greffe, faute de donneurs.",
      'ينتظر كثير من المرضى زرع عضو سنوات طويلة بسبب نقص المتبرعين.',
      'Many patients wait years for a transplant because there are not enough donors.',
    ),
    impact: t(
      'Moins de dialyse, plus de vies sauvées.',
      'غسيل كلى أقل، وأرواح أكثر تُنقَذ.',
      'Less dialysis, more lives saved.',
    ),
    limits: t(
      "Un rein est extrêmement complexe ; il faudra des décennies d'essais, et le coût pourrait réserver la technique à quelques-uns.",
      'الكلية عضو شديد التعقيد، وستلزم عقود من التجارب، وقد تجعل التكلفةُ التقنيةَ حكراً على قلة.',
      'A kidney is extremely complex; decades of trials will be needed, and the cost could restrict the technique to a few.',
    ),
    question: t(
      "Si l'on pouvait fabriquer des organes, que deviendrait le don d'organes ?",
      'لو أمكن صنع الأعضاء، فماذا سيبقى من التبرع بالأعضاء؟',
      'If we could manufacture organs, what would become of organ donation?',
    ),
    sources: [S.skylarScott],
  },
  {
    id: 'thought-to-text', era: 'future', year: 2042, theme: 'digital', icon: 'Brain', art: 'brain', maturity: 2,
    title: t('Écrire par la pensée, sans implant', 'الكتابة بالتفكير، دون زرع', 'Writing by thought, without an implant'),
    date: t('Scénario imaginé pour 2042', 'سيناريو متخيَّل لعام 2042', 'Scenario imagined for 2042'),
    by: t('Scénario du musée', 'سيناريو من المتحف', 'Museum scenario'),
    what: t(
      "Nous imaginons qu'en 2042, une personne qui ne peut plus parler compose des phrases par la pensée, avec un casque léger.",
      'نتخيّل أنه في عام 2042، سيتمكن شخص فقد القدرة على الكلام من تأليف جمل بالتفكير، بواسطة خوذة خفيفة.',
      'We imagine that by 2042, a person who can no longer speak composes sentences by thought, using a light headset.',
    ),
    how: t(
      "Le casque mesurerait l'activité du cerveau de l'extérieur ; un modèle de langage en déduirait le sens de ce que la personne veut dire.",
      'ستقيس الخوذة نشاط الدماغ من الخارج، ويستنتج نموذج لغوي معنى ما يريد الشخص قوله.',
      "The headset would measure brain activity from outside the skull; a language model would infer the meaning of what the person wants to say.",
    ),
    basis: t(
      "En 2023, des chercheurs ont reconstruit le sens général de phrases à partir d'enregistrements non invasifs du cerveau (IRM). Le système ne fonctionnait qu'avec la coopération de la personne et un très gros appareil.",
      'في 2023 أعاد باحثون بناء المعنى العام لجمل انطلاقاً من تسجيلات غير جراحية للدماغ (الرنين المغناطيسي). ولم يكن النظام يعمل إلا بتعاون الشخص وبجهاز ضخم جداً.',
      'In 2023, researchers reconstructed the general meaning of sentences from non-invasive brain recordings (MRI). The system only worked with the person’s cooperation and a very large machine.',
    ),
    why: t(
      "Redonner la parole aux personnes paralysées ou atteintes de maladies neurologiques.",
      'إعادة القدرة على التعبير للأشخاص المشلولين أو المصابين بأمراض عصبية.',
      'To give a voice back to people who are paralysed or have neurological diseases.',
    ),
    impact: t(
      "Communiquer avec ses proches et ses soignants sans chirurgie.",
      'التواصل مع الأقارب ومقدّمي الرعاية دون جراحة.',
      'Communicating with loved ones and carers without surgery.',
    ),
    limits: t(
      "Précision encore faible, appareils lourds, et une question essentielle : protéger nos pensées, la dernière part de vie privée.",
      'دقة لا تزال ضعيفة، وأجهزة ثقيلة، وسؤال جوهري: حماية أفكارنا، آخر ما تبقّى من حياتنا الخاصة.',
      'Accuracy still low, heavy equipment, and a key question: protecting our thoughts, the last part of our privacy.',
    ),
    question: t(
      'Qui devrait avoir le droit de lire dans nos pensées, même pour nous aider ?',
      'من يحق له أن يقرأ أفكارنا، حتى لو كان ذلك لمساعدتنا؟',
      'Who should have the right to read our thoughts, even to help us?',
    ),
    sources: [S.tang],
  },
  {
    id: 'fusion-plant', era: 'future', year: 2045, theme: 'planet', icon: 'Bolt', art: 'tokamak', maturity: 2,
    title: t('Une centrale pilote à fusion', 'محطة تجريبية للاندماج النووي', 'A pilot fusion power plant'),
    date: t('Scénario imaginé pour 2045', 'سيناريو متخيَّل لعام 2045', 'Scenario imagined for 2045'),
    by: t('Scénario du musée', 'سيناريو من المتحف', 'Museum scenario'),
    what: t(
      "Nous imaginons qu'en 2045, une centrale pilote à fusion envoie pour la première fois de l'électricité sur le réseau, pendant plusieurs heures.",
      'نتخيّل أنه في عام 2045، سترسل محطة تجريبية للاندماج الكهرباءَ إلى الشبكة للمرة الأولى، لعدة ساعات.',
      'We imagine that by 2045, a pilot fusion plant sends electricity to the grid for the first time, for several hours.',
    ),
    how: t(
      "Un gaz très chaud d'hydrogène serait confiné par de puissants aimants ; la chaleur de la fusion ferait tourner des turbines.",
      'سيُحصر غاز هيدروجين شديد السخونة بمغانط قوية، وتدير حرارة الاندماج التوربينات.',
      'Very hot hydrogen gas would be held by powerful magnets; the heat of fusion would spin turbines.',
    ),
    basis: t(
      "L'ignition a été obtenue en 2022 aux États-Unis avec des lasers, et le projet international ITER construit en France une grande machine de recherche à aimants.",
      'تحقّق الإشعال سنة 2022 في الولايات المتحدة بأشعة الليزر، ويبني المشروع الدولي ITER في فرنسا آلة بحثية كبيرة تعمل بالمغانط.',
      'Ignition was achieved in 2022 in the United States with lasers, and the international ITER project is building a large magnet-based research machine in France.',
    ),
    why: t(
      "Une source d'électricité abondante, sans CO₂ et avec peu de déchets durables.",
      'مصدر كهرباء وفير، بلا ثاني أكسيد الكربون وبقليل من النفايات طويلة الأمد.',
      'An abundant source of electricity, without CO₂ and with little long-lived waste.',
    ),
    impact: t(
      "Si elle fonctionne, la fusion compléterait le solaire et l'éolien dans la seconde moitié du siècle.",
      'إن نجح الاندماج، فسيكمّل الطاقة الشمسية وطاقة الرياح في النصف الثاني من القرن.',
      'If it works, fusion would complement solar and wind in the second half of the century.',
    ),
    limits: t(
      "Aucune centrale n'a encore produit d'électricité ; les délais et les coûts des projets ont souvent dérapé. Le climat ne peut pas l'attendre.",
      'لم تُنتج أي محطة الكهرباء حتى الآن، وكثيراً ما تجاوزت المشاريع آجالها وميزانياتها. والمناخ لا يستطيع الانتظار.',
      'No plant has produced electricity yet; project timelines and costs have often slipped. The climate cannot wait for it.',
    ),
    question: t(
      "Faut-il miser sur une solution future ou agir d'abord avec ce que nous avons ?",
      'هل نراهن على حلّ مستقبلي أم نتحرك أولاً بما نملكه؟',
      'Should we bet on a future solution or act first with what we have?',
    ),
    sources: [S.doeIgnition, S.iter],
  },
];

/** The 60-second journey: one documented past, the present (2026), one imagined future. */
export const JOURNEY = ['chandrayaan-3', 'artemis-ii', 'moon-station'] as const;

export const BY_ID: Record<string, Exhibit> = Object.fromEntries(EXHIBITS.map((e) => [e.id, e]));
export const SORTED = [...EXHIBITS].sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
