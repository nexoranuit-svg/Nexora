(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const EX = window.EXHIBITS, HALLS = window.HALLS, TOUR = window.TOUR;
  const byId = Object.fromEntries(EX.map(e => [e.id, e]));
  const hallOf = Object.fromEntries(HALLS.map(h => [h.id, h]));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem("musee2046:" + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("musee2046:" + k, JSON.stringify(v)); } catch {} }
  };

  /* ───────── Préférences d'accessibilité ───────── */
  const prefs = store.get("prefs", { contrast: false, readable: false, calm: false, nofade: false, scale: 1 });
  function applyPrefs() {
    for (const k of ["contrast", "readable", "calm", "nofade"]) document.body.classList.toggle(k, !!prefs[k]);
    document.documentElement.style.setProperty("--scale", prefs.scale);
    document.querySelectorAll("[data-pref]").forEach(i => (i.checked = !!prefs[i.dataset.pref]));
    store.set("prefs", prefs);
  }
  document.querySelectorAll("[data-pref]").forEach(i =>
    i.addEventListener("change", () => { prefs[i.dataset.pref] = i.checked; applyPrefs(); updateMemory(); }));
  document.querySelectorAll("[data-size]").forEach(b => b.addEventListener("click", () => {
    const d = +b.dataset.size;
    prefs.scale = d === 0 ? 1 : Math.min(1.5, Math.max(0.85, +(prefs.scale + d * 0.1).toFixed(2)));
    applyPrefs();
  }));
  const a11yBtn = $("#a11yToggle"), a11yPanel = $("#a11yPanel");
  a11yBtn.addEventListener("click", () => {
    const open = a11yPanel.hidden;
    a11yPanel.hidden = !open;
    a11yBtn.setAttribute("aria-expanded", String(open));
    if (open) a11yPanel.querySelector("input").focus();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !a11yPanel.hidden) { a11yPanel.hidden = true; a11yBtn.setAttribute("aria-expanded", "false"); a11yBtn.focus(); }
  });
  applyPrefs();

  /* ───────── Mémoire du futur ───────── */
  let memory = store.get("memory", 100);
  const restored = new Set(store.get("restored", []));
  const memEl = $(".memory");
  function updateMemory() {
    memory = Math.max(0, Math.min(100, memory));
    const m = Math.round(memory);
    $("#memoryValue").textContent = m + " %";
    $("#memoryFill").style.width = m + "%";
    $("#memoryBar").setAttribute("aria-valuenow", m);
    document.documentElement.style.setProperty("--fade", prefs.nofade ? 0 : (1 - memory / 100).toFixed(3));
    memEl.classList.toggle("low", m < 30 && !prefs.nofade);
    const futureTotal = EX.filter(e => !e.real).length;
    const saved = EX.filter(e => !e.real && restored.has(e.id)).length;
    $("#memoryHint").textContent = prefs.nofade
      ? "Effacement désactivé. Bonne visite !"
      : saved === futureTotal
        ? "Tous les souvenirs du futur sont sauvés. Merci !"
        : m < 30
          ? `Vite ! Vos souvenirs s'effacent… (${saved}/${futureTotal} sauvés)`
          : `Visitez les œuvres ✦ pour les sauver (${saved}/${futureTotal}).`;
    store.set("memory", memory);
  }
  function boost(n) { memory += n; updateMemory(); }
  setInterval(() => {
    if (document.hidden || prefs.nofade || document.querySelector("dialog[open]")) return;
    const futureLeft = EX.some(e => !e.real && !restored.has(e.id));
    if (futureLeft) { memory -= 1; updateMemory(); }
  }, 4000);

  /* ───────── Salles ───────── */
  $("#statItems").textContent = EX.length;
  $("#statHalls").textContent = HALLS.length;
  $("#hallsList").innerHTML = HALLS.map(h => {
    const n = EX.filter(e => e.hall === h.id).length;
    return `<li><button class="hall-btn" data-hall="${h.id}">
      <span class="count">${n} œuvres</span>
      <span class="ico" aria-hidden="true">${h.icon}</span>
      <h3>${esc(h.name)}</h3><p>${esc(h.desc)}</p></button></li>`;
  }).join("");
  $("#hallFilter").insertAdjacentHTML("beforeend", HALLS.map(h => `<option value="${h.id}">${esc(h.name)}</option>`).join(""));
  $("#hallsList").addEventListener("click", e => {
    const b = e.target.closest("[data-hall]"); if (!b) return;
    $("#hallFilter").value = b.dataset.hall;
    render();
    $("#collections").scrollIntoView();
    $("#hallFilter").focus({ preventScroll: true });
  });

  /* ───────── Frise ───────── */
  const tl = [];
  for (let y = 2006; y <= 2046; y++) {
    const items = EX.filter(e => e.year === y);
    tl.push(`<li class="tl-year${items.length ? " has" : ""}${y === 2026 ? " now" : ""}">
      <span class="yr">${y}</span><span class="tl-dot" aria-hidden="true"></span>
      <div class="tl-items">${items.map(e =>
        `<button class="tl-item${e.real ? "" : " future"}" data-open="${e.id}" title="${esc(e.title)}"
          aria-label="${y} : ${esc(e.title)} (${e.real ? "réussite réelle" : "souvenir du futur"})"><span aria-hidden="true">${e.icon}</span></button>`).join("")}
      </div></li>`);
  }
  $("#timeline").innerHTML = tl.join("");
  // Centre la frise sur « aujourd'hui »
  requestAnimationFrame(() => {
    const wrap = $(".timeline-wrap"), now = $(".tl-year.now");
    if (wrap && now) wrap.scrollLeft = now.offsetLeft - wrap.clientWidth / 2;
  });

  /* ───────── Collections ───────── */
  function card(e) {
    const h = hallOf[e.hall];
    return `<li><button class="ex${e.real ? "" : " future"}${restored.has(e.id) ? " restored" : ""}" data-open="${e.id}">
      <span class="row"><span class="ico" aria-hidden="true">${e.icon}</span><span class="year">${e.year}</span></span>
      <h3>${esc(e.title)}</h3>
      <span class="who">${esc(e.who)}</span>
      <span class="who">${h.icon} ${esc(h.name)}</span>
      <span class="kind ${e.real ? "real" : "future"}">${e.real ? "◆ Exposition permanente" : "✦ Exposition éphémère"}
        ${!e.real && restored.has(e.id) ? '<span class="seen"> · souvenir sauvé</span>' : ""}</span>
    </button></li>`;
  }
  const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  function render() {
    const q = norm($("#q").value.trim());
    const hall = $("#hallFilter").value;
    const kind = document.querySelector("input[name=kind]:checked").value;
    const list = EX.filter(e =>
      (!hall || e.hall === hall) &&
      (kind === "all" || (kind === "real") === e.real) &&
      (!q || norm(`${e.title} ${e.who} ${e.text} ${e.year}`).includes(q))
    ).sort((a, b) => a.year - b.year);
    $("#grid").innerHTML = list.length ? list.map(card).join("") : `<li class="empty">Aucune œuvre ne correspond… Ce souvenir s'est peut-être effacé.</li>`;
    $("#resultCount").textContent = `${list.length} œuvre${list.length > 1 ? "s" : ""} affichée${list.length > 1 ? "s" : ""}.`;
  }
  $("#filters").addEventListener("input", render);
  render();

  /* ───────── Fiche d'une œuvre ───────── */
  const dlg = $("#exhibitDialog");
  let lastFocus = null, lastSel = null;
  function exhibitHTML(e, headingTag = "h2", idAttr = 'id="dlgTitle"') {
    const h = hallOf[e.hall];
    return `<div class="dlg-ico" aria-hidden="true">${e.icon}</div>
      <span class="tag ${e.real ? "tag-real" : "tag-future"}">${e.real ? "◆ Réussite réelle" : "✦ Souvenir du futur"} · ${e.year}</span>
      <${headingTag} ${idAttr}>${esc(e.title)}</${headingTag}>
      <p class="dlg-meta">${esc(e.who)} · ${h.icon} ${esc(h.name)}</p>
      <p>${esc(e.text)}</p>
      <p class="dlg-fact"><strong>Le saviez-vous ?</strong> ${esc(e.fact)}</p>`;
  }
  function markSeen(e) {
    if (!e.real && !restored.has(e.id)) {
      restored.add(e.id); store.set("restored", [...restored]);
      boost(8); render();
    } else boost(1);
  }
  function openExhibit(id) {
    const e = byId[id]; if (!e) return;
    lastFocus = document.activeElement;
    lastSel = lastFocus && lastFocus.closest(".grid") ? `.grid [data-open="${id}"]` : null;
    $("#dlgBody").innerHTML = exhibitHTML(e);
    dlg.showModal();
    $("#dlgClose").focus();
    markSeen(e);
  }
  dlg.addEventListener("close", () => {
    const t = lastFocus && lastFocus.isConnected ? lastFocus : lastSel && document.querySelector(lastSel);
    t && t.focus();
  });
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-open]");
    if (b) { b.focus(); openExhibit(b.dataset.open); }
  });

  /* ───────── Visite guidée ───────── */
  const tour = $("#tourDialog");
  let step = 0, speaking = false;
  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  if (!synth) $("#tourSpeak").hidden = true;
  function speak(text) {
    if (!synth || !speaking) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "fr-FR"; u.rate = 1;
    synth.speak(u);
  }
  function showStep() {
    const s = TOUR[step];
    $("#tourStep").textContent = `Étape ${step + 1} sur ${TOUR.length}`;
    $("#tourSay").textContent = s.say;
    const e = s.id && byId[s.id];
    $("#tourExhibit").innerHTML = e ? `<div class="tour-card"><span class="ico" aria-hidden="true">${e.icon}</span>
      <div><span class="tag ${e.real ? "tag-real" : "tag-future"}">${e.real ? "◆ Réel" : "✦ Futur"} · ${e.year}</span>
      <h3>${esc(e.title)}</h3><p>${esc(e.text)}</p></div></div>` : "";
    if (e) markSeen(e);
    $("#tourPrev").disabled = step === 0;
    $("#tourNext").textContent = step === TOUR.length - 1 ? "Terminer ✓" : "Suivant →";
    speak(s.say);
  }
  $("#startTour").addEventListener("click", () => { step = 0; tour.showModal(); showStep(); $("#tourNext").focus(); });
  $("#tourPrev").addEventListener("click", () => { if (step > 0) { step--; showStep(); } });
  $("#tourNext").addEventListener("click", () => {
    if (step < TOUR.length - 1) { step++; showStep(); }
    else { tour.close(); $("#collections").scrollIntoView(); }
  });
  $("#tourSpeak").addEventListener("click", () => {
    speaking = !speaking;
    $("#tourSpeak").setAttribute("aria-pressed", String(speaking));
    if (speaking) speak(TOUR[step].say); else synth && synth.cancel();
  });
  tour.addEventListener("close", () => { synth && synth.cancel(); $("#startTour").focus(); });
  tour.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") $("#tourNext").click();
    if (e.key === "ArrowLeft") $("#tourPrev").click();
  });

  /* ───────── Quiz : passé ou futur ? ───────── */
  const QN = 8;
  let qs = [], qi = 0, score = 0;
  function newQuiz() {
    qs = [...EX].sort(() => Math.random() - 0.5).slice(0, QN);
    qi = 0; score = 0; showQ();
  }
  function showQ() {
    const box = $("#quizBox");
    if (qi >= qs.length) {
      const msg = score === QN ? "Mémoire parfaite ! Vous êtes prêts à guider les visiteurs de demain." :
        score >= QN / 2 ? "Belle mémoire ! Le futur est entre de bonnes mains." :
        "Vos souvenirs sont flous… Une visite guidée s'impose !";
      box.innerHTML = `<p class="q-ico" aria-hidden="true">🏆</p><h3>Score : ${score} / ${QN}</h3><p>${msg}</p>
        <div class="q-actions"><button class="btn" id="qRestart">Rejouer</button></div>`;
      $("#qRestart").addEventListener("click", newQuiz);
      return;
    }
    const e = qs[qi];
    box.innerHTML = `<p class="q-progress">Question ${qi + 1} / ${QN} · Score : ${score}</p>
      <p class="q-ico" aria-hidden="true">${e.icon}</p>
      <h3>${esc(e.title)}</h3>
      <div class="q-actions">
        <button class="btn-ghost" data-ans="real">◆ Déjà réalisé (avant 2026)</button>
        <button class="btn-ghost" data-ans="future">✦ Souvenir du futur (2027–2046)</button>
      </div><p class="q-feedback" id="qFb"></p>`;
  }
  $("#quizBox").addEventListener("click", ev => {
    const b = ev.target.closest("[data-ans]"); if (!b) return;
    const e = qs[qi];
    const ok = (b.dataset.ans === "real") === e.real;
    if (ok) { score++; boost(5); }
    $("#quizBox").querySelectorAll("[data-ans]").forEach(x => (x.disabled = true));
    const fb = $("#qFb");
    fb.className = "q-feedback " + (ok ? "ok" : "ko");
    fb.innerHTML = `${ok ? "✓ Bravo !" : "✗ Raté !"} ${e.real ? "C'est arrivé en" : "Vous l'avez aperçu en"} <strong>${e.year}</strong>. ${esc(e.fact)}
      <br><button class="btn" id="qNext" style="margin-top:.8rem">${qi === QN - 1 ? "Voir mon score" : "Question suivante →"}</button>`;
    $("#qNext").addEventListener("click", () => { qi++; showQ(); $("#quizBox").querySelector("button")?.focus(); });
    $("#qNext").focus();
  });
  newQuiz();

  /* ───────── Livre d'or (Supabase si configuré, sinon navigateur) ───────── */
  const CFG = window.MUSEE_CONFIG || {};
  const SB = CFG.supabaseUrl && CFG.supabaseKey
    ? { url: CFG.supabaseUrl.replace(/\/$/, "") + "/rest/v1/souvenirs",
        headers: { apikey: CFG.supabaseKey, Authorization: "Bearer " + CFG.supabaseKey, "Content-Type": "application/json" } }
    : null;
  const seed = [
    { t: "La ville sans voiture", y: 2039, x: "Les rues redeviennent des jardins et des terrains de jeu.", n: "Nyx, guide du musée" }
  ];
  let gb = store.get("guestbook", seed);
  function renderGb() {
    const list = gb.length ? gb : seed;
    $("#gbList").innerHTML = list.slice().reverse().map(g =>
      `<li><strong>✦ ${esc(g.y)} · ${esc(g.t)}</strong><p>${esc(g.x)}</p><span class="by">— ${esc(g.n || "Un·e visiteur·se anonyme")}</span></li>`).join("");
  }
  async function loadGb() {
    if (!SB) return renderGb();
    try {
      const r = await fetch(SB.url + "?select=titre,annee,texte,signature&order=created_at.desc&limit=30", { headers: SB.headers });
      if (!r.ok) throw new Error(r.status);
      gb = (await r.json()).reverse().map(d => ({ t: d.titre, y: d.annee, x: d.texte, n: d.signature }));
    } catch (err) { console.warn("Livre d'or : Supabase indisponible, mode local.", err); }
    renderGb();
  }
  $("#gbForm").addEventListener("submit", async ev => {
    ev.preventDefault();
    const form = ev.target, msg = $("#gbMsg"), btn = form.querySelector("button");
    const y = +$("#gbYear").value;
    if (y < 2027 || y > 2046) { msg.textContent = "L'année doit être comprise entre 2027 et 2046."; $("#gbYear").focus(); return; }
    const entry = { t: $("#gbTitle").value.trim(), y, x: $("#gbText").value.trim(), n: $("#gbName").value.trim() };
    btn.disabled = true;
    let shared = false;
    if (SB) {
      try {
        const r = await fetch(SB.url, { method: "POST", headers: { ...SB.headers, Prefer: "return=minimal" },
          body: JSON.stringify({ titre: entry.t, annee: entry.y, texte: entry.x, signature: entry.n || null }) });
        shared = r.ok;
      } catch {}
    }
    btn.disabled = false;
    if (SB && !shared) { msg.textContent = "Oups, le souvenir n'a pas pu être envoyé. Réessayez dans un instant."; return; }
    gb.push(entry); gb = gb.slice(-30);
    if (!SB) store.set("guestbook", gb);
    renderGb();
    form.reset(); $("#gbYear").value = 2040;
    msg.textContent = shared ? "Merci ! Votre souvenir est exposé pour tous les visiteurs." : "Merci ! Votre souvenir est exposé dans le musée.";
    boost(10);
  });
  loadGb();

  updateMemory();
})();
