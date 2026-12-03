import type { Source } from './types';

export const wiki = (title: string): Source => ({
  label: `Wikipedia — ${decodeURIComponent(title).replace(/_/g, ' ')}`,
  url: `https://en.wikipedia.org/wiki/${title}`,
});
export const wikiFr = (title: string): Source => ({
  label: `Wikipédia (fr) — ${decodeURIComponent(title).replace(/_/g, ' ')}`,
  url: `https://fr.wikipedia.org/wiki/${title}`,
});
export const nobel = (field: 'physics' | 'chemistry' | 'medicine', year: number): Source => ({
  label: `NobelPrize.org — ${field} ${year}`,
  url: `https://www.nobelprize.org/prizes/${field}/${year}/summary/`,
});
export const site = (label: string, url: string): Source => ({ label, url });
