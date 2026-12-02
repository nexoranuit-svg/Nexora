import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { MEDIA_BUCKET, UPLOAD_BUCKET, publicMediaUrl, supabase } from "../lib/supabase";
import { FUTURE_ITEMS, MUSEUM, PAST, BY_SLUG, hallsOf, pathOf } from "../lib/content";
import { Link } from "react-router-dom";
import "../styles/admin.css";

/* Security model: this page only offers tools. Every write is enforced server-side by
   Row Level Security (public.is_admin()), so hiding or bypassing this UI grants nothing. */

type Tab = "stats" | "submissions" | "collection";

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

  const tabs: [Tab, string][] = [["stats", "Statistiques"], ["submissions", "Propositions"], ["collection", "Collection"]];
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
        {tab === "submissions" && <Submissions say={say} ask={confirm.ask} />}
        {tab === "collection" && <Collection />}
      </div>
      {confirm.node}
    </div>
  );
}

/* ───────────── Collection (read-only) ───────────── */
function Collection() {
  return (
    <section>
      <p className="panel">
        La collection bilingue (français / arabe) est versionnée avec le code du site (<code>src/data/</code>) :
        chaque modification passe par une relecture et un déploiement. Les anciennes fiches de la table
        <code> inventions</code> sont conservées intactes dans Supabase mais ne sont plus affichées.
      </p>
      {(["past", "future"] as const).map((w) => (
        <div key={w}>
          <h2>{w === "past" ? `Aile du Passé · ${PAST.length} réalisations réelles` : `Aile du Futur · ${FUTURE_ITEMS.length} scénarios imaginés`}</h2>
          <table className="table">
            <thead><tr><th>Année</th><th>Titre (FR)</th><th>Titre (AR)</th><th>Salle</th>{w === "past" && <th>Sources</th>}</tr></thead>
            <tbody>
              {hallsOf(w).flatMap((h) => MUSEUM.items.filter((i) => i.hall === h.id).map((i) => (
                <tr key={i.slug}>
                  <td>{i.year}</td>
                  <td><Link to={pathOf(i)}>{i.icon} {i.title.fr}</Link></td>
                  <td dir="rtl" lang="ar">{i.title.ar}</td>
                  <td>{h.name.fr}</td>
                  {i.world === "past" && <td>{i.sources.length}</td>}
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      ))}
    </section>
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
      const [sub, pv] = await Promise.all([
        supabase.from("submissions").select("status"),
        supabase.from("page_views").select("world,invention_slug,created_at").gte("created_at", since).limit(10000),
      ]);
      const count = (arr: any[] | null, key: string) => Object.entries((arr ?? []).reduce((m: Record<string, number>, r) => ((m[r[key] ?? "—"] = (m[r[key] ?? "—"] ?? 0) + 1), m), {})) as [string, number][];
      const top = count((pv.data ?? []).filter((p: any) => p.invention_slug), "invention_slug").sort((a, b) => b[1] - a[1]).slice(0, 10).map(([k, v]) => [BY_SLUG.get(k)?.title.fr ?? k, v] as [string, number]);
      const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(Date.now() - (13 - i) * 864e5); return d.toISOString().slice(0, 10); });
      const perDay = days.map((d) => [d.slice(5), (pv.data ?? []).filter((p: any) => p.created_at.startsWith(d)).length] as [string, number]);
      setS({
        sub: count(sub.data, "status"), worlds: count(pv.data, "world"), top, perDay,
        views: pv.data?.length ?? 0,
      });
    })();
  }, []);
  if (!s) return <p role="status">Calcul…</p>;
  return (
    <div className="stats">
      <div className="kpis">
        <div className="kpi"><strong>{PAST.length}</strong><span>Réalisations réelles (FR / AR)</span></div>
        <div className="kpi"><strong>{FUTURE_ITEMS.length}</strong><span>Scénarios imaginés (FR / AR)</span></div>
        <div className="kpi"><strong>{s.sub.find((x: any) => x[0] === "pending")?.[1] ?? 0}</strong><span>Propositions en attente</span></div>
        <div className="kpi"><strong>{s.views}</strong><span>Pages vues (30 jours)</span></div>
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

/* ───────────── Submissions (moderation) ───────────── */
interface Sub { id: string; title: string; description: string; problem: string; category_id: string | null; world: "past" | "future"; image_path: string | null; author_name: string | null; status: string; reviewer_note: string | null; public_image_url: string | null; created_at: string }

function Submissions({ say, ask }: { say: (m: string) => void; ask: (t: string) => Promise<boolean> }) {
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
                <button className="btn-ghost sm danger" onClick={() => remove(s)}>Supprimer</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

