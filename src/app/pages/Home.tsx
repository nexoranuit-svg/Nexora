import { lazy, Suspense, useState } from 'react';
import { ArrowRight, BadgeCheck, Compass, Hourglass, Sparkles } from 'lucide-react';
import { EXHIBITS } from '../data/exhibits';
import type { Era } from '../data/types';
import { useLang } from '../lib/lang';
import { exhibitHref, exploreHref } from '../lib/router';
import Ideas from './Ideas';

const Journey = lazy(() => import('./Journey'));

const ERAS: { era: Era; icon: typeof BadgeCheck; long: 'eraPastLong' | 'eraPresentLong' | 'eraFutureLong' }[] = [
  { era: 'past', icon: BadgeCheck, long: 'eraPastLong' },
  { era: 'present', icon: Hourglass, long: 'eraPresentLong' },
  { era: 'future', icon: Sparkles, long: 'eraFutureLong' },
];

export default function Home() {
  const { lang, t } = useLang();
  const [journey, setJourney] = useState(false);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="kicker">{t('heroKicker')}</p>
          <h1>{t('heroTitle')}</h1>
          <p className="lead">{t('heroText')}</p>
          <p className="row">
            <button type="button" className="btn" onClick={() => setJourney(true)} aria-expanded={journey} aria-controls="journey">
              <Compass aria-hidden size={18} />{t('ctaJourney')}
            </button>
            <a className="btn ghost" href={exploreHref()}>{t('ctaExplore', { n: EXHIBITS.length })}<ArrowRight aria-hidden size={18} className="flip" /></a>
          </p>
        </div>
      </section>

      <div id="journey" className="wrap">
        {journey && (
          <Suspense fallback={<p className="journey loading" role="status">{t('loading')}</p>}>
            <Journey onClose={() => setJourney(false)} />
          </Suspense>
        )}
      </div>

      <section className="wrap section" aria-labelledby="legend-h">
        <h2 id="legend-h">{t('legendTitle')}</h2>
        <div className="legend">
          <p className="legend-item past"><BadgeCheck aria-hidden size={20} /><span><b>{t('eraPast')}</b> — {t('legendPast')}</span></p>
          <p className="legend-item future"><Sparkles aria-hidden size={20} /><span><b>{t('eraFuture')}</b> — {t('legendFuture')}</span></p>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="eras-h">
        <h2 id="eras-h">{t('homeErasTitle')}</h2>
        <div className="eras">
          {ERAS.map(({ era, icon: Icon, long }) => {
            const list = EXHIBITS.filter((e) => e.era === era).sort((a, b) => a.year - b.year);
            return (
              <article key={era} className={`era era-${era}`}>
                <h3><Icon aria-hidden size={20} />{t(long)}</h3>
                <p className="muted">{list.length === 1 ? t('worksOne') : t('worksCount', { n: list.length })}</p>
                <ul className="era-list">
                  {list.slice(0, 4).map((e) => (
                    <li key={e.id}><a href={exhibitHref(e.id)}><span className="yr">{e.year}</span>{e.title[lang]}</a></li>
                  ))}
                </ul>
                {list.length > 4 && <a className="link" href={exploreHref({ era })}>{t('seeAll')} <ArrowRight aria-hidden size={16} className="flip" /></a>}
              </article>
            );
          })}
        </div>
      </section>

      <Ideas />
    </>
  );
}
