import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Badge from "../components/Badge";
import { FutureCard, Maturity, PastCard } from "../components/Cards";
import Engage from "../components/Engage";
import Figure from "../components/Figure";
import Hologram from "../components/Hologram";
import { BY_SLUG, FUTURE_ITEMS, PAST, hallOf, pathOf, type Exhibit, type FutureItem, type PastItem, type World } from "../lib/content";
import { useStore } from "../lib/store";
import { useI18n } from "../i18n";
import NotFound from "./NotFound";
import "../styles/past.css";
import "../styles/future.css";

export default function Detail({ world }: { world: World }) {
  const { slug = "" } = useParams();
  const { visit } = useStore();
  const { t, tl } = useI18n();
  const item = BY_SLUG.get(slug);
  const ok = item && item.world === world;

  useEffect(() => {
    if (!ok) return;
    visit(item);
    document.title = `${tl(item.title)} · ${t(world === "past" ? "navPast" : "navFuture")}`;
  }, [item?.slug, tl]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!ok) return <NotFound />;
  return item.world === "past" ? <PastDetail item={item} /> : <FutureDetail item={item} />;
}

/** Previous / next exhibit of the same wing, with ← → keyboard shortcuts (mirrored in Arabic). */
function Stepper({ item, list }: { item: Exhibit; list: Exhibit[] }) {
  const { t, tl, dir } = useI18n();
  const nav = useNavigate();
  const i = list.findIndex((x) => x.slug === item.slug);
  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const tag = (e.target as HTMLElement).tagName;
      if (["INPUT", "TEXTAREA", "SELECT", "CANVAS"].includes(tag) || (e.target as HTMLElement).isContentEditable) return;
      const forward = dir === "rtl" ? "ArrowLeft" : "ArrowRight";
      const back = dir === "rtl" ? "ArrowRight" : "ArrowLeft";
      if (e.key === forward) nav(pathOf(next));
      if (e.key === back) nav(pathOf(prev));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, dir, nav]);
  return (
    <nav className="stepper" aria-label={`${t("prev")} / ${t("next")}`}>
      <Link to={pathOf(prev)} className="step prev" rel="prev">
        <span className="flip" aria-hidden="true">←</span>
        <span><small>{t("prev")}</small><strong>{prev.year} · {tl(prev.title)}</strong></span>
      </Link>
      <span className="step-pos">{t("stepOf", { i: i + 1, n: list.length })}</span>
      <Link to={pathOf(next)} className="step next" rel="next">
        <span><small>{t("next")}</small><strong>{next.year} · {tl(next.title)}</strong></span>
        <span className="flip" aria-hidden="true">→</span>
      </Link>
    </nav>
  );
}

