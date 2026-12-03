/*
 * NEXORA AI — local answer engine.
 *
 * Pipeline: detect the intent with multilingual rules → search the local documents (BM25) →
 * compose a structured answer from the documents' own sentences → attach their real sources and a reliability score.
 * Nothing is generated freely, so nothing can be invented: when the documents do not cover a question, it says so.
 *
 * The `Engine` interface lets a small local language model (WebLLM / ONNX Runtime Web) be plugged in later
 * as another implementation; see docs/NEXORA-AI.md. None is downloaded today.
 */
import { Index, type Hit } from './search';
import { summarize, keywords } from './summarize';
import { translate, type GLang } from './glossary';
import { normalize, sentences } from './text';
import type { AiLang, Answer, Block, Doc, Intent } from './types';
import { TOPIC } from './kb/national';

export interface Engine {
  name: string;
  answer(q: string, lang: AiLang): Answer;
}

type R = Record<AiLang, string>;
const r = (fr: string, en: string, ar: string, hsn: string): R => ({ fr, en, ar, hsn });

const TXT = {
  greet: r('Bonjour ! Je suis NEXORA AI, le guide hors ligne du musée HUMANITY 2046. Que voulez-vous découvrir ?', 'Hello! I am NEXORA AI, the offline guide of the HUMANITY 2046 museum. What would you like to discover?', 'مرحبًا! أنا NEXORA AI، الدليل الذي يعمل دون اتصال لمتحف HUMANITY 2046. ماذا تريد أن تكتشف؟', 'مرحبا! أنا NEXORA AI، دليل متحف HUMANITY 2046 بلا إنترنت. شنهو تبغي تعرف؟'),
  thanks: r('Avec plaisir. Une autre question ?', 'You are welcome. Another question?', 'على الرحب والسعة. هل لديك سؤال آخر؟', 'مرحبا بيك. عندك سؤال آخر؟'),
  helpHead: r('Ce que je sais faire, même sans Internet', 'What I can do, even without Internet', 'ما أستطيع فعله، حتى بدون إنترنت', 'اللي نگدر ندير، ولو بلا إنترنت'),
  help: {
    fr: ['Expliquer une notion : « Explique-moi CRISPR »', 'Résumer : « Résume : » suivi de votre texte, ou « Résume l’œuvre sur Webb »', 'Traduire un terme : « Traduis vaccin en arabe »', 'Réviser : « Fais-moi un quiz sur l’ARN messager »', 'S’orienter : « Quelle visite guidée de 5 minutes ? »', 'Questions fréquentes : hors ligne, données, IA frugale, PWA'],
    en: ['Explain a notion: "Explain CRISPR"', 'Summarise: "Summarise:" followed by your text, or "Summarise the Webb work"', 'Translate a term: "Translate vaccine into Arabic"', 'Revise: "Quiz me on mRNA"', 'Find your way: "Which 5-minute tour?"', 'Frequent questions: offline, data, frugal AI, PWA'],
    ar: ['شرح مفهوم: «اشرح لي كريسبر»', 'التلخيص: «لخص:» متبوعًا بنصك', 'ترجمة مصطلح: «ترجم لقاح إلى الفرنسية»', 'المراجعة: «اختبرني في اللقاحات»', 'الإرشاد: «كيف أزور المتحف؟»', 'أسئلة شائعة: دون اتصال، البيانات، الذكاء الاصطناعي المقتصد'],
    hsn: ['نشرح: «شنهو كريسبر؟»', 'نلخص: «لخص:» ومن بعد النص', 'نترجم كلمة: «ترجم لقاح للفرنسية»', 'نعطي اختبار: «اختبرني فاللقاحات»', 'نوريك المتحف: «كيفاش نزور المتحف؟»'],
  } as Record<AiLang, string[]>,
  unknown: r('Je ne trouve pas de réponse fiable dans mes documents locaux. Je préfère ne pas inventer.', 'I cannot find a reliable answer in my local documents. I would rather not make one up.', 'لا أجد إجابة موثوقة في وثائقي المحلية، وأفضّل ألا أختلق إجابة.', 'ما لگيت جواب صحيح فوثايقي، وما نبغي نخترع.'),
  unknownTry: r('Essayez avec d’autres mots, ajoutez un document à la base, ou consultez une source fiable quand vous serez en ligne.', 'Try other words, add a document to the base, or check a reliable source when you are online.', 'جرّب كلمات أخرى، أو أضف وثيقة إلى القاعدة، أو راجع مصدرًا موثوقًا عندما تتصل بالإنترنت.', 'جرب كلمات أخرى، ولا زيد وثيقة، ولا شوف مصدر صحيح إلين يكون عندك إنترنت.'),
  near: r('Documents proches', 'Related documents', 'وثائق قريبة', 'وثايق قريبة'),
  seeAlso: r('À voir aussi', 'See also', 'انظر أيضًا', 'شوف حتى'),
  scenario: r('Scénario imaginé pour l’avenir, pas un fait : les sources décrivent la science d’aujourd’hui.', 'Imagined future scenario, not a fact: the sources describe today’s science.', 'سيناريو متخيَّل للمستقبل وليس حقيقة: المصادر تصف علم اليوم.', 'سيناريو متخيل للمستقبل، ماهو حقيقة.'),
  otherLang: r('Ce document n’existe qu’en {l} : je cite son texte tel quel.', 'This document only exists in {l}: I quote its text as is.', 'هذه الوثيقة متوفرة بـ{l} فقط: أنقل نصها كما هو.', 'ذي الوثيقة كاينة غير بـ{l}: نعطيك نصها كيف هو.'),
  guideSrc: r('Guide NEXORA (texte rédigé par l’équipe, sans source externe).', 'NEXORA guide (written by the team, no external source).', 'دليل NEXORA (نص كتبه الفريق، دون مصدر خارجي).', 'دليل NEXORA (كتبو الفريق، بلا مصدر خارجي).'),
  userSrc: r('Votre document « {t} », enregistré sur cet appareil.', 'Your document "{t}", stored on this device.', 'وثيقتك «{t}» المحفوظة على هذا الجهاز.', 'وثيقتك «{t}» المحفوظة فذا الجهاز.'),
  sumHead: r('Résumé : {k} phrases sur {n}', 'Summary: {k} sentences out of {n}', 'الملخص: {k} جمل من أصل {n}', 'الملخص: {k} جمل من {n}'),
  sumOf: r('Résumé de « {t} »', 'Summary of "{t}"', 'ملخص «{t}»', 'ملخص «{t}»'),
  sumKeys: r('Mots-clés : {k}', 'Key words: {k}', 'كلمات مفتاحية: {k}', 'كلمات مهمة: {k}'),
  sumNote: r('Résumé extractif : ces phrases sont copiées du texte, rien n’est ajouté ni reformulé.', 'Extractive summary: these sentences are copied from the text, nothing is added or reworded.', 'ملخص استخراجي: هذه الجمل منقولة من النص دون إضافة أو إعادة صياغة.', 'ملخص منقول: الجمل من النص، ما تزاد شي.'),
  sumNeed: r('Collez le texte à résumer après « Résume : », ou nommez une œuvre du musée.', 'Paste the text to summarise after "Summarise:", or name a museum work.', 'الصق النص بعد «لخص:»، أو اذكر اسم عمل من المتحف.', 'حط النص من بعد «لخص:»، ولا گول اسم عمل من المتحف.'),
  trHead: r('Traduction ({from} → {to})', 'Translation ({from} → {to})', 'الترجمة ({from} ← {to})', 'الترجمة ({from} ← {to})'),
  trCov: r('{f} terme(s) sur {t} trouvés dans le glossaire local.', '{f} of {t} term(s) found in the local glossary.', 'وُجد {f} من {t} مصطلح في المعجم المحلي.', 'لگينا {f} من {t} فالمعجم.'),
  trUnknown: r('Inconnus du glossaire, laissés entre crochets : {w}.', 'Not in the glossary, left in brackets: {w}.', 'غير موجودة في المعجم، تُركت بين معقوفين: {w}.', 'ماهي فالمعجم: {w}.'),
  trNote: r('Traduction mot à mot avec un glossaire hors ligne : utile pour des termes, pas pour des phrases complètes.', 'Word-by-word translation with an offline glossary: useful for terms, not for full sentences.', 'ترجمة كلمة بكلمة بمعجم دون اتصال: مفيدة للمصطلحات، لا للجمل الكاملة.', 'ترجمة كلمة بكلمة: تنفع للكلمات، ماهي للجمل.'),
  trHsn: r('Hassaniya : forme approximative, à vérifier auprès d’un locuteur natif. Quand le terme hassaniya n’est pas connu, l’arabe standard est donné.', 'Hassaniya: approximate form, to be checked with a native speaker. When the Hassaniya term is unknown, Standard Arabic is given.', 'الحسانية: صيغة تقريبية يجب التحقق منها مع متحدث أصلي. عندما لا يُعرف المصطلح الحساني تُعطى العربية الفصحى.', 'الحسانية: تقريبية، لازم تتأكد من حد يعرفها. إلين ما نعرف الكلمة نعطي الفصحى.'),
  trNeed: r('Que faut-il traduire ? Exemple : « Traduis vaccin en arabe ».', 'What should I translate? Example: "Translate vaccine into Arabic".', 'ماذا أترجم؟ مثال: «ترجم لقاح إلى الفرنسية».', 'شنهو نترجم؟ مثلا: «ترجم لقاح للفرنسية».'),
  quizHead: r('Quiz : « {t} »', 'Quiz: "{t}"', 'اختبار: «{t}»', 'اختبار: «{t}»'),
  quizYear: r('En quelle année ? {t}', 'Which year? {t}', 'في أي سنة؟ {t}', 'فأي عام؟ {t}'),
  quizFill: r('Complétez : {s}', 'Fill in the blank: {s}', 'أكمل الفراغ: {s}', 'كمّل: {s}'),
  quizAns: r('Réponses : {a}', 'Answers: {a}', 'الإجابات: {a}', 'الأجوبة: {a}'),
  quizTip: r('Répondez de tête avant de lire les réponses : c’est le rappel actif.', 'Answer in your head before reading the answers: that is active recall.', 'أجب في ذهنك قبل قراءة الإجابات: هذا هو الاسترجاع النشط.', 'جاوب فراسك قبل ما تگرا الأجوبة.'),
  open: r('Ouvrir dans le musée', 'Open in the museum', 'فتح في المتحف', 'افتح فالمتحف'),
  topic: r('Sujet national vérifié le {d} : {n}.', 'National topic checked on {d}: {n}.', 'الموضوع الوطني، تم التحقق منه في {d}: {n}.', 'الموضوع الوطني، تأكدنا منو ف {d}: {n}.'),
};

