import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Badge from "../components/Badge";
import { FutureCard, Maturity, PastCard } from "../components/Cards";
import Engage from "../components/Engage";
import Figure from "../components/Figure";
import Hologram from "../components/Hologram";
import { DATE_TYPE_LABEL, pathOf, type Invention, type World } from "../lib/content";
import { useStore } from "../lib/store";
import NotFound from "./NotFound";
import "../styles/past.css";
import "../styles/future.css";

export default function Detail({ world }: { world: World }) {
  const { slug = "" } = useParams();
  const { content, bySlug, visit } = useStore();
  const inv = bySlug.get(slug);

  useEffect(() => {
    if (inv && inv.world === world) {
      visit(inv);
      document.title = `${inv.title} · ${world === "past" ? "Le Passé" : "Le Futur"}`;
    }
  }, [inv?.slug]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!content) return <div className="loading" role="status">Chargement de la fiche…</div>;
  if (!inv || inv.world !== world) return <NotFound />;

  const cat = content.categories.find((c) => c.id === inv.category_id);
  const similar = content.inventions.filter((i) => i.world === world && i.slug !== inv.slug && i.category_id === inv.category_id).slice(0, 3);
  return world === "past" ? <PastDetail inv={inv} cat={cat?.label} similar={similar} futures={content.inventions.filter((f) => f.related_slug === inv.slug)} />
    : <FutureDetail inv={inv} cat={cat?.label} similar={similar} root={inv.related_slug ? bySlug.get(inv.related_slug) : undefined} />;
}

function PastDetail({ inv, cat, similar, futures }: { inv: Invention; cat?: string; similar: Invention[]; futures: Invention[] }) {
  return (
    <article className="past detail-past">
      <div className="wrap">
        <nav className="crumbs" aria-label="Fil d'Ariane"><Link to="/passe">Le Passé</Link> › <Link to={`/passe?salle=${inv.category_id}`}>{cat}</Link> › <span aria-current="page">{inv.title}</span></nav>
        <header className="d-head">
          <p className="mast-top"><span>{cat}</span><span>{inv.country}</span><span>{inv.year}</span></p>
          <h1>{inv.title}</h1>
          <p className="d-standfirst">{inv.summary}</p>
          <Badge world="past" />
        </header>
        <div className="d-layout">
          <div className="d-main">
            <Figure inv={inv} size="hero" caption />
            <section><h2>L'histoire</h2><p className="dropcap">{inv.story}</p></section>
            <section><h2>Comment ça marche</h2><p>{inv.how_it_works}</p></section>
            <section><h2>Le problème résolu</h2><p>{inv.problem}</p></section>
            {inv.impact && <section><h2>L'impact</h2><p>{inv.impact}</p></section>}
          </div>
          <aside className="d-side">
            <dl className="facts">
              <dt>Date</dt><dd>{inv.date_label}</dd>
              <dt>Nature de la date</dt><dd>{DATE_TYPE_LABEL[inv.date_type]}</dd>
              <dt>Auteurs</dt><dd>{inv.inventor}</dd>
              <dt>Pays</dt><dd>{inv.country}</dd>
              <dt>Salle</dt><dd>{cat}</dd>
            </dl>
            <Engage inv={inv} />
            <section className="sources">
              <h2>Sources</h2>
              <ol>{inv.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>)}</ol>
            </section>
            {futures.length > 0 && (
              <section className="bridge">
                <h2>Et demain ?</h2>
                <p>Cette réussite a inspiré {futures.length > 1 ? "des concepts" : "un concept"} de l'aile du futur (imaginé, non réel) :</p>
                <ul>{futures.map((f) => <li key={f.slug}><Link to={pathOf(f)}>✦ {f.title} ({f.year})</Link></li>)}</ul>
              </section>
            )}
          </aside>
        </div>
        {similar.length > 0 && (
          <section className="related">
            <h2 className="rule-title"><span>Dans la même salle</span></h2>
            <div className="p-grid">{similar.map((s) => <PastCard key={s.slug} inv={s} />)}</div>
          </section>
        )}
      </div>
    </article>
  );
}

function FutureDetail({ inv, cat, similar, root }: { inv: Invention; cat?: string; similar: Invention[]; root?: Invention }) {
  return (
    <article className="future detail-future">
      <div className="wrap">
        <nav className="crumbs" aria-label="Fil d'Ariane"><Link to="/futur">Le Futur</Link> › <span>{cat}</span> › <span aria-current="page">{inv.title}</span></nav>
        <div className="fd-hero">
          <Hologram model={inv.model} icon={inv.icon} label={inv.title} size="lg" />
          <header className="fd-head">
            <Badge world="future" />
            <p className="f-card-meta"><span className="year">{inv.year}</span><span>{cat}</span><span>{inv.country}</span></p>
            <h1>{inv.title}</h1>
            <p className="lead">{inv.summary}</p>
            <p className="disclaimer" role="note"><strong>Concept imaginé.</strong> Cette invention n'existe pas : elle est extrapolée à partir de réalisations réelles pour faire réfléchir à l'avenir.</p>
            <Maturity level={inv.maturity} />
          </header>
        </div>
        <div className="fd-grid">
          <section className="glass"><h2>Le problème</h2><p>{inv.problem}</p></section>
          <section className="glass"><h2>Comment ça marcherait</h2><p>{inv.how_it_works}</p></section>
          <section className="glass ok"><h2>Bénéfices</h2><p>{inv.benefits}</p></section>
          <section className="glass warn"><h2>Risques</h2><p>{inv.risks}</p></section>
          <section className="glass wide"><h2>Son histoire imaginée</h2><p>{inv.story}</p><p className="muted">Porteurs imaginés : {inv.inventor}</p></section>
        </div>
        <div className="fd-bottom">
          <Engage inv={inv} />
          {root && (
            <section className="glass bridge">
              <h2>Inspiré d'une réussite réelle</h2>
              <p><Link to={pathOf(root)}>✓ {root.title} ({root.year})</Link> : {root.summary}</p>
              <p className="muted">Les sources de cette base réelle sont sur sa fiche dans l'aile du Passé.</p>
            </section>
          )}
        </div>
        {similar.length > 0 && (
          <section className="related">
            <h2 className="f-h2">Concepts similaires</h2>
            <div className="f-grid">{similar.map((s) => <FutureCard key={s.slug} inv={s} />)}</div>
          </section>
        )}
        <p className="row"><Link to="/futur" className="btn-ghost">← Toutes les salles du futur</Link><Link to="/passe" className="btn-ghost">⟲ Retour en 2026</Link></p>
      </div>
    </article>
  );
}
