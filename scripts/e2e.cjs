/*
 * End-to-end checks on the production build (dist/): desktop FR/AR/EN, RTL, mobile, keyboard.
 * Usage: npm run build && npm run e2e      (needs Playwright with Chromium installed on the machine;
 * it is not a project dependency). Supabase is mocked: no data is written. Screenshots: E2E_SHOTS=<dir>.
 */
const { chromium, devices } = require('playwright');
const http = require('http'); const fs = require('fs'); const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');
const SP = process.env.E2E_SHOTS || null;
const shot = (p, name, o = {}) => (SP ? p.screenshot({ path: path.join(SP, name), ...o }) : null);
const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => {
  let f = path.join(DIST, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(DIST) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(DIST, 'index.html');
  r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f));
}).listen(0);
const BASE = `http://localhost:${srv.address().port}/`;
const results = []; const pass = (n, c, info = '') => { results.push(`${c ? 'PASS' : 'FAIL'}  ${n}${info ? '  — ' + info : ''}`); };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, locale: 'fr-FR' });
  const posted = [];
  const errors = [];
  const external = [];
  ctx.on('request', (r) => { const u = new URL(r.url()); if (u.hostname !== 'localhost') external.push(u.hostname); });
  await ctx.route(/supabase\.co\/rest\/v1\/submissions/, async (r) => {
    const req = r.request();
    if (req.method() === 'POST') { posted.push({ body: JSON.parse(req.postData()), headers: req.headers() }); return r.fulfill({ status: 201, body: '' }); }
    return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{ id: '1', title: 'Purificateur solaire', description: 'Un filtre alimenté par le soleil pour chaque foyer.', problem: 'Eau non potable', category_id: 'energy', author_name: 'Sara', created_at: '2026-12-01' }]) });
  });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) errors.push(m.text()); });

  // Home
  await p.goto(BASE);
  pass('home: h1', (await p.textContent('h1')).includes('2006'));
  pass('home: 3 nav zones', (await p.locator('.nav a').count()) === 3);
  pass('home: no <img>', (await p.locator('img').count()) === 0);
  pass('fonts: system stack', /^system-ui/.test(await p.evaluate(() => getComputedStyle(document.body).fontFamily)));
  await shot(p, 'home-fr.png', {fullPage: false });

  // Journey
  await p.click('text=Commencer le voyage');
  await p.waitForSelector('.journey');
  pass('journey: step 1 is Chandrayaan-3', (await p.textContent('.jy-stop h3')).includes('Chandrayaan'));
  await p.keyboard.press('ArrowRight');
  pass('journey: arrow → 2026', (await p.textContent('.jy-stop h3')).includes('2026'));
  await p.click('[aria-label="Étape suivante"]');
  pass('journey: step 3 scenario labelled', (await p.textContent('.jy-stop')).includes('Scénario'));
  await shot(p, 'journey.png');
  await p.click('text=Passer le voyage');
  pass('journey: skippable', (await p.locator('.journey').count()) === 0);

  // Ideas
  await p.locator('#ideas').scrollIntoViewIfNeeded();
  await p.waitForSelector('.idea');
  pass('ideas: approved list shown', (await p.textContent('.idea-list')).includes('Purificateur'));
  await p.fill('form [name=title]', 'Robot de tri des déchets');
  await p.fill('form [name=problem]', 'Trop de déchets non triés');
  await p.fill('form [name=description]', 'Un robot qui reconnaît et trie les déchets dans chaque quartier.');
  await p.selectOption('form [name=theme]', 'planet');
  await p.click('button[type=submit]');
  await p.waitForSelector('.form-msg.sent');
  const sent = posted[0];
  pass('ideas: POST body', sent && sent.body.category_id === 'energy' && sent.body.world === 'future' && !('status' in sent.body), JSON.stringify(sent && sent.body));
  pass('ideas: uses publishable key only', sent && /sb_publishable_/.test(sent.headers.apikey) && !/service_role|sb_secret/.test(JSON.stringify(sent.headers)));
  await p.fill('form [name=title]', 'Deuxième idée test'); await p.fill('form [name=problem]', 'Problème test'); await p.fill('form [name=description]', 'Description de test assez longue.');
  await p.click('button[type=submit]');
  pass('ideas: cooldown', await p.locator('.form-msg.wait').count() === 1 && posted.length === 1);

  // Explore
  await p.click('.nav >> text=Explorer');
  await p.waitForSelector('.cards');
  const total = await p.locator('.card').count();
  pass('explore: all works', total === 29, String(total));
  await p.fill('input[type=search]', 'vaccin');
  const nv = await p.locator('.card').count();
  pass('explore: search "vaccin"', nv >= 2 && nv < 29, String(nv));
  await p.fill('input[type=search]', '');
  await p.click('.chips >> text=Scénario'); await p.waitForTimeout(150);
  pass('explore: era filter future', (await p.locator('.card').count()) === 8);
  await p.click('.chips >> text=Santé & vivant'); await p.waitForTimeout(150);
  pass('explore: era+theme', (await p.locator('.card').count()) === 2);
  await p.fill('input[type=search]', 'zzzzzz'); await p.waitForTimeout(400);
  pass('explore: empty state', (await p.locator('.empty').count()) === 1);
  await p.click('text=Effacer les filtres');
  await p.waitForTimeout(400);
  pass('explore: reset', (await p.locator('.card').count()) === 29);

  // Exhibit
  await p.click('.card >> text=CRISPR-Cas9');
  await p.waitForSelector('.exhibit');
  const qs = await p.locator('.q h2').allTextContents();
  pass('exhibit: 5 question sections', qs.length === 5, qs.join(' | '));
  pass('exhibit: human question', (await p.locator('.hq-box').count()) === 1);
  pass('exhibit: sources with type', (await p.locator('.src').count()) === 2 && (await p.locator('.kind').count()) === 2);
  pass('exhibit: SVG art fixed box', (await p.locator('.art svg').count()) === 1 && (await p.locator('.art').evaluate((e) => getComputedStyle(e).aspectRatio)) === '1 / 1');
  const ext = await p.locator('.src a').first().getAttribute('rel');
  pass('exhibit: external links rel', ext.includes('noopener'));
  await p.goto(BASE + '#/exhibit/fusion-plant');
  await p.waitForSelector('.scenario');
  pass('scenario: banner + maturity', (await p.textContent('.scenario')).includes('2/5'));
  pass('scenario: "auteur non précisé"', (await p.textContent('.sources')).includes('Auteur non précisé'));
  await shot(p, 'exhibit-fr.png', {fullPage: true });

  // Old routes
  await p.goto(BASE + '#/work/crispr'); await p.waitForSelector('.exhibit');
  pass('old route #/work/crispr', true);
  await p.goto(BASE + '#/method'); await p.waitForSelector('.method');
  const mt = await p.textContent('.method');
  pass('method page', mt.includes('Lucide'));
  pass('method: 29 = 21 documented + 8 scenarios', mt.includes('29 entrées') && mt.includes('21 réussites documentées') && mt.includes('20 de 2006 à 2025') && mt.includes('8 scénarios'));
  await p.goto(BASE + '#/exhibit/artemis-ii'); await p.waitForSelector('.exhibit');
  const at = await p.textContent('.exhibit');
  pass('artemis-ii: completed 10 April 2026', at.includes('10 avril 2026') && at.includes('Mission accomplie'));
  pass('artemis-ii: NASA post-mission source', (await p.locator('.src a[href*="nasa-welcomes-record-setting-artemis-ii"]').count()) === 1);

  // Arabic RTL
  await p.goto(BASE); await p.click('button[lang=ar]');
  pass('ar: dir=rtl', (await p.getAttribute('html', 'dir')) === 'rtl' && (await p.getAttribute('html', 'lang')) === 'ar');
  pass('ar: Arabic heading', /[؀-ۿ]/.test(await p.textContent('h1')));
  const bodyText = await p.evaluate(() => { const c = document.querySelector('main').cloneNode(true); c.querySelectorAll('.idea-list').forEach((x) => x.remove()); return c.textContent; });
  pass('ar: no French on home', !/ réussites | le | les /.test(bodyText.replace(/Nuit de l’Info/g, '')));
  await shot(p, 'home-ar.png');
  await p.goto(BASE + '#/exhibit/casgevy'); await p.waitForSelector('.exhibit');
  await shot(p, 'exhibit-ar.png', {fullPage: true });
  await p.goto(BASE + '#/explore?q=' + encodeURIComponent('القمر')); await p.waitForSelector('.cards');
  pass('ar: search القمر', (await p.locator('.card').count()) >= 2, String(await p.locator('.card').count()));
  // English
  await p.click('button[lang=en]');
  pass('en: lang', (await p.getAttribute('html', 'lang')) === 'en' && (await p.textContent('h1')).includes('Explore'));
  // keyboard
  await p.goto(BASE); await p.keyboard.press('Tab');
  pass('kbd: skip link first', (await p.evaluate(() => document.activeElement.className)) === 'skip');
  pass('no JS errors', errors.length === 0, errors.join(' / '));
  pass('no external requests except Supabase', external.every((h) => h.endsWith('.supabase.co')), [...new Set(external)].join(','));

  // Mobile
  const m = await b.newContext({ ...devices['Pixel 7'], locale: 'ar' });
  await m.route(/supabase\.co/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '[]' }));
  const mp = await m.newPage();
  await mp.goto(BASE);
  const sw = await mp.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  pass('mobile: no horizontal scroll (home)', sw);
  await shot(mp, 'mobile-home-ar.png');
  await mp.goto(BASE + '#/exhibit/artemis-ii'); await mp.waitForSelector('.exhibit');
  pass('mobile: no horizontal scroll (exhibit)', await mp.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  await shot(mp, 'mobile-exhibit-ar.png', {fullPage: true });
  await mp.goto(BASE + '#/explore'); await mp.waitForSelector('.cards');
  pass('mobile: no horizontal scroll (explore)', await mp.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  const small = await mp.evaluate(() => [...document.querySelectorAll('a,button,input,select')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.height < 24 && !e.closest('.src,.foot,p'); }).map((e) => e.textContent.trim().slice(0, 20)));
  pass('mobile: tap targets ≥ 24px', small.length === 0, small.join(','));
  await shot(mp, 'mobile-explore-ar.png');
  await b.close(); srv.close();
  console.log(results.join('\n'));
  const failed = results.filter((r) => r.startsWith('FAIL')).length;
  console.log(failed ? `\n${failed} check(s) failed` : `\nAll ${results.length} end-to-end checks passed ✓`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log(results.join('\n')); console.error(e); srv.close(); process.exit(1); });
