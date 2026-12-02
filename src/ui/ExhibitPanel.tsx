import { useI18n } from "../i18n";
import { useVisit } from "../museum/state";
import { useWikiImage } from "../lib/wiki";
import type { FutureExhibit, HistoryExhibit } from "../museum/types";
import { Drawer } from "./common";

function Favs({ id, kind }: { id: string; kind: "history" | "future" }) {
  const { t } = useI18n();
  const { passport, toggleFav, setFavHistory, setFavFuture } = useVisit();
  const fav = passport.favs.includes(id);
  const chosen = kind === "history" ? passport.favHistory === id : passport.favFuture === id;
  return (
    <div className="row-actions">
      <button className={`btn${fav ? " on" : ""}`} aria-pressed={fav} onClick={() => toggleFav(id)}>{fav ? `★ ${t("favRemove")}` : `☆ ${t("favAdd")}`}</button>
      <button className={`btn ghost${chosen ? " on" : ""}`} aria-pressed={chosen} onClick={() => (kind === "history" ? setFavHistory(id) : setFavFuture(id))}>
        {chosen ? `✓ ${t("chosen")}` : t(kind === "history" ? "setFavHistory" : "setFavFuture")}
      </button>
    </div>
  );
}

export function HistoryArticle({ e }: { e: HistoryExhibit }) {
  const { t, tl } = useI18n();
  const img = useWikiImage(e.wiki);
  return (
    <article className="label label-past">
      <figure className="label-fig">
        {img === undefined && <div className="fig-ph" role="status">{t("imageLoading")}</div>}
        {img === null && <div className="fig-ph">{t("noImage")}</div>}
        {img && (
          <>
            <img src={img.src} alt={tl(e.title)} loading="lazy" decoding="async" />
            <figcaption>{t("imageCredit")} : <a href={img.page} target="_blank" rel="noreferrer">{img.credit}</a></figcaption>
          </>
        )}
      </figure>
      <p className="badge real">✓ {t("verified")}</p>
      <h3 className="label-title">{tl(e.title)}</h3>
      <dl className="facts">
        <dt>{t("date")}</dt><dd>{tl(e.date)}</dd>
        <dt>{t("by")}</dt><dd>{tl(e.by)}</dd>
      </dl>
      <h4>{t("context")}</h4><p>{tl(e.context)}</p>
      <h4>{t("how")}</h4><p>{tl(e.how)}</p>
      <h4>{t("contribution")}</h4><p>{tl(e.contribution)}</p>
      <h4>{t("sources")}</h4>
      <ul className="sources">{e.sources.map(([label, url]) => <li key={url}><a href={url} target="_blank" rel="noreferrer" lang="en">{label}</a></li>)}</ul>
      <p className="note">{t("reconstruction")}</p>
      <Favs id={`ex-${e.id}`} kind="history" />
    </article>
  );
}

export function FutureArticle({ e }: { e: FutureExhibit }) {
  const { t, tl } = useI18n();
  return (
    <article className="label label-future">
      <p className="badge future">◇ {t("futureBadge")}</p>
      <p className="note strong">{t("futureNote")}</p>
      <h3 className="label-title">{tl(e.title)}</h3>
      <dl className="facts">
        <dt>{t("proposedYear")}</dt><dd>{e.year}</dd>
        <dt>{t("maturity")}</dt>
        <dd>
          <span className="meter" role="img" aria-label={`${e.maturity} / 5 — ${t(`maturity${e.maturity}` as "maturity1")}`}>
            {[1, 2, 3, 4, 5].map((k) => <i key={k} className={k <= e.maturity ? "on" : ""} />)}
          </span>{" "}
          {t(`maturity${e.maturity}` as "maturity1")}
        </dd>
      </dl>
      <h4>{t("problem")}</h4><p>{tl(e.problem)}</p>
      <h4>{t("principle")}</h4><p>{tl(e.principle)}</p>
      <h4>{t("foundations")}</h4><p>{tl(e.foundations)}</p>
      <h4>{t("benefits")}</h4><p>{tl(e.benefits)}</p>
      <h4>{t("limits")}</h4><p>{tl(e.limits)}</p>
      <Favs id={`fx-${e.id}`} kind="future" />
    </article>
  );
}

export default function ExhibitPanel() {
  const { t, tl } = useI18n();
  const { stop, setReading } = useVisit();
  const title = stop.exhibit ? tl(stop.exhibit.title) : stop.fexhibit ? tl(stop.fexhibit.title) : t("readLabel");
  return (
    <Drawer title={title} onClose={() => setReading(false)} wide id="label-panel">
      {stop.exhibit && <HistoryArticle e={stop.exhibit} />}
      {stop.fexhibit && <FutureArticle e={stop.fexhibit} />}
    </Drawer>
  );
}
