/*
 * `npm test` — integrity checks for the museum content and the interface strings.
 * Fails (exit code 1) on the first category of error, listing every problem found.
 */
import { AS, SUGGEST } from '../src/app/ai/strings';
import { AI_LANGS } from '../src/app/ai/types';
import { TOPIC } from '../src/app/ai/kb/national';
import { Index } from '../src/app/ai/search';
import { LocalEngine } from '../src/app/ai/engine';
import { builtinDocs } from '../src/app/ai/kb';
import { EXHIBITS, JOURNEY, BY_ID } from '../src/app/data/exhibits';
import { THEMES } from '../src/app/data/themes';
import { UI, FIELDS, fold, tr } from '../src/app/i18n';
import { STRANDS, STRANDS_OF, LINKS } from '../src/app/data/thread';
import { FUTURES } from '../src/app/data/futures';
import { check, encodeDescription, parseDescription, toRow, P_LIMITS } from '../src/app/lib/proposal';
import { MOTIFS } from '../src/app/art/motifs';
import { ICONS } from '../src/app/icons';
import { parseRoute } from '../src/app/lib/router';
import { METHOD_TEXT } from '../src/app/pages/Method';
import type { L, Lang } from '../src/app/data/types';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { PHOTOS } from '../src/app/data/images';
import { ARCHIVE, ROOMS, COLLECTIONS, TOURS, roomEntries } from '../src/app/data/museum';
import { join } from 'node:path';

const LANGS: Lang[] = ['fr', 'en'];
const errors: string[] = [];
let checks = 0;
const ok = (cond: unknown, msg: string) => { checks++; if (!cond) errors.push(msg); };
const ARABIC = /[؀-ۿ]/;

function checkL(v: L | undefined, where: string, names = false) {
  ok(v, `${where}: missing`);
  if (!v) return;
  for (const l of LANGS) ok(typeof v[l] === 'string' && v[l].trim().length > 0, `${where}.${l}: empty`);
  ok(Object.keys(v).sort().join() === 'en,fr', `${where}: must have exactly fr and en`);
  ok(!ARABIC.test(v.fr) && !ARABIC.test(v.en), `${where}: Arabic text found`);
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
    ok(/imagin/i.test(e.what.fr) && /imagin/i.test(e.what.en), `${w}.what: scenario must be worded as imagined`);
    ok(/Scénario/.test(e.date.fr) && /Scenario/.test(e.date.en), `${w}.date: must say "scenario"`);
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
  ok(vars(v.fr) === vars(v.en), `UI.${k}: placeholders differ between languages`);
}
ok(tr('fr', 'ctaExplore', { n: 3 }).includes('3'), 'tr() must substitute placeholders');
for (const [k, v] of Object.entries(METHOD_TEXT)) {
  for (const x of Array.isArray(v) ? v : [v]) checkL(x as L, `Method.${k}`);
}

// ── The thread of humanity: every entry on 1–2 known strands; links only where the cited text says so ──
const strandIds = new Set(STRANDS.map((s) => s.id));
for (const s of STRANDS) { checkL(s.name, `strand ${s.id}.name`); checkL(s.short, `strand ${s.id}.short`, true); ok(ICONS[s.icon], `strand ${s.id}: unknown icon`); }
for (const e of EXHIBITS) {
  const st = STRANDS_OF[e.id];
  ok(st && st.length >= 1 && st.length <= 2, `thread: ${e.id} needs 1 or 2 strands`);
  ok(st?.every((x) => strandIds.has(x)) && new Set(st).size === st?.length, `thread: ${e.id} has an unknown or repeated strand`);
}
ok(Object.keys(STRANDS_OF).every((id) => BY_ID[id]), 'thread: strand given to an unknown entry');
for (const s of STRANDS) ok(EXHIBITS.some((e) => STRANDS_OF[e.id]?.includes(s.id)), `thread: strand ${s.id} is empty`);
for (const l of LINKS) {
  const w = `link ${l.from}→${l.to}`;
  ok(BY_ID[l.from] && BY_ID[l.to] && l.from !== l.to, `${w}: unknown entries`);
  ok(l.cite.id === l.from || l.cite.id === l.to, `${w}: must be cited by one of its two entries`);
  ok(BY_ID[l.from]?.year <= BY_ID[l.to]?.year, `${w}: must go forward in time`);
  checkL(l.label, `${w}.label`);
  const text = BY_ID[l.cite.id]?.[l.cite.field];
  for (const lg of LANGS) ok(text?.[lg]?.includes(l.cite.needle[lg]), `${w}: "${l.cite.needle[lg]}" not found in ${l.cite.id}.${l.cite.field}.${lg}`);
}
for (const f of FUTURES) {
  const w = `two futures "${f.id}"`;
  ok(BY_ID[f.id]?.era === 'future', `${w}: only for scenarios`);
  for (const k of ['fork', 'question'] as const) checkL(f[k], `${w}.${k}`);
  for (const p of ['bright', 'hard'] as const) { checkL(f[p].title, `${w}.${p}.title`); checkL(f[p].text, `${w}.${p}.text`); }
  for (const lg of LANGS) ok(/[?؟]\s*$/.test(f.question[lg]) && /[?؟]\s*$/.test(f.fork[lg]), `${w}.${lg}: fork and question must be questions`);
}
ok(new Set(FUTURES.map((f) => f.id)).size === FUTURES.length, 'two futures: duplicate scenario');

