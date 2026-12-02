// Gate controls and the corridor journey overlay (also used in the accessible 2D mode).
import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n";
import { useVisit } from "../museum/state";
import { gateFx } from "../museum/motion";
import { runCorridor, runGate, tourState } from "../museum/sequences";

export function useOpenGate() {
  const { openGate, settings } = useVisit();
  const [opening, setOpening] = useState(gateFx.running);
  const start = () => {
    setOpening(true);
    runGate({ reduced: settings.reduceMotion || settings.mode2d, sound: settings.sound, onDone: () => { setOpening(false); openGate(); } });
  };
  return { opening, start };
}

export function GateCard() {
  const { t } = useI18n();
  const { gateOpened, next, prev } = useVisit();
  const { opening, start } = useOpenGate();
  return (
    <div className="gate-card">
      <p className="eyebrow">{t("zoneGate")}</p>
      <h2>{t("gateTitle")}</h2>
      <p>{t("gateText")}</p>
      {opening ? (
        <p className="status" role="status">⚙ {t("gateOpening")}</p>
      ) : gateOpened ? (
        <button className="btn primary big" onClick={next}>{t("goTo2046")} →</button>
      ) : (
        <button className="btn primary big" onClick={start}>{t("openGate")}</button>
      )}
      {!opening && <button className="btn ghost" onClick={prev}>{t("prev")}</button>}
    </div>
  );
}

export function CorridorOverlay() {
  const { t } = useI18n();
  const { settings, go } = useVisit();
  const [p, setP] = useState(0);
  const [done, setDone] = useState(false);
  const ctl = useRef<{ skip: () => void; cancel: () => void } | null>(null);
  const enter = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    ctl.current = runCorridor({
      reduced: settings.reduceMotion || settings.mode2d,
      sound: settings.sound,
      onUpdate: setP,
      onDone: () => setDone(true),
    });
    return () => ctl.current?.cancel();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!done) return;
    enter.current?.focus();
    if (tourState.active) { const id = setTimeout(() => go("welcome"), 1500); return () => clearTimeout(id); }
  }, [done, go]);

  const year = Math.round(2026 + p * 20);
  return (
    <div className={`corridor-ui${done ? " done" : ""}`}>
      {!done ? (
        <>
          <p className="eyebrow">{t("corridorTitle")}</p>
          <p className="year" aria-live="off">{year}</p>
          <div className="bar" role="progressbar" aria-valuemin={2026} aria-valuemax={2046} aria-valuenow={year} aria-label={t("corridorTitle")}><i style={{ inlineSize: `${p * 100}%` }} /></div>
          <button className="btn ghost" onClick={() => ctl.current?.skip()}>{t("skip")} ⏭</button>
        </>
      ) : (
        <div className="welcome" role="status">
          <h2>{t("welcome2046")}</h2>
          <p>{t("welcomeSub")}</p>
          <button ref={enter} className="btn primary big" onClick={() => go("welcome")}>{t("enterFuture")} →</button>
        </div>
      )}
    </div>
  );
}
