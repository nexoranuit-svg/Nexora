import { Link } from "react-router-dom";
import { DATE_TYPE_LABEL, MATURITY_LABEL, pathOf, type Invention } from "../lib/content";
import Badge from "./Badge";
import Figure from "./Figure";

export function Maturity({ level }: { level: number | null }) {
  if (!level) return null;
  return (
    <div className="maturity" role="img" aria-label={`Maturité ${level} sur 5 : ${MATURITY_LABEL[level]}`}>
      {[1, 2, 3, 4, 5].map((n) => <span key={n} className={n <= level ? "on" : ""} />)}
      <small>{MATURITY_LABEL[level]}</small>
    </div>
  );
}

export function FutureCard({ inv, catLabel }: { inv: Invention; catLabel?: string }) {
  return (
    <article className="f-card">
      <div className="f-card-icon" aria-hidden="true"><span>{inv.icon}</span></div>
      <p className="f-card-meta"><span className="year">{inv.year}</span>{catLabel && <span>{catLabel}</span>}</p>
      <h3><Link to={pathOf(inv)} className="stretched">{inv.title}</Link></h3>
      <p>{inv.summary}</p>
      <Maturity level={inv.maturity} />
      <Badge world="future" />
    </article>
  );
}

export function PastCard({ inv, catLabel }: { inv: Invention; catLabel?: string }) {
  return (
    <article className="p-card">
      <Figure inv={inv} />
      <div className="p-card-body">
        <p className="p-card-meta">
          <span className="p-year">{inv.year}</span>
          <span className="p-type">{DATE_TYPE_LABEL[inv.date_type]}</span>
          {catLabel && <span>{catLabel}</span>}
        </p>
        <h3><Link to={pathOf(inv)} className="stretched">{inv.title}</Link></h3>
        <p>{inv.summary}</p>
        <p className="p-card-foot"><span>{inv.country}</span></p>
        <Badge world="past" />
      </div>
    </article>
  );
}
