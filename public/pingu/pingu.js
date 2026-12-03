/*!
 * PINGU: HTML ADVENTURE — by NEXORA, for the "Le pingouin prend la page !" challenge (Kernel Panic Systems).
 *
 * The page itself is the level: Pingu walks on the real HTML elements of this website.
 *   - headings, paragraphs, cards, images  -> platforms (one-way: jump through from below, land on top)
 *   - <button>                             -> springs (land on one to bounce high)
 *   - <a>                                  -> portals (stand on a link, press Down: teleport to a lower link)
 *   - <ul> / <ol>                          -> ladders (Up / Down to climb)
 *   - <input> / <textarea> / <select>      -> ice (slippery)
 *   - <span class="pingu-bit">             -> corrupted bits to collect
 *   - <form>                               -> the Kernel vault: type the key to win
 *
 * Vanilla JavaScript, no engine, no framework. The page is restored exactly when the game ends.
 * Start: the 🐧 button (bottom left), the Konami code, or ?pingu in the URL.
 */
(() => {
  'use strict';
  if (window.__pinguLoaded) return;
  window.__pinguLoaded = true;

  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COARSE = matchMedia('(pointer: coarse)').matches;

  // ---------------------------------------------------------------- texts
  const TEXT = {
    fr: {
      launch: 'Libérer Pingu', launchHint: 'Jouer à PINGU : HTML Adventure',
      title: 'PINGU : HTML Adventure',
      story: 'Alerte rouge chez Kernel Panic Systems ! Le virus <b>404-Glitch</b> a infecté ce site : des paragraphes se corrompent, des bits s’éparpillent partout, et des <b>firewalls</b> verrouillent la page. Tout en bas, il a enfermé la <b>Clé du Noyau</b>.',
      mission: 'Pingu, le pingouin gardien de KPS, saute dans le DOM. Ramasse les bits corrompus de chaque zone pour faire tomber les firewalls, puis ouvre le coffre du footer avant la fin du chrono.',
      legendTitle: 'La page est le niveau',
      legend: [
        ['Titres, paragraphes, cartes', 'plateformes'],
        ['&lt;button&gt;', 'trampolines'],
        ['&lt;a&gt; + ↓', 'portails vers un lien plus bas'],
        ['&lt;ul&gt; / &lt;ol&gt; + ↑↓', 'échelles'],
        ['&lt;input&gt;', 'glace (ça glisse !)'],
        ['&lt;span&gt; lumineux', 'bits à ramasser'],
        ['🐛', 'bugs : saute dessus !'],
      ],
      controls: 'Clavier : ← → ou Q D / A D · Saut : Espace, ↑ ou Z / W · ↓ ou S : descendre, portail · P : pause',
      controlsTouch: 'Tactile : utilise les boutons en bas de l’écran.',
      start: 'Lancer la mission', resume: 'Reprendre', restart: 'Recommencer', quit: 'Quitter',
      paused: 'Pause', pausedText: 'Pingu reprend son souffle.',
      level: 'Zone', bits: 'Bits', key: 'Clé', score: 'Score', time: 'Temps', lives: 'Vies',
      zoneClean: (n) => `Zone ${n} nettoyée ! Firewall désactivé`,
      lastZone: 'Dernière zone nettoyée ! Le coffre du footer t’attend',
      firewall: (n) => `FIREWALL · ramasse les ${n} bits de la zone`,
      needBits: 'Le coffre est verrouillé : ramasse d’abord tous les bits',
      portal: 'Portail &lt;a&gt; !', spring: '&lt;button&gt; : boing !', stomp: 'Bug écrasé',
      hurt: 'Aïe ! Un bug', ladder: 'Échelle &lt;ul&gt; : ↑ ↓',
      vaultTitle: 'Coffre du noyau', vaultText: 'Remets les lettres de la clé dans l’ordre. Indice : c’est le cœur d’un système… et le premier mot de « Kernel Panic Systems ».',
      vaultLabel: 'Clé du noyau', vaultSubmit: 'Déverrouiller', vaultWrong: 'Mauvaise clé : −10 s',
      vaultOpen: 'Coffre', winTitle: 'Système restauré !',
      winText: 'Pingu a vaincu 404-Glitch et rendu la Clé du Noyau à Kernel Panic Systems. La page redémarre…',
      overTitle: 'Kernel panic…', overTime: 'Le temps est écoulé.', overLives: 'Pingu n’a plus de vies.',
      final: 'Score final', best: 'Meilleur score', bonus: 'Bonus temps et vies',
      by: 'Un jeu de NEXORA pour Kernel Panic Systems',
      left: 'Gauche', right: 'Droite', jump: 'Sauter', down: 'Descendre',
    },
    en: {
      launch: 'Free Pingu', launchHint: 'Play PINGU: HTML Adventure',
      title: 'PINGU: HTML Adventure',
      story: 'Red alert at Kernel Panic Systems! The <b>404-Glitch</b> virus has infected this website: paragraphs are corrupted, bits are scattered everywhere and <b>firewalls</b> lock the page. At the very bottom, it has locked away the <b>Kernel Key</b>.',
      mission: 'Pingu, KPS’s guardian penguin, jumps into the DOM. Collect each zone’s corrupted bits to bring the firewalls down, then open the vault in the footer before time runs out.',
      legendTitle: 'The page is the level',
      legend: [
        ['Headings, paragraphs, cards', 'platforms'],
        ['&lt;button&gt;', 'springs'],
        ['&lt;a&gt; + ↓', 'portals to a lower link'],
        ['&lt;ul&gt; / &lt;ol&gt; + ↑↓', 'ladders'],
        ['&lt;input&gt;', 'ice (slippery!)'],
        ['glowing &lt;span&gt;', 'bits to collect'],
        ['🐛', 'bugs: jump on them!'],
      ],
      controls: 'Keyboard: ← → or A D · Jump: Space, ↑ or W · ↓ or S: drop down, portal · P: pause',
      controlsTouch: 'Touch: use the buttons at the bottom of the screen.',
      start: 'Start the mission', resume: 'Resume', restart: 'Restart', quit: 'Quit',
      paused: 'Paused', pausedText: 'Pingu catches his breath.',
      level: 'Zone', bits: 'Bits', key: 'Key', score: 'Score', time: 'Time', lives: 'Lives',
      zoneClean: (n) => `Zone ${n} cleaned! Firewall down`,
      lastZone: 'Last zone cleaned! The footer vault is waiting',
      firewall: (n) => `FIREWALL · collect the zone’s ${n} bits`,
      needBits: 'The vault is locked: collect every bit first',
      portal: '&lt;a&gt; portal!', spring: '&lt;button&gt;: boing!', stomp: 'Bug squashed',
      hurt: 'Ouch! A bug', ladder: '&lt;ul&gt; ladder: ↑ ↓',
      vaultTitle: 'Kernel vault', vaultText: 'Put the letters of the key back in order. Hint: it is the heart of a system… and the first word of “Kernel Panic Systems”.',
      vaultLabel: 'Kernel key', vaultSubmit: 'Unlock', vaultWrong: 'Wrong key: −10 s',
      vaultOpen: 'Vault', winTitle: 'System restored!',
      winText: 'Pingu defeated 404-Glitch and gave the Kernel Key back to Kernel Panic Systems. The page reboots…',
      overTitle: 'Kernel panic…', overTime: 'Time is up.', overLives: 'Pingu has no lives left.',
      final: 'Final score', best: 'Best score', bonus: 'Time and lives bonus',
      by: 'A NEXORA game for Kernel Panic Systems',
      left: 'Left', right: 'Right', jump: 'Jump', down: 'Down',
    },
  };
  let L = TEXT.fr;

  // ---------------------------------------------------------------- tuning
  const CFG = {
    gravity: 0.55, jump: -11.8, spring: -17.5, speed: 4.6, maxFall: 15, climb: 3.4,
    w: 40, h: 46, zones: 3, bitsPerZone: 5, time: 300, lives: 3, word: 'KERNEL',
  };
  const PLATFORM_SEL = 'h1,h2,h3,h4,h5,h6,p,li,a,button,img,input,textarea,select,label,blockquote,figure,figcaption,article,[class*="card"],[class*="rounded-"]';
  const LADDER_SEL = 'ul,ol';
  const GLITCH_SEL = 'p,h2,h3';

  // ---------------------------------------------------------------- art (original drawings)
  const PENGUIN_SVG = `
<svg viewBox="0 0 40 46" aria-hidden="true">
  <g class="pg-flip">
    <ellipse class="pg-fin pg-fin-l" cx="6.5" cy="28" rx="3.4" ry="8.5" fill="#0b1726"/>
    <ellipse class="pg-fin pg-fin-r" cx="33.5" cy="28" rx="3.4" ry="8.5" fill="#0b1726"/>
    <ellipse cx="20" cy="28" rx="14.5" ry="16" fill="#0b1726"/>
    <ellipse cx="20" cy="31" rx="9.5" ry="12" fill="#f5f0e7"/>
    <circle cx="20" cy="13" r="11" fill="#0b1726"/>
    <ellipse cx="21" cy="15" rx="7.6" ry="6.6" fill="#f5f0e7"/>
    <circle cx="18" cy="13.2" r="1.9" fill="#0b1726"/><circle cx="25" cy="13.2" r="1.9" fill="#0b1726"/>
    <circle cx="18.6" cy="12.5" r=".6" fill="#fff"/><circle cx="25.6" cy="12.5" r=".6" fill="#fff"/>
    <path d="M19 16.6h7.5l-3.6 3.4z" fill="#d77a36"/>
    <path d="M9 21.5q11 5.5 22 0v3.2q-11 5.6-22 0z" fill="#138477"/>
    <rect x="25" y="23.5" width="4.4" height="9" rx="1.6" fill="#138477"/>
    <text x="13.2" y="26" font-size="3.4" font-family="monospace" font-weight="700" fill="#e1f1ed">KPS</text>
    <ellipse class="pg-foot" cx="14" cy="44" rx="5.2" ry="2.1" fill="#d77a36"/>
    <ellipse class="pg-foot" cx="26" cy="44" rx="5.2" ry="2.1" fill="#d77a36"/>
  </g>
</svg>`;
  const BUG_SVG = `
<svg viewBox="0 0 30 20" aria-hidden="true">
  <g stroke="#2b0a14" stroke-width="1.4" stroke-linecap="round">
    <path d="M6 9 1 5M6 13 0 13M7 16 2 19M24 9l5-4M24 13h6M23 16l5 3"/>
  </g>
  <ellipse cx="15" cy="12" rx="10" ry="7" fill="#e0245e"/>
  <path d="M15 5v14" stroke="#2b0a14" stroke-width="1.2"/>
  <circle cx="11" cy="10" r="1.6" fill="#2b0a14"/><circle cx="19" cy="14" r="1.6" fill="#2b0a14"/>
  <circle cx="15" cy="4.5" r="3.6" fill="#2b0a14"/>
  <circle cx="13.7" cy="4" r="1" fill="#05d9e8"/><circle cx="16.3" cy="4" r="1" fill="#05d9e8"/>
</svg>`;

  // ---------------------------------------------------------------- helpers
  const $ = (tag, cls, html) => {
    const n = document.createElement(tag);
    n.setAttribute('data-pingu', '');
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const rand = (a, b) => a + Math.random() * (b - a);
  const shuffle = (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
  const overlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  const fmtTime = (s) => { s = Math.max(0, Math.ceil(s)); return `${(s / 60) | 0}:${String(s % 60).padStart(2, '0')}`; };

  const fixedCache = new WeakMap();
  function inFixedLayer(el) {
    // Elements in a fixed or sticky box move with the screen, not with the page: they cannot be platforms.
    const chain = [];
    let res = false;
    for (let n = el; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
      if (fixedCache.has(n)) { res = fixedCache.get(n); break; }
      chain.push(n);
      const pos = getComputedStyle(n).position;
      if (pos === 'fixed' || pos === 'sticky') { res = true; break; }
    }
    for (const n of chain) fixedCache.set(n, res);
    return res;
  }
  function kindOf(el) {
    const tag = el.tagName;
    if (tag === 'BUTTON') return 'spring';
    if (tag === 'A') return 'portal';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return 'ice';
    return 'solid';
  }

  // ---------------------------------------------------------------- state
  const G = {
    active: false, state: 'off', raf: 0, last: 0, acc: 0, frame: 0,
    plats: [], ladders: [], byEl: new Map(), docW: 0, docH: 0, ox: 0, oy: 0,
    walls: [], zones: [], bits: [], bugs: [], vault: null,
    keys: { left: 0, right: 0, up: 0, down: 0 }, pressed: { jump: 0, down: 0 },
    p: null, score: 0, time: CFG.time, lives: CFG.lives, revealed: [], perm: [],
    touched: new Set(), marked: new Set(), ui: {}, toastTimer: 0, lastHint: {},
    onKey: null, onKeyUp: null, onHash: null, onBlur: null, cam: 0,
  };

  // ---------------------------------------------------------------- page scan
  function scan() {
    const sx = scrollX, sy = scrollY;
    const lr = G.ui.layer.getBoundingClientRect();
    G.ox = lr.left + sx; G.oy = lr.top + sy;
    const plats = [], ladders = [], byEl = new Map();
    for (const el of document.querySelectorAll(PLATFORM_SEL)) {
      if (el.closest('[data-pingu]')) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 28 || r.height < 8) continue;
      if (inFixedLayer(el)) continue;
      const pl = { el, x: r.left + sx - G.ox, y: r.top + sy - G.oy, w: r.width, h: r.height, kind: kindOf(el) };
      plats.push(pl); byEl.set(el, pl);
    }
    for (const el of document.querySelectorAll(LADDER_SEL)) {
      if (el.closest('[data-pingu]') || el.children.length < 2) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 28 || r.height < 40 || inFixedLayer(el)) continue;
      const ld = { el, x: r.left + sx - G.ox, y: r.top + sy - G.oy, w: r.width, h: r.height, kind: 'ladder' };
      ladders.push(ld); byEl.set(el, ld);
    }
    G.plats = plats; G.ladders = ladders; G.byEl = byEl;
    G.docW = document.documentElement.clientWidth;
    G.docH = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) - G.oy;
    G.floor = { x: 0, y: G.docH - 4, w: G.docW, h: 4, kind: 'floor' };
  }

  function markElements() {
    for (const pl of G.plats) {
      if (pl.kind === 'spring') mark(pl.el, 'pingu-spring');
      else if (pl.kind === 'portal') mark(pl.el, 'pingu-portal');
      else if (pl.kind === 'ice') mark(pl.el, 'pingu-ice');
    }
    for (const ld of G.ladders) mark(ld.el, 'pingu-ladder');
  }
  function mark(el, cls) { el.classList.add(cls); G.marked.add([el, cls]); }
  function touch(el, cls, ms) {
    el.classList.add(cls);
    const key = [el, cls];
    G.marked.add(key);
    setTimeout(() => { el.classList.remove(cls); G.marked.delete(key); }, ms);
  }

  // position of something anchored to a page element (follows it if the layout moves)
  function anchorPos(o) {
    if (o.el) {
      const pl = G.byEl.get(o.el);
      if (pl) { o.ax = pl.x; o.ay = pl.y; o.aw = pl.w; }
    }
    return { x: o.ax + o.ox, y: o.ay + o.oy };
  }

  // ---------------------------------------------------------------- level setup
  function setupLevels() {
    const L3 = G.docH / CFG.zones;
    G.walls = [];
    for (let i = 1; i < CFG.zones; i++) {
      const y = Math.round(L3 * i);
      const el = $('div', 'pingu-firewall', `<span>${L.firewall(CFG.bitsPerZone)}</span>`);
      el.style.top = y + 'px';
      G.ui.layer.appendChild(el);
      G.walls.push({ x: 0, y, w: G.docW, h: 6, kind: 'wall', open: false, el, zone: i - 1 });
    }
    G.zones = [];
    for (let z = 0; z < CFG.zones; z++) {
      const top = z === 0 ? 0 : G.walls[z - 1].y;
      const bottom = z < CFG.zones - 1 ? G.walls[z].y : G.docH;
      G.zones.push({ top, bottom, left: CFG.bitsPerZone, glitched: [] });
    }

    // corrupted bits (<span>) anchored above real platforms
    G.bits = [];
    G.zones.forEach((zone, z) => {
      const cands = shuffle(G.plats.filter((p) => p.y > zone.top + 90 && p.y < zone.bottom - 30 && p.w >= 50));
      const picked = [];
      for (const c of cands) {
        if (picked.length >= CFG.bitsPerZone) break;
        if (picked.some((q) => Math.abs(q.y - c.y) < 70 && Math.abs(q.x - c.x) < 200)) continue;
        picked.push(c);
      }
      for (let i = 0; i < CFG.bitsPerZone; i++) {
        const c = picked[i];
        const span = $('span', 'pingu-bit', '01#$%&@'[(Math.random() * 7) | 0]);
        span.setAttribute('aria-hidden', 'true');
        G.ui.layer.appendChild(span);
        const bit = c
          ? { el: c.el, ax: c.x, ay: c.y, aw: c.w, ox: rand(4, Math.max(5, c.w - 26)), oy: -rand(28, 80), w: 22, h: 22, zone: z, span }
          // not enough page elements: float the bit just above the zone's floor
          : { el: null, ax: rand(40, G.docW - 80), ay: zone.bottom, aw: 0, ox: 0, oy: -rand(30, 70), w: 22, h: 22, zone: z, span };
        G.bits.push(bit);
      }
      // the virus corrupts a few texts of the zone
      const texts = shuffle([...document.querySelectorAll(GLITCH_SEL)].filter((el) => {
        const pl = G.byEl.get(el);
        return pl && pl.y > zone.top && pl.y < zone.bottom;
      })).slice(0, 4);
      for (const el of texts) { mark(el, 'pingu-glitch'); zone.glitched.push(el); }
    });

    // bugs patrol on wide platforms
    G.bugs = [];
    G.zones.forEach((zone, z) => {
      const cands = shuffle(G.plats.filter((p) => p.y > zone.top + 160 && p.y < zone.bottom - 20 && p.w >= 160 && p.kind === 'solid'));
      const n = Math.min(cands.length, z + 1);
      for (let i = 0; i < n; i++) {
        const c = cands[i];
        const el = $('div', 'pingu-bug', BUG_SVG);
        G.ui.layer.appendChild(el);
        G.bugs.push({ el: c.el, ax: c.x, ay: c.y, aw: c.w, off: rand(0, c.w - 30), dir: Math.random() < 0.5 ? -1 : 1, speed: rand(0.9, 1.5) + z * 0.25, w: 30, h: 20, node: el, dead: false });
      }
    });

    // the vault waits on the floor of the page, in the footer
    const v = $('div', 'pingu-vault', `<span class="pv-lock">🔒</span><span class="pv-lab">${L.vaultOpen}</span>`);
    G.ui.layer.appendChild(v);
    G.vault = { w: 64, h: 60, node: v };

    // key letters: each cleaned zone reveals two letters, shown in a scrambled order
    G.revealed = new Array(CFG.word.length).fill(false);
    let perm;
    do { perm = shuffle([...Array(CFG.word.length).keys()]); } while (perm.map((i) => CFG.word[i]).join('') === CFG.word);
    G.perm = perm;
  }

  // ---------------------------------------------------------------- game flow
  function newPlayer() {
    const startX = Math.min(80, G.docW / 2);
    return { x: startX, y: 90, w: CFG.w, h: CFG.h, vx: 0, vy: 0, ground: false, on: null, coyote: 0, climb: false, dropY: null, inv: 0, face: 1, wasGround: false };
  }

  function launch() {
    if (G.active) return;
    G.active = true;
    L = (document.documentElement.lang || 'fr').toLowerCase().startsWith('en') ? TEXT.en : TEXT.fr;
    document.documentElement.classList.add('pingu-on');
    buildUI();
    bindInput();
    showIntro();
  }

  function begin() {
    clearWorld();
    window.scrollTo({ top: 0, behavior: 'instant' });
    scan();
    markElements();
    setupLevels();
    G.p = newPlayer();
    G.score = 0; G.time = CFG.time; G.lives = CFG.lives; G.frame = 0;
    G.cam = scrollY;
    G.ui.player.classList.remove('pingu-gone');
    closeModal();
    G.state = 'run';
    toast(L.firewall(CFG.bitsPerZone));
    renderHUD(true);
    startLoop();
  }

  function clearWorld() {
    for (const [el, cls] of G.marked) el.classList.remove(cls);
    G.marked.clear();
    if (G.ui.layer) G.ui.layer.querySelectorAll('.pingu-firewall,.pingu-bit,.pingu-bug,.pingu-vault,.pingu-pop,.pingu-spark').forEach((n) => n.remove());
    G.walls = []; G.bits = []; G.bugs = []; G.zones = [];
  }

  function quit() {
    cancelAnimationFrame(G.raf); G.raf = 0;
    clearWorld();
    unbindInput();
    for (const k of ['layer', 'hud', 'snow', 'toast', 'modal', 'touch']) G.ui[k]?.remove();
    G.ui = {};
    document.documentElement.classList.remove('pingu-on');
    G.active = false; G.state = 'off';
    launcherBtn.focus({ preventScroll: true });
  }

  function pause() {
    if (G.state !== 'run') return;
    G.state = 'pause';
    showModal(`<h2>${L.paused}</h2><p>${L.pausedText}</p>`, [
      [L.resume, () => { closeModal(); G.state = 'run'; }],
      [L.restart, begin],
      [L.quit, quit],
    ]);
  }

  // ---------------------------------------------------------------- loop
  function startLoop() {
    cancelAnimationFrame(G.raf);
    G.last = performance.now(); G.acc = 0;
    const STEP = 1000 / 60;
    const tick = (now) => {
      G.raf = requestAnimationFrame(tick);
      let dt = Math.min(100, now - G.last); G.last = now;
      if (G.state === 'run') {
        G.acc += dt;
        let n = 0;
        while (G.acc >= STEP && n < 5) {
          try { step(); } catch (e) { console.error('[pingu]', e); }
          G.acc -= STEP; n++;
          if (G.state !== 'run') break;
        }
        G.time -= dt / 1000;
        if (G.time <= 0 && G.state === 'run') gameOver(L.overTime);
        render();
        camera();
      }
      snow(dt);
    };
    G.raf = requestAnimationFrame(tick);
  }

  function solids() {
    const list = G.plats.slice();
    for (const w of G.walls) if (!w.open) list.push(w);
    list.push(G.floor);
    return list;
  }

  function step() {
    const p = G.p, k = G.keys;
    G.frame++;
    if (G.frame % 20 === 0) scan();

    // ladders: <ul>/<ol>
    const lad = G.ladders.find((l) => overlap(p, { x: l.x + 4, y: l.y - p.h + 6, w: l.w - 8, h: l.h + p.h - 6 }));
    if (lad && (k.up || (k.down && !p.ground)) && !p.climb) { p.climb = true; p.dropY = null; hint('ladder', L.ladder); }
    if (lad && k.down && p.ground && !p.climb) { p.climb = true; p.dropY = p.y + p.h; }
    if (!lad) p.climb = false;

    // horizontal
    const dir = (k.right ? 1 : 0) - (k.left ? 1 : 0);
    if (dir) p.face = dir;
    const onIce = p.ground && p.on && p.on.kind === 'ice';
    const grip = p.climb ? 0.5 : p.ground ? (onIce ? 0.035 : 0.3) : 0.12;
    p.vx += (dir * CFG.speed * (onIce ? 1.25 : 1) - p.vx) * grip;

    // vertical
    if (p.climb) {
      p.vy = ((k.down ? 1 : 0) - (k.up ? 1 : 0)) * CFG.climb;
      if (G.pressed.jump) { p.climb = false; p.vy = CFG.jump * 0.8; }
    } else {
      p.vy = Math.min(p.vy + CFG.gravity, CFG.maxFall);
      if (G.pressed.jump && (p.ground || p.coyote > 0)) { p.vy = CFG.jump; p.ground = false; p.coyote = 0; sfxJump(); }
      if (G.pressed.down && p.ground) {
        if (!(p.on && p.on.kind === 'portal' && portal())) { p.dropY = p.y + p.h; p.ground = false; p.vy = 2; }
      }
    }
    G.pressed.jump = 0; G.pressed.down = 0;

    const prevTop = p.y, prevBottom = p.y + p.h, wasGround = p.ground;
    p.x = Math.max(0, Math.min(G.docW - p.w, p.x + p.vx));
    p.y += p.vy;

    // closed firewalls block both ways (ladders cannot bypass them)
    for (const w of G.walls) {
      if (w.open) continue;
      if (prevBottom <= w.y + 0.5 && p.y + p.h > w.y) { p.y = w.y - p.h; if (p.vy > 0) p.vy = 0; p.climb = p.climb && !k.down; hint('wall', L.firewall(CFG.bitsPerZone)); }
      else if (prevTop >= w.y + w.h - 0.5 && p.y < w.y + w.h) { p.y = w.y + w.h; p.vy = Math.max(0, p.vy); }
    }

    // one-way platforms
    p.ground = false;
    if (!p.climb && p.vy >= 0) {
      const bottom = p.y + p.h, tol = wasGround ? 10 : 0.5;
      let best = null;
      for (const s of solids()) {
        if (p.x + p.w - 8 < s.x || p.x + 8 > s.x + s.w) continue;
        if (s.y < prevBottom - tol || s.y > bottom) continue;
        if (p.dropY != null && s.y <= p.dropY + 1 && s.kind !== 'wall' && s.kind !== 'floor') continue;
        if (!best || s.y < best.y) best = s;
      }
      if (best) {
        const impact = p.vy;
        p.y = best.y - p.h; p.vy = 0; p.ground = true; p.on = best;
        if (!wasGround || p.lastOn !== best) landOn(best, impact);
        p.lastOn = best;
      }
    }
    if (p.climb && G.floor && p.y + p.h > G.floor.y) { p.y = G.floor.y - p.h; p.climb = false; }
    if (!p.ground) { p.coyote = wasGround && p.vy >= 0 ? 6 : Math.max(0, p.coyote - 1); p.lastOn = null; }
    if (p.dropY != null && p.y + p.h > p.dropY + 26) p.dropY = null;
    if (p.inv > 0) p.inv--;

    // bits
    for (const b of G.bits) {
      if (b.taken) continue;
      const pos = anchorPos(b);
      b.x = pos.x; b.y = pos.y;
      if (overlap(p, b)) collect(b);
    }

    // bugs
    for (const bug of G.bugs) {
      if (bug.dead) continue;
      const pl = G.byEl.get(bug.el);
      if (pl) { bug.ax = pl.x; bug.ay = pl.y; bug.aw = pl.w; }
      bug.off += bug.dir * bug.speed;
      if (bug.off < 0) { bug.off = 0; bug.dir = 1; }
      if (bug.off > bug.aw - bug.w) { bug.off = Math.max(0, bug.aw - bug.w); bug.dir = -1; }
      bug.x = bug.ax + bug.off; bug.y = bug.ay - bug.h;
      if (!overlap(p, bug)) continue;
      if (p.vy > 0.5 && prevBottom <= bug.y + 10) {
        bug.dead = true; bug.node.classList.add('pingu-squash');
        setTimeout(() => bug.node.remove(), 500);
        p.vy = -8.5; G.score += 150; pop(bug.x, bug.y, '+150'); toast(L.stomp); sfx(520, 0.08);
      } else if (p.inv <= 0) {
        hurt(bug);
      }
    }

    // vault
    const v = G.vault;
    v.x = G.docW / 2 - v.w / 2; v.y = G.floor.y - v.h;
    if (overlap(p, v)) {
      if (G.zones.every((z) => z.left === 0)) openVault();
      else hint('vault', L.needBits);
    }
  }

  function landOn(s, impact) {
    if (s.el && impact > 2) touch(s.el, 'pingu-touch', 260);
    if (s.kind === 'spring' && impact > 3) {
      G.p.vy = CFG.spring; G.p.ground = false;
      touch(s.el, 'pingu-press', 180);
      hint('spring', L.spring); sfx(330, 0.12, 'triangle', 660);
    }
  }

  function portal() {
    const p = G.p;
    const wall = G.walls.find((w) => !w.open && w.y > p.y);
    const limit = wall ? wall.y : G.docH;
    const here = p.y + p.h;
    const targets = G.plats.filter((s) => s.kind === 'portal' && s.y > here + 40 && s.y < limit - 10 && s !== p.on);
    if (!targets.length) return false;
    targets.sort((a, b) => a.y - b.y);
    const t = targets[0];
    spark(p.x + p.w / 2, p.y + p.h / 2);
    p.x = Math.max(0, Math.min(G.docW - p.w, t.x + t.w / 2 - p.w / 2));
    p.y = t.y - p.h; p.vy = 0; p.vx = 0; p.on = t; p.lastOn = t; p.ground = true;
    spark(p.x + p.w / 2, p.y + p.h / 2);
    touch(t.el, 'pingu-touch', 400);
    toast(L.portal); sfx(880, 0.15, 'sine', 220);
    return true;
  }

  function collect(b) {
    b.taken = true;
    b.span.classList.add('pingu-taken');
    setTimeout(() => b.span.remove(), 400);
    G.score += 100; pop(b.x, b.y, '+100'); sfx(990, 0.06, 'square');
    const zone = G.zones[b.zone];
    zone.left--;
    if (zone.left === 0) zoneCleared(b.zone);
    renderHUD();
  }

  function zoneCleared(z) {
    const zone = G.zones[z];
    for (const el of zone.glitched) { el.classList.remove('pingu-glitch'); touch(el, 'pingu-cleaned', 900); }
    const w = G.walls[z];
    if (w) { w.open = true; w.el.classList.add('pingu-open'); }
    for (let i = z * 2; i < Math.min(CFG.word.length, z * 2 + 2); i++) G.revealed[i] = true;
    if (z === CFG.zones - 1) for (let i = 0; i < CFG.word.length; i++) G.revealed[i] = true;
    G.score += 500;
    toast(z === CFG.zones - 1 ? L.lastZone : L.zoneClean(z + 1));
    sfx(523, 0.1, 'triangle', 1046);
    renderHUD(true);
  }

  function hurt(bug) {
    const p = G.p;
    G.lives--; p.inv = 90; p.vy = -7; p.vx = p.x < bug.x ? -7 : 7; p.ground = false;
    toast(L.hurt); sfx(140, 0.2, 'sawtooth');
    renderHUD(true);
    if (G.lives <= 0) gameOver(L.overLives);
  }

  // ---------------------------------------------------------------- vault (a real <form>)
  function openVault() {
    if (G.state !== 'run') return;
    G.state = 'vault';
    const letters = G.perm.map((i) => `<span class="pk-letter">${CFG.word[i]}</span>`).join('');
    const form = `
      <h2>🔐 ${L.vaultTitle}</h2>
      <p class="pk-letters" aria-label="${G.perm.map((i) => CFG.word[i]).join(' ')}">${letters}</p>
      <p>${L.vaultText}</p>
      <form class="pingu-form" autocomplete="off">
        <label for="pingu-key">${L.vaultLabel}</label>
        <input id="pingu-key" name="key" maxlength="12" required spellcheck="false" autocapitalize="characters" />
        <p class="pk-err" role="alert"></p>
        <button type="submit" class="pm-btn pm-main">${L.vaultSubmit}</button>
      </form>`;
    showModal(form, [[L.resume, () => { closeModal(); G.state = 'run'; G.p.x += G.p.x < G.vault.x ? -60 : 60; }]]);
    const f = G.ui.modal.querySelector('form');
    const input = f.querySelector('input');
    setTimeout(() => input.focus(), 30);
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      if (input.value.trim().toUpperCase() === CFG.word) { win(); return; }
      G.time = Math.max(1, G.time - 10);
      f.querySelector('.pk-err').textContent = L.vaultWrong;
      f.classList.remove('pk-shake'); void f.offsetWidth; f.classList.add('pk-shake');
      sfx(160, 0.2, 'sawtooth');
      renderHUD(true);
      input.select();
    });
  }

  function finalScore() {
    const bonus = Math.ceil(Math.max(0, G.time)) * 10 + G.lives * 200;
    const total = G.score + bonus;
    let best = 0;
    try { best = Math.max(total, +localStorage.getItem('pingu-best') || 0); localStorage.setItem('pingu-best', String(best)); } catch { best = total; }
    return { bonus, total, best };
  }

  function win() {
    G.state = 'win';
    const s = finalScore();
    G.vault.node.classList.add('pingu-unlocked');
    sfx(523, 0.12, 'triangle', 784); setTimeout(() => sfx(784, 0.2, 'triangle', 1046), 140);
    confetti();
    showModal(`<h2>🎉 ${L.winTitle}</h2><p>${L.winText}</p>
      <dl class="pm-score"><dt>${L.score}</dt><dd>${G.score}</dd><dt>${L.bonus}</dt><dd>+${s.bonus}</dd><dt>${L.final}</dt><dd class="pm-big">${s.total}</dd><dt>${L.best}</dt><dd>${s.best}</dd></dl>
      <p class="pm-by">${L.by}</p>`, [[L.restart, begin], [L.quit, quit]]);
  }

  function gameOver(reason) {
    G.state = 'over';
    G.ui.player.classList.add('pingu-gone');
    const s = finalScore();
    showModal(`<h2>💥 ${L.overTitle}</h2><p>${reason}</p><dl class="pm-score"><dt>${L.score}</dt><dd>${G.score}</dd><dt>${L.best}</dt><dd>${s.best}</dd></dl>`,
      [[L.restart, begin], [L.quit, quit]]);
  }

  // ---------------------------------------------------------------- render
  function place(node, x, y) { node.style.transform = `translate3d(${x}px,${y}px,0)`; }

  function render() {
    const p = G.p, pl = G.ui.player;
    place(pl, p.x, p.y);
    pl.classList.toggle('pg-left', p.face < 0);
    pl.classList.toggle('pg-walk', p.ground && Math.abs(p.vx) > 0.6);
    pl.classList.toggle('pg-air', !p.ground && !p.climb);
    pl.classList.toggle('pg-climb', p.climb);
    pl.classList.toggle('pg-hit', p.inv > 0 && (p.inv >> 3) % 2 === 0);
    for (const b of G.bits) if (!b.taken && b.x != null) place(b.span, b.x, b.y);
    for (const bug of G.bugs) if (!bug.dead && bug.x != null) { place(bug.node, bug.x, bug.y); bug.node.classList.toggle('pb-left', bug.dir < 0); }
    if (G.vault.x != null) place(G.vault.node, G.vault.x, G.vault.y);
    for (const w of G.walls) { w.el.style.top = w.y + 'px'; }
    if (G.frame % 10 === 0) renderHUD();
  }

  let hudCache = '';
  function renderHUD(force) {
    const h = G.ui.hud; if (!h) return;
    const zi = Math.max(0, G.zones.findIndex((z) => G.p && G.p.y + G.p.h <= z.bottom + 2));
    const zone = G.zones[zi] || { left: 0 };
    const key = G.perm.map((i) => (G.revealed[i] ? CFG.word[i] : '·')).join('');
    const state = [zi, zone.left, key, G.score, Math.ceil(G.time), G.lives].join('|');
    if (!force && state === hudCache) return;
    hudCache = state;
    h.querySelector('[data-v="zone"]').textContent = `${zi + 1}/${CFG.zones}`;
    h.querySelector('[data-v="bits"]').textContent = `${CFG.bitsPerZone - zone.left}/${CFG.bitsPerZone}`;
    h.querySelector('[data-v="key"]').textContent = key;
    h.querySelector('[data-v="score"]').textContent = G.score;
    const t = h.querySelector('[data-v="time"]');
    t.textContent = fmtTime(G.time);
    t.classList.toggle('ph-warn', G.time < 30);
    h.querySelector('[data-v="lives"]').textContent = '♥'.repeat(Math.max(0, G.lives)) + '♡'.repeat(Math.max(0, CFG.lives - G.lives));
  }

  function camera() {
    const target = Math.max(0, G.p.y + G.oy - innerHeight * 0.42);
    const cur = scrollY;
    const next = REDUCE ? target : cur + (target - cur) * 0.14;
    if (Math.abs(next - cur) > 0.5) window.scrollTo({ top: next, behavior: 'instant' });
  }

  function pop(x, y, text) {
    const n = $('span', 'pingu-pop', text);
    G.ui.layer.appendChild(n); place(n, x, y);
    setTimeout(() => n.remove(), 900);
  }
  function spark(x, y) {
    const n = $('span', 'pingu-spark');
    G.ui.layer.appendChild(n); place(n, x - 30, y - 30);
    setTimeout(() => n.remove(), 600);
  }
  function toast(html) {
    const t = G.ui.toast; if (!t) return;
    t.innerHTML = html; t.classList.add('pt-show');
    clearTimeout(G.toastTimer);
    G.toastTimer = setTimeout(() => t.classList.remove('pt-show'), 2200);
  }
  function hint(id, html) {
    const now = performance.now();
    if (now - (G.lastHint[id] || 0) < 4000) return;
    G.lastHint[id] = now; toast(html);
  }

  // ---------------------------------------------------------------- snow & confetti (one canvas)
  const flakes = [];
  let confettiBits = [];
  function snow(dt) {
    const c = G.ui.snow; if (!c) return;
    const ctx = c.getContext('2d');
    const W = innerWidth, H = innerHeight, dpr = Math.min(2, devicePixelRatio || 1);
    if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const want = REDUCE ? 0 : Math.min(90, Math.round(W / 14));
    while (flakes.length < want) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: rand(1, 3.2), s: rand(0.3, 1.1), d: rand(0, 6.28) });
    const k = dt / 16.7;
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (const f of flakes) {
      if (G.state === 'run') { f.y += f.s * k; f.d += 0.02 * k; f.x += Math.sin(f.d) * 0.4 * k; }
      if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
    }
    if (confettiBits.length) {
      for (const q of confettiBits) { q.vy += 0.15 * k; q.x += q.vx * k; q.y += q.vy * k; q.a += 0.1 * k; ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.a); ctx.fillStyle = q.c; ctx.fillRect(-4, -2, 8, 4); ctx.restore(); }
      confettiBits = confettiBits.filter((q) => q.y < H + 20);
    }
  }
  function confetti() {
    if (REDUCE) return;
    const colors = ['#5ed3c2', '#f2a86b', '#a6acff', '#f5f0e7', '#138477'];
    for (let i = 0; i < 140; i++) confettiBits.push({ x: innerWidth / 2, y: innerHeight * 0.35, vx: rand(-7, 7), vy: rand(-9, -2), a: rand(0, 6), c: colors[i % colors.length] });
  }

  // ---------------------------------------------------------------- sound (tiny WebAudio blips, no files)
  let audio = null;
  function sfx(freq, dur, type = 'square', to) {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
      o.type = type; o.frequency.setValueAtTime(freq, t);
      if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
      g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dur + 0.02);
    } catch { /* sound is optional */ }
  }
  const sfxJump = () => sfx(420, 0.09, 'square', 620);

  // ---------------------------------------------------------------- UI
  function buildUI() {
    const ui = G.ui;
    ui.layer = $('div', 'pingu-layer');
    ui.player = $('div', 'pingu-player', PENGUIN_SVG);
    ui.player.setAttribute('role', 'img');
    ui.player.setAttribute('aria-label', 'Pingu');
    ui.layer.appendChild(ui.player);
    document.body.appendChild(ui.layer);

    ui.snow = $('canvas', 'pingu-snow');
    ui.snow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ui.snow);

    ui.hud = $('div', 'pingu-hud', `
      <div class="ph-stat"><span>${L.level}</span><b data-v="zone"></b></div>
      <div class="ph-stat"><span>${L.bits}</span><b data-v="bits"></b></div>
      <div class="ph-stat ph-key"><span>${L.key}</span><b data-v="key"></b></div>
      <div class="ph-stat"><span>${L.score}</span><b data-v="score"></b></div>
      <div class="ph-stat"><span>${L.time}</span><b data-v="time"></b></div>
      <div class="ph-stat"><span>${L.lives}</span><b data-v="lives" class="ph-lives"></b></div>
      <div class="ph-btns">
        <button type="button" data-a="pause" aria-label="${L.paused}" title="${L.paused} (P)">⏸</button>
        <button type="button" data-a="restart" aria-label="${L.restart}" title="${L.restart}">↻</button>
        <button type="button" data-a="quit" aria-label="${L.quit}" title="${L.quit}">✕</button>
      </div>`);
    ui.hud.setAttribute('role', 'region');
    ui.hud.setAttribute('aria-label', L.title);
    ui.hud.addEventListener('click', (e) => {
      const a = e.target.closest('button')?.dataset.a;
      if (a === 'pause') pause();
      else if (a === 'restart') begin();
      else if (a === 'quit') quit();
    });
    document.body.appendChild(ui.hud);

    ui.toast = $('div', 'pingu-toast');
    ui.toast.setAttribute('role', 'status');
    ui.toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(ui.toast);

    if (COARSE) {
      ui.touch = $('div', 'pingu-touchpad', `
        <button type="button" data-k="left" aria-label="${L.left}">◀</button>
        <button type="button" data-k="right" aria-label="${L.right}">▶</button>
        <span></span>
        <button type="button" data-k="down" aria-label="${L.down}">▼</button>
        <button type="button" data-k="jump" class="pt-jump" aria-label="${L.jump}">▲</button>`);
      const press = (e, on) => {
        const b = e.target.closest('button'); if (!b) return;
        e.preventDefault();
        const k = b.dataset.k;
        b.classList.toggle('pt-on', on);
        if (k === 'jump') { if (on) { G.pressed.jump = 1; G.keys.up = 1; } else { G.keys.up = 0; releaseJump(); } }
        else if (k === 'down') { G.keys.down = on ? 1 : 0; if (on) G.pressed.down = 1; }
        else G.keys[k] = on ? 1 : 0;
      };
      ui.touch.addEventListener('pointerdown', (e) => press(e, true));
      for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) ui.touch.addEventListener(ev, (e) => press(e, false));
      ui.touch.addEventListener('contextmenu', (e) => e.preventDefault());
      document.body.appendChild(ui.touch);
    }
    startLoop();
  }

  function showModal(html, actions) {
    closeModal();
    const m = $('div', 'pingu-modal');
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    const card = $('div', 'pm-card', html);
    const row = $('div', 'pm-actions');
    actions.forEach(([label, fn], i) => {
      const b = $('button', 'pm-btn' + (i === 0 && !card.querySelector('form') ? ' pm-main' : ''), label);
      b.type = 'button';
      b.addEventListener('click', fn);
      row.appendChild(b);
    });
    card.appendChild(row);
    m.appendChild(card);
    document.body.appendChild(m);
    G.ui.modal = m;
    const h = card.querySelector('h2');
    if (h) { h.id = 'pingu-dialog-title'; m.setAttribute('aria-labelledby', h.id); }
    if (!card.querySelector('form')) setTimeout(() => row.querySelector('button')?.focus(), 30);
  }
  function closeModal() { G.ui.modal?.remove(); G.ui.modal = null; }

  function showIntro() {
    G.state = 'intro';
    const legend = L.legend.map(([a, b]) => `<li><code>${a}</code><span>${b}</span></li>`).join('');
    showModal(`
      <div class="pm-hero">${PENGUIN_SVG}</div>
      <p class="pm-kicker">NEXORA × Kernel Panic Systems</p>
      <h2>${L.title}</h2>
      <p>${L.story}</p>
      <p>${L.mission}</p>
      <h3>${L.legendTitle}</h3>
      <ul class="pm-legend">${legend}</ul>
      <p class="pm-controls">${COARSE ? L.controlsTouch : L.controls}</p>`,
      [[L.start, begin], [L.quit, quit]]);
  }

  // ---------------------------------------------------------------- input
  function releaseJump() { if (G.p && G.p.vy < -4 && !G.p.climb) G.p.vy *= 0.55; }

  function bindInput() {
    const typing = (e) => e.target instanceof HTMLElement && e.target.matches('input,textarea,select,[contenteditable]');
    G.onKey = (e) => {
      if (typing(e)) { if (e.key === 'Escape' && G.state === 'vault') { closeModal(); G.state = 'run'; } return; }
      const c = e.code;
      if (G.state === 'run') {
        let used = true;
        if (c === 'ArrowLeft' || c === 'KeyA') G.keys.left = 1;
        else if (c === 'ArrowRight' || c === 'KeyD') G.keys.right = 1;
        else if (c === 'ArrowUp' || c === 'KeyW') { G.keys.up = 1; if (!e.repeat && !G.p.climb && !G.ladders.some((l) => overlap(G.p, l))) G.pressed.jump = 1; }
        else if (c === 'Space') { if (!e.repeat) G.pressed.jump = 1; }
        else if (c === 'ArrowDown' || c === 'KeyS') { G.keys.down = 1; if (!e.repeat) G.pressed.down = 1; }
        else if (c === 'KeyP' || c === 'Escape') pause();
        else used = false;
        if (used) e.preventDefault();
      } else if (G.state === 'pause' && (c === 'KeyP' || c === 'Escape')) {
        e.preventDefault(); closeModal(); G.state = 'run';
      }
    };
    G.onKeyUp = (e) => {
      const c = e.code;
      if (c === 'ArrowLeft' || c === 'KeyA') G.keys.left = 0;
      else if (c === 'ArrowRight' || c === 'KeyD') G.keys.right = 0;
      else if (c === 'ArrowUp' || c === 'KeyW') { G.keys.up = 0; releaseJump(); }
      else if (c === 'Space') releaseJump();
      else if (c === 'ArrowDown' || c === 'KeyS') G.keys.down = 0;
    };
    G.onHash = () => quit();
    G.onBlur = () => { G.keys = { left: 0, right: 0, up: 0, down: 0 }; if (G.state === 'run') pause(); };
    addEventListener('keydown', G.onKey, { passive: false });
    addEventListener('keyup', G.onKeyUp);
    addEventListener('hashchange', G.onHash);
    addEventListener('blur', G.onBlur);
    addEventListener('resize', onResize);
  }
  function unbindInput() {
    removeEventListener('keydown', G.onKey);
    removeEventListener('keyup', G.onKeyUp);
    removeEventListener('hashchange', G.onHash);
    removeEventListener('blur', G.onBlur);
    removeEventListener('resize', onResize);
    G.keys = { left: 0, right: 0, up: 0, down: 0 };
  }
  // a new screen size moves every element: rebuild the level from the new layout
  // (only on a width change: mobile browsers resize the height when their address bar hides)
  let resizeT = 0;
  function onResize() {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => {
      if (G.active && G.state === 'run' && Math.abs(document.documentElement.clientWidth - G.docW) > 20) begin();
    }, 400);
  }

  // ---------------------------------------------------------------- launcher (always present)
  const launcherBtn = $('button', 'pingu-launcher', `${PENGUIN_SVG}<span>${TEXT.fr.launch}</span>`);
  launcherBtn.type = 'button';
  function refreshLauncherText() {
    const t = (document.documentElement.lang || 'fr').startsWith('en') ? TEXT.en : TEXT.fr;
    launcherBtn.querySelector('span').textContent = t.launch;
    launcherBtn.title = t.launchHint;
    launcherBtn.setAttribute('aria-label', t.launchHint);
  }
  launcherBtn.addEventListener('click', launch);

  // Konami code also frees Pingu
  const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
  let kIdx = 0;
  addEventListener('keydown', (e) => {
    if (G.active) return;
    kIdx = e.code === KONAMI[kIdx] ? kIdx + 1 : e.code === KONAMI[0] ? 1 : 0;
    if (kIdx === KONAMI.length) { kIdx = 0; launch(); }
  });

  function init() {
    document.body.appendChild(launcherBtn);
    refreshLauncherText();
    new MutationObserver(refreshLauncherText).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    if (/[?&]pingu\b/.test(location.search)) setTimeout(launch, 700);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  // small API for tests and for the team
  window.Pingu = { start: launch, quit, get state() { return G.state; }, _G: G };
})();
