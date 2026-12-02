// Additional real, dated and sourced achievements added to the Past wing (2020–2023).
import type { HistoryExhibit } from "./types";

const l = (fr: string, ar: string, en: string) => ({ fr, ar, en });
const W = (t: string): [string, string] => [`Wikipedia — ${t.replace(/_/g, " ")}`, `https://en.wikipedia.org/wiki/${t}`];

/** Keyed by the hall they join. */
export const EXTRA_EXHIBITS: Record<string, HistoryExhibit[]> = {
  medicine: [
    {
      id: "alphafold", model: "protein", size: "case", year: 2020,
      title: l("AlphaFold prédit la forme des protéines", "ألفافولد يتنبأ بأشكال البروتينات", "AlphaFold predicts protein structures"),
      date: l("Résultats présentés au concours CASP14, 30 novembre 2020", "عُرضت النتائج في مسابقة CASP14، 30 نوفمبر 2020", "Results presented at the CASP14 assessment, 30 November 2020"),
      by: l("DeepMind — Demis Hassabis, John Jumper et leur équipe (Royaume-Uni)", "ديب مايند — ديميس هاسابيس وجون جمبر وفريقهما (المملكة المتحدة)", "DeepMind — Demis Hassabis, John Jumper and team (United Kingdom)"),
      context: l(
        "La forme 3D d'une protéine détermine son rôle dans le corps. La mesurer en laboratoire pouvait prendre des mois, voire des années, pour une seule protéine.",
        "يحدد الشكل ثلاثي الأبعاد للبروتين وظيفته في الجسم. وكان قياسه في المختبر قد يستغرق شهوراً أو سنوات لبروتين واحد.",
        "A protein's 3D shape determines its role in the body. Measuring it in the lab could take months or even years for a single protein.",
      ),
      how: l(
        "Un réseau de neurones, entraîné sur les structures déjà connues, déduit à partir de la seule suite d'acides aminés la position probable de chaque atome.",
        "تستنتج شبكة عصبية، دُرّبت على البنى المعروفة مسبقاً، الموضع المرجّح لكل ذرة انطلاقاً من تسلسل الأحماض الأمينية وحده.",
        "A neural network trained on already known structures infers, from the amino-acid sequence alone, the likely position of every atom.",
      ),
      contribution: l(
        "Plus de 200 millions de structures prédites sont en accès libre pour les chercheurs du monde entier. Hassabis et Jumper ont partagé le prix Nobel de chimie 2024.",
        "أصبحت أكثر من 200 مليون بنية متوقعة متاحة مجاناً للباحثين في العالم. وتقاسم هاسابيس وجمبر جائزة نوبل في الكيمياء لعام 2024.",
        "More than 200 million predicted structures are freely available to researchers worldwide. Hassabis and Jumper shared the 2024 Nobel Prize in Chemistry.",
      ),
      wiki: "AlphaFold", sources: [["Nobel Prize 2024 — chemistry", "https://www.nobelprize.org/prizes/chemistry/2024/summary/"], W("AlphaFold")],
    },
    {
      id: "casgevy", model: "dna", size: "case", year: 2023,
      title: l("Casgevy, première thérapie CRISPR autorisée", "كاسجيفي، أول علاج بتقنية كريسبر يُرخَّص", "Casgevy, the first approved CRISPR therapy"),
      date: l("Première autorisation au Royaume-Uni le 16 novembre 2023, puis aux États-Unis le 8 décembre 2023", "أول ترخيص في المملكة المتحدة في 16 نوفمبر 2023، ثم في الولايات المتحدة في 8 ديسمبر 2023", "First approved in the UK on 16 November 2023, then in the US on 8 December 2023"),
      by: l("Vertex Pharmaceuticals et CRISPR Therapeutics (États-Unis / Suisse)", "فيرتكس للأدوية وكريسبر ثيرابيوتكس (الولايات المتحدة / سويسرا)", "Vertex Pharmaceuticals and CRISPR Therapeutics (United States / Switzerland)"),
      context: l(
        "La drépanocytose et la bêta-thalassémie sont des maladies héréditaires du sang qui provoquent douleurs, anémie et transfusions à vie.",
        "فقر الدم المنجلي والثلاسيميا بيتا مرضان وراثيان في الدم يسببان آلاماً وفقر دم وعمليات نقل دم مدى الحياة.",
        "Sickle cell disease and beta-thalassaemia are inherited blood disorders causing pain, anaemia and lifelong transfusions.",
      ),
      how: l(
        "On prélève les cellules souches du sang du patient, on les modifie avec CRISPR pour réactiver l'hémoglobine fœtale, puis on les lui réinjecte.",
        "تُؤخذ الخلايا الجذعية الدموية من المريض، وتُعدَّل بتقنية كريسبر لإعادة تنشيط الهيموغلوبين الجنيني، ثم يُعاد حقنها في جسمه.",
        "The patient's blood stem cells are collected, edited with CRISPR to switch fetal haemoglobin back on, then reinfused.",
      ),
      contribution: l(
        "Onze ans après la découverte des « ciseaux génétiques », l'édition du génome devient un traitement autorisé, capable de libérer des patients des transfusions.",
        "بعد أحد عشر عاماً من اكتشاف «المقص الجيني»، أصبح تحرير الجينوم علاجاً مرخّصاً قادراً على تحرير المرضى من نقل الدم.",
        "Eleven years after the discovery of the \"genetic scissors\", genome editing became an approved treatment able to free patients from transfusions.",
      ),
      wiki: "Exagamglogene_autotemcel", sources: [W("Exagamglogene_autotemcel")],
    },
    {
      id: "digital-bridge", model: "spine", size: "case", year: 2023,
      title: l("Remarcher grâce à un « pont numérique »", "المشي من جديد بفضل «جسر رقمي»", "Walking again with a \"digital bridge\""),
      date: l("Publié dans la revue Nature le 24 mai 2023", "نُشر في مجلة نيتشر في 24 مايو 2023", "Published in Nature on 24 May 2023"),
      by: l("EPFL et CHUV (Suisse), avec Clinatec / CEA (France)", "المعهد الفدرالي للتقنية في لوزان ومستشفى لوزان الجامعي (سويسرا) مع مركز كليناتيك (فرنسا)", "EPFL and CHUV (Switzerland), with Clinatec / CEA (France)"),
      context: l(
        "Après une lésion de la moelle épinière, le cerveau continue d'envoyer des ordres, mais ils n'atteignent plus les jambes.",
        "بعد إصابة النخاع الشوكي يواصل الدماغ إرسال الأوامر، لكنها لا تصل إلى الساقين.",
        "After a spinal cord injury, the brain keeps sending commands, but they no longer reach the legs.",
      ),
      how: l(
        "Des implants lisent l'intention de marcher à la surface du cerveau et la transmettent sans fil à un stimulateur placé sur la moelle épinière, sous la lésion.",
        "تقرأ غرسات على سطح الدماغ نية المشي، وتنقلها لاسلكياً إلى محفّز موضوع على النخاع الشوكي أسفل موضع الإصابة.",
        "Implants read the intention to walk on the surface of the brain and send it wirelessly to a stimulator placed on the spinal cord below the injury.",
      ),
      contribution: l(
        "Gert-Jan Oskam, paralysé depuis un accident de vélo, a pu à nouveau se tenir debout, marcher et monter des escaliers en contrôlant ses jambes par la pensée.",
        "تمكّن غيرت يان أوسكام، المصاب بالشلل منذ حادث دراجة، من الوقوف والمشي وصعود الدرج مجدداً بالتحكم في ساقيه بالتفكير.",
        "Gert-Jan Oskam, paralysed after a cycling accident, could again stand, walk and climb stairs, controlling his legs by thought.",
      ),
      wiki: null, sources: [["Lorach et al., Nature 618 (2023)", "https://www.nature.com/articles/s41586-023-06094-5"]],
    },
  ],
  space: [
    {
      id: "ingenuity", model: "helicopter", size: "case", year: 2021,
      title: l("Ingenuity, premier vol motorisé sur Mars", "إنجينيويتي، أول طيران بمحرك على المريخ", "Ingenuity, the first powered flight on Mars"),
      date: l("Premier vol le 19 avril 2021", "أول رحلة طيران في 19 أبريل 2021", "First flight on 19 April 2021"),
      by: l("NASA / Jet Propulsion Laboratory (États-Unis)", "ناسا / مختبر الدفع النفاث (الولايات المتحدة)", "NASA / Jet Propulsion Laboratory (United States)"),
      context: l(
        "L'atmosphère martienne est environ cent fois moins dense que celle de la Terre : beaucoup doutaient qu'un appareil puisse y voler.",
        "الغلاف الجوي للمريخ أقل كثافة من غلاف الأرض بنحو مئة مرة، وكان كثيرون يشكّون في إمكانية الطيران فيه.",
        "The Martian atmosphere is about a hundred times thinner than Earth's: many doubted any aircraft could fly there.",
      ),
      how: l(
        "Un hélicoptère de 1,8 kg, aux deux rotors contrarotatifs tournant à environ 2 400 tours par minute, vole en autonomie car les signaux mettent plusieurs minutes à venir de la Terre.",
        "مروحية وزنها 1.8 كغ بدوّارين متعاكسين يدوران بنحو 2400 دورة في الدقيقة، تطير ذاتياً لأن الإشارات تستغرق دقائق لتصل من الأرض.",
        "A 1.8 kg helicopter with two counter-rotating rotors spinning at about 2,400 rpm flies autonomously, since signals take minutes to arrive from Earth.",
      ),
      contribution: l(
        "Prévu pour cinq vols d'essai, il en a réalisé 72 jusqu'en janvier 2024 et a ouvert la voie à l'exploration aérienne d'autres mondes.",
        "صُمّم لخمس رحلات تجريبية، لكنه أنجز 72 رحلة حتى يناير 2024، وفتح الطريق أمام الاستكشاف الجوي لعوالم أخرى.",
        "Planned for five test flights, it made 72 by January 2024 and opened the way to aerial exploration of other worlds.",
      ),
      wiki: "Ingenuity_(helicopter)", sources: [W("Ingenuity_(helicopter)")],
    },
    {
      id: "dart", model: "probe", size: "case", year: 2022,
      title: l("DART dévie un astéroïde", "مهمة دارت تحرف مسار كويكب", "DART deflects an asteroid"),
      date: l("Impact sur l'astéroïde Dimorphos le 26 septembre 2022", "الاصطدام بالكويكب ديمورفوس في 26 سبتمبر 2022", "Impact on the asteroid Dimorphos on 26 September 2022"),
      by: l("NASA et Johns Hopkins Applied Physics Laboratory (États-Unis)", "ناسا ومختبر الفيزياء التطبيقية بجامعة جونز هوبكنز (الولايات المتحدة)", "NASA and Johns Hopkins Applied Physics Laboratory (United States)"),
      context: l(
        "Un astéroïde de quelques centaines de mètres pourrait dévaster une région entière. Personne n'avait encore testé un moyen de le détourner.",
        "قد يدمّر كويكب بقطر بضع مئات من الأمتار منطقة بأكملها، ولم يسبق لأحد أن جرّب وسيلة لتحويل مساره.",
        "An asteroid a few hundred metres wide could devastate an entire region. No one had yet tested a way to deflect one.",
      ),
      how: l(
        "Une sonde de 570 kg a percuté volontairement Dimorphos à environ 6 km/s pour modifier sa vitesse autour de son astéroïde compagnon, Didymos.",
        "اصطدم مسبار وزنه 570 كغ عمداً بديمورفوس بسرعة تقارب 6 كم/ث لتغيير سرعته حول الكويكب المرافق له، ديديموس.",
        "A 570 kg spacecraft deliberately struck Dimorphos at about 6 km/s to change its speed around its companion asteroid, Didymos.",
      ),
      contribution: l(
        "L'orbite de Dimorphos a raccourci d'environ 32 minutes : première preuve qu'il est possible de dévier un astéroïde, base de la défense planétaire.",
        "قصُر مدار ديمورفوس بنحو 32 دقيقة: أول دليل على إمكانية حرف مسار كويكب، وأساس الدفاع الكوكبي.",
        "Dimorphos's orbit shortened by about 32 minutes: the first proof that an asteroid can be deflected, the basis of planetary defence.",
      ),
      wiki: "Double_Asteroid_Redirection_Test", sources: [W("Double_Asteroid_Redirection_Test")],
    },
    {
      id: "chandrayaan-3", model: "lander", size: "platform", year: 2023,
      title: l("Chandrayaan-3 près du pôle Sud de la Lune", "تشاندرايان-3 قرب القطب الجنوبي للقمر", "Chandrayaan-3 near the Moon's south pole"),
      date: l("Alunissage le 23 août 2023", "الهبوط على القمر في 23 أغسطس 2023", "Moon landing on 23 August 2023"),
      by: l("ISRO, l'Organisation indienne de recherche spatiale (Inde)", "منظمة أبحاث الفضاء الهندية (الهند)", "ISRO, the Indian Space Research Organisation (India)"),
      context: l(
        "Les régions polaires de la Lune pourraient contenir de la glace d'eau, précieuse pour de futures bases, mais aucun engin ne s'y était posé en douceur.",
        "قد تحتوي المناطق القطبية للقمر على جليد مائي ثمين للقواعد المستقبلية، لكن لم تهبط فيها أي مركبة هبوطاً سلساً من قبل.",
        "The Moon's polar regions may hold water ice, valuable for future bases, but no craft had ever soft-landed there.",
      ),
      how: l(
        "L'atterrisseur Vikram s'est posé de façon autonome grâce à ses capteurs, puis le petit rover Pragyan a analysé la composition du sol lunaire.",
        "هبطت مركبة فيكرام ذاتياً بفضل مستشعراتها، ثم حلّلت العربة الصغيرة براغيان تركيب التربة القمرية.",
        "The Vikram lander touched down autonomously using its sensors, then the small Pragyan rover analysed the lunar soil.",
      ),
      contribution: l(
        "L'Inde est devenue le quatrième pays à se poser en douceur sur la Lune et le premier près de son pôle Sud, pour un budget d'environ 75 millions de dollars.",
        "أصبحت الهند رابع دولة تهبط بسلاسة على القمر والأولى قرب قطبه الجنوبي، بميزانية تقارب 75 مليون دولار.",
        "India became the fourth country to soft-land on the Moon and the first near its south pole, on a budget of about 75 million dollars.",
      ),
      wiki: "Chandrayaan-3", sources: [W("Chandrayaan-3")],
    },
  ],
  energy: [
    {
      id: "fusion-ignition", model: "laser", size: "platform", year: 2022,
      title: l("L'ignition de la fusion nucléaire", "الاشتعال في الاندماج النووي", "Nuclear fusion ignition"),
      date: l("Expérience du 5 décembre 2022, annoncée le 13 décembre 2022", "تجربة 5 ديسمبر 2022، أُعلن عنها في 13 ديسمبر 2022", "Experiment of 5 December 2022, announced on 13 December 2022"),
      by: l("National Ignition Facility, Lawrence Livermore National Laboratory (États-Unis)", "منشأة الاشتعال الوطنية، مختبر لورنس ليفرمور الوطني (الولايات المتحدة)", "National Ignition Facility, Lawrence Livermore National Laboratory (United States)"),
      context: l(
        "La fusion, qui alimente le Soleil, promet une énergie abondante sans CO₂. Depuis 70 ans, aucune expérience n'avait produit plus d'énergie qu'elle n'en recevait.",
        "يَعِد الاندماج، الذي يغذّي الشمس، بطاقة وفيرة بلا ثاني أكسيد الكربون. ومنذ 70 عاماً لم تُنتج أي تجربة طاقة أكثر مما تتلقاه.",
        "Fusion, which powers the Sun, promises abundant energy without CO₂. For 70 years, no experiment had produced more energy than it received.",
      ),
      how: l(
        "192 lasers concentrent 2,05 mégajoules sur une capsule de la taille d'un grain de poivre contenant de l'hydrogène lourd, qui fusionne et libère 3,15 mégajoules.",
        "يركّز 192 ليزراً طاقة قدرها 2.05 ميغاجول على كبسولة بحجم حبة الفلفل تحتوي على هيدروجين ثقيل، فيندمج ويحرّر 3.15 ميغاجول.",
        "192 lasers focus 2.05 megajoules onto a peppercorn-sized capsule of heavy hydrogen, which fuses and releases 3.15 megajoules.",
      ),
      contribution: l(
        "Première preuve en laboratoire du gain d'énergie par fusion. Une centrale électrique reste lointaine, mais un verrou scientifique majeur est tombé.",
        "أول دليل مخبري على تحقيق ربح في الطاقة بالاندماج. ما زالت محطة الكهرباء بعيدة، لكن عقبة علمية كبرى قد سقطت.",
        "The first laboratory proof of energy gain from fusion. A power plant is still far off, but a major scientific barrier has fallen.",
      ),
      wiki: "National_Ignition_Facility", sources: [W("National_Ignition_Facility")],
    },
  ],
};