const LANG_NAME: Record<GLang, R> = {
  fr: r('français', 'French', 'الفرنسية', 'الفرنسية'),
  en: r('anglais', 'English', 'الإنجليزية', 'الإنجليزية'),
  ar: r('arabe', 'Arabic', 'العربية', 'العربية'),
  hsn: r('hassaniya', 'Hassaniya', 'الحسانية', 'الحسانية'),
};

const fill = (s: string, v: Record<string, string | number>) => Object.entries(v).reduce((a, [k, x]) => a.split(`{${k}}`).join(String(x)), s);

/* ── intent rules (on normalised text: lower case, no accents, Arabic letters unified) ── */
const RX = {
  greet: /^(bonjour|bonsoir|salut|coucou|hello|hi|hey|good (morning|evening)|مرحبا|اهلا|السلام|سلام|صباح الخير|مساء الخير)\b/,
  thanks: /^(merci|thanks|thank you|شكرا|بارك الله)/,
  help: /^(aide|help|\?|que sais[- ]tu faire|que peux[- ]tu faire|what can you do|tu fais quoi|مساعده|ماذا تستطيع|شنهو تگدر)/,
  summarize: /(resume|resumer|resumes|synthese|summari[sz]e|summary|tl;?dr|لخص|تلخيص|ملخص)/,
  translate: /(tradui[st]?|traduction de|translate|translation of|ترجم|ترجمه|ترجمة)/,
  quiz: /(quiz|questionnaire|teste[- ]moi|interroge[- ]moi|test me|quiz me|اختبرني|اختبار|امتحني)/,
  orient: /(visite|visiter|salle|parcours|ou trouver|guided tour|tour|room|visit|زياره|زيارة|قاعه|قاعة|نزور|ازور)/,
};

