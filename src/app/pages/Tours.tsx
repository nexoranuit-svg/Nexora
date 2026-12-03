import { lazy, Suspense } from 'react';
import { Clock, Footprints, Play, Sparkles } from 'lucide-react';
import { BY_ID } from '../data/exhibits';
import { TOURS } from '../data/museum';
import { useLang } from '../lib/lang';
import { tourHref } from '../lib/router';
import { ERA_DOT, PageHead, Reveal, btn } from '../ui';
import { Loading } from '../App';

const Journey = lazy(() => import('./Journey'));

export default function Tours({ minutes }: { minutes: number }) {
  const { lang, t } = useLang();
  const tour = TOURS.find((x) => x.minutes === minutes);

  return (
    <section className="tours" aria-labelledby="tours-h">
      <PageHead id="tours-h" eyebrow={t('navTours')} title={t('toursTitle')} intro={t('toursIntro')} glow="bg-amber/25" />
      <div className="wrap py-14 lg:py-20">
        {tour ? (
          <Suspense fallback={<Loading />}>
            <Journey key={tour.minutes} ids={tour.ids} stepMs={tour.stepSec * 1000} driftSec={tour.minutes === 1 ? 1 : 0}
              title={`${t('tourMin', { n: tour.minutes })} · ${tour.name[lang]}`} closeLabel={t('tourQuit')}
              onClose={() => { location.hash = tourHref(); }}
              endLinks={<>
                <a className={btn.amber} href={tourHref()}>{t('tourOther')}</a>
                <a className={btn.ghost} href="#/build">{t('bfTitle')}</a>
              </>} />
          </Suspense>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2">
            {TOURS.map((x, i) => (
              <Reveal as="li" key={x.minutes} delay={(i % 2) * 0.08}>
                <article className={`tour-card group relative flex h-full flex-col rounded-3xl border p-7 shadow-card ${i === 0 ? 'tour-recommended border-amber/50 bg-amber-50/70 ring-1 ring-amber/30' : 'border-navy/10 bg-paper'} transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-lift focus-within:-translate-y-1.5 md:p-8`}>
                  {i === 0 && <p className="mb-3 inline-flex items-center gap-1.5 self-start rounded-full bg-amber px-3 py-1 text-xs font-bold text-navy"><Sparkles aria-hidden size={13} />{t('tourForNew')}</p>}
                  <p className="flex items-baseline gap-2 text-navy">
                    <span className="font-display text-6xl font-semibold leading-none">{x.minutes}</span>
                    <span className="text-lg font-semibold text-muted">min</span>
                  </p>
                  <h2 className="mt-4 font-display text-2xl text-navy">
                    <a href={tourHref(x.minutes)} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">{x.name[lang]}</a>
                  </h2>
                  <p className="mt-2 leading-relaxed text-muted">{x.intro[lang]}</p>
                  <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                    <span className="inline-flex items-center gap-1.5"><Footprints aria-hidden size={16} />{t('tourStops', { n: x.ids.length })}</span>
                    <span className="inline-flex items-center gap-1.5"><Clock aria-hidden size={16} />{BY_ID[x.ids[0]].year} → {BY_ID[x.ids[x.ids.length - 1]].year}</span>
                  </p>
                  {/* the route at a glance: one dot per stop, coloured by era */}
                  <ol aria-hidden className="mt-6 flex items-center gap-1">
                    {x.ids.map((id) => <li key={id} className={`h-1.5 flex-1 rounded-full ${ERA_DOT[BY_ID[id].era]}`} />)}
                  </ol>
                  <p className="mt-auto pt-7">
                    <span aria-hidden className={`${btn.dark} pointer-events-none`}><Play size={18} />{t('tourStart')}</span>
                  </p>
                </article>
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
