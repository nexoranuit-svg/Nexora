import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import type { Theme } from "../App";
import A11yPanel from "./A11yPanel";
import MemoryGauge from "./MemoryGauge";

export default function Header({ theme }: { theme: Theme }) {
  const [a11y, setA11y] = useState(false);
  const [menu, setMenu] = useState(false);
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link to="/" className="brand" aria-label="Humanity — Beyond Time, retour au portail">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-text">
            <strong>Humanity</strong>
            <small>{theme === "past" ? "Chroniques 2006 — 2026" : theme === "admin" ? "Administration" : "Beyond Time · 2046"}</small>
          </span>
        </Link>
        <button className="menu-btn" aria-expanded={menu} aria-controls="main-nav" onClick={() => setMenu((m) => !m)}>
          <span aria-hidden="true">☰</span><span className="sr">Menu</span>
        </button>
        <nav id="main-nav" className={`main-nav ${menu ? "open" : ""}`} aria-label="Navigation principale" onClick={() => setMenu(false)}>
          <NavLink to="/passe">Le Passé</NavLink>
          <NavLink to="/futur">Le Futur</NavLink>
          <NavLink to="/labo">Laboratoire</NavLink>
          <button className="nav-btn" onClick={() => window.dispatchEvent(new CustomEvent("nyx:open"))}>Nyx</button>
          <button className="nav-btn" onClick={() => setA11y(true)} aria-haspopup="dialog">
            <span aria-hidden="true">◐</span> Accessibilité
          </button>
        </nav>
      </div>
      {theme === "future" && <div className="wrap"><MemoryGauge compact /></div>}
      <A11yPanel open={a11y} onClose={() => setA11y(false)} />
    </header>
  );
}