function PastDetail({ item }: { item: PastItem }) {
  const { t, tl } = useI18n();
  const hall = hallOf(item.hall);
  const futures = FUTURE_ITEMS.filter((f) => f.roots.includes(item.slug));
  const similar = PAST.filter((p) => p.hall === item.hall && p.slug !== item.slug).slice(0, 3);
  const steps: [string, string][] = [[t("secContext"), tl(item.context)], [t("secHow"), tl(item.how)], [t("secImpact"), tl(item.contribution)]];
  return (
    <article className="past detail-past" key={item.slug}>
      <div className="wrap">
        <nav className="crumbs" aria-label={t("crumbs")}>
          <Link to="/passe">{t("navPast")}</Link> <span aria-hidden="true">/</span> <Link to={`/passe?salle=${hall.id}`}>{tl(hall.name)}</Link> <span aria-hidden="true">/</span> <span aria-current="page">{tl(item.title)}</span>
        </nav>
        <header className="d-hero">
          <Figure item={item} size="hero" caption />
          <div className="d-head">
            <p className="d-hall"><span aria-hidden="true">{hall.icon}</span> {tl(hall.name)}</p>
            <p className="d-year" aria-hidden="true">{item.year}</p>
            <h1>{tl(item.title)}</h1>
            <p className="d-date">{tl(item.date)}</p>
            <p className="d-by">{tl(item.by)}</p>
            <Badge world="past" />
          </div>
        </header>

        <ol className="story">
          {steps.map(([h, body], i) => (
            <li key={h} className="story-step" style={{ animationDelay: `${i * 120}ms` }}>
              <span className="story-n" aria-hidden="true">0{i + 1}</span>
              <h2>{h}</h2>
              <p>{body}</p>
            </li>
          ))}
        </ol>

        <div className="d-layout">
          <div className="d-main">
            <dl className="facts">
              <div><dt>{t("factYear")}</dt><dd>{item.year}</dd></div>
              <div><dt>{t("factDate")}</dt><dd>{tl(item.date)}</dd></div>
              <div><dt>{t("factBy")}</dt><dd>{tl(item.by)}</dd></div>
              <div><dt>{t("factHall")}</dt><dd>{tl(hall.name)}</dd></div>
            </dl>
            <Engage item={item} />
          </div>
          <aside className="d-side">
            <section className="sources">
              <h2>{t("sources")}</h2>
              <ol>{item.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer" lang="en">{s.label}</a> <span className="sr">{t("newTab")}</span></li>)}</ol>
            </section>
            {futures.length > 0 && (
              <section className="bridge">
                <h2>✦ {t("tomorrow")}</h2>
                <p>{t("tomorrowLead")}</p>
                <ul>{futures.map((f) => <li key={f.slug}><Link to={pathOf(f)}>{f.icon} {tl(f.title)} ({f.year})</Link></li>)}</ul>
              </section>
            )}
          </aside>
        </div>

        <Stepper item={item} list={PAST} />
        <p className="muted keys-hint">{t("keysHint")}</p>

        {similar.length > 0 && (
          <section className="related">
            <h2 className="rule-title"><span>{t("sameHall")}</span></h2>
            <div className="p-grid">{similar.map((s) => <PastCard key={s.slug} item={s} showHall={false} />)}</div>
          </section>
        )}
      </div>
    </article>
  );
}

function FutureDetail({ item }: { item: FutureItem }) {
  const { t, tl } = useI18n();
  const hall = hallOf(item.hall);
  const roots = item.roots.map((r) => BY_SLUG.get(r)).filter((r): r is PastItem => r?.world === "past");
  const similar = FUTURE_ITEMS.filter((i) => i.hall === item.hall && i.slug !== item.slug).slice(0, 3);
  return (
    <article className="future detail-future" key={item.slug}>
      <div className="wrap">
        <nav className="crumbs" aria-label={t("crumbs")}>
          <Link to="/futur">{t("navFuture")}</Link> <span aria-hidden="true">/</span> <Link to={`/futur?galerie=${hall.id}`}>{tl(hall.name)}</Link> <span aria-hidden="true">/</span> <span aria-current="page">{tl(item.title)}</span>
        </nav>
        <div className="fd-hero">
          <Hologram model={item.model} icon={item.icon} label={tl(item.title)} size="lg" />
          <header className="fd-head">
            <Badge world="future" />
            <p className="f-card-meta"><span className="year">{item.year}</span><span>{tl(hall.name)}</span></p>
            <h1>{tl(item.title)}</h1>
            <p className="lead">{t("conceptFor", { y: item.year })}</p>
            <p className="disclaimer" role="note"><strong>{t("discStrong")}</strong> {t("discText")}</p>
            <div className="fd-maturity"><small>{t("maturityTitle")}</small><Maturity level={item.maturity} /></div>
          </header>
        </div>
        <div className="fd-grid">
          <section className="glass"><h2><span aria-hidden="true">⚠</span> {t("secProblem")}</h2><p>{tl(item.problem)}</p></section>
          <section className="glass"><h2><span aria-hidden="true">⚙</span> {t("secPrinciple")}</h2><p>{tl(item.principle)}</p></section>
          <section className="glass wide real"><h2><span aria-hidden="true">✓</span> {t("secFoundations")}</h2><p>{tl(item.foundations)}</p></section>
          <section className="glass ok"><h2><span aria-hidden="true">＋</span> {t("secBenefits")}</h2><p>{tl(item.benefits)}</p></section>
          <section className="glass warn"><h2><span aria-hidden="true">－</span> {t("secLimits")}</h2><p>{tl(item.limits)}</p></section>
        </div>
        <div className="fd-bottom">
          <Engage item={item} />
          {roots.length > 0 && (
            <section className="glass bridge">
              <h2>{t("roots")}</h2>
              <ul>{roots.map((r) => <li key={r.slug}><Link to={pathOf(r)}>✓ {tl(r.title)} ({r.year})</Link></li>)}</ul>
            </section>
          )}
        </div>
        <Stepper item={item} list={FUTURE_ITEMS} />
        <p className="muted keys-hint">{t("keysHint")}</p>
        {similar.length > 0 && (
          <section className="related">
            <h2 className="f-h2">{t("similar")}</h2>
            <div className="f-grid">{similar.map((s) => <FutureCard key={s.slug} item={s} showHall={false} />)}</div>
          </section>
        )}
      </div>
    </article>
  );
}
