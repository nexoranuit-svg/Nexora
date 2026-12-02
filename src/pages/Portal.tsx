import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "../lib/store";
import { FUTURE_ITEMS, MUSEUM, PAST } from "../lib/content";
import { portalSound, setMuted } from "../lib/sound";
import { useI18n } from "../i18n";
import LangSwitch from "../components/LangSwitch";
import TimeMachine from "../components/TimeMachine";
import Gate from "../components/Gate";
import "../styles/portal.css";
import "../styles/gate.css";

type Phase = "idle" | "ignite" | "unlock" | "open" | "dolly" | "arrive";
const ORDER: Phase[] = ["idle", "ignite", "unlock", "open", "dolly", "arrive"];

export default function Portal() {
  const nav = useNavigate();
  const { hash } = useLocation();
  const { prefs, setPref, restore } = useStore();
  const { t } = useI18n();
  const root = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [year, setYear] = useState(2026);
  const timers = useRef<number[]>([]);
  const stopSound = useRef<() => void>(() => {});

  useEffect(() => { document.title = `${t("siteName")} · ${t("siteTag")}`; }, [t]);
  useEffect(() => {
    if (hash === "#machine") requestAnimationFrame(() => document.getElementById("machine")?.scrollIntoView({ behavior: prefs.calm ? "auto" : "smooth" }));
  }, [hash]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { timers.current.forEach(clearTimeout); stopSound.current(); }, []);
  useEffect(() => { setMuted(!prefs.sound); }, [prefs.sound]);

  // Subtle parallax: the camera follows the pointer while the door is closed.
  const look = (e: PointerEvent) => {
    if (prefs.calm || phase !== "idle" || e.pointerType !== "mouse") return;
    const r = root.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    root.current!.style.setProperty("--ry", `${(x * 7).toFixed(2)}deg`);
    root.current!.style.setProperty("--rx", `${(-y * 4).toFixed(2)}deg`);
    root.current!.style.setProperty("--px", (x * 2).toFixed(3));
  };

  const arrive = useCallback(() => {
    timers.current.forEach(clearTimeout);
    stopSound.current();
    restore(100);
    nav("/futur");
  }, [nav, restore]);

  const enter = () => {
    if (phase !== "idle") return;
    root.current?.style.setProperty("--ry", "0deg");
    root.current?.style.setProperty("--rx", "0deg");
    const calm = prefs.calm;
    const at = (ms: number, f: () => void) => timers.current.push(window.setTimeout(f, ms));
    // 1 lights power up · 2 mechanism unlocks · 3 leaves swing inward · 4 camera moves through · 5 arrival
    const T = calm ? { unlock: 300, open: 600, dolly: 1300, arrive: 1700, end: 1900 } : { unlock: 1200, open: 2100, dolly: 3900, arrive: 5500, end: 6000 };
    if (prefs.sound) stopSound.current = portalSound(T.arrive / 1000);
    setPhase("ignite");
    at(T.unlock, () => setPhase("unlock"));
    at(T.open, () => {
      setPhase("open");
      const start = performance.now(), dur = T.arrive - T.open;
      const tick = () => {
        const k = Math.min(1, (performance.now() - start) / dur);
        setYear(2026 + Math.round((1 - Math.pow(1 - k, 3)) * 20));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    at(T.dolly, () => setPhase("dolly"));
    at(T.arrive, () => setPhase("arrive"));
    at(T.end, arrive);
  };

  const active = phase !== "idle";
  const reached = (p: Phase) => ORDER.indexOf(phase) >= ORDER.indexOf(p);
  const cls = ["ignite", "unlock", "open", "dolly", "arrive"].filter((p) => reached(p as Phase)).map((p) => `g-${p}`).join(" ");

  return (
    <>
      <div ref={root} className={`portal ${cls}`} onPointerMove={look}>
        <Gate />

        <div className="portal-top">
          <LangSwitch />
          <button className="chip" aria-pressed={!prefs.sound} onClick={() => setPref("sound", !prefs.sound)}>
            <span aria-hidden="true">{prefs.sound ? "🔊" : "🔇"}</span> {prefs.sound ? t("soundOn") : t("soundOff")}
          </button>
          {active && <button className="chip" onClick={arrive}>{t("skipAnim")} <span aria-hidden="true">⏭</span></button>}
        </div>

        <header className="portal-head">
          <p className="portal-kicker">{t("siteTag")}</p>
          <h1 className="portal-title">{t("siteName")}</h1>
          <p className="portal-lead">{t("portalLead")}</p>
        </header>

        <div className="portal-foot">
          {!active ? (
            <>
              <button className="portal-cta" onClick={enter} autoFocus>
                <span>{t("portalCta")}</span>
              </button>
              <ul className="portal-stats">
                <li><strong>{PAST.length}</strong> <span>{t("statReal")}</span></li>
                <li><strong>{FUTURE_ITEMS.length}</strong> <span>{t("statFuture")}</span></li>
                <li><strong>{MUSEUM.halls.length}</strong> <span>{t("statHalls")}</span></li>
              </ul>
              <nav className="portal-alt" aria-label={t("navMain")}>
                <Link to="/passe"><span aria-hidden="true">🏛</span> {t("portalPast")} · 2006–2026</Link>
                <a href="#machine"><span aria-hidden="true">⧗</span> {t("portalMachine")}</a>
                <Link to="/labo"><span aria-hidden="true">🧪</span> {t("navLab")}</Link>
              </nav>
            </>
          ) : (
            <section className="portal-seq" aria-live="assertive">
              <p className="portal-status">
                {(phase === "ignite" || phase === "unlock") && t("seqIgnite")}
                {phase === "open" && t("seqGather")}
                {(phase === "dolly" || phase === "arrive") && t("seqJump")}
              </p>
              <p className="portal-year" aria-label={t("yearAria", { y: year })}>{year}</p>
            </section>
          )}
        </div>
        <div className="portal-flash" aria-hidden="true" />
      </div>
      <TimeMachine />
    </>
  );
}
