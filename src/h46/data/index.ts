import type { ContentLang } from '../i18n/languages';
import type { Era, Room, T3, Work, WorkText } from './types';
import { ROOMS, roomById } from './rooms';
import { WORKS_2006_2015 } from './works-2006-2015';
import { WORKS_2016_2021 } from './works-2016-2021';
import { WORKS_2022_2026 } from './works-2022-2026';
import { WORKS_FUTURE } from './works-future';
import { WORKS_AR } from './works-ar';
import { YEAR_CONTEXT } from './years';

export * from './types';
export { ROOMS, roomById, YEAR_CONTEXT };

export const FIRST_YEAR = 2006;
export const LAST_YEAR = 2046;
export const YEARS: number[] = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i);

export const WORKS: Work[] = [...WORKS_2006_2015, ...WORKS_2016_2021, ...WORKS_2022_2026, ...WORKS_FUTURE].sort(
  (a, b) => a.year - b.year,
);

const byId = new Map(WORKS.map((w) => [w.id, w]));
export const workById = (id: string) => byId.get(id);
export const worksOfYear = (y: number) => WORKS.filter((w) => w.year === y);
export const worksOfRoom = (room: string) =>
  room === 'future' ? WORKS.filter((w) => w.fiction) : WORKS.filter((w) => w.room === room);
export const eraOf = (year: number): Era => (year < 2026 ? 'past' : year === 2026 ? 'present' : 'future');
export const roomsOfWork = (w: Work): Room[] => [roomById(w.room)!, ...(w.fiction ? [roomById('future')!] : [])];

/** Every year 2006–2046 must have at least one work. Checked at start-up and in the test script. */
export const MISSING_YEARS = YEARS.filter((y) => !WORKS.some((w) => w.year === y));
if (MISSING_YEARS.length) console.error('[HUMANITY 2046] years without any work:', MISSING_YEARS);

export interface ResolvedText extends WorkText {
  /** language each field is really displayed in */
  langOf: (field: keyof WorkText) => ContentLang;
  /** true when some fields fall back to another language */
  partial: boolean;
}

/** Text of a work in the requested content language, falling back field by field (ar → fr). */
export function textOf(w: Work, lang: ContentLang): ResolvedText {
  if (lang === 'fr' || lang === 'en') {
    return { ...w[lang], langOf: () => lang, partial: false };
  }
  const ar = WORKS_AR[w.id] ?? {};
  const merged = { ...w.fr, ...ar } as WorkText;
  return {
    ...merged,
    langOf: (f) => (f in ar ? 'ar' : 'fr'),
    partial: true,
  };
}

export const t3 = (v: T3, lang: ContentLang) => v[lang] || v.en;

export function nextWork(id: string, dir: 1 | -1 = 1, list: Work[] = WORKS): Work {
  const i = list.findIndex((w) => w.id === id);
  return list[(i + dir + list.length) % list.length];
}

export const randomWork = (exclude?: string) => {
  const pool = WORKS.filter((w) => w.id !== exclude);
  return pool[Math.floor(Math.random() * pool.length)];
};

/** Accent-insensitive normalisation used by search and the Guide. */
export const norm = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'`«»“”"()]/g, ' ');

/** Search across names, years, people, categories and descriptions in fr + en (+ ar). */
export function searchWorks(q: string, lang: ContentLang): Work[] {
  const terms = norm(q).split(/\s+/).filter(Boolean);
  if (!terms.length) return WORKS;
  return WORKS.map((w) => {
    const t = textOf(w, lang);
    const hay = norm([
      w.year, w.id, w.query, t.name, t.category, t.people, t.place, t.overview, t.tech.join(' '),
      w.fr.name, w.en.name, w.fr.people, w.fr.category, w.en.category, WORKS_AR[w.id]?.name ?? '',
    ].join(' '));
    const name = norm(`${t.name} ${w.fr.name} ${w.en.name}`);
    let score = 0;
    for (const term of terms) {
      if (!hay.includes(term)) return null;
      score += name.includes(term) ? 3 : String(w.year) === term ? 5 : 1;
    }
    return { w, score };
  })
    .filter((x): x is { w: Work; score: number } => !!x)
    .sort((a, b) => b.score - a.score || a.w.year - b.w.year)
    .map((x) => x.w);
}
