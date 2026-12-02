import type { Invention } from "../lib/content";
import { useStore } from "../lib/store";

export default function Engage({ inv }: { inv: Invention }) {
  const { favorites, toggleFavorite, myRatings, rate, ratingStats } = useStore();
  const fav = favorites.has(inv.slug);
  const mine = myRatings[inv.slug] ?? 0;
  const stats = ratingStats[inv.id];
  return (
    <div className="engage">
      <button className={`btn-ghost fav ${fav ? "on" : ""}`} aria-pressed={fav} onClick={() => toggleFavorite(inv)}>
        <span aria-hidden="true">{fav ? "♥" : "♡"}</span> {fav ? "Dans mes favoris" : "Ajouter aux favoris"}
      </button>
      <fieldset className="stars">
        <legend>Votre note</legend>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" className={n <= mine ? "on" : ""} aria-pressed={n === mine} aria-label={`${n} sur 5`} onClick={() => rate(inv, n)}>★</button>
        ))}
        {stats && <span className="muted">Moyenne {stats.average.toFixed(1)} / 5 ({stats.votes} vote{stats.votes > 1 ? "s" : ""})</span>}
      </fieldset>
    </div>
  );
}
