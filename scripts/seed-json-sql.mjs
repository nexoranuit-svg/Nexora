// Génère des lots SQL compacts (JSON → jsonb_to_recordset) pour charger le contenu dans Supabase.
// Usage : node scripts/seed-json-sql.mjs  → supabase/seed-batches/batchN.sql (idempotent)
import { writeFileSync, mkdirSync } from "node:fs";
import { PAST, FUTURE } from "../src/data/seed.js";

const dir = process.argv[2] || "supabase/seed-batches";
mkdirSync(dir, { recursive: true });

const rows = [
  ...PAST.map((p, i) => ({ ...p, world: "past", sort: i })),
  ...FUTURE.map((f, i) => ({ ...f, world: "future", date_type: "concept", date_label: `Concept imaginé pour ${f.year}`, sort: i })),
].map((r) => ({
  s: r.slug, w: r.world, f: !!r.featured, t: r.title, y: r.year, dl: r.date_label, dt: r.date_type, c: r.category, co: r.country,
  iv: r.inventor, ic: r.icon, su: r.summary, st: r.story, hw: r.how_it_works, pr: r.problem, im: r.impact ?? null, be: r.benefits ?? null,
  ri: r.risks ?? null, ma: r.maturity ?? null, mo: r.model ?? null, re: r.related ?? null, wk: r.wiki ?? null, so: r.sort, src: r.sources ?? [],
}));

const slugs = new Set(rows.map((r) => r.s));
if (slugs.size !== rows.length) throw new Error("slug dupliqué");
for (const r of rows) if (r.re && !slugs.has(r.re)) throw new Error("related inconnu : " + r.s);
for (const r of rows) if (r.w === "past" && (r.y > 2026 || !r.src.length)) throw new Error("œuvre réelle invalide : " + r.s);

const batches = [];
let cur = [], size = 0;
for (const r of rows) {
  const n = JSON.stringify(r).length;
  if (size + n > 24000 && cur.length) { batches.push(cur); cur = []; size = 0; }
  cur.push(r); size += n;
}
batches.push(cur);

batches.forEach((b, i) => {
  const json = JSON.stringify(b);
  if (json.includes("$J$")) throw new Error("délimiteur présent dans le contenu");
  writeFileSync(`${dir}/batch${i}.sql`, `with d as (select * from jsonb_to_recordset($J$${json}$J$::jsonb) as x(s text,w text,f bool,t text,y int,dl text,dt text,c text,co text,iv text,ic text,su text,st text,hw text,pr text,im text,be text,ri text,ma int,mo text,re text,wk text,so int,src jsonb)),
ins as (insert into public.inventions(slug,world,featured,title,year,date_label,date_type,category_id,country,inventor,icon,summary,story,how_it_works,problem,impact,benefits,risks,maturity,model,related_slug,wiki,sort)
  select s,w,f,t,y,dl,dt,c,co,iv,ic,su,st,hw,pr,im,be,ri,ma,mo,re,wk,so from d on conflict (slug) do nothing returning id,slug)
insert into public.sources(invention_id,label,url,sort)
  select ins.id, e->>0, e->>1, (o-1)::int from ins join d on d.s=ins.slug cross join lateral jsonb_array_elements(d.src) with ordinality as a(e,o);
`);
});
console.log("lots :", batches.map((b) => b.length), "tailles :", batches.map((b) => JSON.stringify(b).length));
