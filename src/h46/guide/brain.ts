/* The Guide's local question-answering engine.
 * It does NOT call any external AI: answers are assembled from the museum's own exhibit sheets.
 * Intent = keywords (fr / en / ar); entity = a work, a year or a room mentioned in the question. */
import type { TFn } from '../i18n';
import type { ContentLang } from '../i18n/languages';
import { ROOMS, WORKS, YEARS, nextWork, norm, randomWork, t3, textOf, worksOfRoom, worksOfYear, type Room, type Work } from '../data';

export type Intent =
  | 'what' | 'why' | 'who' | 'how' | 'impact' | 'limits' | 'risks' | 'next' | 'sources' | 'future'
  | 'anecdote' | 'economic' | 'random' | 'hello' | 'thanks' | 'help' | 'when' | 'none';

const KW: [Intent, string[]][] = [
  ['hello', ['bonjour', 'salut', 'bonsoir', 'hello', 'hi ', 'hey', 'مرحبا', 'السلام', 'اهلا', 'أهلا']],
  ['thanks', ['merci', 'thank', 'شكرا']],
  ['help', ['aide', 'help', 'que peux', 'what can you', 'مساعدة', 'ساعد']],
  ['random', ['hasard', 'surprend', 'random', 'surprise me', 'عشوائ', 'فاجئ']],
  ['next', ['suivant', 'prochain', 'ensuite', 'apres', 'next', 'التالي', 'بعد ذلك']],
  ['who', ['qui ', 'inventeur', 'inventé', 'invente', 'equipe', 'who', 'invent', 'team', 'من اخترع', 'من ']],
  ['why', ['pourquoi', 'probleme', 'but ', 'why', 'problem', 'purpose', 'لماذا', 'مشكلة']],
  ['how', ['comment', 'fonctionne', 'marche', 'how', 'work', 'كيف', 'يعمل']],
  ['limits', ['limite', 'inconvenient', 'defaut', 'limit', 'drawback', 'weakness', 'حدود', 'عيوب']],
  ['risks', ['risque', 'danger', 'risk', 'مخاطر', 'خطر']],
  ['impact', ['impact', 'importance', 'humanite', 'change', 'pourquoi important', 'matter', 'أهمية', 'تأثير']],
  ['economic', ['economi', 'cout', 'argent', 'econom', 'cost', 'money', 'اقتصاد']],
  ['sources', ['source', 'reference', 'preuve', 'verifier', 'proof', 'مصدر', 'مراجع']],
  ['future', ['avenir', 'futur', 'demain', 'future', 'tomorrow', 'مستقبل']],
  ['anecdote', ['anecdote', 'fun fact', 'curiosite', 'طرفة', 'حكاية']],
  ['when', ['quand', 'quelle annee', 'when', 'what year', 'متى']],
  ['what', ['cette invention', 'cette oeuvre', 'quelle est', 'this invention', 'هذا الاختراع', 'quoi', "qu'est", 'qu est', 'c est', 'parle', 'explique', 'what', 'tell me', 'explain', 'ما هو', 'ما هي', 'اشرح']],
];

const STOP = new Set(('les des une pour avec dans sans plus premier premiere grand grande nouvelle nouveau entre leur '
  + 'the and for with from first new into their that this which').split(' '));

/** distinctive keywords per work, computed once (words shared by many works are ignored) */
const KEYS: Map<string, string[]> = (() => {
  const words = new Map<string, string[]>();
  const df = new Map<string, number>();
  for (const w of WORKS) {
    const src = [w.id.replace(/-/g, ' '), w.fr.name, w.en.name, w.query].join(' ');
    const set = [...new Set(norm(src).split(/[^a-z0-9؀-ۿ]+/).filter((x) => x.length >= 3 && !STOP.has(x)))];
    words.set(w.id, set);
    set.forEach((x) => df.set(x, (df.get(x) ?? 0) + 1));
  }
  for (const [id, set] of words) words.set(id, set.filter((x) => (df.get(x) ?? 0) <= 2));
  return words;
})();

export function findWork(q: string, content: ContentLang): Work | undefined {
  const n = ` ${norm(q)} `;
  let best: Work | undefined;
  let score = 0;
  for (const w of WORKS) {
    let s = 0;
    for (const k of KEYS.get(w.id) ?? []) if (n.includes(k)) s += k.length > 5 ? 2 : 1;
    const name = norm(textOf(w, content).name);
    if (name.length > 3 && n.includes(name)) s += 5;
    if (s > score) { score = s; best = w; }
  }
  return score >= 2 ? best : undefined;
}

