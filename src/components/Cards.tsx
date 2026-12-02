import { useRef, type PointerEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { hallOf, pathOf, teaser, type FutureItem, type PastItem } from "../lib/content";
import { useStore } from "../lib/store";
import { useI18n } from "../i18n";
import Badge from "./Badge";
import Figure from "./Figure";
import "../styles/cards.css";

export function Maturity({ level }: { level: number }) {
  const { t } = useI18n();
  const label = t(`mat${level}` as "mat1");
  return (
    <div className="maturity" role="img" aria-label={t("maturityAria", { n: level, l: label })}>
      <span className="maturity-dots" aria-hidden="true">{[1, 2, 3, 4, 5].map((n) => <span key={n} className={n <= level ? "on" : ""} />)}</span>
      <small>{label}</small>
    </div>
  );
}

/** Soft 3D tilt that follows the pointer (disabled with "reduce motion"). */
function Tilt({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const { prefs } = useStore();
  const move = (e: PointerEvent) => {
    if (prefs.calm || e.pointerType !== "mouse") return;
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  const leave = () => { const el = ref.current!; el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); };
  return <article ref={ref} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>{children}</article>;
}

export function PastCard({ item, showHall = true }: { item: PastItem; showHall?: boolean }) {
  const { tl } = useI18n();
  const { favorites } = useStore();
  const hall = hallOf(item.hall);
  return (
    <Tilt className="p-card">
      <div className="p-card-media">
        <Figure item={item} />
        <span className="p-card-year">{item.year}</span>
        {favorites.has(item.slug) && <span className="p-card-fav" aria-hidden="true">♥</span>}
      </div>
      <div className="p-card-body">
        {showHall && <p className="p-card-hall"><span aria-hidden="true">{hall.icon}</span> {tl(hall.name)}</p>}
        <h3><Link to={pathOf(item)} className="stretched">{tl(item.title)}</Link></h3>
        <p className="p-card-date">{tl(item.date)}</p>
        <p className="p-card-text">{tl(teaser(item))}</p>
        <Badge world="past" />
      </div>
    </Tilt>
  );
}

export function FutureCard({ item, showHall = true }: { item: FutureItem; showHall?: boolean }) {
  const { tl } = useI18n();
  const { progress, favorites } = useStore();
  const hall = hallOf(item.hall);
  const seen = progress.visited.includes(item.slug);
  return (
    <Tilt className={`f-card ${seen ? "seen" : ""}`}>
      <div className="f-card-top">
        <span className="f-card-icon" aria-hidden="true">{item.icon}</span>
        <span className="f-card-year">{item.year}</span>
        {favorites.has(item.slug) && <span className="p-card-fav" aria-hidden="true">♥</span>}
      </div>
      {showHall && <p className="f-card-hall">{tl(hall.name)}</p>}
      <h3><Link to={pathOf(item)} className="stretched">{tl(item.title)}</Link></h3>
      <p>{tl(teaser(item))}</p>
      <Maturity level={item.maturity} />
      <Badge world="future" />
    </Tilt>
  );
}
