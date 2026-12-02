import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { MEDIA_BUCKET, UPLOAD_BUCKET, publicMediaUrl, supabase } from "../lib/supabase";
import { DATE_TYPE_LABEL, type Category, type DateType, type Invention, type Source } from "../lib/content";
import "../styles/admin.css";

/* Security model: this page only offers tools. Every write is enforced server-side by
   Row Level Security (public.is_admin()), so hiding or bypassing this UI grants nothing. */

type Tab = "stats" | "inventions" | "submissions" | "halls";

export default function Admin() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [admin, setAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    document.title = "Administration · Humanity — Beyond Time";
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  const real = session && !session.user.is_anonymous ? session : null;
  useEffect(() => {
    if (!real) { setAdmin(null); return; }
    supabase.rpc("is_admin").then(({ data, error }) => setAdmin(!error && data === true));
  }, [real?.user.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (session === undefined) return <div className="loading" role="status">Vérification…</div>;
  if (!real) return <Login />;
  if (admin === null) return <div className="loading" role="status">Vérification des droits…</div>;
  if (!admin) {
    return (
      <div className="wrap admin narrow">
        <h1>Accès refusé</h1>
        <p>Le compte <strong>{real.user.email}</strong> n'a pas les droits d'administration.</p>
        <p>Pour les obtenir, le propriétaire du projet doit ajouter cet identifiant à la table <code>public.admins</code> :</p>
        <p><code className="uid">{real.user.id}</code></p>
        <button className="btn" onClick={() => supabase.auth.signOut()}>Se déconnecter</button>
      </div>
    );
  }
  return <Dashboard email={real.user.email ?? ""} />;
}

function Login() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email")), password = String(fd.get("password"));
    setBusy(true); setMsg("");
    const r = mode === "in"
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${location.origin}/admin` } });
    setBusy(false);
    if (r.error) setMsg(r.error.message === "Invalid login credentials" ? "Identifiants incorrects." : r.error.message);
    else if (mode === "up" && !r.data.session) setMsg("Compte créé. Confirmez votre adresse via l'e-mail reçu, puis connectez-vous.");
  };
  return (
    <div className="wrap admin narrow">
      <h1>Administration du musée</h1>
      <p className="muted">Accès réservé. Les droits sont vérifiés par la base de données à chaque action.</p>
      <form className="panel form" onSubmit={submit}>
        <label>E-mail<input name="email" type="email" required autoComplete="username" /></label>
        <label>Mot de passe<input name="password" type="password" required minLength={8} autoComplete={mode === "in" ? "current-password" : "new-password"} /></label>
        <p role="alert" className="error">{msg}</p>
        <button className="btn" disabled={busy}>{mode === "in" ? "Se connecter" : "Créer le compte"}</button>
        <button type="button" className="link-btn" onClick={() => setMode(mode === "in" ? "up" : "in")}>
          {mode === "in" ? "Pas encore de compte ? En créer un" : "J'ai déjà un compte"}
        </button>
      </form>
    </div>
  );
}

/* ───────────── Confirm dialog ───────────── */
function useConfirm() {
  const [req, setReq] = useState<{ text: string; resolve: (b: boolean) => void } | null>(null);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (req && ref.current && !ref.current.open) ref.current.showModal(); }, [req]);
  const ask = useCallback((text: string) => new Promise<boolean>((resolve) => setReq({ text, resolve })), []);
  const close = (v: boolean) => { req?.resolve(v); ref.current?.close(); setReq(null); };
  const node = req ? (
    <dialog ref={ref} className="dialog" onCancel={() => close(false)} aria-labelledby="cf-title">
      <div className="dialog-inner">
        <h2 id="cf-title">Confirmer</h2>
        <p>{req.text}</p>
        <div className="row">
          <button className="btn danger" onClick={() => close(true)}>Oui, confirmer</button>
          <button className="btn-ghost" autoFocus onClick={() => close(false)}>Annuler</button>
        </div>
      </div>
    </dialog>
  ) : null;
  return { ask, node };
}

function Dashboard({ email }: { email: string }) {
  const [tab, setTab] = useState<Tab>("stats");
  const [flash, setFlash] = useState("");
  const confirm = useConfirm();
  const say = (m: string) => { setFlash(m); setTimeout(() => setFlash(""), 4000); };
  const [cats, setCats] = useState<Category[]>([]);
  const loadCats = useCallback(async () => {
    const { data } = await supabase.from("categories").select("*").order("sort");
    setCats((data as Category[]) ?? []);
  }, []);
  useEffect(() => { loadCats(); }, [loadCats]);
  const [draft, setDraft] = useState<Partial<Invention> | null>(null);

  const tabs: [Tab, string][] = [["stats", "Statistiques"], ["inventions", "Inventions"], ["submissions", "Propositions"], ["halls", "Salles"]];
  return (
    <div className="wrap admin">
      <header className="admin-head">
        <h1>Tableau de bord</h1>
        <p className="muted">Connecté : {email} · <button className="link-btn" onClick={() => supabase.auth.signOut()}>Se déconnecter</button></p>
      </header>
      <div role="tablist" className="tabs" aria-label="Sections d'administration">
        {tabs.map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? "on" : ""} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>
      <p className="flash" role="status" aria-live="polite">{flash}</p>
      <div role="tabpanel">
        {tab === "stats" && <Stats />}
        {tab === "inventions" && <Inventions cats={cats} say={say} ask={confirm.ask} draft={draft} clearDraft={() => setDraft(null)} />}
        {tab === "submissions" && <Submissions say={say} ask={confirm.ask} toDraft={(d) => { setDraft(d); setTab("inventions"); }} />}
        {tab === "halls" && <Halls cats={cats} reload={loadCats} say={say} ask={confirm.ask} />}
      </div>
      {confirm.node}
    </div>
  );
}

/* ───────────── Stats ───────────── */
function Bars({ rows }: { rows: [string, number][] }) {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return (
    <ul className="bars">
      {rows.map(([k, v]) => (
        <li key={k}><span className="bar-label">{k}</span><span className="bar"><span style={{ width: `${(v / max) * 100}%` }} /></span><span className="bar-val">{v}</span></li>
      ))}
    </ul>
  );
}

function Stats() {
  const [s, setS] = useState<any>(null);
  useEffect(() => {
    (async () => {
      const since = new Date(Date.now() - 30 * 864e5).toISOString();
      const [inv, sub, pv, fav, rat, stats] = await Promise.all([
        supabase.from("inventions").select("world,status,slug,title"),
        supabase.from("submissions").select("status"),
        supabase.from("page_views").select("world,invention_slug,created_at").gte("created_at", since).limit(10000),
        supabase.from("favorites").select("invention_id", { count: "exact", head: true }),
        supabase.from("ratings").select("invention_id", { count: "exact", head: true }),
        supabase.rpc("rating_stats"),
      ]);
      const count = (arr: any[] | null, key: string) => Object.entries((arr ?? []).reduce((m: Record<string, number>, r) => ((m[r[key] ?? "—"] = (m[r[key] ?? "—"] ?? 0) + 1), m), {})) as [string, number][];
      const titles = new Map((inv.data ?? []).map((i: any) => [i.slug, i.title]));
      const top = count((pv.data ?? []).filter((p: any) => p.invention_slug), "invention_slug").sort((a, b) => b[1] - a[1]).slice(0, 10).map(([k, v]) => [titles.get(k) ?? k, v] as [string, number]);
      const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(Date.now() - (13 - i) * 864e5); return d.toISOString().slice(0, 10); });
      const perDay = days.map((d) => [d.slice(5), (pv.data ?? []).filter((p: any) => p.created_at.startsWith(d)).length] as [string, number]);
      setS({
        inv: inv.data ?? [], sub: count(sub.data, "status"), worlds: count(pv.data, "world"), top, perDay,
        views: pv.data?.length ?? 0, fav: fav.count ?? 0, rat: rat.count ?? 0, rated: (stats.data as any[] | null)?.length ?? 0,
      });
    })();
  }, []);
  if (!s) return <p role="status">Calcul…</p>;
  const n = (w: string, st?: string) => s.inv.filter((i: any) => i.world === w && (!st || i.status === st)).length;
  return (
    <div className="stats">
      <div className="kpis">
        <div className="kpi"><strong>{n("past")}</strong><span>Réalisations réelles ({n("past", "draft")} brouillons)</span></div>
        <div className="kpi"><strong>{n("future")}</strong><span>Concepts du futur ({n("future", "draft")} brouillons)</span></div>
        <div className="kpi"><strong>{s.sub.find((x: any) => x[0] === "pending")?.[1] ?? 0}</strong><span>Propositions en attente</span></div>
        <div className="kpi"><strong>{s.views}</strong><span>Pages vues (30 jours)</span></div>
        <div className="kpi"><strong>{s.fav}</strong><span>Favoris</span></div>
        <div className="kpi"><strong>{s.rat}</strong><span>Notes ({s.rated} œuvres notées)</span></div>
      </div>
      <div className="stat-grid">
        <section className="panel"><h2>Visites par jour (14 jours)</h2><Bars rows={s.perDay} /></section>
        <section className="panel"><h2>Visites par aile (30 jours)</h2>{s.worlds.length ? <Bars rows={s.worlds} /> : <p className="muted">Pas encore de visite.</p>}</section>
        <section className="panel"><h2>Fiches les plus consultées</h2>{s.top.length ? <Bars rows={s.top} /> : <p className="muted">Pas encore de donnée.</p>}</section>
        <section className="panel"><h2>Propositions par statut</h2>{s.sub.length ? <Bars rows={s.sub} /> : <p className="muted">Aucune proposition.</p>}</section>
      </div>
    </div>
  );
}

/* ───────────── Inventions ───────────── */
const EMPTY: Partial<Invention & { status: string }> = { world: "past", status: "draft", featured: false, date_type: "invention", year: 2020, sources: [], icon: "💡" };

function Inventions({ cats, say, ask, draft, clearDraft }: { cats: Category[]; say: (m: string) => void; ask: (t: string) => Promise<boolean>; draft: Partial<Invention> | null; clearDraft: () => void }) {
  const [rows, setRows] = useState<(Invention & { status: string })[]>([]);
  const [edit, setEdit] = useState<Partial<Invention & { status: string }> | null>(null);
  const [q, setQ] = useState("");
  const [w, setW] = useState("all");
  const load = useCallback(async () => {
    const { data } = await supabase.from("inventions").select("*, sources(label,url,sort)").order("world").order("year");
    setRows(((data as any[]) ?? []).map((r) => ({ ...r, sources: [...r.sources].sort((a: any, b: any) => a.sort - b.sort) })));
  }, []);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { if (draft) { setEdit({ ...EMPTY, ...draft }); clearDraft(); } }, [draft, clearDraft]);

  const del = async (r: Invention) => {
    if (!(await ask(`Supprimer définitivement « ${r.title} » et ses sources ? Cette action est irréversible.`))) return;
    const { error } = await supabase.from("inventions").delete().eq("id", r.id);
    say(error ? `Erreur : ${error.message}` : "Fiche supprimée.");
    load();
  };
  const list = rows.filter((r) => (w === "all" || r.world === w) && (!q || r.title.toLowerCase().includes(q.toLowerCase()) || r.slug.includes(q.toLowerCase())));

  if (edit) return <InventionForm initial={edit} cats={cats} onDone={(m) => { setEdit(null); if (m) say(m); load(); }} />;
  return (
    <section>
      <div className="toolbar">
        <button className="btn" onClick={() => setEdit({ ...EMPTY })}>+ Nouvelle fiche</button>
        <input type="search" placeholder="Rechercher…" aria-label="Rechercher une fiche" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={w} onChange={(e) => setW(e.target.value)} aria-label="Filtrer par aile">
          <option value="all">Toutes les ailes</option><option value="past">Passé</option><option value="future">Futur</option>
        </select>
        <span className="muted">{list.length} fiches</span>
      </div>
      <table className="table">
        <thead><tr><th>Année</th><th>Titre</th><th>Aile</th><th>Salle</th><th>Statut</th><th>Sources</th><th><span className="sr">Actions</span></th></tr></thead>
        <tbody>
          {list.map((r) => (
            <tr key={r.id}>
              <td>{r.year}</td>
              <td>{r.icon} {r.title}{r.featured && <span className="tag">vedette</span>}</td>
              <td>{r.world === "past" ? "Passé" : "Futur"}</td>
              <td>{cats.find((c) => c.id === r.category_id)?.label}</td>
              <td><span className={`tag ${r.status}`}>{r.status === "published" ? "Publié" : "Brouillon"}</span></td>
              <td>{r.sources.length}</td>
              <td className="actions">
                <button className="btn-ghost sm" onClick={() => setEdit(r)}>Modifier</button>
                <button className="btn-ghost sm danger" onClick={() => del(r)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return <label className="field"><span>{label}</span>{children}{hint && <small>{hint}</small>}</label>;
}

function InventionForm({ initial, cats, onDone }: { initial: Partial<Invention & { status: string }>; cats: Category[]; onDone: (msg?: string) => void }) {
  const [v, setV] = useState<Partial<Invention & { status: string }>>(initial);
  const [sources, setSources] = useState<Source[]>(initial.sources ?? []);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k: string, val: unknown) => setV((o) => ({ ...o, [k]: val }));
  const future = v.world === "future";

  const upload = async (f: File | undefined) => {
    if (!f) return;
    if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(f.type) || f.size > 5 * 1024 * 1024) { setErr("Image : JPEG, PNG, WebP ou AVIF, 5 Mo max."); return; }
    setBusy(true);
    const path = `inventions/${(v.slug || "fiche")}-${Date.now()}.${f.name.split(".").pop()?.toLowerCase() || "jpg"}`;
    const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, f, { contentType: f.type });
    setBusy(false);
    if (error) setErr(`Envoi de l'image impossible : ${error.message}`);
    else set("image_url", publicMediaUrl(path));
  };

  const save = async (e: FormEvent) => {
    e.preventDefault();
    setErr("");
    const year = Number(v.year);
    if (!v.slug || !/^[a-z0-9-]{2,80}$/.test(v.slug)) return setErr("Identifiant (slug) : lettres minuscules, chiffres et tirets.");
    if (!v.title || !v.summary || !v.category_id) return setErr("Titre, résumé et salle sont obligatoires.");
    if (future && (year < 2027 || year > 2100)) return setErr("Un concept du futur doit être daté entre 2027 et 2100.");
    if (!future && (year < 1900 || year > 2026)) return setErr("Une réalisation réelle doit être datée au plus tard en 2026.");
    if (!future && v.status === "published" && !sources.filter((s) => s.url).length) return setErr("Une réalisation réelle publiée doit avoir au moins une source.");
    if (sources.some((s) => s.url && !/^https?:\/\//.test(s.url))) return setErr("Chaque source doit être une adresse http(s).");
    const row = {
      slug: v.slug, world: v.world, status: v.status ?? "draft", featured: !!v.featured, title: v.title, year,
      date_label: future ? `Concept imaginé pour ${year}` : v.date_label || String(year),
      date_type: future ? "concept" : (v.date_type === "concept" ? "invention" : v.date_type),
      category_id: v.category_id, country: v.country ?? "", inventor: v.inventor ?? "", icon: v.icon || "💡",
      summary: v.summary, story: v.story ?? "", how_it_works: v.how_it_works ?? "", problem: v.problem ?? "",
      impact: future ? null : v.impact || null, benefits: future ? v.benefits || null : null, risks: future ? v.risks || null : null,
      maturity: future ? Number(v.maturity) || 1 : null, model: future ? v.model || "orb" : null,
      related_slug: v.related_slug || null, wiki: v.wiki || null, image_url: v.image_url || null, image_credit: v.image_credit || null,
      sort: Number(v.sort) || 0,
    };
    setBusy(true);
    const res = v.id
      ? await supabase.from("inventions").update(row).eq("id", v.id).select("id").single()
      : await supabase.from("inventions").insert(row).select("id").single();
    if (res.error) { setBusy(false); return setErr(res.error.message.includes("duplicate") ? "Ce slug existe déjà." : res.error.message); }
    const id = res.data.id as string;
    const del = await supabase.from("sources").delete().eq("invention_id", id);
    const clean = sources.filter((s) => s.label && s.url).map((s, i) => ({ invention_id: id, label: s.label, url: s.url, sort: i }));
    const ins = clean.length ? await supabase.from("sources").insert(clean) : { error: null };
    setBusy(false);
    if (del.error || ins.error) return setErr(`Fiche enregistrée, mais erreur sur les sources : ${(del.error || ins.error)!.message}`);
    onDone(v.id ? "Fiche mise à jour." : "Fiche créée.");
  };

  return (
    <form className="panel form inv-form" onSubmit={save}>
      <h2>{v.id ? `Modifier : ${initial.title}` : "Nouvelle fiche"}</h2>
      <div className="grid2">
        <Field label="Aile">
          <select value={v.world} onChange={(e) => set("world", e.target.value)}>
            <option value="past">Passé · réalisation réelle</option><option value="future">Futur · concept imaginé</option>
          </select>
        </Field>
        <Field label="Statut">
          <select value={v.status ?? "draft"} onChange={(e) => set("status", e.target.value)}>
            <option value="draft">Brouillon (invisible)</option><option value="published">Publié</option>
          </select>
        </Field>
        <Field label="Titre *"><input value={v.title ?? ""} onChange={(e) => set("title", e.target.value)} required /></Field>
        <Field label="Slug (URL) *" hint="ex. vaccins-arnm"><input value={v.slug ?? ""} onChange={(e) => set("slug", e.target.value.toLowerCase())} required pattern="[a-z0-9-]{2,80}" /></Field>
        <Field label="Année *"><input type="number" value={v.year ?? ""} onChange={(e) => set("year", e.target.value)} required /></Field>
        {!future && (
          <Field label="Nature de la date">
            <select value={v.date_type} onChange={(e) => set("date_type", e.target.value as DateType)}>
              {(["invention", "discovery", "launch", "approval", "milestone"] as DateType[]).map((d) => <option key={d} value={d}>{DATE_TYPE_LABEL[d]}</option>)}
            </select>
          </Field>
        )}
        {!future && <Field label="Libellé de date" hint="ex. 16 novembre 2023 : première autorisation"><input value={v.date_label ?? ""} onChange={(e) => set("date_label", e.target.value)} /></Field>}
        <Field label="Salle *">
          <select value={v.category_id ?? ""} onChange={(e) => set("category_id", e.target.value)} required>
            <option value="">—</option>{cats.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </Field>
        <Field label="Pays"><input value={v.country ?? ""} onChange={(e) => set("country", e.target.value)} /></Field>
        <Field label={future ? "Porteurs imaginés" : "Auteurs / inventeurs"}><input value={v.inventor ?? ""} onChange={(e) => set("inventor", e.target.value)} /></Field>
        <Field label="Icône (emoji)"><input value={v.icon ?? ""} onChange={(e) => set("icon", e.target.value)} maxLength={8} /></Field>
        <Field label="Ordre"><input type="number" value={v.sort ?? 0} onChange={(e) => set("sort", e.target.value)} /></Field>
        <label className="field check"><input type="checkbox" checked={!!v.featured} onChange={(e) => set("featured", e.target.checked)} /> <span>Mettre en vedette</span></label>
      </div>
      <Field label="Résumé *"><textarea rows={2} value={v.summary ?? ""} onChange={(e) => set("summary", e.target.value)} required /></Field>
      <Field label={future ? "Histoire imaginée" : "Histoire"}><textarea rows={3} value={v.story ?? ""} onChange={(e) => set("story", e.target.value)} /></Field>
      <Field label="Fonctionnement"><textarea rows={3} value={v.how_it_works ?? ""} onChange={(e) => set("how_it_works", e.target.value)} /></Field>
      <Field label="Problème résolu"><textarea rows={2} value={v.problem ?? ""} onChange={(e) => set("problem", e.target.value)} /></Field>
      {!future && <Field label="Impact"><textarea rows={2} value={v.impact ?? ""} onChange={(e) => set("impact", e.target.value)} /></Field>}
      {future && (
        <div className="grid2">
          <Field label="Bénéfices"><textarea rows={2} value={v.benefits ?? ""} onChange={(e) => set("benefits", e.target.value)} /></Field>
          <Field label="Risques"><textarea rows={2} value={v.risks ?? ""} onChange={(e) => set("risks", e.target.value)} /></Field>
          <Field label="Maturité (1–5)"><input type="number" min={1} max={5} value={v.maturity ?? 1} onChange={(e) => set("maturity", e.target.value)} /></Field>
          <Field label="Modèle 3D">
            <select value={v.model ?? "orb"} onChange={(e) => set("model", e.target.value)}>
              {["orb", "robot", "helix", "ring", "prism", "tower", "reef", "drop", "house", "drone", "station", "planet", "city"].map((m) => <option key={m}>{m}</option>)}
            </select>
          </Field>
          <Field label="Inspiré de (slug d'une fiche réelle)"><input value={v.related_slug ?? ""} onChange={(e) => set("related_slug", e.target.value)} /></Field>
        </div>
      )}
      <div className="grid2">
        <Field label="Article Wikipedia (anglais) pour l'image" hint="ex. CRISPR_gene_editing"><input value={v.wiki ?? ""} onChange={(e) => set("wiki", e.target.value)} /></Field>
        <Field label="Image du musée (remplace Wikipedia)">
          <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(e) => upload(e.target.files?.[0])} />
        </Field>
        {v.image_url && (
          <div className="img-row">
            <img src={v.image_url} alt="Image actuelle" />
            <Field label="Crédit de l'image"><input value={v.image_credit ?? ""} onChange={(e) => set("image_credit", e.target.value)} /></Field>
            <button type="button" className="btn-ghost sm" onClick={() => set("image_url", null)}>Retirer l'image</button>
          </div>
        )}
      </div>
      <fieldset className="sources-edit">
        <legend>Sources {future ? "(facultatives)" : "(au moins une pour publier)"}</legend>
        {sources.map((s, i) => (
          <div key={i} className="src-row">
            <input aria-label={`Libellé de la source ${i + 1}`} placeholder="Libellé" value={s.label} onChange={(e) => setSources(sources.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} />
            <input aria-label={`Adresse de la source ${i + 1}`} placeholder="https://…" type="url" value={s.url} onChange={(e) => setSources(sources.map((x, j) => (j === i ? { ...x, url: e.target.value } : x)))} />
            <button type="button" className="btn-ghost sm danger" onClick={() => setSources(sources.filter((_, j) => j !== i))} aria-label={`Retirer la source ${i + 1}`}>✕</button>
          </div>
        ))}
        <button type="button" className="btn-ghost sm" onClick={() => setSources([...sources, { label: "", url: "" }])}>+ Ajouter une source</button>
      </fieldset>
      <p role="alert" className="error">{err}</p>
      <div className="row">
        <button className="btn" disabled={busy}>{busy ? "Enregistrement…" : "Enregistrer"}</button>
        <button type="button" className="btn-ghost" onClick={() => onDone()}>Annuler</button>
      </div>
    </form>
  );
}

/* ───────────── Submissions (moderation) ───────────── */
interface Sub { id: string; title: string; description: string; problem: string; category_id: string | null; world: "past" | "future"; image_path: string | null; author_name: string | null; status: string; reviewer_note: string | null; public_image_url: string | null; created_at: string }

function Submissions({ say, ask, toDraft }: { say: (m: string) => void; ask: (t: string) => Promise<boolean>; toDraft: (d: Partial<Invention>) => void }) {
  const [status, setStatus] = useState("pending");
  const [rows, setRows] = useState<Sub[] | null>(null);
  const [imgs, setImgs] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const load = useCallback(async () => {
    const { data } = await supabase.from("submissions").select("*").eq("status", status).order("created_at", { ascending: false });
    setRows((data as Sub[]) ?? []);
    const paths = ((data as Sub[]) ?? []).filter((s) => s.image_path && !s.public_image_url).map((s) => s.image_path!) ;
    if (paths.length) {
      const { data: signed } = await supabase.storage.from(UPLOAD_BUCKET).createSignedUrls(paths, 600);
      const m: Record<string, string> = {};
      signed?.forEach((x) => { if (x.signedUrl && x.path) m[x.path] = x.signedUrl; });
      setImgs(m);
    }
  }, [status]);
  useEffect(() => { load(); }, [load]);

  const review = async (s: Sub, next: "approved" | "rejected") => {
    let public_image_url: string | null = s.public_image_url;
    if (next === "approved" && s.image_path && !public_image_url) {
      // Copy the moderated image into the public bucket; the private upload stays private.
      const dl = await supabase.storage.from(UPLOAD_BUCKET).download(s.image_path);
      if (dl.error) return say(`Image illisible : ${dl.error.message}`);
      const dest = `ideas/${s.id}.${s.image_path.split(".").pop()}`;
      const up = await supabase.storage.from(MEDIA_BUCKET).upload(dest, dl.data, { contentType: dl.data.type, upsert: true });
      if (up.error) return say(`Copie de l'image impossible : ${up.error.message}`);
      public_image_url = publicMediaUrl(dest);
    }
    const { error } = await supabase.from("submissions").update({
      status: next, reviewed_at: new Date().toISOString(), reviewer_note: notes[s.id] || null,
      public_image_url: next === "approved" ? public_image_url : null,
    }).eq("id", s.id);
    say(error ? `Erreur : ${error.message}` : next === "approved" ? "Proposition publiée dans le laboratoire." : "Proposition refusée.");
    load();
  };
  const remove = async (s: Sub) => {
    if (!(await ask(`Supprimer définitivement la proposition « ${s.title} » et son image ?`))) return;
    if (s.image_path) await supabase.storage.from(UPLOAD_BUCKET).remove([s.image_path]);
    if (s.public_image_url) await supabase.storage.from(MEDIA_BUCKET).remove([`ideas/${s.id}.${s.image_path?.split(".").pop()}`]);
    const { error } = await supabase.from("submissions").delete().eq("id", s.id);
    say(error ? `Erreur : ${error.message}` : "Proposition supprimée.");
    load();
  };

  return (
    <section>
      <div className="toolbar">
        {[["pending", "En attente"], ["approved", "Publiées"], ["rejected", "Refusées"]].map(([k, l]) => (
          <button key={k} className={`chip ${status === k ? "on" : ""}`} aria-pressed={status === k} onClick={() => setStatus(k)}>{l}</button>
        ))}
      </div>
      {rows === null && <p role="status">Chargement…</p>}
      {rows?.length === 0 && <p className="muted">Aucune proposition dans cette liste.</p>}
      <div className="subs">
        {rows?.map((s) => (
          <article key={s.id} className="panel sub">
            {(s.public_image_url || (s.image_path && imgs[s.image_path])) && <img src={s.public_image_url || imgs[s.image_path!]} alt={`Image envoyée : ${s.title}`} />}
            <div>
              <p className="muted">{s.world === "future" ? "✦ Idée du futur" : "✓ Réalisation réelle signalée (à vérifier)"} · {new Date(s.created_at).toLocaleString("fr-FR")} · {s.author_name || "anonyme"}</p>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <p><strong>Problème :</strong> {s.problem}</p>
              {s.reviewer_note && <p className="muted">Note : {s.reviewer_note}</p>}
              <label className="field"><span>Note de modération (privée)</span><input value={notes[s.id] ?? ""} onChange={(e) => setNotes({ ...notes, [s.id]: e.target.value })} /></label>
              <div className="row">
                {s.status !== "approved" && <button className="btn sm" onClick={() => review(s, "approved")}>Approuver et publier</button>}
                {s.status !== "rejected" && <button className="btn-ghost sm" onClick={() => review(s, "rejected")}>Refuser</button>}
                <button className="btn-ghost sm" onClick={() => toDraft({
                  world: s.world, title: s.title, summary: s.description.slice(0, 300), problem: s.problem, story: s.description,
                  category_id: s.category_id ?? undefined, year: s.world === "future" ? 2035 : 2020, date_type: s.world === "future" ? "concept" : "invention",
                  inventor: s.author_name ? `Idée de ${s.author_name}` : "Idée d'un visiteur", image_url: s.public_image_url, sources: [],
                  slug: s.title.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60),
                })}>Créer une fiche (brouillon)</button>
                <button className="btn-ghost sm danger" onClick={() => remove(s)}>Supprimer</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ───────────── Halls (categories) ───────────── */
function Halls({ cats, reload, say, ask }: { cats: Category[]; reload: () => void; say: (m: string) => void; ask: (t: string) => Promise<boolean> }) {
  const [rows, setRows] = useState<Category[]>(cats);
  useEffect(() => setRows(cats), [cats]);
  const [nw, setNw] = useState<Category>({ id: "", label: "", icon: "🏛️", description: "", sort: cats.length + 1 });
  const dirty = useMemo(() => new Set(rows.filter((r) => JSON.stringify(r) !== JSON.stringify(cats.find((c) => c.id === r.id))).map((r) => r.id)), [rows, cats]);
  const upd = (id: string, k: keyof Category, v: string) => setRows(rows.map((r) => (r.id === id ? { ...r, [k]: k === "sort" ? Number(v) : v } : r)));
  const save = async (r: Category) => {
    const { error } = await supabase.from("categories").update({ label: r.label, icon: r.icon, description: r.description, sort: r.sort }).eq("id", r.id);
    say(error ? `Erreur : ${error.message}` : "Salle mise à jour."); reload();
  };
  const del = async (r: Category) => {
    if (!(await ask(`Supprimer la salle « ${r.label} » ? Impossible si des fiches y sont encore rattachées.`))) return;
    const { error } = await supabase.from("categories").delete().eq("id", r.id);
    say(error ? "Suppression impossible : des fiches ou propositions utilisent encore cette salle." : "Salle supprimée."); reload();
  };
  const add = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^[a-z0-9-]{2,40}$/.test(nw.id)) return say("Identifiant : minuscules, chiffres et tirets.");
    const { error } = await supabase.from("categories").insert(nw);
    say(error ? `Erreur : ${error.message}` : "Salle créée."); if (!error) setNw({ id: "", label: "", icon: "🏛️", description: "", sort: cats.length + 2 }); reload();
  };
  return (
    <section>
      <table className="table halls">
        <thead><tr><th>Ordre</th><th>Icône</th><th>Nom</th><th>Description</th><th><span className="sr">Actions</span></th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td><input type="number" aria-label="Ordre" value={r.sort} onChange={(e) => upd(r.id, "sort", e.target.value)} className="xs" /></td>
              <td><input aria-label="Icône" value={r.icon} onChange={(e) => upd(r.id, "icon", e.target.value)} className="xs" /></td>
              <td><input aria-label="Nom" value={r.label} onChange={(e) => upd(r.id, "label", e.target.value)} /></td>
              <td><input aria-label="Description" value={r.description} onChange={(e) => upd(r.id, "description", e.target.value)} /></td>
              <td className="actions">
                <button className="btn sm" disabled={!dirty.has(r.id)} onClick={() => save(r)}>Enregistrer</button>
                <button className="btn-ghost sm danger" onClick={() => del(r)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <form className="panel form" onSubmit={add}>
        <h2>Nouvelle salle</h2>
        <div className="grid2">
          <Field label="Identifiant"><input value={nw.id} onChange={(e) => setNw({ ...nw, id: e.target.value.toLowerCase() })} required /></Field>
          <Field label="Nom"><input value={nw.label} onChange={(e) => setNw({ ...nw, label: e.target.value })} required /></Field>
          <Field label="Icône"><input value={nw.icon} onChange={(e) => setNw({ ...nw, icon: e.target.value })} /></Field>
          <Field label="Ordre"><input type="number" value={nw.sort} onChange={(e) => setNw({ ...nw, sort: Number(e.target.value) })} /></Field>
        </div>
        <Field label="Description"><input value={nw.description} onChange={(e) => setNw({ ...nw, description: e.target.value })} /></Field>
        <button className="btn">Créer la salle</button>
      </form>
    </section>
  );
}
