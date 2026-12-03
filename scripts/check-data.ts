/* Data integrity checks for HUMANITY 2046 — run with `npm test`. */
import { WORKS, YEARS, YEAR_CONTEXT, ROOMS, MISSING_YEARS, worksOfRoom } from '../src/h46/data';
import { WORKS_AR } from '../src/h46/data/works-ar';
import { MOTIFS } from '../src/h46/art/motifs';
import { LANGUAGES, MR_LANGS } from '../src/h46/i18n/languages';
import fr from '../src/h46/i18n/locales/fr';
import en from '../src/h46/i18n/locales/en';
import ar from '../src/h46/i18n/locales/ar';
import { readdirSync, readFileSync } from 'node:fs';

let fails = 0;
const ok = (cond: unknown, msg: string) => { if (!cond) { fails++; console.error('✗', msg); } };

// 41 years, each with at least one work
ok(YEARS.length === 41 && YEARS[0] === 2006 && YEARS[40] === 2046, 'years 2006–2046');
ok(MISSING_YEARS.length === 0, `years without work: ${MISSING_YEARS.join(', ')}`);
ok(new Set(WORKS.map((w) => w.id)).size === WORKS.length, 'unique work ids');

const TEXT_FIELDS = ['name', 'category', 'place', 'overview', 'context', 'origin', 'people', 'problem', 'how', 'innovations',
  'importance', 'economic', 'social', 'evolution', 'future', 'anecdote', 'tip', 'alt'] as const;
const LIST_FIELDS = ['tech', 'milestones', 'advantages', 'limits', 'risks', 'takeaways'] as const;

for (const w of WORKS) {
  const id = `[${w.year} ${w.id}]`;
  // past / present / future honesty
  if (w.year <= 2026) ok(!w.fiction, `${id} a work up to 2026 must not be fiction`);
  else {
    ok(w.fiction === true, `${id} works after 2026 must be flagged fiction`);
    ok(w.feasibility && w.feasibility >= 1 && w.feasibility <= 5, `${id} fiction needs feasibility 1–5`);
    ok(w.fr.milestones.some((m) => m.includes('✦')) && w.en.milestones.some((m) => m.includes('✦')), `${id} imagined milestones marked ✦`);
  }
  for (const lang of ['fr', 'en'] as const) {
    for (const f of TEXT_FIELDS) ok(typeof w[lang][f] === 'string' && w[lang][f].trim().length > 1, `${id} ${lang}.${f} missing`);
    for (const f of LIST_FIELDS) ok(Array.isArray(w[lang][f]) && w[lang][f].length > 0, `${id} ${lang}.${f} empty`);
  }
  ok(w.sources.length > 0 && w.sources.every((s) => /^https:\/\/[^\s]+$/.test(s.url) && s.label), `${id} needs https sources`);
  ok((w.videos ?? []).every((v) => v.provider === 'youtube' && /^[\w-]{11}$/.test(v.id) && v.credit), `${id} invalid video entry`);
  ok(MOTIFS[w.art], `${id} no illustration for art "${w.art}"`);
  ok(WORKS_AR[w.id]?.name && WORKS_AR[w.id]?.overview, `${id} Arabic summary missing`);
  ok(ROOMS.some((r) => r.id === w.room), `${id} unknown room`);
}
ok(new Set(WORKS.map((w) => w.art)).size === WORKS.length, 'each work has its own illustration');
for (const y of YEARS) ok(YEAR_CONTEXT[y]?.fr && YEAR_CONTEXT[y]?.en && YEAR_CONTEXT[y]?.ar, `year context ${y}`);
for (const r of ROOMS) ok(worksOfRoom(r.id).length > 0, `room ${r.id} is empty`);

// languages
ok(LANGUAGES.length >= 40, `at least 40 languages (got ${LANGUAGES.length})`);
for (const c of MR_LANGS) ok(LANGUAGES.some((l) => l.code === c), `Mauritania language ${c}`);
const files = new Set(readdirSync('src/h46/i18n/locales').map((f) => f.replace(/\.ts$/, '')));
const frKeys = Object.keys(fr);
for (const l of LANGUAGES) {
  if (l.status === 'fallback') { ok(!files.has(l.code), `${l.code} is "fallback" but has a file`); continue; }
  ok(files.has(l.code), `${l.code} is "${l.status}" but has no locale file`);
}
for (const [code, d] of [['en', en], ['ar', ar]] as const) {
  const missing = frKeys.filter((k) => !(k in d));
  ok(missing.length === 0, `${code} missing keys: ${missing.slice(0, 8).join(', ')}`);
}
for (const f of files) {
  const src = readFileSync(`src/h46/i18n/locales/${f}.ts`, 'utf8');
  const keys = [...src.matchAll(/^\s+['"]([\w.]+)['"]:/gm)].map((m) => m[1]);
  const unknown = keys.filter((k) => !frKeys.includes(k));
  ok(unknown.length === 0, `${f}: unknown keys ${unknown.join(', ')}`);
  // placeholders must match the French master
  for (const k of keys) {
    const want = String((fr as Record<string, unknown>)[k]).match(/\{\w+\}/g)?.sort().join() ?? '';
    const line = src.split('\n').find((x) => x.includes(`'${k}':`) || x.includes(`"${k}":`)) ?? '';
    const got = line.slice(line.indexOf(':') + 1).match(/\{\w+\}/g)?.sort().join() ?? '';
    if (!Array.isArray((fr as Record<string, unknown>)[k])) ok(want === got, `${f}.${k} placeholders ${got} ≠ ${want}`);
  }
}

const fiction = WORKS.filter((w) => w.fiction).length;
console.log(`${WORKS.length} works (${WORKS.length - fiction} documented, ${fiction} speculative) · ${YEARS.length} years · ${ROOMS.length} rooms · ${LANGUAGES.length} languages · ${files.size} locale files`);
if (fails) { console.error(`\n${fails} check(s) failed`); process.exit(1); }
console.log('All data checks passed ✓');
