import { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { PastCard } from "../components/Cards";
import Badge from "../components/Badge";
import Figure from "../components/Figure";
import { DATE_TYPE_LABEL, normalize, pathOf } from "../lib/content";
import { useStore } from "../lib/store";
import "../styles/past.css";

const countriesOf = (s: string) => s.split(/\s*[/,]\s*|\s+et\s+/).map((x) => x.replace(/\(.*\)/, "").trim()).filter(Boolean);

export default function Past() {
  const { content } = useStore();
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const cat = params.get("salle") ?? "all";
  const country = params.get("pays") ?? "all";
  const from = Number(params.get("de") ?? 2006);
  const to = Number(params.get("a") ?? 2026);
  const set = (k: string, v: string | null) => {
    const p = new URLSearchParams(params);
    if (v === null || v === "" || v === "all") p.delete(k); else p.set(k, v);
    setParams(p, { replace: true });
  };

  useEffect(() => { document.title = "Le Passé · Chroniques de l'Humanité 2006–2026"; }, []);

  const past = useMemo(() => (content?.inventions ?? []).filter((i) => i.world === "past").sort((a, b) => a.year - b.year || a.sort - b.sort), [content]);
  const countries = useMemo(() => [...new Set(past.flatMap((p) => countriesOf(p.country)))].sort((a, b) => a.localeCompare(b, "fr")), [past]);
  const cats = content?.categories ?? [];
  const catLabel = (id: string) => cats.find((c) => c.id === id)?.label;

  const list = past.filter((i) =>
    (cat === "all" || i.category_id === cat) &&
    (country === "all" || countriesOf(i.country).includes(country)) &&
    i.year >= Math.min(from, to) && i.year <= Math.max(from, to) &&
    (!q || normalize(`${i.title} ${i.summary} ${i.inventor} ${i.country} ${i.year}`).includes(normalize(q))));
  const years = [...new Set(list.map((i) => i.year))];
  const filtered = q || cat !== "all" || country !== "all" || from !== 2006 || to !== 2026;

  if (!content) return <div className="loading" role="status">Ouverture des archives…</div>;
  const featured = past.filter((p) => p.featured);
  const [lead, ...side] = featured;

  return (
    <div className="past">
      <section className="masthead wrap">
        <p className="mast-top"><span>Édition spéciale</span><span>Archives vérifiées</span><span>2006 — 2026</span></p>
        <h1>Chroniques de l'Humanité</h1>
        <p className="mast-sub">Vingt années de réussites réelles, datées et sourcées · {past.length} réalisations · {cats.length} salles</p>
        <div className="row center">
          <Link to="/futur" className="btn-past">Franchir le portail vers 2046 →</Link>
          <button className="btn-past ghost" onClick={() => window.dispatchEvent(new CustomEvent("nyx:open"))}>Demander à Nyx</button>
        </div>
      </section>

      {lead && !filtered && (
        <section className="wrap front" aria-labelledby="front-title">
          <h2 id="front-title" className="sr">À la une</h2>
          <article className="front-lead">
            <Figure inv={lead} size="hero" caption />
            <div>
              <p className="p-card-meta"><span className="p-year">{lead.year}</span><span className="p-type">{DATE_TYPE_LABEL[lead.date_type]}</span></p>
              <h3><Link to={pathOf(lead)}>{lead.title}</Link></h3>
              <p className="dropcap">{lead.story}</p>
              <Badge world="past" />
            </div>
          </article>
          <div className="front-side">
            {side.map((s) => (
              <article key={s.slug} className="front-brief">
                <p className="p-card-meta"><span className="p-year">{s.year}</span><span>{catLabel(s.category_id)}</span></p>
                <h3><Link to={pathOf(s)}>{s.title}</Link></h3>
                <p>{s.summary}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="wrap archive" aria-labelledby="arch-title">
        <h2 id="arch-title" className="rule-title"><span>Les archives</span></h2>
        <form className="past-filters" role="search" onSubmit={(e) => e.preventDefault()}>
          <label>
            <span>Recherche</span>
            <input type="search" value={q} onChange={(e) => set("q", e.target.value)} placeholder="Invention, personne, pays…" />
          </label>
          <label>
            <span>Salle</span>
            <select value={cat} onChange={(e) => set("salle", e.target.value)}>
              <option value="all">Toutes les salles</option>
              {cats.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </label>
          <label>
            <span>Pays</span>
            <select value={country} onChange={(e) => set("pays", e.target.value)}>
              <option value="all">Tous les pays</option>
              {countries.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <fieldset className="years">
            <legend>Années</legend>
            <label><span className="sr">De</span>
              <select value={from} onChange={(e) => set("de", e.target.value === "2006" ? null : e.target.value)}>
                {Array.from({ length: 21 }, (_, i) => 2006 + i).map((y) => <option key={y}>{y}</option>)}
              </select>
            </label>
            <span aria-hidden="true">→</span>
            <label><span className="sr">À</span>
              <select value={to} onChange={(e) => set("a", e.target.value === "2026" ? null : e.target.value)}>
                {Array.from({ length: 21 }, (_, i) => 2006 + i).map((y) => <option key={y}>{y}</option>)}
              </select>
            </label>
          </fieldset>
          {filtered && <button type="button" className="link-btn" onClick={() => setParams({}, { replace: true })}>Effacer les filtres</button>}
        </form>
        <p className="muted" aria-live="polite">{list.length} réalisation{list.length > 1 ? "s" : ""}</p>

        <nav className="year-strip" aria-label="Aller à une année">
          {years.map((y) => <a key={y} href={`#y${y}`}>{y}</a>)}
        </nav>

        {years.map((y) => (
          <section key={y} id={`y${y}`} className="year-block" aria-labelledby={`yh${y}`}>
            <h3 id={`yh${y}`} className="year-head">{y}</h3>
            <div className="p-grid">
              {list.filter((i) => i.year === y).map((i) => <PastCard key={i.slug} inv={i} catLabel={catLabel(i.category_id)} />)}
            </div>
          </section>
        ))}
        {!list.length && <p>Aucune réalisation ne correspond à ces critères.</p>}
      </section>
    </div>
  );
}
