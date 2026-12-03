import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircleQuestion, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { BY_ID, JOURNEY } from '../data/exhibits';
import { ICONS } from '../icons';
import { useLang } from '../lib/lang';
import { exhibitHref, exploreHref } from '../lib/router';
import { ARROW, EraBadge, SourceList, Visual, btn } from '../ui';
import { Anomaly } from '../matrix/Matrix';


/**
 * Guided tour player. By default "Humanity's journey in 60 seconds": three stops (real past → 2026 → imagined 2046);
 * the guided tours (1, 3, 5, 7 min) reuse it with their own stops and pace.
 * Starts only when the visitor asks for it, can be paused, navigated by keyboard and skipped at any time.
 * With prefers-reduced-motion it never advances on its own.
 */
export default function Journey({ onClose, ids = JOURNEY, stepMs = 20_000, title, closeLabel, endLinks, driftSec = 0 }: {
  onClose: () => void; ids?: readonly string[]; stepMs?: number; title?: string; closeLabel?: string; endLinks?: React.ReactNode;
  /** seconds added to the time left: the 1-minute tour's "61-second minute" (anomaly "minute", src/app/matrix) */
  driftSec?: number;
}) {
  const N = ids.length;
  const STEP_MS = stepMs;
  const { lang, t } = useLang();
  const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [step, setStep] = useState(0); // 0..N-1 stops, N = end
  const [playing, setPlaying] = useState(!reduced);
  const [elapsed, setElapsed] = useState(0);
  const box = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  // Focus the stop only on mount and when the visitor changes stop themselves (never during autoplay).
  const manual = useRef(true);
  useEffect(() => { if (manual.current) heading.current?.focus(); manual.current = false; }, [step]);

  // Advance while playing (a cheap 250 ms tick; no animation frame loop).
  useEffect(() => {
    if (!playing || step >= N) return;
    const id = window.setInterval(() => {
      setElapsed((e) => {
        if (e + 250 >= STEP_MS) { setStep((s) => s + 1); return 0; }
        return e + 250;
      });
    }, 250);
    return () => clearInterval(id);
  }, [playing, step, STEP_MS, N]);

  const goTo = (s: number) => { manual.current = true; setStep(Math.max(0, Math.min(N, s))); setElapsed(0); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { onClose(); return; }
    if ((e.target as HTMLElement).tagName === 'BUTTON' && e.key === ' ') return;
    if (e.key === 'ArrowRight') goTo(step + 1);
    else if (e.key === 'ArrowLeft') goTo(step - 1);
    else return;
    e.preventDefault();
  };

  const ex = step < N ? BY_ID[ids[step]] : null;
  const Icon = ex ? ICONS[ex.icon] : null;

  const icon = 'grid size-12 place-items-center rounded-full border border-navy/15 bg-paper text-navy transition-all hover:border-navy/40 disabled:opacity-30';
  return (
    <section ref={box} className="journey my-12 overflow-hidden rounded-[2rem] border border-navy/10 bg-paper shadow-lift" aria-labelledby="jy-h" onKeyDown={onKey}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 px-6 py-4 md:px-8">
        <h2 id="jy-h" className="font-display text-xl text-navy md:text-2xl">{title ?? t('journeyTitle')}</h2>
        <button type="button" className={`${btn.ghost} min-h-10 px-4 py-2 text-sm`} onClick={onClose}><SkipForward aria-hidden size={16} />{closeLabel ?? t('journeySkip')}</button>
      </div>
      {/* where am I: stop n of N, time left in the whole tour, paused state */}
      <p className="jy-status flex flex-wrap items-center gap-x-4 gap-y-1 px-6 pt-4 text-sm text-muted md:px-8">
        <b className="text-navy">{step < N ? t('tourStop', { n: step + 1, m: N }) : t('tourEnd')}</b>
        {step < N && (() => {
          const left = <span className="tabular-nums">{t('tourLeft', { n: Math.ceil(((N - step) * STEP_MS - elapsed) / 1000) + driftSec })}</span>;
          return driftSec ? <Anomaly id="minute">{left}</Anomaly> : left;
        })()}
        {step < N && !playing && <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700">{t('tourPaused')}</span>}
      </p>
      <ol className="flex gap-1.5 px-6 pt-3 md:px-8" aria-label={title ?? t('journeyTitle')}>
        {ids.map((_, i) => (
          <li key={i} className="min-w-0 flex-1">
            <button type="button" className="w-full py-2 text-left" onClick={() => goTo(i)} aria-current={i === step ? 'step' : undefined} aria-label={t('tourStop', { n: i + 1, m: N })}>
              <span className="block h-1.5 overflow-hidden rounded-full bg-navy/10">
                <span className="block h-full origin-left rounded-full bg-amber transition-transform duration-300" style={{ transform: `scaleX(${i < step ? 1 : i === step ? elapsed / STEP_MS : 0})` }} />
              </span>
              <span className={`mt-1 block truncate text-xs font-bold ${i === step ? 'text-navy' : 'text-muted'} ${N > 6 && i !== step ? 'max-sm:sr-only' : ''}`}>{BY_ID[ids[i]].year}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="min-h-[340px] px-6 py-6 md:px-8" aria-live={playing ? 'off' : 'polite'}>
        <AnimatePresence mode="wait" initial={false}>
          {ex ? (
            <m.article key={ex.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }}
              className={`jy-stop jy-${ex.era} grid items-start gap-8 md:grid-cols-[1.2fr_1fr]`}>
              <div>
                <p className="flex flex-wrap items-center gap-3 text-sm font-semibold text-muted">{t('tourStop', { n: step + 1, m: N })} <EraBadge era={ex.era} /></p>
                <h3 ref={heading} tabIndex={-1} className="mt-3 flex items-start gap-3 font-display text-3xl leading-tight text-navy outline-none">
                  {Icon && <Icon aria-hidden size={28} className="mt-1 shrink-0 text-emerald-700" />}
                  <span><span className="text-amber-700">{ex.year}</span> {ex.title[lang]}</span>
                </h3>
                <p className="mt-4 leading-relaxed text-ink/85">{ex.what[lang]}</p>
                {ex.basis && <p className="mt-4 rounded-2xl bg-future-50 p-4 text-sm leading-relaxed text-ink"><b className="text-future-700">{t('qBasis')}</b><br />{ex.basis[lang]}</p>}
                <p className="mt-4 flex items-start gap-2 font-display text-lg text-navy"><MessageCircleQuestion aria-hidden size={20} className="mt-1 shrink-0 text-amber-700" /> {ex.question[lang]}</p>
                <details className="jy-sources mt-5 rounded-2xl border border-navy/10 bg-ivory/60 px-4 py-3">
                  <summary className="min-h-8 cursor-pointer text-sm font-semibold text-navy">{t('tourSources')} ({ex.sources.length})</summary>
                  <div className="mt-3"><SourceList e={ex} /></div>
                </details>
                <a className="group/btn mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-700 underline-offset-4 hover:underline" href={exhibitHref(ex.id)}>{t('journeyOpen')} <ArrowRight aria-hidden size={16} className={ARROW} /></a>
              </div>
              <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-navy"><Visual e={ex} sizes="(min-width: 768px) 40vw, 90vw" /></div>
            </m.article>
          ) : (
            <m.article key="end" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="jy-stop jy-end py-8 text-center">
              <h3 ref={heading} tabIndex={-1} className="font-display text-4xl text-navy outline-none">{t('journeyEndTitle')}</h3>
              <p className="mx-auto mt-4 max-w-xl font-display text-xl text-muted">{t('journeyEndQ')}</p>
              <h4 className="mt-8 font-sans text-xs font-bold uppercase tracking-[0.18em] text-muted">{t('tourVisited')}</h4>
              <ol className="jy-recap mx-auto mt-3 flex max-w-3xl flex-wrap justify-center gap-2">
                {ids.map((id) => (
                  <li key={id}><a href={exhibitHref(id)} className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-3 text-sm text-navy hover:border-navy/40 ${BY_ID[id].era === 'future' ? 'border-dashed border-future/50' : 'border-navy/15'}`}>
                    <b className="text-amber-700">{BY_ID[id].year}</b>{BY_ID[id].title[lang]}</a></li>
                ))}
              </ol>
              <p className="mt-8 flex flex-wrap justify-center gap-3">
                {endLinks ?? <>
                  <a className={btn.amber} href="#/build">{t('bfTitle')}</a>
                  <a className={btn.ghost} href={exploreHref()}>{t('navExplore')}</a>
                </>}
              </p>
            </m.article>
          )}
        </AnimatePresence>
      </div>

      <div className="flex justify-center gap-3 border-t border-navy/10 px-6 py-4">
        <button type="button" className={icon} onClick={() => goTo(step - 1)} disabled={step === 0} aria-label={t('journeyPrev')}><ChevronLeft aria-hidden size={20} /></button>
        {step < N ? (
          <button type="button" className={`${icon} bg-navy text-ivory`} onClick={() => setPlaying((p) => !p)} aria-label={playing ? t('journeyPause') : t('journeyPlay')}>
            {playing ? <Pause aria-hidden size={20} /> : <Play aria-hidden size={20} />}
          </button>
        ) : (
          <button type="button" className={icon} onClick={() => { goTo(0); setPlaying(!reduced); }} aria-label={t('journeyRestart')}><RotateCcw aria-hidden size={20} /></button>
        )}
        <button type="button" className={icon} onClick={() => goTo(step + 1)} disabled={step === N} aria-label={t('journeyNext')}><ChevronRight aria-hidden size={20} /></button>
      </div>
    </section>
  );
}
