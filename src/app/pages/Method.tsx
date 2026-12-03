import { IconAccessible, IconArrowsSplit2, IconBook, IconBuildingBank, IconCircleCheck, IconCircleDotted, IconPhoto, IconScale, IconShieldCheck, IconTimeline, IconUsers } from '@tabler/icons-react';
import { LINKS } from '../data/thread';
import { FUTURES } from '../data/futures';
import { EXHIBITS } from '../data/exhibits';
import type { L } from '../data/types';
import { useLang } from '../lib/lang';

const t3 = (fr: string, ar: string, en: string): L => ({ fr, ar, en });

/* Page text lives here (only this lazily-loaded page needs it). */
const M = {
  title: t3('Méthode & sources', 'المنهجية والمصادر', 'Method & sources'),
  intro: t3(
    'Comment nous avons choisi les œuvres, vérifié les informations et respecté les droits des images.',
    'كيف اخترنا الأعمال، وتحققنا من المعلومات، واحترمنا حقوق الصور.',
    'How we chose the works, checked the information and respected image rights.',
  ),
  ctxH: t3('Le sujet', 'موضوع المسابقة', 'The brief'),
  ctx: t3(
    'Sujet de La Nuit de l’Info 2026 : « créer votre musée des réussites de l’Humanité ». Projetés vingt ans dans le futur par une obscure IA, nous revenons en 2026 pour raconter les réussites de 2006 à 2046.',
    'موضوع ليلة المعلوميات 2026: «أنشئ متحفك لإنجازات البشرية». بعد أن قذفنا ذكاء اصطناعي غامض عشرين عامًا نحو المستقبل، نعود إلى 2026 لنروي إنجازات الفترة من 2006 إلى 2046.',
    'Brief of La Nuit de l’Info 2026: “create your museum of Humanity’s achievements”. Sent twenty years into the future by an obscure AI, we come back to 2026 to tell the achievements from 2006 to 2046.',
  ),
  selH: t3('Comment les œuvres sont choisies', 'كيف اخترنا الأعمال', 'How works are chosen'),
  sel: [
    t3('Une réussite qui a changé la vie des gens ou notre connaissance du monde, entre 2006 et 2026.', 'إنجاز غيّر حياة الناس أو معرفتنا بالعالم، بين 2006 و2026.', 'An achievement that changed people’s lives or our knowledge of the world, between 2006 and 2026.'),
    t3('Un équilibre entre santé, espace, planète et numérique, et entre régions du monde.', 'توازن بين الصحة والفضاء والكوكب والرقمي، وبين مناطق العالم.', 'A balance between health, space, planet and digital, and between regions of the world.'),
    t3('Chaque œuvre répond aux mêmes questions : quoi, comment, pourquoi, effet sur les gens, limites, sources — plus une question humaine.', 'يجيب كل عمل عن الأسئلة نفسها: ماذا، كيف، لماذا، الأثر على الناس، الحدود، المصادر — مع سؤال إنساني.', 'Every work answers the same questions: what, how, why, effect on people, limits, sources — plus one human question.'),
  ],
  counts: t3(
    'La collection compte {t} entrées : {d} réussites documentées et sourcées ({p} de 2006 à 2025 et {n} de 2026) et {f} scénarios d’avenir (2027–2046).',
    'تضم المجموعة {t} عملًا: {d} إنجازًا موثقًا بالمصادر ({p} من 2006 إلى 2025 و{n} من 2026) و{f} سيناريوهات للمستقبل (2027–2046).',
    'The collection has {t} entries: {d} documented, sourced achievements ({p} from 2006 to 2025 and {n} from 2026) and {f} future scenarios (2027–2046).',
  ),
  splitH: t3('Faits et scénarios ne se mélangent pas', 'الحقائق والسيناريوهات لا تختلط', 'Facts and scenarios never mix'),
  past: t3(
    'Réalisé (2006–2026) : seuls les faits présents dans les sources citées sont écrits. Les chiffres que nous n’avons pas pu vérifier ont été retirés.',
    'إنجازات تحققت (2006–2026): لا نكتب إلا الوقائع الموجودة في المصادر المذكورة، وحذفنا الأرقام التي لم نستطع التحقق منها.',
    'Achieved (2006–2026): only facts found in the cited sources are written. Figures we could not verify were removed.',
  ),
  future: t3(
    'Scénario (2027–2046) : une projection imaginée par l’équipe, toujours signalée par la couleur cobalt, un cercle en pointillés et un avertissement. Chaque scénario indique ce qui existe déjà et une note de maturité.',
    'سيناريو (2027–2046): توقّع تخيّله الفريق، يُميَّز دائمًا باللون الأزرق الكوبالتي ودائرة منقّطة وتنبيه. ويذكر كل سيناريو ما هو موجود اليوم ودرجة نضجه.',
    'Scenario (2027–2046): a projection imagined by the team, always marked by the cobalt colour, a dotted circle and a warning. Each scenario states what already exists and a maturity score.',
  ),
  futureNote: t3(
    'Les sources d’un scénario soutiennent la science actuelle ; elles ne prouvent pas que l’invention aura lieu.',
    'مصادر السيناريو تدعم العلم الحالي، ولا تثبت أن الاختراع سيحدث.',
    'A scenario’s sources support current science; they do not prove that the invention will happen.',
  ),
  matH: t3('Échelle de maturité (scénarios)', 'سلّم النضج (للسيناريوهات)', 'Maturity scale (scenarios)'),
  mat: [
    t3('idée théorique', 'فكرة نظرية', 'theoretical idea'),
    t3('premiers résultats en laboratoire', 'نتائج مخبرية أولى', 'first lab results'),
    t3('prototypes ou essais sur l’humain', 'نماذج أولية أو تجارب على البشر', 'prototypes or human trials'),
    t3('technologie qui existe, à améliorer', 'تقنية موجودة تحتاج إلى تحسين', 'existing technology, to be improved'),
    t3('presque prêt', 'شبه جاهزة', 'almost ready'),
  ],
  srcH: t3('Les sources', 'المصادر', 'Sources'),
  src: [
    t3('Priorité aux institutions (NASA, ESO, CERN, OMS, FDA, ISRO, ministère américain de l’Énergie, ONU, comité Nobel) et aux articles scientifiques évalués par des pairs, cités par leur DOI.', 'الأولوية للمؤسسات (ناسا، المرصد الأوروبي الجنوبي، سيرن، منظمة الصحة العالمية، إدارة الغذاء والدواء الأمريكية، إسرو، وزارة الطاقة الأمريكية، الأمم المتحدة، لجنة نوبل) وللمقالات العلمية المحكَّمة، مع رقم DOI.', 'Institutions come first (NASA, ESO, CERN, WHO, FDA, ISRO, US Department of Energy, UN, Nobel committee), then peer-reviewed papers, cited by DOI.'),
    t3('Pour chaque source : titre, auteur(s) s’ils sont indiqués — sinon « auteur non précisé » et l’éditeur —, année, lien et type.', 'لكل مصدر: العنوان، والمؤلف إن ذُكر — وإلا «المؤلف غير محدد» مع الناشر —، والسنة، والرابط، والنوع.', 'For each source: title, author(s) when stated — otherwise “author not stated” and the publisher —, year, link and type.'),
    t3('Aucune encyclopédie en ligne n’est utilisée comme source unique. Tous les liens ont été ouverts et vérifiés le 3 décembre 2026.', 'لا نعتمد أي موسوعة إلكترونية مصدرًا وحيدًا. فُتحت كل الروابط وتُحقِّق منها في 3 ديسمبر 2026.', 'No online encyclopaedia is used as the only source. Every link was opened and checked on 3 December 2026.'),
  ],
  srcCount: t3('{n} sources pour {w} œuvres.', '{n} مصدرًا لـ{w} عملًا.', '{n} sources for {w} works.'),
  imgH: t3('Images, icônes et polices', 'الصور والأيقونات والخطوط', 'Images, icons and fonts'),
  img: [
    t3('Aucune photo externe : toutes les illustrations sont des dessins SVG originaux créés pour ce musée. Elles évoquent le sujet ; ce ne sont pas des images documentaires.', 'لا توجد أي صورة خارجية: كل الرسوم رسومات SVG أصلية أُنجزت لهذا المتحف. وهي توحي بالموضوع، وليست صورًا توثيقية.', 'No external photos: every illustration is an original SVG drawing made for this museum. They evoke the subject; they are not documentary images.'),
    t3('Icônes : Tabler Icons (licence MIT), une seule famille, un seul trait.', 'الأيقونات: Tabler Icons (رخصة MIT)، عائلة واحدة وخط واحد.', 'Icons: Tabler Icons (MIT licence), one family, one stroke.'),
    t3('Polices : celles du système de votre appareil (dont ses polices arabes). Aucune police n’est téléchargée depuis un service externe.', 'الخطوط: خطوط النظام في جهازك (ومنها خطوطه العربية). لا يُحمَّل أي خط من خدمة خارجية.', 'Fonts: your device’s system fonts (including its Arabic fonts). No font is downloaded from an external service.'),
    t3('Code : React et Vite (licence MIT).', 'البرمجة: React وVite (رخصة MIT).', 'Code: React and Vite (MIT licence).'),
  ],
  ideasH: t3('Idées des visiteurs et vie privée', 'أفكار الزوار والخصوصية', 'Visitors’ ideas and privacy'),
  ideas: [
    t3('Une proposition envoyée est enregistrée « en attente ». Elle n’est visible qu’après validation par un modérateur, et toujours comme « proposition de visiteur », jamais comme une entrée sourcée du musée.', 'يُسجَّل الاقتراح المرسل «قيد الانتظار»، ولا يظهر إلا بعد اعتماده من مشرف، ودائمًا بوصفه «اقتراح زائر»، لا عملًا موثّقًا من المتحف.', 'A submitted suggestion is stored as “pending”. It becomes visible only after a moderator approves it, and always as a “visitor suggestion”, never as a sourced museum entry.'),
    t3('Les règles sont appliquées par la base de données elle-même (Row Level Security) : le site public ne peut lire que les idées validées et leurs champs publics.', 'تُطبَّق القواعد داخل قاعدة البيانات نفسها (أمان على مستوى الصفوف): لا يستطيع الموقع العام قراءة سوى الأفكار المعتمدة وحقولها العامة.', 'The rules are enforced by the database itself (Row Level Security): the public site can only read approved ideas and their public fields.'),
    t3('Pas de compte, pas de cookie publicitaire, pas de mesure d’audience. Votre navigateur mémorise seulement votre langue et l’heure de votre dernier envoi (pour limiter les envois répétés).', 'لا حساب، ولا ملفات تعريف إعلانية، ولا قياس للجمهور. يحفظ متصفحك لغتك ووقت آخر إرسال فقط (للحدّ من الإرسال المتكرر).', 'No account, no advertising cookies, no analytics. Your browser only remembers your language and the time of your last submission (to limit repeated sending).'),
  ],
  threadH: t3('Le fil, les liens et les deux futurs', 'الخيط والروابط والمستقبلان', 'The thread, the links and the two futures'),
  thread: [
    t3('Le fil de l’humanité range chaque entrée sur un ou deux fils d’impact humain (santé, science, technologie, environnement, communication, exploration, société). C’est un choix éditorial de l’équipe, pas une relation de cause à effet.', 'يصنّف خيط الإنسانية كل عمل على خيط أو خيطين من الأثر الإنساني (الصحة، العلم، التكنولوجيا، البيئة، التواصل، الاستكشاف، المجتمع). هذا اختيار تحريري من الفريق، وليس علاقة سبب ونتيجة.', 'The thread of humanity places each entry on one or two strands of human impact (health, science, technology, environment, communication, exploration, society). This is an editorial choice by the team, not a cause-and-effect claim.'),
    t3('Un lien entre deux entrées n’est tracé que si le texte de l’une nomme l’autre. Il y en a {l} ; un test automatique vérifie que la phrase citée existe bien dans les trois langues.', 'لا يُرسم رابط بين عملين إلا إذا ذكر نصّ أحدهما الآخر. عددها {l}، ويتحقق اختبار آلي من وجود الجملة المذكورة في اللغات الثلاث.', 'A link between two entries is drawn only when one entry’s text names the other. There are {l}; an automatic test checks that the cited sentence exists in all three languages.'),
    t3('« Deux futurs » existe pour {f} scénarios. Les deux chemins sont des hypothèses : ils ne développent que ce que le scénario dit déjà de ses effets et de ses limites.', 'يوجد «مستقبلان» لـ{f} سيناريوهات. المساران فرضيتان: لا يطوّران إلا ما يقوله السيناريو أصلًا عن آثاره وحدوده.', '“Two futures” exists for {f} scenarios. Both paths are hypotheses: they only develop what the scenario already says about its effects and limits.'),
  ],
  a11yH: t3('Accessibilité', 'إمكانية الوصول', 'Accessibility'),
  a11y: t3(
    'Navigation au clavier, contrastes élevés, arabe de droite à gauche, animations réduites si votre appareil le demande, et un site léger pour les connexions lentes.',
    'تصفّح بلوحة المفاتيح، وتباين عالٍ، والعربية من اليمين إلى اليسار، وحركة مخفّضة إذا طلب جهازك ذلك، وموقع خفيف للاتصالات البطيئة.',
    'Keyboard navigation, strong contrast, right-to-left Arabic, reduced motion when your device asks for it, and a light site for slow connections.',
  ),
};

