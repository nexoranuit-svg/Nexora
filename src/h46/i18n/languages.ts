/**
 * Registry of every language the museum knows about.
 *
 * status
 *  - complete : the whole interface has a translation file (fr, en, ar)
 *  - partial  : the core interface (door, welcome, navigation, eras, Guide button) has a machine-assisted,
 *               non-certified translation; every other string falls back (usually to English)
 *  - fallback : no translation yet — the interface is shown in `fallback` and the visitor is told so
 *
 * content: the language actually used for the exhibit sheets (fr / en / ar are written in full;
 * Arabic covers names, summaries, key ideas and the Guide's tips, the rest falls back to French).
 *
 * To add a language: add an entry here, then a file in ./locales/<code>.ts (see README).
 */
export type ContentLang = 'fr' | 'en' | 'ar';
export type LangStatus = 'complete' | 'partial' | 'fallback';

export interface LangInfo {
  code: string;
  native: string;
  name: string; // English name
  dir: 'ltr' | 'rtl';
  status: LangStatus;
  fallback: string; // UI fallback language code
  content: ContentLang;
  speech: string[]; // BCP-47 prefixes to look for in the browser voices
  aliases?: string[]; // browser language tags that map here
  mr?: boolean; // featured for Mauritania
  font?: 'arabic' | 'hebrew' | 'cjk' | 'indic' | 'thai' | 'ethiopic';
}

const L = (
  code: string, native: string, name: string, status: LangStatus, opts: Partial<LangInfo> = {},
): LangInfo => ({
  code, native, name, status,
  dir: 'ltr', fallback: 'en', content: 'en', speech: [code], ...opts,
});

export const LANGUAGES: LangInfo[] = [
  L('ar', 'العربية', 'Arabic', 'complete', { dir: 'rtl', content: 'ar', fallback: 'fr', speech: ['ar'], mr: true, font: 'arabic' }),
  L('fr', 'Français', 'French', 'complete', { content: 'fr', speech: ['fr'], mr: true }),
  L('en', 'English', 'English', 'complete', { speech: ['en'] }),
  L('es', 'Español', 'Spanish', 'partial', { speech: ['es'] }),
  L('de', 'Deutsch', 'German', 'partial', { speech: ['de'] }),
  L('pt', 'Português', 'Portuguese', 'partial', { speech: ['pt'] }),
  L('it', 'Italiano', 'Italian', 'partial', { speech: ['it'] }),
  L('zh-Hans', '简体中文', 'Chinese (Simplified)', 'partial', { speech: ['zh-CN', 'cmn-Hans', 'zh'], aliases: ['zh', 'zh-cn', 'zh-sg', 'zh-hans'], font: 'cjk' }),
  L('zh-Hant', '繁體中文', 'Chinese (Traditional)', 'partial', { speech: ['zh-TW', 'zh-HK', 'cmn-Hant'], aliases: ['zh-tw', 'zh-hk', 'zh-mo', 'zh-hant'], font: 'cjk' }),
  L('ja', '日本語', 'Japanese', 'partial', { speech: ['ja'], font: 'cjk' }),
  L('ko', '한국어', 'Korean', 'partial', { speech: ['ko'], font: 'cjk' }),
  L('ru', 'Русский', 'Russian', 'partial', { speech: ['ru'] }),
  L('hi', 'हिन्दी', 'Hindi', 'partial', { speech: ['hi'], font: 'indic' }),
  L('ur', 'اردو', 'Urdu', 'partial', { dir: 'rtl', speech: ['ur'], font: 'arabic' }),
  L('tr', 'Türkçe', 'Turkish', 'partial', { speech: ['tr'] }),
  L('nl', 'Nederlands', 'Dutch', 'partial', { speech: ['nl'] }),
  L('sv', 'Svenska', 'Swedish', 'partial', { speech: ['sv'] }),
  L('nb', 'Norsk', 'Norwegian', 'partial', { speech: ['nb', 'no'], aliases: ['no', 'nn', 'nb'] }),
  L('da', 'Dansk', 'Danish', 'partial', { speech: ['da'] }),
  L('fi', 'Suomi', 'Finnish', 'partial', { speech: ['fi'] }),
  L('pl', 'Polski', 'Polish', 'partial', { speech: ['pl'] }),
  L('uk', 'Українська', 'Ukrainian', 'partial', { speech: ['uk'] }),
  L('el', 'Ελληνικά', 'Greek', 'partial', { speech: ['el'] }),
  L('he', 'עברית', 'Hebrew', 'partial', { dir: 'rtl', speech: ['he', 'iw'], aliases: ['iw'], font: 'hebrew' }),
  L('id', 'Bahasa Indonesia', 'Indonesian', 'partial', { speech: ['id', 'in'], aliases: ['in'] }),
  L('ms', 'Bahasa Melayu', 'Malay', 'partial', { speech: ['ms'] }),
  L('th', 'ไทย', 'Thai', 'partial', { speech: ['th'], font: 'thai' }),
  L('vi', 'Tiếng Việt', 'Vietnamese', 'partial', { speech: ['vi'] }),
  L('bn', 'বাংলা', 'Bengali', 'partial', { speech: ['bn'], font: 'indic' }),
  L('sw', 'Kiswahili', 'Swahili', 'partial', { speech: ['sw'] }),
  L('fa', 'فارسی', 'Persian', 'partial', { dir: 'rtl', speech: ['fa'], font: 'arabic' }),
  L('ro', 'Română', 'Romanian', 'partial', { speech: ['ro'] }),
  L('cs', 'Čeština', 'Czech', 'partial', { speech: ['cs'] }),
  L('hu', 'Magyar', 'Hungarian', 'partial', { speech: ['hu'] }),
  L('ta', 'தமிழ்', 'Tamil', 'partial', { speech: ['ta'], font: 'indic' }),
  L('am', 'አማርኛ', 'Amharic', 'fallback', { speech: ['am'], font: 'ethiopic' }),
  L('so', 'Soomaali', 'Somali', 'fallback', { speech: ['so'] }),
  L('ha', 'Hausa', 'Hausa', 'fallback', { speech: ['ha'] }),
  L('yo', 'Yorùbá', 'Yoruba', 'fallback', { speech: ['yo'] }),
  L('wo', 'Wolof', 'Wolof', 'fallback', { speech: ['wo'], fallback: 'fr', content: 'fr', mr: true }),
  L('ff', 'Pulaar', 'Pulaar', 'fallback', { speech: ['ff', 'fuc'], aliases: ['fuc', 'ff'], fallback: 'fr', content: 'fr', mr: true }),
  L('mey', 'الحسانية', 'Hassaniya', 'fallback', { dir: 'rtl', speech: ['ar'], fallback: 'ar', content: 'ar', mr: true, font: 'arabic' }),
  L('snk', 'Soninkanxaane', 'Soninke', 'fallback', { speech: ['snk'], fallback: 'fr', content: 'fr', mr: true }),
];

