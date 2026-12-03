/*
 * NATIONAL TOPIC PACK — the only file to edit to adapt NEXORA AI to another topic.
 *
 * Verified on 3 December 2026 on the official page of the Nuit de l'Info 2026 national challenge
 * (https://nuitdelinfo.com/defis/01a23cfd-1416-712c-9e3a-658213c312ef): teams choose one of three topics.
 * NEXORA follows topic 1, "le musée des réussites de l'Humanité (2006–2046)" — the HUMANITY 2046 museum.
 *
 * To switch topic: change `TOPIC`, replace `DOCS` and `SUGGEST`, keep the shape. The museum documents
 * (kb/index.ts) can be turned off with `includeMuseum: false`.
 */
import type { Doc } from '../types';
import type { AiLang } from '../types';

const OFFICIAL = { title: 'Défi de la Nuit 2026 : 1 sujet au choix parmi les 3', publisher: 'La Nuit de l’Info', url: 'https://nuitdelinfo.com/defis/01a23cfd-1416-712c-9e3a-658213c312ef' };
const PDF = { title: 'Sujet 2026 : le musée des réussites de l’Humanité (PDF)', publisher: 'La Nuit de l’Info', url: 'https://www.nuitdelinfo.com/materiel_communication/2026/sujets/LaNuitDeLInfo2026-Sujet-1-Musee-2026.pdf' };

export const TOPIC = {
  id: 'ndi-2026-musee',
  verifiedOn: '2026-12-03',
  includeMuseum: true,
  name: {
    fr: 'Le musée des réussites de l’Humanité (2006–2046)',
    en: 'The museum of humanity’s achievements (2006–2046)',
    ar: 'متحف إنجازات البشرية (2006–2046)',
    hsn: 'متحف إنجازات البشرية (2006–2046)',
  } as Record<AiLang, string>,
  sources: [OFFICIAL, PDF],
};

const n = (id: string, lang: Doc['lang'], title: string, body: string, tags: string): Doc =>
  ({ id: `national:${id}:${lang}`, kind: 'national', lang, title, body, tags, href: '#/', sources: [OFFICIAL, PDF] });

export const NATIONAL_DOCS: Doc[] = [
  n('topic', 'fr', 'Le sujet national 2026 : le musée des réussites de l’Humanité',
    'Le sujet de la Nuit de l’Info 2026 propose, au retour d’un voyage en 2046, de concevoir un musée des réussites de l’Humanité de 2006 à 2046 : inventions, découvertes et innovations, aventures humaines dignes de mémoire. Le musée peut proposer des visites guidées, des salles thématiques, des collections insolites et des expositions permanentes ou éphémères. Il doit être ouvert à toutes et tous et accessible au plus grand nombre. Son but : transmettre, inspirer et donner envie de construire l’avenir. HUMANITY 2046 est la réponse de l’équipe NEXORA à ce sujet, et NEXORA AI en est le guide accessible hors ligne.',
    'sujet national nuit de l info 2026 defi musee reussites humanite 2046 theme'),
  n('topic', 'en', 'The 2026 national topic: the museum of humanity’s achievements',
    'The Nuit de l’Info 2026 topic asks teams, back from a trip to 2046, to design a museum of humanity’s achievements from 2006 to 2046: inventions, discoveries and innovations, human adventures worth remembering. The museum can offer guided tours, themed rooms, unusual collections and permanent or temporary exhibitions. It must be open to everyone and accessible to as many people as possible. Its aim: to pass on, to inspire and to make people want to build the future. HUMANITY 2046 is the NEXORA team’s answer to this topic, and NEXORA AI is its guide, accessible offline.',
    'national topic nuit de l info 2026 challenge museum achievements humanity theme'),
  n('topic', 'ar', 'الموضوع الوطني 2026: متحف إنجازات البشرية',
    'يقترح موضوع ليلة المعلوميات 2026، بعد العودة من رحلة إلى سنة 2046، تصميم متحف لإنجازات البشرية من 2006 إلى 2046: اختراعات واكتشافات وابتكارات، ومغامرات إنسانية جديرة بالتذكر. يمكن أن يقدم المتحف زيارات موجهة، وقاعات موضوعاتية، ومجموعات غريبة، ومعارض دائمة أو مؤقتة. ويجب أن يكون مفتوحًا للجميع وفي متناول أكبر عدد من الناس. هدفه: النقل والإلهام وبعث الرغبة في بناء المستقبل. HUMANITY 2046 هو جواب فريق NEXORA على هذا الموضوع، وNEXORA AI هو دليله المتاح دون اتصال.',
    'الموضوع الوطني ليلة المعلوميات 2026 تحدي متحف انجازات البشرية'),
];
