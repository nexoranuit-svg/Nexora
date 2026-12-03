import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { IconArrowRight, IconDoorEnter, IconWriting } from '@tabler/icons-react';
import Portal from '../components/Portal';
import { EXHIBITS } from '../data/exhibits';
import type { Era } from '../data/types';
import { useLang } from '../lib/lang';
import { exhibitHref, exploreHref } from '../lib/router';
import { ERA_ICON } from '../ui';

const Journey = lazy(() => import('./Journey'));
const Thread = lazy(() => import('../components/Thread'));
const TwoFutures = lazy(() => import('../components/TwoFutures'));

const ERAS: { era: Era; range: string; long: 'eraPastLong' | 'eraPresentLong' | 'eraFutureLong'; text: 'legendPast' | 'legendPresent' | 'legendFuture' }[] = [
  { era: 'past', range: '2006–2025', long: 'eraPastLong', text: 'legendPast' },
  { era: 'present', range: '2026', long: 'eraPresentLong', text: 'legendPresent' },
  { era: 'future', range: '2027–2046', long: 'eraFutureLong', text: 'legendFuture' },
];

/** Mounts its children only when the section comes near the screen (heavy visualisations stay out of the first load). */
function Near({ children, minH }: { children: React.ReactNode; minH: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!('IntersectionObserver' in window)) { setSeen(true); return; }
    const io = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { setSeen(true); io.disconnect(); } }, { rootMargin: '300px' });
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return <div ref={ref} style={seen ? undefined : { minHeight: minH }}>{seen && children}</div>;
}

export default function Home() {
  const { lang, t } = useLang();
  const [crossed, setCrossed] = useState(false);
  const [journey, setJourney] = useState(false);
  const [strand, setStrand] = useState('');

  const cross = () => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCrossed(true);
    window.setTimeout(() => {
      setJourney(true);
      requestAnimationFrame(() => document.getElementById('journey')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }));
    }, reduced ? 0 : 900);
  };

  return (
    <>
      <section className="hero ink" aria-labelledby="hero-h">
        <div className="wrap hero-in">
          <div className="hero-text">
            <p className="kicker">{t('heroKicker')}</p>
            <h1 id="hero-h">{t('heroTitle')}</h1>
            <p className="lead">{t('heroText')}</p>
            <p className="row">
              <button type="button" className="btn copper" onClick={cross} aria-expanded={journey} aria-controls="journey">
                <IconDoorEnter aria-hidden size={20} stroke={1.75} />{t('ctaPortal')}
              </button>
              <a className="btn ghost light" href={exploreHref()}>{t('ctaExplore', { n: EXHIBITS.length })}<IconArrowRight aria-hidden size={18} stroke={1.75} className="flip" /></a>
            </p>
            <p className="portal-hint">{t('portalHint')}</p>
          </div>
          <Portal crossed={crossed} />
        </div>
      </section>

      <div id="journey" className="wrap journey-slot">
        {journey && (
          <Suspense fallback={<p className="journey loading" role="status">{t('loading')}</p>}>
            <Journey onClose={() => { setJourney(false); setCrossed(false); }} />
          </Suspense>
        )}
      </div>

      <section className="wrap section" aria-labelledby="eras-h">
        <h2 id="eras-h" className="section-h">{t('legendTitle')}</h2>
        <ol className="era-key">
          {ERAS.map(({ era, range, long, text }) => {
            const Icon = ERA_ICON[era];
            const list = EXHIBITS.filter((e) => e.era === era).sort((a, b) => a.year - b.year);
            return (
              <li key={era} className={`ek ${era}`}>
                <p className="ek-range">{range}</p>
                <h3><Icon aria-hidden size={20} stroke={1.75} />{t(long)}</h3>
                <p>{t(text)}</p>
                <p className="ek-n">
                  <a href={list.length === 1 ? exhibitHref(list[0].id) : exploreHref({ era })}>
                    {list.length === 1 ? list[0].title[lang] : t('worksCount', { n: list.length })}
                    <IconArrowRight aria-hidden size={16} stroke={1.75} className="flip" />
                  </a>
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="paper-band" aria-labelledby="thread-h">
        <div className="wrap section">
          <h2 id="thread-h" className="section-h">{t('threadTitle')}</h2>
          <p className="section-lead">{t('threadIntro')}</p>
          <Near minH={520}>
            <Suspense fallback={<p role="status">{t('loading')}</p>}>
              <Thread strand={strand} onStrand={setStrand} />
            </Suspense>
          </Near>
        </div>
      </section>

      <section className="wrap section" aria-label={t('futuresTitle')}>
        <p className="section-lead">{t('futuresIntro')}</p>
        <Near minH={480}>
          <Suspense fallback={<p role="status">{t('loading')}</p>}>
            <TwoFutures id="moon-station" pick />
          </Suspense>
        </Near>
      </section>

      <section className="ink suggest-band" aria-labelledby="sg-h">
        <div className="wrap">
          <h2 id="sg-h">{t('homeSuggestTitle')}</h2>
          <p>{t('sgIntro')}</p>
          <a className="btn copper" href="#/suggest"><IconWriting aria-hidden size={20} stroke={1.75} />{t('sgTitle')}</a>
        </div>
      </section>
    </>
  );
}
