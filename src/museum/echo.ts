// ECHO's local engine: answers from the museum's own labels, in the visitor's language.
// An optional server endpoint (/api/echo) can phrase richer answers; the key never reaches the browser.
import type { Lang } from "../i18n";
import { STRINGS, type StringKey } from "../i18n/strings";
import { HISTORY } from "./history";
import { FUTURE } from "./future";
import { STOPS, type Stop } from "./layout";

const tr = (lang: Lang, k: StringKey, vars: Record<string, string | number> = {}) => {
  let s = STRINGS[k][lang];
  for (const [n, v] of Object.entries(vars)) s = s.split(`{${n}}`).join(String(v));
  return s;
};

export function norm(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[ً-ٰٟ]/g, "") // Arabic diacritics
    .replace(/[إأآا]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .replace(/\s+/g, " ").trim();
}

const STOP_WORDS = new Set("le la les un une des de du et est que qui quoi comment pourquoi the a an of is what how why and in on to ما هو هي كيف لماذا من في على عن ماذا هل".split(" "));

interface Entry { stopId: string; text: string; real: boolean }
const INDEX: Entry[] = [
  ...HISTORY.flatMap((h) => h.exhibits.map((e) => ({ stopId: `ex-${e.id}`, real: true, text: norm([e.id, e.title.fr, e.title.ar, e.title.en, e.by.en, e.by.fr].join(" ")) }))),
  ...FUTURE.flatMap((g) => g.exhibits.map((e) => ({ stopId: `fx-${e.id}`, real: false, text: norm([e.id, e.title.fr, e.title.ar, e.title.en].join(" ")) }))),
  ...HISTORY.map((h) => ({ stopId: `hall-${h.id}`, real: true, text: norm([h.name.fr, h.name.ar, h.name.en].join(" ")) })),
  ...FUTURE.map((g) => ({ stopId: `gal-${g.id}`, real: false, text: norm([g.name.fr, g.name.ar, g.name.en].join(" ")) })),
];

/** Best matching stop for a free question, or null. */
export function findStop(q: string): Stop | null {
  const words = norm(q).split(" ").filter((w) => w.length > 1 && !STOP_WORDS.has(w));
  if (!words.length) return null;
  let best: Entry | null = null, score = 0;
  for (const e of INDEX) {
    let s = 0;
    for (const w of words) if (e.text.includes(w)) s += w.length;
    if (s > score) { score = s; best = e; }
  }
  return best && score >= 3 ? STOPS.find((x) => x.id === best!.stopId) ?? null : null;
}

/** Spoken / written explanation of a stop. */
export function describe(stop: Stop, lang: Lang): string {
  const L = (v: Record<Lang, string>) => v[lang];
  switch (stop.kind) {
    case "entrance": return tr(lang, "echoWelcome");
    case "hall": return tr(lang, "echoHallIntro", { name: L(stop.hall!.name), intro: L(stop.hall!.intro) });
    case "exhibit": {
      const e = stop.exhibit!;
      return `${tr(lang, "echoIsReal", { title: L(e.title), date: L(e.date) })} ${L(e.how)} ${L(e.contribution)}`;
    }
    case "gate": return `${tr(lang, "gateText")} ${tr(lang, "echoGateHint")}`;
    case "corridor": return tr(lang, "corridorTitle");
    case "welcome": return `${tr(lang, "welcome2046")}. ${tr(lang, "welcomeSub")}`;
    case "gallery": return tr(lang, "echoHallIntro", { name: L(stop.gallery!.name), intro: L(stop.gallery!.intro) });
    case "fexhibit": {
      const e = stop.fexhibit!;
      return `${tr(lang, "echoIsFuture", { title: L(e.title), year: e.year })} ${L(e.principle)} ${tr(lang, "limits")} : ${L(e.limits)}`;
    }
    case "final": return tr(lang, "finalQuestion");
  }
}

/** Two suggestions the visitor has not marked as favourites yet, near where they are. */
export function recommend(current: Stop, favs: string[], gateOpened: boolean): Stop[] {
  const i = STOPS.indexOf(current);
  const pool = STOPS.filter((s) => (s.kind === "exhibit" || (gateOpened && s.kind === "fexhibit")) && !favs.includes(s.id) && s.id !== current.id);
  pool.sort((a, b) => Math.abs(STOPS.indexOf(a) - i) - Math.abs(STOPS.indexOf(b) - i));
  const out: Stop[] = [];
  for (const s of pool) {
    if (!out.some((o) => (o.hall ?? o.gallery) === (s.hall ?? s.gallery))) out.push(s);
    if (out.length === 2) break;
  }
  return out;
}

/** Context sent to the optional AI endpoint (labels only, no personal data). */
export function contextFor(stops: Stop[], lang: Lang) {
  return stops.map((s) => {
    if (s.exhibit) {
      const e = s.exhibit;
      return { id: e.id, kind: "real", title: e.title[lang], date: e.date[lang], by: e.by[lang], context: e.context[lang], how: e.how[lang], contribution: e.contribution[lang] };
    }
    if (s.fexhibit) {
      const e = s.fexhibit;
      return { id: e.id, kind: "imagined-2046-scenario", title: e.title[lang], year: e.year, problem: e.problem[lang], principle: e.principle[lang], foundations: e.foundations[lang], benefits: e.benefits[lang], limits: e.limits[lang] };
    }
    const n = s.hall?.name ?? s.gallery?.name;
    return { id: s.id, kind: s.kind, title: n ? n[lang] : s.kind };
  });
}

export async function askServer(question: string, lang: Lang, context: unknown[]): Promise<string | null> {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    const r = await fetch("/api/echo", {
      method: "POST", headers: { "content-type": "application/json" }, signal: ctrl.signal,
      body: JSON.stringify({ question, lang, context }),
    });
    clearTimeout(timer);
    if (!r.ok) return null;
    const j = await r.json();
    return typeof j.text === "string" && j.text ? j.text : null;
  } catch {
    return null;
  }
}

/** The guided tour: an ordered list of stops ECHO narrates. */
export function tourStops(): Stop[] {
  const out: Stop[] = [STOPS[0]];
  for (const h of HISTORY) {
    out.push(STOPS.find((s) => s.id === `hall-${h.id}`)!);
    out.push(STOPS.find((s) => s.id === `ex-${h.exhibits[0].id}`)!);
  }
  out.push(STOPS.find((s) => s.kind === "gate")!);
  out.push(STOPS.find((s) => s.kind === "welcome")!);
  for (const g of FUTURE) {
    out.push(STOPS.find((s) => s.id === `gal-${g.id}`)!);
    out.push(STOPS.find((s) => s.id === `fx-${g.exhibits[0].id}`)!);
  }
  out.push(STOPS.find((s) => s.kind === "final")!);
  return out;
}

export function tourText(stop: Stop, lang: Lang) {
  if (stop.kind === "entrance") return tr(lang, "tourIntro");
  if (stop.kind === "gate") return tr(lang, "tourGate");
  if (stop.kind === "final") return tr(lang, "tourEnd");
  return describe(stop, lang);
}
