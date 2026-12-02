import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "../lib/store";
import { FUTURE_ITEMS, MUSEUM, PAST } from "../lib/content";
import { portalSound, setMuted } from "../lib/sound";
import { useI18n } from "../i18n";
import LangSwitch from "../components/LangSwitch";
import TimeMachine from "../components/TimeMachine";
import "../styles/portal.css";

type Phase = "idle" | "ignite" | "gather" | "count" | "arrive";

export default function Portal() {
  const nav = useNavigate();
  const { hash } = useLocation();
  const { prefs, setPref, restore } = useStore();
  const { t } = useI18n();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [year, setYear] = useState(2026);
  const phaseRef = useRef<Phase>("idle");
  const timers = useRef<number[]>([]);
  const stopSound = useRef<() => void>(() => {});

  useEffect(() => { phaseRef.current = phase; }, [phase]);
  useEffect(() => { document.title = `${t("siteName")} · ${t("siteTag")}`; }, [t]);
  useEffect(() => {
    if (hash === "#machine") requestAnimationFrame(() => document.getElementById("machine")?.scrollIntoView({ behavior: prefs.calm ? "auto" : "smooth" }));
  }, [hash]); // eslint-disable-line react-hooks/exhaustive-deps

  // Particle field (2D canvas, cheap on mobile). Static frame when motion is reduced.
  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    let w = 0, h = 0, raf = 0;
    const N = Math.min(420, Math.round((window.innerWidth * window.innerHeight) / 3500));
    const ps = Array.from({ length: N }, () => ({ a: Math.random() * Math.PI * 2, r: 0.25 + Math.random() * 0.9, s: 0.0006 + Math.random() * 0.0018, z: Math.random() }));
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    let pull = 0;
    const draw = () => {
      const p = phaseRef.current;
      const target = p === "gather" || p === "count" || p === "arrive" ? 1 : p === "ignite" ? 0.25 : 0;
      pull += (target - pull) * 0.03;
      ctx.fillStyle = `rgba(3,4,12,${0.28 - pull * 0.12})`;
      ctx.fillRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.42;
      for (const q of ps) {
        q.a += q.s * (1 + pull * 9);
        const rr = q.r * (1 - pull * 0.88) * R;
        const x = cx + Math.cos(q.a) * rr * 1.25, y = cy + Math.sin(q.a) * rr * 0.75;
        const hue = 185 + q.z * 80;
        ctx.fillStyle = `hsla(${hue}, 100%, ${60 + pull * 25}%, ${0.35 + q.z * 0.55})`;
        const s = 0.6 + q.z * 1.6 + pull * 1.2;
        ctx.fillRect(x, y, s, s);
      }
      if (!prefs.calm) raf = requestAnimationFrame(draw);
    };
    if (prefs.calm) { ctx.fillStyle = "#03040c"; ctx.fillRect(0, 0, w, h); draw(); }
    else raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [prefs.calm]);

  useEffect(() => () => { timers.current.forEach(clearTimeout); stopSound.current(); }, []);
  useEffect(() => { setMuted(!prefs.sound); }, [prefs.sound]);

  const arrive = useCallback(() => {
    timers.current.forEach(clearTimeout);
    stopSound.current();
    restore(100);
    nav("/futur");
  }, [nav, restore]);

  const enter = () => {
    if (phase !== "idle") return;
    const calm = prefs.calm;
    const t = (ms: number, f: () => void) => timers.current.push(window.setTimeout(f, ms));
    const ign = calm ? 0 : 900, gat = calm ? 0 : 1500, cnt = calm ? 1400 : 2200;
    const total = ign + gat + cnt;
    if (prefs.sound) stopSound.current = portalSound(total / 1000);
    setPhase("ignite");
    t(ign, () => setPhase("gather"));
    t(ign + gat, () => {
      setPhase("count");
      const start = performance.now();
      const tick = () => {
        const k = Math.min(1, (performance.now() - start) / cnt);
        const eased = 1 - Math.pow(1 - k, 3);
        setYear(2026 + Math.round(eased * 20));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    t(total, () => setPhase("arrive"));
    t(total + (calm ? 200 : 700), arrive);
  };

  const active = phase !== "idle";

  return (
    <>
      <div className={`portal phase-${phase}`}>
        <canvas ref={canvas} className="portal-canvas" aria-hidden="true" />
        <div className="portal-ring" aria-hidden="true"><span /><span /><span /></div>

        <div className="portal-top">
          <LangSwitch />
          <button className="chip" aria-pressed={!prefs.sound} onClick={() => setPref("sound", !prefs.sound)}>
            <span aria-hidden="true">{prefs.sound ? "🔊" : "🔇"}</span> {prefs.sound ? t("soundOn") : t("soundOff")}
          </button>
          {active && <button className="chip" onClick={arrive}>{t("skipAnim")} <span aria-hidden="true">⏭</span></button>}
        </div>

        {!active ? (
          <section className="portal-content">
            <p className="portal-kicker">{t("siteTag")}</p>
            <h1 className="portal-title">{t("siteName")}</h1>
            <p className="portal-lead">{t("portalLead")}</p>
            <ul className="portal-stats">
              <li><strong>{PAST.length}</strong> <span>{t("statReal")}</span></li>
              <li><strong>{FUTURE_ITEMS.length}</strong> <span>{t("statFuture")}</span></li>
              <li><strong>{MUSEUM.halls.length}</strong> <span>{t("statHalls")}</span></li>
            </ul>
            <button className="portal-cta" onClick={enter} autoFocus>
              <span>{t("portalCta")}</span>
            </button>
            <nav className="portal-alt" aria-label={t("navMain")}>
              <Link to="/passe"><span aria-hidden="true">🏛</span> {t("portalPast")} · 2006–2026</Link>
              <a href="#machine"><span aria-hidden="true">⧗</span> {t("portalMachine")}</a>
              <Link to="/labo"><span aria-hidden="true">🧪</span> {t("navLab")}</Link>
            </nav>
          </section>
        ) : (
          <section className="portal-seq" aria-live="assertive">
            <p className="portal-status">
              {phase === "ignite" && t("seqIgnite")}
              {phase === "gather" && t("seqGather")}
              {(phase === "count" || phase === "arrive") && t("seqJump")}
            </p>
            <p className="portal-year" aria-label={t("yearAria", { y: year })}>{year}</p>
          </section>
        )}
        {!active && <a className="portal-scroll" href="#machine" aria-label={t("scrollHint")}><span aria-hidden="true" /></a>}
        <div className="portal-flash" aria-hidden="true" />
      </div>
      <TimeMachine />
    </>
  );
}
