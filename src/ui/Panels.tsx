import { useI18n } from "../i18n";
import { useVisit, type Quality } from "../museum/state";
import { useIdeas } from "../museum/ideas";
import { HISTORY } from "../museum/history";
import { FUTURE } from "../museum/future";
import { STOPS, stopById } from "../museum/layout";
import { Drawer, LangSwitch } from "./common";

export function MapPanel({ onClose }: { onClose: () => void }) {
  const { t, tl } = useI18n();
  const { stop, go, gateOpened } = useVisit();
  const pick = (id: string) => { go(id); onClose(); };
  const cur = (id: string) => (stop.id === id ? "page" : undefined);
  return (
    <Drawer title={t("mapTitle")} onClose={onClose} side="start">
      <nav className="map" aria-label={t("mapTitle")}>
        <button className="map-zone" aria-current={cur("entrance")} onClick={() => pick("entrance")}>{t("zoneEntrance")}</button>
        <h3>{t("zoneHistory")} · 2006–2026</h3>
        <ol>
          {HISTORY.map((h, i) => (
            <li key={h.id}>
              <button className="map-hall" aria-current={cur(`hall-${h.id}`)} onClick={() => pick(`hall-${h.id}`)}>{t("hallN", { n: i + 1 })} — {tl(h.name)}</button>
              <ul>{h.exhibits.map((e) => <li key={e.id}><button aria-current={cur(`ex-${e.id}`)} onClick={() => pick(`ex-${e.id}`)}>{tl(e.title)} <small>{e.year}</small></button></li>)}</ul>
            </li>
          ))}
        </ol>
        <button className="map-zone gate" aria-current={cur("gate")} onClick={() => pick("gate")}>⟷ {t("goGate")}</button>
        <h3>{t("zoneFuture")} · 2046</h3>
        {!gateOpened && <p className="note">🔒 {t("lockedFuture")}</p>}
        <ol>
          {FUTURE.map((g, i) => (
            <li key={g.id}>
              <button className="map-hall" disabled={!gateOpened} aria-current={cur(`gal-${g.id}`)} onClick={() => pick(`gal-${g.id}`)}>{t("galleryN", { n: i + 1 })} — {tl(g.name)}</button>
              <ul>{g.exhibits.map((e) => <li key={e.id}><button disabled={!gateOpened} aria-current={cur(`fx-${e.id}`)} onClick={() => pick(`fx-${e.id}`)}>{tl(e.title)} <small>{e.year}</small></button></li>)}</ul>
            </li>
          ))}
        </ol>
        <button className="map-zone final" disabled={!gateOpened} aria-current={cur("final")} onClick={() => pick("final")}>✦ {t("goFinal")}</button>
      </nav>
    </Drawer>
  );
}

type I = ReturnType<typeof useI18n>;
function stampName(id: string, { t, tl }: I): string {
  if (id.startsWith("h:")) { const h = HISTORY.find((x) => x.id === id.slice(2)); return h ? tl(h.name) : id; }
  if (id.startsWith("g:")) { const g = FUTURE.find((x) => x.id === id.slice(2)); return g ? tl(g.name) : id; }
  if (id === "gate") return t("zoneGate");
  if (id === "final") return t("zoneFinal");
  return id;
}

function stopTitle(id: string | null, tl: I["tl"]) {
  if (!id) return null;
  const s = stopById(id);
  if (s.id !== id) return null;
  return s.exhibit ? tl(s.exhibit.title) : s.fexhibit ? tl(s.fexhibit.title) : null;
}

