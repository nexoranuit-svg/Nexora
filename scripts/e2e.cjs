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
const location_ok = (h) => h.includes('strand=exploration') && h.includes('view=thread');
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
    return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([
      { id: '1', title: 'Purificateur solaire', description: 'Un filtre alimenté par le soleil pour chaque foyer.\n[impact] Des familles boivent une eau propre.\n[year] 2019\n[source] https://www.who.int/news\n[by] Laboratoire X\n[lang] fr', problem: 'Eau non potable', category_id: 'energy', author_name: 'Sara', created_at: '2026-12-01' },
      { id: '2', title: 'Ancienne idée', description: 'Format antérieur sans balises.', problem: 'Test', category_id: 'space', author_name: null, created_at: '2026-11-01' },
    ]) });
  });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) errors.push(m.text()); });

  // ── Home + time portal ──
  await p.goto(BASE);
  pass('home: h1', (await p.textContent('h1')).includes('2006'));
  pass('home: 4 nav zones', (await p.locator('.nav a').count()) === 4);
  pass('home: no <img>', (await p.locator('img').count()) === 0);
  pass('fonts: system stack', /^system-ui/.test(await p.evaluate(() => getComputedStyle(document.body).fontFamily)));
  pass('fonts: serif headings (system)', /Iowan|Palatino|Georgia/.test(await p.evaluate(() => getComputedStyle(document.querySelector('h1')).fontFamily)));
  pass('portal: 29 entries as links', (await p.locator('.portal a.p-dot').count()) === 29);
  pass('portal: 41 year ticks', (await p.locator('.portal .p-tick').count()) === 41);
  pass('portal: era classes 20/1/8', (await p.locator('.p-dot.past').count()) === 20 && (await p.locator('.p-dot.present').count()) === 1 && (await p.locator('.p-dot.future').count()) === 8);
  await p.locator('.p-dot').first().focus();
  pass('portal: focus shows the title', (await p.textContent('.portal-core')).includes('2007'));
  pass('icons: all icons are Tabler SVGs', await p.evaluate(() => [...document.querySelectorAll('svg[class*="tabler-icon"]')].length > 5 && ![...document.querySelectorAll('svg.lucide')].length));
  await shot(p, 'home-fr.png');

  // ── Journey through the portal ──
  await p.click('text=Franchir le portail');
  await p.waitForSelector('.journey');
  pass('portal: hand turned to 2046', (await p.textContent('.portal-core')).includes('2046'));
  pass('journey: step 1 is Chandrayaan-3', (await p.textContent('.jy-stop h3')).includes('Chandrayaan'));
  await p.keyboard.press('ArrowRight');
  pass('journey: arrow → 2026', (await p.textContent('.jy-stop h3')).includes('2026'));
  await p.click('[aria-label="Étape suivante"]');
  pass('journey: step 3 scenario labelled', (await p.textContent('.jy-stop')).includes('Scénario'));
  await shot(p, 'journey.png');
  await p.click('text=Passer le voyage');
  pass('journey: skippable', (await p.locator('.journey').count()) === 0);

  // ── Thread on home (lazy) ──
  pass('thread: not loaded before scrolling', (await p.locator('.lanes').count()) === 0);
  await p.locator('#thread-h').scrollIntoViewIfNeeded();
  await p.waitForSelector('.lanes .node');
  pass('thread: 29 nodes', (await p.locator('.lanes .node').count()) === 29);
  pass('thread: 4 cited links', (await p.locator('.lanes path.cited').count()) === 4);
  pass('thread: one tab stop (roving)', (await p.locator('.lanes .node[tabindex="0"]').count()) === 1);
  await p.locator('.lanes .node[tabindex="0"]').focus();
  await p.keyboard.press('End'); await p.keyboard.press('ArrowLeft');
  pass('thread: arrow keys move along time', ((await p.evaluate(() => document.activeElement.getAttribute('aria-label'))) || '').startsWith('2042'));
  await p.keyboard.press('Enter');
  pass('thread: detail panel', (await p.textContent('.thread-detail')).includes('2042'));
  await p.click('.thread-filter >> text=Santé');
  pass('thread: filter dims others', (await p.locator('.lanes .node.dim').count()) === 29 - 10, String(await p.locator('.lanes .node.dim').count()));
  await p.click('.lanes .node[aria-label*="CRISPR"]');
  pass('thread: cited link shown with citation', (await p.textContent('.thread-detail')).includes('Casgevy') && (await p.textContent('.thread-detail')).includes('Cité dans'));
  await shot(p, 'thread-fr.png', { clip: await p.locator('.paper-band').boundingBox() });

  // ── Two futures ──
  await p.locator('.futures').scrollIntoViewIfNeeded();
  await p.waitForSelector('.futures .path-card');
  pass('futures: hypothesis banner', (await p.textContent('.futures-banner')).includes('Hypothèse'));
  const before = await p.textContent('.path-title');
  await p.check('.fr-opt.hard input');
  const after = await p.textContent('.path-title');
  pass('futures: switch path', before !== after && (await p.locator('.fork.hard').count()) === 1);
  await p.click('.futures-pick >> text=Écrire par la pensée');
  pass('futures: switch scenario', (await p.textContent('.fork-q')).includes('pensée'));
  await shot(p, 'futures-fr.png', { clip: await p.locator('.futures').boundingBox() });

  // ── Suggest wizard (Supabase mocked) ──
  await p.click('.nav >> text=Proposer');
  await p.waitForSelector('.wizard');
  await p.waitForSelector('.idea');
  pass('suggest: accepted list marked visitor', (await p.textContent('.approved')).includes('Proposition de visiteur') && (await p.textContent('.approved')).includes('Purificateur'));
  pass('suggest: tagged description parsed', (await p.textContent('.approved')).includes('Laboratoire X') && (await p.locator('.idea a[href="https://www.who.int/news"]').count()) === 1);
  await p.click('.sg-nav button[type=submit]');
  pass('suggest: blocks empty step', (await p.locator('.field.bad').count()) === 3 && (await p.textContent('.sg-summary')).length > 5);
  await p.waitForTimeout(100);
  pass('suggest: error summary focused', (await p.evaluate(() => document.activeElement.className)) === 'sg-summary');
  await p.fill('#sg-title', 'Purificateur d’eau solaire');
  await p.fill('#sg-year', '2031');
  await p.selectOption('#sg-field', 'energy');
  await p.click('.sg-nav button[type=submit]');
  pass('suggest: year must be 2006–2026', (await p.textContent('.field.bad')).includes('2006'));
  await p.fill('#sg-year', '2019');
  await p.click('.sg-nav button[type=submit]');
  pass('suggest: step 2', (await p.textContent('.sg-h')).includes('importance'));
  await p.fill('#sg-short', 'Un filtre alimenté par le soleil installé dans des écoles.');
  await p.fill('#sg-why', 'L’eau non potable rend malades de nombreux enfants.');
  await p.fill('#sg-impact', 'Des écoles ont de l’eau potable chaque jour.');
  await p.click('.sg-nav button[type=submit]');
  await p.fill('#sg-source', 'http://exemple.org');
  await p.fill('#sg-by', 'Université Y');
  await p.click('.sg-nav button[type=submit]');
  pass('suggest: https + checklist required', (await p.textContent('.sg-summary')).length > 5 && (await p.locator('#sg-checks.bad').count()) === 1 && (await p.textContent('.wizard')).includes('https://'));
  await p.fill('#sg-source', 'https://www.exemple.org/rapport');
  for (const c of await p.locator('.checklist input').all()) await c.check();
  await p.click('.sg-nav button[type=submit]');
  pass('suggest: review shows answers', (await p.textContent('.sg-review')).includes('Université Y') && (await p.textContent('.sg-review')).includes('2019'));
  await p.selectOption('#sg-lang', 'ar');
  await shot(p, 'suggest-review-fr.png', { fullPage: true });
  await p.click('button[type=submit] >> text=Envoyer');
  await p.waitForSelector('.sg-done');
  const sent = posted[0];
  const d = sent && sent.body.description;
  pass('suggest: POST fits table', sent && sent.body.category_id === 'energy' && sent.body.world === 'past' && !('status' in sent.body) && d.length <= 1200 && d.includes('[year] 2019') && d.includes('[source] https://www.exemple.org/rapport') && d.includes('[lang] ar'), JSON.stringify(sent && sent.body));
  pass('suggest: uses publishable key only', sent && /sb_publishable_/.test(sent.headers.apikey) && !/service_role|sb_secret/.test(JSON.stringify(sent.headers)));
  pass('suggest: honest pending message', (await p.textContent('.sg-done')).includes('en attente'));
  await p.click('text=Faire une autre proposition');
  await p.fill('#sg-title', 'Deuxième'); await p.fill('#sg-year', '2020'); await p.selectOption('#sg-field', 'space'); await p.click('.sg-nav button[type=submit]');
  await p.fill('#sg-short', 'Deuxième proposition de test assez longue.'); await p.fill('#sg-why', 'Raison de test assez longue pour passer.'); await p.fill('#sg-impact', 'Effet de test assez long pour passer.'); await p.click('.sg-nav button[type=submit]');
  await p.fill('#sg-source', 'https://www.exemple.org/b'); await p.fill('#sg-by', 'Agence Z');
  for (const c of await p.locator('.checklist input').all()) await c.check();
  await p.click('.sg-nav button[type=submit]'); await p.click('button[type=submit] >> text=Envoyer');
  await p.waitForSelector('.form-msg.wait');
  pass('suggest: cooldown, nothing sent twice', posted.length === 1);

  // ── Explore: index + thread view ──
  await p.click('.nav >> text=Explorer');
  await p.waitForSelector('.catalogue');
  const total = await p.locator('.entry').count();
  pass('explore: all entries', total === 29, String(total));
  await p.fill('input[type=search]', 'vaccin');
  const nv = await p.locator('.entry').count();
  pass('explore: search "vaccin"', nv >= 2 && nv < 29, String(nv));
  await p.fill('input[type=search]', '');
  await p.click('.seg >> text=Scénario'); await p.waitForTimeout(150);
  pass('explore: era filter future', (await p.locator('.entry').count()) === 8);
  await p.click('.chips >> text=Santé'); await p.waitForTimeout(150);
  pass('explore: era + thread', (await p.locator('.entry').count()) === 3, String(await p.locator('.entry').count()));
  await p.fill('input[type=search]', 'zzzzzz'); await p.waitForTimeout(400);
  pass('explore: empty state', (await p.locator('.empty').count()) === 1);
  await p.click('text=Effacer les filtres');
  await p.waitForTimeout(400);
  pass('explore: reset', (await p.locator('.entry').count()) === 29);
  await shot(p, 'explore-fr.png');
  await p.click('.view-switch >> text=Fil');
  await p.waitForSelector('.lanes .node');
  pass('explore: thread view', (await p.locator('.lanes .node').count()) === 29);
  await p.click('.thread-filter >> text=Exploration');
  await p.waitForTimeout(100);
  pass('explore: thread filter in URL', location_ok(await p.evaluate(() => location.hash)));

  // ── Exhibit ──
  await p.goto(BASE + '#/exhibit/crispr');
  await p.waitForSelector('.exhibit');
  const qs = await p.locator('.q h2').allTextContents();
  pass('exhibit: 5 numbered sections', qs.length === 5 && qs[0].startsWith('01'), qs.join(' | '));
  pass('exhibit: human question', (await p.locator('.hq-box').count()) === 1);
  pass('exhibit: numbered references with author/publisher/year/type', (await p.locator('.src').count()) === 2 && (await p.locator('.src dl > div').count()) === 8);
  pass('exhibit: plate fixed ratio', (await p.locator('.plate svg').count()) === 1 && (await p.locator('.plate svg').evaluate((e) => getComputedStyle(e).aspectRatio)) === '1 / 1');
  pass('exhibit: on the thread + cited link', (await p.textContent('.ex-side')).includes('Casgevy'));
  pass('exhibit: external links rel', (await p.locator('.src a').first().getAttribute('rel')).includes('noopener'));
  pass('exhibit: documented fact label', (await p.textContent('.ex-meta')).includes('Fait documenté'));
  await shot(p, 'exhibit-fr.png', { fullPage: true });
  await p.goto(BASE + '#/exhibit/fusion-plant');
  await p.waitForSelector('.scenario');
  pass('scenario: banner + maturity', (await p.textContent('.scenario')).includes('2/5'));
  pass('scenario: "auteur non précisé"', (await p.textContent('.sources')).includes('Auteur non précisé'));
  pass('scenario: no two futures where none written', (await p.locator('.futures').count()) === 0);
  await p.goto(BASE + '#/exhibit/moon-station');
  await p.waitForSelector('.futures');
  pass('scenario: two futures on moon-station', (await p.textContent('.futures')).includes('Hypothèse'));
  await shot(p, 'exhibit-future-fr.png', { fullPage: true });

  // ── Old routes, method, Artemis ──
  await p.goto(BASE + '#/work/crispr'); await p.waitForSelector('.exhibit');
  pass('old route #/work/crispr', true);
  await p.goto(BASE + '#/method'); await p.waitForSelector('.method');
  const mt = await p.textContent('.method');
  pass('method: Tabler credited', mt.includes('Tabler') && !mt.includes('Lucide'));
  pass('method: 29 = 21 documented + 8 scenarios', mt.includes('29 entrées') && mt.includes('21 réussites documentées') && mt.includes('20 de 2006 à 2025') && mt.includes('8 scénarios'));
  pass('method: thread methodology', mt.includes('Il y en a 4') && mt.includes('pour 4 scénarios'));
  await p.goto(BASE + '#/exhibit/artemis-ii'); await p.waitForSelector('.exhibit');
  const at = await p.textContent('.exhibit');
  pass('artemis-ii: completed 10 April 2026', at.includes('10 avril 2026') && at.includes('Mission accomplie'));
  pass('artemis-ii: NASA post-mission source', (await p.locator('.src a[href*="nasa-welcomes-record-setting-artemis-ii"]').count()) === 1);

  // ── Arabic RTL ──
  await p.goto(BASE); await p.click('button[lang=ar]');
  pass('ar: dir=rtl', (await p.getAttribute('html', 'dir')) === 'rtl' && (await p.getAttribute('html', 'lang')) === 'ar');
  pass('ar: Arabic heading', /[؀-ۿ]/.test(await p.textContent('h1')));
  pass('ar: Arabic serif stack', /Naskh|Geeza|Traditional Arabic/.test(await p.evaluate(() => getComputedStyle(document.querySelector('h1')).fontFamily)));
  await p.locator('#thread-h').scrollIntoViewIfNeeded(); await p.waitForSelector('.lanes .node');
  const xs = await p.evaluate(() => { const a = document.querySelector('.node[aria-label^="2007"]').getBoundingClientRect().x; const b = document.querySelector('.node[aria-label^="2045"]').getBoundingClientRect().x; return [a, b]; });
  pass('ar: thread runs right → left', xs[0] > xs[1], xs.join(','));
  const bodyText = await p.evaluate(() => { const c = document.querySelector('main').cloneNode(true); c.querySelectorAll('.portal-core,.idea-list').forEach((x) => x.remove()); return c.textContent; });
  pass('ar: no French on home', !/ réussites | le | les /.test(bodyText.replace(/Nuit de l’Info/g, '')));
  await p.evaluate(() => scrollTo(0, 0));
  await shot(p, 'home-ar.png');
  await p.goto(BASE + '#/exhibit/thought-to-text'); await p.waitForSelector('.futures');
  await shot(p, 'exhibit-ar.png', { fullPage: true });
  await p.goto(BASE + '#/explore?q=' + encodeURIComponent('القمر')); await p.waitForSelector('.catalogue');
  pass('ar: search القمر', (await p.locator('.entry').count()) >= 2, String(await p.locator('.entry').count()));
  await p.goto(BASE + '#/suggest'); await p.waitForSelector('.wizard'); await p.click('button[type=submit]');
  pass('ar: wizard errors in Arabic', /[؀-ۿ]/.test(await p.textContent('.sg-summary')));
  // English
  await p.click('button[lang=en]');
  pass('en: lang', (await p.getAttribute('html', 'lang')) === 'en' && (await p.textContent('h1')).includes('Suggest'));
  await p.goto(BASE + '#/explore?view=thread'); await p.waitForSelector('.lanes');
  pass('en: thread note', (await p.textContent('.thread-note')).includes('editorial choice'));
  // keyboard
  await p.goto(BASE); await p.keyboard.press('Tab');
  pass('kbd: skip link first', (await p.evaluate(() => document.activeElement.className)) === 'skip');
  // reduced motion: the portal never animates
  const rm = await b.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 900 } });
  await rm.route(/supabase\.co/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '[]' }));
  const rp = await rm.newPage(); await rp.goto(BASE);
  pass('reduced motion: no transition', (await rp.evaluate(() => getComputedStyle(document.querySelector('.p-hand')).transitionDuration)) === '0s');
  await rm.close();
  pass('no JS errors', errors.length === 0, errors.join(' / '));
  pass('no external requests except Supabase', external.every((h) => h.endsWith('.supabase.co')), [...new Set(external)].join(','));

  // ── Mobile (Arabic, then French) ──
  for (const loc of ['ar', 'fr']) {
    const m = await b.newContext({ ...devices['Pixel 7'], locale: loc });
    await m.route(/supabase\.co/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '[]' }));
    const mp = await m.newPage();
    mp.on('pageerror', (e) => errors.push('mobile: ' + e.message));
    const noScroll = () => mp.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
    await mp.goto(BASE);
    pass(`mobile ${loc}: no horizontal scroll (home)`, await noScroll());
    await shot(mp, `mobile-home-${loc}.png`);
    await mp.locator('#thread-h').scrollIntoViewIfNeeded(); await mp.waitForSelector('.rows .row-item');
    pass(`mobile ${loc}: thread as vertical rows`, (await mp.locator('.rows .row-item').count()) === 29 && (await mp.locator('.lanes').count()) === 0);
    await mp.locator('.row-item button').nth(4).click();
    pass(`mobile ${loc}: row opens detail inline`, (await mp.locator('.rows .thread-detail').count()) === 1);
    pass(`mobile ${loc}: no horizontal scroll (thread)`, await noScroll());
    await mp.locator('.rows .thread-detail').scrollIntoViewIfNeeded();
    await shot(mp, `mobile-thread-${loc}.png`);
    await mp.goto(BASE + '#/exhibit/moon-station'); await mp.waitForSelector('.futures');
    pass(`mobile ${loc}: no horizontal scroll (exhibit)`, await noScroll());
    await shot(mp, `mobile-exhibit-${loc}.png`, { fullPage: true });
    await mp.goto(BASE + '#/explore'); await mp.waitForSelector('.catalogue');
    pass(`mobile ${loc}: no horizontal scroll (explore)`, await noScroll());
    await shot(mp, `mobile-explore-${loc}.png`);
    await mp.goto(BASE + '#/suggest'); await mp.waitForSelector('.wizard');
    pass(`mobile ${loc}: no horizontal scroll (suggest)`, await noScroll());
    await shot(mp, `mobile-suggest-${loc}.png`);
    for (const h of ['#/', '#/explore', '#/suggest', '#/exhibit/crispr']) {
      await mp.goto(BASE + h); await mp.waitForTimeout(200);
      const small = await mp.evaluate(() => [...document.querySelectorAll('a,button,input,select,textarea')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.height < 24 || r.width < 24) && !e.closest('.src,.foot,p,li.idea,.side-links,.td-links,dd') && !e.classList.contains('p-dot'); }).map((e) => (e.textContent.trim() || e.outerHTML).slice(0, 30)));
      pass(`mobile ${loc}: tap targets ≥ 24px (${h})`, small.length === 0, small.join(','));
    }
    await m.close();
  }
  pass('mobile: no JS errors', !errors.some((e) => e.startsWith('mobile')), errors.join(' / '));
  await b.close(); srv.close();
  console.log(results.join('\n'));
  const failed = results.filter((r) => r.startsWith('FAIL')).length;
  console.log(failed ? `\n${failed} check(s) failed` : `\nAll ${results.length} end-to-end checks passed ✓`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log(results.join('\n')); console.error(e); srv.close(); process.exit(1); });
