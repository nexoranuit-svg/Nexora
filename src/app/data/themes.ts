import type { L, ThemeId } from './types';

export interface Theme {
  id: ThemeId;
  name: L;
  /** value of public.categories.id used when a visitor proposes an idea in this theme */
  category: string;
}

export const THEMES: Theme[] = [
  { id: 'health', name: { fr: 'Santé & vivant', ar: 'الصحة والحياة', en: 'Health & life' }, category: 'medicine' },
  { id: 'universe', name: { fr: 'Univers & espace', ar: 'الكون والفضاء', en: 'Universe & space' }, category: 'space' },
  { id: 'planet', name: { fr: 'Planète & énergie', ar: 'الكوكب والطاقة', en: 'Planet & energy' }, category: 'energy' },
  { id: 'digital', name: { fr: 'Numérique & société', ar: 'الرقمي والمجتمع', en: 'Digital & society' }, category: 'technology' },
];

export const THEME: Record<ThemeId, Theme> = Object.fromEntries(THEMES.map((t) => [t.id, t])) as Record<ThemeId, Theme>;
/** reverse lookup for approved ideas coming from the database */
export const THEME_OF_CATEGORY: Record<string, ThemeId> = {
  medicine: 'health', space: 'universe', energy: 'planet', technology: 'digital',
  communications: 'digital', ai: 'digital', engineering: 'planet', everyday: 'digital',
};