const fill = (str: string, v: Record<string, number>) => str.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k]));

export default function Method() {
  const { lang } = useLang();
  const s = (x: L) => x[lang];
  const count = { past: 0, present: 0, future: 0 };
  for (const e of EXHIBITS) count[e.era]++;
  const nSources = new Set(EXHIBITS.flatMap((e) => e.sources.map((x) => x.url))).size;

  return (
    <article className="wrap page method editorial" aria-labelledby="m-h">
      <h1 id="m-h">{s(M.title)}</h1>
      <p className="lead">{s(M.intro)}</p>

      <section aria-labelledby="m-ctx"><h2 id="m-ctx"><IconBuildingBank aria-hidden size={22} stroke={1.5} />{s(M.ctxH)}</h2><p>{s(M.ctx)}</p></section>

      <section aria-labelledby="m-sel"><h2 id="m-sel"><IconUsers aria-hidden size={22} stroke={1.5} />{s(M.selH)}</h2>
        <ul>{M.sel.map((x, i) => <li key={i}>{s(x)}</li>)}</ul></section>

      <section aria-labelledby="m-split"><h2 id="m-split"><IconScale aria-hidden size={22} stroke={1.5} />{s(M.splitH)}</h2>
        <p>{fill(s(M.counts), { t: EXHIBITS.length, d: count.past + count.present, p: count.past, n: count.present, f: count.future })}</p>
        <div className="legend">
          <p className="legend-item past"><IconCircleCheck aria-hidden size={22} stroke={1.75} /><span>{s(M.past)}</span></p>
          <p className="legend-item future"><IconCircleDotted aria-hidden size={22} stroke={1.75} /><span>{s(M.future)} <b>{s(M.futureNote)}</b></span></p>
        </div>
        <h3>{s(M.matH)}</h3>
        <ol className="scale">{M.mat.map((x, i) => <li key={i}><b>{i + 1}/5</b> {s(x)}</li>)}</ol>
      </section>

      <section aria-labelledby="m-src"><h2 id="m-src"><IconBook aria-hidden size={22} stroke={1.5} />{s(M.srcH)}</h2>
        <ul>{M.src.map((x, i) => <li key={i}>{s(x)}</li>)}</ul>
        <p className="muted">{s(M.srcCount).replace('{n}', String(nSources)).replace('{w}', String(EXHIBITS.length))}</p></section>

      <section aria-labelledby="m-img"><h2 id="m-img"><IconPhoto aria-hidden size={22} stroke={1.5} />{s(M.imgH)}</h2>
        <ul>{M.img.map((x, i) => <li key={i}>{s(x)}</li>)}</ul></section>

      <section aria-labelledby="m-ideas"><h2 id="m-ideas"><IconShieldCheck aria-hidden size={22} stroke={1.5} />{s(M.ideasH)}</h2>
        <ul>{M.ideas.map((x, i) => <li key={i}>{s(x)}</li>)}</ul></section>

      <section aria-labelledby="m-thread"><h2 id="m-thread"><IconTimeline aria-hidden size={22} stroke={1.5} />{s(M.threadH)}</h2>
        <ul>{M.thread.map((x, i) => <li key={i}>{fill(s(x), { l: LINKS.length, f: FUTURES.length })}</li>)}</ul>
        <p><a className="link" href="#/explore?view=thread"><IconArrowsSplit2 aria-hidden size={18} stroke={1.5} />{s(M.threadH)}</a></p></section>

      <section aria-labelledby="m-a11y"><h2 id="m-a11y"><IconAccessible aria-hidden size={22} stroke={1.5} />{s(M.a11yH)}</h2><p>{s(M.a11y)}</p></section>
    </article>
  );
}

export { M as METHOD_TEXT };
