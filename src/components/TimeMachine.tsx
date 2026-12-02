import { useEffect, useMemo, useRef, useState } from "react";
import { MUSEUM, type Exhibit } from "../lib/content";
import { useStore } from "../lib/store";
import { blip } from "../lib/sound";
import { useI18n } from "../i18n";
import { FutureCard, PastCard } from "./Cards";

const MIN = 2006, MAX = 2046, TODAY = 2026;

/** Interactive time machine: scrub 2006 → 2046, every year reveals its exhibits; past 2026 the world turns imaginary. */
export default function TimeMachine() {
  const { t } = useI18n();
  const { prefs } = useStore();
  const byYear = useMemo(() => {
    const m = new Map<number, Exhibit[]>();
    for (const e of MUSEUM.items) m.set(e.year, [...(m.get(e.year) ?? []), e]);
    return m;
  }, []);
  const years = useMemo(() => [...byYear.keys()].sort((a, b) => a - b), [byYear]);
  const [year, setYear] = useState(2007);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number>();

  const step = (dir: 1 | -1) => {
    setYear((y) => {
      const next = dir > 0 ? years.find((v) => v > y) : [...years].reverse().find((v) => v < y);
      return next ?? (dir > 0 ? years[0] : years[years.length - 1]);
    });
  };

  useEffect(() => {
    if (!playing) return;
    timer.current = window.setInterval(() => step(1), prefs.calm ? 3200 : 2200);
    return () => clearInterval(timer.current);
  }, [playing, prefs.calm]); // eslint-disable-line react-hooks/exhaustive-deps

  // Stop at the end of the journey.
  useEffect(() => { if (playing && year === years[years.length - 1]) setPlaying(false); }, [year, playing, years]);
  useEffect(() => { if (prefs.sound && playing) blip(year > TODAY ? 660 : 440); }, [year]); // eslint-disable-line react-hooks/exhaustive-deps

  const items = byYear.get(year) ?? [];
  const future = year > TODAY;
  const k = (year - MIN) / (MAX - MIN);
  const pos = (y: number) => `${((y - MIN) / (MAX - MIN)) * 100}%`;

  return (
    <section id="machine" className={`tm ${future ? "tm-future" : "tm-past"}`} style={{ ["--k" as string]: k.toFixed(3) }} aria-labelledby="tm-title">
      <div className="wrap">
        <header className="tm-head">
          <p className="kicker">{t("tmKicker")}</p>
          <h2 id="tm-title">{t("tmTitle")}</h2>
          <p className="tm-lead">{t("tmLead")}</p>
        </header>

        <div className="tm-console">
          <div className="tm-readout">
            <span className={`tm-zone ${future ? "imagined" : "real"}`}>{future ? `✦ ${t("tmImagined")}` : `✓ ${t("tmReal")}`}</span>
            <output className="tm-year" htmlFor="tm-range" key={year}>{year}</output>
            <span className="tm-count">{t("tmCount", { n: items.length })}</span>
          </div>

          <div className="tm-track">
            <div className="tm-rail" aria-hidden="true">
              <span className="tm-fill" style={{ inlineSize: pos(year) }} />
              {years.map((y) => (
                <button key={y} type="button" tabIndex={-1} className={`tm-tick ${y > TODAY ? "f" : "p"} ${y === year ? "on" : ""}`}
                  style={{ insetInlineStart: pos(y) }} onClick={() => setYear(y)} title={String(y)} />
              ))}
              <span className="tm-today" style={{ insetInlineStart: pos(TODAY) }}><span>{t("tmToday")} · {TODAY}</span></span>
            </div>
            <input id="tm-range" type="range" min={MIN} max={MAX} step={1} value={year}
              aria-label={t("tmSlider")} aria-valuetext={`${year} — ${t("tmCount", { n: items.length })}`}
              onChange={(e) => { setPlaying(false); setYear(Number(e.target.value)); }} />
            <div className="tm-ends" aria-hidden="true"><span>{MIN}</span><span>{MAX}</span></div>
          </div>

          <div className="tm-controls">
            <button className="btn-ghost round" onClick={() => { setPlaying(false); step(-1); }} aria-label={t("tmPrev")}><span aria-hidden="true">‹</span></button>
            <button className="btn tm-play" onClick={() => setPlaying((p) => !p)} aria-pressed={playing}>
              <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span> {playing ? t("tmPause") : t("tmPlay")}
            </button>
            <button className="btn-ghost round" onClick={() => { setPlaying(false); step(1); }} aria-label={t("tmNext")}><span aria-hidden="true">›</span></button>
          </div>
        </div>

        <div className="tm-items" aria-live="polite" key={year}>
          {items.length === 0 && <p className="tm-empty">{t("tmEmpty", { y: year })}</p>}
          {items.map((e, i) => (
            <div className="tm-item" key={e.slug} style={{ animationDelay: `${i * 90}ms` }}>
              {e.world === "past" ? <PastCard item={e} /> : <FutureCard item={e} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
