import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useI18n } from "../i18n";

export default function NotFound() {
  const { t } = useI18n();
  useEffect(() => { document.title = `${t("nfTitle")} · ${t("siteName")}`; }, [t]);
  return (
    <div className="wrap notfound">
      <p className="nf-glyph" aria-hidden="true">⧗</p>
      <h1>{t("nfTitle")}</h1>
      <p>{t("nfText")}</p>
      <p className="row center"><Link className="btn" to="/">{t("navHome")}</Link><Link className="btn-ghost" to="/passe">{t("navPast")}</Link><Link className="btn-ghost" to="/futur">{t("navFuture")}</Link></p>
    </div>
  );
}
