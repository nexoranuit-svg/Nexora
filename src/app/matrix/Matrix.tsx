import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { ArrowRight, Eye, Lightbulb, NotebookPen, Pause, Play, RotateCcw, ScanSearch, X } from 'lucide-react';
import type { L } from '../data/types';
import { useLang } from '../lib/lang';
import { btn } from '../ui';
import { ANOMALIES, ANOMALY_BY_ID, MX, type AnomalyId } from './anomalies';

/* ─────────────────────────────────────────────────────────────────────────────
 * The investigation: state, the <Anomaly> wrapper, the notebook and the final report.
 * Nothing here is shown until the visitor opens an investigation (Method page or footer):
 * a visitor who never does sees an ordinary museum, with a few things that do not add up.
 * ──────────────────────────────────────────────────────────────────────────── */

const KEY = 'h46.matrix';
const IDS = new Set<string>(ANOMALIES.map((a) => a.id));

interface State { started: boolean; active: boolean; found: AnomalyId[]; hinted: AnomalyId[]; revealed: boolean }
const EMPTY: State = { started: false, active: false, found: [], hinted: [], revealed: false };
const ids = (v: unknown): AnomalyId[] => (Array.isArray(v) ? [...new Set(v.filter((x): x is AnomalyId => typeof x === 'string' && IDS.has(x)))] : []);

function load(): State {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    if (!v || typeof v !== 'object') return EMPTY;
    return {
      started: !!v.started, active: !!v.active, revealed: !!v.revealed,
      found: ids(v.found),
      hinted: ids(v.hinted),
    };
  } catch { return EMPTY; }
}

export const fillL = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));

interface Ctx {
  state: State;
  open: () => void;
  report: (id: AnomalyId) => void;
  setActive: (a: boolean) => void;
  hint: () => void;
  reveal: () => void;
  restart: () => void;
  notebook: boolean;
  setNotebook: (o: boolean) => void;
  showReport: boolean;
  setShowReport: (o: boolean) => void;
  toast: string;
}
const MatrixCtx = createContext<Ctx | null>(null);
export function useMatrix() {
  const c = useContext(MatrixCtx);
  if (!c) throw new Error('MatrixProvider missing');
  return c;
}

export function MatrixProvider({ children }: { children: ReactNode }) {
  const { lang } = useLang();
  const [state, setState] = useState<State>(load);
  const [notebook, setNotebook] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [toast, setToast] = useState('');
  const timer = useRef<number>();

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage blocked: progress lasts for the visit */ } }, [state]);
  // the lens: a crosshair everywhere, so the anomalies are not given away by the cursor
  useEffect(() => { document.documentElement.classList.toggle('mx-lens', state.active); }, [state.active]);

  const say = useCallback((s: string) => {
    setToast(s);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(''), 4500);
  }, []);

  const current = useRef(state);
  current.current = state;
  const report = useCallback((id: AnomalyId) => {
    const a = ANOMALY_BY_ID[id];
    const s = current.current;
    if (s.found.includes(id)) { say(fillL(MX.already[lang], { a: a.title[lang] })); return; }
    const found = [...s.found, id];
    current.current = { ...s, found };
    setState(current.current);
    say(fillL(MX.found[lang], { a: a.title[lang], n: found.length, m: ANOMALIES.length }));
    if (found.length === ANOMALIES.length) window.setTimeout(() => setShowReport(true), 900);
  }, [lang, say]);

  const value = useMemo<Ctx>(() => ({
    state, notebook, setNotebook, showReport, setShowReport, toast, report,
    open: () => { setState((s) => ({ ...s, started: true, active: true })); setNotebook(true); },
    setActive: (active) => setState((s) => ({ ...s, active })),
    // one more hint: for the first anomaly neither found nor already hinted
    hint: () => setState((s) => {
      const next = ANOMALIES.find((a) => !s.found.includes(a.id) && !s.hinted.includes(a.id));
      return next ? { ...s, hinted: [...s.hinted, next.id] } : s;
    }),
    reveal: () => { setState((s) => ({ ...s, revealed: true, active: false })); setNotebook(false); setShowReport(true); },
    restart: () => { setState({ ...EMPTY, started: true, active: true }); setShowReport(false); },
  }), [state, notebook, showReport, toast, report]);

  return (
    <MatrixCtx.Provider value={value}>
      {children}
      <Notebook />
      <Report />
      <p role="status" aria-live="polite" className={`mx-toast pointer-events-none fixed inset-x-4 bottom-24 z-[70] mx-auto max-w-md rounded-2xl bg-navy px-5 py-3 text-center text-sm font-semibold text-ivory shadow-lift transition-opacity duration-300 ${toast ? 'opacity-100' : 'opacity-0'}`}>
        {toast}
      </p>
    </MatrixCtx.Provider>
  );
}

/**
 * Wraps one anomaly. Outside an investigation it is plain content. During one, it can be
 * reported by pointer or keyboard (it joins the tab order, with no visible marker until found).
 */
