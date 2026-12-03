/*
 * End-to-end checks on the production build (dist/): FR/EN, icons, navigation, animations, photos,
 * keyboard, reduced motion, and desktop / laptop / tablet / mobile layouts.
 * Usage: npm run build && npm run e2e      (needs Playwright with Chromium installed on the machine;
 * it is not a project dependency). Supabase is mocked: no data is written. Screenshots: E2E_SHOTS=<dir>.
 */
const { chromium, devices } = require('playwright');
const http = require('http'); const fs = require('fs'); const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');
const SP = process.env.E2E_SHOTS || null;
const shot = (p, name, o = {}) => (SP ? p.screenshot({ path: path.join(SP, name), ...o }) : null);
const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.webp': 'image/webp' };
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
  pass('home: 8 museum zones in the nav', (await p.locator('.nav a').count()) === 8 && (await p.textContent('.nav')).includes('Carte') && (await p.textContent('.nav')).includes('Futur'));
  pass('home: the key to the museum in the hero', (await p.locator('.hero-key li').count()) === 3 && (await p.textContent('.hero-key')).includes('Scénario'));
  pass('home: 6-step path', (await p.locator('.path .path-step').count()) === 6 && (await p.textContent('.path')).includes('Les souvenirs'));
  pass('nav: no zone marked on the home page', (await p.locator('.nav a[aria-current="page"]').count()) === 0);
  pass('lang: only FR and EN', (await p.locator('header button[lang]').count()) === 2 && (await p.locator('button[lang=ar]').count()) === 0);
  pass('fonts: Inter for text, system fallback', /^"?Inter Variable"?,.*system-ui/.test(await p.evaluate(() => getComputedStyle(document.body).fontFamily)));
  pass('fonts: Fraunces for headings, serif fallback', /^"?Fraunces Variable"?,.*Georgia/.test(await p.evaluate(() => getComputedStyle(document.querySelector('h1')).fontFamily)));
  await p.evaluate(() => document.fonts.ready);
  pass('fonts: self-hosted files loaded', await p.evaluate(() => document.fonts.check('600 32px "Fraunces Variable"') && document.fonts.check('16px "Inter Variable"') && [...document.fonts].some((f) => f.family.includes('Fraunces') && f.status === 'loaded')));
  pass('palette: navy hero, ivory page', await p.evaluate(() => getComputedStyle(document.body).backgroundColor === 'rgb(245, 240, 231)' && getComputedStyle(document.querySelector('header')).backgroundColor === 'rgb(11, 23, 38)'));
  pass('portal: 29 entries as links', (await p.locator('.portal a.p-dot').count()) === 29);
  pass('portal: 41 year ticks', (await p.locator('.portal .p-tick').count()) === 41);
  pass('portal: era classes 20/1/8', (await p.locator('.p-dot.past').count()) === 20 && (await p.locator('.p-dot.present').count()) === 1 && (await p.locator('.p-dot.future').count()) === 8);
  await p.locator('.p-dot').first().focus();
  pass('portal: focus shows the title', (await p.textContent('.portal-core')).includes('2007'));
  pass('icons: Lucide SVGs only', await p.evaluate(() => document.querySelectorAll('svg.lucide').length > 5 && !document.querySelector('svg[class*="tabler"]')));
  pass('icons: no emoji in the interface', await p.evaluate(() => !/\p{Extended_Pictographic}/u.test(document.body.innerText.replace(/[©®™]/g, ''))));
  pass('stats: computed from the collection', await p.evaluate(() => [...document.querySelectorAll('dl dd')].slice(0, 4).map((d) => d.textContent).join() === '29,21,8,46'), await p.evaluate(() => [...document.querySelectorAll('dl dd')].slice(0, 4).map((d) => d.textContent).join()));
  pass('no event / competition mention', await p.evaluate(() => !/Nuit de l|concours|compétition|competition/i.test(document.documentElement.outerHTML)));
  await shot(p, 'home-fr.png');

  // ── The Lost Archive: a labelled story; fragments saved one by one ──
  await p.locator('#archive').scrollIntoViewIfNeeded(); await p.waitForTimeout(600);
  pass('archive: labelled as a story (fiction)', (await p.textContent('.archive-label')).includes('Récit') && (await p.textContent('.archive-note')).includes('fiction'));
  pass('archive: 29 fragments to save', (await p.locator('.fragments button.fragment').count()) === 29 && (await p.textContent('.archive-count')).includes('0 fragment'));
  pass('archive: no shortcut before playing', (await p.locator('.archive-all').count()) === 0 && (await p.locator('.archive-skip').count()) === 1);
  pass('archive: facts and scenarios counted apart', /Faits vérifiés\s*0\/21/.test(await p.textContent('.archive-progress')) && /0\/8/.test(await p.textContent('.archive-progress')));
  pass('archive: fragments fade (animation)', await p.evaluate(() => getComputedStyle(document.querySelector('.fragments button.fragment span')).animationName === 'fade'));
  await p.click('.fragments button.fragment >> text=Le smartphone tactile'); await p.waitForTimeout(400);
  pass('archive: saved fact → verified + link', (await p.textContent('.fragment.saved')).includes('Vérifié') && (await p.getAttribute('.fragment.saved', 'href')) === '#/exhibit/iphone');
  pass('archive: focus stays on the saved fragment', await p.evaluate(() => document.activeElement.classList.contains('saved')));
  await p.click('.fragments button.fragment >> text=Une centrale pilote'); await p.waitForTimeout(400);
  pass('archive: saved scenario → uncertain memory', (await p.locator('.fragment.saved', { hasText: 'Souvenir incertain' }).count()) === 1 && (await p.textContent('.archive-count')).includes('2 fragment'));
  await p.reload(); await p.locator('#archive').scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
  pass('archive: kept for the tab (sessionStorage)', (await p.locator('.fragment.saved').count()) === 2);
  // complete one room by hand → reward
  for (const id of ['perovskite', 'paris-agreement', 'fusion-ignition', 'air-water', 'plastic-enzymes', 'fusion-plant']) {
    const b = p.locator(`.fragments button[data-id="${id}"]`);
    if (await b.count()) { await b.click(); await p.waitForTimeout(120); }
  }
  await p.waitForTimeout(500);
  pass('archive: a complete room is rewarded', (await p.textContent('.archive-reward')).includes('environnement') && (await p.locator('.archive-reward a[href="#/rooms/environment"]').count()) === 1, await p.textContent('.archive-progress'));
  pass('archive: shortcut only after playing', (await p.locator('.archive-all').count()) === 1);
  await p.click('.archive-all'); await p.waitForTimeout(700);
  pass('archive: final screen summarises', (await p.textContent('.archive-done')).includes('restaurée') && (await p.textContent('.archive-end')).includes('21 faits documentés') && (await p.textContent('.archive-end')).includes('8 souvenirs incertains'));
  await p.click('.archive-review'); await p.waitForSelector('.fragments li', { timeout: 5000 });
  pass('archive: fragments can be seen again', (await p.locator('.fragment.saved').count()) === 29);
  await shot(p, 'archive-fr.png', { clip: await p.locator('#archive').boundingBox() });
  await p.click('.path-step >> text=Les salles');
  await p.waitForFunction(() => Math.abs(document.getElementById('home-rooms').getBoundingClientRect().top) < 200, null, { timeout: 5000 }).catch(() => {});
  pass('path: jumps to the rooms step', await p.evaluate(() => Math.abs(document.getElementById('home-rooms').getBoundingClientRect().top) < 200) && (await p.locator('#home-rooms .room-door').count()) === 5);

  // ── Featured gallery: real photos, credited, lazy ──
  await p.locator('#home-works-h').scrollIntoViewIfNeeded();
  await p.waitForTimeout(900);
  const imgs = await p.evaluate(() => [...document.querySelectorAll('main img')].map((i) => ({ alt: i.alt, w: i.getAttribute('width'), h: i.getAttribute('height'), lazy: i.loading, ok: i.complete && i.naturalWidth > 0, src: i.currentSrc })));
  pass('photos: on the home gallery', imgs.length >= 4, String(imgs.length));
  pass('photos: alt + fixed size + lazy', imgs.every((i) => i.alt.length > 10 && i.w && i.h && i.lazy === 'lazy'), JSON.stringify(imgs.filter((i) => !(i.alt.length > 10 && i.w && i.h && i.lazy === 'lazy'))));
  pass('photos: WebP served from the site', imgs.every((i) => /\/images\/[\w-]+-(800|1600)\.webp$/.test(i.src) || !i.src), imgs.map((i) => i.src).join(','));
  await p.locator('#home-works-h').scrollIntoViewIfNeeded(); await p.waitForTimeout(1200);
  pass('photos: loaded', await p.evaluate(() => [...document.querySelectorAll('section#home-works img')].every((i) => i.complete && i.naturalWidth > 0)));
  pass('cards: photo credit on each photo card', await p.evaluate(() => [...document.querySelectorAll('section#home-works article')].filter((a) => a.querySelector('img')).every((a) => /Photo :/.test(a.textContent))));
  pass('animation: revealed on scroll', await p.evaluate(() => getComputedStyle(document.querySelector('section#home-works li')).opacity === '1'));
  const hov = p.locator('section#home-works article').first();
  await hov.hover(); await p.waitForTimeout(800);
  pass('animation: card lifts and image zooms on hover', await hov.evaluate((a) => getComputedStyle(a).translate !== 'none' && getComputedStyle(a.querySelector('img')).scale !== 'none'));
  await shot(p, 'gallery-fr.png');

  // ── Journey through the portal ──
  await p.evaluate(() => scrollTo(0, 0));
  await p.click('text=Franchir le portail');
  await p.waitForSelector('.journey');
  await p.waitForTimeout(500);
  pass('portal: hand turned to 2046', (await p.textContent('.portal-core')).includes('2046'));
  pass('journey: step 1 is Chandrayaan-3', (await p.textContent('.jy-stop h3')).includes('Chandrayaan'));
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(600);
  pass('journey: arrow → 2026', (await p.textContent('.jy-stop h3')).includes('2026'));
  await p.click('[aria-label="Étape suivante"]'); await p.waitForTimeout(600);
  pass('journey: step 3 scenario labelled', (await p.textContent('.jy-stop')).includes('Scénario'));
  await shot(p, 'journey.png');
  await p.click('text=Passer le voyage');
  pass('journey: skippable', (await p.locator('.journey').count()) === 0);

  // ── Two futures ──
  await p.goto(BASE); await p.locator('#home-future').scrollIntoViewIfNeeded();
  await p.waitForSelector('.futures .path-card');
  await p.locator('.futures').scrollIntoViewIfNeeded();
  pass('futures: hypothesis banner', (await p.textContent('.futures-banner')).includes('Hypothèse'));
  const before = await p.textContent('.path-title');
  await p.click('.fr-opt.hard'); await p.waitForTimeout(700);
  const after = await p.textContent('.path-title');
  pass('futures: switch path', before !== after && (await p.locator('.fork.hard').count()) === 1);
  await p.click('.futures-pick >> text=Écrire par la pensée');
  pass('futures: switch scenario', (await p.textContent('.fork-q')).includes('pensée'));
  await shot(p, 'futures-fr.png', { clip: await p.locator('.futures').boundingBox() });

  // ── Suggest wizard (Supabase mocked) ──
  await p.click('.nav >> text=Contribuer');
  await p.waitForSelector('.wizard');
  pass('nav: Contribuer opens "Build the future"', (await p.textContent('h1')).includes('Construire l’avenir') && (await p.textContent('.nav a[aria-current="page"]')).includes('Contribuer'));
  await p.click('.contribute-tabs >> text=Une réussite qui manque');
  await p.waitForSelector('.wizard'); await p.waitForTimeout(500);
  pass('suggest: tab to the past form', (await p.textContent('h1')).includes('Proposer') && (await p.textContent('.nav a[aria-current="page"]')).includes('Contribuer'));
  await p.waitForSelector('.idea');
  pass('suggest: accepted list marked visitor', (await p.textContent('.approved')).includes('Proposition de visiteur') && (await p.textContent('.approved')).includes('Purificateur'));
  pass('suggest: tagged description parsed', (await p.textContent('.approved')).includes('Laboratoire X') && (await p.locator('.idea a[href="https://www.who.int/news"]').count()) === 1);
  await p.click('.sg-nav button[type=submit]');
  pass('suggest: blocks empty step', (await p.locator('.field.bad').count()) === 3 && (await p.textContent('.sg-summary')).length > 5);
  await p.waitForTimeout(100);
  pass('suggest: error summary focused', await p.evaluate(() => document.activeElement.classList.contains('sg-summary')));
  await p.fill('#sg-title', 'Purificateur d’eau solaire');
  await p.fill('#sg-year', '2031');
  await p.selectOption('#sg-field', 'energy');
  await p.click('.sg-nav button[type=submit]');
  pass('suggest: year must be 2006–2026', (await p.textContent('.field.bad')).includes('2006'));
  await p.fill('#sg-year', '2019');
  await p.click('.sg-nav button[type=submit]'); await p.waitForTimeout(500);
  pass('suggest: step 2', (await p.textContent('.sg-h')).includes('importance'));
  await p.fill('#sg-short', 'Un filtre alimenté par le soleil installé dans des écoles.');
  await p.fill('#sg-why', 'L’eau non potable rend malades de nombreux enfants.');
  await p.fill('#sg-impact', 'Des écoles ont de l’eau potable chaque jour.');
  await p.click('.sg-nav button[type=submit]'); await p.waitForTimeout(500);
  await p.fill('#sg-source', 'http://exemple.org');
  await p.fill('#sg-by', 'Université Y');
  await p.click('.sg-nav button[type=submit]');
  pass('suggest: https + checklist required', (await p.textContent('.sg-summary')).length > 5 && (await p.locator('#sg-checks.bad').count()) === 1 && (await p.textContent('.wizard')).includes('https://'));
  await p.fill('#sg-source', 'https://www.exemple.org/rapport');
  for (const c of await p.locator('.checklist input').all()) await c.check();
  await p.click('.sg-nav button[type=submit]'); await p.waitForTimeout(500);
  pass('suggest: review shows answers', (await p.textContent('.sg-review')).includes('Université Y') && (await p.textContent('.sg-review')).includes('2019'));
  pass('suggest: writing language FR/EN only', (await p.locator('#sg-lang option').allTextContents()).join() === 'Français,English');
  await p.selectOption('#sg-lang', 'en');
  await shot(p, 'suggest-review-fr.png', { fullPage: true });
  await p.click('button[type=submit] >> text=Envoyer');
  await p.waitForSelector('.sg-done');
  const sent = posted[0];
  const d = sent && sent.body.description;
  pass('suggest: POST fits table', sent && sent.body.category_id === 'energy' && sent.body.world === 'past' && !('status' in sent.body) && d.length <= 1200 && d.includes('[year] 2019') && d.includes('[source] https://www.exemple.org/rapport') && d.includes('[lang] en'), JSON.stringify(sent && sent.body));
  pass('suggest: uses publishable key only', sent && /sb_publishable_/.test(sent.headers.apikey) && !/service_role|sb_secret/.test(JSON.stringify(sent.headers)));
  pass('suggest: honest pending message', (await p.textContent('.sg-done')).includes('en attente'));
  await p.click('text=Faire une autre proposition'); await p.waitForSelector('#sg-title');
  await p.fill('#sg-title', 'Deuxième'); await p.fill('#sg-year', '2020'); await p.selectOption('#sg-field', 'space'); await p.click('.sg-nav button[type=submit]'); await p.waitForTimeout(500);
  await p.fill('#sg-short', 'Deuxième proposition de test assez longue.'); await p.fill('#sg-why', 'Raison de test assez longue pour passer.'); await p.fill('#sg-impact', 'Effet de test assez long pour passer.'); await p.click('.sg-nav button[type=submit]'); await p.waitForTimeout(500);
  await p.fill('#sg-source', 'https://www.exemple.org/b'); await p.fill('#sg-by', 'Agence Z');
  for (const c of await p.locator('.checklist input').all()) await c.check();
  await p.click('.sg-nav button[type=submit]'); await p.waitForTimeout(500); await p.click('button[type=submit] >> text=Envoyer');
  await p.waitForSelector('.form-msg.wait');
  pass('suggest: cooldown, nothing sent twice', posted.length === 1);

  // ── Museum rooms ──
  await p.click('.nav >> text=Salles'); await p.waitForSelector('.rooms');
  pass('rooms: 5 rooms with photo covers', (await p.locator('.room-door').count()) === 5 && (await p.locator('.room-door img').count()) === 5);
  pass('rooms: nav indicator', (await p.textContent('.nav a[aria-current="page"]')).includes('Salles') && (await p.locator('.nav a[aria-current="page"] > span.absolute').count()) >= 1);
  await shot(p, 'rooms-fr.png');
  await p.click('.room-door >> text=Salle de la santé'); await p.waitForSelector('.room');
  pass('room: health has its entries, facts and scenarios', (await p.locator('.room main, .room ul article').count()) >= 8 && (await p.textContent('.room')).includes('Scénario') && (await p.textContent('.room')).includes('CRISPR'));
  pass('room: photo credit of the cover', (await p.textContent('.room header')).includes('Photo'));
  pass('room: 4 other rooms', (await p.locator('.room .room-door').count()) === 4);
  pass('room: centrepiece + cited link', (await p.textContent('.room-centre')).includes('ARN') && (await p.textContent('.room')).includes('Liens cités dans cette salle'));
  await p.click('.room-next'); await p.waitForTimeout(700);
  pass('room: next room', (await p.textContent('h1')).includes('espace'));

  // ── Unusual collections ──
  await p.click('.nav >> text=Collections'); await p.waitForSelector('.collections');
  pass('collections: 6 collections to pick', (await p.locator('.col-tab').count()) === 6 && (await p.locator('.collection').count()) === 1);
  await p.goto(BASE + '#/collections/sun'); await p.waitForSelector('#col-sun'); await p.waitForTimeout(600);
  pass('collections: deep link opens the collection', (await p.textContent('#col-cur-h')).includes('Soleil') && (await p.locator('#col-sun .col-thumbs li').count()) === 4);
  pass('collections: shows what links the pieces', (await p.textContent('.col-angle')).includes('fusion'));
  const p1 = await p.textContent('.piece h3');
  await p.click('.col-next'); await p.waitForTimeout(500);
  pass('collections: next piece', p1 !== (await p.textContent('.piece h3')) && (await p.textContent('.piece')).includes('Pièce 2 sur 4'));
  await p.locator('.col-viewer').focus().catch(() => {}); await p.locator('.col-next').focus(); await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(500);
  pass('collections: arrow keys', (await p.textContent('.piece')).includes('Pièce 1 sur 4'));
  await p.click('.col-tab >> text=Dans la poche'); await p.waitForTimeout(500);
  pass('collections: switch collection', (await p.evaluate(() => location.hash)) === '#/collections/pocket' && (await p.locator('.col-thumbs li').count()) === 3);

  // ── Guided tours ──
  await p.click('.nav >> text=Visites'); await p.waitForSelector('.tour-card');
  pass('tours: 1, 3, 5, 7 min', (await p.locator('.tour-card').count()) === 4 && (await p.textContent('.tours')).includes('14 étapes'));
  pass('tours: the 1-minute tour is recommended', (await p.textContent('.tour-recommended')).includes('Pour une première visite') && (await p.textContent('.tour-recommended')).includes('1'));
  await p.click('.tour-card >> text=Les grands tournants'); await p.waitForSelector('.journey');
  pass('tour 3 min: 6 stops, step 1 Higgs', (await p.locator('.journey ol li').count()) === 6 && (await p.textContent('.jy-stop h3')).includes('Higgs') && (await p.textContent('.jy-stop')).includes('Étape 1 sur 6'));
  pass('tour: status with time left', /Étape 1 sur 6/.test(await p.textContent('.jy-status')) && /encore \d+ s/.test(await p.textContent('.jy-status')));
  await p.click('[aria-label="Pause"]');
  pass('tour: paused state shown', (await p.textContent('.jy-status')).includes('En pause'));
  await p.click('.jy-sources summary');
  pass('tour: sources of the stop', (await p.locator('.jy-sources a[href^="https://"]').count()) >= 1);
  await p.keyboard.press('End');
  for (let i = 0; i < 6; i++) await p.click('[aria-label="Étape suivante"]');
  await p.waitForTimeout(600);
  pass('tour: ends with links and a recap', (await p.textContent('.jy-end')).includes('Choisir une autre visite') && (await p.locator('.jy-recap a').count()) === 6);
  await p.click('text=Quitter la visite'); await p.waitForSelector('.tour-card');
  pass('tour: leave → tours index', (await p.evaluate(() => location.hash)) === '#/tours');

  // ── Future gallery ──
  await p.click('.nav >> text=Futur'); await p.waitForSelector('.future-gallery');
  pass('future: hypothesis banner', (await p.textContent('.fg-banner')).includes('Hypothèses'));
  pass('future: 8 scenarios, by year', (await p.locator('.fg-item').count()) === 8 && (await p.locator('.fg-item').first().textContent()).includes('2031'));
  pass('future: maturity shown as an editorial estimate', (await p.textContent('.fg-detail')).includes('Maturité scientifique : 4/5') && (await p.textContent('.meter')).includes('Estimation éditoriale'));
  pass('future: today vs imagined side by side', (await p.textContent('.fg-today')).includes('Documenté') && (await p.textContent('.fg-imagine')).includes('Hypothèse'));
  await p.click('.fg-next'); await p.waitForTimeout(500);
  pass('future: next scenario', (await p.evaluate(() => location.hash)) === '#/future/cancer-blood-test');
  await p.click('.fg-prev'); await p.waitForTimeout(500);
  await p.click('.fg-sort >> text=Par maturité'); await p.waitForTimeout(500);
  pass('future: sort by maturity', (await p.locator('.fg-item').first().textContent()).includes('2031') && (await p.locator('.fg-item').last().textContent()).includes('2045'));
  await p.click('.fg-item >> text=station de recherche'); await p.waitForTimeout(600);
  pass('future: select → URL + two futures', (await p.evaluate(() => location.hash)) === '#/future/moon-station' && (await p.locator('.futures').count()) === 1);
  await p.click('.fg-sources summary');
  pass('future: sources on current science', (await p.locator('.fg-sources a[href^="https://"]').count()) >= 1);
  pass('future: limits + full scenario link', (await p.textContent('.fg-detail')).includes('Ce qui reste difficile') && (await p.locator('.fg-detail a[href="#/exhibit/moon-station"]').count()) === 1);
  await shot(p, 'future-fr.png');

  // ── Thread (Explore › Fil) ──
  await p.goto(BASE + '#/explore?view=thread');
  await p.waitForSelector('.lanes .node');
  pass('thread: 29 nodes', (await p.locator('.lanes .node').count()) === 29);
  pass('thread: 4 cited links', (await p.locator('.lanes path.cited').count()) === 4);
  pass('thread: one tab stop (roving)', (await p.locator('.lanes .node[tabindex="0"]').count()) === 1);
  await p.locator('.lanes .node[tabindex="0"]').focus();
  await p.keyboard.press('End'); await p.keyboard.press('ArrowLeft');
  pass('thread: arrow keys move along time', ((await p.evaluate(() => document.activeElement.getAttribute('aria-label'))) || '').startsWith('2042'));
  await p.keyboard.press('Enter');
  pass('thread: detail panel', (await p.textContent('.thread-detail')).includes('2042'));
  await p.click('.thread-filter >> text=Santé'); await p.waitForTimeout(400);
  pass('thread: filter dims others', (await p.locator('.lanes .node.dim').count()) === 29 - 10, String(await p.locator('.lanes .node.dim').count()));
  await p.click('.lanes .node[aria-label*="CRISPR"]');
  pass('thread: cited link shown with citation', (await p.textContent('.thread-detail')).includes('Casgevy') && (await p.textContent('.thread-detail')).includes('Cité dans'));
  await shot(p, 'thread-fr.png');

  // ── Memory map ──
  await p.goto(BASE + '#/map/crispr'); await p.waitForSelector('.map-focus');
  pass('map: focus on CRISPR with its sources', (await p.textContent('.map-focus h2')).includes('CRISPR') && (await p.locator('.map-focus a[href^="https://doi.org/"]').count()) >= 1);
  pass('map: cited link to Casgevy, marked', (await p.locator('.map-rel[data-kind=cited]').count()) === 1 && (await p.textContent('.map-rel[data-kind=cited]')).includes('Casgevy') && (await p.textContent('.map-rel[data-kind=cited]')).includes('Cité dans'));
  pass('map: editorial links say so', (await p.locator('.map-rel[data-kind=editorial]').count()) >= 2 && (await p.textContent('.map-rel[data-kind=editorial]')).includes('Même fil'));
  pass('map: no cause claimed', (await p.textContent('.memory-map')).includes('Aucune relation de cause'));
  await p.waitForTimeout(600);
  pass('map: lines drawn (cited solid, editorial dashed)', (await p.locator('.map-lines path').count()) === (await p.locator('.map-rel').count()) && (await p.locator('.map-lines path:not([stroke-dasharray])').count()) === 1);
  await p.click('.map-rel[data-kind=cited] >> text=Centrer la carte sur ce souvenir'); await p.waitForTimeout(600);
  pass('map: re-centre on Casgevy', (await p.evaluate(() => location.hash)) === '#/map/casgevy' && (await p.textContent('.map-focus h2')).includes('Casgevy'));
  await p.selectOption('#map-pick', 'moon-station'); await p.waitForTimeout(600);
  pass('map: scenario marked as such', (await p.textContent('.map-focus')).includes('Scénario') && (await p.locator('.map-rel[data-kind=cited]').count()) === 2);
  await p.click('.map-view >> text=Liste'); await p.waitForSelector('.map-list');
  pass('map: list alternative with every memory', (await p.locator('.map-list > li').count()) === 29 && (await p.locator('.map-list a[href^="#/exhibit/"]').count()) >= 29);
  await shot(p, 'map-fr.png');

  // ── Explore: index + thread view ──
  await p.click('.nav >> text=Explorer');
  await p.waitForSelector('.catalogue');
  await p.waitForTimeout(600);
  pass('nav: indicator moved to Explorer', (await p.textContent('.nav a[aria-current="page"]')).includes('Explorer') && (await p.locator('.nav a > span.absolute').count()) >= 1);
  const total = await p.locator('.entry').count();
  pass('explore: all entries', total === 29, String(total));
  await p.fill('input[type=search]', 'vaccin'); await p.waitForTimeout(1500);
  const nv = await p.locator('.entry').count();
  pass('explore: search "vaccin"', nv >= 2 && nv < 29, String(nv));
  await p.fill('input[type=search]', '');
  await p.click('.seg >> text=Scénario'); await p.waitForTimeout(900);
  pass('explore: era filter future', (await p.locator('.entry').count()) === 8);
  await p.click('.chips >> text=Santé'); await p.waitForTimeout(900);
  pass('explore: era + thread', (await p.locator('.entry').count()) === 3, String(await p.locator('.entry').count()));
  await p.fill('input[type=search]', 'zzzzzz'); await p.waitForTimeout(400);
  pass('explore: empty state', (await p.locator('.empty').count()) === 1);
  await p.click('text=Effacer les filtres');
  await p.waitForTimeout(1200);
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
  pass('exhibit: 5 numbered sections', qs.length === 5 && (await p.locator('.q').first().textContent()).startsWith('01'), qs.join(' | '));
  pass('exhibit: human question', (await p.locator('.hq-box').count()) === 1);
  pass('exhibit: numbered references with author/publisher/year/type', (await p.locator('.src').count()) === 2 && (await p.locator('.src dl > div').count()) === 8);
  await p.waitForTimeout(800);
  pass('exhibit: large photo, eager, fixed size', await p.evaluate(() => { const i = document.querySelector('.plate img'); return !!i && i.loading === 'eager' && i.getAttribute('width') && i.complete && i.naturalWidth > 0; }));
  pass('exhibit: photo credit (author, licence link, Commons page)', await p.evaluate(() => { const c = document.querySelector('.plate figcaption'); return !!c && /Nishimasu/.test(c.textContent) && !!c.querySelector('a[href^="https://creativecommons.org/licenses/"]') && !!c.querySelector('a[href^="https://commons.wikimedia.org/wiki/File:"]'); }));
  pass('exhibit: on the thread + cited link', (await p.textContent('.ex-side')).includes('Casgevy'));
  pass('exhibit: external links rel', (await p.locator('.src a').first().getAttribute('rel')).includes('noopener'));
  pass('exhibit: documented fact label', (await p.textContent('.ex-meta')).includes('Fait documenté'));
  await shot(p, 'exhibit-fr.png', { fullPage: true });
  await p.goto(BASE + '#/exhibit/fusion-plant');
  await p.waitForSelector('.scenario');
  pass('scenario: original illustration, never a photo', (await p.locator('.plate svg').count()) >= 1 && (await p.locator('.plate img').count()) === 0);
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
  pass('method: Lucide credited', mt.includes('Lucide') && !mt.includes('Tabler'));
  pass('method: photo credits listed', (await p.locator('.credits li').count()) >= 10 && (await p.locator('.credits a[href^="https://commons.wikimedia.org/wiki/File:"]').count()) === (await p.locator('.credits li').count()));
  pass('method: full bibliography with author/publisher/year', (await p.locator('.bib li').count()) === 46);
  pass('method: no event brief', !/Nuit de l/.test(mt));
  pass('method: 29 = 21 documented + 8 scenarios', mt.includes('29 entrées') && mt.includes('21 réussites documentées') && mt.includes('20 de 2006 à 2025') && mt.includes('8 scénarios'));
  pass('method: thread methodology', mt.includes('Il y en a 4') && mt.includes('pour 4 scénarios'));
  await p.goto(BASE + '#/exhibit/artemis-ii'); await p.waitForSelector('.exhibit');
  const at = await p.textContent('.exhibit');
  pass('artemis-ii: completed 10 April 2026', at.includes('10 avril 2026') && at.includes('Mission accomplie'));
  pass('artemis-ii: NASA post-mission source', (await p.locator('.src a[href*="nasa-welcomes-record-setting-artemis-ii"]').count()) === 1);

  // ── English ──
  await p.goto(BASE); await p.click('button[lang=en]');
  pass('en: lang attribute', (await p.getAttribute('html', 'lang')) === 'en' && (await p.getAttribute('html', 'dir')) === 'ltr');
  pass('en: English heading', (await p.textContent('h1')).includes('40 years of human achievements'));
  pass('en: no French in nav', (await p.textContent('.nav')).includes('Explore') && !(await p.textContent('.nav')).includes('Accueil'));
  await p.reload(); await p.waitForSelector('h1');
  pass('en: choice remembered', (await p.getAttribute('html', 'lang')) === 'en');
  await shot(p, 'home-en.png');
  await p.goto(BASE + '#/explore?q=moon'); await p.waitForSelector('.catalogue'); await p.waitForTimeout(500);
  pass('en: search "moon"', (await p.locator('.entry').count()) >= 2, String(await p.locator('.entry').count()));
  await p.goto(BASE + '#/exhibit/webb'); await p.waitForSelector('.exhibit');
  pass('en: exhibit in English', (await p.textContent('.ex-meta')).includes('Documented fact') && (await p.textContent('.q h2')).includes('What happened'));
  pass('en: photo credit in English', (await p.textContent('.plate figcaption')).includes('Photo:'));
  await p.goto(BASE + '#/method'); await p.waitForSelector('.method');
  pass('en: method in English', (await p.textContent('.method')).includes('Photo credits') && (await p.textContent('.method')).includes('All references'));
  await p.goto(BASE + '#/suggest'); await p.waitForSelector('.wizard'); await p.click('.sg-nav button[type=submit]');
  pass('en: wizard errors in English', (await p.textContent('.sg-summary')).includes('Fix the marked fields'));
  pass('en: lang', (await p.textContent('h1')).includes('Suggest'));
  await p.goto(BASE + '#/explore?view=thread'); await p.waitForSelector('.lanes');
  pass('en: thread note', (await p.textContent('.thread-note')).includes('editorial choice'));
  await p.click('button[lang=fr]');
  pass('fr: switch back', (await p.getAttribute('html', 'lang')) === 'fr' && (await p.textContent('h1')).includes('Explorer'));
  // keyboard
  await p.goto(BASE); await p.keyboard.press('Tab');
  pass('kbd: skip link first', await p.evaluate(() => document.activeElement.classList.contains('skip')));
  // reduced motion: the portal never animates
  const rm = await b.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 900 } });
  await rm.route(/supabase\.co/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '[]' }));
  const rp = await rm.newPage(); await rp.goto(BASE);
  pass('reduced motion: no transition', await rp.evaluate(() => { const s = getComputedStyle(document.querySelector('.p-hand')); return s.transitionProperty === 'none' || s.transitionDuration === '0s'; }));
  await rp.locator('#home-works-h').scrollIntoViewIfNeeded(); await rp.waitForTimeout(100);
  pass('reduced motion: content shown at once (no reveal animation)', await rp.evaluate(() => getComputedStyle(document.querySelector('section#home-works li')).opacity === '1'));
  await rp.locator('#archive').scrollIntoViewIfNeeded();
  pass('reduced motion: archive fragments do not fade', await rp.evaluate(() => getComputedStyle(document.querySelector('.fragments button.fragment span')).animationName === 'none'));
  await rp.goto(BASE + '#/tours/1'); await rp.waitForSelector('.journey'); await rp.waitForTimeout(1200);
  pass('reduced motion: tour waits for the visitor', (await rp.locator('.journey [aria-label="Lecture"], .journey [aria-label="Play"]').count()) === 1);
  await rm.close();
  // ── Build the future (fresh browser: no cooldown) ──
  const bc = await b.newContext({ viewport: { width: 1280, height: 900 }, locale: 'fr-FR' });
  const bposted = [];
  await bc.route(/supabase\.co\/rest\/v1\/submissions/, async (r) => {
    const req = r.request();
    if (req.method() === 'POST') { bposted.push(JSON.parse(req.postData())); return r.fulfill({ status: 201, body: '' }); }
    pass('build: approved list asks for future ideas only', /world=eq\.future/.test(req.url()) && /status=eq\.approved/.test(req.url()));
    return r.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
  });
  const bp = await bc.newPage(); bp.on('pageerror', (e) => errors.push('build: ' + e.message));
  await bp.goto(BASE + '#/build'); await bp.waitForSelector('.wizard');
  await bp.fill('#sg-title', 'Des pansements qui signalent une infection');
  await bp.fill('#sg-year', '2024'); await bp.selectOption('#sg-field', 'medicine');
  await bp.click('.sg-nav button[type=submit]');
  pass('build: year must be 2027–2046', (await bp.textContent('.field.bad')).includes('2027'));
  await bp.fill('#sg-year', '2035'); await bp.click('.sg-nav button[type=submit]'); await bp.waitForTimeout(500);
  await bp.fill('#sg-short', 'Un pansement qui change de couleur quand une plaie s’infecte.');
  await bp.fill('#sg-why', 'Les infections de plaies sont souvent repérées trop tard.');
  await bp.fill('#sg-impact', 'Les soignants et les familles agissent plus tôt.');
  await bp.click('.sg-nav button[type=submit]'); await bp.waitForTimeout(500);
  pass('build: no author field, optional source', (await bp.locator('#sg-by').count()) === 0 && (await bp.locator('#sg-source').count()) === 1);
  for (const c of await bp.locator('.checklist input').all()) await c.check();
  pass('build: hypothesis checkbox', (await bp.textContent('.checklist')).includes('hypothèse'));
  await bp.click('.sg-nav button[type=submit]'); await bp.waitForTimeout(500);
  pass('build: review', (await bp.textContent('.sg-review')).includes('2035'));
  await bp.click('button[type=submit] >> text=Envoyer'); await bp.waitForSelector('.sg-done');
  const fb = bposted[0];
  pass('build: POST world=future, no empty source', fb && fb.world === 'future' && fb.category_id === 'medicine' && !('status' in fb) && fb.description.includes('[year] 2035') && !fb.description.includes('[source]'), JSON.stringify(fb));
  pass('build: honest pending message', (await bp.textContent('.sg-done')).includes('relecture') || (await bp.textContent('.sg-done')).includes('attente'));
  await bp.click('button[lang=en]'); await bp.goto(BASE + '#/future'); await bp.waitForSelector('.future-gallery');
  pass('en: future gallery', (await bp.textContent('h1')).includes('Future gallery') && (await bp.textContent('.fg-banner')).includes('Hypotheses'));
  await bp.goto(BASE + '#/rooms/space'); await bp.waitForSelector('.room');
  pass('en: room', (await bp.textContent('h1')).includes('Space room'));
  await bp.goto(BASE + '#/tours'); await bp.waitForSelector('.tour-card');
  pass('en: tours', (await bp.textContent('.tours')).includes('The grand tour'));
  await bp.goto(BASE + '#/collections'); await bp.waitForSelector('.collection');
  pass('en: collections', (await bp.textContent('h1')).includes('Unusual collections'));
  await bp.goto(BASE + '#/'); await bp.locator('#archive').scrollIntoViewIfNeeded();
  pass('en: archive story', (await bp.textContent('.archive-label')).includes('Story') && (await bp.textContent('.archive-note')).includes('fiction'));
  await bc.close();

  pass('no JS errors', errors.length === 0, errors.join(' / '));
  pass('no external requests except Supabase', external.every((h) => h.endsWith('.supabase.co')), [...new Set(external)].join(','));

  // ── Bug in the matrix: 7 hidden anomalies, an investigation, a final report ──
  const xc = await b.newContext({ viewport: { width: 1280, height: 900 }, locale: 'fr-FR' });
  const xp = await xc.newPage(); xp.on('pageerror', (e) => errors.push('matrix: ' + e.message));
  const found = async () => Number(((await xp.textContent('.mx-pill')) || '').match(/(\d+)\/7/)?.[1] ?? -1);
  await xp.goto(BASE + '#/method'); await xp.waitForSelector('.mx-claim');
  pass('matrix: hidden until opened (no notebook, anomalies are plain text)', (await xp.locator('.mx-notebook').count()) === 0 && (await xp.locator('[role=button].mx-target').count()) === 0);
  pass('matrix: the museum claims to have no errors', (await xp.textContent('.mx-claim')).includes('aucune erreur'));
  const c1 = await xp.textContent('.mx-clock time'); await xp.waitForTimeout(2200); const c2 = await xp.textContent('.mx-clock time');
  pass('matrix: museum clock runs backwards', c2 < c1, `${c1} → ${c2}`);
  await xp.click('.mx-claim button');
  pass('matrix: investigation opens with a notebook', (await xp.locator('#mx-panel').count()) === 1 && (await found()) === 0 && await xp.evaluate(() => document.documentElement.classList.contains('mx-lens')));
  await xp.click('#mx-panel button:has-text("Un indice")');
  pass('matrix: a hint links to where to look', (await xp.locator('#mx-panel li a[href="#/rooms/environment"]').count()) === 1);
  await xp.keyboard.press('Escape'); await xp.waitForTimeout(500);
  pass('matrix: Escape closes the notebook', (await xp.locator('#mx-panel').count()) === 0);
  await xp.click('.mx-self-source .mx-target');
  pass('matrix: circular source found', (await found()) === 1 && (await xp.textContent('.mx-toast')).includes('se cite elle-même'));
  await xp.click('.mx-self-source .mx-target');
  pass('matrix: reporting twice counts once', (await found()) === 1 && (await xp.textContent('.mx-toast')).includes('Déjà'));
  await xp.click('footer .mx-clock .mx-target'); await xp.click('footer .mx-target[aria-label="HUMANITY 2046"]');
  pass('matrix: clock and mirrored logo found', (await found()) === 3);
  pass('matrix: footer logo is the mirror of the header one', await xp.evaluate(() => getComputedStyle(document.querySelector('footer svg')).transform !== 'none' && getComputedStyle(document.querySelector('header svg')).transform === 'none'));
  await xp.goto(BASE + '#/rooms/health'); await xp.waitForTimeout(700); await xp.waitForSelector('.room-curator');
  const q1 = await xp.textContent('.room-curator blockquote'); const s1 = await xp.textContent('.room-curator p:last-child');
  await xp.goto(BASE + '#/rooms/space'); await xp.waitForTimeout(700); await xp.waitForSelector('.room-curator');
  pass('matrix: five curators, one sentence', q1 === (await xp.textContent('.room-curator blockquote')) && s1 !== (await xp.textContent('.room-curator p:last-child')));
  await xp.locator('.room-curator .mx-target').focus(); await xp.keyboard.press('Enter');
  pass('matrix: curator found with the keyboard', (await found()) === 4);
  await xp.goto(BASE + '#/rooms/environment'); await xp.waitForTimeout(700); await xp.waitForSelector('.room-next');
  await xp.click('.room-next'); await xp.waitForTimeout(700);
  pass('matrix: after the last room comes room 06/05', (await xp.evaluate(() => location.hash)) === '#/rooms/echo' && (await xp.textContent('.room header')).includes('06/5') && (await xp.locator('.room .room-door').count()) === 4);
  await xp.click('.room header .mx-target');
  pass('matrix: room 06/05 found', (await found()) === 5);
  await xp.goto(BASE + '#/tours/1'); await xp.waitForTimeout(700); await xp.waitForSelector('.journey');
  pass('matrix: the 1-minute tour starts at 61 s (the 3-minute one is exact)', /encore 61 s/.test(await xp.textContent('.jy-status')));
  await xp.click('.jy-status .mx-target');
  pass('matrix: 61-second minute found', (await found()) === 6);
  await xp.goto(BASE); await xp.locator('#archive').scrollIntoViewIfNeeded();
  for (let k = 0; k < 29; k++) { await xp.locator('.fragments button.fragment').first().click(); }
  await xp.waitForSelector('.archive-end');
  pass('matrix: the restored archive mentions a 30th fragment, from 2047', (await xp.textContent('.archive-ghost')).includes('2047'));
  await xp.click('.archive-ghost .mx-target'); await xp.waitForTimeout(1300);
  pass('matrix: 7/7 opens the report', (await found()) === 7 && (await xp.locator('.mx-report li').count()) === 7 && (await xp.textContent('.mx-report')).includes('Aucune œuvre'));
  pass('matrix: report dialog has focus', await xp.evaluate(() => document.activeElement?.classList.contains('mx-report')));
  await xp.keyboard.press('Escape'); await xp.waitForTimeout(500);
  pass('matrix: report closes with Escape', (await xp.locator('.mx-report').count()) === 0);
  await xp.reload(); await xp.waitForTimeout(500);
  pass('matrix: progress kept after reload', (await found()) === 7);
  await xp.evaluate(() => localStorage.setItem('h46.lang', 'en')); await xp.goto(BASE + '#/method'); await xp.reload(); await xp.waitForSelector('.mx-claim');
  pass('matrix: English', (await xp.textContent('.mx-claim')).includes('no errors') && (await xp.textContent('.mx-pill')).includes('Investigation notebook'));
  await xc.close();

  // ── Responsive: desktop, laptop, tablet — FR and EN, every page ──
  const PAGES = ['#/', '#/rooms', '#/rooms/space', '#/collections', '#/tours', '#/tours/7', '#/future', '#/map', '#/map/fusion-plant', '#/build', '#/explore', '#/explore?view=thread', '#/exhibit/webb', '#/exhibit/moon-station', '#/method', '#/suggest'];
  for (const [name, vp] of [['desktop', { viewport: { width: 1440, height: 900 } }], ['laptop', { viewport: { width: 1280, height: 800 } }], ['tablet', devices['iPad (gen 7)']]]) {
    for (const loc of ['fr', 'en']) {
      const c = await b.newContext({ ...vp, locale: loc });
      await c.route(/supabase\.co/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '[]' }));
      const cp = await c.newPage();
      cp.on('pageerror', (e) => errors.push(`${name}: ` + e.message));
      const bad = [];
      for (const h of PAGES) {
        await cp.goto(BASE + h); await cp.waitForTimeout(500); /* the previous page fades out first */ await cp.waitForSelector('main h1', { timeout: 15000 }).catch(() => {}); await cp.waitForTimeout(300);
        const r = await cp.evaluate(() => ({ over: document.documentElement.scrollWidth > window.innerWidth, lang: document.documentElement.lang, h1: !!document.querySelector('h1') }));
        if (r.over || r.lang !== loc || !r.h1) bad.push(`${h}:${JSON.stringify(r)}`);
      }
      pass(`${name} ${loc}: all pages fit, right language`, bad.length === 0, bad.join(' '));
      if (loc === 'fr') { await cp.goto(BASE + '#/'); await cp.waitForTimeout(600); await shot(cp, `${name}-home.png`); await cp.goto(BASE + '#/exhibit/webb'); await cp.waitForTimeout(600); await shot(cp, `${name}-exhibit.png`); }
      await c.close();
    }
  }

  // ── Mobile (French, then English) ──
  for (const loc of ['fr', 'en']) {
    const m = await b.newContext({ ...devices['Pixel 7'], locale: loc });
    await m.route(/supabase\.co/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '[]' }));
    const mp = await m.newPage();
    mp.on('pageerror', (e) => errors.push('mobile: ' + e.message));
    const noScroll = () => mp.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
    await mp.goto(BASE);
    pass(`mobile ${loc}: language from the device`, (await mp.getAttribute('html', 'lang')) === loc);
    pass(`mobile ${loc}: no horizontal scroll (home)`, await noScroll());
    pass(`mobile ${loc}: desktop nav hidden, menu button`, !(await mp.locator('.nav').isVisible()) && (await mp.locator('button[aria-controls=mobile-menu]').isVisible()));
    await mp.click('button[aria-controls=mobile-menu]'); await mp.waitForTimeout(500);
    pass(`mobile ${loc}: menu opens with 8 links + languages`, (await mp.locator('#mobile-menu a').count()) === 8 && (await mp.locator('#mobile-menu button[lang]').count()) === 2);
    await shot(mp, `mobile-menu-${loc}.png`);
    await mp.locator('#mobile-menu a').nth(5).click(); await mp.waitForSelector('.catalogue'); await mp.waitForTimeout(500);
    pass(`mobile ${loc}: menu navigates and closes`, (await mp.locator('#mobile-menu').count()) === 0);
    pass(`mobile ${loc}: no horizontal scroll (explore)`, await noScroll());
    await shot(mp, `mobile-explore-${loc}.png`);
    await mp.goto(BASE); await mp.waitForTimeout(300);
    await shot(mp, `mobile-home-${loc}.png`);
    await mp.locator('#home-works').scrollIntoViewIfNeeded(); await mp.waitForTimeout(600);
    pass(`mobile ${loc}: cards show their link arrow without hover`, await mp.evaluate(() => [...document.querySelectorAll('section#home-works article span.rounded-full')].every((s) => getComputedStyle(s).opacity === '1')));
    await mp.goto(BASE + '#/explore?view=thread'); await mp.waitForSelector('.rows .row-item');
    pass(`mobile ${loc}: thread as vertical rows`, (await mp.locator('.rows .row-item').count()) === 29 && (await mp.locator('.lanes').count()) === 0);
    await mp.locator('.row-item button').nth(4).click(); await mp.waitForTimeout(500);
    pass(`mobile ${loc}: row opens detail inline`, (await mp.locator('.rows .thread-detail').count()) === 1);
    pass(`mobile ${loc}: no horizontal scroll (thread)`, await noScroll());
    await mp.goto(BASE + '#/exhibit/moon-station'); await mp.waitForSelector('.futures');
    pass(`mobile ${loc}: no horizontal scroll (exhibit)`, await noScroll());
    await shot(mp, `mobile-exhibit-${loc}.png`, { fullPage: true });
    await mp.goto(BASE + '#/method'); await mp.waitForSelector('.method');
    pass(`mobile ${loc}: no horizontal scroll (method)`, await noScroll());
    await mp.goto(BASE + '#/suggest'); await mp.waitForSelector('.wizard');
    pass(`mobile ${loc}: no horizontal scroll (suggest)`, await noScroll());
    await shot(mp, `mobile-suggest-${loc}.png`);
    for (const h of ['#/rooms', '#/rooms/health', '#/collections', '#/tours', '#/tours/5', '#/future', '#/map', '#/build']) {
      await mp.goto(BASE + h); await mp.waitForSelector('main h1'); await mp.waitForTimeout(500);
      pass(`mobile ${loc}: no horizontal scroll (${h})`, await noScroll());
    }
    for (const h of ['#/', '#/explore', '#/suggest', '#/exhibit/crispr', '#/rooms', '#/rooms/space', '#/collections', '#/tours', '#/future', '#/map', '#/build']) {
      await mp.goto(BASE + h); await mp.waitForTimeout(400);
      const small = await mp.evaluate(() => [...document.querySelectorAll('a,button,input,select,textarea')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.height < 24 || r.width < 24) && !e.closest('.src,.foot,p,li.idea,dd,.bib,.credits') && !e.classList.contains('p-dot') && !e.classList.contains('sr-only') && !e.matches('article h3 a'); /* card titles: the whole card is the tap target */ }).map((e) => (e.textContent.trim() || e.outerHTML).slice(0, 40)));
      pass(`mobile ${loc}: tap targets ≥ 24px (${h})`, small.length === 0, small.join(','));
      pass(`mobile ${loc}: whole card is the link (${h})`, await mp.evaluate(() => [...document.querySelectorAll('article h3 a')].every((a) => getComputedStyle(a, '::after').position === 'absolute')));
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
