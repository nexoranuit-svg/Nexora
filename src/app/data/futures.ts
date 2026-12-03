import type { L } from './types';

const t = (fr: string, ar: string, en: string): L => ({ fr, ar, en });

/* ─────────────────────────────────────────────────────────────────────────────
 * TWO FUTURES — ONE HUMANITY
 * For four scenarios, two hypothetical paths that start from the same fork.
 * Both are imagined; each path only develops what the scenario's own
 * "effect on people" and "limits" already say.
 * ──────────────────────────────────────────────────────────────────────────── */
export interface Path { title: L; text: L }
export interface Futures { id: string; fork: L; bright: Path; hard: Path; question: L }

export const FUTURES: Futures[] = [
  {
    id: 'cancer-blood-test',
    fork: t('La prise de sang existe. Qui y aura accès, et que fera-t-on des résultats incertains ?', 'تحليل الدم موجود. من سيحصل عليه، وماذا نفعل بالنتائج غير المؤكدة؟', 'The blood test exists. Who gets it, and what happens with uncertain results?'),
    bright: {
      title: t('Un dépistage partagé', 'فحص للجميع', 'Screening for all'),
      text: t(
        'Le test est remboursé et proposé à tous, avec un médecin pour expliquer chaque résultat. Davantage de cancers sont découverts tôt, y compris ceux qui n’avaient aucun dépistage.',
        'يُغطّى الفحص ويُقدَّم للجميع، مع طبيب يشرح كل نتيجة. تُكتشف سرطانات أكثر مبكرًا، بما فيها تلك التي لم يكن لها فحص.',
        'The test is reimbursed and offered to everyone, with a doctor to explain each result. More cancers are found early, including those that had no screening.',
      ),
    },
    hard: {
      title: t('Un test pour quelques-uns', 'فحص لقلة', 'A test for the few'),
      text: t(
        'Vendu cher, sans accompagnement, le test multiplie les fausses alertes et l’angoisse, laisse passer des cancers, et creuse l’écart entre ceux qui peuvent payer et les autres.',
        'يُباع غاليًا وبلا مرافقة، فتكثر الإنذارات الكاذبة والقلق، وتفلت سرطانات، وتتسع الهوة بين من يستطيع الدفع والآخرين.',
        'Sold at a high price with no support, the test multiplies false alarms and anxiety, misses cancers, and widens the gap between those who can pay and everyone else.',
      ),
    },
    question: t('Savoir plus tôt aide-t-il toujours, si l’on ne sait pas quoi faire de ce savoir ?', 'هل تساعد المعرفة المبكرة دائمًا إن لم نعرف ماذا نفعل بها؟', 'Does knowing earlier always help, if we do not know what to do with that knowledge?'),
  },
  {
    id: 'air-water',
    fork: t('Les capteurs fonctionnent. Seront-ils un bien commun ou un produit de luxe ?', 'اللواقط تعمل. هل ستكون ملكًا مشتركًا أم سلعة فاخرة؟', 'The collectors work. Will they be a common good or a luxury product?'),
    bright: {
      title: t('L’eau sur chaque toit d’école', 'الماء فوق كل مدرسة', 'Water on every school roof'),
      text: t(
        'Fabriqués localement et entretenus par les villages, les capteurs fournissent de l’eau potable chaque jour. Les enfants et les femmes parcourent moins de kilomètres pour aller la chercher.',
        'تُصنع اللواقط محليًا وتصونها القرى، فتوفّر ماءً صالحًا للشرب كل يوم، ويقطع الأطفال والنساء كيلومترات أقل لجلبه.',
        'Made locally and maintained by villages, the collectors provide drinking water every day. Children and women walk fewer kilometres to fetch it.',
      ),
    },
    hard: {
      title: t('Des machines à l’abandon', 'آلات مهجورة', 'Abandoned machines'),
      text: t(
        'Matériaux trop coûteux, pièces introuvables, entretien oublié : les capteurs produisent peu d’eau et cessent de fonctionner après quelques saisons.',
        'مواد مكلفة جدًا، وقطع غيار مفقودة، وصيانة منسية: تنتج اللواقط ماءً قليلًا وتتوقف بعد بضعة مواسم.',
        'Materials too costly, spare parts missing, maintenance forgotten: the collectors produce little water and stop working after a few seasons.',
      ),
    },
    question: t('Une invention suffit-elle, sans les personnes qui l’entretiennent ?', 'هل يكفي اختراع ما دون أناس يعتنون به؟', 'Is an invention enough without the people who maintain it?'),
  },
  {
    id: 'thought-to-text',
    fork: t('Le casque traduit la pensée en texte. Qui contrôle ces données ?', 'الخوذة تحوّل التفكير إلى نص. من يتحكم في هذه البيانات؟', 'The headset turns thought into text. Who controls this data?'),
    bright: {
      title: t('Une voix retrouvée', 'صوت مستعاد', 'A voice regained'),
      text: t(
        'Protégées par la loi comme des données de santé, les mesures restent chez le patient. Des personnes paralysées parlent à nouveau à leurs proches, sans chirurgie.',
        'تحمي القوانين القياسات كبيانات صحية فتبقى لدى المريض. ويعود أشخاص مشلولون إلى محادثة أقاربهم دون جراحة.',
        'Protected by law like health data, the measurements stay with the patient. Paralysed people talk to their loved ones again, without surgery.',
      ),
    },
    hard: {
      title: t('Des pensées exposées', 'أفكار مكشوفة', 'Exposed thoughts'),
      text: t(
        'Sans règles, l’activité du cerveau devient une donnée comme une autre, analysée et revendue. La dernière part de vie privée — nos pensées — n’est plus protégée.',
        'بلا قواعد، يصبح نشاط الدماغ بيانات كغيرها تُحلَّل وتُباع. ولا يعود آخر ما تبقّى من خصوصيتنا — أفكارنا — محميًا.',
        'Without rules, brain activity becomes data like any other, analysed and resold. The last part of our privacy — our thoughts — is no longer protected.',
      ),
    },
    question: t('Faut-il inventer un « droit à la vie privée mentale » avant la technologie elle-même ?', 'هل يجب أن نبتكر «حقًا في الخصوصية الذهنية» قبل التقنية نفسها؟', 'Should we create a “right to mental privacy” before the technology itself?'),
  },
  {
    id: 'moon-station',
    fork: t('La station est possible. Sera-t-elle partagée ou disputée ?', 'المحطة ممكنة. هل ستكون مشتركة أم موضع نزاع؟', 'The station is possible. Will it be shared or disputed?'),
    bright: {
      title: t('Un laboratoire commun', 'مختبر مشترك', 'A shared laboratory'),
      text: t(
        'Des scientifiques de plusieurs pays y travaillent ensemble ; les techniques de recyclage de l’eau et de l’air mises au point sur la Lune servent aussi sur Terre.',
        'يعمل فيها علماء من دول عدة معًا، وتُستخدم تقنيات تدوير الماء والهواء التي طُوّرت على القمر على الأرض أيضًا.',
        'Scientists from several countries work there together; water and air recycling techniques developed on the Moon are also used on Earth.',
      ),
    },
    hard: {
      title: t('Une course aux ressources', 'سباق على الموارد', 'A race for resources'),
      text: t(
        'Coûts énormes, radiations, poussière : seuls quelques pays tiennent. Faute de règles claires, la glace des cratères devient un objet de rivalité.',
        'تكاليف هائلة وإشعاعات وغبار: لا تصمد سوى دول قليلة. ومع غياب قواعد واضحة، يصبح جليد الفوهات موضع تنافس.',
        'Huge costs, radiation, dust: only a few countries keep up. Without clear rules, the ice in the craters becomes a source of rivalry.',
      ),
    },
    question: t('Qui décide de ce que l’humanité fait de la Lune ?', 'من يقرّر ما تفعله البشرية بالقمر؟', 'Who decides what humanity does with the Moon?'),
  },
];
export const FUTURES_OF: Record<string, Futures> = Object.fromEntries(FUTURES.map((f) => [f.id, f]));
