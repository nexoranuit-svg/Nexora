import { useState } from "react";
import type { PastItem } from "../lib/content";
import { useWikiImage } from "../lib/wiki";
import { useI18n } from "../i18n";

/** Exhibit photo: the lead image of the exhibit's own Wikipedia article, else a drawn museum illustration. */
export default function Figure({ item, size = "card", caption = false }: { item: PastItem; size?: "card" | "hero"; caption?: boolean }) {
  const { t, tl } = useI18n();
  const img = useWikiImage(item.wiki);
  const [broken, setBroken] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const show = img && !broken;
  const title = tl(item.title);
  return (
    <figure className={`figure figure-${size} ${show ? "has-img" : "no-img"} ${loaded ? "loaded" : ""}`}>
      {show ? (
        <img src={img.src} alt={t("imgAlt", { t: title })} loading="lazy" decoding="async" onLoad={() => setLoaded(true)} onError={() => setBroken(true)}
          width={img.width || undefined} height={img.height || undefined} />
      ) : (
        <div className="illus" role="img" aria-label={t("illusAlt", { t: title })} data-hall={item.hall}>
          <span aria-hidden="true">{item.icon}</span>
          {img === undefined && !broken && <span className="sr">{t("imgLoading")}</span>}
        </div>
      )}
      {caption && (
        <figcaption>
          {show && img.page ? <>{t("imgCredit", { c: "" })}<a href={img.page} target="_blank" rel="noreferrer">{img.credit}</a></> : t("imgNone")}
        </figcaption>
      )}
    </figure>
  );
}
