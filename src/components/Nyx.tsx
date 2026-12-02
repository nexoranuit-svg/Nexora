import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TOUR } from "../data/seed.js";
import { pathOf, type Invention } from "../lib/content";
import { askNyx, type NyxMode, type NyxTurn } from "../lib/nyx";
import { useStore } from "../lib/store";

interface Msg { role: "user" | "assistant"; text: string; links?: Invention[]; source?: "ai" | "local" }

const synth = typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;
function speak(text: string) {
  if (!synth) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/[•✦✓→]/g, ""));
  u.lang = /[؀-ۿ]/.test(text) ? "ar" : "fr-FR";
  u.rate = 1.02;
  const v = synth.getVoices().find((x) => x.lang.startsWith(u.lang.slice(0, 2)));
  if (v) u.voice = v;
  synth.speak(u);
}

export default function Nyx() {
  const { content, bySlug, progress, prefs, setPref, completeTour } = useStore();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<NyxMode>("simple");
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [tour, setTour] = useState<number | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "assistant", text: "Bonjour, je suis Nyx. Posez-moi une question, demandez une comparaison passé / futur, ou lancez la visite guidée.", source: "local" },
  ]);
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);

  const startTour = useCallback(() => { setOpen(true); setTour(0); }, []);

  useEffect(() => {
    const o = () => { setOpen(true); setTimeout(() => field.current?.focus(), 50); };
    const t = () => startTour();
    window.addEventListener("nyx:open", o);
    window.addEventListener("nyx:tour", t);
    return () => { window.removeEventListener("nyx:open", o); window.removeEventListener("nyx:tour", t); };
  }, [startTour]);

  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight, behavior: prefs.calm ? "auto" : "smooth" }); }, [msgs, busy, prefs.calm]);
  useEffect(() => { if (!open) synth?.cancel(); }, [open]);

  // Guided tour: each step opens the exhibit and Nyx narrates it.
  useEffect(() => {
    if (tour === null) return;
    const step = TOUR[tour];
    const inv = step.slug ? bySlug.get(step.slug) : undefined;
    if (inv) nav(pathOf(inv));
    if (prefs.voice) speak(step.say);
  }, [tour]); // eslint-disable-line react-hooks/exhaustive-deps

  const send = async (q: string) => {
    const question = q.trim();
    if (!question || !content || busy) return;
    setInput("");
    const history: NyxTurn[] = msgs.slice(1).map((m) => ({ role: m.role, content: m.text }));
    setMsgs((m) => [...m, { role: "user", text: question }]);
    setBusy(true);
    const r = await askNyx(content, question, mode, history, progress.visited);
    setBusy(false);
    setMsgs((m) => [...m, { role: "assistant", text: r.text, links: r.links, source: r.source }]);
    if (prefs.voice) speak(r.text);
  };
  const submit = (e: FormEvent) => { e.preventDefault(); send(input); };

  const step = tour !== null ? TOUR[tour] : null;
  const last = tour === TOUR.length - 1;

  return (
    <>
      <button className={`nyx-fab ${open ? "hidden" : ""}`} onClick={() => setOpen(true)} aria-label="Parler à Nyx, la guide du musée">
        <span className="nyx-orb" aria-hidden="true" /> <span>Nyx</span>
      </button>
      {open && (
        <aside className="nyx-panel" aria-label="Nyx, guide du musée" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
          <header className="nyx-head">
            <span className="nyx-orb" aria-hidden="true" />
            <div>
              <strong>Nyx</strong>
              <small>Guide venue de 2046</small>
            </div>
            <div className="nyx-tools">
              <button className={`chip ${prefs.voice ? "on" : ""}`} aria-pressed={prefs.voice} onClick={() => { setPref("voice", !prefs.voice); if (prefs.voice) synth?.cancel(); }} disabled={!synth} title={synth ? "Lecture à voix haute" : "Synthèse vocale indisponible"}>
                🔊 Voix
              </button>
              <button className="chip" onClick={() => setOpen(false)} aria-label="Fermer Nyx">✕</button>
            </div>
          </header>

          {step ? (
            <section className="nyx-tour" aria-live="polite">
              <p className="muted">Visite guidée · étape {tour! + 1} / {TOUR.length}</p>
              <p className="nyx-say">{step.say}</p>
              <div className="row">
                <button className="btn-ghost" disabled={tour === 0} onClick={() => setTour((t) => Math.max(0, (t ?? 0) - 1))}>← Précédent</button>
                {last ? (
                  <button className="btn" onClick={() => { completeTour(); setTour(null); synth?.cancel(); }}>Terminer la visite ✓</button>
                ) : (
                  <button className="btn" onClick={() => setTour((t) => (t ?? 0) + 1)}>Suivant →</button>
                )}
                <button className="btn-ghost" onClick={() => { setTour(null); synth?.cancel(); }}>Quitter</button>
                {synth && <button className="btn-ghost" onClick={() => speak(step.say)}>Écouter</button>}
              </div>
            </section>
          ) : (
            <>
              <div className="nyx-modes" role="radiogroup" aria-label="Niveau d'explication">
                {(["simple", "science"] as const).map((m) => (
                  <button key={m} role="radio" aria-checked={mode === m} className={`chip ${mode === m ? "on" : ""}`} onClick={() => setMode(m)}>
                    {m === "simple" ? "Simple" : "Scientifique"}
                  </button>
                ))}
              </div>
              <div className="nyx-log" ref={log} aria-live="polite">
                {msgs.map((m, i) => (
                  <div key={i} className={`bubble ${m.role}`}>
                    <p>{m.text}</p>
                    {m.links && m.links.length > 0 && (
                      <ul className="nyx-links">
                        {m.links.slice(0, 4).map((l) => (
                          <li key={l.slug}><Link to={pathOf(l)}>{l.icon} {l.title} <small>{l.world === "past" ? "réel" : "concept"}</small></Link></li>
                        ))}
                      </ul>
                    )}
                    {m.role === "assistant" && i > 0 && (
                      <div className="bubble-meta">
                        <small>{m.source === "ai" ? "Réponse générée par IA" : "Réponse du moteur local du musée"}</small>
                        {synth && <button className="link-btn" onClick={() => speak(m.text)}>Écouter</button>}
                      </div>
                    )}
                  </div>
                ))}
                {busy && <div className="bubble assistant typing" role="status">Nyx réfléchit…</div>}
              </div>
              <div className="nyx-chips">
                <button className="chip" onClick={() => send("Suggère-moi une œuvre")}>Suggère-moi une œuvre</button>
                <button className="chip" onClick={() => send("Compare le passé et le futur")}>Comparer passé / futur</button>
                <button className="chip" onClick={startTour}>Visite guidée</button>
              </div>
              <form className="nyx-form" onSubmit={submit}>
                <label htmlFor="nyx-q" className="sr">Votre question pour Nyx</label>
                <input id="nyx-q" ref={field} value={input} onChange={(e) => setInput(e.target.value)} maxLength={600} placeholder="Ex. : explique CRISPR, c'est quoi Babel ?" autoComplete="off" />
                <button className="btn" disabled={busy || !input.trim()}>Envoyer</button>
              </form>
            </>
          )}
        </aside>
      )}
    </>
  );
}
