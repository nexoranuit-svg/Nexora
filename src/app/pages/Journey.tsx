import { useEffect, useRef, useState } from 'react';
import { IconArrowRight as ArrowRight, IconChevronLeft as ChevronLeft, IconChevronRight as ChevronRight, IconMessageCircleQuestion as MessageCircleQuestion, IconPlayerPause as Pause, IconPlayerPlay as Play, IconRefresh as RotateCcw, IconPlayerSkipForward as SkipForward } from '@tabler/icons-react';
import { BY_ID, JOURNEY } from '../data/exhibits';
import { ICONS } from '../icons';
import { useLang } from '../lib/lang';
import { exhibitHref, exploreHref } from '../lib/router';
import { EraBadge } from '../ui';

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
  const rtl = lang === 'ar';
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { onClose(); return; }
    if ((e.target as HTMLElement).tagName === 'BUTTON' && e.key === ' ') return;
    if (e.key === 'ArrowRight') goTo(step + (rtl ? -1 : 1));
    else if (e.key === 'ArrowLeft') goTo(step + (rtl ? 1 : -1));
    else return;
    e.preventDefault();
  };

  const ex = step < 3 ? BY_ID[JOURNEY[step]] : null;
  const Icon = ex ? ICONS[ex.icon] : null;
  const PrevI = rtl ? ChevronRight : ChevronLeft;
  const NextI = rtl ? ChevronLeft : ChevronRight;

  return (
    <section ref={box} className="journey" aria-labelledby="jy-h" onKeyDown={onKey}>
      <div className="jy-head">
        <h2 id="jy-h" className="jy-title">{t('journeyTitle')}</h2>
        <button type="button" className="btn ghost sm" onClick={onClose}><SkipForward aria-hidden stroke={1.75} size={16} />{t('journeySkip')}</button>
      </div>
      <ol className="jy-progress" aria-label={t('journeyTitle')}>
        {[0, 1, 2].map((i) => (
          <li key={i}>
            <button type="button" onClick={() => goTo(i)} aria-current={i === step ? 'step' : undefined} aria-label={t('journeyStep', { n: i + 1 })}>
              <span className="bar"><span style={{ transform: `scaleX(${i < step ? 1 : i === step ? elapsed / STEP_MS : 0})` }} /></span>
              <span className="jy-y">{BY_ID[JOURNEY[i]].year}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="jy-stage" aria-live={playing ? 'off' : 'polite'}>
        {ex ? (
          <article className={`jy-stop jy-${ex.era}`} key={ex.id}>
            <p className="jy-step">{t('journeyStep', { n: step + 1 })} · <EraBadge era={ex.era} /></p>
            <h3 ref={heading} tabIndex={-1}>
              {Icon && <Icon aria-hidden stroke={1.75} size={26}  />}
              <span><span className="jy-year">{ex.year}</span> {ex.title[lang]}</span>
            </h3>
            <p>{ex.what[lang]}</p>
            {ex.basis && <p className="jy-basis"><b>{t('qBasis')}</b><br />{ex.basis[lang]}</p>}
            <p className="hq"><MessageCircleQuestion aria-hidden stroke={1.75} size={18} /> {ex.question[lang]}</p>
            <a className="link" href={exhibitHref(ex.id)}>{t('journeyOpen')} <ArrowRight aria-hidden stroke={1.75} size={16} className="flip" /></a>
          </article>
        ) : (
          <article className="jy-stop jy-end">
            <h3 ref={heading} tabIndex={-1}>{t('journeyEndTitle')}</h3>
            <p className="hq big">{t('journeyEndQ')}</p>
            <p className="row">
              <a className="btn copper" href="#/suggest">{t('sgTitle')}</a>
              <a className="btn ghost" href={exploreHref()}>{t('navExplore')}</a>
            </p>
          </article>
        )}
      </div>

      <div className="jy-ctrl">
        <button type="button" className="icon-btn" onClick={() => goTo(step - 1)} disabled={step === 0} aria-label={t('journeyPrev')}><PrevI aria-hidden stroke={1.75} size={20} /></button>
        {step < 3 ? (
          <button type="button" className="icon-btn" onClick={() => setPlaying((p) => !p)} aria-label={playing ? t('journeyPause') : t('journeyPlay')}>
            {playing ? <Pause aria-hidden stroke={1.75} size={20} /> : <Play aria-hidden stroke={1.75} size={20} />}
          </button>
        ) : (
          <button type="button" className="icon-btn" onClick={() => { goTo(0); setPlaying(!reduced); }} aria-label={t('journeyRestart')}><RotateCcw aria-hidden stroke={1.75} size={20} /></button>
        )}
        <button type="button" className="icon-btn" onClick={() => goTo(step + 1)} disabled={step === 3} aria-label={t('journeyNext')}><NextI aria-hidden stroke={1.75} size={20} /></button>
      </div>
    </section>
  );
}