export function Anomaly({ id, children, className = '', label }: { id: AnomalyId; children: ReactNode; className?: string; label?: string }) {
  const { state, report } = useMatrix();
  if (!state.active) return <span className={className}>{children}</span>;
  const found = state.found.includes(id);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); report(id); }
  };
  return (
    <span role="button" tabIndex={0} aria-label={label} onKeyDown={onKey}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); report(id); }}
      className={`mx-target ${found ? 'mx-found' : ''} ${className}`}>
      {children}
    </span>
  );
}

/** "Museum time": starts at the real time, then goes back one second per second (anomaly "clock"). */
export function MuseumClock() {
  const { lang } = useLang();
  const [start] = useState(() => Date.now());
  const [now, setNow] = useState(start);
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const shown = new Date(start - (now - start));
  const hms = shown.toLocaleTimeString(lang === 'fr' ? 'fr-FR' : 'en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  return (
    <span className="mx-clock inline-flex items-baseline gap-2 text-sm text-mist">
      {MX.clock[lang]}
      {/* not announced every second to screen readers: the time is readable on focus */}
      <Anomaly id="clock" label={`${MX.clock[lang]} ${hms}`}><time className="font-semibold tabular-nums text-ivory/90" aria-live="off">{hms}</time></Anomaly>
    </span>
  );
}

/** The button that opens (or reopens) the investigation. */
export function OpenInvestigation({ className, label }: { className: string; label?: L }) {
  const { lang } = useLang();
  const { open } = useMatrix();
  return (
    <button type="button" className={className} onClick={open}>
      <ScanSearch aria-hidden size={18} />{(label ?? MX.open)[lang]}
    </button>
  );
}

