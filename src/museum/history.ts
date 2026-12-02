// Historical museum (2006–2026): real, dated and sourced achievements only.
// Dates state what they refer to (announcement, launch, approval, publication…).
import type { HistoryHall } from "./types";

const l = (fr: string, ar: string, en: string) => ({ fr, ar, en });
const W = (t: string): [string, string] => [`Wikipedia — ${t.replace(/_/g, " ")}`, `https://en.wikipedia.org/wiki/${t}`];
const NOBEL = (field: string, year: number): [string, string] => [`Nobel Prize ${year} — ${field}`, `https://www.nobelprize.org/prizes/${field}/${year}/summary/`];

export const HISTORY: HistoryHall[] = [
  {
    id: "digital",
    name: l("La Révolution numérique", "الثورة الرقمية", "The Digital Revolution"),
    intro: l(
      "Smartphones, nuage informatique, intelligence artificielle et robots : en vingt ans, le numérique a changé la vie quotidienne de milliards de personnes.",
      "الهواتف الذكية والحوسبة السحابية والذكاء الاصطناعي والروبوتات: في عشرين عاماً غيّر العالم الرقمي الحياة اليومية لمليارات البشر.",
      "Smartphones, cloud computing, artificial intelligence and robots: in twenty years, digital technology changed the daily lives of billions of people.",
    ),
    exhibits: [
      {
        id: "iphone", model: "smartphone", size: "case", year: 2007,
        title: l("Le smartphone tactile : iPhone", "الهاتف الذكي اللمسي: آيفون", "The touchscreen smartphone: iPhone"),
        date: l("Présenté le 9 janvier 2007, en vente le 29 juin 2007", "قُدِّم في 9 يناير 2007، وطُرح للبيع في 29 يونيو 2007", "Unveiled 9 January 2007, on sale 29 June 2007"),
        by: l("Apple (États-Unis)", "شركة آبل (الولايات المتحدة)", "Apple (United States)"),
        context: l(
          "Les téléphones de l'époque avaient des claviers physiques et un accès limité au web. L'iPhone réunit téléphone, baladeur et navigateur internet dans un seul écran.",
          "كانت هواتف تلك الحقبة مزوّدة بلوحات مفاتيح مادية ووصول محدود إلى الإنترنت. جمع آيفون الهاتف ومشغّل الموسيقى ومتصفح الإنترنت في شاشة واحدة.",
          "Phones of the time had physical keyboards and limited web access. The iPhone combined a phone, a music player and a web browser in a single screen.",
        ),
        how: l(
          "Un écran capacitif multipoint détecte plusieurs doigts à la fois grâce aux variations de charge électrique ; le logiciel transforme ces gestes en commandes (glisser, pincer, toucher).",
          "تكتشف شاشة سعوية متعددة اللمس عدة أصابع في آن واحد عبر تغيّرات الشحنة الكهربائية، ويحوّل البرنامج هذه الحركات إلى أوامر (سحب، تكبير، لمس).",
          "A capacitive multi-touch screen senses several fingers at once through changes in electrical charge; software turns these gestures into commands (swipe, pinch, tap).",
        ),
        contribution: l(
          "Il a fixé le modèle du smartphone moderne et ouvert l'ère des applications. Aujourd'hui, plus de la moitié de l'humanité accède à internet surtout par un téléphone.",
          "رسّخ نموذج الهاتف الذكي الحديث وافتتح عصر التطبيقات. واليوم يدخل أكثر من نصف البشر إلى الإنترنت أساساً عبر الهاتف.",
          "It set the template for the modern smartphone and opened the app era. Today more than half of humanity reaches the internet mainly through a phone.",
        ),
        wiki: "IPhone_(1st_generation)", sources: [W("IPhone_(1st_generation)")],
      },
      {
        id: "cloud", model: "serverRack", size: "platform", year: 2006,
        title: l("Le nuage informatique : Amazon EC2", "الحوسبة السحابية: أمازون EC2", "Cloud computing: Amazon EC2"),
        date: l("Version bêta publique ouverte le 25 août 2006", "إطلاق النسخة التجريبية العامة في 25 أغسطس 2006", "Public beta opened 25 August 2006"),
        by: l("Amazon Web Services (États-Unis)", "خدمات أمازون ويب (الولايات المتحدة)", "Amazon Web Services (United States)"),
        context: l(
          "Pour lancer un service en ligne, il fallait acheter et installer ses propres serveurs. EC2 a proposé de louer de la puissance de calcul à la minute, via internet.",
          "لإطلاق خدمة على الإنترنت كان يجب شراء الخوادم وتركيبها. اقترحت EC2 استئجار قدرة الحوسبة بالدقيقة عبر الإنترنت.",
          "Launching an online service meant buying and installing your own servers. EC2 offered computing power for rent, by the minute, over the internet.",
        ),
        how: l(
          "D'immenses centres de données découpent leurs serveurs en « machines virtuelles » que chacun peut démarrer ou arrêter à distance, en ne payant que ce qu'il utilise.",
          "تقسّم مراكز بيانات ضخمة خوادمها إلى «آلات افتراضية» يمكن لأي شخص تشغيلها أو إيقافها عن بُعد، مع الدفع مقابل الاستخدام فقط.",
          "Huge data centres split their servers into \"virtual machines\" that anyone can start or stop remotely, paying only for what they use.",
        ),
        contribution: l(
          "Des start-up, des écoles et des laboratoires ont accès à une puissance autrefois réservée aux grandes entreprises. La plupart des applications actuelles reposent sur le nuage.",
          "أصبح بإمكان الشركات الناشئة والمدارس والمختبرات الوصول إلى قدرة حوسبة كانت حكراً على الشركات الكبرى. ومعظم التطبيقات الحالية تعتمد على السحابة.",
          "Start-ups, schools and laboratories gained access to power once reserved for large companies. Most of today's applications run in the cloud.",
        ),
        wiki: "Amazon_Elastic_Compute_Cloud", sources: [W("Amazon_Elastic_Compute_Cloud")],
      },
      {
        id: "alexnet", model: "gpu", size: "case", year: 2012,
        title: l("L'apprentissage profond : AlexNet", "التعلّم العميق: أليكس نت", "Deep learning: AlexNet"),
        date: l("Victoire au concours ImageNet, 30 septembre 2012", "الفوز في مسابقة ImageNet، 30 سبتمبر 2012", "ImageNet competition win, 30 September 2012"),
        by: l("Alex Krizhevsky, Ilya Sutskever et Geoffrey Hinton (Université de Toronto)", "أليكس كريجيفسكي وإيليا سوتسكيفر وجيفري هينتون (جامعة تورنتو)", "Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton (University of Toronto)"),
        context: l(
          "Reconnaître des objets dans une photo restait très difficile pour un ordinateur. AlexNet a réduit l'erreur de façon spectaculaire face aux méthodes classiques.",
          "كان التعرف على الأشياء في الصور أمراً صعباً جداً على الحاسوب. خفّض أليكس نت نسبة الخطأ بشكل لافت مقارنة بالطرق التقليدية.",
          "Recognising objects in a photo was still very hard for a computer. AlexNet cut the error rate dramatically compared with classical methods.",
        ),
        how: l(
          "Un réseau de neurones à plusieurs couches apprend seul, à partir de 1,2 million d'images étiquetées, des motifs de plus en plus complexes. Les calculs tournent sur des cartes graphiques (GPU).",
          "تتعلم شبكة عصبية متعددة الطبقات بنفسها، من 1.2 مليون صورة مصنّفة، أنماطاً تزداد تعقيداً. وتُجرى الحسابات على بطاقات الرسوميات (GPU).",
          "A multi-layer neural network learns, from 1.2 million labelled images, increasingly complex patterns on its own. The computations run on graphics cards (GPUs).",
        ),
        contribution: l(
          "Point de départ de la vague d'apprentissage profond : vision par ordinateur, traduction, aide au diagnostic médical. Hinton a reçu le prix Nobel de physique 2024.",
          "نقطة انطلاق موجة التعلم العميق: الرؤية الحاسوبية والترجمة والمساعدة في التشخيص الطبي. ونال هينتون جائزة نوبل في الفيزياء لعام 2024.",
          "The starting point of the deep-learning wave: computer vision, translation, support for medical diagnosis. Hinton received the 2024 Nobel Prize in Physics.",
        ),
        wiki: "AlexNet", sources: [W("AlexNet"), NOBEL("physics", 2024)],
      },
      {
        id: "genai", model: "terminal", size: "case", year: 2022,
        title: l("L'IA générative", "الذكاء الاصطناعي التوليدي", "Generative AI"),
        date: l("Architecture Transformer publiée en juin 2017 ; ChatGPT ouvert au public le 30 novembre 2022", "نُشرت بنية المحوّل (Transformer) في يونيو 2017، وأُتيح ChatGPT للجمهور في 30 نوفمبر 2022", "Transformer architecture published June 2017; ChatGPT opened to the public 30 November 2022"),
        by: l("Chercheurs de Google (Transformer), puis OpenAI (ChatGPT)", "باحثون في غوغل (المحوّل)، ثم OpenAI (ChatGPT)", "Google researchers (Transformer), then OpenAI (ChatGPT)"),
        context: l(
          "Les assistants vocaux comprenaient mal les demandes libres. Les grands modèles de langage ont rendu possible un dialogue fluide avec une machine, en langage courant.",
          "كانت المساعدات الصوتية تفهم الطلبات الحرة بصعوبة. وجعلت النماذج اللغوية الكبيرة الحوار السلس مع الآلة ممكناً بلغة الحياة اليومية.",
          "Voice assistants struggled with open-ended requests. Large language models made fluent conversation with a machine possible, in everyday language.",
        ),
        how: l(
          "Un modèle Transformer, entraîné sur d'immenses quantités de textes, prédit mot après mot la suite la plus probable. Le mécanisme d'« attention » relie chaque mot à son contexte.",
          "يتنبأ نموذج المحوّل، المدرَّب على كميات هائلة من النصوص، بالكلمة التالية الأكثر احتمالاً كلمةً بعد كلمة. وتربط آلية «الانتباه» كل كلمة بسياقها.",
          "A Transformer model, trained on vast amounts of text, predicts the most likely continuation word by word. The \"attention\" mechanism links each word to its context.",
        ),
        contribution: l(
          "En quelques mois, des centaines de millions de personnes ont utilisé ces outils pour écrire, apprendre, traduire ou programmer. Leur fiabilité et leurs usages restent débattus.",
          "خلال أشهر قليلة استخدم مئات الملايين هذه الأدوات للكتابة والتعلم والترجمة والبرمجة، ولا تزال موثوقيتها واستخداماتها موضع نقاش.",
          "Within months, hundreds of millions of people used these tools to write, learn, translate or code. Their reliability and uses are still debated.",
        ),
        wiki: "ChatGPT", sources: [W("ChatGPT"), W("Transformer_(deep_learning_architecture)")],
      },
      {
        id: "spot", model: "robotDog", size: "platform", year: 2020,
        title: l("Le robot quadrupède : Spot", "الروبوت رباعي الأرجل: سبوت", "The four-legged robot: Spot"),
        date: l("Commercialisation générale en juin 2020", "طُرح تجارياً على نطاق واسع في يونيو 2020", "General commercial release in June 2020"),
        by: l("Boston Dynamics (États-Unis)", "بوسطن ديناميكس (الولايات المتحدة)", "Boston Dynamics (United States)"),
        context: l(
          "Les robots industriels restaient fixés au sol, dans des usines. Spot est l'un des premiers robots à pattes vendus pour se déplacer seul sur des terrains réels.",
          "ظلّت الروبوتات الصناعية مثبّتة في أرضيات المصانع. وكان سبوت من أوائل الروبوتات ذات الأرجل التي بيعت للتنقل وحدها في بيئات حقيقية.",
          "Industrial robots stayed bolted to factory floors. Spot was one of the first legged robots sold to move on its own over real terrain.",
        ),
        how: l(
          "Douze moteurs et cinq paires de caméras stéréo lui permettent d'équilibrer son corps en permanence, de monter des escaliers et d'éviter les obstacles.",
          "تسمح له اثنا عشر محركاً وخمسة أزواج من الكاميرات المجسّمة بموازنة جسمه باستمرار وصعود الدرج وتجنّب العوائق.",
          "Twelve motors and five pairs of stereo cameras let it balance its body continuously, climb stairs and avoid obstacles.",
        ),
        contribution: l(
          "Il inspecte des sites dangereux (centrales, plateformes, chantiers) à la place des humains et sert de plateforme de recherche en robotique mobile.",
          "يفحص مواقع خطرة (محطات طاقة، منصات، ورش بناء) بدلاً من البشر، ويُستخدم منصةً للبحث في الروبوتات المتنقلة.",
          "It inspects dangerous sites (power plants, platforms, construction sites) in place of humans and serves as a research platform for mobile robotics.",
        ),
        wiki: "Spot_(robot)", sources: [W("Spot_(robot)")],
      },
      {
        id: "5g", model: "antenna", size: "platform", year: 2019,
        title: l("Les communications mobiles 5G", "الاتصالات المتنقلة 5G", "5G mobile communications"),
        date: l("Premiers réseaux commerciaux ouverts le 3 avril 2019 (Corée du Sud)", "افتُتحت أولى الشبكات التجارية في 3 أبريل 2019 (كوريا الجنوبية)", "First commercial networks opened 3 April 2019 (South Korea)"),
        by: l("Norme 3GPP ; opérateurs sud-coréens et américains", "معيار 3GPP؛ مشغلون في كوريا الجنوبية والولايات المتحدة", "3GPP standard; South Korean and US operators"),
        context: l(
          "Après la 4G (2009), la demande en données mobiles explosait. La 5G vise plus de débit, moins de délai et beaucoup plus d'objets connectés.",
          "بعد الجيل الرابع (2009) انفجر الطلب على البيانات المتنقلة. ويهدف الجيل الخامس إلى سرعة أعلى وتأخير أقل وعدد أكبر بكثير من الأجهزة المتصلة.",
          "After 4G (2009), demand for mobile data was exploding. 5G aims for higher speeds, lower latency and far more connected devices.",
        ),
        how: l(
          "Des antennes à faisceaux orientables (MIMO massif) visent chaque téléphone individuellement et utilisent de nouvelles bandes de fréquences.",
          "تستهدف هوائيات ذات حزم قابلة للتوجيه (MIMO الضخم) كل هاتف على حدة، وتستخدم نطاقات ترددات جديدة.",
          "Antennas with steerable beams (massive MIMO) target each phone individually and use new frequency bands.",
        ),
        contribution: l(
          "Elle prépare la télémédecine, les usines connectées et les réseaux de transport intelligents, tout en soulevant des questions de couverture et de consommation d'énergie.",
          "يمهّد للطب عن بُعد والمصانع المتصلة وشبكات النقل الذكية، مع طرح أسئلة حول التغطية واستهلاك الطاقة.",
          "It prepares the ground for telemedicine, connected factories and smart transport, while raising questions about coverage and energy use.",
        ),
        wiki: "5G", sources: [W("5G")],
      },
    ],
  },
  {
    id: "medicine",
    name: l("Médecine et santé", "الطب والصحة", "Medicine and Health"),
    intro: l(
      "Vaccins conçus en quelques semaines, gènes corrigés, robots chirurgiens et IA de diagnostic : la médecine a gagné en vitesse et en précision.",
      "لقاحات تُصمَّم في أسابيع، وجينات تُصحَّح، وروبوتات جراحية، وذكاء اصطناعي للتشخيص: اكتسب الطب سرعة ودقة.",
      "Vaccines designed in weeks, genes corrected, surgical robots and diagnostic AI: medicine gained speed and precision.",
    ),
    exhibits: [
      {
        id: "mrna", model: "vials", size: "case", year: 2020,
        title: l("Les vaccins à ARN messager", "لقاحات الحمض النووي الريبي المرسال", "mRNA vaccines"),
        date: l("Première autorisation le 2 décembre 2020 (Royaume-Uni)", "أول ترخيص في 2 ديسمبر 2020 (المملكة المتحدة)", "First authorisation 2 December 2020 (United Kingdom)"),
        by: l("Katalin Karikó et Drew Weissman (recherche) ; BioNTech/Pfizer et Moderna", "كاتالين كاريكو ودرو وايسمان (البحث)؛ بيونتك/فايزر وموديرنا", "Katalin Karikó and Drew Weissman (research); BioNTech/Pfizer and Moderna"),
        context: l(
          "Face à la pandémie de Covid-19, il fallait un vaccin en un temps record. Trente ans de recherche sur l'ARN messager ont permis d'en concevoir un en quelques jours.",
          "في مواجهة جائحة كوفيد-19 كان لا بد من لقاح في زمن قياسي. وسمحت ثلاثون سنة من الأبحاث حول الحمض النووي الريبي المرسال بتصميمه في أيام.",
          "Facing the Covid-19 pandemic, a vaccine was needed in record time. Thirty years of mRNA research allowed one to be designed within days.",
        ),
        how: l(
          "Une molécule d'ARN messager, protégée dans une bulle de lipides, donne aux cellules la « recette » d'une protéine du virus. Le système immunitaire apprend à la reconnaître.",
          "يعطي جزيء الحمض النووي الريبي المرسال، المحمي داخل فقاعة دهنية، الخلايا «وصفة» بروتين من الفيروس، فيتعلّم الجهاز المناعي التعرف عليه.",
          "An mRNA molecule, protected inside a lipid bubble, gives cells the \"recipe\" for a viral protein. The immune system learns to recognise it.",
        ),
        contribution: l(
          "Des milliards de doses administrées et des millions de vies sauvées selon les estimations. Karikó et Weissman ont reçu le prix Nobel de médecine 2023.",
          "أُعطيت مليارات الجرعات وأُنقذت ملايين الأرواح وفق التقديرات. ونال كاريكو ووايسمان جائزة نوبل في الطب لعام 2023.",
          "Billions of doses given and millions of lives saved according to estimates. Karikó and Weissman received the 2023 Nobel Prize in Medicine.",
        ),
        wiki: "MRNA_vaccine", sources: [NOBEL("medicine", 2023), W("MRNA_vaccine")],
      },
      {
        id: "crispr", model: "dna", size: "case", year: 2012,
        title: l("Les ciseaux génétiques CRISPR-Cas9", "المقص الجيني كريسبر-كاس9", "CRISPR-Cas9 genetic scissors"),
        date: l("Publication dans la revue Science, 28 juin 2012", "نُشر في مجلة ساينس، 28 يونيو 2012", "Published in the journal Science, 28 June 2012"),
        by: l("Emmanuelle Charpentier et Jennifer Doudna", "إيمانويل شاربنتييه وجينيفر دودنا", "Emmanuelle Charpentier and Jennifer Doudna"),
        context: l(
          "Modifier l'ADN était lent, coûteux et imprécis. En étudiant la défense immunitaire des bactéries, deux chercheuses ont trouvé un outil simple et programmable.",
          "كان تعديل الحمض النووي بطيئاً ومكلفاً وغير دقيق. ومن خلال دراسة الدفاع المناعي لدى البكتيريا وجدت باحثتان أداة بسيطة وقابلة للبرمجة.",
          "Editing DNA was slow, costly and imprecise. By studying the immune defence of bacteria, two researchers found a simple, programmable tool.",
        ),
        how: l(
          "Un ARN guide conduit l'enzyme Cas9 jusqu'à une séquence précise de l'ADN, qu'elle coupe. La cellule répare la coupure, ce qui permet d'éteindre ou de corriger un gène.",
          "يقود دليلٌ من الحمض النووي الريبي إنزيم Cas9 إلى تسلسل محدد في الحمض النووي فيقطعه، ثم تُصلح الخلية القطع، مما يسمح بتعطيل جين أو تصحيحه.",
          "A guide RNA leads the Cas9 enzyme to a precise DNA sequence, which it cuts. The cell repairs the cut, allowing a gene to be switched off or corrected.",
        ),
        contribution: l(
          "Révolution en biologie et en agronomie. En 2023, une première thérapie CRISPR contre la drépanocytose a été autorisée. Prix Nobel de chimie 2020.",
          "ثورة في علم الأحياء والزراعة. وفي 2023 رُخّص أول علاج بتقنية كريسبر لفقر الدم المنجلي. جائزة نوبل في الكيمياء 2020.",
          "A revolution in biology and agriculture. In 2023 a first CRISPR therapy for sickle-cell disease was authorised. Nobel Prize in Chemistry 2020.",
        ),
        wiki: "CRISPR_gene_editing", sources: [NOBEL("chemistry", 2020), W("CRISPR_gene_editing")],
      },
      {
        id: "davinci", model: "surgicalRobot", size: "platform", year: 2014,
        title: l("La chirurgie robotique : da Vinci Xi", "الجراحة الروبوتية: دافنشي Xi", "Robotic surgery: da Vinci Xi"),
        date: l("Autorisation de la FDA (États-Unis) en avril 2014", "ترخيص إدارة الغذاء والدواء الأمريكية في أبريل 2014", "US FDA clearance in April 2014"),
        by: l("Intuitive Surgical (États-Unis)", "شركة إنتويتيف سيرجيكال (الولايات المتحدة)", "Intuitive Surgical (United States)"),
        context: l(
          "La chirurgie par petites incisions réduit la douleur et la convalescence, mais elle est difficile avec des instruments rigides. Les robots assistent le geste du chirurgien.",
          "تقلّل الجراحة عبر شقوق صغيرة الألم وفترة النقاهة، لكنها صعبة بالأدوات الصلبة. وتساعد الروبوتات حركة الجراح.",
          "Keyhole surgery reduces pain and recovery time, but is hard with rigid instruments. Robots assist the surgeon's movements.",
        ),
        how: l(
          "Le chirurgien, assis à une console, voit en 3D grossie et pilote quatre bras articulés. Le système filtre les tremblements et démultiplie la précision des mouvements.",
          "يجلس الجراح أمام وحدة تحكم ويرى صورة ثلاثية الأبعاد مكبّرة ويقود أربعة أذرع مفصلية، ويقوم النظام بتصفية الارتعاش ومضاعفة دقة الحركات.",
          "Seated at a console, the surgeon sees a magnified 3D view and controls four articulated arms. The system filters tremor and scales movements for precision.",
        ),
        contribution: l(
          "Des millions d'interventions mini-invasives (urologie, gynécologie, chirurgie digestive). Le robot n'opère pas seul : il prolonge la main du chirurgien.",
          "ملايين العمليات طفيفة التوغل (المسالك البولية، أمراض النساء، الجراحة الهضمية). والروبوت لا يعمل وحده بل هو امتداد ليد الجراح.",
          "Millions of minimally invasive procedures (urology, gynaecology, digestive surgery). The robot does not operate alone: it extends the surgeon's hand.",
        ),
        wiki: "Da_Vinci_Surgical_System", sources: [W("Da_Vinci_Surgical_System")],
      },
      {
        id: "photon-ct", model: "ctScanner", size: "platform", year: 2021,
        title: l("Le scanner à comptage de photons", "التصوير المقطعي بعدّ الفوتونات", "Photon-counting CT scanner"),
        date: l("Premier appareil autorisé par la FDA le 30 septembre 2021", "أول جهاز رخّصته إدارة الغذاء والدواء في 30 سبتمبر 2021", "First device cleared by the FDA on 30 September 2021"),
        by: l("Siemens Healthineers (Allemagne)", "سيمنز هيلثينيرز (ألمانيا)", "Siemens Healthineers (Germany)"),
        context: l(
          "Depuis les années 1970, les scanners mesuraient l'énergie totale des rayons X reçus. Compter chaque photon un par un apporte une image plus fine avec moins de dose.",
          "منذ سبعينيات القرن الماضي كانت أجهزة التصوير المقطعي تقيس الطاقة الكلية للأشعة السينية. وعدّ كل فوتون على حدة يعطي صورة أدق بجرعة أقل.",
          "Since the 1970s, CT scanners measured the total energy of the X-rays received. Counting each photon individually gives a sharper image with a lower dose.",
        ),
        how: l(
          "Un détecteur semi-conducteur convertit directement chaque photon de rayons X en signal électrique et mesure son énergie, ce qui distingue mieux les tissus.",
          "يحوّل كاشف شبه موصل كل فوتون من الأشعة السينية مباشرة إلى إشارة كهربائية ويقيس طاقته، فيميّز الأنسجة بشكل أفضل.",
          "A semiconductor detector converts each X-ray photon directly into an electrical signal and measures its energy, better distinguishing tissues.",
        ),
        contribution: l(
          "Images plus nettes des vaisseaux, des os et des petites lésions, avec une exposition aux rayons réduite pour les patients.",
          "صور أوضح للأوعية والعظام والآفات الصغيرة، مع تعرض أقل للإشعاع لدى المرضى.",
          "Sharper images of vessels, bones and small lesions, with less radiation exposure for patients.",
        ),
        wiki: "Photon-counting_computed_tomography", sources: [W("Photon-counting_computed_tomography")],
      },
      {
        id: "car-t", model: "ivBag", size: "case", year: 2017,
        title: l("La médecine personnalisée : les cellules CAR-T", "الطب الشخصي: خلايا CAR-T", "Personalised medicine: CAR-T cells"),
        date: l("Première thérapie autorisée par la FDA le 30 août 2017", "أول علاج رخّصته إدارة الغذاء والدواء في 30 أغسطس 2017", "First therapy approved by the FDA on 30 August 2017"),
        by: l("Équipe de Carl June (Université de Pennsylvanie) et Novartis", "فريق كارل جون (جامعة بنسلفانيا) ونوفارتس", "Carl June's team (University of Pennsylvania) and Novartis"),
        context: l(
          "Certains cancers du sang résistaient à tous les traitements. L'idée : apprendre aux propres cellules immunitaires du patient à reconnaître la tumeur.",
          "كانت بعض سرطانات الدم تقاوم كل العلاجات. والفكرة: تعليم الخلايا المناعية للمريض نفسه التعرف على الورم.",
          "Some blood cancers resisted every treatment. The idea: teach the patient's own immune cells to recognise the tumour.",
        ),
        how: l(
          "On prélève les lymphocytes T du malade, on leur ajoute un récepteur artificiel (CAR) ciblant le cancer, on les multiplie puis on les réinjecte.",
          "تُؤخذ الخلايا التائية من المريض، ويضاف إليها مستقبِل اصطناعي (CAR) يستهدف السرطان، ثم تُكثَّر وتُعاد إلى جسمه.",
          "The patient's T cells are collected, given an artificial receptor (CAR) that targets the cancer, multiplied and then reinfused.",
        ),
        contribution: l(
          "Des rémissions durables chez des patients sans autre option. C'est un traitement fabriqué pour une seule personne ; son coût reste un défi.",
          "حالات هدوء دائمة لدى مرضى لم يكن لديهم خيار آخر. إنه علاج يُصنع لشخص واحد، وتبقى كلفته تحدياً.",
          "Lasting remissions in patients with no other option. It is a treatment made for a single person; its cost remains a challenge.",
        ),
        wiki: "Tisagenlecleucel", sources: [W("Tisagenlecleucel"), W("CAR_T_cell")],
      },
      {
        id: "idx-dr", model: "retinaCamera", size: "case", year: 2018,
        title: l("Le premier diagnostic autonome par IA", "أول تشخيص ذاتي بالذكاء الاصطناعي", "The first autonomous AI diagnosis"),
        date: l("Autorisation de la FDA le 11 avril 2018 (IDx-DR)", "ترخيص إدارة الغذاء والدواء في 11 أبريل 2018 (IDx-DR)", "FDA authorisation on 11 April 2018 (IDx-DR)"),
        by: l("Michael Abràmoff et la société IDx (États-Unis)", "مايكل أبراموف وشركة IDx (الولايات المتحدة)", "Michael Abràmoff and the company IDx (United States)"),
        context: l(
          "La rétinopathie diabétique peut rendre aveugle si elle n'est pas dépistée, or les ophtalmologues manquent. Il fallait un dépistage possible chez le médecin généraliste.",
          "قد يؤدي اعتلال الشبكية السكري إلى العمى إن لم يُكتشف مبكراً، وأطباء العيون قلّة. لذا كان لا بد من فحص ممكن لدى الطبيب العام.",
          "Diabetic retinopathy can cause blindness if not screened, and eye specialists are scarce. Screening had to become possible at a general practitioner's office.",
        ),
        how: l(
          "Une caméra photographie le fond de l'œil ; un algorithme d'IA analyse l'image et rend un résultat sans qu'un spécialiste ait besoin de l'interpréter.",
          "تلتقط كاميرا صورة لقاع العين، ثم تحلّل خوارزمية ذكاء اصطناعي الصورة وتعطي نتيجة دون الحاجة إلى تفسير من طبيب مختص.",
          "A camera photographs the back of the eye; an AI algorithm analyses the image and returns a result without a specialist having to interpret it.",
        ),
        contribution: l(
          "Premier dispositif médical autorisé à décider seul d'un diagnostic. Il a ouvert la voie à l'IA médicale encadrée par des essais cliniques.",
          "أول جهاز طبي مرخّص لاتخاذ قرار تشخيصي بمفرده، ففتح الطريق أمام ذكاء اصطناعي طبي تؤطّره التجارب السريرية.",
          "The first medical device authorised to make a diagnostic decision on its own. It opened the way for medical AI governed by clinical trials.",
        ),
        wiki: "Diabetic_retinopathy",
        sources: [["FDA — press announcement, 11 April 2018", "https://www.fda.gov/news-events/press-announcements/fda-permits-marketing-artificial-intelligence-based-device-detect-certain-diabetes-related-eye"], W("Diabetic_retinopathy")],
      },
    ],
  },
  {
    id: "space",
    name: l("L'exploration spatiale", "استكشاف الفضاء", "Space Exploration"),
    intro: l(
      "Un télescope plié comme un origami, des fusées qui reviennent se poser, un hélicoptère sur Mars : l'espace est devenu plus proche et plus accessible.",
      "تلسكوب مطوي كالأوريغامي، وصواريخ تعود لتهبط، ومروحية على المريخ: أصبح الفضاء أقرب وأيسر منالاً.",
      "A telescope folded like origami, rockets that land again, a helicopter on Mars: space became closer and more accessible.",
    ),
    exhibits: [
      {
        id: "jwst", model: "jwst", size: "platform", year: 2021,
        title: l("Le télescope spatial James Webb", "تلسكوب جيمس ويب الفضائي", "The James Webb Space Telescope"),
        date: l("Lancé le 25 décembre 2021 depuis Kourou (Guyane), par Ariane 5", "أُطلق في 25 ديسمبر 2021 من كورو (غويانا) على متن أريان 5", "Launched 25 December 2021 from Kourou (French Guiana) on Ariane 5"),
        by: l("NASA, Agence spatiale européenne (ESA) et Agence spatiale canadienne", "ناسا ووكالة الفضاء الأوروبية ووكالة الفضاء الكندية", "NASA, the European Space Agency (ESA) and the Canadian Space Agency"),
        context: l(
          "Pour voir les premières galaxies, il fallait un miroir plus grand que celui de Hubble et des instruments très froids capables de capter l'infrarouge.",
          "لرؤية المجرات الأولى كان لا بد من مرآة أكبر من مرآة هابل ومن أجهزة شديدة البرودة قادرة على التقاط الأشعة تحت الحمراء.",
          "To see the first galaxies, a mirror larger than Hubble's was needed, along with very cold instruments able to capture infrared light.",
        ),
        how: l(
          "Un miroir de 6,5 m formé de 18 segments hexagonaux dorés, déplié dans l'espace, et un pare-soleil de cinq couches grand comme un court de tennis qui maintient les instruments vers −230 °C.",
          "مرآة بقطر 6.5 م مكوّنة من 18 قطعة سداسية مطلية بالذهب، فُتحت في الفضاء، ودرع شمسي من خمس طبقات بحجم ملعب تنس يحافظ على الأجهزة عند نحو −230 درجة مئوية.",
          "A 6.5 m mirror made of 18 gold-coated hexagonal segments, unfolded in space, and a five-layer sunshield the size of a tennis court that keeps the instruments near −230 °C.",
        ),
        contribution: l(
          "Il observe des galaxies formées quelques centaines de millions d'années après le Big Bang et analyse l'atmosphère d'exoplanètes.",
          "يرصد مجرات تشكّلت بعد بضع مئات من ملايين السنين من الانفجار العظيم، ويحلّل أغلفة الكواكب الخارجية الجوية.",
          "It observes galaxies formed a few hundred million years after the Big Bang and analyses the atmospheres of exoplanets.",
        ),
        wiki: "James_Webb_Space_Telescope", sources: [W("James_Webb_Space_Telescope")],
      },
      {
        id: "falcon9", model: "rocket", size: "platform", year: 2015,
        title: l("La fusée réutilisable : Falcon 9", "الصاروخ القابل لإعادة الاستخدام: فالكون 9", "The reusable rocket: Falcon 9"),
        date: l("Premier atterrissage d'un premier étage orbital, 21 décembre 2015", "أول هبوط لمرحلة أولى لصاروخ مداري، 21 ديسمبر 2015", "First landing of an orbital first stage, 21 December 2015"),
        by: l("SpaceX (États-Unis)", "سبيس إكس (الولايات المتحدة)", "SpaceX (United States)"),
        context: l(
          "Jusque-là, chaque fusée était perdue après un seul vol, comme si l'on jetait un avion après chaque voyage.",
          "حتى ذلك الحين كان كل صاروخ يضيع بعد رحلة واحدة، كأننا نرمي الطائرة بعد كل سفر.",
          "Until then, every rocket was lost after a single flight, as if an aeroplane were thrown away after each trip.",
        ),
        how: l(
          "Après la séparation, le premier étage rallume ses moteurs, se guide avec des ailerons en grille et se pose verticalement sur quatre jambes.",
          "بعد الانفصال تعيد المرحلة الأولى تشغيل محركاتها، وتوجّه نفسها بزعانف شبكية، ثم تهبط عمودياً على أربع أرجل.",
          "After separation, the first stage relights its engines, steers with grid fins and lands vertically on four legs.",
        ),
        contribution: l(
          "La réutilisation a fait baisser le coût d'accès à l'orbite et multiplié les lancements de satellites et de missions scientifiques.",
          "خفّضت إعادة الاستخدام كلفة الوصول إلى المدار وضاعفت إطلاق الأقمار الصناعية والبعثات العلمية.",
          "Reuse lowered the cost of reaching orbit and multiplied launches of satellites and science missions.",
        ),
        wiki: "Falcon_9_Flight_20", sources: [W("Falcon_9_Flight_20"), W("Falcon_9")],
      },
      {
        id: "perseverance", model: "rover", size: "platform", year: 2021,
        title: l("Perseverance et Ingenuity sur Mars", "بيرسيفيرانس وإنجينيويتي على المريخ", "Perseverance and Ingenuity on Mars"),
        date: l("Atterrissage le 18 février 2021 ; premier vol d'Ingenuity le 19 avril 2021", "الهبوط في 18 فبراير 2021؛ أول طيران لإنجينيويتي في 19 أبريل 2021", "Landing 18 February 2021; Ingenuity's first flight 19 April 2021"),
        by: l("NASA / Jet Propulsion Laboratory (États-Unis)", "ناسا / مختبر الدفع النفاث (الولايات المتحدة)", "NASA / Jet Propulsion Laboratory (United States)"),
        context: l(
          "Le cratère Jezero abritait un lac il y a des milliards d'années : l'endroit idéal pour chercher des traces de vie ancienne.",
          "احتضنت فوهة جيزيرو بحيرة قبل مليارات السنين، فكانت المكان المثالي للبحث عن آثار حياة قديمة.",
          "Jezero crater held a lake billions of years ago: the ideal place to look for traces of ancient life.",
        ),
        how: l(
          "Le robot de la taille d'une voiture prélève et scelle des carottes de roche. Le petit hélicoptère Ingenuity vole dans une atmosphère cent fois moins dense que celle de la Terre.",
          "يجمع الروبوت بحجم سيارة عينات صخرية ويختمها. وتطير المروحية الصغيرة إنجينيويتي في غلاف جوي أقل كثافة من غلاف الأرض بمئة مرة.",
          "The car-sized robot collects and seals rock cores. The small Ingenuity helicopter flies in an atmosphere a hundred times thinner than Earth's.",
        ),
        contribution: l(
          "Ingenuity a réalisé le premier vol motorisé et contrôlé sur une autre planète. Les échantillons attendent un futur retour sur Terre.",
          "أنجزت إنجينيويتي أول طيران آلي متحكَّم فيه على كوكب آخر، وتنتظر العينات عودة مستقبلية إلى الأرض.",
          "Ingenuity made the first powered, controlled flight on another planet. The samples await a future return to Earth.",
        ),
        wiki: "Perseverance_(rover)", sources: [W("Perseverance_(rover)"), W("Ingenuity_(helicopter)")],
      },
      {
        id: "starlink", model: "satellite", size: "case", year: 2019,
        title: l("Les constellations de satellites", "كوكبات الأقمار الصناعية", "Satellite constellations"),
        date: l("Lancement des 60 premiers satellites Starlink le 24 mai 2019", "إطلاق أول 60 قمراً من ستارلينك في 24 مايو 2019", "Launch of the first 60 Starlink satellites on 24 May 2019"),
        by: l("SpaceX (États-Unis)", "سبيس إكس (الولايات المتحدة)", "SpaceX (United States)"),
        context: l(
          "Des régions entières restaient sans internet faute de câbles. Des milliers de petits satellites en orbite basse peuvent couvrir toute la planète.",
          "بقيت مناطق كاملة بلا إنترنت لغياب الكابلات. ويمكن لآلاف الأقمار الصغيرة في المدار المنخفض أن تغطي الكوكب كله.",
          "Whole regions remained without internet for lack of cables. Thousands of small satellites in low orbit can cover the entire planet.",
        ),
        how: l(
          "Des satellites plats à environ 550 km d'altitude se relaient au-dessus de chaque point du globe et communiquent avec de petites antennes au sol.",
          "تتناوب أقمار مسطحة على ارتفاع نحو 550 كم فوق كل نقطة من الكرة الأرضية، وتتواصل مع هوائيات أرضية صغيرة.",
          "Flat satellites about 550 km up take turns over every point on the globe and talk to small dishes on the ground.",
        ),
        contribution: l(
          "Connexion de zones isolées, de navires et de secours en cas de catastrophe. Les astronomes alertent sur la pollution lumineuse et les débris spatiaux.",
          "ربط المناطق المعزولة والسفن وفرق الإغاثة عند الكوارث، مع تحذير علماء الفلك من التلوث الضوئي والحطام الفضائي.",
          "Connecting remote areas, ships and disaster relief. Astronomers warn about light pollution and space debris.",
        ),
        wiki: "Starlink", sources: [W("Starlink")],
      },
      {
        id: "crew-dragon", model: "capsule", size: "platform", year: 2020,
        title: l("Le vol habité commercial : Crew Dragon", "الرحلات المأهولة التجارية: كرو دراغون", "Commercial crewed flight: Crew Dragon"),
        date: l("Mission Demo-2 lancée le 30 mai 2020", "إطلاق مهمة Demo-2 في 30 مايو 2020", "Demo-2 mission launched 30 May 2020"),
        by: l("SpaceX avec la NASA ; astronautes Robert Behnken et Douglas Hurley", "سبيس إكس مع ناسا؛ رائدا الفضاء روبرت بنكن ودوغلاس هيرلي", "SpaceX with NASA; astronauts Robert Behnken and Douglas Hurley"),
        context: l(
          "Depuis l'arrêt de la navette spatiale en 2011, les États-Unis n'avaient plus de vaisseau pour envoyer des astronautes en orbite.",
          "منذ توقف المكوك الفضائي عام 2011 لم تعد لدى الولايات المتحدة مركبة لإرسال رواد الفضاء إلى المدار.",
          "Since the Space Shuttle was retired in 2011, the United States had no spacecraft to send astronauts to orbit.",
        ),
        how: l(
          "Une capsule autonome, pilotée par écrans tactiles, s'amarre automatiquement à la Station spatiale internationale et revient sous parachutes.",
          "كبسولة ذاتية القيادة تُدار بشاشات لمس، ترسو تلقائياً في محطة الفضاء الدولية وتعود بالمظلات.",
          "An autonomous capsule, controlled with touchscreens, docks automatically with the International Space Station and returns under parachutes.",
        ),
        contribution: l(
          "Premier vol orbital habité réalisé avec un vaisseau d'une entreprise privée. Il a ouvert l'orbite à de nouveaux équipages, y compris civils.",
          "أول رحلة مدارية مأهولة بمركبة تملكها شركة خاصة، فتحت المدار أمام أطقم جديدة بمن فيهم مدنيون.",
          "The first crewed orbital flight on a spacecraft built by a private company. It opened orbit to new crews, including civilians.",
        ),
        wiki: "Crew_Dragon_Demo-2", sources: [W("Crew_Dragon_Demo-2")],
      },
    ],
  },
  {
    id: "energy",
    name: l("Énergie et durabilité", "الطاقة والاستدامة", "Energy and Sustainability"),
    intro: l(
      "Soleil, vent, batteries, véhicules électriques, eau potable et capture du carbone : des solutions concrètes pour une planète vivable.",
      "الشمس والرياح والبطاريات والسيارات الكهربائية والمياه الصالحة للشرب والتقاط الكربون: حلول ملموسة لكوكب صالح للحياة.",
      "Sun, wind, batteries, electric vehicles, clean water and carbon capture: practical solutions for a liveable planet.",
    ),
    exhibits: [
      {
        id: "perovskite", model: "solarPanel", size: "platform", year: 2009,
        title: l("Les cellules solaires pérovskites", "الخلايا الشمسية البيروفسكايتية", "Perovskite solar cells"),
        date: l("Première cellule publiée en 2009", "نُشرت أول خلية عام 2009", "First cell published in 2009"),
        by: l("Akihiro Kojima, Tsutomu Miyasaka et leurs collègues (Japon)", "أكيهيرو كوجيما وتسوتومو ميازاكا وزملاؤهما (اليابان)", "Akihiro Kojima, Tsutomu Miyasaka and colleagues (Japan)"),
        context: l(
          "Les panneaux en silicium dominent le marché. Les pérovskites sont des cristaux bon marché, fabricables à basse température, qui absorbent très bien la lumière.",
          "تهيمن الألواح السيليكونية على السوق، أما البيروفسكايت فبلورات رخيصة تُصنع في درجات حرارة منخفضة وتمتص الضوء جيداً.",
          "Silicon panels dominate the market. Perovskites are cheap crystals, made at low temperature, that absorb light very well.",
        ),
        how: l(
          "Une fine couche de pérovskite convertit la lumière en électricité ; superposée à du silicium (cellule « tandem »), elle capte une plus grande partie du spectre solaire.",
          "تحوّل طبقة رقيقة من البيروفسكايت الضوء إلى كهرباء، وعند وضعها فوق السيليكون (خلية «ترادفية») تلتقط جزءاً أكبر من الطيف الشمسي.",
          "A thin perovskite layer converts light into electricity; stacked on silicon (a \"tandem\" cell) it captures more of the solar spectrum.",
        ),
        contribution: l(
          "En quinze ans, leur rendement en laboratoire est passé d'environ 4 % à plus de 25 %. Leur durabilité en extérieur reste le principal défi.",
          "ارتفعت كفاءتها في المختبر خلال خمس عشرة سنة من نحو 4% إلى أكثر من 25%، ويبقى تحمّلها في الهواء الطلق التحدي الأكبر.",
          "In fifteen years, their laboratory efficiency rose from about 4% to more than 25%. Outdoor durability remains the main challenge.",
        ),
        wiki: "Perovskite_solar_cell", sources: [W("Perovskite_solar_cell")],
      },
      {
        id: "hornsdale", model: "batteryBank", size: "platform", year: 2017,
        title: l("Le stockage géant par batteries", "التخزين العملاق بالبطاريات", "Grid-scale battery storage"),
        date: l("Hornsdale Power Reserve mise en service le 1er décembre 2017 (Australie)", "تشغيل محطة هورنزديل في 1 ديسمبر 2017 (أستراليا)", "Hornsdale Power Reserve switched on 1 December 2017 (Australia)"),
        by: l("Neoen et Tesla, en Australie-Méridionale", "نيون وتسلا، في جنوب أستراليا", "Neoen and Tesla, in South Australia"),
        context: l(
          "Le soleil et le vent ne produisent pas en continu. Il faut stocker l'électricité pour la restituer au bon moment et stabiliser le réseau.",
          "لا تنتج الشمس والرياح باستمرار، لذا يجب تخزين الكهرباء لإعادتها في الوقت المناسب وتثبيت الشبكة.",
          "Sun and wind do not produce continuously. Electricity must be stored to release it at the right time and stabilise the grid.",
        ),
        how: l(
          "Des centaines d'armoires de batteries lithium-ion, pilotées par logiciel, se chargent et se déchargent en quelques millisecondes selon les besoins du réseau.",
          "مئات الخزائن من بطاريات الليثيوم أيون، تديرها البرمجيات، تُشحن وتُفرَّغ في أجزاء من الثانية وفق حاجة الشبكة.",
          "Hundreds of software-controlled lithium-ion battery cabinets charge and discharge within milliseconds as the grid requires.",
        ),
        contribution: l(
          "À son ouverture, c'était la plus grande batterie lithium-ion du monde. Elle a montré que le stockage peut sécuriser un réseau riche en renouvelables.",
          "عند افتتاحها كانت أكبر بطارية ليثيوم أيون في العالم، وأثبتت أن التخزين قادر على تأمين شبكة غنية بالطاقات المتجددة.",
          "When it opened it was the world's largest lithium-ion battery. It showed that storage can secure a grid rich in renewables.",
        ),
        wiki: "Hornsdale_Power_Reserve", sources: [W("Hornsdale_Power_Reserve"), NOBEL("chemistry", 2019)],
      },
      {
        id: "hywind", model: "windTurbine", size: "platform", year: 2017,
        title: l("L'éolien flottant : Hywind Scotland", "طاقة الرياح العائمة: هايويند اسكتلندا", "Floating wind: Hywind Scotland"),
        date: l("Premier parc éolien flottant, en service en octobre 2017", "أول مزرعة رياح عائمة، دخلت الخدمة في أكتوبر 2017", "First floating wind farm, in service in October 2017"),
        by: l("Equinor (Norvège), au large de l'Écosse", "إكوينور (النرويج)، قبالة سواحل اسكتلندا", "Equinor (Norway), off the coast of Scotland"),
        context: l(
          "Les éoliennes en mer étaient posées sur le fond, donc limitées aux eaux peu profondes. Les vents les plus forts soufflent souvent plus au large.",
          "كانت توربينات الرياح البحرية مثبّتة في القاع، فاقتصرت على المياه الضحلة، بينما تهبّ أقوى الرياح غالباً في عرض البحر.",
          "Offshore wind turbines stood on the seabed, so were limited to shallow water. The strongest winds often blow further out.",
        ),
        how: l(
          "Chaque éolienne repose sur un long flotteur lesté, ancré au fond par des câbles : elle reste stable même par grande houle.",
          "يرتكز كل توربين على عوّامة طويلة مثقّلة، مثبّتة في القاع بكابلات، فيبقى مستقراً حتى في الأمواج العالية.",
          "Each turbine sits on a long ballasted float, anchored to the seabed by cables: it stays stable even in heavy swell.",
        ),
        contribution: l(
          "L'éolien flottant ouvre de vastes zones marines profondes à la production d'électricité renouvelable.",
          "تفتح طاقة الرياح العائمة مساحات بحرية عميقة شاسعة أمام إنتاج الكهرباء المتجددة.",
          "Floating wind opens vast deep-water areas to renewable electricity production.",
        ),
        wiki: "Hywind_Scotland", sources: [W("Hywind_Scotland")],
      },
      {
        id: "leaf", model: "car", size: "platform", year: 2010,
        title: l("La voiture électrique grand public", "السيارة الكهربائية للعموم", "The mass-market electric car"),
        date: l("Nissan Leaf commercialisée en décembre 2010", "طُرحت نيسان ليف تجارياً في ديسمبر 2010", "Nissan Leaf released in December 2010"),
        by: l("Nissan (Japon)", "نيسان (اليابان)", "Nissan (Japan)"),
        context: l(
          "Les voitures électriques existaient, mais en petites séries ou à prix très élevé. La Leaf fut l'une des premières conçues pour être produite en grand nombre.",
          "كانت السيارات الكهربائية موجودة، لكن بأعداد قليلة أو بأسعار مرتفعة جداً. وكانت ليف من أوائل السيارات المصممة للإنتاج بأعداد كبيرة.",
          "Electric cars existed, but in small runs or at very high prices. The Leaf was one of the first designed for large-scale production.",
        ),
        how: l(
          "Un moteur électrique alimenté par une batterie lithium-ion, rechargée sur le réseau ; en freinant, le moteur récupère de l'énergie.",
          "محرك كهربائي يتغذى من بطارية ليثيوم أيون تُشحن من الشبكة، ويستعيد المحرك جزءاً من الطاقة عند الكبح.",
          "An electric motor powered by a lithium-ion battery charged from the grid; when braking, the motor recovers energy.",
        ),
        contribution: l(
          "Elle a ouvert la voie à l'électrification des transports : en 2023, près d'une voiture neuve sur cinq vendue dans le monde était électrique.",
          "مهّدت الطريق لكهربة النقل: ففي 2023 كانت نحو سيارة من كل خمس سيارات جديدة مبيعة في العالم كهربائية.",
          "It paved the way for electric transport: in 2023, nearly one in five new cars sold worldwide was electric.",
        ),
        wiki: "Nissan_Leaf", sources: [W("Nissan_Leaf"), W("Electric_car")],
      },
      {
        id: "omni", model: "waterPlant", size: "platform", year: 2015,
        title: l("L'eau potable tirée des eaux usées : Omni Processor", "مياه الشرب من مياه الصرف: أومني بروسيسور", "Drinking water from waste: the Omni Processor"),
        date: l("Démonstration publique en janvier 2015 ; projet pilote à Dakar (Sénégal) en 2015", "عرض علني في يناير 2015؛ مشروع تجريبي في داكار (السنغال) عام 2015", "Public demonstration in January 2015; pilot project in Dakar (Senegal) in 2015"),
        by: l("Janicki Bioenergy, avec la Fondation Bill & Melinda Gates", "شركة جانيكي للطاقة الحيوية بدعم من مؤسسة بيل وميليندا غيتس", "Janicki Bioenergy, with the Bill & Melinda Gates Foundation"),
        context: l(
          "Des centaines de millions de personnes vivent sans assainissement sûr. Les boues de vidange polluent l'eau et propagent des maladies.",
          "يعيش مئات الملايين دون صرف صحي آمن، وتلوّث حمأة الصرف المياه وتنشر الأمراض.",
          "Hundreds of millions of people live without safe sanitation. Faecal sludge pollutes water and spreads disease.",
        ),
        how: l(
          "Les boues sont séchées puis brûlées ; la chaleur produit de la vapeur qui génère de l'électricité, et la vapeur condensée est filtrée pour donner de l'eau potable.",
          "تُجفَّف الحمأة ثم تُحرق، فتُنتج الحرارة بخاراً يولّد الكهرباء، ويُرشَّح البخار المتكثّف لتصبح المياه صالحة للشرب.",
          "Sludge is dried then burned; the heat makes steam that generates electricity, and the condensed steam is filtered into drinking water.",
        ),
        contribution: l(
          "Il transforme un problème sanitaire en ressource (eau, énergie) et a inspiré une génération de technologies d'assainissement hors réseau.",
          "يحوّل مشكلة صحية إلى مورد (ماء وطاقة)، وألهم جيلاً من تقنيات الصرف الصحي خارج الشبكات.",
          "It turns a sanitation problem into a resource (water, energy) and inspired a generation of off-grid sanitation technologies.",
        ),
        wiki: null, sources: [["Gates Notes — From Poop to Potable (2015)", "https://www.gatesnotes.com/Development/Omniprocessor-From-Poop-to-Potable"]],
      },
      {
        id: "orca", model: "dacPlant", size: "platform", year: 2021,
        title: l("Capter le CO₂ dans l'air : Orca", "التقاط ثاني أكسيد الكربون من الهواء: أوركا", "Capturing CO₂ from the air: Orca"),
        date: l("Mise en service en septembre 2021 (Islande)", "دخلت الخدمة في سبتمبر 2021 (آيسلندا)", "Started operating in September 2021 (Iceland)"),
        by: l("Climeworks (Suisse) et Carbfix (Islande)", "كلايموركس (سويسرا) وكاربفيكس (آيسلندا)", "Climeworks (Switzerland) and Carbfix (Iceland)"),
        context: l(
          "Réduire les émissions ne suffira pas : le GIEC estime qu'il faudra aussi retirer du CO₂ déjà présent dans l'atmosphère.",
          "لن يكفي خفض الانبعاثات: إذ تقدّر الهيئة الحكومية الدولية المعنية بتغير المناخ أنه يجب أيضاً سحب ثاني أكسيد الكربون الموجود في الجو.",
          "Cutting emissions will not be enough: the IPCC estimates that CO₂ already in the atmosphere will also have to be removed.",
        ),
        how: l(
          "Des ventilateurs aspirent l'air à travers un filtre qui fixe le CO₂ ; chauffé, le filtre le libère, puis il est dissous dans l'eau et injecté dans le basalte, où il se minéralise.",
          "تسحب مراوح الهواء عبر مرشّح يثبّت ثاني أكسيد الكربون، وعند تسخينه يُطلقه، ثم يُذاب في الماء ويُحقن في صخور البازلت حيث يتمعدن.",
          "Fans draw air through a filter that binds CO₂; when heated the filter releases it, then it is dissolved in water and injected into basalt, where it turns to stone.",
        ),
        contribution: l(
          "Plus grande usine de ce type à son ouverture (environ 4 000 tonnes de CO₂ par an). C'est encore très peu face aux émissions mondiales : la technologie doit changer d'échelle.",
          "أكبر مصنع من نوعه عند افتتاحه (نحو 4000 طن من ثاني أكسيد الكربون سنوياً)، وهو قليل جداً مقارنة بالانبعاثات العالمية، فلا بد من توسيع التقنية.",
          "The largest plant of its kind when it opened (about 4,000 tonnes of CO₂ a year). Still tiny compared with global emissions: the technology must scale up.",
        ),
        wiki: "Climeworks", sources: [W("Climeworks")],
      },
    ],
  },
  {
    id: "human",
    name: l("Réussites humaines", "إنجازات إنسانية", "Human Achievements"),
    intro: l(
      "Découvertes fondamentales, ouvrages hors normes et innovations solidaires : ce que l'humanité accomplit quand elle coopère.",
      "اكتشافات أساسية ومنشآت استثنائية وابتكارات تضامنية: ما تحققه الإنسانية حين تتعاون.",
      "Fundamental discoveries, extraordinary structures and humanitarian innovations: what humanity achieves when it works together.",
    ),
    exhibits: [
      {
        id: "higgs", model: "detector", size: "platform", year: 2012,
        title: l("La découverte du boson de Higgs", "اكتشاف بوزون هيغز", "The discovery of the Higgs boson"),
        date: l("Annoncée au CERN le 4 juillet 2012", "أُعلن عنه في سيرن يوم 4 يوليو 2012", "Announced at CERN on 4 July 2012"),
        by: l("Expériences ATLAS et CMS du CERN (des milliers de chercheurs de plus de 100 pays)", "تجربتا أطلس وسي إم إس في سيرن (آلاف الباحثين من أكثر من 100 دولة)", "CERN's ATLAS and CMS experiments (thousands of researchers from over 100 countries)"),
        context: l(
          "Prédite en 1964, cette particule expliquait pourquoi les autres particules ont une masse. Il manquait la preuve expérimentale.",
          "تنبأت النظرية بهذا الجسيم عام 1964 لتفسير امتلاك الجسيمات الأخرى كتلة، لكن الدليل التجريبي كان مفقوداً.",
          "Predicted in 1964, this particle explained why other particles have mass. Experimental proof was missing.",
        ),
        how: l(
          "Le Grand collisionneur de hadrons fait se percuter des protons dans un anneau de 27 km ; des détecteurs géants enregistrent les débris de milliards de collisions.",
          "يصادم مصادم الهدرونات الكبير البروتونات داخل حلقة طولها 27 كم، وتسجّل كواشف عملاقة شظايا مليارات التصادمات.",
          "The Large Hadron Collider smashes protons together in a 27 km ring; giant detectors record the debris of billions of collisions.",
        ),
        contribution: l(
          "La pièce manquante du modèle standard de la physique. Peter Higgs et François Englert ont reçu le prix Nobel de physique 2013.",
          "القطعة المفقودة من النموذج القياسي للفيزياء. ونال بيتر هيغز وفرانسوا إنغليرت جائزة نوبل في الفيزياء لعام 2013.",
          "The missing piece of the Standard Model of physics. Peter Higgs and François Englert received the 2013 Nobel Prize in Physics.",
        ),
        wiki: "Higgs_boson", sources: [NOBEL("physics", 2013), W("Higgs_boson")],
      },
      {
        id: "ligo", model: "interferometer", size: "platform", year: 2015,
        title: l("Les ondes gravitationnelles", "موجات الجاذبية", "Gravitational waves"),
        date: l("Détectées le 14 septembre 2015, annoncées le 11 février 2016", "رُصدت في 14 سبتمبر 2015 وأُعلن عنها في 11 فبراير 2016", "Detected 14 September 2015, announced 11 February 2016"),
        by: l("Collaborations LIGO (États-Unis) et Virgo (Europe)", "تعاونا ليغو (الولايات المتحدة) وفيرغو (أوروبا)", "LIGO (United States) and Virgo (Europe) collaborations"),
        context: l(
          "Einstein avait prédit en 1916 que l'espace-temps pouvait onduler, mais pensait ces ondes trop faibles pour être mesurées un jour.",
          "تنبأ أينشتاين عام 1916 بأن الزمكان قد يتموّج، لكنه ظن أن هذه الموجات أضعف من أن تُقاس يوماً.",
          "Einstein predicted in 1916 that spacetime could ripple, but thought these waves too weak ever to be measured.",
        ),
        how: l(
          "Deux bras perpendiculaires de 4 km mesurent, par interférence laser, des variations de longueur mille fois plus petites qu'un proton.",
          "يقيس ذراعان متعامدان طول كل منهما 4 كم، بتداخل الليزر، تغيّرات في الطول أصغر من البروتون بألف مرة.",
          "Two perpendicular 4 km arms use laser interference to measure length changes a thousand times smaller than a proton.",
        ),
        contribution: l(
          "Un nouveau « sens » pour observer l'Univers : la fusion de deux trous noirs à 1,3 milliard d'années-lumière. Prix Nobel de physique 2017.",
          "«حاسة» جديدة لرصد الكون: اندماج ثقبين أسودين على بعد 1.3 مليار سنة ضوئية. جائزة نوبل في الفيزياء 2017.",
          "A new \"sense\" for observing the Universe: two black holes merging 1.3 billion light-years away. Nobel Prize in Physics 2017.",
        ),
        wiki: "First_observation_of_gravitational_waves", sources: [NOBEL("physics", 2017), W("First_observation_of_gravitational_waves")],
      },
      {
        id: "black-hole", model: "blackHole", size: "case", year: 2019,
        title: l("La première image d'un trou noir", "أول صورة لثقب أسود", "The first image of a black hole"),
        date: l("Publiée le 10 avril 2019", "نُشرت في 10 أبريل 2019", "Published 10 April 2019"),
        by: l("Event Horizon Telescope (plus de 200 chercheurs, radiotélescopes sur plusieurs continents)", "تلسكوب أفق الحدث (أكثر من 200 باحث، تلسكوبات راديوية في عدة قارات)", "Event Horizon Telescope (more than 200 researchers, radio telescopes on several continents)"),
        context: l(
          "Un trou noir ne laisse pas échapper la lumière : on ne l'avait jamais vu directement, seulement déduit de ses effets.",
          "لا يسمح الثقب الأسود للضوء بالإفلات، فلم يُرَ قط مباشرة، بل استُدلّ عليه من آثاره فقط.",
          "A black hole lets no light escape: it had never been seen directly, only inferred from its effects.",
        ),
        how: l(
          "Huit observatoires synchronisés par horloges atomiques forment un télescope virtuel de la taille de la Terre, pointé vers la galaxie M87.",
          "تُشكّل ثمانية مراصد متزامنة بساعات ذرية تلسكوباً افتراضياً بحجم الأرض، موجّهاً نحو المجرة M87.",
          "Eight observatories synchronised by atomic clocks form an Earth-sized virtual telescope, pointed at the galaxy M87.",
        ),
        contribution: l(
          "Elle montre l'ombre d'un trou noir de 6,5 milliards de masses solaires, confirmant les prédictions de la relativité générale.",
          "تُظهر ظلّ ثقب أسود كتلته 6.5 مليار كتلة شمسية، مؤكدة تنبؤات النسبية العامة.",
          "It shows the shadow of a black hole of 6.5 billion solar masses, confirming the predictions of general relativity.",
        ),
        wiki: "Event_Horizon_Telescope", sources: [W("Event_Horizon_Telescope")],
      },
      {
        id: "gotthard", model: "tbm", size: "platform", year: 2016,
        title: l("Le tunnel de base du Saint-Gothard", "نفق غوتهارد القاعدي", "The Gotthard Base Tunnel"),
        date: l("Inauguré le 1er juin 2016 (Suisse)", "افتُتح في 1 يونيو 2016 (سويسرا)", "Opened 1 June 2016 (Switzerland)"),
        by: l("AlpTransit Gotthard, pour la Confédération suisse", "شركة ألب ترانزيت غوتهارد لحساب الاتحاد السويسري", "AlpTransit Gotthard, for the Swiss Confederation"),
        context: l(
          "Des millions de camions traversaient les Alpes chaque année. La Suisse a choisi de faire passer les marchandises sous la montagne, en train.",
          "كانت ملايين الشاحنات تعبر جبال الألب سنوياً، فاختارت سويسرا نقل البضائع تحت الجبل بالقطار.",
          "Millions of lorries crossed the Alps every year. Switzerland chose to move freight under the mountain, by train.",
        ),
        how: l(
          "Quatre tunneliers géants et des explosifs ont creusé 57 km sous jusqu'à 2 300 m de roche, en dix-sept ans de travaux.",
          "حفرت أربع آلات حفر عملاقة ومتفجرات 57 كم تحت ما يصل إلى 2300 م من الصخر، خلال سبعة عشر عاماً من العمل.",
          "Four giant boring machines and explosives dug 57 km beneath up to 2,300 m of rock, over seventeen years of work.",
        ),
        contribution: l(
          "Plus long tunnel ferroviaire du monde : des trains plus rapides, moins de camions dans les vallées alpines et moins d'émissions.",
          "أطول نفق للسكك الحديدية في العالم: قطارات أسرع وشاحنات أقل في أودية الألب وانبعاثات أقل.",
          "The world's longest railway tunnel: faster trains, fewer lorries in Alpine valleys and lower emissions.",
        ),
        wiki: "Gotthard_Base_Tunnel", sources: [W("Gotthard_Base_Tunnel")],
      },
      {
        id: "mpesa", model: "featurePhone", size: "case", year: 2007,
        title: l("L'argent mobile : M-Pesa", "المال عبر الهاتف: إم-بيسا", "Mobile money: M-Pesa"),
        date: l("Lancé en mars 2007 au Kenya", "أُطلق في مارس 2007 في كينيا", "Launched in March 2007 in Kenya"),
        by: l("Safaricom et Vodafone (Kenya / Royaume-Uni)", "سفاريكوم وفودافون (كينيا / المملكة المتحدة)", "Safaricom and Vodafone (Kenya / United Kingdom)"),
        context: l(
          "La plupart des Kényans n'avaient pas de compte bancaire, mais beaucoup avaient un téléphone portable simple.",
          "لم يكن لدى معظم الكينيين حساب مصرفي، لكن كثيرين امتلكوا هاتفاً محمولاً بسيطاً.",
          "Most Kenyans had no bank account, but many had a simple mobile phone.",
        ),
        how: l(
          "Par simple SMS, on dépose de l'argent chez un commerçant agréé, on l'envoie à un proche ou on paie une facture, sans smartphone ni banque.",
          "عبر رسالة نصية بسيطة يُودَع المال لدى تاجر معتمد ويُرسل إلى قريب أو تُدفع فاتورة، دون هاتف ذكي أو مصرف.",
          "By simple text message, people deposit money with an approved shopkeeper, send it to a relative or pay a bill — no smartphone, no bank.",
        ),
        contribution: l(
          "Des dizaines de millions d'utilisateurs ; une étude publiée dans Science en 2016 estime qu'il a aidé environ 2 % des foyers kényans à sortir de l'extrême pauvreté.",
          "عشرات الملايين من المستخدمين؛ وتقدّر دراسة نُشرت في مجلة ساينس عام 2016 أنه ساعد نحو 2% من الأسر الكينية على الخروج من الفقر المدقع.",
          "Tens of millions of users; a study published in Science in 2016 estimates it helped about 2% of Kenyan households out of extreme poverty.",
        ),
        wiki: "M-Pesa", sources: [W("M-Pesa")],
      },
    ],
  },
];
