import { normalize, type Content, type Invention, MATURITY_LABEL } from "./content";

export type NyxMode = "simple" | "science";
export interface NyxReply { text: string; links: Invention[]; source: "ai" | "local" }
export interface NyxTurn { role: "user" | "assistant"; content: string }

const STOP = new Set("les des une un le la de du et en au aux pour par sur avec dans que qui quoi est sont ce cette ces mon ma mes ton ta tes son sa ses nous vous ils elles elle il je tu moi toi peux peut explique expliquer dis dire parle parler raconte montre comment pourquoi quel quelle quels quelles what the and how why tell about please svp stp nyx".split(" "));

function tokens(q: string) {
  return normalize(q).replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter((t) => t.length >= 3 && !STOP.has(t));
}

export function search(content: Content, q: string, limit = 5): Invention[] {
  const ts = tokens(q);
  if (!ts.length) return [];
  const cats = new Map(content.categories.map((c) => [c.id, normalize(c.label)]));
  const scored = content.inventions.map((inv) => {
    const title = normalize(inv.title);
    const hay = normalize(`${inv.slug} ${inv.summary} ${inv.inventor} ${inv.country} ${cats.get(inv.category_id) ?? ""}`);
    let s = 0;
    for (const t of ts) {
      if (title.includes(t)) s += 4;
      else if (hay.includes(t)) s += 1.5;
      else if (t.length > 4 && (title.includes(t.slice(0, -1)) || hay.includes(t.slice(0, -1)))) s += 1;
    }
    return { inv, s };
  });
  return scored.filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, limit).map((x) => x.inv);
}

function describe(inv: Invention, mode: NyxMode) {
  const tag = inv.world === "past" ? "Réalisation historique vérifiée" : "Concept imaginé (ce n'est pas une réalité)";
  if (mode === "simple") {
    return `${inv.icon} ${inv.title} (${inv.year}) · ${tag}.\n${inv.summary}\nLe problème : ${inv.problem}`;
  }
  const parts = [
    `${inv.icon} ${inv.title} · ${tag}.`,
    `Date : ${inv.date_label}. ${inv.world === "past" ? "Auteurs" : "Porteurs imaginés"} : ${inv.inventor} (${inv.country}).`,
    `Fonctionnement : ${inv.how_it_works}`,
  ];
  if (inv.world === "past" && inv.impact) parts.push(`Impact : ${inv.impact}`);
  if (inv.world === "future") {
    if (inv.benefits) parts.push(`Bénéfices : ${inv.benefits}`);
    if (inv.risks) parts.push(`Risques : ${inv.risks}`);
    if (inv.maturity) parts.push(`Maturité estimée : ${inv.maturity}/5 (${MATURITY_LABEL[inv.maturity]}).`);
  }
  return parts.join("\n");
}

function compare(content: Content, inv: Invention): NyxReply {
  const bySlug = new Map(content.inventions.map((i) => [i.slug, i]));
  if (inv.world === "future") {
    const root = inv.related_slug ? bySlug.get(inv.related_slug) : undefined;
    const text = root
      ? `Hier → demain.\nRéel (${root.year}) : ${root.title}. ${root.summary}\nImaginé (${inv.year}) : ${inv.title}. ${inv.summary}\nCe qui change : le réel a prouvé que c'était possible ; le concept imagine l'étape suivante, avec de nouveaux risques (${(inv.risks ?? "").split(",")[0].toLowerCase()}…).`
      : `${inv.title} est un concept imaginé pour ${inv.year}. Il n'a pas d'équivalent réel direct dans la collection.`;
    return { text, links: root ? [root, inv] : [inv], source: "local" };
  }
  const kids = content.inventions.filter((i) => i.related_slug === inv.slug);
  const text = kids.length
    ? `${inv.title} (${inv.year}, réel) a inspiré ${kids.length > 1 ? "ces concepts du futur" : "ce concept du futur"} :\n${kids.map((k) => `• ${k.title} (${k.year}) · ${k.summary}`).join("\n")}\nRappel : seuls les éléments datés d'avant 2027 sont réels.`
    : `${inv.title} est une réussite réelle de ${inv.year}. Aucun concept du futur n'en découle directement dans la collection, mais elle reste une base pour demain.`;
  return { text, links: [inv, ...kids], source: "local" };
}

