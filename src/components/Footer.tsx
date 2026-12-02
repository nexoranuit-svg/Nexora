import { Link } from "react-router-dom";
import type { Theme } from "../App";
import { useI18n } from "../i18n";

export default function Footer({ theme }: { theme: Theme }) {
  const { t } = useI18n();
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-brand">{t("siteName")}</p>
          <p className="muted">{t("siteTag")}</p>
        </div>
        <p>{theme === "past" ? t("footPast") : t("footFuture")}</p>
        <nav aria-label="footer">
          <Link to="/">{t("navHome")}</Link>
          <Link to="/passe">{t("navPast")}</Link>
          <Link to="/futur">{t("navFuture")}</Link>
          <Link to="/labo">{t("navLab")}</Link>
        </nav>
        <p className="muted small">{t("footImages")}</p>
      </div>
    </footer>
  );
}
