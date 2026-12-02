import type { Exhibit } from "../lib/content";
import { useStore } from "../lib/store";
import { useI18n } from "../i18n";

export default function Engage({ item }: { item: Exhibit }) {
  const { favorites, toggleFavorite, myRatings, rate, notify } = useStore();
  const { t } = useI18n();
  const fav = favorites.has(item.slug);
  const mine = myRatings[item.slug] ?? 0;
  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.href); notify(t("copied")); }
    catch { notify(t("copyFailed")); }
  };
  return (
    <div className="engage">
      <div className="row">
        <button className={`btn-ghost fav ${fav ? "on" : ""}`} aria-pressed={fav} onClick={() => toggleFavorite(item)}>
          <span aria-hidden="true">{fav ? "♥" : "♡"}</span> {fav ? t("favOn") : t("favAdd")}
        </button>
        <button className="btn-ghost" onClick={copy}><span aria-hidden="true">🔗</span> {t("share")}</button>
      </div>
      <fieldset className="stars">
        <legend>{t("yourRating")}</legend>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" className={n <= mine ? "on" : ""} aria-pressed={n === mine} aria-label={t("ratingOf", { n })} onClick={() => rate(item, n)}>★</button>
        ))}
      </fieldset>
    </div>
  );
}
