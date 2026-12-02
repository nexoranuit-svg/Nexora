import { useEffect, useState, type FormEvent } from "react";
import { supabase, UPLOAD_BUCKET, withTimeout } from "../lib/supabase";
import { useStore } from "../lib/store";
import "../styles/future.css";

interface Idea { id: string; title: string; description: string; problem: string; category_id: string | null; world: "past" | "future"; author_name: string | null; image_url: string | null; created_at: string }

const TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX = 2 * 1024 * 1024;

export default function Lab() {
  const { content, restore } = useStore();
  const [ideas, setIdeas] = useState<Idea[] | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [world, setWorld] = useState<"future" | "past">("future");

  useEffect(() => { document.title = "Laboratoire d'innovation · Humanity — Beyond Time"; }, []);
  useEffect(() => {
    withTimeout(supabase.rpc("approved_ideas"), 7000)
      .then(({ data }) => setIdeas((data as Idea[]) ?? []))
      .catch(() => setIdeas([]));
  }, []);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  const pick = (f: File | null) => {
    setErr("");
    if (!f) { setFile(null); setPreview(null); return; }
    if (!TYPES.includes(f.type)) { setErr("Image refusée : formats acceptés JPEG, PNG ou WebP."); return; }
    if (f.size > MAX) { setErr("Image trop lourde : 2 Mo maximum."); return; }
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const title = String(fd.get("title") ?? "").trim();
    const description = String(fd.get("description") ?? "").trim();
    const problem = String(fd.get("problem") ?? "").trim();
    const category_id = String(fd.get("category") || "");
    if (title.length < 3 || description.length < 10 || problem.length < 5 || !category_id) {
      setErr("Merci de compléter le titre (3 caractères min.), la description (10 min.), le problème résolu (5 min.) et la salle.");
      return;
    }
    if (String(fd.get("website") ?? "")) return; // honeypot against bots
    setState("sending"); setErr("");
    try {
      let image_path: string | null = null;
      let imageFailed = false;
      if (file) {
        const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
        image_path = `pending/${crypto.randomUUID()}.${ext}`;
        const up = await withTimeout(supabase.storage.from(UPLOAD_BUCKET).upload(image_path, file, { contentType: file.type, upsert: false }), 20000).catch((e) => ({ error: e }));
        if (up.error) { image_path = null; imageFailed = true; }
      }
      const { error } = await withTimeout(supabase.from("submissions").insert({
        title, description, problem, world,
        category_id,
        author_name: String(fd.get("author") ?? "").trim().slice(0, 60) || null,
        image_path,
      }), 10000);
      if (error) throw error;
      setState("done");
      if (imageFailed) setErr("Votre idée est envoyée, mais l'image n'a pas pu être transmise.");
      restore(10, "Idée envoyée");
      form.reset();
      pick(null);
    } catch {
      setState("error");
      setErr("L'envoi a échoué (connexion au serveur impossible). Votre texte est conservé : réessayez dans un instant.");
    }
  };

  return (
    <div className="future lab">
      <section className="wrap f-hero-lab">
        <p className="kicker">Innovation Lab</p>
        <h1>Le laboratoire d'innovation</h1>
        <p className="lead">Proposez une invention réelle que le musée devrait exposer, ou imaginez une invention du futur. Chaque proposition est relue par l'équipe du musée avant publication.</p>
      </section>

      <div className="wrap lab-grid">
        <form className="glass lab-form" onSubmit={submit} noValidate>
          <h2>Proposer une idée</h2>
          <fieldset className="seg">
            <legend>Type de proposition</legend>
            <label className={world === "future" ? "on" : ""}><input type="radio" name="world" value="future" checked={world === "future"} onChange={() => setWorld("future")} /> ✦ Invention du futur (imaginée)</label>
            <label className={world === "past" ? "on" : ""}><input type="radio" name="world" value="past" checked={world === "past"} onChange={() => setWorld("past")} /> ✓ Réalisation réelle (2006–2026)</label>
          </fieldset>
          {world === "past" && <p className="hint">Pour une réalisation réelle, indiquez la date et une source fiable dans la description : elle sera vérifiée avant publication.</p>}
          <label>Nom de l'invention *<input name="title" required minLength={3} maxLength={100} /></label>
          <label>Description *<textarea name="description" required minLength={10} maxLength={1200} rows={4} /></label>
          <label>Quel problème résout-elle ? *<textarea name="problem" required minLength={5} maxLength={600} rows={2} /></label>
          <label>Salle *
            <select name="category" defaultValue="" required>
              <option value="" disabled>Choisir une salle</option>
              {content?.categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </label>
          <label>Votre prénom ou pseudo (facultatif, sera affiché)<input name="author" maxLength={60} autoComplete="nickname" /></label>
          <label className="hp" aria-hidden="true">Site web<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <label>Image (facultative · JPEG, PNG ou WebP · 2 Mo max.)
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => pick(e.target.files?.[0] ?? null)} />
          </label>
          {preview && <img className="lab-preview" src={preview} alt="Aperçu de l'image choisie" />}
          <p className="muted">N'envoyez pas de photo de personnes identifiables ni d'informations personnelles.</p>
          <div aria-live="polite">
            {err && <p className="error">{err}</p>}
            {state === "done" && <p className="success">Merci ! Votre idée est en attente de modération. Elle apparaîtra ici une fois validée.</p>}
          </div>
          <button className="btn" disabled={state === "sending"}>{state === "sending" ? "Envoi…" : "Envoyer au musée"}</button>
        </form>

        <section className="lab-gallery" aria-labelledby="ideas-title">
          <h2 id="ideas-title">Idées des visiteurs</h2>
          {ideas === null && <p role="status">Chargement…</p>}
          {ideas?.length === 0 && <p className="muted">Aucune idée publiée pour l'instant. Soyez le premier ou la première !</p>}
          <div className="idea-list">
            {ideas?.map((i) => (
              <article key={i.id} className="glass idea">
                {i.image_url && <img src={i.image_url} alt={`Illustration envoyée pour : ${i.title}`} loading="lazy" />}
                <span className={`badge ${i.world === "future" ? "badge-concept" : "badge-visitor"}`}>
                  {i.world === "future" ? "✦ Future concept · idée de visiteur" : "Proposition de visiteur · réalisation réelle signalée"}
                </span>
                <h3>{i.title}</h3>
                <p>{i.description}</p>
                <p className="muted"><strong>Problème :</strong> {i.problem}</p>
                <p className="muted">{i.author_name ? `Par ${i.author_name} · ` : ""}{new Date(i.created_at).toLocaleDateString("fr-FR")}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
