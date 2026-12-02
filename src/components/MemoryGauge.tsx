import { useStore } from "../lib/store";

export default function MemoryGauge({ compact = false }: { compact?: boolean }) {
  const { progress, prefs } = useStore();
  const m = Math.round(progress.memory);
  const state = m > 70 ? "stable" : m > 35 ? "instable" : "critique";
  return (
    <div className={`memory memory-${state} ${compact ? "compact" : ""}`}>
      <span className="memory-label" id="mem-label">Mémoire du futur</span>
      <div className="memory-bar" role="meter" aria-labelledby="mem-label" aria-valuemin={0} aria-valuemax={100} aria-valuenow={m} aria-valuetext={`${m} %, ${state}`}>
        <span style={{ width: `${m}%` }} />
      </div>
      <span className="memory-value">{m} %</span>
      {!compact && (
        <p className="memory-hint">
          {prefs.nofade
            ? "Effet de brouillage désactivé (préférences d'accessibilité)."
            : m > 70
              ? "Le futur est net. Il s'efface doucement avec le temps."
              : "Le futur se brouille ! Visitez des inventions, relevez un défi ou suivez la visite de Nyx pour le restaurer."}
        </p>
      )}
    </div>
  );
}
