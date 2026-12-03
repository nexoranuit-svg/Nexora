import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight, Clock, DoorOpen, Lightbulb, Library, LayoutGrid, PenLine, Shapes, Telescope } from 'lucide-react';
import LostArchive from '../components/LostArchive';
import { COLLECTIONS, ROOMS } from '../data/museum';
import Portal from '../components/Portal';
import Card from '../components/Card';
import { BY_ID, EXHIBITS } from '../data/exhibits';
import type { Era } from '../data/types';
import { useLang } from '../lib/lang';
import { exhibitHref, exploreHref } from '../lib/router';
import type { UIKey } from '../i18n';
import { ARROW, ERA_ICON, ERA_DOT, ERA_TEXT, Eyebrow, Reveal, btn } from '../ui';
import { Loading } from '../App';

const Journey = lazy(() => import('./Journey'));
const Thread = lazy(() => import('../components/Thread'));
const TwoFutures = lazy(() => import('../components/TwoFutures'));

const ERAS: { era: Era; range: string; long: 'eraPastLong' | 'eraPresentLong' | 'eraFutureLong'; text: 'legendPast' | 'legendPresent' | 'legendFuture' }[] = [
  { era: 'past', range: '2006–2025', long: 'eraPastLong', text: 'legendPast' },
  { era: 'present', range: '2026', long: 'eraPresentLong', text: 'legendPresent' },
  { era: 'future', range: '2027–2046', long: 'eraFutureLong', text: 'legendFuture' },
];

/** A preview of the gallery: documented works across themes, the 2026 mission and one scenario. */
const FEATURED = ['webb', 'black-hole-image', 'crispr', 'ingenuity', 'artemis-ii', 'moon-station'].filter((id) => BY_ID[id]);

const COUNTS = {
  works: EXHIBITS.length,
  facts: EXHIBITS.filter((e) => e.era !== 'future').length,
  scenarios: EXHIBITS.filter((e) => e.era === 'future').length,
  sources: new Set(EXHIBITS.flatMap((e) => e.sources.map((s) => s.url))).size,
};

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

const SCEN = EXHIBITS.filter((e) => e.era === 'future').length;
const EXPERIENCES: { href: string; Icon: typeof Library; title: UIKey; text: UIKey; stat: UIKey; n: number; tone: string }[] = [
  { href: '#/rooms', Icon: Library, title: 'roomsTitle', text: 'roomsIntro', stat: 'expRooms', n: ROOMS.length, tone: 'border-navy/10 bg-paper text-navy' },
  { href: '#/collections', Icon: Shapes, title: 'colTitle', text: 'colIntro', stat: 'expCollections', n: COLLECTIONS.length, tone: 'border-navy/10 bg-paper text-navy' },
  { href: '#/tours', Icon: Clock, title: 'toursTitle', text: 'toursIntro', stat: 'expTours', n: 0, tone: 'border-amber/30 bg-amber-50 text-amber-700' },
  { href: '#/future', Icon: Telescope, title: 'fgTitle', text: 'fgIntro', stat: 'expFuture', n: SCEN, tone: 'border-dashed border-future/40 bg-future-50 text-future-700' },
  { href: '#/explore', Icon: LayoutGrid, title: 'exploreTitle', text: 'homeFeaturedText', stat: 'expExplore', n: EXHIBITS.length, tone: 'border-navy/10 bg-paper text-navy' },
  { href: '#/build', Icon: Lightbulb, title: 'bfTitle', text: 'bfIntro', stat: 'expBuild', n: 0, tone: 'border-navy bg-navy text-ivory' },
];

const rise = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } } as const;