const TARGET: [RegExp, GLang][] = [
  [/(en|vers l|in|into|to)\s*(arabe|arabic)|(الي|ل)\s*العربيه/, 'ar'],
  [/(en|in|into|to)\s*(hassaniya|hassania)|(الي|ل)\s*الحسانيه/, 'hsn'],
  [/(en|in|into|to)\s*(anglais|english)|(الي|ل)\s*الانجليزيه|(الي|ل)\s*الانگليزيه/, 'en'],
  [/(en|in|into|to)\s*(francais|french)|(الي|ل)\s*الفرنسيه/, 'fr'],
];

/** Pull the payload after the command word: "Résume : <text>" → "<text>". */
function payload(raw: string, rx: RegExp): string {
  const colon = raw.match(/[:：]\s*([\s\S]+)$/);
  if (colon) return colon[1].trim();
  const n = normalize(raw);
  const m = n.match(rx);
  if (!m || m.index === undefined) return raw.trim();
  // cut by word count to keep the original characters (accents, case)
  const before = n.slice(0, m.index + m[0].length).split(/\s+/).filter(Boolean).length;
  return raw.trim().split(/\s+/).slice(before).join(' ');
}

const CLEAN_TOPIC = /^(moi|me|nous|sur|about|on|de|du|des|la|le|les|l|the|of|un|une|a|an|في|عن|حول|لي)\s+/i;
const cleanTopic = (s: string) => { let x = s.trim(); for (let i = 0; i < 4; i++) x = x.replace(CLEAN_TOPIC, ''); return x.replace(/^(l’|l'|d’|d')/i, '').replace(/[?؟.!]+$/, '').trim(); };

