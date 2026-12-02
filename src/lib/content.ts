import { supabase, withTimeout } from "./supabase";
import { CATEGORIES, PAST, FUTURE } from "../data/seed.js";

export type World = "past" | "future";
export type DateType = "invention" | "discovery" | "launch" | "approval" | "milestone" | "concept";

export interface Source { label: string; url: string }
export interface Category { id: string; label: string; icon: string; description: string; sort: number }
export interface Invention {
  id: string;
  slug: string;
  world: World;
  featured: boolean;
  title: string;
  year: number;
  date_label: string;
  date_type: DateType;
  category_id: string;
  country: string;
  inventor: string;
  icon: string;
  summary: string;
  story: string;
  how_it_works: string;
  problem: string;
  impact: string | null;
  benefits: string | null;
  risks: string | null;
  maturity: number | null;
  model: string | null;
  related_slug: string | null;
  wiki: string | null;
  image_url: string | null;
  image_credit: string | null;
  sort: number;
  sources: Source[];
}

export interface Content {
  categories: Category[];
  inventions: Invention[];
  origin: "supabase" | "local";
}

export const DATE_TYPE_LABEL: Record<DateType, string> = {
  invention: "Invention",
  discovery: "Découverte",
  launch: "Lancement / mise sur le marché",
  approval: "Autorisation officielle",
  milestone: "Jalon historique",
  concept: "Concept imaginé",
};

export const MATURITY_LABEL = ["", "Vision lointaine", "Recherche fondamentale", "Prototype de laboratoire", "Démonstrateur réel", "Proche du déploiement"];

export function fromSeed(): Content {
  const map = (r: any, world: World, i: number): Invention => ({
    id: r.slug,
    slug: r.slug,
    world,
    featured: !!r.featured,
    title: r.title,
    year: r.year,
    date_label: world === "future" ? `Concept imaginé pour ${r.year}` : r.date_label,
    date_type: world === "future" ? "concept" : r.date_type,
    category_id: r.category,
    country: r.country,
    inventor: r.inventor,
    icon: r.icon,
    summary: r.summary,
    story: r.story,
    how_it_works: r.how_it_works,
    problem: r.problem,
    impact: r.impact ?? null,
    benefits: r.benefits ?? null,
    risks: r.risks ?? null,
    maturity: r.maturity ?? null,
    model: r.model ?? null,
    related_slug: r.related ?? null,
    wiki: r.wiki ?? null,
    image_url: null,
    image_credit: null,
    sort: i,
    sources: (r.sources ?? []).map(([label, url]: [string, string]) => ({ label, url })),
  });
  return {
    categories: CATEGORIES.map((c) => ({ ...c })),
    inventions: [...PAST.map((r, i) => map(r, "past", i)), ...FUTURE.map((r, i) => map(r, "future", i))],
    origin: "local",
  };
}

const CACHE = "musee2046:content-v1";
/** Instant first paint: last Supabase snapshot if any, else the bundled copy. */
export function initialContent(): Content {
  try {
    const c = localStorage.getItem(CACHE);
    if (c) return { ...(JSON.parse(c) as Content), origin: "local" };
  } catch { /* ignore */ }
  return fromSeed();
}

export async function loadContent(): Promise<Content> {
  try {
    const [cats, invs] = await withTimeout(
      Promise.all([
        supabase.from("categories").select("id,label,icon,description,sort").order("sort"),
        supabase
          .from("inventions")
          .select("*, sources(label,url,sort)")
          .eq("status", "published")
          .order("world")
          .order("sort"),
      ]),
      7000,
    );
    if (cats.error || invs.error || !invs.data?.length) throw cats.error || invs.error || new Error("empty");
    const inventions = (invs.data as any[]).map((r) => ({
      ...r,
      sources: [...(r.sources ?? [])].sort((a: any, b: any) => a.sort - b.sort).map((s: any) => ({ label: s.label, url: s.url })),
    })) as Invention[];
    const out: Content = { categories: cats.data as Category[], inventions, origin: "supabase" };
    try { localStorage.setItem(CACHE, JSON.stringify(out)); } catch { /* quota */ }
    return out;
  } catch {
    // Offline or Supabase unreachable: keep the cached / bundled copy of the same content.
    return initialContent();
  }
}

export function normalize(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

export function pathOf(inv: Pick<Invention, "world" | "slug">) {
  return `/${inv.world === "past" ? "passe" : "futur"}/${inv.slug}`;
}
