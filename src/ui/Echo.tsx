// ECHO, the holographic guide: welcome, explanations, recommendations, free questions and a
// narrated guided tour (speech in the visit language, captions, pause / skip / stop).
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { speechLang, useI18n, type Lang } from "../i18n";
import { useVisit } from "../museum/state";
import { askServer, contextFor, describe, findStop, recommend, tourStops, tourText } from "../museum/echo";
import { runGate, tourState } from "../museum/sequences";
import { gateFx } from "../museum/motion";
import type { Stop } from "../museum/layout";

interface Msg { who: "echo" | "me"; text: string; tag?: "ai" | "local"; go?: Stop[] }

function speak(text: string, lang: Lang, onEnd: () => void) {
  const synth = typeof speechSynthesis !== "undefined" ? speechSynthesis : null;
  if (!synth) { onEnd(); return; }
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = speechLang(lang);
  const v = synth.getVoices().find((x) => x.lang.toLowerCase().startsWith(lang));
  if (v) u.voice = v;
  u.rate = 1;
  u.onend = onEnd;
  u.onerror = onEnd;
  synth.speak(u);
}

export default function Echo({ caption, setCaption }: { caption: string; setCaption: (s: string) => void }) {
  const { t, lang } = useI18n();
  const visit = useVisit();
  const { stop, go, settings, passport, gateOpened, reading } = visit;
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const [tour, setTour] = useState<{ i: number; paused: boolean } | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const visitRef = useRef(visit);
  visitRef.current = visit;

  // Welcome message in the current language (re-rendered if the language changes before any chat).
  useEffect(() => { setMsgs((m) => (m.length <= 1 ? [{ who: "echo", text: t("echoWelcome") }] : m)); }, [t]);
  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight }); }, [msgs, busy]);
  // ECHO steps aside while a label is being read, so it never covers the exhibit text.
  useEffect(() => { if (reading) setOpen(false); }, [reading]);

  const say = useCallback((text: string, extra: Partial<Msg> = {}) => {
    setMsgs((m) => [...m.slice(-30), { who: "echo", text, ...extra }]);
    if (settings.voice) speak(text, lang, () => {});
    if (settings.captions && settings.voice) setCaption(text);
  }, [settings.voice, settings.captions, lang, setCaption]);

  const explain = () => say(describe(stop, lang), { tag: "local" });
  const suggest = () => {
    const r = recommend(stop, passport.favs, gateOpened);
    const names = r.map((s) => (s.exhibit ? s.exhibit.title[lang] : s.fexhibit?.title[lang])).join(" · ");
    say(`${t("echoRecommendIntro")} ${names}`, { tag: "local", go: r });
  };

  const ask = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const q = String(new FormData(f).get("q") || "").trim().slice(0, 500);
    if (!q) return;
    f.reset();
    setMsgs((m) => [...m, { who: "me", text: q }]);
    const match = findStop(q);
    setBusy(true);
    const ctx = contextFor(match ? [match, stop] : [stop], lang);
    const ai = await askServer(q, lang, ctx);
    setBusy(false);
    if (ai) say(ai, { tag: "ai", go: match && match.id !== stop.id ? [match] : undefined });
    else if (match) say(describe(match, lang), { tag: "local", go: match.id !== stop.id ? [match] : undefined });
    else say(t("echoNotFound"), { tag: "local" });
  };

  // ───── Guided tour ─────
  const steps = useRef(tourStops());
  const tourRef = useRef(tour);
  tourRef.current = tour;
  const timer = useRef<number | null>(null);

  const clearTimer = () => { if (timer.current) { clearTimeout(timer.current); timer.current = null; } };

  const advance = useCallback((from: number) => {
    clearTimer();
    const n = from + 1;
    if (n >= steps.current.length) { stopTour(); return; }
    setTour({ i: n, paused: false });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Runs each step: move, narrate, then wait (speech end or reading time) before moving on.
  useEffect(() => {
    if (!tour || tour.paused) return;
    const s = steps.current[tour.i];
    const v = visitRef.current;
    if (s.zone !== "entrance" && v.stop.id !== s.id && !(s.kind === "welcome" && v.stop.kind === "corridor")) v.go(s.id);
    const text = tourText(s, lang);
    setCaption(settings.captions ? text : "");
    setMsgs((m) => [...m.slice(-30), { who: "echo", text, tag: "local" }]);
    let finished = false;
    const next = () => {
      if (finished) return;
      finished = true;
      if (s.kind === "gate" && !visitRef.current.gateOpened) {
        // Open the gate; the corridor then continues automatically to 2046.
        if (!gateFx.running) runGate({ reduced: settings.reduceMotion, sound: settings.sound, onDone: () => { visitRef.current.openGate(); } });
        const wait = () => {
          if (!tourRef.current || tourRef.current.paused) return;
          if (visitRef.current.stop.kind === "welcome") advance(tour.i);
          else timer.current = window.setTimeout(wait, 400);
        };
        timer.current = window.setTimeout(wait, 400);
        return;
      }
      timer.current = window.setTimeout(() => advance(tour.i), 1200);
    };
    const readMs = Math.max(4500, text.length * 60) + 2200;
    if (settings.voice) {
      timer.current = window.setTimeout(() => speak(text, lang, next), settings.reduceMotion ? 200 : 2000);
    } else {
      timer.current = window.setTimeout(next, readMs);
    }
    return () => { finished = true; clearTimer(); };
  }, [tour, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const startTour = () => { tourState.active = true; setOpen(true); setTour({ i: 0, paused: false }); };
  function stopTour() {
    clearTimer();
    tourState.active = false;
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
    setTour(null);
    setCaption("");
  }
  const togglePause = () => {
    if (!tour) return;
    if (tour.paused) setTour({ ...tour, paused: false });
    else { clearTimer(); if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel(); setTour({ ...tour, paused: true }); }
  };
  const skip = () => { if (tour) { if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel(); advance(tour.i); } };
  useEffect(() => () => { tourState.active = false; clearTimer(); }, []);

  return (
    <>
      {caption && settings.captions && <div className="captions" role="status" aria-live="polite">{caption}</div>}
      <div className={`echo${open ? " open" : ""}`}>
        <button className="echo-fab" aria-expanded={open} aria-controls="echo-panel" onClick={() => setOpen(!open)}>
          <span className="echo-orb" aria-hidden="true" />
          <span className="echo-name">{t("echoName")}</span>
        </button>
        {open && (
          <section id="echo-panel" className="echo-panel" aria-label={`${t("echoName")} — ${t("echoTag")}`}>
            <header>
              <span className="echo-orb small" aria-hidden="true" />
              <div><b>{t("echoName")}</b><small>{t("echoTag")}</small></div>
              <button className="icon-btn" onClick={() => setOpen(false)} aria-label={t("close")}>✕</button>
            </header>
            {tour && (
              <div className="tour-bar">
                <span>{t("tourStep", { i: tour.i + 1, n: steps.current.length })}</span>
                <button className="btn small" onClick={togglePause}>{tour.paused ? `▶ ${t("play")}` : `⏸ ${t("pause")}`}</button>
                <button className="btn small" onClick={skip}>⏭ {t("skipStep")}</button>
                <button className="btn small ghost" onClick={stopTour}>■ {t("stopTour")}</button>
              </div>
            )}
            <div className="echo-msgs" ref={list} aria-live="polite">
              {msgs.map((m, i) => (
                <div key={i} className={`msg ${m.who}`}>
                  <p>{m.text}</p>
                  {m.tag && <small className="tag">{m.tag === "ai" ? t("aiAnswer") : t("localAnswer")}</small>}
                  {m.go?.map((s) => (
                    <button key={s.id} className="chip" onClick={() => go(s.id)}>
                      → {s.exhibit ? s.exhibit.title[lang] : s.fexhibit ? s.fexhibit.title[lang] : (s.hall ?? s.gallery)?.name[lang]}
                      {" "}<em>({s.exhibit || s.hall ? t("echoRealTag") : t("echoFutureTag")})</em>
                    </button>
                  ))}
                  {m.who === "echo" && !settings.voice && typeof speechSynthesis !== "undefined" && (
                    <button className="chip ghost" onClick={() => speak(m.text, lang, () => {})}>🔊 {t("listen")}</button>
                  )}
                </div>
              ))}
              {busy && <p className="msg echo" role="status">{t("thinking")}</p>}
            </div>
            <div className="echo-quick">
              <button className="chip" onClick={explain}>{t("explainHere")}</button>
              <button className="chip" onClick={suggest}>{t("recommend")}</button>
              {!tour && <button className="chip" onClick={startTour}>▶ {t("startTour")}</button>}
            </div>
            <form className="echo-ask" onSubmit={ask}>
              <input name="q" placeholder={t("askPlaceholder")} aria-label={t("askPlaceholder")} maxLength={500} autoComplete="off" />
              <button className="btn" disabled={busy}>{t("send")}</button>
            </form>
          </section>
        )}
      </div>
    </>
  );
}
