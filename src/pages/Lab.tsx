import { useEffect, useState, type FormEvent } from "react";
import { supabase, UPLOAD_BUCKET, withTimeout } from "../lib/supabase";
import { useStore } from "../lib/store";
import { useI18n } from "../i18n";
import type { StringKey } from "../i18n/strings";
import "../styles/future.css";

/** Category ids of the Supabase `categories` table (required by `submissions.category_id`). */
const CATEGORIES = ["technology", "medicine", "space", "energy", "communications", "engineering", "ai", "everyday"] as const;

interface Idea { id: string; title: string; description: string; problem: string; category_id: string | null; world: "past" | "future"; author_name: string | null; image_url: string | null; created_at: string }

const TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX = 2 * 1024 * 1024;

export default function Lab() {
  const { restore } = useStore();
  const { t, locale } = useI18n();
  const [ideas, setIdeas] = useState<Idea[] | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [world, setWorld] = useState<"future" | "past">("future");

  useEffect(() => { document.title = `${t("labKicker")} · ${t("siteName")}`; }, [t]);
  useEffect(() => {
    withTimeout(supabase.rpc("approved_ideas"), 7000)
      .then(({ data }) => setIdeas((data as Idea[]) ?? []))
      .catch(() => setIdeas([]));
  }, []);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  const pick = (f: File | null) => {
    setErr("");
    if (!f) { setFile(null); setPreview(null); return; }
    if (!TYPES.includes(f.type)) { setErr(t("labErrType")); return; }
    if (f.size > MAX) { setErr(t("labErrSize")); return; }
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
      setErr(t("labErrFields"));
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
      if (imageFailed) setErr(t("labImgFailed"));
      restore(10, t("labSent"));
      form.reset();
      pick(null);
    } catch {
      setState("error");
      setErr(t("labErrSend"));
    }
  };

  return (
    <div className="future lab">
      <section className="wrap f-hero-lab">
        <p className="kicker">{t("labKicker")}</p>
        <h1>{t("labTitle")}</h1>
        <p className="lead">{t("labLead")}</p>
      </section>

      <div className="wrap lab-grid">
        <form className="glass lab-form" onSubmit={submit} noValidate>
          <h2>{t("labForm")}</h2>
          <fieldset className="seg-choice">
            <legend>{t("labType")}</legend>
            <label className={world === "future" ? "on" : ""}><input type="radio" name="world" value="future" checked={world === "future"} onChange={() => setWorld("future")} /> ✦ {t("labTypeFuture")}</label>
            <label className={world === "past" ? "on" : ""}><input type="radio" name="world" value="past" checked={world === "past"} onChange={() => setWorld("past")} /> ✓ {t("labTypePast")}</label>
          </fieldset>
          {world === "past" && <p className="hint">{t("labPastHint")}</p>}
          <label>{t("labName")}<input name="title" required minLength={3} maxLength={100} /></label>
          <label>{t("labDesc")}<textarea name="description" required minLength={10} maxLength={1200} rows={4} /></label>
          <label>{t("labProblem")}<textarea name="problem" required minLength={5} maxLength={600} rows={2} /></label>
          <label>{t("labCat")}
            <select name="category" defaultValue="" required>
              <option value="" disabled>{t("labCatPick")}</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{t(`cat_${c}` as StringKey)}</option>)}
            </select>
          </label>
          <label>{t("labAuthor")}<input name="author" maxLength={60} autoComplete="nickname" /></label>
          <label className="hp" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <label>{t("labImage")}
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => pick(e.target.files?.[0] ?? null)} />
          </label>
          {preview && <img className="lab-preview" src={preview} alt={t("labPreview")} />}
          <p className="muted">{t("labPrivacy")}</p>
          <div aria-live="polite">
            {err && <p className="error">{err}</p>}
            {state === "done" && <p className="success">{t("labDone")}</p>}
          </div>
          <button className="btn" disabled={state === "sending"}>{state === "sending" ? t("labSending") : t("labSend")}</button>
        </form>

        <section className="lab-gallery" aria-labelledby="ideas-title">
          <h2 id="ideas-title">{t("labIdeas")}</h2>
          <p className="muted small">{t("labIdeaLang")}</p>
          {ideas === null && <p role="status">{t("loading")}</p>}
          {ideas?.length === 0 && <p className="muted">{t("labNoIdeas")}</p>}
          <div className="idea-list">
            {ideas?.map((i) => (
              <article key={i.id} className="glass idea">
                {i.image_url && <img src={i.image_url} alt={t("labIdeaImg", { t: i.title })} loading="lazy" />}
                <span className={`badge ${i.world === "future" ? "badge-concept" : "badge-visitor"}`}>
                  {i.world === "future" ? `✦ ${t("labIdeaFuture")}` : t("labIdeaPast")}
                </span>
                <h3 dir="auto">{i.title}</h3>
                <p dir="auto">{i.description}</p>
                <p className="muted" dir="auto"><strong>{t("labIdeaProblem")}</strong> {i.problem}</p>
                <p className="muted">{i.author_name ? `${t("labBy", { a: i.author_name })} · ` : ""}{new Date(i.created_at).toLocaleDateString(locale === "ar" ? "ar-u-nu-latn" : locale)}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