function Notebook() {
  const { lang } = useLang();
  const { state, notebook, setNotebook, setActive, hint, reveal, restart, setShowReport } = useMatrix();
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const tr = (l: L) => l[lang];

  useEffect(() => {
    if (!notebook) return;
    panel.current?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') { setNotebook(false); toggle.current?.focus(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [notebook, setNotebook]);

  if (!state.started) return null;
  const n = state.found.length;
  const done = n === ANOMALIES.length || state.revealed;
  const hinted = new Set(state.hinted);
  const moreHints = ANOMALIES.some((a) => !state.found.includes(a.id) && !hinted.has(a.id));

  return (
    <div className="mx-notebook fixed bottom-4 left-4 z-[65] flex max-w-[calc(100vw-2rem)] flex-col items-start gap-3">
      <AnimatePresence>
        {notebook && (
          <m.div ref={panel} id="mx-panel" role="dialog" aria-modal="false" aria-labelledby="mx-h" tabIndex={-1}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.25 }}
            className="max-h-[70vh] w-[min(24rem,calc(100vw-2rem))] overflow-y-auto rounded-3xl border border-white/10 bg-navy p-5 text-ivory shadow-lift outline-none">
            <div className="flex items-start justify-between gap-3">
              <h2 id="mx-h" className="flex items-center gap-2 font-display text-xl"><NotebookPen aria-hidden size={20} className="text-amber-300" />{tr(MX.notebook)}</h2>
              <button type="button" className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 hover:bg-white/10" aria-label={tr(MX.close)} onClick={() => setNotebook(false)}><X aria-hidden size={18} /></button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-mist">{state.active ? tr(MX.intro) : tr(MX.paused)}</p>
            <div aria-hidden className="mt-4 flex gap-1">
              {ANOMALIES.map((a) => <i key={a.id} className={`block h-1.5 flex-1 rounded-full ${state.found.includes(a.id) ? 'bg-amber-300' : 'bg-white/15'}`} />)}
            </div>
            <p className="mt-2 text-sm font-semibold tabular-nums">{fillL(tr(MX.count), { n, m: ANOMALIES.length })}</p>
            {/* compact: found anomalies by name, hints for the others; the bar above shows the rest */}
            <ol className="mt-4 space-y-2">
              {ANOMALIES.map((a, i) => {
                const ok = state.found.includes(a.id);
                if (!ok && !hinted.has(a.id)) return null;
                return (
                  <li key={a.id} className={`rounded-2xl border p-3 text-sm ${ok ? 'border-amber-300/40 bg-amber-300/10' : 'border-white/10'}`}>
                    <p className="flex gap-2">
                      <b className="font-display tabular-nums text-amber-300">{String(i + 1).padStart(2, '0')}</b>
                      <span className={ok ? 'font-semibold' : 'text-mist'}>{ok ? tr(a.title) : tr(MX.unknown)}</span>
                    </p>
                    {!ok && (
                      <p className="mt-2 border-l-2 border-amber-300/50 pl-3 leading-relaxed text-ivory/85">
                        {tr(a.hint)} <a className="inline-flex min-h-6 items-center gap-1 font-semibold text-amber-300 underline underline-offset-2" href={a.href}>{tr(MX.look)}<ArrowRight aria-hidden size={13} /></a>
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
            <div className="mt-5 flex flex-wrap gap-2">
              {!done && (
                <button type="button" className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-amber px-4 text-sm font-semibold text-navy hover:bg-amber-300 disabled:opacity-50"
                  disabled={!moreHints} onClick={hint}>
                  <Lightbulb aria-hidden size={16} />{moreHints ? tr(MX.hint) : tr(MX.noHint)}
                </button>
              )}
              {!done && (
                <button type="button" className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/20 px-4 text-sm hover:bg-white/10" onClick={() => setActive(!state.active)}>
                  {state.active ? <Pause aria-hidden size={16} /> : <Play aria-hidden size={16} />}{state.active ? tr(MX.pause) : tr(MX.resume)}
                </button>
              )}
              {done ? (
                <button type="button" className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-amber px-4 text-sm font-semibold text-navy" onClick={() => setShowReport(true)}>
                  <Eye aria-hidden size={16} />{tr(MX.reportTitle)}
                </button>
              ) : (
                <button type="button" className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm text-mist underline underline-offset-4 hover:text-ivory"
                  onClick={() => { if (window.confirm(tr(MX.revealConfirm))) reveal(); }}>
                  {tr(MX.reveal)}
                </button>
              )}
              <button type="button" className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm text-mist underline underline-offset-4 hover:text-ivory" onClick={restart}>
                <RotateCcw aria-hidden size={14} />{tr(MX.restart)}
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
      <button ref={toggle} type="button" aria-expanded={notebook} aria-controls="mx-panel" onClick={() => setNotebook(!notebook)}
        className={`mx-pill inline-flex min-h-12 items-center gap-2 rounded-full border px-4 text-sm font-semibold shadow-lift ${state.active ? 'border-amber-300/60 bg-navy text-ivory' : 'border-navy/20 bg-paper text-navy'}`}>
        <ScanSearch aria-hidden size={18} className={state.active ? 'text-amber-300' : ''} />
        {tr(MX.notebook)} · <span className="tabular-nums">{n}/{ANOMALIES.length}</span>
      </button>
    </div>
  );
}

function Report() {
  const { lang } = useLang();
  const { state, showReport, setShowReport } = useMatrix();
  const box = useRef<HTMLDivElement>(null);
  const tr = (l: L) => l[lang];

  useEffect(() => {
    if (!showReport) return;
    const prev = document.activeElement as HTMLElement | null;
    box.current?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') setShowReport(false); };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); prev?.focus?.(); };
  }, [showReport, setShowReport]);

  const won = state.found.length === ANOMALIES.length && !state.revealed;
  return (
    <AnimatePresence>
      {showReport && (
        <m.div key="report" className="fixed inset-0 z-[80] grid place-items-center bg-navy/70 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowReport(false); }}>
          <div ref={box} role="dialog" aria-modal="true" aria-labelledby="mx-report-h" tabIndex={-1}
            className="mx-report max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] bg-paper p-6 text-ink shadow-lift outline-none md:p-10">
            <div className="flex items-start justify-between gap-4">
              <h2 id="mx-report-h" className="font-display text-3xl text-navy md:text-4xl">{tr(MX.reportTitle)}</h2>
              <button type="button" className="grid size-11 shrink-0 place-items-center rounded-full border border-navy/15 hover:bg-navy/5" aria-label={tr(MX.close)} onClick={() => setShowReport(false)}><X aria-hidden size={20} /></button>
            </div>
            {won && <p className="mt-3 font-semibold text-amber-700">{fillL(tr(MX.reportWon), { h: state.hinted.length })}</p>}
            <p className="mt-3 leading-relaxed text-muted">{tr(MX.reportIntro)}</p>
            <ol className="mt-8 space-y-5">
              {ANOMALIES.map((a, i) => (
                <li key={a.id} className="rounded-3xl border border-navy/10 bg-ivory/60 p-5">
                  <h3 className="flex items-baseline gap-3 font-display text-xl text-navy">
                    <span className="tabular-nums text-amber-700">{String(i + 1).padStart(2, '0')}</span>{tr(a.title)}
                  </h3>
                  <dl className="mt-3 grid gap-2 text-sm leading-relaxed md:grid-cols-[9rem_1fr] md:gap-x-4">
                    <dt className="font-semibold text-muted">{tr(MX.whereL)}</dt>
                    <dd><a className="text-emerald-700 underline underline-offset-2" href={a.href} onClick={() => setShowReport(false)}>{tr(a.where)}</a></dd>
                    <dt className="font-semibold text-muted">{tr(MX.truthL)}</dt><dd>{tr(a.truth)}</dd>
                    <dt className="font-semibold text-muted">{tr(MX.intentL)}</dt><dd>{tr(a.intent)}</dd>
                  </dl>
                </li>
              ))}
            </ol>
            <p className="mt-8"><button type="button" className={btn.dark} onClick={() => setShowReport(false)}>{tr(MX.close)}</button></p>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