export class LocalEngine implements Engine {
  name = 'NEXORA local · règles + BM25';
  constructor(public index: Index) {}

  private prefer(lang: AiLang): string[] {
    return lang === 'hsn' ? ['hsn', 'ar'] : [lang];
  }

  /** Same document in the reply language when it exists (museum:crispr:fr → museum:crispr:ar). */
  private localise(d: Doc, lang: AiLang): Doc {
    if (d.lang === lang || d.kind === 'user') return d;
    const base = d.id.split(':').slice(0, -1).join(':');
    const all = this.index.docs();
    for (const l of lang === 'hsn' ? ['hsn', 'ar', 'fr'] : lang === 'ar' ? ['ar', 'fr'] : [lang, 'fr', 'en']) {
      const x = all.find((y) => y.id === `${base}:${l}`);
      if (x) return x;
    }
    return d;
  }

  private sourceBlocks(d: Doc, lang: AiLang): Block[] {
    if (d.kind === 'user') return [{ t: 'note', tone: 'info', text: fill(TXT.userSrc[lang], { t: d.title }) }];
    if (d.sources?.length) return [{ t: 'sources', items: d.sources }];
    return [{ t: 'note', tone: 'info', text: TXT.guideSrc[lang] }];
  }

  private langNote(d: Doc, lang: AiLang): Block[] {
    const want = lang === 'hsn' ? ['hsn', 'ar'] : [lang];
    if (want.includes(d.lang) || d.kind === 'user') return [];
    return [{ t: 'note', tone: 'info', text: fill(TXT.otherLang[lang], { l: LANG_NAME[d.lang as GLang][lang] }) }];
  }

  private confidence(q: string, h: Hit | undefined): number {
    if (!h) return 0;
    const cov = Index.coverage(q, h);
    return Math.max(0, Math.min(1, cov * 0.6 + Math.min(1, h.score / 9) * 0.4));
  }

  answer(q: string, lang: AiLang): Answer {
    const t0 = performance.now();
    const res = this.route(q.trim(), lang);
    return { ...res, lang, ms: performance.now() - t0, engine: this.name };
  }

  private route(q: string, lang: AiLang): Omit<Answer, 'lang' | 'ms' | 'engine'> {
    const n = normalize(q);
    const words = n.split(/\s+/).filter(Boolean).length;
    if (!n) return { intent: 'help', blocks: [{ t: 'p', text: TXT.greet[lang] }], confidence: 1, used: [] };
    // a long pasted text is a summary request
    if (q.length > 400 && !RX.translate.test(n.slice(0, 40))) return this.summarise(q, lang, true);
    if (RX.greet.test(n) && words <= 4) return { intent: 'greet', blocks: [{ t: 'p', text: TXT.greet[lang] }, { t: 'list', items: TXT.help[lang] }], confidence: 1, used: [] };
    if (RX.thanks.test(n) && words <= 5) return { intent: 'thanks', blocks: [{ t: 'p', text: TXT.thanks[lang] }], confidence: 1, used: [] };
    if (RX.help.test(n)) return { intent: 'help', blocks: [{ t: 'h', text: TXT.helpHead[lang] }, { t: 'list', items: TXT.help[lang] }], confidence: 1, used: [] };
    if (RX.translate.test(n.slice(0, 30))) return this.translateIntent(q, lang);
    if (RX.summarize.test(n.slice(0, 30))) return this.summarise(payload(q, RX.summarize), lang, false);
    if (RX.quiz.test(n)) return this.quiz(cleanTopic(payload(q, RX.quiz)), lang);
    return this.explain(q, lang, RX.orient.test(n) ? 'orient' : 'explain');
  }

