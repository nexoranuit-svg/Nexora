import type { World } from "../lib/content";
import { useI18n } from "../i18n";

export default function Badge({ world }: { world: World }) {
  const { t } = useI18n();
  return world === "past" ? (
    <span className="badge badge-verified" title={t("badgeRealTitle")}><span aria-hidden="true">✓</span> {t("badgeReal")}</span>
  ) : (
    <span className="badge badge-concept" title={t("badgeConceptTitle")}><span aria-hidden="true">✦</span> {t("badgeConcept")}</span>
  );
}
