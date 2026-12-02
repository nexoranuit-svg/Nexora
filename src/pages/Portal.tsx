import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../lib/store";
import { portalSound, setMuted } from "../lib/sound";
import "../styles/portal.css";

type Phase = "idle" | "ignite" | "gather" | "count" | "arrive";

export default function Portal() {
  const nav = useNavigate();
  const { prefs, setPref, restore } = useStore();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [year, setYear] = useState(2026);
  const phaseRef = useRef<Phase>("idle");
  const timers = useRef<number[]>([]);
  const stopSound = useRef<() => void>(() => {});

  useEffect(() => { phaseRef.current = phase; }, [phase]);
  useEffect(() => { document.title = "Humanity — Beyond Time"; }, []);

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
    <div className={`portal phase-${phase}`}>
      <canvas ref={canvas} className="portal-canvas" aria-hidden="true" />
      <div className="portal-ring" aria-hidden="true"><span /><span /><span /></div>

      <div className="portal-top">
        <button className="chip" aria-pressed={!prefs.sound} onClick={() => setPref("sound", !prefs.sound)}>
          {prefs.sound ? "🔊 Son activé" : "🔇 Son coupé"}
        </button>
        {active && <button className="chip" onClick={arrive}>Passer l'animation ⏭</button>}
      </div>

      {!active ? (
        <section className="portal-content">
          <p className="portal-kicker">Le musée des réussites de l'Humanité</p>
          <h1 className="portal-title"><span>Humanity</span> <em>—</em> <span>Beyond Time</span></h1>
          <p className="portal-lead">Explore what humanity has achieved and discover what the future could become.</p>
          <p className="portal-lead fr">Explorez ce que l'humanité a accompli, et découvrez ce que le futur pourrait devenir.</p>
          <button className="portal-cta" onClick={enter} autoFocus>
            <span>Enter the time portal</span>
          </button>
          <nav className="portal-alt" aria-label="Autres entrées">
            <Link to="/passe">Explorer le passé · 2006–2026</Link>
            <Link to="/labo">Laboratoire d'innovation</Link>
          </nav>
        </section>
      ) : (
        <section className="portal-seq" aria-live="assertive">
          <p className="portal-status">
            {phase === "ignite" && "Allumage du portail…"}
            {phase === "gather" && "Rassemblement de l'énergie temporelle…"}
            {(phase === "count" || phase === "arrive") && "Saut temporel en cours"}
          </p>
          <p className="portal-year" aria-label={`Année ${year}`}>{year}</p>
        </section>
      )}
      <div className="portal-flash" aria-hidden="true" />
    </div>
  );
}
