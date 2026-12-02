import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FutureCard, Maturity } from "../components/Cards";
import Badge from "../components/Badge";
import Hologram from "../components/Hologram";
import MemoryGauge from "../components/MemoryGauge";
import Quiz from "../components/Quiz";
import { FUTURE_ITEMS, hallOf, hallsOf, haystack, normalize, pathOf, teaser } from "../lib/content";
import { useStore } from "../lib/store";
import { useI18n } from "../i18n";
import "../styles/future.css";

function Clock2046() {
  const { t, locale } = useI18n();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(id); }, []);
  const d = new Date(now); d.setFullYear(2046);
  const nu = locale === "ar" ? "-u-nu-latn" : "";
  return (
    <p className="clock" aria-label={t("clockAria", { d: d.toLocaleDateString(locale + nu, { dateStyle: "full" }) })}>
      <span className="clock-year">2046</span>
      <span className="clock-rest">{d.toLocaleDateString(locale + nu, { day: "2-digit", month: "long" })} · {d.toLocaleTimeString(locale + nu)}</span>
    </p>
  );
}

export default function Future() {
  const { t, tl } = useI18n();
  const { progress, favorites } = useStore();
  const [params, setParams] = useSearchParams();
  const gallery = params.get("galerie") ?? "all";
  const favOnly = params.get("fav") === "1";
  const [q, setQ] = useState("");
  const set = (k: string, v: string | null) => {
    const p = new URLSearchParams(params);
    if (!v || v === "all") p.delete(k); else p.set(k, v);
    setParams(p, { replace: true });
  };

  useEffect(() => { document.title = `${t("futTitle")} · ${t("siteName")}`; }, [t]);

  const galleries = hallsOf("future");
  // One highlight per gallery: the most mature scenario.
  const featured = useMemo(() => galleries.map((g) => FUTURE_ITEMS.filter((f) => f.hall === g.id).sort((a, b) => b.maturity - a.maturity)[0]).filter(Boolean), [galleries]);
  const [spot, setSpot] = useState(0);
  const s = featured[spot];
  const list = useMemo(() => {
    const nq = normalize(q.trim());
    return FUTURE_ITEMS.filter((i) => (gallery === "all" || i.hall === gallery) && (!favOnly || favorites.has(i.slug)) && (!nq || haystack(i).includes(nq)));
  }, [q, gallery, favOnly, favorites]);
  const years = useMemo(() => [...new Set(FUTURE_ITEMS.map((f) => f.year))].sort((a, b) => a - b), []);
  const visitedCount = FUTURE_ITEMS.filter((f) => progress.visited.includes(f.slug)).length;
  const current = gallery === "all" ? null : hallOf(gallery);

  return (
    <div className="future">
      <section className="f-hero wrap" aria-labelledby="f-title">
        <div className="f-hero-text">
          <p className="kicker">{t("futKicker")}</p>
          <h1 id="f-title" className="glitch" data-text={t("futTitle")}>{t("futTitle")}</h1>
          <Clock2046 />
          <p className="lead">{t("futLead")}</p>
          <div className="row">
            <a className="btn" href="#collection">{t("galleries")}</a>
            <Link className="btn-ghost" to="/passe">⟲ {t("futBack")}</Link>
          </div>
        </div>
        <div className="f-hero-side glass">
          <MemoryGauge />
          <p className="muted">{t("visited", { a: visitedCount, b: FUTURE_ITEMS.length })} · {t("challenges", { n: progress.challenges })}</p>
        </div>
      </section>

      {s && (
        <section className="wrap f-spot" aria-labelledby="spot-title">
          <h2 id="spot-title" className="f-h2">{t("spotlight")}</h2>
          <div className="f-spot-grid glass">
            <Hologram key={s.slug} model={s.model} icon={s.icon} label={tl(s.title)} size="lg" />
            <div className="f-spot-text" key={`t-${s.slug}`}>
              <Badge world="future" />
              <p className="f-card-meta"><span className="year">{s.year}</span><span>{tl(hallOf(s.hall).name)}</span></p>
              <h3>{tl(s.title)}</h3>
              <p>{tl(s.principle)}</p>
              <Maturity level={s.maturity} />
              <Link className="btn" to={pathOf(s)}>{t("explore")} <span className="flip" aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className="f-spot-tabs" role="group" aria-label={t("spotlightPick")}>
            {featured.map((f, i) => (
              <button key={f.slug} aria-pressed={i === spot} className={`chip ${i === spot ? "on" : ""}`} onClick={() => setSpot(i)}>
                <span aria-hidden="true">{f.icon}</span> {tl(f.title)}
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="wrap" id="collection" aria-labelledby="col-title">
        <h2 id="col-title" className="f-h2">{t("galleries")}</h2>
        <div className="g-tiles" role="group" aria-label={t("galleries")}>
          <button className={`g-tile ${gallery === "all" ? "on" : ""}`} aria-pressed={gallery === "all"} onClick={() => set("galerie", null)}>
            <span aria-hidden="true">✦</span><strong>{t("allHalls")}</strong><small>{t("hallCount", { n: FUTURE_ITEMS.length })}</small>
          </button>
          {galleries.map((g) => (
            <button key={g.id} className={`g-tile ${gallery === g.id ? "on" : ""}`} aria-pressed={gallery === g.id} onClick={() => set("galerie", g.id)}>
              <span aria-hidden="true">{g.icon}</span><strong>{tl(g.name)}</strong>
              <small>{t("hallCount", { n: FUTURE_ITEMS.filter((f) => f.hall === g.id).length })}</small>
            </button>
          ))}
        </div>
        {current && (
          <div className="hall-intro glass" key={current.id}>
            <p>{tl(current.intro)}</p>
            <Link to={`/passe?salle=${current.twin}`} className="chip">✓ {t("twinToPast")} · {tl(hallOf(current.twin).name)}</Link>
          </div>
        )}
        <div className="f-filters">
          <label className="search">
            <span className="sr">{t("search")}</span>
            <span aria-hidden="true" className="search-ico">⌕</span>
            <input type="search" placeholder={t("searchPh")} value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          <button type="button" className={`chip ${favOnly ? "on" : ""}`} aria-pressed={favOnly} onClick={() => set("fav", favOnly ? null : "1")}>♥ {t("favOnly")}</button>
        </div>
        <p className="muted" aria-live="polite">{t("results", { n: list.length })}</p>
        <div className="f-grid">{list.map((i) => <FutureCard key={i.slug} item={i} showHall={gallery === "all"} />)}</div>
        {!list.length && <p>{t("noResults")} <button className="link-btn" onClick={() => { setQ(""); setParams({}, { replace: true }); }}>{t("reset")}</button></p>}
      </section>

      <section className="wrap" aria-labelledby="tl-title">
        <h2 id="tl-title" className="f-h2">{t("timeline2046")}</h2>
        <ol className="f-timeline">
          {years.map((y) => (
            <li key={y}>
              <span className="tl-year">{y}</span>
              {FUTURE_ITEMS.filter((f) => f.year === y).map((f) => (
                <Link key={f.slug} to={pathOf(f)} className={progress.visited.includes(f.slug) ? "seen" : ""} title={tl(teaser(f))}>{f.icon} {tl(f.title)}</Link>
              ))}
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap" aria-labelledby="quiz-title">
        <h2 id="quiz-title" className="f-h2">{t("quizTitle")}</h2>
        <p className="muted">{t("quizLead")}</p>
        <div className="glass"><Quiz /></div>
      </section>

      <section className="wrap f-cta glass">
        <h2>{t("labCtaTitle")}</h2>
        <p>{t("labCtaLead")}</p>
        <Link className="btn" to="/labo">{t("labCtaBtn")}</Link>
      </section>
    </div>
  );
}
