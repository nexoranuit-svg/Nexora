import { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { PastCard } from "../components/Cards";
import { PAST, hallOf, hallsOf, haystack, normalize, pathOf } from "../lib/content";
import { useStore } from "../lib/store";
import { useI18n } from "../i18n";
import "../styles/past.css";

export default function Past() {
  const { t, tl } = useI18n();
  const { favorites } = useStore();
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const hall = params.get("salle") ?? "all";
  const view = params.get("vue") === "frise" ? "timeline" : "grid";
  const favOnly = params.get("fav") === "1";
  const set = (k: string, v: string | null) => {
    const p = new URLSearchParams(params);
    if (!v || v === "all") p.delete(k); else p.set(k, v);
    setParams(p, { replace: true });
  };

  useEffect(() => { document.title = `${t("pastTitle")} · ${t("siteName")}`; }, [t]);

  const halls = hallsOf("past");
  const list = useMemo(() => {
    const nq = normalize(q.trim());
    return PAST.filter((i) => (hall === "all" || i.hall === hall) && (!favOnly || favorites.has(i.slug)) && (!nq || haystack(i).includes(nq)));
  }, [q, hall, favOnly, favorites]);
  const current = hall === "all" ? null : hallOf(hall);
  const filtered = !!q || hall !== "all" || favOnly;
  const years = [...new Set(list.map((i) => i.year))];

  return (
    <div className="past">
      <section className="past-hero">
        <div className="wrap">
          <p className="kicker">{t("pastKicker")}</p>
          <h1>{t("pastTitle")}</h1>
          <p className="past-lead">{t("pastLead")}</p>
          <div className="row">
            <Link to="/futur" className="btn">{t("portalCta")} <span className="flip" aria-hidden="true">→</span></Link>
            <Link to="/#machine" className="btn-ghost">⧗ {t("navMachine")}</Link>
          </div>
        </div>
      </section>

      <section className="wrap halls" aria-label={t("factHall")}>
        <div className="hall-tiles" role="group" aria-label={t("factHall")}>
          <button className={`hall-tile ${hall === "all" ? "on" : ""}`} aria-pressed={hall === "all"} onClick={() => set("salle", null)}>
            <span className="hall-ico" aria-hidden="true">🏛</span>
            <strong>{t("allHalls")}</strong>
            <small>{t("hallCount", { n: PAST.length })}</small>
          </button>
          {halls.map((h) => (
            <button key={h.id} className={`hall-tile ${hall === h.id ? "on" : ""}`} data-hall={h.id} aria-pressed={hall === h.id} onClick={() => set("salle", h.id)}>
              <span className="hall-ico" aria-hidden="true">{h.icon}</span>
              <strong>{tl(h.name)}</strong>
              <small>{t("hallCount", { n: PAST.filter((i) => i.hall === h.id).length })}</small>
            </button>
          ))}
        </div>
        {current && (
          <div className="hall-intro" key={current.id}>
            <p>{tl(current.intro)}</p>
            <Link to={`/futur?galerie=${current.twin}`} className="chip">✦ {t("twinToFuture")} · {tl(hallOf(current.twin).name)}</Link>
          </div>
        )}
      </section>

      <section className="wrap archive" aria-labelledby="arch-title">
        <h2 id="arch-title" className="sr">{t("pastTitle")}</h2>
        <form className="toolbar" role="search" onSubmit={(e) => e.preventDefault()}>
          <label className="search">
            <span className="sr">{t("search")}</span>
            <span aria-hidden="true" className="search-ico">⌕</span>
            <input type="search" value={q} onChange={(e) => set("q", e.target.value)} placeholder={t("searchPh")} />
          </label>
          <button type="button" className={`chip ${favOnly ? "on" : ""}`} aria-pressed={favOnly} onClick={() => set("fav", favOnly ? null : "1")}>♥ {t("favOnly")}</button>
          <div className="seg" role="group" aria-label={t("viewLabel")}>
            <button type="button" aria-pressed={view === "grid"} onClick={() => set("vue", null)}>▦ {t("viewGrid")}</button>
            <button type="button" aria-pressed={view === "timeline"} onClick={() => set("vue", "frise")}>⋮ {t("viewTimeline")}</button>
          </div>
          {filtered && <button type="button" className="link-btn" onClick={() => setParams(view === "timeline" ? { vue: "frise" } : {}, { replace: true })}>{t("reset")}</button>}
        </form>
        <p className="muted" aria-live="polite">{t("results", { n: list.length })}</p>

        {view === "grid" ? (
          <div className="p-grid">{list.map((i) => <PastCard key={i.slug} item={i} showHall={hall === "all"} />)}</div>
        ) : (
          <ol className="frise">
            {years.map((y) => (
              <li key={y} className="frise-year">
                <span className="frise-dot" aria-hidden="true" />
                <h3>{y}</h3>
                <ul>
                  {list.filter((i) => i.year === y).map((i) => (
                    <li key={i.slug}>
                      <Link to={pathOf(i)} className="frise-item">
                        <span className="frise-ico" aria-hidden="true">{i.icon}</span>
                        <span><strong>{tl(i.title)}</strong><small>{tl(i.date)}</small></span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        )}
        {!list.length && <p className="empty">{t("noResults")}</p>}
      </section>
    </div>
  );
}
