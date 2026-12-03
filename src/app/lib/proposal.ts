/*
 * A visitor's suggestion, stored in the EXISTING table public.submissions without any schema change.
 * The table has no columns for year, impact, source, author/institution or language, so these are kept as
 * tagged lines inside the `description` column (max 1,200 characters, enforced by the database):
 *
 *   {what was achieved}
 *   [impact] …
 *   [year] 2021
 *   [source] https://…
 *   [by] …
 *   [lang] fr
 *
 * `problem` holds "why it matters". Suggestions sent before this format are shown as plain text.
 */
export type ProposalLang = 'fr' | 'ar' | 'en';

export interface Proposal {
  title: string;
  year: number;
  field: string;
  short: string;
  why: string;
  impact: string;
  source: string;
  by: string;
  lang: ProposalLang;
  name: string;
}

export const P_LIMITS = {
  title: [3, 100], short: [20, 360], why: [20, 500], impact: [20, 360], source: [12, 300], by: [2, 100], name: [0, 60],
} as const;
export const YEARS = [2006, 2026] as const;
const TAGS = ['impact', 'year', 'source', 'by', 'lang'] as const;
type Tag = (typeof TAGS)[number];

/** one line, no tag look-alikes, no control characters */
export function clean(s: string): string {
  return s.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/^\[+/, '');
}

export function isHttpsUrl(s: string): boolean {
  if (!/^https:\/\/[^\s]+$/.test(s)) return false;
  try { const u = new URL(s); return u.protocol === 'https:' && u.hostname.includes('.'); } catch { return false; }
}

export type ProblemKey = 'required' | 'min' | 'max' | 'year' | 'url';
export interface Problem { key: ProblemKey; n?: number }

/** Validates one field. Returns null when the value is acceptable. */
export function check(field: keyof typeof P_LIMITS | 'year' | 'field', raw: string): Problem | null {
  const v = clean(raw);
  if (field === 'year') {
    const y = Number(v);
    return /^\d{4}$/.test(v) && y >= YEARS[0] && y <= YEARS[1] ? null : { key: 'year' };
  }
  if (field === 'field') return v ? null : { key: 'required' };
  const [min, max] = P_LIMITS[field];
  if (!v) return min > 0 ? { key: 'required' } : null;
  if (v.length < min) return { key: 'min', n: min };
  if (v.length > max) return { key: 'max', n: max };
  if (field === 'source' && !isHttpsUrl(v)) return { key: 'url' };
  return null;
}

export function encodeDescription(p: Pick<Proposal, 'short' | 'impact' | 'year' | 'source' | 'by' | 'lang'>): string {
  return [
    clean(p.short),
    `[impact] ${clean(p.impact)}`,
    `[year] ${p.year}`,
    `[source] ${clean(p.source)}`,
    `[by] ${clean(p.by)}`,
    `[lang] ${p.lang}`,
  ].join('\n');
}

export interface Parsed { short: string; impact?: string; year?: number; source?: string; by?: string; lang?: ProposalLang }

export function parseDescription(d: string): Parsed {
  const lines = d.split('\n');
  const body: string[] = [];
  const tags: Partial<Record<Tag, string>> = {};
  for (const line of lines) {
    const m = line.match(/^\[(impact|year|source|by|lang)\] ?(.*)$/);
    if (m) tags[m[1] as Tag] = m[2].trim();
    else body.push(line);
  }
  const year = tags.year && /^\d{4}$/.test(tags.year) ? Number(tags.year) : undefined;
  const lang = tags.lang === 'fr' || tags.lang === 'ar' || tags.lang === 'en' ? tags.lang : undefined;
  return {
    short: body.join('\n').trim(),
    impact: tags.impact || undefined,
    year,
    // only ever rendered as a link when it is a clean https URL
    source: tags.source && isHttpsUrl(tags.source) ? tags.source : undefined,
    by: tags.by || undefined,
    lang,
  };
}

export function toRow(p: Proposal) {
  return {
    title: clean(p.title),
    problem: clean(p.why),
    description: encodeDescription(p),
    category_id: p.field,
    author_name: clean(p.name) || null,
    world: 'past' as const, // real achievements 2006–2026 (allowed values: past | future)
  };
}