export const DEFAULT_LANG = 'fr';
export const MR_LANGS = ['ar', 'fr', 'mey', 'ff', 'wo', 'snk'];

const byCode = new Map(LANGUAGES.map((l) => [l.code.toLowerCase(), l]));
export const langInfo = (code: string): LangInfo => byCode.get(code.toLowerCase()) ?? byCode.get(DEFAULT_LANG)!;

/** Map one browser language tag (e.g. "ja-JP", "zh-TW", "ar-MR") to a supported language. */
export function matchTag(tag: string): LangInfo | undefined {
  const t = tag.toLowerCase();
  for (const l of LANGUAGES) {
    if (l.code.toLowerCase() === t || l.aliases?.includes(t)) return l;
  }
  const base = t.split('-')[0];
  // Chinese without script: Taiwan / Hong Kong / Macau use Traditional
  if (base === 'zh') return byCode.get(/-(tw|hk|mo)\b/.test(t) ? 'zh-hant' : 'zh-hans');
  for (const l of LANGUAGES) {
    if (l.code.toLowerCase() === base || l.aliases?.includes(base)) return l;
  }
  return undefined;
}

/**
 * Browser language preferences come first (never geolocation). Returns the first supported
 * language in the visitor's list, and whether their tags point to Mauritania (e.g. "ar-MR").
 */
export function detectFromBrowser(): { lang: LangInfo; tag: string; mauritania: boolean } {
  const tags: string[] =
    (typeof navigator !== 'undefined' && (navigator.languages?.length ? [...navigator.languages] : [navigator.language])) || [];
  const mauritania = tags.some((t) => /-mr\b/i.test(t) || /^(mey|snk|fuc)\b/i.test(t));
  for (const tag of tags) {
    const m = tag && matchTag(tag);
    if (m) return { lang: m, tag, mauritania };
  }
  return { lang: langInfo(DEFAULT_LANG), tag: tags[0] || '', mauritania };
}
