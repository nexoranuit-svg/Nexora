import { Component, Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useI18n } from "../i18n";
import { useVisit } from "../museum/state";
import { STOPS, type Stop } from "../museum/layout";
import { supabase } from "../lib/supabase";
import { setMuted } from "../lib/sound";
import { hasWebGL } from "../three/webgl";
import { LangSwitch } from "./common";
import ExhibitPanel, { FutureArticle, HistoryArticle } from "./ExhibitPanel";
import { MapPanel, PassportPanel, SettingsPanel } from "./Panels";
import { CorridorOverlay, GateCard } from "./Journey";
import FinalRoom from "./FinalRoom";
import Echo from "./Echo";

const Experience = lazy(() => import("../three/Experience"));

class Boundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function useStopTitle() {
  const { t, tl } = useI18n();
  return useCallback((s: Stop) => {
    switch (s.kind) {
      case "entrance": return t("zoneEntrance");
      case "hall": return `${t("hallN", { n: s.index! })} — ${tl(s.hall!.name)}`;
      case "exhibit": return tl(s.exhibit!.title);
      case "gate": return t("gateTitle");
      case "corridor": return t("corridorTitle");
      case "welcome": return t("welcome2046");
      case "gallery": return `${t("galleryN", { n: s.index! })} — ${tl(s.gallery!.name)}`;
      case "fexhibit": return tl(s.fexhibit!.title);
      case "final": return t("finalTitle");
    }
  }, [t, tl]);
}

const ZONE_KEY = { entrance: "zoneEntrance", history: "zoneHistory", gate: "zoneGate", corridor: "zoneCorridor", future: "zoneFuture", final: "zoneFinal" } as const;

function Entrance() {
  const { t } = useI18n();
  const { start, passport, settings, setSettings } = useVisit();
  const returning = passport.visited.length > 0;
  return (
    <div className="entrance" role="dialog" aria-modal="true" aria-labelledby="entrance-title">
      <div className="entrance-card">
        <p className="eyebrow">{t("span")}</p>
        <h1 id="entrance-title"><span className="brand">{t("brand")}</span><span className="sub">{t("museumName")}</span></h1>
        <p className="lead">{t("entranceLead")}</p>
        <p className="eyebrow">{t("chooseLang")}</p>
        <LangSwitch />
        <div className="entrance-actions">
          {returning ? (
            <>
              <button className="btn primary big" onClick={() => start(false)}>{t("resume")}</button>
              <button className="btn ghost" onClick={() => start(true)}>{t("restart")}</button>
            </>
          ) : (
            <button className="btn primary big" onClick={() => start(true)}>{t("enter")}</button>
          )}
        </div>
        <label className="check center"><input type="checkbox" checked={settings.mode2d} onChange={(e) => setSettings({ mode2d: e.target.checked })} /> {t("mode2d")}</label>
        <p className="hint">{t("controlsHint")}</p>
      </div>
    </div>
  );
}

function Caption({ onRead }: { onRead: () => void }) {
  const { t, tl } = useI18n();
  const { stop, stopIndex, next, prev, gateOpened } = useVisit();
  const title = useStopTitle()(stop);
  const sub =
    stop.kind === "hall" ? tl(stop.hall!.intro)
      : stop.kind === "gallery" ? tl(stop.gallery!.intro)
        : stop.kind === "exhibit" ? `${tl(stop.exhibit!.date)} · ${tl(stop.exhibit!.by)}`
          : stop.kind === "fexhibit" ? `${t("futureBadge")} · ${stop.fexhibit!.year}`
            : stop.kind === "welcome" ? t("welcomeSub")
              : stop.kind === "entrance" ? t("controlsHint") : "";
  const canNext = stopIndex < STOPS.length - 1 && !(stop.kind === "gate" && !gateOpened);
  return (
    <div className={`caption${stop.fexhibit ? " is-future" : ""}`}>
      <button className="nav-btn" onClick={prev} disabled={stopIndex === 0} aria-label={t("prev")}><span aria-hidden="true">‹</span></button>
      <div className="caption-text">
        <p className="eyebrow">{t("stopOf", { i: stopIndex + 1, n: STOPS.length })}{stop.fexhibit && <> · <span className="badge future small">{t("futureBadge")}</span></>}</p>
        <h2>{title}</h2>
        {sub && <p className="sub">{sub}</p>}
        {(stop.exhibit || stop.fexhibit) && <button className="btn small" onClick={onRead}>{t("readLabel")}</button>}
      </div>
      <button className="nav-btn" onClick={next} disabled={!canNext} aria-label={t("next")}><span aria-hidden="true">›</span></button>
    </div>
  );
}