export function findRoom(q: string): Room | undefined {
  const n = norm(q);
  const words: Record<string, string[]> = {
    tech: ['technolog', 'intelligence artificielle', ' ia ', 'artificial', ' ai ', 'ذكاء'],
    health: ['medecine', 'sante', 'science', 'medicine', 'health', 'طب', 'صحة'],
    planet: ['environnement', 'planete', 'climat', 'environment', 'planet', 'climate', 'بيئة', 'مناخ'],
    space: ['espace', 'spatial', 'space', 'فضاء'],
    mobility: ['transport', 'mobilit', 'voiture', 'avion', 'car ', 'plane', 'نقل'],
    knowledge: ['communication', 'education', 'ecole', 'school', 'تعليم', 'اتصال'],
    culture: ['art', 'culture', 'societe', 'society', 'ثقافة', 'فن'],
    future: ['futur', '2046', 'future', 'مستقبل'],
  };
  const hit = ROOMS.find((r) => words[r.id].some((k) => ` ${n} `.includes(k)));
  return hit;
}

export function intentOf(q: string): Intent {
  const n = ` ${norm(q)} `;
  for (const [intent, kws] of KW) if (kws.some((k) => n.includes(norm(k)))) return intent;
  return 'none';
}

export interface Answer {
  text: string;
  work?: Work;
  state: 'explaining' | 'surprised' | 'pointing' | 'welcome' | 'speaking';
}

const short = (s: string, max = 420) => (s.length > max ? s.slice(0, s.lastIndexOf(' ', max)) + '…' : s);

export function answer(q: string, ctx: { current?: Work; content: ContentLang; t: TFn }): Answer {
  const { t, content } = ctx;
  const intent = intentOf(q);
  const mentioned = findWork(q, content);
  const year = Number((q.match(/\b(20[0-4]\d)\b/) ?? [])[1]);
  const room = findRoom(q);

  if (intent === 'hello') return { text: t('g.a.hello') + ' ' + t('g.a.help'), state: 'welcome' };
  if (intent === 'thanks') return { text: t('g.a.thanks'), state: 'welcome' };
  if (intent === 'help') return { text: t('g.a.help'), state: 'explaining' };
  if (intent === 'random') {
    const w = randomWork(ctx.current?.id);
    return { text: t('g.random', { name: textOf(w, content).name, year: w.year }), work: w, state: 'surprised' };
  }

  // A year without a specific work → list what is exhibited that year
  if (!mentioned && YEARS.includes(year)) {
    const list = worksOfYear(year).map((w) => `« ${textOf(w, content).name} »`).join(', ');
    return { text: t('g.yearList', { year, list }), work: worksOfYear(year)[0], state: 'pointing' };
  }
  if (!mentioned && room && intent !== 'next') {
    const ws = worksOfRoom(room.id);
    const list = ws.slice(0, 5).map((w) => `« ${textOf(w, content).name} » (${w.year})`).join(', ');
    return { text: t('g.roomList', { room: t3(room.name, content), n: ws.length, list }), state: 'pointing' };
  }

  const w = mentioned ?? ctx.current;
  if (!w) {
    return { text: intent === 'none' ? t('g.notFound') : t('g.pickWork'), state: 'explaining' };
  }
  const x = textOf(w, content);
  const warn = w.fiction ? ' ' + t('g.fictionWarn') : '';
  switch (intent) {
    case 'next': {
      const n = nextWork(w.id);
      return { text: t('g.a.next', { name: textOf(n, content).name, year: n.year }), work: n, state: 'pointing' };
    }
    case 'who': return { text: t('g.a.who', { text: x.people }) + warn, work: w, state: 'explaining' };
    case 'why': return { text: t('g.a.why', { text: x.problem }), work: w, state: 'explaining' };
    case 'how': return { text: t('g.a.how', { text: short(x.how) }) + warn, work: w, state: 'explaining' };
    case 'impact': return { text: t('g.a.impact', { text: x.importance }), work: w, state: 'explaining' };
    case 'limits': return { text: t('g.a.limits', { text: x.limits.join(' · ') }), work: w, state: 'explaining' };
    case 'risks': return { text: t('g.a.risks', { text: x.risks.join(' · ') }), work: w, state: 'explaining' };
    case 'economic': return { text: t('g.a.economic', { text: x.economic }), work: w, state: 'explaining' };
    case 'sources': return { text: t('g.a.sources', { text: w.sources.map((s) => s.label).join(' · ') }), work: w, state: 'explaining' };
    case 'future': return { text: t('g.a.future', { text: x.future }), work: w, state: 'explaining' };
    case 'anecdote': return { text: t('g.a.anecdote', { text: x.anecdote }), work: w, state: 'surprised' };
    case 'when': return { text: t('g.a.when', { name: x.name, year: w.year, text: x.context }), work: w, state: 'explaining' };
    case 'what':
      return { text: t('g.a.what', { name: x.name, year: w.year, text: x.overview }) + warn, work: w, state: 'explaining' };
    default:
      if (mentioned) return { text: t('g.a.what', { name: x.name, year: w.year, text: x.overview }) + warn, work: w, state: 'explaining' };
      return { text: t('g.notFound'), state: 'explaining' };
  }
}
