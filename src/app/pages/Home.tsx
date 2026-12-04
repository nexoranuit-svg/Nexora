import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { m, useReducedMotion } from 'motion/react';
import { ArrowRight, Clock, DoorOpen, Lightbulb, Network, PenLine, Play, Shapes, Telescope } from 'lucide-react';
import LostArchive from '../components/LostArchive';
import Portal from '../components/Portal';
import Card from '../components/Card';
import RoomDoor from '../components/RoomDoor';
import { ROOMS } from '../data/museum';
import { BY_ID, EXHIBITS } from '../data/exhibits';
import type { Era } from '../data/types';
import { useLang } from '../lib/lang';
import { exploreHref } from '../lib/router';
import type { UIKey } from '../i18n';
import { ARROW, ERA_ICON, ERA_TEXT, Eyebrow, Reveal, btn } from '../ui';
import { Loading } from '../App';

const Journey = lazy(() => import('./Journey'));
const TwoFutures = lazy(() => import('../components/TwoFutures'));

/** The three times of the museum, as a compact key in the hero (each with its colour and sign). */
const ERAS: { era: Era; range: string; short: 'eraPast' | 'eraPresent' | 'eraFuture'; text: 'legendPast' | 'legendPresent' | 'legendFuture' }[] = [
  { era: 'past', range: '2006–2025', short: 'eraPast', text: 'legendPast' },
  { era: 'present', range: '2026', short: 'eraPresent', text: 'legendPresent' },
  { era: 'future', range: '2027–2046', short: 'eraFuture', text: 'legendFuture' },
];
const KEY_TONE = { past: 'border-emerald-300/40 text-emerald-300', present: 'border-amber-300/50 text-amber-300', future: 'border-dashed border-future-300/60 text-future-300' } as const;

/** A preview of the gallery: documented works across themes, the 2026 mission and one scenario. */
const FEATURED = ['webb', 'black-hole-image', 'crispr', 'ingenuity', 'artemis-ii', 'moon-station'].filter((id) => BY_ID[id]);

const COUNTS = {
  works: EXHIBITS.length,
  facts: EXHIBITS.filter((e) => e.era !== 'future').length,
  scenarios: EXHIBITS.filter((e) => e.era === 'future').length,
  sources: new Set(EXHIBITS.flatMap((e) => e.sources.map((s) => s.url))).size,
};

/** The visit, in six steps: each one is a section of this page. */
const STEPS: { id: string; label: UIKey }[] = [
  { id: 'archive', label: 'stepStory' },
  { id: 'fragments-start', label: 'stepMemories' },
  { id: 'home-rooms', label: 'stepRooms' },
  { id: 'home-works', label: 'stepWorks' },
  { id: 'home-future', label: 'stepFuture' },
  { id: 'home-build', label: 'stepBuild' },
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

/** Scrolls to a section of the page without touching the hash (the hash is the router's). */
function go(id: string, smooth: boolean) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
  (el.querySelector<HTMLElement>('h2') ?? el).focus({ preventScroll: true });
}