export function PassportPanel({ onClose }: { onClose: () => void }) {
  const i18n = useI18n();
  const { t, tl, dir } = i18n;
  const { passport } = useVisit();
  const { mine } = useIdeas();
  const visited = passport.visited.map((id) => stampName(id, i18n));
  const favs = passport.favs.map((id) => stopTitle(id, tl)).filter(Boolean) as string[];
  const favH = stopTitle(passport.favHistory, tl);
  const favF = stopTitle(passport.favFuture, tl);
  const idea = mine?.title ?? passport.idea?.title ?? null;

  const download = () => {
    const W = 1200, H = 1600;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const g = c.getContext("2d")!;
    const grad = g.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#1b1410"); grad.addColorStop(0.5, "#13202a"); grad.addColorStop(1, "#e8f6fb");
    g.fillStyle = grad; g.fillRect(0, 0, W, H);
    g.strokeStyle = "#c9a56a"; g.lineWidth = 6; g.strokeRect(30, 30, W - 60, H - 60);
    g.direction = dir; g.textAlign = "center"; g.fillStyle = "#f1d39b";
    g.font = `700 90px Georgia, "Noto Naskh Arabic", serif`; g.fillText("NEXORA", W / 2, 160);
    g.font = `600 52px system-ui, "Noto Sans Arabic", sans-serif`; g.fillText(t("passportTitle"), W / 2, 240);
    g.font = `400 36px system-ui, "Noto Sans Arabic", sans-serif`; g.fillStyle = "#d8e7ee"; g.fillText(`${t("passportHolder")} · 2006 — 2046`, W / 2, 300);
    const x = dir === "rtl" ? W - 110 : 110;
    g.textAlign = dir === "rtl" ? "right" : "left";
    let y = 400;
    const block = (h: string, lines: string[]) => {
      g.fillStyle = "#c9a56a"; g.font = `700 40px system-ui, "Noto Sans Arabic", sans-serif`; g.fillText(h, x, y); y += 56;
      g.fillStyle = "#ffffff"; g.font = `400 34px system-ui, "Noto Sans Arabic", sans-serif`;
      for (const l of (lines.length ? lines : [t("none")]).slice(0, 8)) { g.fillText(`• ${l}`.slice(0, 60), x, y); y += 46; }
      y += 30;
    };
    block(`${t("visitedGalleries")} (${t("stamps", { n: visited.length })})`, visited);
    block(t("favHistory"), favH ? [favH] : []);
    block(t("favFuture"), favF ? [favF] : []);
    block(t("myIdea"), idea ? [idea] : []);
    g.textAlign = "center"; g.fillStyle = "#0b2a3a"; g.font = `italic 600 36px Georgia, "Noto Naskh Arabic", serif`;
    g.fillText(t("closingLine"), W / 2, H - 90, W - 160);
    const a = document.createElement("a");
    a.download = "nexora-time-passport.png";
    a.href = c.toDataURL("image/png");
    a.click();
  };

  return (
    <Drawer title={t("passportTitle")} onClose={onClose}>
      <div className="passport">
        <p className="passport-holder">{t("passportHolder")} · <span dir="ltr">2006 — 2046</span></p>
        <h3>{t("visitedGalleries")} <small>({t("stamps", { n: visited.length })})</small></h3>
        <ul className="stamps">{visited.length ? visited.map((v, i) => <li key={i} className="stamp">{v}</li>) : <li>{t("none")}</li>}</ul>
        <h3>{t("favorites")}</h3>
        <ul>{favs.length ? favs.map((f) => <li key={f}>★ {f}</li>) : <li>{t("none")}</li>}</ul>
        <h3>{t("favHistory")}</h3><p>{favH ?? t("none")}</p>
        <h3>{t("favFuture")}</h3><p>{favF ?? t("none")}</p>
        <h3>{t("myIdea")}</h3><p>{idea ?? t("none")}</p>
        <button className="btn" onClick={download}>⬇ {t("download")}</button>
      </div>
    </Drawer>
  );
}

export function SettingsPanel({ onClose }: { onClose: () => void }) {
  const { t } = useI18n();
  const { settings, setSettings, degraded } = useVisit();
  const q: Quality[] = ["auto", "high", "low"];
  const qLabel = { auto: t("qualityAuto"), high: t("qualityHigh"), low: t("qualityLow") };
  const check = (k: "reduceMotion" | "captions" | "voice" | "sound", label: string) => (
    <label className="check"><input type="checkbox" checked={settings[k]} onChange={(e) => setSettings({ [k]: e.target.checked })} /> {label}</label>
  );
  return (
    <Drawer title={t("settingsTitle")} onClose={onClose}>
      <div className="settings">
        <fieldset><legend>{t("language")}</legend><LangSwitch /></fieldset>
        <fieldset>
          <legend>{t("quality")}</legend>
          {q.map((v) => <label key={v} className="check"><input type="radio" name="quality" checked={settings.quality === v} onChange={() => setSettings({ quality: v })} /> {qLabel[v]}</label>)}
          {degraded && settings.quality === "auto" && <p className="note">{t("fpsLow")}</p>}
        </fieldset>
        <fieldset>
          <legend>{t("settings")}</legend>
          {check("reduceMotion", t("reduceMotion"))}
          {check("captions", t("captions"))}
          {check("voice", t("voice"))}
          {check("sound", t("sound"))}
          <label className="check"><input type="checkbox" checked={settings.mode2d} onChange={(e) => setSettings({ mode2d: e.target.checked })} /> {t("mode2d")}</label>
        </fieldset>
        <fieldset>
          <legend>{t("textSize")}</legend>
          {([1, 2, 3] as const).map((n) => (
            <label key={n} className="check"><input type="radio" name="ts" checked={settings.textSize === n} onChange={() => setSettings({ textSize: n })} /> {"A".repeat(n)}</label>
          ))}
        </fieldset>
      </div>
    </Drawer>
  );
}

export const TOTAL_STOPS = STOPS.length;