// ── Suggestions: fit the existing table (no schema change) and round-trip ──
for (const f of FIELDS) checkL(f.name, `field ${f.id}`);
ok(FIELDS.length === 8 && new Set(FIELDS.map((f) => f.id)).size === 8, 'fields: the 8 database categories');
const longest = { title: 'x'.repeat(P_LIMITS.title[1]), year: 2026, field: 'space', short: 'é'.repeat(P_LIMITS.short[1]), why: 'w'.repeat(P_LIMITS.why[1]),
  impact: 'i'.repeat(P_LIMITS.impact[1]), source: 'https://example.org/' + 'p'.repeat(P_LIMITS.source[1] - 20), by: 'b'.repeat(P_LIMITS.by[1]), lang: 'en' as const, name: 'n'.repeat(60) };
const row = toRow(longest);
ok(row.description.length <= 1200, `suggestion: description can reach ${row.description.length} > 1200 (database limit)`);
ok(row.problem.length <= 600 && row.title.length <= 100 && (row.author_name ?? '').length <= 60, 'suggestion: column limits');
ok(row.world === 'past', 'suggestion: real achievements use world = past');
const parsed = parseDescription(encodeDescription({ short: 'Un fait.\n[year] 1999', impact: 'Effet', year: 2021, source: 'https://www.who.int/x', by: 'OMS', lang: 'fr' }));
ok(parsed.short === 'Un fait. [year] 1999' && parsed.year === 2021 && parsed.source === 'https://www.who.int/x' && parsed.by === 'OMS' && parsed.lang === 'fr' && parsed.impact === 'Effet', 'suggestion: encode/parse round-trip (and no tag injection)');
ok(parseDescription('ancienne idée sans balises').short === 'ancienne idée sans balises', 'suggestion: older ideas still readable');
ok(parseDescription('x\n[source] javascript:alert(1)').source === undefined, 'suggestion: only https sources become links');
ok(check('year', '2005')?.key === 'year' && check('year', '2027')?.key === 'year' && check('year', '2015') === null, 'suggestion: year 2006–2026');
ok(check('source', 'http://a.org/x')?.key === 'url' && check('source', 'https://www.nasa.gov/x') === null, 'suggestion: https source');
ok(check('title', '')?.key === 'required' && check('short', 'trop court')?.key === 'min' && check('name', '') === null, 'suggestion: field rules');

// ── Search folding ──
ok(fold('Énergie') === 'energie', 'fold: Latin accents');
ok(fold('L’Énergie') === 'l energie', 'fold: apostrophes');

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
ok(parseRoute('#/suggest').page === 'suggest', 'route: suggest');
const th = parseRoute('#/explore?strand=health&view=thread');
ok(th.page === 'explore' && th.strand === 'health' && th.view === 'thread', 'route: thread view');