/** Six-step path: sticky on large screens, shows where the visitor is. */
function Path() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [cur, setCur] = useState('');
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const els = STEPS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((en) => {
      const vis = en.filter((x) => x.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis[0]) setCur(vis[0].target.id);
    }, { rootMargin: '-35% 0px -55% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  const at = STEPS.findIndex((s) => s.id === cur);
  return (
    <nav aria-label={t('pathLabel')} className="path z-40 border-b border-navy/10 bg-ivory/95 backdrop-blur lg:sticky lg:top-[72px]">
      <ol className="wrap flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
        {STEPS.map((s, i) => {
          const on = i === at;
          return (
            <li key={s.id} className="shrink-0">
              <a href={`#${s.id}`} aria-current={on ? 'step' : undefined} onClick={(e) => { e.preventDefault(); go(s.id, !reduce); }}
                className={`path-step relative flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium transition-colors ${on ? 'text-navy' : i < at ? 'text-emerald-700' : 'text-muted hover:text-navy'}`}>
                {on && <m.span layoutId="path-on" className="absolute inset-0 rounded-full bg-navy/[0.07]" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                <span className={`relative grid size-6 place-items-center rounded-full text-xs font-bold ${on ? 'bg-navy text-ivory' : i < at ? 'bg-emerald-50 text-emerald-700' : 'bg-ivory-200 text-muted'}`}>{i + 1}</span>
                <span className="relative">{t(s.label)}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Numbered section heading: the step of the path it belongs to. */
function StepHead({ n, id, title, text, dark = false }: { n: number; id: string; title: string; text?: string; dark?: boolean }) {
  return (
    <div className="max-w-2xl">
      <p className={`mb-3 font-sans text-xs font-bold uppercase tracking-[0.2em] ${dark ? 'text-amber-300' : 'text-amber-700'}`}>{String(n).padStart(2, '0')} / 06</p>
      <h2 id={id} tabIndex={-1} className={`font-display text-4xl leading-tight outline-none md:text-5xl ${dark ? 'text-ivory' : 'text-navy'}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-ivory/80' : 'text-muted'}`}>{text}</p>}
    </div>
  );
}

const rise = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } } as const;

export default function Home() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [crossed, setCrossed] = useState(false);
  const [journey, setJourney] = useState(false);

  const cross = () => {
    setCrossed(true);
    window.setTimeout(() => {
      setJourney(true);
      requestAnimationFrame(() => document.getElementById('journey')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }));
    }, reduce ? 0 : 900);
  };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-ivory" aria-labelledby="hero-h">
        <div aria-hidden className="grain absolute inset-0 -z-10 opacity-60" />
        <div aria-hidden className="absolute -left-40 top-10 -z-10 size-[520px] rounded-full bg-future/25 blur-[120px]" />
        <div aria-hidden className="absolute -bottom-40 right-0 -z-10 size-[460px] rounded-full bg-emerald/25 blur-[120px]" />
        <div className="wrap grid items-center gap-10 pb-14 pt-12 lg:min-h-[calc(100svh-200px)] lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-16">
          <m.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12 } } }}>
            <m.div variants={rise}><Eyebrow dark>{t('heroKicker')}</Eyebrow></m.div>
            <m.h1 id="hero-h" variants={rise} className="font-display text-[clamp(2.4rem,6vw,4.6rem)] leading-[1.04] tracking-tight">
              {t('heroTitle')}
            </m.h1>
            <m.p variants={rise} className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/80">{t('heroText')}</m.p>
            {/* the key to the whole museum, readable at a glance */}
            <m.ul variants={rise} aria-label={t('heroKey')} className="hero-key mt-6 flex flex-wrap gap-2">
              {ERAS.map(({ era, range, short, text }) => {
                const Icon = ERA_ICON[era];
                return (
                  <li key={era} title={t(text)} className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm ${KEY_TONE[era]}`}>
                    <Icon aria-hidden size={15} /><b className="font-semibold">{t(short)}</b><span className="text-ivory/70">{range}</span>
                  </li>
                );
              })}
            </m.ul>
            <m.p variants={rise} className="mt-8 flex flex-wrap gap-3">
              <button type="button" className={`${btn.amber} hero-start`} onClick={() => go('archive', !reduce)}><Play aria-hidden size={18} />{t('heroStart')}</button>
              <button type="button" className={btn.ghostLight} onClick={cross} aria-expanded={journey} aria-controls="journey">
                <DoorOpen aria-hidden size={20} />{t('ctaPortal')}
              </button>
            </m.p>
            <m.p variants={rise} className="mt-5 text-sm">
              <a className="group/btn inline-flex min-h-11 items-center gap-2 font-semibold text-ivory/85 underline-offset-4 hover:text-ivory hover:underline" href={exploreHref()}>
                {t('ctaExplore', { n: EXHIBITS.length })}<ArrowRight aria-hidden size={16} className={ARROW} />
              </a>
            </m.p>
          </m.div>
          <m.div>
            <Portal crossed={crossed} />
            <p className="mt-3 text-center text-sm text-mist">{t('portalHint')}</p>
          </m.div>
        </div>
        {/* key figures, all computed from the collection itself */}
        <div className="border-t border-white/10 bg-navy-800/60">
          <dl className="wrap grid grid-cols-2 gap-y-6 py-7 md:grid-cols-4">
            {([['works', 'statWorks', 'text-ivory'], ['facts', 'statFacts', 'text-emerald-300'], ['scenarios', 'statScenarios', 'text-future-300'], ['sources', 'statSources', 'text-amber-300']] as const).map(([k, label, tone], i) => (
              <m.div key={k} className="flex flex-col-reverse gap-1 md:border-l md:border-white/10 md:pl-6 md:first:border-l-0 md:first:pl-0"
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.1 }}>
                <dt className="text-sm text-mist">{t(label)}</dt>
                <dd className={`font-display text-4xl font-semibold ${tone}`}>{COUNTS[k]}</dd>
              </m.div>
            ))}
          </dl>
        </div>
      </section>

      <Path />

      <div id="journey" className="wrap scroll-mt-32">
        {journey && (
          <Suspense fallback={<Loading />}>
            <Journey onClose={() => { setJourney(false); setCrossed(false); }} />
          </Suspense>
        )}
      </div>

      {/* 1–2 · the story and the memories */}
      <LostArchive next="home-rooms" />

      {/* 3 · the rooms */}
      <section id="home-rooms" className="wrap scroll-mt-32 py-20 lg:py-28" aria-labelledby="home-rooms-h">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <StepHead n={3} id="home-rooms-h" title={t('roomsTitle')} text={t('roomsIntro')} />
          <a className={btn.ghost} href="#/rooms">{t('roomEnter')}<ArrowRight aria-hidden size={18} className={ARROW} /></a>
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {ROOMS.map((r, i) => <Reveal as="li" key={r.id} delay={i * 0.06}><RoomDoor r={r} i={i} size="small" level={3} /></Reveal>)}
        </ul>
        <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-muted">
          <span>{t('homeRoomsAlt')}</span>
          <a className="inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-700 underline-offset-4 hover:underline" href="#/tours"><Clock aria-hidden size={17} />{t('toursTitle')}</a>
          <a className="inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-700 underline-offset-4 hover:underline" href="#/collections"><Shapes aria-hidden size={17} />{t('colTitle')}</a>
        </p>
      </section>

      {/* 4 · the achievements */}
      <section id="home-works" className="scroll-mt-32 border-y border-navy/10 bg-paper" aria-labelledby="home-works-h">
        <div className="wrap py-20 lg:py-28">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <StepHead n={4} id="home-works-h" title={t('exploreTitle')} text={t('homeFeaturedText')} />
            <p className="flex flex-wrap gap-3">
              <a className={btn.ghost} href="#/map"><Network aria-hidden size={18} />{t('mapCta')}</a>
              <a className={btn.dark} href={exploreHref()}>{t('seeAll')}<ArrowRight aria-hidden size={18} className={ARROW} /></a>
            </p>
          </Reveal>
          <ul className="featured grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED.map((id, i) => (
              <Reveal as="li" key={id} delay={(i % 3) * 0.08}><Card e={BY_ID[id]} /></Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 · the future (hypotheses) */}
      <section id="home-future" className="scroll-mt-32 bg-ivory-200/60 py-20 lg:py-28" aria-labelledby="home-future-h">
        <div className="wrap">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <StepHead n={5} id="home-future-h" title={t('fgTitle')} text={t('homeFutureText')} />
            <a className={btn.ghost} href="#/future"><Telescope aria-hidden size={18} />{t('fgTitle')}<ArrowRight aria-hidden size={18} className={ARROW} /></a>
          </Reveal>
          <Near minH={480}>
            <Suspense fallback={<Loading />}>
              <TwoFutures id="moon-station" pick headingLevel={3} />
            </Suspense>
          </Near>
        </div>
      </section>

      {/* 6 · build the future */}
      <section id="home-build" className="relative isolate scroll-mt-32 overflow-hidden bg-navy text-ivory" aria-labelledby="home-build-h">
        <div aria-hidden className="grain absolute inset-0 -z-10 opacity-60" />
        <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-amber/20 blur-[100px]" />
        <Reveal className="wrap flex flex-col items-start gap-8 py-20 md:flex-row md:items-end md:justify-between lg:py-24">
          <StepHead n={6} id="home-build-h" title={t('bfTitle')} text={t('bfIntro')} dark />
          <p className="flex flex-wrap gap-3">
            <a className={btn.amber} href="#/build"><Lightbulb aria-hidden size={20} />{t('bfTabFuture')}</a>
            <a className={btn.ghostLight} href="#/suggest"><PenLine aria-hidden size={20} />{t('sgTitle')}</a>
          </p>
        </Reveal>
      </section>
    </>
  );
}
