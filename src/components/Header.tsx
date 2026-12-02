import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import type { Theme } from "../App";
import { useI18n } from "../i18n";
import A11yPanel from "./A11yPanel";
import LangSwitch from "./LangSwitch";
import MemoryGauge from "./MemoryGauge";

export default function Header({ theme }: { theme: Theme }) {
  const { t } = useI18n();
  const [a11y, setA11y] = useState(false);
  const [menu, setMenu] = useState(false);
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link to="/" className="brand" aria-label={`${t("siteName")}, ${t("backHome")}`}>
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-text">
            <strong>{t("siteName")}</strong>
            <small>{theme === "past" ? t("subPast") : theme === "admin" ? t("subAdmin") : t("subFuture")}</small>
          </span>
        </Link>
        <button className="menu-btn" aria-expanded={menu} aria-controls="main-nav" onClick={() => setMenu((m) => !m)}>
          <span aria-hidden="true">☰</span><span className="sr">{t("menu")}</span>
        </button>
        <nav id="main-nav" className={`main-nav ${menu ? "open" : ""}`} aria-label={t("navMain")} onClick={() => setMenu(false)}>
          <NavLink to="/passe">{t("navPast")}</NavLink>
          <NavLink to="/futur">{t("navFuture")}</NavLink>
          <Link to="/#machine">{t("navMachine")}</Link>
          <NavLink to="/labo">{t("navLab")}</NavLink>
          <button className="nav-btn" onClick={() => setA11y(true)} aria-haspopup="dialog">
            <span aria-hidden="true">◐</span> {t("navA11y")}
          </button>
        </nav>
        <LangSwitch />
      </div>
      {theme === "future" && <div className="wrap"><MemoryGauge compact /></div>}
      <A11yPanel open={a11y} onClose={() => setA11y(false)} />
    </header>
  );
}
