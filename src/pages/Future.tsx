import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FutureCard, Maturity } from "../components/Cards";
import Badge from "../components/Badge";
import Hologram from "../components/Hologram";
import MemoryGauge from "../components/MemoryGauge";
import Quiz from "../components/Quiz";
import { normalize, pathOf, type Invention } from "../lib/content";
import { useStore } from "../lib/store";
import "../styles/future.css";

function Clock2046() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(id); }, []);
  const d = new Date(now); d.setFullYear(2046);
  return (
    <p className="clock" aria-label={`Date du musée : ${d.toLocaleDateString("fr-FR", { dateStyle: "full" })}`}>
      <span className="clock-year">2046</span>
      <span className="clock-rest">{d.toLocaleDateString("fr-FR", { day: "2-digit", month: "long" })} · {d.toLocaleTimeString("fr-FR")}</span>
    </p>
  );
}

export default function Future() {
  const { content, progress } = useStore();
  const [spot, setSpot] = useState(0);
  const [hall, setHall] = useState<string>("all");
  const [q, setQ] = useState("");
  const [hover, setHover] = useState<string | null>(null);

  useEffect(() => { document.title = "Le Futur · Humanity — Beyond Time"; }, []);

  const futures = useMemo(() => (content?.inventions ?? []).filter((i) => i.world === "future").sort((a, b) => a.year - b.year), [content]);
  const featured = futures.filter((i) => i.featured);
  const cats = content?.categories ?? [];
  const catLabel = (id: string) => cats.find((c) => c.id === id)?.label;
  const list = futures.filter((i) => (hall === "all" || i.category_id === hall) && (!q || normalize(`${i.title} ${i.summary} ${i.country}`).includes(normalize(q))));
  const years = useMemo(() => [...new Set(futures.map((f) => f.year))].sort((a, b) => a - b), [futures]);
  const visitedCount = futures.filter((f) => progress.visited.includes(f.slug)).length;

  if (!content) return <div className="loading" role="status">Ouverture du futur…</div>;
  const s: Invention | undefined = featured[spot];

  const goHall = (id: string) => {
    setHall(id);
    document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
  };

  // Map layout: halls on an elliptical ring around the central atrium.
  const halls = cats.map((c, i) => {
    const a = (i / cats.length) * Math.PI * 2 - Math.PI / 2;
    return { ...c, x: 400 + Math.cos(a) * 290, y: 250 + Math.sin(a) * 175, n: futures.filter((f) => f.category_id === c.id).length };
  });

  return (
    <div className="future">
      <section className="f-hero wrap" aria-labelledby="f-title">
        <div className="f-hero-text">
          <p className="kicker">Musée des réussites de l'Humanité · Aile du Futur</p>
          <h1 id="f-title" className="glitch" data-text="Welcome to the future">Welcome to the future</h1>
          <Clock2046 />
          <p className="lead">Vous êtes en 2046. Tout ce que vous voyez dans cette aile est un <strong>concept imaginé</strong> à partir de vraies avancées de 2006–2026. Rien ici n'existe aujourd'hui.</p>
          <div className="row">
            <button className="btn" onClick={() => window.dispatchEvent(new CustomEvent("nyx:tour"))}>Visite guidée avec Nyx</button>
            <Link className="btn-ghost" to="/passe">⟲ Retour en 2026</Link>
          </div>
        </div>
        <div className="f-hero-side glass">
          <MemoryGauge />
          <p className="muted">{visitedCount} / {futures.length} inventions visitées · {progress.challenges} défis réussis{progress.tour_done ? " · visite terminée ✓" : ""}</p>
        </div>
      </section>

      {s && (
        <section className="wrap f-spot" aria-labelledby="spot-title">
          <h2 id="spot-title" className="f-h2">Inventions vedettes</h2>
          <div className="f-spot-grid glass">
            <Hologram key={s.slug} model={s.model} icon={s.icon} label={s.title} size="lg" />
            <div className="f-spot-text">
              <Badge world="future" />
              <p className="f-card-meta"><span className="year">{s.year}</span><span>{catLabel(s.category_id)}</span></p>
              <h3>{s.title}</h3>
              <p>{s.summary}</p>
              <Maturity level={s.maturity} />
              <Link className="btn" to={pathOf(s)}>Explorer l'invention →</Link>
            </div>
          </div>
          <div className="f-spot-tabs" role="tablist" aria-label="Choisir une invention vedette">
            {featured.map((f, i) => (
              <button key={f.slug} role="tab" aria-selected={i === spot} className={`chip ${i === spot ? "on" : ""}`} onClick={() => setSpot(i)}>
                <span aria-hidden="true">{f.icon}</span> {f.title.split(",")[0]}
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="wrap" aria-labelledby="map-title">
        <h2 id="map-title" className="f-h2">Plan holographique du musée</h2>
        <p className="muted">Choisissez une salle pour afficher ses inventions. Clavier : Tab puis Entrée.</p>
        <div className="f-map glass">
          <svg viewBox="0 0 800 500" role="group" aria-label="Plan interactif des salles du futur">
            <defs>
              <radialGradient id="atrium"><stop offset="0" stopColor="#7df9ff" stopOpacity=".55" /><stop offset="1" stopColor="#6d4dff" stopOpacity="0" /></radialGradient>
            </defs>
            <ellipse cx="400" cy="250" rx="290" ry="175" className="map-orbit" />
            <ellipse cx="400" cy="250" rx="200" ry="115" className="map-orbit dim" />
            {halls.map((h) => <line key={h.id} x1="400" y1="250" x2={h.x} y2={h.y} className={`map-link ${hover === h.id || hall === h.id ? "on" : ""}`} />)}
            <circle cx="400" cy="250" r="70" fill="url(#atrium)" />
            <g className="map-node atrium" tabIndex={0} role="button" aria-label="Atrium : parler à Nyx"
              onClick={() => window.dispatchEvent(new CustomEvent("nyx:open"))}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), window.dispatchEvent(new CustomEvent("nyx:open")))}>
              <circle cx="400" cy="250" r="34" />
              <text x="400" y="246" textAnchor="middle">Atrium</text>
              <text x="400" y="263" textAnchor="middle" className="small">Nyx</text>
            </g>
            {halls.map((h) => (
              <g key={h.id} className={`map-node ${hall === h.id ? "on" : ""}`} tabIndex={0} role="button" aria-pressed={hall === h.id}
                aria-label={`Salle ${h.label} : ${h.n} invention${h.n > 1 ? "s" : ""}`}
                onMouseEnter={() => setHover(h.id)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(h.id)} onBlur={() => setHover(null)}
                onClick={() => goHall(h.id)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), goHall(h.id))}>
                <circle cx={h.x} cy={h.y} r={30 + h.n * 2} />
                <text x={h.x} y={h.y + 6} textAnchor="middle" className="emoji">{h.icon}</text>
                <text x={h.x} y={h.y + 50 + h.n * 2} textAnchor="middle" className="small">{h.label}</text>
              </g>
            ))}
          </svg>
          <aside className="f-map-info" aria-live="polite">
            {(() => {
              const h = halls.find((x) => x.id === (hover ?? hall));
              if (!h) return <p>Survolez ou sélectionnez une salle. Au centre, l'Atrium vous met en relation avec Nyx.</p>;
              return (<><h3>{h.icon} {h.label}</h3><p>{h.description}</p><p className="muted">{h.n} concept{h.n > 1 ? "s" : ""} dans cette salle</p></>);
            })()}
            <div className="row">
              <Link to="/passe" className="chip">🏛 Aile du Passé</Link>
              <Link to="/labo" className="chip">🧪 Laboratoire</Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="wrap" aria-labelledby="tl-title">
        <h2 id="tl-title" className="f-h2">Chronologie 2027 — 2046</h2>
        <ol className="f-timeline">
          {years.map((y) => (
            <li key={y}>
              <span className="tl-year">{y}</span>
              {futures.filter((f) => f.year === y).map((f) => (
                <Link key={f.slug} to={pathOf(f)} className={progress.visited.includes(f.slug) ? "seen" : ""}>{f.icon} {f.title}</Link>
              ))}
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap" id="collection" aria-labelledby="col-title">
        <h2 id="col-title" className="f-h2">Les salles du futur</h2>
        <div className="f-filters">
          <div className="chips" role="group" aria-label="Filtrer par salle">
            <button className={`chip ${hall === "all" ? "on" : ""}`} aria-pressed={hall === "all"} onClick={() => setHall("all")}>Toutes</button>
            {cats.map((c) => (
              <button key={c.id} className={`chip ${hall === c.id ? "on" : ""}`} aria-pressed={hall === c.id} onClick={() => setHall(c.id)}>
                <span aria-hidden="true">{c.icon}</span> {c.label}
              </button>
            ))}
          </div>
          <label className="search">
            <span className="sr">Rechercher une invention du futur</span>
            <input type="search" placeholder="Rechercher…" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
        </div>
        <p className="muted" aria-live="polite">{list.length} concept{list.length > 1 ? "s" : ""}</p>
        <div className="f-grid">
          {list.map((i) => <FutureCard key={i.slug} inv={i} catLabel={catLabel(i.category_id)} />)}
        </div>
        {!list.length && <p>Aucune invention ne correspond. <button className="link-btn" onClick={() => { setHall("all"); setQ(""); }}>Réinitialiser</button></p>}
      </section>

      <section className="wrap" aria-labelledby="quiz-title">
        <h2 id="quiz-title" className="f-h2">Défi temporel : passé ou futur ?</h2>
        <p className="muted">Chaque bonne réponse restaure 5 % de mémoire du futur.</p>
        <div className="glass"><Quiz items={content.inventions} /></div>
      </section>

      <section className="wrap f-cta glass">
        <h2>Et vous, qu'inventeriez-vous ?</h2>
        <p>Proposez votre idée au laboratoire. Après modération, elle rejoindra le musée.</p>
        <Link className="btn" to="/labo">Ouvrir le laboratoire</Link>
      </section>
    </div>
  );
}
