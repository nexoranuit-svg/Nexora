import { useEffect, useState } from "react";

export interface WikiImage { src: string; width: number; height: number; page: string; credit: string }

const cache = new Map<string, Promise<WikiImage | null>>();
const KEY = "musee2046:wiki:";

/**
 * Fetches the lead image of the exhibit's own Wikipedia article (CORS-enabled REST API).
 * Images therefore always illustrate the right subject; credit links to the file's page.
 */
function fetchWiki(title: string): Promise<WikiImage | null> {
  if (cache.has(title)) return cache.get(title)!;
  const p = (async () => {
    try {
      const saved = sessionStorage.getItem(KEY + title);
      if (saved) return JSON.parse(saved) as WikiImage | null;
    } catch { /* ignore */ }
    try {
      const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`, { headers: { accept: "application/json" } });
      if (!r.ok) throw new Error(String(r.status));
      const j = await r.json();
      const img = j.thumbnail || j.originalimage;
      const out: WikiImage | null = img
        ? { src: img.source, width: img.width, height: img.height, page: j.content_urls?.desktop?.page ?? `https://en.wikipedia.org/wiki/${title}`, credit: "Wikimedia Commons via Wikipedia" }
        : null;
      try { sessionStorage.setItem(KEY + title, JSON.stringify(out)); } catch { /* ignore */ }
      return out;
    } catch {
      return null;
    }
  })();
  cache.set(title, p);
  return p;
}

export function useWikiImage(title: string | null | undefined, override?: string | null) {
  const [img, setImg] = useState<WikiImage | null | undefined>(override ? { src: override, width: 0, height: 0, page: "", credit: "" } : undefined);
  useEffect(() => {
    if (override) { setImg({ src: override, width: 0, height: 0, page: "", credit: "" }); return; }
    if (!title) { setImg(null); return; }
    let alive = true;
    fetchWiki(title).then((v) => alive && setImg(v));
    return () => { alive = false; };
  }, [title, override]);
  return img; // undefined = loading, null = none
}
