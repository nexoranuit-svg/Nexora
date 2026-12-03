/*
 * NEXORA AI end-to-end checks on the production build (dist/), with a REAL network cut:
 * Playwright's context.setOffline(true) makes every request fail (page and service worker),
 * exactly like airplane mode. Covers: PWA install + service worker, offline reload, assistant (explain,
 * summary, translation, quiz), IndexedDB history, user documents, offline idea queue + sync on reconnect,
 * FR / EN / AR (RTL) / Hassaniya, demo page self-test, mobile layout, console errors, external requests.
 * Usage: npm run build && npm run e2e:ai   (Playwright + Chromium on the machine; not a project dependency)
 * Screenshots: E2E_SHOTS=<dir>.
 */
const { chromium, devices } = require('playwright');
const http = require('http'); const fs = require('fs'); const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');
const SP = process.env.E2E_SHOTS || null;
const shot = (p, name, o = {}) => (SP ? p.screenshot({ path: path.join(SP, name), ...o }) : null);
const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => {
  let f = path.join(DIST, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(DIST) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(DIST, 'index.html');
  r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Content-Length': fs.statSync(f).size }); r.end(fs.readFileSync(f));
}).listen(0);
const BASE = `http://localhost:${srv.address().port}/`;
const results = []; const pass = (n, c, info = '') => { const l = `${c ? 'PASS' : 'FAIL'}  ${n}${info ? '  — ' + info : ''}`; results.push(l); if (process.env.E2E_VERBOSE) console.log(l); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function askAi(p, q) {
  const before = await p.locator('.ai-msg').count();
  await p.fill('#ai-input', q);
  await p.keyboard.press('Enter');
  await p.waitForFunction((n) => document.querySelectorAll('.ai-msg').length > n, before, { timeout: 8000 });
  return (await p.locator('.ai-msg').last().innerText());
}

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, locale: 'fr-FR' });
  const posted = []; const errors = []; const external = [];
  ctx.on('request', (r) => { const u = new URL(r.url()); if (u.hostname !== 'localhost') external.push(u.hostname); });
  await ctx.route(/supabase\.co\/rest\/v1\/submissions/, async (r) => {
    const req = r.request();
    if (req.method() === 'POST') { posted.push(JSON.parse(req.postData())); return r.fulfill({ status: 201, body: '' }); }
    return r.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
  });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error' && !/ERR_INTERNET_DISCONNECTED|ERR_FAILED|Failed to load resource/.test(m.text())) errors.push(m.text()); });

  // ── A · online: first visit installs the service worker ──
  await p.goto(BASE + '#/ai');
  await p.waitForSelector('h1');
  pass('ai: page title NEXORA AI', (await p.textContent('h1')).includes('NEXORA'));
  pass('ai: 4 sections in the sub-menu', (await p.locator('nav[aria-label="Sections de NEXORA AI"] a').count()) === 4);
  pass('ai: suggestions shown on an empty conversation', (await p.locator('main ul button').count()) >= 4);
  const swOk = await p.evaluate(async () => { const r = await navigator.serviceWorker.ready; return !!r.active; });
  pass('pwa: service worker installed and active', swOk);
  await p.reload(); await p.waitForSelector('h1');
  pass('pwa: page controlled by the service worker after reload', await p.evaluate(() => !!navigator.serviceWorker.controller));
  const pre = await p.evaluate(async () => { let n = 0; for (const k of await caches.keys()) n += (await (await caches.open(k)).keys()).length; return n; });
  pass('pwa: app shell precached', pre >= 30, `${pre} files in Cache Storage`);
  const man = await p.evaluate(async () => (await fetch('/manifest.webmanifest')).json());
  pass('pwa: manifest with 192 / 512 / maskable PNG icons', ['192x192', '512x512'].every((s) => man.icons.some((i) => i.sizes === s)) && man.icons.some((i) => i.purpose === 'maskable'));
  pass('ui: chip "En ligne" + "Prêt hors ligne"', /En ligne/.test(await p.textContent('main')) && /Prêt hors ligne/.test(await p.textContent('main')));

  let t = await askAi(p, 'Explique-moi CRISPR simplement');
  pass('assistant online: explains CRISPR from the museum entry', /CRISPR/.test(t) && /ADN/.test(t), t.slice(0, 80).replace(/\n/g, ' '));
  pass('assistant: real source linked (doi.org)', (await p.locator('.ai-msg').last().locator('a[href*="doi.org"]').count()) >= 1);
  pass('assistant: reliability and measured time shown', /Fiabilité/.test(t) && /Réponse locale en [\d.]+ ms/.test(t));
  await shot(p, 'ai-online-desktop.png', { fullPage: true });

  // ── B · airplane mode (real network cut) ──
  await ctx.setOffline(true);
  await p.waitForFunction(() => !navigator.onLine);
  pass('offline: browser reports offline', await p.evaluate(() => !navigator.onLine));
  await p.reload(); await p.waitForSelector('h1', { timeout: 10000 });
  pass('offline: page reloads from the cache (airplane mode)', (await p.textContent('h1')).includes('NEXORA'));
  pass('offline: "Hors ligne" badge in the header', /Hors ligne/.test(await p.textContent('header')));

  // ── C · use the assistant offline ──
  pass('offline: conversation kept after reload (IndexedDB)', /CRISPR/.test(await p.textContent('aside')));
  await p.click('aside button:has-text("Nouvelle conversation")');
  t = await askAi(p, 'Quelle visite guidée dure 5 minutes ?');
  pass('offline: orientation in the museum (tour of 5 min)', /5 minutes/.test(t) && (await p.locator('.ai-msg').last().locator('a[href="#/tours/5"]').count()) >= 1, t.slice(0, 70).replace(/\n/g, ' '));
  pass('offline: answer marked offline', /Hors ligne/.test(t));
  const long = 'Le télescope James-Webb observe dans l’infrarouge. Il a été lancé en décembre 2021. Son miroir mesure 6,5 mètres. Il est placé à 1,5 million de kilomètres de la Terre. Il étudie les premières galaxies. Il observe aussi les atmosphères des exoplanètes. Le projet réunit la NASA, l’ESA et l’agence spatiale canadienne. Les premières images ont été publiées en juillet 2022. Elles montrent des galaxies très lointaines. Les astronomes les étudient encore aujourd’hui.';
  t = await askAi(p, 'Résume : ' + long);
  pass('offline: summary of a pasted text (extractive)', /Résumé : \d+ phrases sur 10/.test(t) && /extractif/.test(t));
  t = await askAi(p, 'Traduis « vaccin » en arabe');
  pass('offline: glossary translation FR → AR', t.includes('لقاح'));
  t = await askAi(p, 'Fais-moi un quiz sur l’ARN messager');
  pass('offline: quiz generated with answers', /Quiz/.test(t) && /_____/.test(t) && /Réponses/.test(t));
  t = await askAi(p, 'Quelle est la capitale du Pérou ?');
  pass('offline: says when it does not know (no invention)', /Je préfère ne pas inventer/.test(t));
  t = await askAi(p, 'Quel est le sujet national ?');
  pass('offline: national topic with the official source', /musée des réussites/.test(t) && (await p.locator('.ai-msg').last().locator('a[href*="nuitdelinfo.com"]').count()) >= 1);
  await shot(p, 'ai-offline-desktop.png', { fullPage: true });

  // copy button
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write']);
  await p.locator('.ai-msg').last().locator('button:has-text("Copier")').click();
  pass('ui: copy answer to clipboard', (await p.evaluate(() => navigator.clipboard.readText())).includes('sujet'));

  // user documents, offline
  await p.goto(BASE + '#/ai/library'); await p.waitForSelector('#lib-mine');
  await p.fill('form input:not([type=file])', 'Cours de biologie : la photosynthèse');
  await p.fill('form textarea', 'La photosynthèse permet aux plantes de fabriquer leur nourriture. Les feuilles captent la lumière du Soleil grâce à la chlorophylle. Elles absorbent du dioxyde de carbone et rejettent du dioxygène. Ce processus a lieu dans les chloroplastes.');
  await p.click('form button[type=submit]');
  await p.waitForSelector('text=Document indexé');
  pass('offline: user document indexed locally', (await p.locator('#lib-mine ~ * li, section li:has-text("photosynthèse")').count()) >= 1);
  await p.goto(BASE + '#/ai'); await p.waitForSelector('#ai-input');
  t = await askAi(p, 'Explique la photosynthèse et la chlorophylle');
  pass('offline: assistant answers from the user document', /chlorophylle/.test(t) && /Votre document/.test(t));

  // museum pages offline (lazy chunks precached)
  for (const h of ['#/rooms', '#/exhibit/crispr', '#/tours/3', '#/method']) {
    await p.goto(BASE + h); await p.waitForSelector('main h1', { timeout: 8000 }).catch(() => {});
    pass(`offline: museum page ${h} works`, (await p.locator('main h1').count()) >= 1);
  }

  // idea queued offline
  await p.goto(BASE + '#/build'); await p.waitForSelector('#sg-title');
  await p.fill('#sg-title', 'Un dessalement solaire pour chaque village');
  await p.fill('#sg-year', '2035');
  await p.selectOption('#sg-field', 'energy');
  await p.click('.sg-nav button[type=submit]'); await p.waitForTimeout(500);
  await p.fill('#sg-short', 'Des unités solaires compactes rendent l’eau de mer potable pour les villages côtiers sans réseau électrique.');
  await p.fill('#sg-why', 'L’accès à l’eau potable reste difficile dans de nombreuses régions côtières et sèches du monde.');
  await p.fill('#sg-impact', 'Des familles boivent une eau sûre et les enfants passent moins de temps à chercher de l’eau.');
  await p.click('.sg-nav button[type=submit]'); await p.waitForTimeout(500);
  for (const c of await p.locator('.checklist input').all()) await c.check();
  await p.click('.sg-nav button[type=submit]'); await p.waitForTimeout(500);
  await p.click('button[type=submit] >> text=Envoyer');
  await p.waitForSelector('text=Enregistrée hors ligne', { timeout: 5000 }).catch(() => {});
  pass('offline: idea kept in the outbox (not lost)', /Enregistrée hors ligne/.test(await p.textContent('main')));
  pass('offline: nothing posted while offline', posted.length === 0);

  // ── D · back online: the outbox is sent ──
  await ctx.setOffline(false);
  await p.waitForFunction(() => navigator.onLine);
  for (let i = 0; i < 20 && !posted.length; i++) await sleep(250);
  pass('online again: queued idea sent automatically', posted.length === 1 && posted[0].title.includes('dessalement'), `${posted.length} POST`);

  // demo page: real measurements + self-test + scenario A–D
  await p.goto(BASE + '#/ai/demo'); await p.waitForSelector('#demo-t');
  await sleep(600);
  const demo = await p.textContent('main');
  pass('demo: indexed documents measured', /\d{3} documents · \d+ termes · index construit en [\d.]+ ms/.test(demo));
  pass('demo: response time measured (median)', /médiane [\d.]+ ms/.test(demo));
  pass('demo: cache size measured', /\d+ fichiers · [\d.]+ [KM]?o/.test(demo));
  pass('demo: no NaN / undefined', !/NaN|undefined/.test(demo));
  await p.click('button:has-text("Tester le fonctionnement hors ligne")');
  await p.waitForFunction(() => document.querySelectorAll('#test-t ~ ul li').length === 5, null, { timeout: 8000 });
  const okCount = await p.locator('#test-t ~ ul li:has-text("réussi")').count();
  pass('demo: offline self-test 5/5', okCount === 5, `${okCount}/5`);
  pass('demo: simulation switched back off after the test', !(await p.isChecked('input[type=checkbox]')));
  const scen = await p.locator('#scen-t').locator('..').locator('..').locator('li:has-text("observé")').count();
  pass('demo: scenarios A, B, C, D observed', scen === 4, `${scen}/4`);
  await shot(p, 'ai-demo.png', { fullPage: true });

  // modes page
  await p.goto(BASE + '#/ai/modes'); await p.waitForSelector('table');
  pass('modes: capability table online / offline', (await p.locator('tbody tr').count()) >= 10 && /Demande le serveur/.test(await p.textContent('table')));

  // ── languages ──
  await p.goto(BASE + '#/ai'); await p.waitForSelector('#ai-input');
  await p.click('header button[aria-label="العربية"]');
  pass('ar: document in RTL', (await p.evaluate(() => document.documentElement.dir)) === 'rtl' && (await p.evaluate(() => document.documentElement.lang)) === 'ar');
  pass('ar: interface translated', /المساعد/.test(await p.textContent('main')) && /القاعات/.test(await p.textContent('header')));
  await p.click('button:has-text("محادثة جديدة") >> nth=0');
  t = await askAi(p, 'ما هو الثقب الأسود؟');
  pass('ar: answer in Arabic with sources', /ثقب أسود/.test(t) && /المصادر/.test(t));
  await p.goto(BASE + '#/rooms'); await p.waitForSelector('text=محتوى المتحف متوفر', { timeout: 5000 }).catch(() => {}); await sleep(600);
  pass('ar: museum page shows the French-content notice and stays LTR', /محتوى المتحف متوفر/.test(await p.textContent('main')) && (await p.locator('main div[dir=ltr][lang=fr]').count()) >= 1);
  await shot(p, 'ar-rooms.png');
  await p.goto(BASE + '#/ai');
  await p.waitForSelector('#ai-input');
  await p.click('header button[aria-label="الحسانية (تقريبية)"]');
  await p.waitForSelector('text=ترجمة تقريبية', { timeout: 5000 }).catch(() => {});
  pass('hsn: approximate-translation warning shown', /ترجمة تقريبية/.test(await p.textContent('main')));
  t = await askAi(p, 'شنهو اللي يخدم بلا إنترنت؟');
  pass('hsn: answer from a Hassaniya document', /بلا إنترنت/.test(t));
  await shot(p, 'ai-hassaniya.png', { fullPage: true });
  await p.click('header button[aria-label="English"]');
  t = await askAi(p, 'Explain CRISPR simply');
  pass('en: answer in English', /CRISPR-Cas9 genetic scissors/.test(t));
  await p.click('header button[aria-label="Français"]');

  // clear history
  await p.click('aside button:has-text("Effacer toutes les conversations")');
  await p.click('aside button:has-text("Confirmer l’effacement")');
  await sleep(200);
  const left = await p.evaluate(() => new Promise((res) => { const r = indexedDB.open('nexora-ai'); r.onsuccess = () => { const q = r.result.transaction('convs').objectStore('convs').count(); q.onsuccess = () => res(q.result); }; }));
  pass('privacy: "delete all" empties IndexedDB', left === 0, `${left} left`);

  // accessibility basics
  const unnamed = await p.evaluate(() => [...document.querySelectorAll('button, a[href]')].filter((e) => !(e.getAttribute('aria-label') || e.textContent.trim() || e.getAttribute('title'))).length);
  pass('a11y: every button / link has a name', unnamed === 0, `${unnamed}`);
  const labelled = await p.evaluate(() => !!document.querySelector('label[for=ai-input]'));
  pass('a11y: chat input has a label', labelled);
  await p.reload(); await p.waitForSelector('#ai-input');
  await p.keyboard.press('Tab');
  pass('a11y: skip link first in tab order', /Aller au contenu/.test(await p.evaluate(() => document.activeElement.textContent)));

  pass('no JS errors (desktop)', errors.length === 0, errors.slice(0, 3).join(' | '));
  pass('no external request except Supabase (mocked)', external.every((h) => h.endsWith('supabase.co')), [...new Set(external)].join(','));

  // ── mobile (iPhone 13) ──
  const m = await b.newContext({ ...devices['iPhone 13'], locale: 'fr-FR' });
  const mp = await m.newPage();
  const merr = []; mp.on('pageerror', (e) => merr.push(e.message));
  for (const h of ['#/ai', '#/ai/library', '#/ai/modes', '#/ai/demo']) {
    await mp.goto(BASE + h); await mp.waitForSelector('h1'); await sleep(300);
    const sx = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    pass(`mobile: no horizontal scroll (${h})`, sx <= 1, `${sx}px`);
  }
  await mp.goto(BASE + '#/ai'); await mp.waitForSelector('#ai-input');
  t = await askAi(mp, 'Explique-moi le paludisme');
  pass('mobile: assistant answers', /paludisme/.test(t));
  const small = await mp.evaluate(() => [...document.querySelectorAll('main button, main a[href]')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height && (r.height < 36 || r.width < 36); }).map((e) => e.textContent.trim().slice(0, 20)));
  pass('mobile: touch targets ≥ 36 px in NEXORA AI', small.length === 0, small.slice(0, 5).join(' | '));
  await shot(mp, 'ai-mobile.png', { fullPage: true });
  await mp.click('header button[aria-controls="mobile-menu"]');
  await mp.click('#mobile-menu button[aria-label="العربية"]');
  await sleep(500);
  const sxr = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  pass('mobile ar: no horizontal scroll in RTL', sxr <= 1, `${sxr}px`);
  await shot(mp, 'ai-mobile-ar.png', { fullPage: true });
  pass('mobile: no JS errors', merr.length === 0, merr.join(' | '));

  await b.close(); srv.close();
  console.log(results.join('\n'));
  const failed = results.filter((r) => r.startsWith('FAIL')).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); srv.close(); process.exit(1); });
