import { Link } from "react-router-dom";
import type { Theme } from "../App";

export default function Footer({ theme }: { theme: Theme }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <p>
          {theme === "past"
            ? "Les réalisations de l'aile « Passé » sont réelles et sourcées. Les dates distinguent invention, découverte, lancement et autorisation."
            : "Les inventions de l'aile « Futur » sont des concepts imaginés : elles n'existent pas (encore)."}
        </p>
        <nav aria-label="Pied de page">
          <Link to="/">Portail temporel</Link>
          <Link to="/passe">Le Passé</Link>
          <Link to="/futur">Le Futur</Link>
          <Link to="/labo">Laboratoire</Link>
        </nav>
        <p className="muted">Images : Wikimedia Commons (licences libres, crédit sur chaque fiche) ou illustrations du musée.</p>
      </div>
    </footer>
  );
}
