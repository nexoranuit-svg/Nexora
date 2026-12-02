import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { pathOf, type Invention } from "../lib/content";
import { useStore } from "../lib/store";
import { blip } from "../lib/sound";

const N = 8;

/** Temporal challenge: real (before 2026) or imagined future? Each right answer restores Future Memory. */
export default function Quiz({ items }: { items: Invention[] }) {
  const { winChallenge, prefs, notify } = useStore();
  const [seed, setSeed] = useState(0);
  const qs = useMemo(() => [...items].sort(() => Math.random() - 0.5).slice(0, N), [items, seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState<"past" | "future" | null>(null);

  if (!qs.length) return null;
  const restart = () => { setSeed((s) => s + 1); setI(0); setScore(0); setAnswer(null); };

  if (i >= qs.length) {
    const msg = score === N ? "Mémoire parfaite ! Vous êtes prêts à guider les visiteurs de demain." : score >= N / 2 ? "Belle mémoire ! Le futur est entre de bonnes mains." : "Vos souvenirs sont flous… Une visite guidée avec Nyx s'impose !";
    return (
      <div className="quiz-box">
        <p className="quiz-ico" aria-hidden="true">🏆</p>
        <h3>Score : {score} / {N}</h3>
        <p>{msg}</p>
        <button className="btn" onClick={restart}>Rejouer</button>
      </div>
    );
  }
  const q = qs[i];
  const choose = (a: "past" | "future") => {
    if (answer) return;
    setAnswer(a);
    const ok = a === q.world;
    if (ok) { setScore((s) => s + 1); winChallenge(); notify("Bonne réponse · mémoire du futur +5 %"); }
    if (prefs.sound) blip(ok ? 880 : 220);
  };
  const ok = answer === q.world;
  return (
    <div className="quiz-box">
      <p className="muted">Question {i + 1} / {N} · Score : {score}</p>
      <p className="quiz-ico" aria-hidden="true">{q.icon}</p>
      <h3>{q.title}</h3>
      <div className="row center">
        <button className="btn-ghost" disabled={!!answer} onClick={() => choose("past")}>◆ Déjà réalisé (avant 2027)</button>
        <button className="btn-ghost" disabled={!!answer} onClick={() => choose("future")}>✦ Concept du futur</button>
      </div>
      <div aria-live="polite">
        {answer && (
          <div className={`quiz-fb ${ok ? "ok" : "ko"}`}>
            <p><strong>{ok ? "Exact !" : "Pas tout à fait."}</strong> {q.world === "past" ? `C'est réel : ${q.date_label}.` : `C'est un concept imaginé pour ${q.year}.`} <Link to={pathOf(q)}>Voir la fiche</Link></p>
            <button className="btn" autoFocus onClick={() => { setI((x) => x + 1); setAnswer(null); }}>{i + 1 < N ? "Question suivante →" : "Voir mon score"}</button>
          </div>
        )}
      </div>
    </div>
  );
}
