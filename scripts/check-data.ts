/*
 * `npm test` — integrity checks for the museum content and the interface strings.
 * Fails (exit code 1) on the first category of error, listing every problem found.
 */
import { EXHIBITS, JOURNEY, BY_ID } from '../src/app/data/exhibits';
import { THEMES } from '../src/app/data/themes';
import { UI, fold, tr } from '../src/app/i18n';
import { MOTIFS } from '../src/app/art/motifs';
import { ICONS } from '../src/app/icons';
import { parseRoute } from '../src/app/lib/router';
import { METHOD_TEXT } from '../src/app/pages/Method';
import type { L, Lang } from '../src/app/data/types';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const LANGS: Lang[] = ['fr', 'ar', 'en'];
const errors: string[] = [];
let checks = 0;
const ok = (cond: unknown, msg: string) => { checks++; if (!cond) errors.push(msg); };
const ARABIC = /[؀-ۿ]/;

function checkL(v: L | undefined, where: string, names = false) {
  ok(v, `${where}: missing`);
  if (!v) return;
  for (const l of LANGS) ok(typeof v[l] === 'string' && v[l].trim().length > 0, `${where}.${l}: empty`);
  ok(ARABIC.test(v.ar), `${where}.ar: not written in Arabic`);
  ok(!ARABIC.test(v.fr) && !ARABIC.test(v.en), `${where}: Arabic text in fr/en`);
  ok(names || v.fr !== v.en || /^[\d\s–-]+$/.test(v.fr) || v.fr.length < 25, `${where}: fr and en identical (untranslated?)`);
}

// ── Exhibits ──
const ids = new Set<string>();
for (const e of EXHIBITS) {
  const w = `exhibit "${e.id}"`;
  ok(!ids.has(e.id), `${w}: duplicate id`); ids.add(e.id);
  ok(/^[a-z0-9-]+$/.test(e.id), `${w}: id must be kebab-case`);
  ok(THEMES.some((t) => t.id === e.theme), `${w}: unknown theme ${e.theme}`);
  ok(MOTIFS[e.art], `${w}: unknown illustration "${e.art}"`);
  ok(ICONS[e.icon], `${w}: unknown icon "${e.icon}"`);
  for (const k of ['title', 'date', 'by', 'what', 'how', 'why', 'impact', 'limits', 'question'] as const) checkL(e[k], `${w}.${k}`, k === 'by');
  for (const l of LANGS) ok(/[?؟]\s*$/.test(e.question[l]), `${w}.question.${l}: must be a question`);

  if (e.era === 'past') ok(e.year >= 2006 && e.year <= 2025, `${w}: documented works must be dated 2006–2025`);
  if (e.era === 'present') ok(e.year === 2026, `${w}: present must be 2026`);
  if (e.era === 'future') {
    ok(e.year >= 2027 && e.year <= 2046, `${w}: scenarios must be dated 2027–2046`);
    ok(e.maturity && e.maturity >= 1 && e.maturity <= 5, `${w}: scenario needs a maturity 1–5`);
    checkL(e.basis, `${w}.basis`);
    // a scenario must say it is imagined, in every language
    ok(/imagin/i.test(e.what.fr) && /imagin/i.test(e.what.en) && /نتخيّل|نتخيل/.test(e.what.ar), `${w}.what: scenario must be worded as imagined`);
    ok(/Scénario/.test(e.date.fr) && /Scenario/.test(e.date.en) && /سيناريو/.test(e.date.ar), `${w}.date: must say "scenario"`);
  } else {
    ok(!e.maturity && !e.basis, `${w}: maturity/basis are for scenarios only`);
    ok(!/imagin/i.test(e.what.fr + e.what.en), `${w}: documented work worded as imagined`);
  }

  // ── Sources ──
  ok(e.sources.length >= 1, `${w}: no source`);
  ok(e.sources.some((s) => s.kind !== 'secondary'), `${w}: needs at least one institutional or peer-reviewed source`);
  const urls = new Set<string>();
  for (const s of e.sources) {
    const sw = `${w} source "${s.title}"`;
    ok(!urls.has(s.url), `${sw}: duplicate`); urls.add(s.url);
    ok(/^https:\/\/[^\s]+$/.test(s.url), `${sw}: url must be https`);
    ok(!/wikipedia\.org/.test(s.url) || s.kind === 'secondary', `${sw}: Wikipedia can only be secondary`);
    ok(s.title.trim().length > 3, `${sw}: title`);
    ok(s.publisher.trim().length > 1, `${sw}: publisher`);
    ok(s.author === null || s.author.trim().length > 1, `${sw}: author must be null or a name`);
    ok(s.year >= 2006 && s.year <= 2026, `${sw}: year`);
    ok(s.kind !== 'paper' || s.url.startsWith('https://doi.org/') || s.url.includes('papers.nips.cc'), `${sw}: papers are cited by DOI`);
    ok(!ARABIC.test(s.title + s.publisher), `${sw}: keep the original title/publisher`);
  }
}
ok(EXHIBITS.some((e) => e.era === 'past') && EXHIBITS.some((e) => e.era === 'present') && EXHIBITS.some((e) => e.era === 'future'), 'collection must cover past, 2026 and future');
for (const th of THEMES) ok(EXHIBITS.some((e) => e.theme === th.id), `theme ${th.id} has no exhibit`);