/** Accessible 2D museum: same journey, same content, no WebGL. */
function View2D({ onPassport }: { onPassport: () => void }) {
  const { t, tl } = useI18n();
  const { stop, go, next, prev, stopIndex } = useVisit();
  const list = (items: { id: string; label: string; year?: number }[]) => (
    <ul className="cards">{items.map((x) => <li key={x.id}><button className="card" onClick={() => go(x.id)}><b>{x.label}</b>{x.year && <small>{x.year}</small>}</button></li>)}</ul>
  );
  let body: ReactNode = null;
  if (stop.kind === "entrance") body = (
    <><h2>{t("museumName")}</h2><p>{t("entranceLead")}</p>{list(STOPS.filter((s) => s.kind === "hall").map((s) => ({ id: s.id, label: `${t("hallN", { n: s.index! })} — ${tl(s.hall!.name)}` })))}</>
  );
  else if (stop.kind === "hall") body = (
    <><p className="eyebrow">{t("hallN", { n: stop.index! })}</p><h2>{tl(stop.hall!.name)}</h2><p>{tl(stop.hall!.intro)}</p>{list(stop.hall!.exhibits.map((e) => ({ id: `ex-${e.id}`, label: tl(e.title), year: e.year })))}</>
  );
  else if (stop.kind === "exhibit") body = <HistoryArticle e={stop.exhibit!} />;
  else if (stop.kind === "gate") body = <GateCard />;
  else if (stop.kind === "corridor") body = <CorridorOverlay />;
  else if (stop.kind === "welcome") body = (
    <><h2>{t("welcome2046")}</h2><p>{t("welcomeSub")}</p>{list(STOPS.filter((s) => s.kind === "gallery").map((s) => ({ id: s.id, label: `${t("galleryN", { n: s.index! })} — ${tl(s.gallery!.name)}` })))}</>
  );
  else if (stop.kind === "gallery") body = (
    <><p className="eyebrow">{t("galleryN", { n: stop.index! })}</p><h2>{tl(stop.gallery!.name)}</h2><p>{tl(stop.gallery!.intro)}</p>{list(stop.gallery!.exhibits.map((e) => ({ id: `fx-${e.id}`, label: tl(e.title), year: e.year })))}</>
  );
  else if (stop.kind === "fexhibit") body = <FutureArticle e={stop.fexhibit!} />;
  else if (stop.kind === "final") body = <FinalRoom onPassport={onPassport} />;
  return (
    <div className={`view2d ${stop.zone === "future" || stop.zone === "final" ? "future" : "past"}`}>
      <div className="view2d-inner">{body}</div>
      {stop.kind !== "corridor" && stop.kind !== "gate" && (
        <nav className="pager" aria-label={t("map")}>
          <button className="btn ghost" onClick={prev} disabled={stopIndex === 0}>‹ {t("prev")}</button>
          <span>{t("stopOf", { i: stopIndex + 1, n: STOPS.length })}</span>
          <button className="btn" onClick={next} disabled={stopIndex >= STOPS.length - 1}>{t("next")} ›</button>
        </nav>
      )}
    </div>
  );
}

