import { useState, type FormEvent } from "react";
import { useI18n } from "../i18n";
import { useVisit } from "../museum/state";
import { IDEA_LIMITS, useIdeas } from "../museum/ideas";
import { FUTURE } from "../museum/future";

export default function FinalRoom({ onPassport }: { onPassport: () => void }) {
  const { t, tl } = useI18n();
  const { setIdea } = useVisit();
  const { wall, loading, submit } = useIdeas();
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error" | "invalid">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const v = {
      title: String(f.get("title") || "").trim(),
      description: String(f.get("description") || "").trim(),
      problem: String(f.get("problem") || "").trim(),
      category: String(f.get("category") || ""),
      author: String(f.get("author") || "").trim(),
    };
    const within = (s: string, [a, b]: readonly [number, number]) => s.length >= a && s.length <= b;
    if (!within(v.title, IDEA_LIMITS.title) || !within(v.description, IDEA_LIMITS.description) || !within(v.problem, IDEA_LIMITS.problem) || !within(v.author, IDEA_LIMITS.author) || !v.category) {
      setState("invalid");
      return;
    }
    setState("sending");
    const r = await submit(v);
    if (r === "ok") { setIdea(v.title); form.reset(); }
    setState(r);
  };

  return (
    <section className="final" aria-labelledby="final-title">
      <h2 id="final-title" className="final-title">{t("finalTitle")}</h2>
      <p className="final-q">{t("finalQuestion")}</p>
      <form className="idea-form" onSubmit={onSubmit} noValidate>
        <label>{t("ideaName")}<input name="title" required minLength={3} maxLength={100} autoComplete="off" /></label>
        <label>{t("ideaDesc")}<textarea name="description" required minLength={10} maxLength={1200} rows={3} /></label>
        <label>{t("ideaProblem")}<textarea name="problem" required minLength={5} maxLength={600} rows={2} /></label>
        <label>{t("ideaGallery")}
          <select name="category" required defaultValue="">
            <option value="" disabled>—</option>
            {FUTURE.map((g) => <option key={g.id} value={g.category}>{tl(g.name)}</option>)}
          </select>
        </label>
        <label>{t("ideaAuthor")}<input name="author" maxLength={60} autoComplete="nickname" /></label>
        <p className="note">{t("privacyNote")}</p>
        <button className="btn primary" disabled={state === "sending"}>{state === "sending" ? t("sending") : t("submitIdea")}</button>
        <p role="status" className={`form-msg ${state}`}>
          {state === "ok" && t("ideaSent")}
          {state === "error" && t("ideaError")}
          {state === "invalid" && t("ideaInvalid")}
        </p>
      </form>

      <h3>{t("wallTitle")}</h3>
      {loading && wall.length === 0 ? <p role="status">…</p> : wall.length === 0 ? <p>{t("wallEmpty")}</p> : (
        <ul className="idea-wall">
          {wall.slice(0, 30).map((i, k) => (
            <li key={i.id + k} className={i.mine ? "mine" : ""}>
              <b>{i.title}</b>
              <span>{i.description}</span>
              <small>{i.mine ? t("pendingTag") : i.author_name || t("anonymous")}</small>
            </li>
          ))}
        </ul>
      )}
      <button className="btn" onClick={onPassport}>🛂 {t("passport")}</button>
      <p className="closing">{t("closingLine")}</p>
    </section>
  );
}