  private explain(q: string, lang: AiLang, intent: Intent) {
    const hits = this.index.search(q, { limit: 6, prefer: this.prefer(lang) });
    const top = hits[0];
    const conf = this.confidence(q, top);
    if (!top || conf < 0.45 || Index.coverage(q, top) < 0.5 || top.score < 1.2) return this.unknown(hits, lang);
    const d = this.localise(top.doc, lang);
    const sum = summarize(d.body, { max: d.kind === 'museum' ? 3 : 4, ratio: 0.6, title: d.title });
    const blocks: Block[] = [{ t: 'h', text: d.title }, { t: 'p', text: sum.sentences.join(' ') }];
    if (d.scenario) blocks.push({ t: 'note', tone: 'scenario', text: TXT.scenario[lang] });
    if (d.kind === 'national') blocks.push({ t: 'note', tone: 'info', text: fill(TXT.topic[lang], { d: TOPIC.verifiedOn, n: TOPIC.name[lang] }) });
    blocks.push(...this.langNote(d, lang));
    const links: { label: string; href: string }[] = [];
    if (d.href) links.push({ label: TXT.open[lang], href: d.href });
    const seen = new Set([d.id.split(':').slice(0, 2).join(':')]);
    for (const h of hits.slice(1)) {
      const k = h.doc.id.split(':').slice(0, 2).join(':');
      if (seen.has(k) || h.score < top.score * 0.45 || links.length >= 4) continue;
      seen.add(k);
      const x = this.localise(h.doc, lang);
      if (x.href) links.push({ label: x.title, href: x.href });
    }
    if (links.length) blocks.push({ t: 'links', items: links });
    blocks.push(...this.sourceBlocks(d, lang));
    return { intent, blocks, confidence: conf, used: [d.id] };
  }

  private unknown(hits: Hit[], lang: AiLang) {
    const blocks: Block[] = [{ t: 'p', text: TXT.unknown[lang] }, { t: 'p', text: TXT.unknownTry[lang] }];
    const near = hits.slice(0, 3).map((h) => this.localise(h.doc, lang)).filter((d) => d.href);
    if (near.length) blocks.push({ t: 'h', text: TXT.near[lang] }, { t: 'links', items: near.map((d) => ({ label: d.title, href: d.href! })) });
    return { intent: 'explain' as Intent, blocks, confidence: 0, used: [] };
  }

