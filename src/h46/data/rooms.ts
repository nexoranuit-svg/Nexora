import type { Room } from './types';

export const ROOMS: Room[] = [
  {
    id: 'tech', n: 1, icon: 'chip', hue: '#7fb8ff',
    name: { fr: 'Salle de la Technologie et de l’Intelligence artificielle', en: 'Hall of Technology and Artificial Intelligence', ar: 'قاعة التكنولوجيا والذكاء الاصطناعي' },
    intro: {
      fr: 'Des machines qui jouent, lisent et conversent : vingt ans pendant lesquels le calcul a appris à apprendre.',
      en: 'Machines that play, read and converse: twenty years in which computing learned how to learn.',
      ar: 'آلات تلعب وتقرأ وتتحاور: عشرون عامًا تعلّمت فيها الحوسبة كيف تتعلّم.',
    },
  },
  {
    id: 'health', n: 2, icon: 'dna', hue: '#6fe0c2',
    name: { fr: 'Salle de la Médecine et des Sciences', en: 'Hall of Medicine and Science', ar: 'قاعة الطب والعلوم' },
    intro: {
      fr: 'Reprogrammer une cellule, corriger un gène, photographier un trou noir : la science repousse ses propres limites.',
      en: 'Reprogramming a cell, correcting a gene, photographing a black hole: science pushing its own limits.',
      ar: 'إعادة برمجة خلية، وتصحيح جين، وتصوير ثقب أسود: العلم يتجاوز حدوده.',
    },
  },
  {
    id: 'planet', n: 3, icon: 'leaf', hue: '#8fd67a',
    name: { fr: 'Salle de l’Environnement et de la Protection de la planète', en: 'Hall of the Environment and Planet Protection', ar: 'قاعة البيئة وحماية الكوكب' },
    intro: {
      fr: 'Accords historiques, énergies nouvelles, océans protégés : l’humanité apprend à prendre soin de sa maison.',
      en: 'Historic agreements, new energies, protected oceans: humanity learning to care for its home.',
      ar: 'اتفاقيات تاريخية وطاقات جديدة ومحيطات محمية: الإنسانية تتعلم رعاية بيتها.',
    },
  },
  {
    id: 'space', n: 4, icon: 'rocket', hue: '#b49cff',
    name: { fr: 'Salle de l’Exploration spatiale', en: 'Hall of Space Exploration', ar: 'قاعة استكشاف الفضاء' },
    intro: {
      fr: 'Comètes, planètes lointaines, retour vers la Lune : le cosmos n’a jamais semblé aussi proche.',
      en: 'Comets, distant planets, a return to the Moon: the cosmos has never felt so close.',
      ar: 'مذنّبات وكواكب بعيدة وعودة إلى القمر: لم يبدُ الكون يومًا بهذا القرب.',
    },
  },
  {
    id: 'mobility', n: 5, icon: 'wheel', hue: '#ffb36b',
    name: { fr: 'Salle des Transports et de la Mobilité', en: 'Hall of Transport and Mobility', ar: 'قاعة النقل والتنقّل' },
    intro: {
      fr: 'Voitures électriques, fusées réutilisables, avions solaires : se déplacer autrement.',
      en: 'Electric cars, reusable rockets, solar aircraft: new ways of moving.',
      ar: 'سيارات كهربائية وصواريخ قابلة لإعادة الاستخدام وطائرات شمسية: طرق جديدة للتنقّل.',
    },
  },
  {
    id: 'knowledge', n: 6, icon: 'book', hue: '#ffd76b',
    name: { fr: 'Salle de la Communication et de l’Éducation', en: 'Hall of Communication and Education', ar: 'قاعة الاتصال والتعليم' },
    intro: {
      fr: 'Le savoir dans la poche, la parole sans frontières, et des nuits entières pour apprendre ensemble.',
      en: 'Knowledge in your pocket, speech without borders, and whole nights spent learning together.',
      ar: 'المعرفة في الجيب، والكلام بلا حدود، وليالٍ كاملة للتعلّم معًا.',
    },
  },
  {
    id: 'culture', n: 7, icon: 'column', hue: '#ff9ec4',
    name: { fr: 'Salle de l’Art, de la Culture et de la Société', en: 'Hall of Art, Culture and Society', ar: 'قاعة الفن والثقافة والمجتمع' },
    intro: {
      fr: 'Des musées qui relient les civilisations, des monuments qui renaissent, une mémoire qui se transmet.',
      en: 'Museums linking civilisations, monuments reborn, a memory passed on.',
      ar: 'متاحف تصل بين الحضارات، ومعالم تنهض من جديد، وذاكرة تنتقل عبر الأجيال.',
    },
  },
  {
    id: 'future', n: 8, icon: 'spark', hue: '#c89bff',
    name: { fr: 'Salle des Inventions du futur 2046', en: 'Hall of the Inventions of 2046', ar: 'قاعة اختراعات مستقبل 2046' },
    intro: {
      fr: 'Vingt visions prospectives, de 2027 à 2046. Ce ne sont pas des faits : ce sont des futurs possibles, construits sur la science d’aujourd’hui.',
      en: 'Twenty speculative visions, from 2027 to 2046. They are not facts: they are possible futures built on today’s science.',
      ar: 'عشرون رؤية استشرافية من 2027 إلى 2046. ليست حقائق، بل مستقبلات ممكنة مبنية على علم اليوم.',
    },
  },
];

export const roomById = (id: string) => ROOMS.find((r) => r.id === id);
