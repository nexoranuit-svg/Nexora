import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MUSEUM, pathOf } from "../lib/content";
import { useStore } from "../lib/store";
import { blip } from "../lib/sound";
import { useI18n } from "../i18n";

const N = 8;

/** Temporal challenge: real achievement (before 2027) or imagined scenario? Each right answer restores Future Memory. */
export default function Quiz() {
  const { winChallenge, prefs, notify } = useStore();
  const { t, tl } = useI18n();
  const [round, setRound] = useState(0);
  const qs = useMemo(() => [...MUSEUM.items].sort(() => Math.random() - 0.5).slice(0, N), [round]); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState<"past" | "future" | null>(null);

  const restart = () => { setRound((r) => r + 1); setI(0); setScore(0); setAnswer(null); };

  if (i >= qs.length) {
    const msg = score === N ? t("quizPerfect") : score >= N / 2 ? t("quizGood") : t("quizLow");
    return (
      <div className="quiz-box">
        <p className="quiz-ico" aria-hidden="true">🏆</p>
        <h3>{t("quizFinal", { s: score, n: N })}</h3>
        <p>{msg}</p>
        <button className="btn" onClick={restart}>{t("quizAgain")}</button>
      </div>
    );
  }
  const q = qs[i];
  const choose = (a: "past" | "future") => {
    if (answer) return;
    setAnswer(a);
    const ok = a === q.world;
    if (ok) { setScore((s) => s + 1); winChallenge(); notify(t("memRestored", { r: t("quizWin"), n: 5 })); }
    if (prefs.sound) blip(ok ? 880 : 220);
  };
  const ok = answer === q.world;
  return (
    <div className="quiz-box">
      <div className="quiz-progress" aria-hidden="true"><span style={{ inlineSize: `${(i / N) * 100}%` }} /></div>
      <p className="muted">{t("quizQ", { i: i + 1, n: N, s: score })}</p>
      <p className="quiz-ico" aria-hidden="true">{q.icon}</p>
      <h3>{tl(q.title)}</h3>
      <div className="row center">
        <button className={`btn-ghost quiz-choice ${answer && q.world === "past" ? "right" : ""}`} disabled={!!answer} onClick={() => choose("past")}>◆ {t("quizReal")}</button>
        <button className={`btn-ghost quiz-choice ${answer && q.world === "future" ? "right" : ""}`} disabled={!!answer} onClick={() => choose("future")}>✦ {t("quizFuture")}</button>
      </div>
      <div aria-live="polite">
        {answer && (
          <div className={`quiz-fb ${ok ? "ok" : "ko"}`}>
            <p>
              <strong>{ok ? t("quizRight") : t("quizWrong")}</strong>{" "}
              {q.world === "past" ? t("quizIsReal", { d: tl(q.date) }) : t("quizIsFuture", { y: q.year })}{" "}
              <Link to={pathOf(q)}>{t("quizSee")}</Link>
            </p>
            <button className="btn" autoFocus onClick={() => { setI((x) => x + 1); setAnswer(null); }}>{i + 1 < N ? t("quizNext") : t("quizScore")}</button>
          </div>
        )}
      </div>
    </div>
  );
}