  private summarise(text: string, lang: AiLang, pasted: boolean) {
    let body = text;
    let title = '';
    let doc: Doc | undefined;
    if (!pasted && text.length < 160) {
      const topic = cleanTopic(text.replace(/^(l’|l'|le |la |les |the )?(oeuvre|œuvre|work|document|texte|text)\s+(sur|about|on|de|of)?\s*/i, ''));
      const h = topic ? this.index.search(topic, { limit: 1, prefer: this.prefer(lang) })[0] : undefined;
      if (!h || this.confidence(topic, h) < 0.34) return { intent: 'summarize' as Intent, blocks: [{ t: 'p', text: TXT.sumNeed[lang] } as Block], confidence: 0, used: [] };
      doc = this.localise(h.doc, lang);
      body = doc.body;
      title = doc.title;
    }
    const s = summarize(body, { ratio: 0.35, max: 5, title });
    const blocks: Block[] = [
      { t: 'h', text: title ? fill(TXT.sumOf[lang], { t: title }) : fill(TXT.sumHead[lang], { k: s.kept, n: s.total }) },
      { t: 'list', items: s.sentences },
      { t: 'p', text: fill(TXT.sumKeys[lang], { k: keywords(body, 6).join(' · ') }) },
      { t: 'note', tone: 'info', text: TXT.sumNote[lang] },
    ];
    if (doc) { if (doc.scenario) blocks.push({ t: 'note', tone: 'scenario', text: TXT.scenario[lang] }); blocks.push(...this.langNote(doc, lang), ...this.sourceBlocks(doc, lang)); }
    return { intent: 'summarize' as Intent, blocks, confidence: 1, used: doc ? [doc.id] : [] };
  }

  private translateIntent(q: string, lang: AiLang) {
    const n = normalize(q);
    let target: GLang | undefined;
    for (const [rx, l] of TARGET) if (rx.test(n)) { target = l; break; }
    let text = (q.match(/[«"“]([^»"”]+)[»"”]/)?.[1] ?? payload(q, RX.translate)).trim();
    // remove the target-language tail ("… en arabe", "… into English", "… إلى الفرنسية")
    text = text.replace(/\s+(en|vers l['’]|in|into|to)\s+(arabe|arabic|anglais|english|fran[cç]ais|french|hassaniya|hassania)\s*[.?!]*$/i, '')
      .replace(/\s+(إلى|الى|ل|لل)\s*(العربية|الفرنسية|الإنجليزية|الانجليزية|الحسانية)\s*[.?!؟]*$/, '').replace(/^(le mot|the word|كلمة)\s+/i, '').trim();
    if (!text) return { intent: 'translate' as Intent, blocks: [{ t: 'p', text: TXT.trNeed[lang] } as Block], confidence: 0, used: [] };
    const from: GLang = /[؀-ۿ]/.test(text) ? 'ar' : /\b(the|and|of|is)\b/i.test(text) ? 'en' : 'fr';
    if (!target) target = from === 'ar' ? (lang === 'ar' || lang === 'hsn' ? 'fr' : lang) : lang === 'fr' || lang === 'en' ? (from === 'fr' ? (lang === 'fr' ? 'ar' : 'en') : 'fr') : lang;
    if (target === from) target = from === 'fr' ? 'ar' : 'fr';
    const tr = translate(text, target);
    const blocks: Block[] = [
      { t: 'h', text: fill(TXT.trHead[lang], { from: LANG_NAME[from][lang], to: LANG_NAME[target][lang] }) },
      { t: 'p', text: `${text}  →  ${tr.text}` },
      { t: 'p', text: fill(TXT.trCov[lang], { f: tr.found, t: tr.total }) },
    ];
    if (tr.unknown.length) blocks.push({ t: 'p', text: fill(TXT.trUnknown[lang], { w: tr.unknown.join(', ') }) });
    blocks.push({ t: 'note', tone: 'info', text: TXT.trNote[lang] });
    if (target === 'hsn') blocks.push({ t: 'note', tone: 'warn', text: TXT.trHsn[lang] });
    return { intent: 'translate' as Intent, blocks, confidence: tr.total ? tr.found / tr.total : 0, used: [] };
  }

  private quiz(topic: string, lang: AiLang) {
    const docs = this.index.docs().filter((d) => d.kind === 'museum' && d.id.startsWith('museum:') && d.lang === (lang === 'en' ? 'en' : 'fr'));
    let d: Doc | undefined;
    if (topic) {
      const h = this.index.search(topic, { limit: 1, prefer: this.prefer(lang), kinds: ['museum', 'guide', 'user', 'national'] })[0];
      if (h && this.confidence(topic, h) >= 0.34) d = this.localise(h.doc, lang);
    }
    if (!d) d = docs[Math.floor(Math.random() * docs.length)];
    if (!d) return this.unknown([], lang);
    const qs: string[] = [];
    const ans: string[] = [];
    if (d.year) { qs.push(fill(TXT.quizYear[lang], { t: d.title })); ans.push(String(d.year)); }
    const keys = keywords(d.body, 10);
    for (const s of sentences(d.body)) {
      if (qs.length >= 3) break;
      const k = keys.find((w) => s.includes(w) && !ans.includes(w));
      if (!k || s.length > 240) continue;
      qs.push(fill(TXT.quizFill[lang], { s: s.replace(k, '_____') }));
      ans.push(k);
    }
    const blocks: Block[] = [
      { t: 'h', text: fill(TXT.quizHead[lang], { t: d.title }) },
      { t: 'list', items: qs.map((x, i) => `${i + 1}. ${x}`) },
      { t: 'note', tone: 'info', text: TXT.quizTip[lang] },
      { t: 'p', text: fill(TXT.quizAns[lang], { a: ans.map((a, i) => `${i + 1}. ${a}`).join(' · ') }) },
    ];
    if (d.scenario) blocks.push({ t: 'note', tone: 'scenario', text: TXT.scenario[lang] });
    if (d.href) blocks.push({ t: 'links', items: [{ label: TXT.open[lang], href: d.href }] });
    blocks.push(...this.langNote(d, lang), ...this.sourceBlocks(d, lang));
    return { intent: 'quiz' as Intent, blocks, confidence: 1, used: [d.id] };
  }
}

export { TOPIC };
