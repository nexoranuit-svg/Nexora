// The museum collection: bundled, bilingual (FR / AR) and versioned with the code.
// Past = real, dated, sourced achievements. Future = imagined scenarios, always labelled as such.
import type { L } from "../i18n";
import { HISTORY } from "../data/history";
import { FUTURE } from "../data/future";
import { EXTRA_EXHIBITS } from "../data/extras";

export type World = "past" | "future";
export interface Source { label: string; url: string }

export interface Hall {
  id: string;
  world: World;
  name: L;
  intro: L;
  icon: string;
  /** The hall of the other wing that continues this one. */
  twin: string;
  /** Category id used by the visitor-ideas table (Supabase `categories`). */
  category: string;
}

interface Base { slug: string; world: World; hall: string; year: number; icon: string; title: L }
export interface PastItem extends Base {
  world: "past";
  date: L; by: L; context: L; how: L; contribution: L;
  wiki: string | null;
  sources: Source[];
}
export interface FutureItem extends Base {
  world: "future";
  model: string;
  maturity: 1 | 2 | 3 | 4 | 5;
  problem: L; principle: L; foundations: L; benefits: L; limits: L;
  /** Real achievements of the Past wing this scenario builds on. */
  roots: string[];
}
export type Exhibit = PastItem | FutureItem;

const HALL_META: Record<string, { icon: string; twin: string; category: string }> = {
  digital: { icon: "💻", twin: "f-education", category: "technology" },
  medicine: { icon: "⚕️", twin: "f-medicine", category: "medicine" },
  space: { icon: "🚀", twin: "f-space", category: "space" },
  energy: { icon: "🌱", twin: "f-energy", category: "energy" },
  human: { icon: "🤝", twin: "f-2046", category: "engineering" },
  "f-medicine": { icon: "🧬", twin: "medicine", category: "medicine" },
  "f-energy": { icon: "⚡", twin: "energy", category: "energy" },
  "f-cities": { icon: "🏙️", twin: "human", category: "engineering" },
  "f-space": { icon: "🪐", twin: "space", category: "space" },
  "f-education": { icon: "🎓", twin: "digital", category: "communications" },
  "f-2046": { icon: "✨", twin: "human", category: "technology" },
};

const ICONS: Record<string, string> = {
  iphone: "📱", cloud: "☁️", alexnet: "🧠", genai: "💬", spot: "🐕", "5g": "📶",
  mrna: "💉", crispr: "🧬", davinci: "🦾", "photon-ct": "🩻", "car-t": "🩸", "idx-dr": "👁️",
  alphafold: "🧩", casgevy: "🧪", "digital-bridge": "🚶",
  jwst: "🔭", falcon9: "🚀", perseverance: "🛞", starlink: "🛰️", "crew-dragon": "👩‍🚀",
  ingenuity: "🚁", dart: "☄️", "chandrayaan-3": "🌕",
  perovskite: "☀️", hornsdale: "🔋", hywind: "🌬️", leaf: "🚗", omni: "🚰", orca: "🏭", "fusion-ignition": "🔆",
  higgs: "⚛️", ligo: "🌊", "black-hole": "🕳️", gotthard: "🚇", mpesa: "📲",
  "bioprinted-kidney": "🫘", "blood-screening": "🔬", "auto-surgery": "🤖",
  supergrid: "⚡", "sodium-battery": "🧂", "fusion-pilot": "🌞",
  "auto-shuttle": "🚐", "vertical-farm": "🥬", "water-loop": "💧",
  "moon-base": "🌙", "inflatable-habitat": "🏕️", "mars-geologist": "🪨",
  "offline-tutor": "📚", "xr-lab": "🥽", "speech-translation": "🗣️",
  "co2-concrete": "🧱", "air-water": "🌫️", "neural-interface": "🧠", "marine-plastic": "🐚",
};