export function localAnswer(content: Content, q: string, mode: NyxMode, visited: string[] = []): NyxReply {
  const n = normalize(q);
  const found = search(content, q);
  const pick = (list: Invention[], k = 3) => [...list].sort(() => Math.random() - 0.5).slice(0, k);

  if (!n.trim() || /^(bonjour|salut|hello|hi|coucou|bonsoir|hey|مرحبا|السلام)/.test(n.trim())) {
    return { text: "Bonjour, je suis Nyx, guide venue de 2046. Demandez-moi d'expliquer une invention, de comparer passé et futur, ou de vous suggérer une œuvre. Je distingue toujours ce qui est réel de ce qui est imaginé.", links: [], source: "local" };
  }
  if (/(suggere|suggestion|propose|conseil|recommand|quoi voir|que voir|surprends|hasard|random)/.test(n)) {
    const pool = content.inventions.filter((i) => !visited.includes(i.slug));
    const choice = pick(pool.filter((i) => i.featured).length ? pool.filter((i) => i.featured) : pool, 2);
    const other = pick(pool.filter((i) => !choice.includes(i)), 1);
    const list = [...choice, ...other];
    return { text: `Voici ce que je vous propose :\n${list.map((i) => `• ${i.title} (${i.year}, ${i.world === "past" ? "réel" : "concept"})`).join("\n")}`, links: list, source: "local" };
  }
  if (/(compar|difference|versus|\bvs\b|avant.*apres|passe.*futur|futur.*passe)/.test(n)) {
    if (found[0]) return compare(content, found[0]);
    const past = pick(content.inventions.filter((i) => i.world === "past" && content.inventions.some((f) => f.related_slug === i.slug)), 1)[0];
    if (past) return compare(content, past);
  }
  const year = n.match(/\b(20[0-4]\d)\b/);
  if (year && (!found[0] || !normalize(found[0].title).includes(year[1]))) {
    const y = Number(year[1]);
    const list = content.inventions.filter((i) => i.year === y);
    if (list.length) {
      const real = y <= 2026;
      return { text: `${y} · ${real ? "réalisations réelles" : "concepts imaginés"} :\n${list.map((i) => `• ${i.title}`).join("\n")}`, links: list.slice(0, 6), source: "local" };
    }
    return { text: `Je n'ai aucune œuvre datée de ${y} dans la collection.`, links: [], source: "local" };
  }
  const cat = content.categories.find((c) => n.includes(normalize(c.label).split(" ")[0]) || n.includes(c.id));
  if (cat && (!found[0] || found[0].category_id !== cat.id || /(salle|categorie|hall|domaine)/.test(n))) {
    const list = content.inventions.filter((i) => i.category_id === cat.id);
    return { text: `Salle ${cat.icon} ${cat.label} : ${list.filter((i) => i.world === "past").length} réussites réelles et ${list.filter((i) => i.world === "future").length} concepts.\n${cat.description}`, links: pick(list, 4), source: "local" };
  }
  if (found[0]) {
    if (/(vrai|reel|existe|fiction|invente|imagine)/.test(n)) {
      const i = found[0];
      return {
        text: i.world === "past"
          ? `Oui : ${i.title} est réel et documenté (${i.date_label}). Les sources sont sur sa fiche.`
          : `Non : ${i.title} est un concept imaginé pour ${i.year}. Il n'existe pas aujourd'hui ; c'est une piste pour l'avenir.`,
        links: [i], source: "local",
      };
    }
    return { text: describe(found[0], mode), links: found.slice(0, 3), source: "local" };
  }
  return {
    text: "Je ne trouve pas cela dans la collection. Essayez un nom d'invention (« CRISPR », « James Webb »), une année (« 2012 ») ou une salle (« médecine »).",
    links: pick(content.inventions.filter((i) => i.featured), 3), source: "local",
  };
}

/** Tries the server-side AI (key stays on the server); falls back to the local engine. */
export async function askNyx(content: Content, q: string, mode: NyxMode, history: NyxTurn[], visited: string[]): Promise<NyxReply> {
  const local = localAnswer(content, q, mode, visited);
  const ctx = (search(content, q, 6).length ? search(content, q, 6) : local.links).slice(0, 6).map((i) => ({
    slug: i.slug, world: i.world, title: i.title, year: i.year, date: i.date_label, summary: i.summary,
    how: i.how_it_works, problem: i.problem, impact: i.impact, benefits: i.benefits, risks: i.risks, maturity: i.maturity, related: i.related_slug,
  }));
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 25000);
    const r = await fetch("/api/nyx", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ question: q.slice(0, 600), mode, history: history.slice(-6), context: ctx }),
      signal: ctl.signal,
    });
    clearTimeout(t);
    if (!r.ok) throw new Error(String(r.status));
    const j = await r.json();
    if (!j.text) throw new Error("empty");
    const bySlug = new Map(content.inventions.map((i) => [i.slug, i]));
    const links = (j.slugs as string[] | undefined)?.map((s) => bySlug.get(s)).filter(Boolean) as Invention[] | undefined;
    return { text: j.text, links: links?.length ? links : local.links, source: "ai" };
  } catch {
    return local;
  }
}
