/*
 * Builds the local knowledge base from data already shipped with the museum (no extra download):
 *  - 29 museum entries in French and English (+ Arabic short versions), with their real sources;
 *  - rooms, collections and guided tours (orientation);
 *  - the NEXORA guide and the national topic pack.
 */
import { EXHIBITS } from '../../data/exhibits';
import { COLLECTIONS, ROOMS, TOURS, roomEntries } from '../../data/museum';
import type { Doc, DocSource } from '../types';
import { GUIDE } from './guide';
import { MUSEUM_AR } from './museum-ar';
import { NATIONAL_DOCS, TOPIC } from './national';

const titleOf = (id: string, lang: 'fr' | 'en') => EXHIBITS.find((e) => e.id === id)?.title[lang] ?? id;

function museumDocs(): Doc[] {
  const out: Doc[] = [];
  for (const e of EXHIBITS) {
    const sources: DocSource[] = e.sources.map((s) => ({ title: s.title, publisher: s.publisher, url: s.url }));
    const scenario = e.era === 'future';
    for (const lang of ['fr', 'en'] as const) {
      const parts = [e.what[lang], e.how[lang], e.why[lang], e.impact[lang]];
      if (e.basis) parts.push(e.basis[lang]);
      parts.push(e.limits[lang]);
      out.push({
        id: `museum:${e.id}:${lang}`, kind: 'museum', lang, title: e.title[lang], body: parts.join(' '),
        tags: `${e.year} ${e.by[lang]} ${e.date[lang]} ${e.id.replace(/-/g, ' ')}`,
        href: `#/exhibit/${e.id}`, sources, scenario, year: e.year,
      });
    }
    const ar = MUSEUM_AR[e.id];
    if (ar) out.push({ id: `museum:${e.id}:ar`, kind: 'museum', lang: 'ar', title: ar.title, body: ar.what, tags: `${e.year} ${ar.tags ?? ''} ${e.title.fr} ${e.title.en}`, href: `#/exhibit/${e.id}`, sources, scenario, year: e.year });
  }
  for (const lang of ['fr', 'en'] as const) {
    for (const r of ROOMS) {
      out.push({ id: `room:${r.id}:${lang}`, kind: 'museum', lang, title: r.name[lang], body: `${r.intro[lang]} ${roomEntries(r).map((x) => x.title[lang]).join(', ')}.`, tags: lang === 'fr' ? 'salle visiter' : 'room visit', href: `#/rooms/${r.id}` });
    }
    for (const c of COLLECTIONS) {
      out.push({ id: `collection:${c.id}:${lang}`, kind: 'museum', lang, title: c.name[lang], body: `${c.angle[lang]} ${c.ids.map((i) => titleOf(i, lang)).join(', ')}.`, tags: lang === 'fr' ? 'collection insolite' : 'unusual collection', href: `#/collections/${c.id}` });
    }
    for (const t of TOURS) {
      const label = lang === 'fr' ? `Visite guidée de ${t.minutes} minute${t.minutes > 1 ? 's' : ''} : ${t.name.fr}` : `${t.minutes}-minute guided tour: ${t.name.en}`;
      out.push({ id: `tour:${t.minutes}:${lang}`, kind: 'museum', lang, title: label, body: `${t.intro[lang]} ${t.ids.map((i) => titleOf(i, lang)).join(', ')}.`, tags: `${t.minutes} min minutes ${lang === 'fr' ? 'visite guidee parcours' : 'guided tour'}`, href: `#/tours/${t.minutes}` });
    }
  }
  return out;
}

export function builtinDocs(): Doc[] {
  return [...(TOPIC.includeMuseum ? museumDocs() : []), ...GUIDE, ...NATIONAL_DOCS];
}
