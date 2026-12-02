import { useStore } from "../lib/store";
import { useI18n } from "../i18n";

export default function MemoryGauge({ compact = false }: { compact?: boolean }) {
  const { progress, prefs } = useStore();
  const { t } = useI18n();
  const m = Math.round(progress.memory);
  const state = m > 70 ? "stable" : m > 35 ? "unstable" : "critical";
  const label = t(state === "stable" ? "memStable" : state === "unstable" ? "memUnstable" : "memCritical");
  const id = compact ? "mem-label-c" : "mem-label";
  return (
    <div className={`memory memory-${state} ${compact ? "compact" : ""}`}>
      <span className="memory-label" id={id}>{t("memLabel")}</span>
      <div className="memory-bar" role="meter" aria-labelledby={id} aria-valuemin={0} aria-valuemax={100} aria-valuenow={m} aria-valuetext={`${m} %, ${label}`}>
        <span style={{ inlineSize: `${m}%` }} />
      </div>
      <span className="memory-value">{m} %</span>
      {!compact && <p className="memory-hint">{prefs.nofade ? t("memHintOff") : m > 70 ? t("memHintOk") : t("memHintLow")}</p>}
    </div>
  );
}