export default function Museum() {
  const { t, lang } = useI18n();
  const visit = useVisit();
  const { stop, started, settings, setSettings, reading, setReading, next, prev } = visit;
  const [panel, setPanel] = useState<"map" | "passport" | "settings" | null>(null);
  const [finalOpen, setFinalOpen] = useState(true);
  const [caption, setCaption] = useState("");
  const [glFailed, setGlFailed] = useState(false);
  const webgl = useMemo(() => hasWebGL(), []);
  const use3d = !settings.mode2d && webgl && !glFailed;
  const title = useStopTitle()(stop);

  useEffect(() => { setMuted(!settings.sound); }, [settings.sound]);
  useEffect(() => { document.title = `${title} · NEXORA`; }, [title]);
  useEffect(() => { if (stop.kind === "final") setFinalOpen(true); }, [stop.kind]);

  // Anonymous visit statistics (no personal data), once per stop per session.
  const logged = useRef(new Set<string>());
  useEffect(() => {
    if (!started || logged.current.has(stop.id)) return;
    logged.current.add(stop.id);
    const world = stop.zone === "history" || stop.zone === "gate" ? "past" : stop.zone === "future" ? "future" : stop.zone === "final" ? "lab" : "portal";
    const slug = stop.exhibit?.id ?? stop.fexhibit?.id ?? null;
    supabase.from("page_views").insert({ path: `/${stop.zone}/${stop.id}`.slice(0, 200), world, invention_slug: slug }).then(() => {}, () => {});
  }, [stop, started]);

  // Keyboard navigation (arrows follow the reading direction).
  useEffect(() => {
    if (!started) return;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, select, [contenteditable]") || e.altKey || e.ctrlKey || e.metaKey) return;
      const rtl = lang === "ar";
      if (e.key === "PageDown" || e.key === (rtl ? "ArrowLeft" : "ArrowRight")) { e.preventDefault(); next(); }
      else if (e.key === "PageUp" || e.key === (rtl ? "ArrowRight" : "ArrowLeft")) { e.preventDefault(); prev(); }
      else if ((e.key === "Enter" || e.key === " ") && el === document.body && (stop.exhibit || stop.fexhibit)) { e.preventDefault(); setReading(true); }
      else if (e.key === "m" || e.key === "M") setPanel((p) => (p === "map" ? null : "map"));
      else if (e.key === "p" || e.key === "P") setPanel((p) => (p === "passport" ? null : "passport"));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [started, lang, next, prev, stop, setReading]);

  const zoneClass = stop.zone === "future" || stop.zone === "final" ? "world-future" : stop.zone === "corridor" ? "world-corridor" : "world-past";

  return (
    <div className={`museum ${zoneClass} ts-${settings.textSize}${use3d ? " is-3d" : " is-2d"}${settings.reduceMotion ? " reduced" : ""}`}>
      <a className="skip" href="#stop-info">{t("skipToContent")}</a>
      {use3d && (
        <Boundary onError={() => setGlFailed(true)}>
          <Suspense fallback={<div className="loader" role="status"><span className="spinner" aria-hidden="true" />{t("loading3d")}</div>}>
            <Experience />
          </Suspense>
        </Boundary>
      )}
      {!use3d && !started && <div className="backdrop" aria-hidden="true" />}
      {(glFailed || (!webgl && !settings.mode2d)) && <p className="banner" role="alert">{t("webglError")}</p>}

      {!started ? <Entrance /> : (
        <>
          <header className="hud" role="banner">
            <div className="hud-brand"><b>{t("brand")}</b><span>{t(ZONE_KEY[stop.zone])}</span></div>
            <nav className="hud-actions" aria-label={t("settings")}>
              <LangSwitch compact />
              <button className="hud-btn" aria-pressed={settings.sound} onClick={() => setSettings({ sound: !settings.sound })}>{settings.sound ? "🔊" : "🔈"}<span className="sr-only">{settings.sound ? t("soundOff") : t("soundOn")}</span></button>
              <button className="hud-btn" aria-expanded={panel === "map"} onClick={() => setPanel(panel === "map" ? null : "map")}>🗺<span className="lbl">{t("map")}</span></button>
              <button className="hud-btn" aria-expanded={panel === "passport"} onClick={() => setPanel(panel === "passport" ? null : "passport")}>🛂<span className="lbl">{t("passport")}</span></button>
              <button className="hud-btn" aria-expanded={panel === "settings"} onClick={() => setPanel(panel === "settings" ? null : "settings")}>⚙<span className="lbl">{t("settings")}</span></button>
              {webgl && !glFailed && (
                <button className="hud-btn" onClick={() => setSettings({ mode2d: !settings.mode2d })}>{settings.mode2d ? "🧊" : "📄"}<span className="lbl">{settings.mode2d ? t("mode3d") : t("mode2d")}</span></button>
              )}
            </nav>
          </header>

          <main id="stop-info" tabIndex={-1} className="stop-info">
            {use3d ? (
              <>
                {stop.kind === "gate" && <div className="center-card"><GateCard /></div>}
                {stop.kind === "corridor" && <CorridorOverlay />}
                {stop.kind !== "gate" && stop.kind !== "corridor" && <Caption onRead={() => setReading(true)} />}
                {stop.kind === "final" && (finalOpen ? (
                  <aside className="drawer drawer-end wide final-panel" aria-label={t("finalTitle")}>
                    <header className="drawer-head"><span /><button className="icon-btn" onClick={() => setFinalOpen(false)} aria-label={t("close")}>✕</button></header>
                    <div className="drawer-body"><FinalRoom onPassport={() => setPanel("passport")} /></div>
                  </aside>
                ) : <button className="btn primary reopen-final" onClick={() => setFinalOpen(true)}>✦ {t("finalTitle")}</button>)}
              </>
            ) : <View2D onPassport={() => setPanel("passport")} />}
          </main>

          {reading && use3d && <ExhibitPanel />}
          {panel === "map" && <MapPanel onClose={() => setPanel(null)} />}
          {panel === "passport" && <PassportPanel onClose={() => setPanel(null)} />}
          {panel === "settings" && <SettingsPanel onClose={() => setPanel(null)} />}
          <Echo caption={caption} setCaption={setCaption} />
          <p className="sr-only" aria-live="polite">{t("stopOf", { i: visit.stopIndex + 1, n: STOPS.length })} — {title}</p>
        </>
      )}
    </div>
  );
}