// ── Journey: real past → 2026 → imagined future ──
ok(JOURNEY.length === 3, 'journey must have 3 stops');
ok(BY_ID[JOURNEY[0]]?.era === 'past' && BY_ID[JOURNEY[1]]?.era === 'present' && BY_ID[JOURNEY[2]]?.era === 'future', 'journey must go past → present → future');

// ── Interface strings ──
for (const [k, v] of Object.entries(UI)) {
  checkL(v as L, `UI.${k}`);
  const vars = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
  ok(vars(v.fr) === vars(v.ar) && vars(v.fr) === vars(v.en), `UI.${k}: placeholders differ between languages`);
}
ok(tr('fr', 'ctaExplore', { n: 3 }).includes('3'), 'tr() must substitute placeholders');
for (const [k, v] of Object.entries(METHOD_TEXT)) {
  for (const x of Array.isArray(v) ? v : [v]) checkL(x as L, `Method.${k}`);
}

// ── Search folding ──
ok(fold('Énergie') === 'energie', 'fold: Latin accents');
ok(fold('الْقَمَر') === 'القمر', 'fold: Arabic diacritics');
ok(fold('أرتيميس') === fold('ارتيميس'), 'fold: hamza variants');

// ── Routing (old links keep working) ──
const g = globalThis as unknown as { location: { hash: string } };
g.location = { hash: '' };
ok(parseRoute('#/').page === 'home', 'route: home');
ok(parseRoute('#/exhibit/crispr').page === 'exhibit', 'route: exhibit');
ok(parseRoute('#/work/crispr').page === 'exhibit', 'route: old #/work links');
ok(parseRoute('#/exhibit/nope').page === 'explore', 'route: unknown exhibit → explore');
ok(parseRoute('#/years/2012').page === 'explore', 'route: old #/years links');
const ex = parseRoute('#/explore?q=lune&era=future&theme=universe');
ok(ex.page === 'explore' && ex.q === 'lune' && ex.era === 'future' && ex.theme === 'universe', 'route: explore filters');
ok(parseRoute('#/zzz').page === 'notfound', 'route: 404');

// ── index.html: no external font service, description matches the collection ──
const html = readFileSync(join(process.cwd(), 'index.html'), 'utf8');
ok(!/fonts\.(googleapis|gstatic)\.com/.test(html), 'index.html must not load Google Fonts');
const css = readFileSync(join(process.cwd(), 'src/app/styles.css'), 'utf8');
ok(!/@import|@font-face|url\(https?:/.test(css), 'styles.css must not download fonts or remote resources');
const cnt = { past: 0, present: 0, future: 0 } as Record<string, number>;
for (const e of EXHIBITS) cnt[e.era]++;
const desc = html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? '';
ok(desc.includes(`${EXHIBITS.length} entrées`) && desc.includes(`${cnt.past + cnt.present} réussites documentées`) && desc.includes(`${cnt.future} scénarios`),
  `index.html description must state ${EXHIBITS.length} entries = ${cnt.past + cnt.present} documented + ${cnt.future} scenarios`);

// ── Artemis II is a completed mission (10 April 2026), sourced by NASA's post-mission release ──
const art = BY_ID['artemis-ii'];
ok(art.sources.some((s) => s.url === 'https://www.nasa.gov/news-release/nasa-welcomes-record-setting-artemis-ii-moonfarers-back-to-earth/'), 'Artemis II: NASA post-mission source');
ok(art.date.fr.includes('10 avril 2026') && art.date.en.includes('10 April 2026') && art.date.ar.includes('10 أبريل 2026'), 'Artemis II: completion date in 3 languages');

const n = (era: string) => EXHIBITS.filter((e) => e.era === era).length;
const nSources = new Set(EXHIBITS.flatMap((e) => e.sources.map((s) => s.url))).size;
if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n  - ` + errors.join('\n  - '));
  process.exit(1);
}
console.log(`${EXHIBITS.length} entries: ${n('past') + n('present')} documented (${n('past')} historical + ${n('present')} from 2026), ${n('future')} scenarios (2027–2046) · ${nSources} sources · ${Object.keys(UI).length} UI strings × 3 languages`);
console.log(`All ${checks} checks passed ✓`);