/** Procedural hologram used for each imagined scenario (see lib/hologram3d.ts). */
const HOLO: Record<string, string> = {
  "bioprinted-kidney": "helix", "blood-screening": "drop", "auto-surgery": "robot",
  supergrid: "tower", "sodium-battery": "prism", "fusion-pilot": "ring",
  "auto-shuttle": "drone", "vertical-farm": "city", "water-loop": "drop",
  "moon-base": "station", "inflatable-habitat": "planet", "mars-geologist": "robot",
  "offline-tutor": "prism", "xr-lab": "ring", "speech-translation": "orb",
  "co2-concrete": "house", "air-water": "drop", "neural-interface": "helix", "marine-plastic": "reef",
};

const ROOTS: Record<string, string[]> = {
  "blood-screening": ["idx-dr", "alexnet"], "auto-surgery": ["davinci"],
  supergrid: ["hywind", "hornsdale"], "sodium-battery": ["hornsdale", "leaf"], "fusion-pilot": ["fusion-ignition"],
  "auto-shuttle": ["leaf", "alexnet"], "water-loop": ["omni"],
  "moon-base": ["chandrayaan-3", "falcon9"], "inflatable-habitat": ["crew-dragon"], "mars-geologist": ["perseverance", "ingenuity"],
  "offline-tutor": ["genai"], "xr-lab": ["iphone"], "speech-translation": ["genai", "alexnet"],
  "co2-concrete": ["orca"], "air-water": ["omni"], "neural-interface": ["digital-bridge"],
  "bioprinted-kidney": ["casgevy"], "vertical-farm": ["perovskite"], "marine-plastic": ["alphafold"],
};

function build() {
  const halls: Hall[] = [];
  const items: Exhibit[] = [];
  for (const h of HISTORY) {
    halls.push({ id: h.id, world: "past", name: h.name, intro: h.intro, ...HALL_META[h.id] });
    for (const e of [...h.exhibits, ...(EXTRA_EXHIBITS[h.id] ?? [])]) {
      items.push({
        world: "past", slug: e.id, hall: h.id, year: e.year, icon: ICONS[e.id] ?? "✦", title: e.title,
        date: e.date, by: e.by, context: e.context, how: e.how, contribution: e.contribution, wiki: e.wiki,
        sources: e.sources.map(([label, url]) => ({ label, url })),
      });
    }
  }
  for (const g of FUTURE) {
    halls.push({ id: g.id, world: "future", name: g.name, intro: g.intro, ...HALL_META[g.id] });
    for (const e of g.exhibits) {
      items.push({
        world: "future", slug: e.id, hall: g.id, year: e.year, icon: ICONS[e.id] ?? "✦", title: e.title,
        model: HOLO[e.id] ?? "orb", maturity: e.maturity, problem: e.problem, principle: e.principle,
        foundations: e.foundations, benefits: e.benefits, limits: e.limits, roots: ROOTS[e.id] ?? [],
      });
    }
  }
  items.sort((a, b) => a.year - b.year);
  return { halls, items };
}

export const MUSEUM = build();
export const PAST = MUSEUM.items.filter((i): i is PastItem => i.world === "past");
export const FUTURE_ITEMS = MUSEUM.items.filter((i): i is FutureItem => i.world === "future");
export const BY_SLUG = new Map(MUSEUM.items.map((i) => [i.slug, i]));
export const hallOf = (id: string) => MUSEUM.halls.find((h) => h.id === id)!;
export const hallsOf = (w: World) => MUSEUM.halls.filter((h) => h.world === w);

export function normalize(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ًͯ-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
}

/** Full-text haystack in both languages, so a search works whatever the visitor types. */
export function haystack(e: Exhibit) {
  const parts: L[] = e.world === "past" ? [e.title, e.by, e.date, e.contribution] : [e.title, e.problem, e.principle];
  return normalize(`${e.year} ${parts.map((p) => `${p.fr} ${p.ar}`).join(" ")}`);
}

export function pathOf(e: Pick<Exhibit, "world" | "slug">) {
  return `/${e.world === "past" ? "passe" : "futur"}/${e.slug}`;
}

/** Short summary for cards: first sentence of the contribution / problem. */
export function teaser(e: Exhibit): L {
  const src = e.world === "past" ? e.contribution : e.problem;
  const cut = (s: string) => { const m = s.match(/^.+?[.!?؟](\s|$)/); return (m ? m[0] : s).trim(); };
  return { fr: cut(src.fr), ar: cut(src.ar) };
}