// ── index.html: no external font service, description matches the collection ──
const html = readFileSync(join(process.cwd(), 'index.html'), 'utf8');
ok(!/fonts\.(googleapis|gstatic)\.com/.test(html), 'index.html must not load Google Fonts');
const css = readFileSync(join(process.cwd(), 'src/app/styles.css'), 'utf8');
ok(/^@import "tailwindcss";/m.test(css), 'styles.css must load Tailwind CSS');
ok(!/@font-face|url\(https?:/.test(css.replace('@import "tailwindcss";', '')) && (css.match(/@import/g) ?? []).length === 1, 'styles.css must not download fonts or remote resources');
// fonts are self-hosted from npm (SIL OFL), never from a font CDN
const mainTs = readFileSync(join(process.cwd(), 'src/main.tsx'), 'utf8');
ok(/@fontsource-variable\/fraunces/.test(mainTs) && /@fontsource-variable\/inter/.test(mainTs), 'main.tsx: self-hosted Fraunces + Inter');
for (const f of ['fraunces', 'inter']) {
  const fp = JSON.parse(readFileSync(join(process.cwd(), `node_modules/@fontsource-variable/${f}/package.json`), 'utf8'));
  ok(fp.license === 'OFL-1.1', `font ${f}: SIL Open Font Licence`);
}
ok(/"Fraunces Variable"/.test(css) && /"Inter Variable"/.test(css), 'styles.css: font tokens use the self-hosted fonts');
ok(/@theme/.test(css) && ['#0b1726', '#f5f0e7', '#138477', '#d77a36', '#4c55d9'].every((c) => css.toLowerCase().includes(c)), 'styles.css: the five palette colours are design tokens');
const cnt = { past: 0, present: 0, future: 0 } as Record<string, number>;
for (const e of EXHIBITS) cnt[e.era]++;
const desc = html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? '';
ok(desc.includes(`${EXHIBITS.length} entrées`) && desc.includes(`${cnt.past + cnt.present} réussites documentées`) && desc.includes(`${cnt.future} scénarios`),
  `index.html description must state ${EXHIBITS.length} entries = ${cnt.past + cnt.present} documented + ${cnt.future} scenarios`);


// ── Documentary photos: real files, verified free licence, author and Commons page, bilingual alt ──
const FREE = new Set(['Public domain', 'CC0', 'CC BY 2.0', 'CC BY 3.0', 'CC BY 4.0', 'CC BY-SA 2.0', 'CC BY-SA 3.0', 'CC BY-SA 4.0']);
for (const [id, p] of Object.entries(PHOTOS)) {
  const w = `photo ${id}`;
  ok(BY_ID[id], `${w}: unknown entry`);
  ok(BY_ID[id]?.era !== 'future', `${w}: scenarios keep their original illustration (no photo presented as the future)`);
  ok(FREE.has(p.licence), `${w}: licence "${p.licence}" is not an accepted free licence`);
  ok(p.licence === 'Public domain' || p.licence === 'CC0' || /^https:\/\/creativecommons\.org\/licenses\//.test(p.licenceUrl ?? ''), `${w}: CC licence needs its licence link`);
  ok(p.author.trim().length > 1, `${w}: author missing`);
  ok(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(p.page), `${w}: page must be the Commons file page`);
  ok(p.w > 0 && p.h > 0, `${w}: size`);
  checkL(p.alt, `${w}.alt`);
  for (const size of [800, 1600]) {
    const f = join(process.cwd(), 'public/images', `${p.file}-${size}.webp`);
    ok(existsSync(f), `${w}: missing ${p.file}-${size}.webp`);
    if (existsSync(f)) ok(statSync(f).size < (size === 800 ? 160_000 : 420_000), `${w}: ${size}px file too heavy`);
  }
}
const imgDir = join(process.cwd(), 'public/images');
if (existsSync(imgDir)) for (const f of readdirSync(imgDir)) ok(Object.values(PHOTOS).some((p) => f.startsWith(p.file + '-')), `public/images/${f}: file without credits`);

// ── Museum content: French and English only, no reference to the event, no emoji/foreign icon sets ──
// Arabic and Hassaniya are allowed only in the NEXORA AI layer (src/app/ai, i18n-rtl, service worker, shell)
// added for the Frugal AI challenge; the national-topic pack is the only file that cites the official event page.
const RTL_OK = /^(src\/app\/ai\/|src\/app\/i18n-rtl\.ts$|src\/sw\/sw\.js$|index\.html$|public\/manifest\.webmanifest$)/;
const EVENT_OK = /^src\/app\/ai\/kb\/national\.ts$/;
const walk = (d: string): string[] => readdirSync(d).flatMap((f) => { const x = join(d, f); return statSync(x).isDirectory() ? walk(x) : [x]; });
const files = [...walk(join(process.cwd(), 'src')), join(process.cwd(), 'index.html'), join(process.cwd(), 'README.md'), join(process.cwd(), 'public/manifest.webmanifest')].filter(existsSync);
for (const f of files) {
  const txt = readFileSync(f, 'utf8');
  const rel = f.replace(process.cwd() + '/', '');
  if (!RTL_OK.test(rel)) ok(!ARABIC.test(txt), `${rel}: Arabic text`);
  if (!EVENT_OK.test(rel)) ok(!/Nuit de l|Night of Info|nuitdelinfo|hackathon|concours|compétition|competition/i.test(txt), `${rel}: reference to the event or a competition`);
  ok(!/@tabler/.test(txt), `${rel}: old icon library`);
  ok(!/\p{Extended_Pictographic}/u.test(txt.replace(/[©®™]/g, '')), `${rel}: emoji used in the interface`);
}
// ── NEXORA AI: every assistant string exists in the 4 languages; the national pack names its source ──
for (const [k, v] of Object.entries(AS)) for (const l of AI_LANGS) ok(typeof v[l] === 'string' && (v[l].trim().length > 0 || k === 'museumFallback'), `ai strings ${k}.${l}: empty`);
for (const l of AI_LANGS) ok(SUGGEST[l].length >= 4, `ai suggestions ${l}: fewer than 4`);
ok(TOPIC.sources.every((x) => x.url.startsWith('https://')) && /^\d{4}-\d{2}-\d{2}$/.test(TOPIC.verifiedOn), 'national topic: dated and sourced');
{
  const idx = new Index(builtinDocs());
  const eng = new LocalEngine(idx);
  ok(idx.size > 100, `ai index: ${idx.size} documents`);
  ok(/CRISPR/.test(JSON.stringify(eng.answer('Explique CRISPR', 'fr').blocks)), 'ai: explains CRISPR');
  ok(eng.answer('Quelle est la capitale du Pérou ?', 'fr').confidence === 0, 'ai: unknown question answered as unknown (no invention)');
  ok(JSON.stringify(eng.answer('Traduis « vaccin » en arabe', 'fr').blocks).includes('\u0644\u0642\u0627\u062d'), 'ai: glossary translation');
  for (const d of idx.docs()) if (d.sources) for (const x of d.sources) ok(x.url.startsWith('https://'), `ai doc ${d.id}: source without https`);
}

const pkg = JSON.parse(readFileSync(join(process.cwd(), 'package.json'), 'utf8'));
const deps = { ...pkg.dependencies, ...pkg.devDependencies };
ok(deps['lucide-react'] && deps.motion && deps.tailwindcss && deps['@tailwindcss/vite'] && !deps['@tabler/icons-react'], 'package.json: lucide-react, motion, tailwindcss, @tailwindcss/vite; no Tabler');

// ── Artemis II is a completed mission (10 April 2026), sourced by NASA's post-mission release ──
const art = BY_ID['artemis-ii'];
ok(art.sources.some((s) => s.url === 'https://www.nasa.gov/news-release/nasa-welcomes-record-setting-artemis-ii-moonfarers-back-to-earth/'), 'Artemis II: NASA post-mission source');
ok(art.date.fr.includes('10 avril 2026') && art.date.en.includes('10 April 2026'), 'Artemis II: completion date in both languages');

// ── The museum: story, rooms, collections, tours (src/app/data/museum.ts) ──
checkL(ARCHIVE.label, 'archive.label'); checkL(ARCHIVE.title, 'archive.title'); checkL(ARCHIVE.note, 'archive.note');
for (const k of ['howTo', 'saved', 'saveAll', 'verified', 'uncertain', 'done'] as const) checkL(ARCHIVE[k], `archive.${k}`);
ARCHIVE.lines.forEach((l, i) => checkL(l, `archive.lines[${i}]`));
ok(ARCHIVE.label.fr === 'Récit' && ARCHIVE.label.en === 'Story', 'archive: always labelled as a story (fiction)');
ok(/fiction/.test(ARCHIVE.note.fr) && /fiction/.test(ARCHIVE.note.en), 'archive: the note says it is fiction');
ok(/sc[ée]nario/i.test(ARCHIVE.uncertain.fr) && /scenario/i.test(ARCHIVE.uncertain.en), 'archive: uncertain memories are named scenarios');
for (const l of LANGS) ok(ARCHIVE.saved[l].includes('{n}') && ARCHIVE.saved[l].includes('{m}'), `archive.saved.${l}: placeholders`);

const ROOM_IDS = ['science', 'health', 'space', 'technology', 'environment'];
ok(ROOMS.map((r) => r.id).join() === ROOM_IDS.join(), 'rooms: science, health, space, technology, environment');
for (const r of ROOMS) {
  checkL(r.name, `room ${r.id}.name`); checkL(r.intro, `room ${r.id}.intro`);
  ok(r.strands.length > 0 && r.strands.every((s) => STRANDS.some((x) => x.id === s)), `room ${r.id}: known threads`);
  ok(PHOTOS[r.cover] && BY_ID[r.cover]?.era !== 'future', `room ${r.id}: cover is a documented entry with a free-licence photo`);
  ok(roomEntries(r).some((e) => e.id === r.cover), `room ${r.id}: cover belongs to the room`);
  ok(roomEntries(r).length >= 3, `room ${r.id}: at least 3 entries`);
}
for (const e of EXHIBITS) ok(ROOMS.some((r) => roomEntries(r).includes(e)), `${e.id}: in no museum room`);

ok(COLLECTIONS.length >= 5 && new Set(COLLECTIONS.map((c) => c.id)).size === COLLECTIONS.length, 'collections: at least 5, unique ids');
for (const c of COLLECTIONS) {
  checkL(c.name, `collection ${c.id}.name`); checkL(c.angle, `collection ${c.id}.angle`);
  ok(c.ids.length >= 3 && new Set(c.ids).size === c.ids.length, `collection ${c.id}: 3+ distinct entries`);
  for (const id of c.ids) ok(BY_ID[id], `collection ${c.id}: unknown entry ${id}`);
}

ok(TOURS.map((x) => x.minutes).join() === '1,3,5,7', 'tours: 1, 3, 5 and 7 minutes');
for (const x of TOURS) {
  checkL(x.name, `tour ${x.minutes}.name`); checkL(x.intro, `tour ${x.minutes}.intro`);
  ok(x.ids.length * x.stepSec === x.minutes * 60, `tour ${x.minutes}: stops × pace = ${x.minutes} min`);
  ok(new Set(x.ids).size === x.ids.length && x.ids.every((id) => BY_ID[id]), `tour ${x.minutes}: distinct known stops`);
  ok(x.ids.every((id, i) => i === 0 || BY_ID[x.ids[i - 1]].year <= BY_ID[id].year), `tour ${x.minutes}: chronological`);
}
ok(TOURS[0].ids.join() === JOURNEY.join(), 'tour 1 min = the portal journey');

// ── Routes of the museum ──
ok(parseRoute('#/rooms').page === 'rooms' && (parseRoute('#/rooms/health') as { id: string }).id === 'health', 'route: rooms');
ok((parseRoute('#/rooms/nope') as { id: string }).id === '', 'route: unknown room → rooms index');
ok(parseRoute('#/collections/sun').page === 'collections', 'route: collections');
ok((parseRoute('#/tours/5') as { minutes: number }).minutes === 5 && (parseRoute('#/tours/4') as { minutes: number }).minutes === 0, 'route: tours');
ok(parseRoute('#/future/fusion-plant').page === 'future' && (parseRoute('#/future/crispr') as { id: string }).id === '', 'route: future gallery only opens scenarios');
ok(parseRoute('#/build').page === 'build' && parseRoute('#/ideas').page === 'suggest', 'route: build / suggest');

// ── "Build the future": ideas for 2027–2046, source optional, stored with world = future ──
ok(check('year', '2035', 'future') === null && check('year', '2026', 'future') !== null && check('year', '2047', 'future') !== null, 'future idea: year 2027–2046');
ok(check('year', '2035') !== null, 'past suggestion: 2035 refused');
ok(check('source', '', 'future') === null && check('source', '') !== null, 'future idea: source optional (required for the past)');
ok(check('source', 'http://x.org/a', 'future') !== null, 'future idea: a given source must still be https');
const fp = { title: 'Pansements', year: 2035, field: 'health', short: 'Un pansement qui change de couleur en cas d’infection.', why: 'Les infections de plaies sont détectées tard.', impact: 'Les soignants agissent plus tôt.', source: '', by: '', lang: 'fr' as const, name: '' };
const fr = toRow(fp, 'future');
ok(fr.world === 'future' && toRow(fp).world === 'past', 'toRow: world');
ok(!/\[source\]|\[by\]/.test(fr.description) && parseDescription(fr.description).year === 2035, 'future idea: empty source / by lines are omitted');
ok(fr.description.length <= 1200, 'future idea: fits the description column');

const n = (era: string) => EXHIBITS.filter((e) => e.era === era).length;
const nSources = new Set(EXHIBITS.flatMap((e) => e.sources.map((s) => s.url))).size;
if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n  - ` + errors.join('\n  - '));
  process.exit(1);
}
console.log(`${EXHIBITS.length} entries: ${n('past') + n('present')} documented (${n('past')} historical + ${n('present')} from 2026), ${n('future')} scenarios (2027–2046) · ${nSources} sources · ${Object.keys(UI).length} UI strings × 2 languages`);
console.log(`All ${checks} checks passed ✓`);
