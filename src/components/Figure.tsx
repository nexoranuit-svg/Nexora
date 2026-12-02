import { useState } from "react";
import type { Invention } from "../lib/content";
import { useWikiImage } from "../lib/wiki";

/** Exhibit image: admin-uploaded image > the exhibit's own Wikipedia lead image > drawn illustration. */
export default function Figure({ inv, size = "card", caption = false }: { inv: Invention; size?: "card" | "hero"; caption?: boolean }) {
  const img = useWikiImage(inv.wiki, inv.image_url);
  const [broken, setBroken] = useState(false);
  const show = img && !broken;
  return (
    <figure className={`figure figure-${size} ${show ? "has-img" : "no-img"}`}>
      {show ? (
        <img src={img.src} alt={`Illustration : ${inv.title}`} loading="lazy" decoding="async" onError={() => setBroken(true)}
          width={img.width || undefined} height={img.height || undefined} />
      ) : (
        <div className="illus" role="img" aria-label={`Illustration du musée : ${inv.title}`} data-cat={inv.category_id}>
          <span aria-hidden="true">{inv.icon}</span>
          {img === undefined && !broken && <span className="sr">Chargement de l'image</span>}
        </div>
      )}
      {caption && (
        <figcaption>
          {show && inv.image_url ? inv.image_credit || "Image : collection du musée" : null}
          {show && !inv.image_url && img.page ? (<>Image : <a href={img.page} target="_blank" rel="noreferrer">{img.credit}</a></>) : null}
          {!show ? "Illustration du musée (aucune photo libre de droits vérifiée)" : null}
        </figcaption>
      )}
    </figure>
  );
}