export default function Home() {
  const { lang, t } = useLang();
  const reduce = useReducedMotion();
  const [crossed, setCrossed] = useState(false);
  const [journey, setJourney] = useState(false);
  const [strand, setStrand] = useState('');
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const portalY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);

  const cross = () => {
    setCrossed(true);
    window.setTimeout(() => {
      setJourney(true);
      requestAnimationFrame(() => document.getElementById('journey')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }));
    }, reduce ? 0 : 900);
  };

  return (
    <>
      <section ref={hero} className="relative isolate overflow-hidden bg-navy text-ivory" aria-labelledby="hero-h">
        <div aria-hidden className="grain absolute inset-0 -z-10 opacity-60" />
        <div aria-hidden className="absolute -left-40 top-10 -z-10 size-[520px] rounded-full bg-future/25 blur-[120px]" />
        <div aria-hidden className="absolute -bottom-40 right-0 -z-10 size-[460px] rounded-full bg-emerald/25 blur-[120px]" />
        <div className="wrap grid items-center gap-10 pb-16 pt-12 lg:min-h-[calc(100svh-180px)] lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-20">
          <motion.div style={{ y: textY }} initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12 } } }}>
            <motion.div variants={rise}><Eyebrow dark>{t('heroKicker')}</Eyebrow></motion.div>
            <motion.h1 id="hero-h" variants={rise} className="font-display text-[clamp(2.4rem,6vw,4.6rem)] leading-[1.04] tracking-tight">
              {t('heroTitle')}
            </motion.h1>
            <motion.p variants={rise} className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/80">{t('heroText')}</motion.p>
            <motion.p variants={rise} className="mt-9 flex flex-wrap gap-3">
              <button type="button" className={btn.amber} onClick={cross} aria-expanded={journey} aria-controls="journey">
                <DoorOpen aria-hidden size={20} />{t('ctaPortal')}
              </button>
              <a className={btn.ghostLight} href={exploreHref()}>{t('ctaExplore', { n: EXHIBITS.length })}<ArrowRight aria-hidden size={18} className={ARROW} /></a>
            </motion.p>
            <motion.p variants={rise} className="mt-6 text-sm text-mist">{t('portalHint')}</motion.p>
            <motion.p variants={rise} className="mt-3">
              <a className="group/btn inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-amber-300 underline-offset-4 hover:underline" href="#archive"
                onClick={(e) => { e.preventDefault(); document.getElementById('archive')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }}>
                {t('archiveEyebrow')} — {t('archiveCta')}<ArrowRight aria-hidden size={16} className={ARROW} />
              </a>
            </motion.p>
          </motion.div>
          <motion.div style={{ y: portalY }}><Portal crossed={crossed} /></motion.div>
        </div>
        {/* key figures, all computed from the collection itself */}
        <div className="border-t border-white/10 bg-navy-800/60">
          <dl className="wrap grid grid-cols-2 gap-y-6 py-7 md:grid-cols-4">
            {([['works', 'statWorks', 'text-ivory'], ['facts', 'statFacts', 'text-emerald-300'], ['scenarios', 'statScenarios', 'text-future-300'], ['sources', 'statSources', 'text-amber-300']] as const).map(([k, label, tone], i) => (
              <motion.div key={k} className="flex flex-col-reverse gap-1 md:border-l md:border-white/10 md:pl-6 md:first:border-l-0 md:first:pl-0"
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.1 }}>
                <dt className="text-sm text-mist">{t(label)}</dt>
                <dd className={`font-display text-4xl font-semibold ${tone}`}>{COUNTS[k]}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </section>

      <div id="journey" className="wrap scroll-mt-24">
        {journey && (
          <Suspense fallback={<Loading />}>
            <Journey onClose={() => { setJourney(false); setCrossed(false); }} />
          </Suspense>
        )}
      </div>

      <LostArchive />

      <section className="wrap py-20 lg:py-28" aria-labelledby="exp-h">
        <Reveal className="mb-10 max-w-2xl">
          <Eyebrow>{t('expEyebrow')}</Eyebrow>
          <h2 id="exp-h" className="font-display text-4xl leading-tight text-navy md:text-5xl">{t('expTitle')}</h2>
        </Reveal>
        <ul className="experiences grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCES.map((x, i) => (
            <Reveal as="li" key={x.href} delay={(i % 3) * 0.07}>
              <article className={`exp group relative flex h-full flex-col rounded-3xl border p-6 shadow-card transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-lift focus-within:-translate-y-1.5 ${x.tone}`}>
                <p className="flex items-center justify-between gap-3">
                  <span className="grid size-12 place-items-center rounded-2xl bg-current/10"><x.Icon aria-hidden size={22} /></span>
                  <span className="text-sm font-semibold">{t(x.stat, { n: x.n })}</span>
                </p>
                <h3 className="mt-5 font-display text-2xl">
                  <a href={x.href} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">{t(x.title)}</a>
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed">{t(x.text)}</p>
                <ArrowRight aria-hidden size={20} className="mt-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </article>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="wrap pb-20 lg:pb-28" aria-labelledby="feat-h">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>{t('homeFeatured')}</Eyebrow>
            <h2 id="feat-h" className="font-display text-4xl leading-tight text-navy md:text-5xl">{t('exploreTitle')}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{t('homeFeaturedText')}</p>
          </div>
          <a className={btn.ghost} href={exploreHref()}>{t('seeAll')}<ArrowRight aria-hidden size={18} className={ARROW} /></a>
        </Reveal>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((id, i) => (
            <Reveal as="li" key={id} delay={(i % 3) * 0.08}><Card e={BY_ID[id]} /></Reveal>
          ))}
        </ul>
      </section>

      <section className="border-y border-navy/10 bg-paper" aria-labelledby="eras-h">
        <div className="wrap py-20 lg:py-24">
          <Reveal>
            <Eyebrow>{t('homeErasTitle')}</Eyebrow>
            <h2 id="eras-h" className="max-w-2xl font-display text-4xl leading-tight text-navy md:text-5xl">{t('legendTitle')}</h2>
          </Reveal>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {ERAS.map(({ era, range, long, text }, i) => {
              const Icon = ERA_ICON[era];
              const list = EXHIBITS.filter((e) => e.era === era).sort((a, b) => a.year - b.year);
              return (
                <Reveal as="li" key={era} delay={i * 0.1}
                  className={`group relative flex h-full flex-col rounded-3xl border bg-ivory p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift ${era === 'future' ? 'border-dashed border-future/40' : 'border-navy/10'}`}>
                  <span aria-hidden className={`absolute inset-x-7 top-0 h-1 rounded-b-full ${ERA_DOT[era]}`} />
                  <p className={`font-display text-2xl font-semibold ${ERA_TEXT[era]}`}>{range}</p>
                  <h3 className="mt-3 flex items-center gap-2 text-lg font-semibold text-navy"><Icon aria-hidden size={20} className={ERA_TEXT[era]} />{t(long)}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted">{t(text)}</p>
                  <p className="mt-6">
                    <a className={`group/btn inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline ${ERA_TEXT[era]}`}
                      href={list.length === 1 ? exhibitHref(list[0].id) : exploreHref({ era })}>
                      {list.length === 1 ? list[0].title[lang] : t('worksCount', { n: list.length })}
                      <ArrowRight aria-hidden size={16} className={ARROW} />
                    </a>
                  </p>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="wrap py-20 lg:py-28" aria-labelledby="thread-h">
        <Reveal className="mb-10 max-w-3xl">
          <Eyebrow>2006 — 2046</Eyebrow>
          <h2 id="thread-h" className="font-display text-4xl leading-tight text-navy md:text-5xl">{t('threadTitle')}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{t('threadIntro')}</p>
        </Reveal>
        <Near minH={520}>
          <Suspense fallback={<Loading />}>
            <Thread strand={strand} onStrand={setStrand} />
          </Suspense>
        </Near>
      </section>

      <section className="bg-ivory-200/60 py-20 lg:py-28" aria-label={t('futuresTitle')}>
        <div className="wrap">
          <Reveal><p className="mb-8 max-w-3xl text-lg leading-relaxed text-muted">{t('futuresIntro')}</p></Reveal>
          <Near minH={480}>
            <Suspense fallback={<Loading />}>
              <TwoFutures id="moon-station" pick />
            </Suspense>
          </Near>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-navy text-ivory" aria-labelledby="sg-h">
        <div aria-hidden className="grain absolute inset-0 -z-10 opacity-60" />
        <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-amber/20 blur-[100px]" />
        <Reveal className="wrap flex flex-col items-start gap-6 py-20 md:flex-row md:items-center md:justify-between lg:py-24">
          <div className="max-w-2xl">
            <h2 id="sg-h" className="font-display text-4xl leading-tight md:text-5xl">{t('homeSuggestTitle')}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ivory/80">{t('sgIntro')}</p>
          </div>
          <p className="flex flex-wrap gap-3">
            <a className={btn.amber} href="#/build"><Lightbulb aria-hidden size={20} />{t('bfTitle')}</a>
            <a className={btn.ghostLight} href="#/suggest"><PenLine aria-hidden size={20} />{t('sgTitle')}</a>
          </p>
        </Reveal>
      </section>
    </>
  );
}
