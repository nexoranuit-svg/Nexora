/*
 * Light NLP for NEXORA AI: no model, no dependency, a few kilobytes.
 * - normalisation for Latin (accents folded) and Arabic script (diacritics, alef / yaa / taa marbuta variants);
 * - tokenisation, stop words and a light suffix stemmer (FR / EN) or prefix stripper (Arabic / Hassaniya);
 * - sentence splitting and a language guess.
 */
import type { AiLang } from './types';

const AR_DIACRITICS = /[ؐ-ًؚ-ٰٟۖ-ۭـ]/g; // tashkeel + tatweel

export function isArabicScript(s: string): boolean {
  return /[؀-ۿ]/.test(s);
}

export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // Latin accents
    .normalize('NFC')
    .replace(AR_DIACRITICS, '')
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[’'`]/g, ' ');
}

const STOP = new Set(
  (
    // français
    'le la les l un une des de du d et ou en au aux a à est sont été être ce cet cette ces se sa son ses leur leurs lui elle il ils elles on nous vous je tu me te mon ma mes ton ta tes ' +
    'que qui quoi dont où ne pas plus par pour sur dans avec sans sous entre vers chez y c qu s n j m t si mais donc or ni car comme tout tous toute toutes très aussi ' +
    'quel quelle quels quelles est-ce estce fait faire peux peut pouvez dire dis moi explique expliquer expliquee parle parler savoir veux voudrais simplement simple bien svp stp ' +
    // english
    'the a an of and or to in on at for from by with without is are was were be been being this that these those it its as into about than then so not no ' +
    'what which who whom whose when where why how do does did can could would should will shall may might me my you your i we our they their tell explain explained about please simply simple ' +
    // arabic (normalised forms)
    'في من الي علي عن ما ماذا هل هو هي هذا هذه ذلك تلك التي الذي الذين ان او ثم كان كانت مع لا لم لن قد كل بين عند اي ايضا لي لك انا انت نحن هم ' +
    'اشرح اشرحلي اخبرني قل كيف لماذا متي اين شو ببساطه بسهوله ' +
    // hassaniya (common function words, Arabic script)
    'شنهو شنهي اشنهو اشنهي ذاك ذيك ذو ذي الا ال گول اگول عاد اعل منين امنين كيفاش اشحال'
  ).split(/\s+/),
);

const AR_PREFIXES = ['وال', 'بال', 'كال', 'فال', 'لل', 'ال', 'و'];
const AR_SUFFIXES = ['ات', 'ون', 'ين', 'ها', 'هم', 'ان', 'يه', 'ه', 'ي'];

/** Light stemmer: enough to match "vaccins"/"vaccin", "satellites"/"satellite", "اللقاحات"/"لقاح". */
export function stem(w: string): string {
  if (isArabicScript(w)) {
    let x = w;
    for (const p of AR_PREFIXES) if (x.startsWith(p) && x.length - p.length >= (p.length === 1 ? 4 : 3)) { x = x.slice(p.length); break; }
    for (let pass = 0; pass < 2; pass++) {
      const s = AR_SUFFIXES.find((suf) => x.endsWith(suf) && x.length - suf.length >= 3);
      if (!s) break;
      x = x.slice(0, -s.length);
    }
    return x;
  }
  if (w.length <= 4) return w;
  for (const s of ['ements', 'ement', 'ations', 'ation', 'ments', 'ment', 'ities', 'ity', 'ings', 'ing', 'ives', 'ive', 'iques', 'ique', 'euses', 'euse', 'eurs', 'eur', 'ies', 'es', 'ed', 'ly', 's', 'x', 'e']) {
    if (w.endsWith(s) && w.length - s.length >= 4) return w.slice(0, -s.length);
  }
  return w;
}

export function tokens(s: string, keepStop = false): string[] {
  const out: string[] = [];
  for (const raw of normalize(s).split(/[^\p{L}\p{N}]+/u)) {
    if (!raw || (raw.length < 2 && !/^\d$/.test(raw))) continue;
    if (!keepStop && STOP.has(raw)) continue;
    out.push(stem(raw));
  }
  return out;
}

export function sentences(text: string): string[] {
  return text
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?؟。])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 1);
}

const FR = /\b(le|la|les|des|est|une|du|et|pour|dans|avec|qui|que|pas|sur|ce|cette|quoi|comment|pourquoi)\b/g;
const EN = /\b(the|is|are|and|of|to|what|how|why|with|this|that|for|on|in|was|it)\b/g;
const HSN = /(شنهو|شنهي|اشنهو|اشنهي|منين|كيفاش|اشحال|گ|ﭬ|ابلا|امنادم)/g;

/** Guess the language of a message. Arabic script → Arabic, or Hassaniya when typical Hassaniya words appear. */
export function detectLang(s: string, fallback: AiLang): AiLang {
  if (isArabicScript(s)) return (s.match(HSN)?.length ?? 0) >= 1 ? 'hsn' : 'ar';
  const t = s.toLowerCase();
  const fr = t.match(FR)?.length ?? 0;
  const en = t.match(EN)?.length ?? 0;
  if (fr === en) return fallback === 'ar' || fallback === 'hsn' ? 'fr' : fallback;
  return fr > en ? 'fr' : 'en';
}
