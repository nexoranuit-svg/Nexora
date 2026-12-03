import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircleQuestion, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { BY_ID, JOURNEY } from '../data/exhibits';
import { ICONS } from '../icons';
import { useLang } from '../lib/lang';
import { exhibitHref, exploreHref } from '../lib/router';
import { ARROW, EraBadge, Visual, btn } from '../ui';

const STEP_MS = 20_000; // 3 × 20 s = 60 s

/**
 * "Humanity's journey in 60 seconds": three stops (real past → 2026 → imagined 2046).
 * Starts only when the visitor asks for it, can be paused, navigated by keyboard and skipped at any time.
 * With prefers-reduced-motion it never advances on its own.
 */
export default function Journey({ onClose }: { onClose: () => void }) {
  const { lang, t } = useLang();
  const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [step, setStep] = useState(0); // 0..2 stops, 3 = end
  const [playing, setPlaying] = useState(!reduced);
  const [elapsed, setElapsed] = useState(0);
  const box = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  // Focus the stop only on mount and when the visitor changes stop themselves (never during autoplay).
  const manual = useRef(true);
  useEffect(() => { if (manual.current) heading.current?.focus(); manual.current = false; }, [step]);

  // Advance while playing (a cheap 250 ms tick; no animation frame loop).
  useEffect(() => {
    if (!playing || step > 2) return;
    const id = window.setInterval(() => {
      setElapsed((e) => {
        if (e + 250 >= STEP_MS) { setStep((s) => s + 1); return 0; }
        return e + 250;
      });
    }, 250);
    return () => clearInterval(id);
  }, [playing, step]);

  const goTo = (s: number) => { manual.current = true; setStep(Math.max(0, Math.min(3, s))); setElapsed(0); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { onClose(); return; }
    if ((e.target as HTMLElement).tagName === 'BUTTON' && e.key === ' ') return;
    if (e.key === 'ArrowRight') goTo(step + 1);
    else if (e.key === 'ArrowLeft') goTo(step - 1);
    else return;
    e.preventDefault();
  };

  const ex = step < 3 ? BY_ID[JOURNEY[step]] : null;
  const Icon = ex ? ICONS[ex.icon] : null;

  const icon = 'grid size-12 place-items-center rounded-full border border-navy/15 bg-paper text-navy transition-all hover:border-navy/40 disabled:opacity-30';
  return (
    <section ref={box} className="journey my-12 overflow-hidden rounded-[2rem] border border-navy/10 bg-paper shadow-lift" aria-labelledby="jy-h" onKeyDown={onKey}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 px-6 py-4 md:px-8">
        <h2 id="jy-h" className="font-display text-xl text-navy md:text-2xl">{t('journeyTitle')}</h2>
        <button type="button" className={`${btn.ghost} min-h-10 px-4 py-2 text-sm`} onClick={onClose}><SkipForward aria-hidden size={16} />{t('journeySkip')}</button>
      </div>
      <ol className="grid grid-cols-3 gap-2 px-6 pt-5 md:px-8" aria-label={t('journeyTitle')}>
        {[0, 1, 2].map((i) => (
          <li key={i}>
            <button type="button" className="w-full py-2 text-left" onClick={() => goTo(i)} aria-current={i === step ? 'step' : undefined} aria-label={t('journeyStep', { n: i + 1 })}>
              <span className="block h-1.5 overflow-hidden rounded-full bg-navy/10">
                <span className="block h-full origin-left rounded-full bg-amber transition-transform duration-300" style={{ transform: `scaleX(${i < step ? 1 : i === step ? elapsed / STEP_MS : 0})` }} />
              </span>
              <span className={`mt-1 block text-xs font-bold ${i === step ? 'text-navy' : 'text-muted'}`}>{BY_ID[JOURNEY[i]].year}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="min-h-[340px] px-6 py-6 md:px-8" aria-live={playing ? 'off' : 'polite'}>
        <AnimatePresence mode="wait" initial={false}>
          {ex ? (
            <motion.article key={ex.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }}
              className={`jy-stop jy-${ex.era} grid items-start gap-8 md:grid-cols-[1.2fr_1fr]`}>
              <div>
                <p className="flex flex-wrap items-center gap-3 text-sm font-semibold text-muted">{t('journeyStep', { n: step + 1 })} <EraBadge era={ex.era} /></p>
                <h3 ref={heading} tabIndex={-1} className="mt-3 flex items-start gap-3 font-display text-3xl leading-tight text-navy outline-none">
                  {Icon && <Icon aria-hidden size={28} className="mt-1 shrink-0 text-emerald-700" />}
                  <span><span className="text-amber-700">{ex.year}</span> {ex.title[lang]}</span>
                </h3>
                <p className="mt-4 leading-relaxed text-ink/85">{ex.what[lang]}</p>
                {ex.basis && <p className="mt-4 rounded-2xl bg-future-50 p-4 text-sm leading-relaxed text-ink"><b className="text-future-700">{t('qBasis')}</b><br />{ex.basis[lang]}</p>}
                <p className="mt-4 flex items-start gap-2 font-display text-lg text-navy"><MessageCircleQuestion aria-hidden size={20} className="mt-1 shrink-0 text-amber-700" /> {ex.question[lang]}</p>
                <a className="group/btn mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-700 underline-offset-4 hover:underline" href={exhibitHref(ex.id)}>{t('journeyOpen')} <ArrowRight aria-hidden size={16} className={ARROW} /></a>
              </div>
              <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-navy"><Visual e={ex} sizes="(min-width: 768px) 40vw, 90vw" /></div>
            </motion.article>
          ) : (
            <motion.article key="end" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="jy-stop jy-end py-8 text-center">
              <h3 ref={heading} tabIndex={-1} className="font-display text-4xl text-navy outline-none">{t('journeyEndTitle')}</h3>
              <p className="mx-auto mt-4 max-w-xl font-display text-xl text-muted">{t('journeyEndQ')}</p>
              <p className="mt-8 flex flex-wrap justify-center gap-3">
                <a className={btn.amber} href="#/suggest">{t('sgTitle')}</a>
                <a className={btn.ghost} href={exploreHref()}>{t('navExplore')}</a>
              </p>
            </motion.article>
          )}
        </AnimatePresence>
      </div>

      <div className="flex justify-center gap-3 border-t border-navy/10 px-6 py-4">
        <button type="button" className={icon} onClick={() => goTo(step - 1)} disabled={step === 0} aria-label={t('journeyPrev')}><ChevronLeft aria-hidden size={20} /></button>
        {step < 3 ? (
          <button type="button" className={`${icon} bg-navy text-ivory`} onClick={() => setPlaying((p) => !p)} aria-label={playing ? t('journeyPause') : t('journeyPlay')}>
            {playing ? <Pause aria-hidden size={20} /> : <Play aria-hidden size={20} />}
          </button>
        ) : (
          <button type="button" className={icon} onClick={() => { goTo(0); setPlaying(!reduced); }} aria-label={t('journeyRestart')}><RotateCcw aria-hidden size={20} /></button>
        )}
        <button type="button" className={icon} onClick={() => goTo(step + 1)} disabled={step === 3} aria-label={t('journeyNext')}><ChevronRight aria-hidden size={20} /></button>
      </div>
    </section>
  );
}
