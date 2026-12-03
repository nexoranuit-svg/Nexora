export type Lang = 'fr' | 'en';
export type L = Record<Lang, string>;

/** past = documented (2006–2025) · present = documented, 2026 · future = imagined scenario (2027–2046) */
export type Era = 'past' | 'present' | 'future';
export type ThemeId = 'health' | 'universe' | 'planet' | 'digital';

/**
 * institution = official body (agency, ministry, prize committee, company press release)
 * paper       = peer-reviewed scientific publication (cited by DOI)
 * secondary   = encyclopaedia or press summary — never the only source
 */
export type SourceKind = 'institution' | 'paper' | 'secondary';

export interface Source {
  title: string;
  /** individual author(s) exactly as published; null when the source names none */
  author: string | null;
  publisher: string;
  year: number;
  url: string;
  kind: SourceKind;
}

export interface Exhibit {
  id: string;
  era: Era;
  year: number;
  theme: ThemeId;
  /** Lucide icon name (src/app/icons.tsx) */
  icon: string;
  /** key of the original SVG illustration (src/app/art/motifs.tsx) */
  art: string;
  /** future scenarios only: how far today's science is from it (1 = idea, 5 = almost there) */
  maturity?: 1 | 2 | 3 | 4 | 5;
  title: L;
  date: L;
  by: L;
  /** Ce qui s'est passé — or, for a scenario, what we imagine */
  what: L;
  how: L;
  why: L;
  impact: L;
  limits: L;
  /** future scenarios only: what exists today (supported by the sources) */
  basis?: L;
  question: L;
  sources: Source[];
}
