import type { Exhibit, L } from './types';
import { S } from './sources';

const t = (fr: string, en: string): L => ({ fr, en });

/*
 * The collection. Rules (checked by `npm test`):
 *  - documented works (2006–2026) only state facts found in their sources;
 *  - scenarios (2027–2046) are labelled everywhere, carry a maturity score and a "what exists today" basis;
 *  - every work has at least one institutional or peer-reviewed source, and all text in FR, AR and EN.
 */
export const EXHIBITS: Exhibit[] = [
  // ─────────────────────────── Numérique & société ───────────────────────────
  {
    id: 'iphone', era: 'past', year: 2007, theme: 'digital', icon: 'Smartphone', art: 'phone',
    title: t('Le smartphone tactile', 'The touchscreen smartphone'),
    date: t('Présenté le 9 janvier 2007', 'Unveiled on 9 January 2007'),
    by: t('Apple (États-Unis)', 'Apple (United States)'),
    what: t(
      "Apple présente l'iPhone : un téléphone sans clavier physique, piloté avec les doigts, qui réunit téléphone, baladeur et navigateur internet.",
      'Apple unveils the iPhone: a phone with no physical keyboard, controlled with the fingers, combining a phone, a music player and a web browser.',
    ),
    how: t(
      "Un écran « multipoint » détecte plusieurs doigts à la fois grâce à de petites variations électriques. Le logiciel transforme ces gestes (glisser, pincer, toucher) en commandes.",
      'A "multi-touch" screen senses several fingers at once through tiny electrical changes. Software turns these gestures (swipe, pinch, tap) into commands.',
    ),
    why: t(
      "Il a fixé le modèle du smartphone moderne et ouvert l'ère des applications.",
      'It set the template for the modern smartphone and opened the era of apps.',
    ),
    impact: t(
      "Cartes, paiements, traduction, cours en ligne : pour beaucoup de personnes, le téléphone est devenu le principal accès à internet.",
      'Maps, payments, translation, online lessons: for many people, the phone has become their main way onto the internet.',
    ),
    limits: t(
      "Prix élevé, déchets électroniques, extraction de métaux rares et temps d'écran difficile à maîtriser.",
      'High prices, electronic waste, mining of rare metals and screen time that is hard to control.',
    ),
    question: t(
      'Un même objet peut-il nous rapprocher des autres… et nous en éloigner ?',
      'Can the same object bring us closer to others… and pull us apart?',
    ),
    sources: [S.appleIphone],
  },
  {
    id: 'mpesa', era: 'past', year: 2007, theme: 'digital', icon: 'Banknote', art: 'antenna',
    title: t("L'argent mobile M-Pesa", 'Mobile money: M-Pesa'),
    date: t('Lancé en 2007 au Kenya', 'Launched in 2007 in Kenya'),
    by: t('Safaricom et Vodafone (Kenya)', 'Safaricom and Vodafone (Kenya)'),
    what: t(
      "Au Kenya, on peut déposer, envoyer et recevoir de l'argent avec un simple téléphone, sans compte en banque.",
      'In Kenya, people can deposit, send and receive money with a basic phone, without a bank account.',
    ),
    how: t(
      "Des commerçants agréés échangent des billets contre de l'argent électronique lié au numéro de téléphone. Les transferts se font par SMS, puis l'argent est retiré chez un autre commerçant.",
      'Licensed shopkeepers swap cash for electronic money linked to the phone number. Transfers are made by text message, and the money is withdrawn at another shop.',
    ),
    why: t(
      "Il apporte des services financiers à des millions de personnes que les banques ne servaient pas.",
      'It brought financial services to millions of people whom banks did not serve.',
    ),
    impact: t(
      "Une étude publiée dans Science (2016) montre que l'accès à l'argent mobile a augmenté la consommation des ménages kényans et réduit le nombre de foyers en extrême pauvreté, en particulier ceux dirigés par des femmes.",
      'A study published in Science (2016) shows that access to mobile money raised Kenyan household consumption and reduced the number of households in extreme poverty, especially those headed by women.',
    ),
    limits: t(
      "Frais sur chaque opération, dépendance à un opérateur, fraudes, et besoin d'une couverture réseau.",
      'Fees on every transaction, dependence on one operator, fraud, and the need for network coverage.',
    ),
    question: t(
      "Si l'argent peut voyager par SMS, qu'est-ce qui empêche encore certaines personnes d'en profiter ?",
      'If money can travel by text message, what still keeps some people from benefiting?',
    ),
    sources: [S.suriJack],
  },
  {
    id: 'deep-learning', era: 'past', year: 2012, theme: 'digital', icon: 'Network', art: 'attention',
    title: t("L'apprentissage profond", 'Deep learning'),
    date: t('Présenté en décembre 2012 (conférence NeurIPS)', 'Presented in December 2012 (NeurIPS conference)'),
    by: t('Alex Krizhevsky, Ilya Sutskever, Geoffrey Hinton (Université de Toronto)', 'Alex Krizhevsky, Ilya Sutskever, Geoffrey Hinton (University of Toronto)'),
    what: t(
      "Un réseau de neurones artificiels, entraîné sur plus d'un million d'images, reconnaît des objets bien mieux que les méthodes précédentes.",
      'An artificial neural network, trained on more than a million images, recognises objects far better than earlier methods.',
    ),
    how: t(
      "Des couches de « neurones » mathématiques ajustent leurs connexions à partir d'exemples étiquetés. Des processeurs graphiques (GPU) rendent cet entraînement assez rapide.",
      'Layers of mathematical "neurons" adjust their connections from labelled examples. Graphics processors (GPUs) make this training fast enough.',
    ),
    why: t(
      "Ce résultat lance la vague de l'apprentissage profond, à la base de la reconnaissance vocale, de la traduction automatique et de l'IA générative. Le prix Nobel de physique 2024 a récompensé les travaux fondateurs de ce domaine.",
      'This result launched the deep-learning wave behind speech recognition, machine translation and generative AI. The 2024 Nobel Prize in Physics rewarded the founding work of this field.',
    ),
    impact: t(
      'Recherche de photos, sous-titres automatiques, aide à la lecture des images médicales : ces outils sont entrés dans la vie quotidienne.',
      'Photo search, automatic captions, help reading medical images: these tools have entered daily life.',
    ),
    limits: t(
      "Grande consommation d'énergie, données parfois biaisées, décisions difficiles à expliquer et risques de détournement (fausses images).",
      'High energy use, sometimes biased data, decisions that are hard to explain, and risks of misuse (fake images).',
    ),
    question: t(
      'Une machine qui reconnaît une image la comprend-elle vraiment ?',
      'Does a machine that recognises an image really understand it?',
    ),
    sources: [S.alexnet, S.nobelPhys2024],
  },
  // ─────────────────────────── Santé & vivant ───────────────────────────
  {
    id: 'alphafold', era: 'past', year: 2020, theme: 'health', icon: 'Boxes', art: 'protein',
    title: t('AlphaFold prédit la forme des protéines', 'AlphaFold predicts protein shapes'),
    date: t('Résultats présentés fin 2020, publiés en 2021', 'Results presented in late 2020, published in 2021'),
    by: t('Google DeepMind (John Jumper, Demis Hassabis et leur équipe)', 'Google DeepMind (John Jumper, Demis Hassabis and team)'),
    what: t(
      "Un programme d'intelligence artificielle prédit la forme en 3D d'une protéine à partir de sa seule « recette » chimique, avec une précision proche des expériences.",
      'An artificial-intelligence program predicts the 3D shape of a protein from its chemical "recipe" alone, with accuracy close to laboratory experiments.',
    ),
    how: t(
      "Le réseau a appris sur des milliers de structures connues comment les éléments d'une protéine (les acides aminés) s'attirent et se replient.",
      'The network learned from thousands of known structures how the building blocks of a protein (amino acids) attract each other and fold.',
    ),
    why: t(
      "La forme d'une protéine décide de son rôle dans le corps. La déterminer en laboratoire pouvait prendre des mois ou des années. Ce travail a reçu le prix Nobel de chimie 2024.",
      "A protein's shape decides its role in the body. Determining it in the lab could take months or years. This work received the 2024 Nobel Prize in Chemistry.",
    ),
    impact: t(
      'Des chercheurs du monde entier utilisent ces prédictions pour étudier des maladies, concevoir des enzymes ou préparer des médicaments.',
      'Researchers around the world use these predictions to study diseases, design enzymes or prepare medicines.',
    ),
    limits: t(
      "Une prédiction n'est pas une preuve : elle doit souvent être vérifiée par l'expérience, et elle est moins fiable pour les protéines très mobiles.",
      'A prediction is not proof: it often has to be checked by experiment, and it is less reliable for very flexible proteins.',
    ),
    question: t(
      "Quand une IA aide à découvrir, à qui revient le mérite de la découverte ?",
      'When an AI helps make a discovery, who deserves the credit?',
    ),
    sources: [S.jumper, S.nobelChem2024],
  },
  {
    id: 'crispr', era: 'past', year: 2012, theme: 'health', icon: 'Dna', art: 'dna',
    title: t('Les ciseaux génétiques CRISPR-Cas9', 'CRISPR-Cas9 genetic scissors'),
    date: t('Publié dans Science en août 2012', 'Published in Science in August 2012'),
    by: t('Emmanuelle Charpentier, Jennifer Doudna et leurs équipes', 'Emmanuelle Charpentier, Jennifer Doudna and their teams'),
    what: t(
      "Deux chercheuses montrent qu'un système de défense des bactéries peut être programmé pour couper l'ADN à un endroit précis.",
      'Two researchers show that a bacterial defence system can be programmed to cut DNA at a precise location.',
    ),
    how: t(
      "Un petit ARN « guide » conduit la protéine Cas9 vers la séquence d'ADN voulue, qu'elle coupe. En réparant la coupure, la cellule permet de désactiver ou de corriger un gène.",
      'A small "guide" RNA leads the Cas9 protein to the chosen DNA sequence, which it cuts. As the cell repairs the cut, a gene can be switched off or corrected.',
    ),
    why: t(
      "Modifier un gène devient plus rapide, moins cher et accessible à beaucoup de laboratoires. Prix Nobel de chimie 2020.",
      'Editing a gene became faster, cheaper and accessible to many laboratories. Nobel Prize in Chemistry 2020.',
    ),
    impact: t(
      'Recherche médicale, plantes plus résistantes et premiers traitements de maladies génétiques (voir Casgevy, 2023).',
      'Medical research, hardier crops and the first treatments for genetic diseases (see Casgevy, 2023).',
    ),
    limits: t(
      "Coupures parfois au mauvais endroit, et grandes questions éthiques : modifier l'ADN d'embryons humains toucherait aussi les générations suivantes.",
      'Cuts sometimes in the wrong place, and big ethical questions: editing the DNA of human embryos would also affect future generations.',
    ),
    question: t(
      'Jusqu’où avons-nous le droit de modifier le vivant, et qui doit en décider ?',
      'How far do we have the right to modify living things, and who should decide?',
    ),
    sources: [S.jinek, S.nobelChem2020],
  },
  {
    id: 'mrna', era: 'past', year: 2020, theme: 'health', icon: 'Syringe', art: 'vial',
    title: t('Les vaccins à ARN messager', 'Messenger RNA vaccines'),
    date: t('Décembre 2020 : premiers vaccins à ARNm contre la Covid-19', 'December 2020: first mRNA vaccines against Covid-19'),
    by: t('Travaux de Katalin Karikó et Drew Weissman ; vaccins de BioNTech-Pfizer et Moderna', 'Research by Katalin Karikó and Drew Weissman; vaccines by BioNTech-Pfizer and Moderna'),
    what: t(
      "Des vaccins d'un nouveau type, conçus et testés en moins d'un an, protègent contre les formes graves de la Covid-19.",
      'A new kind of vaccine, designed and tested in less than a year, protects against severe Covid-19.',
    ),
    how: t(
      "Le vaccin apporte aux cellules un « mode d'emploi » (l'ARN messager) pour fabriquer une protéine inoffensive du virus. Le système immunitaire apprend à la reconnaître, puis l'ARN se dégrade.",
      'The vaccine gives cells an "instruction sheet" (messenger RNA) to make a harmless virus protein. The immune system learns to recognise it, then the RNA breaks down.',
    ),
    why: t(
      "Karikó et Weissman ont découvert comment modifier l'ARN pour qu'il ne déclenche pas d'inflammation : une clé de cette réussite, récompensée par le prix Nobel de médecine 2023.",
      'Karikó and Weissman found how to modify RNA so that it does not trigger inflammation — a key to this success, recognised by the 2023 Nobel Prize in Medicine.',
    ),
    impact: t(
      "Le grand essai clinique publié fin 2020 a montré une forte protection. La même technique est étudiée pour d'autres maladies infectieuses et certains cancers.",
      'The large clinical trial published in late 2020 showed strong protection. The same technique is being studied for other infectious diseases and some cancers.',
    ),
    limits: t(
      "Conservation au froid, accès très inégal entre pays riches et pauvres, effets secondaires rares, et méfiance d'une partie du public.",
      'Cold storage, very unequal access between rich and poor countries, rare side effects, and distrust among part of the public.',
    ),
    question: t(
      'Une découverte qui sauve des vies doit-elle arriver partout en même temps ?',
      'Should a life-saving discovery reach everyone at the same time?',
    ),
    sources: [S.nobelMed2023, S.polack],
  },
  {
    id: 'car-t', era: 'past', year: 2017, theme: 'health', icon: 'Microscope', art: 'ipsc',
    title: t('Les cellules CAR-T contre le cancer', 'CAR-T cells against cancer'),
    date: t('30 août 2017 : première autorisation par la FDA (États-Unis)', '30 August 2017: first approval by the US FDA'),
    by: t('Novartis, à partir de recherches universitaires', 'Novartis, building on university research'),
    what: t(
      "Pour la première fois, un traitement utilise les propres cellules immunitaires d'un patient, modifiées, pour combattre une leucémie de l'enfant et du jeune adulte.",
      "For the first time, a treatment uses a patient's own modified immune cells to fight a leukaemia of children and young adults.",
    ),
    how: t(
      "On prélève des globules blancs (lymphocytes T), on leur ajoute un récepteur qui reconnaît les cellules cancéreuses, on les multiplie, puis on les réinjecte.",
      'White blood cells (T cells) are collected, given a receptor that recognises cancer cells, multiplied, then infused back.',
    ),
    why: t(
      "C'est un « médicament vivant » : une nouvelle famille de traitements contre le cancer.",
      'It is a "living drug": a new family of cancer treatments.',
    ),
    impact: t(
      "Dans l'essai publié en 2018, une majorité de jeunes patients dont la leucémie résistait aux autres traitements sont entrés en rémission.",
      'In the trial published in 2018, most young patients whose leukaemia resisted other treatments went into remission.',
    ),
    limits: t(
      "Effets secondaires parfois graves, coût très élevé, fabrication pour un seul patient à la fois, efficacité surtout contre des cancers du sang.",
      'Sometimes severe side effects, very high cost, made for one patient at a time, effective mainly against blood cancers.',
    ),
    question: t(
      'Notre propre corps peut-il devenir notre médicament ?',
      'Can our own body become our medicine?',
    ),
    sources: [S.fdaKymriah, S.maude],
  },
  {
    id: 'malaria-vaccine', era: 'past', year: 2021, theme: 'health', icon: 'ShieldPlus', art: 'shield',
    title: t('Le premier vaccin contre le paludisme', 'The first malaria vaccine'),
    date: t("6 octobre 2021 : recommandation de l'OMS", '6 October 2021: WHO recommendation'),
    by: t('Organisation mondiale de la Santé ; vaccin RTS,S/AS01', 'World Health Organization; RTS,S/AS01 vaccine'),
    what: t(
      "L'OMS recommande pour la première fois un vaccin contre le paludisme pour les enfants des régions à risque. Un second vaccin, R21/Matrix-M, est recommandé en octobre 2023.",
      'WHO recommends a malaria vaccine for children in at-risk regions for the first time. A second vaccine, R21/Matrix-M, is recommended in October 2023.',
    ),
    how: t(
      "Le vaccin apprend au système immunitaire à reconnaître le parasite Plasmodium falciparum juste après la piqûre du moustique, avant qu'il ne se multiplie.",
      'The vaccine teaches the immune system to recognise the Plasmodium falciparum parasite just after the mosquito bite, before it multiplies.',
    ),
    why: t(
      "Le paludisme tue surtout de jeunes enfants, en majorité en Afrique. Ce vaccin ajoute une arme à la moustiquaire et aux traitements.",
      'Malaria mostly kills young children, the majority in Africa. This vaccine adds a weapon to bed nets and treatments.',
    ),
    impact: t(
      "La recommandation s'appuie sur un programme pilote au Ghana, au Kenya et au Malawi, qui avait atteint plus de 900 000 enfants depuis 2019.",
      'The recommendation is based on a pilot programme in Ghana, Kenya and Malawi that had reached more than 900,000 children since 2019.',
    ),
    limits: t(
      "Protection partielle, plusieurs doses nécessaires, production encore limitée : le vaccin ne remplace pas les autres moyens de prévention.",
      'Partial protection, several doses needed, still limited production: the vaccine does not replace other prevention tools.',
    ),
    question: t(
      "Pourquoi certaines maladies reçoivent-elles moins d'attention que d'autres ?",
      'Why do some diseases receive less attention than others?',
    ),
    sources: [S.whoRtss, S.whoR21],
  },
  {
    id: 'digital-bridge', era: 'past', year: 2023, theme: 'health', icon: 'Footprints', art: 'robot',
    title: t('Remarcher grâce à un pont numérique', 'Walking again through a digital bridge'),
    date: t('Publié dans Nature en mai 2023', 'Published in Nature in May 2023'),
    by: t('Équipes de Grégoire Courtine et Jocelyne Bloch (Suisse) et du centre Clinatec (France)', 'Teams of Grégoire Courtine and Jocelyne Bloch (Switzerland) and the Clinatec centre (France)'),
    what: t(
      "Un homme paralysé après un accident de la moelle épinière se tient debout et remarche de façon naturelle grâce à une liaison sans fil entre son cerveau et sa moelle épinière.",
      'A man paralysed after a spinal-cord injury stands and walks naturally again thanks to a wireless link between his brain and his spinal cord.',
    ),
    how: t(
      "Des implants lisent l'intention de bouger dans le cerveau ; un algorithme la traduit et stimule électriquement la moelle épinière sous la blessure.",
      'Implants read the intention to move in the brain; an algorithm translates it and electrically stimulates the spinal cord below the injury.',
    ),
    why: t(
      'Le « pont » rétablit une communication que la blessure avait coupée, au lieu de la contourner.',
      'The "bridge" restores communication that the injury had cut, instead of working around it.',
    ),
    impact: t(
      "Le participant monte des escaliers et utilise le système chez lui ; le dispositif est resté fiable pendant plus d'un an.",
      'The participant climbs stairs and uses the system at home; the device remained reliable for more than a year.',
    ),
    limits: t(
      "Un seul participant à ce stade, une chirurgie lourde et un coût élevé : il faudra de nombreux essais avant un usage courant.",
      'Only one participant so far, major surgery and high cost: many trials will be needed before routine use.',
    ),
    question: t(
      'Quand une machine relie notre cerveau à notre corps, où s’arrête l’humain ?',
      'When a machine connects our brain to our body, where does the human end?',
    ),
    sources: [S.lorach],
  },
  {
    id: 'casgevy', era: 'past', year: 2023, theme: 'health', icon: 'Droplet', art: 'bloodcell',
    title: t('Casgevy, premier traitement CRISPR autorisé', 'Casgevy, the first approved CRISPR treatment'),
    date: t('8 décembre 2023 : autorisation par la FDA (États-Unis)', '8 December 2023: approval by the US FDA'),
    by: t('Vertex Pharmaceuticals et CRISPR Therapeutics', 'Vertex Pharmaceuticals and CRISPR Therapeutics'),
    what: t(
      "Onze ans après la découverte des ciseaux CRISPR, un premier traitement fondé sur cette technique est autorisé, contre la drépanocytose.",
      'Eleven years after the discovery of CRISPR scissors, a first treatment based on the technique is approved, for sickle cell disease.',
    ),
    how: t(
      "On prélève des cellules souches du sang du patient et on les modifie pour qu'elles produisent davantage d'hémoglobine fœtale, qui empêche les globules rouges de se déformer. Elles sont ensuite réinjectées.",
      "The patient's blood stem cells are collected and edited so they produce more fetal haemoglobin, which keeps red blood cells from deforming. They are then infused back.",
    ),
    why: t(
      "C'est la preuve qu'on peut soigner une maladie génétique humaine en corrigeant l'ADN.",
      'It is proof that a human genetic disease can be treated by editing DNA.',
    ),
    impact: t(
      "Selon la FDA, sur 31 patients suivis assez longtemps, 29 n'ont plus eu de crise douloureuse grave pendant au moins douze mois consécutifs.",
      'According to the FDA, of 31 patients followed long enough, 29 had no severe pain crisis for at least twelve consecutive months.',
    ),
    limits: t(
      "Coût extrêmement élevé, chimiothérapie lourde avant la greffe, hôpitaux très spécialisés. Or la drépanocytose touche surtout l'Afrique, où ce traitement reste presque inaccessible.",
      'Extremely high cost, heavy chemotherapy before the transplant, highly specialised hospitals. Yet sickle cell disease mostly affects Africa, where this treatment remains almost out of reach.',
    ),
    question: t(
      "À quoi sert un traitement révolutionnaire si ceux qui en ont le plus besoin ne peuvent pas l'obtenir ?",
      'What good is a revolutionary treatment if those who need it most cannot get it?',
    ),
    sources: [S.fdaCasgevy, S.frangoul],
  },
  // ─────────────────────────── Univers & espace ───────────────────────────
  {
    id: 'higgs', era: 'past', year: 2012, theme: 'universe', icon: 'Atom', art: 'ring',
    title: t('La découverte du boson de Higgs', 'The discovery of the Higgs boson'),
    date: t('Annoncée le 4 juillet 2012 au CERN', 'Announced on 4 July 2012 at CERN'),
    by: t('Expériences ATLAS et CMS, Grand collisionneur de hadrons (CERN)', 'ATLAS and CMS experiments, Large Hadron Collider (CERN)'),
    what: t(
      "Des milliers de physiciens observent une particule prédite près de cinquante ans plus tôt : le boson de Higgs.",
      'Thousands of physicists observe a particle predicted almost fifty years earlier: the Higgs boson.',
    ),
    how: t(
      "Le plus grand accélérateur du monde fait se percuter des protons. Des détecteurs géants cherchent, parmi des milliards de collisions, les rares traces laissées par cette particule.",
      "The world's largest accelerator smashes protons together. Giant detectors search billions of collisions for the rare traces left by this particle.",
    ),
    why: t(
      "Elle confirme le mécanisme qui donne leur masse aux particules élémentaires. Prix Nobel de physique 2013 pour François Englert et Peter Higgs.",
      'It confirms the mechanism that gives elementary particles their mass. Nobel Prize in Physics 2013 for François Englert and Peter Higgs.',
    ),
    impact: t(
      "Aucun objet du quotidien ne vient directement de cette découverte, mais elle montre ce que des scientifiques de nombreux pays accomplissent ensemble.",
      'No everyday object comes directly from this discovery, but it shows what scientists from many countries achieve together.',
    ),
    limits: t(
      'Coût très élevé des grands instruments ; beaucoup de questions restent ouvertes, comme la nature de la matière noire.',
      'Very high cost of large instruments; many questions remain open, such as the nature of dark matter.',
    ),
    question: t(
      'À quoi sert une découverte qui ne change rien à notre quotidien ?',
      'What is the point of a discovery that changes nothing in our daily lives?',
    ),
    sources: [S.cernHiggs, S.atlas, S.nobelPhys2013],
  },
  {
    id: 'gravitational-waves', era: 'past', year: 2015, theme: 'universe', icon: 'AudioWaveform', art: 'core',
    title: t('Les ondes gravitationnelles', 'Gravitational waves'),
    date: t('Détectées le 14 septembre 2015, annoncées en février 2016', 'Detected on 14 September 2015, announced in February 2016'),
    by: t('Collaborations LIGO et Virgo', 'LIGO and Virgo collaborations'),
    what: t(
      "Pour la première fois, on capte directement des « vibrations » de l'espace-temps, produites par la fusion de deux trous noirs.",
      'For the first time, "vibrations" of space-time are picked up directly, produced by two black holes merging.',
    ),
    how: t(
      "Deux détecteurs aux États-Unis envoient des lasers dans des bras de 4 km. Une onde qui passe change leur longueur d'une quantité infime, mesurée par interférence.",
      'Two detectors in the United States send lasers down 4 km arms. A passing wave changes their length by a tiny amount, measured by interference.',
    ),
    why: t(
      "Elle confirme une prédiction d'Einstein (1916) et ouvre une nouvelle façon « d'écouter » l'Univers. Prix Nobel de physique 2017.",
      'It confirms a prediction by Einstein (1916) and opens a new way to "listen" to the Universe. Nobel Prize in Physics 2017.',
    ),
    impact: t(
      "Les astronomes étudient désormais des collisions de trous noirs et d'étoiles à neutrons invisibles aux télescopes classiques.",
      'Astronomers now study collisions of black holes and neutron stars that ordinary telescopes cannot see.',
    ),
    limits: t(
      'Des instruments extrêmement sensibles, peu nombreux dans le monde, et perturbés par les moindres vibrations terrestres.',
      'Extremely sensitive instruments, few in the world, disturbed by the smallest vibrations on Earth.',
    ),
    question: t(
      'Combien de choses existent sans que nous ayons encore les moyens de les percevoir ?',
      'How many things exist that we still lack the means to perceive?',
    ),
    sources: [S.ligo, S.nobelPhys2017],
  },
  {
    id: 'black-hole-image', era: 'past', year: 2019, theme: 'universe', icon: 'Aperture', art: 'blackhole',
    title: t("La première image d'un trou noir", 'The first image of a black hole'),
    date: t('Publiée le 10 avril 2019', 'Released on 10 April 2019'),
    by: t('Collaboration Event Horizon Telescope (huit radiotélescopes dans le monde)', 'Event Horizon Telescope collaboration (eight radio telescopes worldwide)'),
    what: t(
      "On voit pour la première fois l'ombre d'un trou noir : celui du centre de la galaxie M87, à 55 millions d'années-lumière, 6,5 milliards de fois plus massif que le Soleil.",
      'For the first time we see the shadow of a black hole: the one at the centre of galaxy M87, 55 million light-years away, 6.5 billion times the mass of the Sun.',
    ),
    how: t(
      "Des radiotélescopes répartis sur plusieurs continents observent en même temps. Combinés, ils forment un télescope virtuel de la taille de la Terre.",
      'Radio telescopes spread across several continents observe at the same moment. Combined, they form a virtual telescope the size of the Earth.',
    ),
    why: t(
      "Les trous noirs étaient connus par leurs effets ; cette image montre directement leur silhouette, comme le prévoyait la relativité générale.",
      'Black holes were known through their effects; this image shows their silhouette directly, as general relativity predicted.',
    ),
    impact: t(
      "L'image a fait le tour du monde et rendu l'astrophysique visible pour un très large public.",
      'The image went around the world and made astrophysics visible to a very wide public.',
    ),
    limits: t(
      "L'image reste floue et demande un énorme travail de calcul ; les observations dépendent de la météo sur chaque site.",
      'The image is still blurry and requires huge computing work; observations depend on the weather at each site.',
    ),
    question: t(
      'Une image peut-elle changer notre façon de croire à quelque chose ?',
      'Can an image change the way we believe in something?',
    ),
    sources: [S.esoEht, S.eht],
  },
  {
    id: 'ingenuity', era: 'past', year: 2021, theme: 'universe', icon: 'Drone', art: 'rover',
    title: t('Ingenuity, premier vol sur Mars', 'Ingenuity, the first flight on Mars'),
    date: t('19 avril 2021', '19 April 2021'),
    by: t('NASA — Jet Propulsion Laboratory', 'NASA — Jet Propulsion Laboratory'),
    what: t(
      "Un petit hélicoptère réussit le premier vol motorisé et contrôlé d'un aéronef sur une autre planète.",
      'A small helicopter makes the first powered, controlled flight of an aircraft on another planet.',
    ),
    how: t(
      "Ses pales tournent très vite pour s'appuyer sur un air martien très peu dense. Il vole seul, car les ordres mettent plusieurs minutes à arriver de la Terre.",
      'Its blades spin very fast to push against the very thin Martian air. It flies on its own, because commands take minutes to arrive from Earth.',
    ),
    why: t(
      "Il prouve qu'on peut voler sur Mars : de futurs engins pourront repérer le terrain pour les robots et les humains.",
      'It proves that flight on Mars is possible: future craft could scout the terrain for robots and humans.',
    ),
    impact: t(
      "Prévu comme une simple démonstration, Ingenuity a effectué bien plus de vols qu'annoncé et a guidé le rover Perseverance.",
      'Planned as a simple demonstration, Ingenuity made far more flights than announced and helped guide the Perseverance rover.',
    ),
    limits: t(
      'Un appareil expérimental et fragile, sensible à la poussière et au froid.',
      'An experimental, fragile machine, sensitive to dust and cold.',
    ),
    question: t(
      "Qu'est-ce qui nous pousse à tenter ce qui semble impossible ?",
      'What drives us to attempt what seems impossible?',
    ),
    sources: [S.jplIngenuity],
  },
  {
    id: 'webb', era: 'past', year: 2021, theme: 'universe', icon: 'Telescope', art: 'mirror',
    title: t('Le télescope spatial James-Webb', 'The James Webb Space Telescope'),
    date: t('Lancé le 25 décembre 2021', 'Launched on 25 December 2021'),
    by: t('NASA, avec les agences spatiales européenne (ESA) et canadienne (CSA)', 'NASA, with the European (ESA) and Canadian (CSA) space agencies'),
    what: t(
      "Le plus grand télescope jamais envoyé dans l'espace observe l'Univers dans l'infrarouge, une lumière invisible à nos yeux.",
      'The largest telescope ever sent into space observes the Universe in infrared, a light invisible to our eyes.',
    ),
    how: t(
      "Un miroir doré fait de 18 segments se déplie dans l'espace, protégé du Soleil par un grand pare-soleil, à 1,5 million de km de la Terre.",
      'A gold mirror made of 18 segments unfolds in space, shielded from the Sun by a large sunshield, 1.5 million km from Earth.',
    ),
    why: t(
      "Il voit des galaxies très lointaines, donc très anciennes, et analyse l'atmosphère de planètes autour d'autres étoiles.",
      'It sees very distant, and therefore very ancient, galaxies and analyses the atmospheres of planets around other stars.',
    ),
    impact: t(
      'Ses images, diffusées librement, sont utilisées par des chercheurs du monde entier et dans les écoles.',
      'Its images, freely released, are used by researchers worldwide and in schools.',
    ),
    limits: t(
      'Un projet très coûteux, avec de longs retards ; trop loin pour être réparé par des astronautes.',
      'A very costly project with long delays; too far away to be repaired by astronauts.',
    ),
    question: t(
      "Pourquoi avons-nous besoin de regarder si loin dans le passé de l'Univers ?",
      'Why do we need to look so far back into the Universe’s past?',
    ),
    sources: [S.nasaWebb],
  },
  {
    id: 'dart', era: 'past', year: 2022, theme: 'universe', icon: 'Orbit', art: 'comet',
    title: t('DART dévie un astéroïde', 'DART deflects an asteroid'),
    date: t('Impact le 26 septembre 2022', 'Impact on 26 September 2022'),
    by: t('NASA', 'NASA'),
    what: t(
      "Une sonde percute volontairement le petit astéroïde Dimorphos pour tester s'il est possible de modifier sa trajectoire. Le test réussit.",
      'A spacecraft deliberately crashes into the small asteroid Dimorphos to test whether its path can be changed. The test succeeds.',
    ),
    how: t(
      "La sonde se guide seule jusqu'à la cible et la frappe à grande vitesse. Des télescopes au sol mesurent ensuite le changement de son orbite autour de l'astéroïde Didymos.",
      'The spacecraft steers itself to the target and strikes it at high speed. Ground telescopes then measure the change in its orbit around the asteroid Didymos.',
    ),
    why: t(
      "C'est le premier essai réel de défense planétaire : la preuve qu'on pourrait, avec assez d'avance, détourner un astéroïde dangereux.",
      'It is the first real test of planetary defence: proof that, with enough warning, a dangerous asteroid could be deflected.',
    ),
    impact: t(
      "Aucun astéroïde connu ne menace la Terre pour au moins le siècle prochain, mais l'humanité dispose désormais d'une méthode testée.",
      'No known asteroid threatens Earth for at least the next century, but humanity now has a tested method.',
    ),
    limits: t(
      "Il faut d'abord repérer les objets dangereux, des années à l'avance ; un seul test a été mené.",
      'Dangerous objects must first be spotted years in advance; only one test has been carried out.',
    ),
    question: t(
      "Comment se protéger ensemble d'un danger qui menace toute l'humanité ?",
      'How do we protect ourselves together from a danger that threatens all of humanity?',
    ),
    sources: [S.nasaDart, S.daly],
  },
  {
    id: 'chandrayaan-3', era: 'past', year: 2023, theme: 'universe', icon: 'Moon', art: 'lander',
    title: t("Chandrayaan-3 près du pôle Sud de la Lune", 'Chandrayaan-3 near the Moon’s south pole'),
    date: t('Alunissage le 23 août 2023', 'Moon landing on 23 August 2023'),
    by: t("ISRO, l'agence spatiale indienne", 'ISRO, the Indian Space Research Organisation'),
    what: t(
      "L'Inde pose en douceur un atterrisseur et un petit robot près du pôle Sud de la Lune.",
      'India softly lands a lander and a small rover near the south pole of the Moon.',
    ),
    how: t(
      "L'atterrisseur Vikram se pose seul ; le robot Pragyan en descend pour explorer. Leurs instruments mesurent la température du sol et l'activité sismique.",
      'The Vikram lander sets down on its own; the Pragyan rover rolls off to explore. Their instruments measure soil temperature and seismic activity.',
    ),
    why: t(
      "Le pôle Sud lunaire pourrait abriter de la glace d'eau, une ressource précieuse pour de futurs explorateurs.",
      "The lunar south pole may hold water ice, a precious resource for future explorers.",
    ),
    impact: t(
      "La mission montre qu'une agence au budget modeste peut réussir un exploit spatial, et inspire une génération d'élèves en Inde et ailleurs.",
      'The mission shows that an agency with a modest budget can achieve a space feat, and it inspires a generation of pupils in India and beyond.',
    ),
    limits: t(
      "Fonctionnant à l'énergie solaire, les engins n'étaient prévus que pour une journée lunaire (environ deux semaines terrestres).",
      'Running on solar power, the craft were designed for just one lunar day (about two Earth weeks).',
    ),
    question: t(
      "L'exploration de l'espace doit-elle rester l'affaire de quelques pays ?",
      'Should space exploration remain the business of a few countries?',
    ),
    sources: [S.isroCh3, S.isroCh3Details],
  },
  {
    id: 'artemis-ii', era: 'present', year: 2026, theme: 'universe', icon: 'Rocket', art: 'orion',
    title: t('Artemis II : des humains autour de la Lune', 'Artemis II: humans around the Moon'),
    date: t(
      'Mission accomplie : lancement le 1ᵉʳ avril 2026, retour sur Terre le 10 avril 2026',
      'Mission completed: launched 1 April 2026, back on Earth 10 April 2026',
    ),
    by: t('NASA avec l’Agence spatiale canadienne', 'NASA with the Canadian Space Agency'),
    what: t(
      "Quatre astronautes — Reid Wiseman, Victor Glover, Christina Koch (NASA) et Jeremy Hansen (Agence spatiale canadienne) — ont fait le tour de la Lune et sont revenus sur Terre le 10 avril 2026 : les premiers humains à voyager jusqu’à la Lune depuis plus d’un demi-siècle.",
      'Four astronauts — Reid Wiseman, Victor Glover, Christina Koch (NASA) and Jeremy Hansen (Canadian Space Agency) — flew around the Moon and returned to Earth on 10 April 2026: the first humans to travel to the Moon in more than half a century.',
    ),
    how: t(
      "La fusée SLS a lancé la capsule Orion depuis le centre spatial Kennedy (Floride) le 1ᵉʳ avril. Orion a survolé la Lune le 6 avril, puis a amerri dans l’océan Pacifique, au large de San Diego, après un voyage de près de dix jours.",
      'The SLS rocket launched the Orion capsule from Kennedy Space Center (Florida) on 1 April. Orion flew past the Moon on 6 April, then splashed down in the Pacific Ocean off San Diego after a journey of nearly ten days.',
    ),
    why: t(
      "Premier vol habité de la fusée SLS et d’Orion : l’équipage a testé les systèmes de survie et piloté le vaisseau à la main, pour préparer le retour d’astronautes à la surface de la Lune avec Artemis III et les missions suivantes.",
      'The first crewed flight of the SLS rocket and Orion: the crew tested the life-support systems and flew the spacecraft by hand, preparing for astronauts to return to the lunar surface with Artemis III and later missions.',
    ),
    impact: t(
      "Un record : à 252 756 milles (environ 406 770 km) de la Terre, l’équipage est allé plus loin qu’aucun humain avant lui, battant le record d’Apollo 13 (1970). Les astronautes ont rapporté plus de 7 000 images de la Lune.",
      'A record: 252,756 miles (about 406,770 km) from Earth, the crew went farther than any humans before them, beating the Apollo 13 record (1970). The astronauts brought back more than 7,000 images of the Moon.',
    ),
    limits: t(
      "C’était un vol d’essai : personne ne s’est posé sur la Lune, l’alunissage est prévu pour les missions suivantes. Selon la NASA, l’équipage a accepté un risque important en volant le premier sur ce vaisseau.",
      'It was a test flight: nobody landed on the Moon; landing is planned for later missions. According to NASA, the crew accepted significant risk by being the first to fly this spacecraft.',
    ),
    question: t(
      'Retourner sur la Lune : pour quoi faire, et pour qui ?',
      'Going back to the Moon: what for, and for whom?',
    ),
    sources: [S.nasaArtemis2Return, S.nasaArtemis],
  },
  // ─────────────────────────── Planète & énergie ───────────────────────────
  {
    id: 'perovskite', era: 'past', year: 2009, theme: 'planet', icon: 'SolarPanel', art: 'solarplane',
    title: t('Les cellules solaires pérovskites', 'Perovskite solar cells'),
    date: t('Publié en 2009', 'Published in 2009'),
    by: t('Akihiro Kojima, Tsutomu Miyasaka et leurs collègues (Japon)', 'Akihiro Kojima, Tsutomu Miyasaka and colleagues (Japan)'),
    what: t(
      "Une équipe japonaise utilise pour la première fois des cristaux de « pérovskite » pour capter la lumière dans une cellule solaire.",
      'A Japanese team uses "perovskite" crystals to capture light in a solar cell for the first time.',
    ),
    how: t(
      "Une couche très fine de ce matériau absorbe la lumière et libère des électrons. Elle peut être fabriquée à basse température, comme une encre.",
      'A very thin layer of this material absorbs light and releases electrons. It can be made at low temperature, like an ink.',
    ),
    why: t(
      "Ces cellules pourraient devenir plus légères et moins chères que le silicium ; leur rendement a progressé très vite dans les laboratoires.",
      'These cells could become lighter and cheaper than silicon; their efficiency has risen very quickly in laboratories.',
    ),
    impact: t(
      "Des milliers d'équipes dans le monde travaillent sur ce matériau, souvent combiné au silicium pour capter davantage de lumière.",
      'Thousands of teams worldwide work on this material, often combined with silicon to capture more light.',
    ),
    limits: t(
      "Le premier rendement était faible, et ces cellules s'abîment encore vite à l'humidité et à la chaleur ; certaines contiennent du plomb.",
      'The first efficiency was low, and these cells still degrade quickly with humidity and heat; some contain lead.',
    ),
    question: t(
      "Comment rendre l'énergie du Soleil accessible à tous, partout ?",
      "How can we make the Sun's energy available to everyone, everywhere?",
    ),
    sources: [S.kojima],
  },
  {
    id: 'paris-agreement', era: 'past', year: 2015, theme: 'planet', icon: 'Globe', art: 'globe',
    title: t("L'Accord de Paris sur le climat", 'The Paris Agreement on climate'),
    date: t('Adopté le 12 décembre 2015, en vigueur le 4 novembre 2016', 'Adopted on 12 December 2015, in force on 4 November 2016'),
    by: t('Les Parties à la Convention climat des Nations unies (COP21)', 'The Parties to the UN climate convention (COP21)'),
    what: t(
      "Presque tous les pays du monde s'engagent ensemble à limiter le réchauffement nettement sous 2 °C, en visant 1,5 °C.",
      'Almost every country in the world commits together to keeping warming well below 2 °C, aiming for 1.5 °C.',
    ),
    how: t(
      "Chaque pays présente son propre plan de réduction des émissions, le revoit à la hausse tous les cinq ans et rend compte de ses progrès.",
      'Each country submits its own plan to cut emissions, raises its ambition every five years and reports on its progress.',
    ),
    why: t(
      "Un problème mondial reçoit pour la première fois une réponse quasi universelle.",
      'For the first time, a global problem receives an almost universal response.',
    ),
    impact: t(
      "L'accord sert de cadre aux politiques climatiques nationales et aux investissements dans les énergies renouvelables.",
      'The agreement frames national climate policies and investment in renewable energy.',
    ),
    limits: t(
      "Les engagements actuels des pays ne suffisent pas encore pour atteindre l'objectif, et l'accord ne prévoit pas de sanction.",
      "Countries' current pledges are not yet enough to reach the goal, and the agreement has no penalties.",
    ),
    question: t(
      'Comment des pays aux intérêts différents peuvent-ils décider ensemble pour la planète ?',
      'How can countries with different interests decide together for the planet?',
    ),
    sources: [S.unfccc],
  },
  {
    id: 'fusion-ignition', era: 'past', year: 2022, theme: 'planet', icon: 'Sun', art: 'fusion',
    title: t("L'ignition de la fusion nucléaire", 'Nuclear fusion ignition'),
    date: t('Expérience du 5 décembre 2022', 'Experiment of 5 December 2022'),
    by: t('National Ignition Facility, Lawrence Livermore National Laboratory (États-Unis)', 'National Ignition Facility, Lawrence Livermore National Laboratory (United States)'),
    what: t(
      "Pour la première fois, une réaction de fusion produit plus d'énergie que celle apportée à sa cible : 3,15 mégajoules obtenus pour 2,05 mégajoules envoyés.",
      'For the first time, a fusion reaction produces more energy than was delivered to its target: 3.15 megajoules out for 2.05 megajoules in.',
    ),
    how: t(
      "Des lasers très puissants compriment une minuscule capsule d'hydrogène ; ses noyaux fusionnent, comme au cœur du Soleil.",
      'Very powerful lasers compress a tiny capsule of hydrogen; its nuclei fuse, as in the heart of the Sun.',
    ),
    why: t(
      "C'est la preuve scientifique qu'une énergie de fusion est possible : abondante et sans émission de CO₂.",
      'It is the scientific proof that fusion energy is possible: abundant and free of CO₂ emissions.',
    ),
    impact: t(
      "Aucune électricité n'est encore produite : selon le ministère américain de l'Énergie, beaucoup de progrès restent nécessaires avant d'alimenter des maisons.",
      'No electricity is produced yet: according to the US Department of Energy, much progress is still needed before it can power homes.',
    ),
    limits: t(
      "Les lasers consomment bien plus d'électricité que la réaction n'en produit ; une centrale demanderait des tirs très rapides et des matériaux très résistants.",
      'The lasers use far more electricity than the reaction produces; a power plant would need very rapid shots and very tough materials.',
    ),
    question: t(
      "Faut-il investir aujourd'hui dans une énergie qui ne servira peut-être que dans plusieurs décennies ?",
      'Should we invest today in an energy that may only be useful in several decades?',
    ),
    sources: [S.doeIgnition, S.nifPrl],
  },

  // ═══════════════════ 2027–2046 : scénarios imaginés ═══════════════════
  {
    id: 'speech-translation', era: 'future', year: 2031, theme: 'digital', icon: 'Languages', art: 'earbud', maturity: 4,
    title: t('Se comprendre dans toutes les langues', 'Understanding each other in every language'),
    date: t('Scénario imaginé pour 2031', 'Scenario imagined for 2031'),
    by: t('Scénario du musée', 'Museum scenario'),
    what: t(
      "Nous imaginons qu'en 2031, un petit écouteur traduit la parole presque instantanément, y compris dans des langues peu présentes sur internet.",
      'We imagine that by 2031, a small earpiece translates speech almost instantly, including languages that are rare on the internet.',
    ),
    how: t(
      "Un modèle de traduction de la parole fonctionnerait directement sur l'appareil, sans connexion, en gardant la voix et le ton de la personne.",
      "A speech-translation model would run directly on the device, offline, keeping the speaker's voice and tone.",
    ),
    basis: t(
      "En 2025, une équipe de recherche a publié dans Nature un système qui traduit la parole et le texte pour une centaine de langues.",
      'In 2025, a research team published in Nature a system that translates speech and text for about a hundred languages.',
    ),
    why: t(
      "Soins, école, démarches : ne plus être exclu parce qu'on ne parle pas la langue du pays.",
      "Healthcare, school, paperwork: no longer being excluded for not speaking the country's language.",
    ),
    impact: t(
      'Des migrants, des voyageurs ou des personnes sourdes (avec sous-titres) pourraient échanger plus facilement.',
      'Migrants, travellers or deaf people (with captions) could communicate more easily.',
    ),
    limits: t(
      "Erreurs de sens, langues orales sans données, risque d'apprendre moins les langues des autres, et respect de la vie privée.",
      "Errors in meaning, oral languages without data, the risk of learning others' languages less, and privacy.",
    ),
    question: t(
      "Si une machine traduit tout, aurons-nous encore envie d'apprendre la langue de l'autre ?",
      "If a machine translates everything, will we still want to learn each other's language?",
    ),
    sources: [S.seamless],
  },
  {
    id: 'cancer-blood-test', era: 'future', year: 2032, theme: 'health', icon: 'TestTube', art: 'dnaarchive', maturity: 3,
    title: t('Dépister les cancers par une prise de sang', 'Screening for cancers with a blood test'),
    date: t('Scénario imaginé pour 2032', 'Scenario imagined for 2032'),
    by: t('Scénario du musée', 'Museum scenario'),
    what: t(
      "Nous imaginons qu'en 2032, une simple prise de sang annuelle chez le médecin repère tôt de nombreux cancers.",
      "We imagine that by 2032, a simple yearly blood test at the doctor's picks up many cancers early.",
    ),
    how: t(
      "Les tumeurs libèrent dans le sang de petits fragments d'ADN portant des marques chimiques particulières ; un logiciel les reconnaît et indique l'organe probablement touché.",
      'Tumours release small fragments of DNA with particular chemical marks into the blood; software recognises them and points to the organ likely affected.',
    ),
    basis: t(
      "Un test de ce type a déjà été évalué en 2021 sur plusieurs milliers de personnes : il détecte des signaux de plus de 50 types de cancer, mais rate encore de nombreux cancers débutants.",
      'A test of this kind was evaluated in 2021 on several thousand people: it detects signals from more than 50 cancer types, but still misses many early cancers.',
    ),
    why: t(
      'Un cancer découvert tôt se soigne en général plus facilement.',
      'A cancer found early is usually easier to treat.',
    ),
    impact: t(
      'Moins de diagnostics tardifs, notamment pour des cancers sans dépistage aujourd’hui.',
      'Fewer late diagnoses, especially for cancers with no screening today.',
    ),
    limits: t(
      "Fausses alertes et angoisse, cancers manqués, coût, et il reste à prouver que ce dépistage réduit vraiment la mortalité.",
      'False alarms and anxiety, missed cancers, cost, and it remains to be proven that this screening really reduces deaths.',
    ),
    question: t(
      'Voudriez-vous savoir très tôt qu’une maladie se prépare, même sans certitude ?',
      'Would you want to know very early that an illness may be coming, even without certainty?',
    ),
    sources: [S.klein],
  },
  {
    id: 'air-water', era: 'future', year: 2034, theme: 'planet', icon: 'CloudRain', art: 'desal', maturity: 3,
    title: t("De l'eau potable tirée de l'air", 'Drinking water drawn from the air'),
    date: t('Scénario imaginé pour 2034', 'Scenario imagined for 2034'),
    by: t('Scénario du musée', 'Museum scenario'),
    what: t(
      "Nous imaginons qu'en 2034, des capteurs posés sur les toits des écoles des régions sèches fournissent chaque jour de l'eau potable, sans électricité.",
      'We imagine that by 2034, collectors on school roofs in dry regions provide drinking water every day, without electricity.',
    ),
    how: t(
      "Un matériau poreux capte l'humidité de l'air la nuit ; le jour, la chaleur du Soleil la libère et l'eau est recueillie.",
      "A porous material traps moisture from the air at night; in the daytime, the Sun's heat releases it and the water is collected.",
    ),
    basis: t(
      "En 2017, des chercheurs ont obtenu 2,8 litres d'eau par kilogramme de matériau et par jour avec un air très sec, grâce à la seule lumière du Soleil. Ces matériaux (les MOF) ont reçu le prix Nobel de chimie 2025.",
      'In 2017, researchers obtained 2.8 litres of water per kilogram of material per day in very dry air, using sunlight alone. These materials (MOFs) received the 2025 Nobel Prize in Chemistry.',
    ),
    why: t(
      "Des centaines de millions de personnes manquent d'eau potable sûre, souvent loin de tout réseau.",
      'Hundreds of millions of people lack safe drinking water, often far from any network.',
    ),
    impact: t(
      "Moins de kilomètres parcourus pour chercher de l'eau, souvent par des enfants et des femmes.",
      'Fewer kilometres walked to fetch water, a task often done by children and women.',
    ),
    limits: t(
      "Quantités encore faibles, coût des matériaux, entretien et durabilité à prouver sur des années.",
      'Still small quantities, material costs, maintenance and durability to be proven over years.',
    ),
    question: t(
      "L'eau potable devrait-elle être un droit garanti à chaque être humain ?",
      'Should drinking water be a guaranteed right for every human being?',
    ),
    sources: [S.kimMof, S.nobelChem2025],
  },
  {
    id: 'plastic-enzymes', era: 'future', year: 2038, theme: 'planet', icon: 'Recycle', art: 'coral', maturity: 3,
    title: t('Des enzymes qui recyclent le plastique', 'Enzymes that recycle plastic'),
    date: t('Scénario imaginé pour 2038', 'Scenario imagined for 2038'),
    by: t('Scénario du musée', 'Museum scenario'),
    what: t(
      "Nous imaginons qu'en 2038, chaque grande ville possède une usine où des enzymes décomposent les bouteilles en plastique pour en refaire des neuves, à l'infini.",
      'We imagine that by 2038, every large city has a plant where enzymes break plastic bottles down to make new ones, again and again.',
    ),
    how: t(
      "Des enzymes — des protéines qui accélèrent les réactions chimiques — découpent le plastique PET en ses briques de base, qui servent à fabriquer un plastique neuf.",
      'Enzymes — proteins that speed up chemical reactions — cut PET plastic into its basic building blocks, which are used to make new plastic.',
    ),
    basis: t(
      "En 2016, une bactérie capable de dégrader le plastique PET a été découverte au Japon ; en 2020, une enzyme améliorée a permis de recycler des bouteilles en laboratoire.",
      'In 2016, a bacterium able to break down PET plastic was discovered in Japan; in 2020, an improved enzyme made it possible to recycle bottles in the lab.',
    ),
    why: t(
      "Le plastique s'accumule dans la nature ; le recycler vraiment éviterait d'en produire du nouveau à partir du pétrole.",
      'Plastic piles up in nature; truly recycling it would avoid making new plastic from oil.',
    ),
    impact: t(
      "Moins de déchets plastiques dans les rivières et les océans.",
      'Less plastic waste in rivers and oceans.',
    ),
    limits: t(
      "Ne fonctionne que pour certains plastiques, demande un tri et de l'énergie ; recycler ne remplace pas le fait d'en utiliser moins.",
      'Works only for some plastics, needs sorting and energy; recycling does not replace using less.',
    ),
    question: t(
      'Une solution technique peut-elle nous dispenser de changer nos habitudes ?',
      'Can a technical fix spare us from changing our habits?',
    ),
    sources: [S.yoshida, S.tournier],
  },
  {
    id: 'moon-station', era: 'future', year: 2040, theme: 'universe', icon: 'Satellite', art: 'moonbase', maturity: 3,
    title: t('Une station de recherche au pôle Sud lunaire', 'A research station at the lunar south pole'),
    date: t('Scénario imaginé pour 2040', 'Scenario imagined for 2040'),
    by: t('Scénario du musée', 'Museum scenario'),
    what: t(
      "Nous imaginons qu'en 2040, des scientifiques de plusieurs pays vivent quelques semaines dans une station près du pôle Sud de la Lune.",
      'We imagine that by 2040, scientists from several countries live for a few weeks in a station near the Moon’s south pole.',
    ),
    how: t(
      "La station utiliserait l'énergie solaire et la glace des cratères pour produire de l'eau et de l'oxygène.",
      'The station would use solar power and ice from craters to produce water and oxygen.',
    ),
    basis: t(
      "En 2009, la mission LCROSS a détecté de l'eau dans un cratère du pôle Sud ; Chandrayaan-3 s'y est posé en 2023 et Artemis II a ramené des humains autour de la Lune en 2026.",
      'In 2009 the LCROSS mission detected water in a south-pole crater; Chandrayaan-3 landed there in 2023 and Artemis II took humans back around the Moon in 2026.',
    ),
    why: t(
      'Étudier la Lune, tester la vie loin de la Terre et préparer de plus longs voyages.',
      'To study the Moon, test living far from Earth and prepare for longer journeys.',
    ),
    impact: t(
      "Des technologies de recyclage de l'eau et de l'air utiles aussi sur Terre.",
      'Water and air recycling technologies that are useful on Earth too.',
    ),
    limits: t(
      "Coût énorme, radiations, poussière lunaire, et questions de droit : à qui appartiennent les ressources de la Lune ?",
      'Huge cost, radiation, lunar dust, and legal questions: who owns the Moon’s resources?',
    ),
    question: t(
      "La Lune doit-elle rester un bien commun de l'humanité ?",
      'Should the Moon remain a common good of humanity?',
    ),
    sources: [S.lcross, S.nasaArtemis, S.isroCh3],
  },
  {
    id: 'bioprinted-kidney', era: 'future', year: 2041, theme: 'health', icon: 'Printer', art: 'organ', maturity: 2,
    title: t('Un rein imprimé en 3D', 'A 3D-printed kidney'),
    date: t('Scénario imaginé pour 2041', 'Scenario imagined for 2041'),
    by: t('Scénario du musée', 'Museum scenario'),
    what: t(
      "Nous imaginons qu'en 2041, un premier rein fabriqué avec les cellules du patient est greffé, sans attente d'un donneur ni rejet.",
      "We imagine that by 2041, a first kidney made from the patient's own cells is transplanted, with no wait for a donor and no rejection.",
    ),
    how: t(
      "Une imprimante dépose couche par couche des cellules vivantes et creuse de fins canaux pour que le sang irrigue le tissu.",
      'A printer lays down living cells layer by layer and leaves fine channels so blood can feed the tissue.',
    ),
    basis: t(
      "En 2019, des chercheurs ont fabriqué des tissus humains denses traversés de canaux où l'on peut faire circuler un liquide : une étape, encore loin d'un organe complet.",
      'In 2019, researchers made dense human tissue crossed by channels through which fluid can flow: a step that is still far from a complete organ.',
    ),
    why: t(
      "De nombreux malades attendent des années une greffe, faute de donneurs.",
      'Many patients wait years for a transplant because there are not enough donors.',
    ),
    impact: t(
      'Moins de dialyse, plus de vies sauvées.',
      'Less dialysis, more lives saved.',
    ),
    limits: t(
      "Un rein est extrêmement complexe ; il faudra des décennies d'essais, et le coût pourrait réserver la technique à quelques-uns.",
      'A kidney is extremely complex; decades of trials will be needed, and the cost could restrict the technique to a few.',
    ),
    question: t(
      "Si l'on pouvait fabriquer des organes, que deviendrait le don d'organes ?",
      'If we could manufacture organs, what would become of organ donation?',
    ),
    sources: [S.skylarScott],
  },
  {
    id: 'thought-to-text', era: 'future', year: 2042, theme: 'digital', icon: 'Brain', art: 'brain', maturity: 2,
    title: t('Écrire par la pensée, sans implant', 'Writing by thought, without an implant'),
    date: t('Scénario imaginé pour 2042', 'Scenario imagined for 2042'),
    by: t('Scénario du musée', 'Museum scenario'),
    what: t(
      "Nous imaginons qu'en 2042, une personne qui ne peut plus parler compose des phrases par la pensée, avec un casque léger.",
      'We imagine that by 2042, a person who can no longer speak composes sentences by thought, using a light headset.',
    ),
    how: t(
      "Le casque mesurerait l'activité du cerveau de l'extérieur ; un modèle de langage en déduirait le sens de ce que la personne veut dire.",
      "The headset would measure brain activity from outside the skull; a language model would infer the meaning of what the person wants to say.",
    ),
    basis: t(
      "En 2023, des chercheurs ont reconstruit le sens général de phrases à partir d'enregistrements non invasifs du cerveau (IRM). Le système ne fonctionnait qu'avec la coopération de la personne et un très gros appareil.",
      'In 2023, researchers reconstructed the general meaning of sentences from non-invasive brain recordings (MRI). The system only worked with the person’s cooperation and a very large machine.',
    ),
    why: t(
      "Redonner la parole aux personnes paralysées ou atteintes de maladies neurologiques.",
      'To give a voice back to people who are paralysed or have neurological diseases.',
    ),
    impact: t(
      "Communiquer avec ses proches et ses soignants sans chirurgie.",
      'Communicating with loved ones and carers without surgery.',
    ),
    limits: t(
      "Précision encore faible, appareils lourds, et une question essentielle : protéger nos pensées, la dernière part de vie privée.",
      'Accuracy still low, heavy equipment, and a key question: protecting our thoughts, the last part of our privacy.',
    ),
    question: t(
      'Qui devrait avoir le droit de lire dans nos pensées, même pour nous aider ?',
      'Who should have the right to read our thoughts, even to help us?',
    ),
    sources: [S.tang],
  },
  {
    id: 'fusion-plant', era: 'future', year: 2045, theme: 'planet', icon: 'Zap', art: 'tokamak', maturity: 2,
    title: t('Une centrale pilote à fusion', 'A pilot fusion power plant'),
    date: t('Scénario imaginé pour 2045', 'Scenario imagined for 2045'),
    by: t('Scénario du musée', 'Museum scenario'),
    what: t(
      "Nous imaginons qu'en 2045, une centrale pilote à fusion envoie pour la première fois de l'électricité sur le réseau, pendant plusieurs heures.",
      'We imagine that by 2045, a pilot fusion plant sends electricity to the grid for the first time, for several hours.',
    ),
    how: t(
      "Un gaz très chaud d'hydrogène serait confiné par de puissants aimants ; la chaleur de la fusion ferait tourner des turbines.",
      'Very hot hydrogen gas would be held by powerful magnets; the heat of fusion would spin turbines.',
    ),
    basis: t(
      "L'ignition a été obtenue en 2022 aux États-Unis avec des lasers, et le projet international ITER construit en France une grande machine de recherche à aimants.",
      'Ignition was achieved in 2022 in the United States with lasers, and the international ITER project is building a large magnet-based research machine in France.',
    ),
    why: t(
      "Une source d'électricité abondante, sans CO₂ et avec peu de déchets durables.",
      'An abundant source of electricity, without CO₂ and with little long-lived waste.',
    ),
    impact: t(
      "Si elle fonctionne, la fusion compléterait le solaire et l'éolien dans la seconde moitié du siècle.",
      'If it works, fusion would complement solar and wind in the second half of the century.',
    ),
    limits: t(
      "Aucune centrale n'a encore produit d'électricité ; les délais et les coûts des projets ont souvent dérapé. Le climat ne peut pas l'attendre.",
      'No plant has produced electricity yet; project timelines and costs have often slipped. The climate cannot wait for it.',
    ),
    question: t(
      "Faut-il miser sur une solution future ou agir d'abord avec ce que nous avons ?",
      'Should we bet on a future solution or act first with what we have?',
    ),
    sources: [S.doeIgnition, S.iter],
  },
];

/** The 60-second journey: one documented past, the present (2026), one imagined future. */
export const JOURNEY = ['chandrayaan-3', 'artemis-ii', 'moon-station'] as const;

export const BY_ID: Record<string, Exhibit> = Object.fromEntries(EXHIBITS.map((e) => [e.id, e]));
export const SORTED = [...EXHIBITS].sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
