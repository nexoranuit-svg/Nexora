import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, m, LazyMotion } from 'motion/react';
import { LoaderCircle, Menu, X } from 'lucide-react';
import { LANGS } from './i18n';
import { LangProvider, useLang } from './lib/lang';
import { useRoute, type Route } from './lib/router';
import Home from './pages/Home';
import { Mark, btn } from './ui';
import { Anomaly, MatrixProvider, MuseumClock, OpenInvestigation } from './matrix/Matrix';
import { MX } from './matrix/anomalies';

// Loaded only when opened: keeps the first page light.
const Explore = lazy(() => import('./pages/Explore'));
const Exhibit = lazy(() => import('./pages/Exhibit'));
const MemoryMap = lazy(() => import('./pages/MemoryMap'));
const Method = lazy(() => import('./pages/Method'));
const Admin = lazy(() => import('./pages/Admin'));
const Suggest = lazy(() => import('./pages/Suggest'));
const Rooms = lazy(() => import('./pages/Rooms'));
const Collections = lazy(() => import('./pages/Collections'));
const Tours = lazy(() => import('./pages/Tours'));
const FutureGallery = lazy(() => import('./pages/FutureGallery'));

const loadFeatures = () => import('./lib/motion-features').then((r) => r.default);

export default function App() {
  return (
    <LangProvider>
      {/* every animation follows the visitor's "reduce motion" setting */}
      <MotionConfig reducedMotion="user">
        {/* strict: only the light `m` components are allowed; their features load in a separate chunk */}
        <LazyMotion features={loadFeatures} strict>
          {/* the investigation of "Bug in the matrix": hidden until a visitor opens it */}
          <MatrixProvider>
            <Shell />
          </MatrixProvider>
        </LazyMotion>
      </MotionConfig>
    </LangProvider>
  );
}

export function Loading({ dark = false }: { dark?: boolean }) {
  const { t } = useLang();
  return (
    <p role="status" className={`flex items-center justify-center gap-3 py-16 text-sm ${dark ? 'text-mist' : 'text-muted'}`}>
      <LoaderCircle aria-hidden size={20} className="animate-spin text-emerald" />{t('loading')}
    </p>
  );
}

function Shell() {
  const { lang, setLang, t } = useLang();
  const route = useRoute();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const [open, setOpen] = useState(false);
  const key = route.page === 'exhibit' ? 'exhibit:' + route.id : route.page === 'rooms' ? 'rooms:' + route.id : route.page === 'tours' ? 'tours:' + route.minutes : route.page;

  // On page change: close the menu, scroll to top and move focus to the content (screen readers, keyboard).
  useEffect(() => {
    setOpen(false);
    if (first.current) { first.current = false; return; }
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [key]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const zone = route.page === 'exhibit' ? 'explore' : route.page === 'suggest' ? 'build' : route.page;
  const nav: { href: string; page: string; label: string }[] = [
    { href: '#/rooms', page: 'rooms', label: t('navRooms') },
    { href: '#/collections', page: 'collections', label: t('navCollections') },
    { href: '#/tours', page: 'tours', label: t('navTours') },
    { href: '#/map', page: 'map', label: t('navMap') },
    { href: '#/future', page: 'future', label: t('navFutureShort') },
    { href: '#/explore', page: 'explore', label: t('navExplore') },
    { href: '#/build', page: 'build', label: t('navBuild') },
    { href: '#/method', page: 'method', label: t('navMethodShort') },
  ];

  const langSwitch = (
    <div className="flex items-center rounded-full border border-white/15 p-1" role="group" aria-label={t('langLabel')}>
      {LANGS.map((l) => (
        <button key={l.id} type="button" lang={l.id} aria-pressed={lang === l.id} title={l.name} aria-label={l.name} onClick={() => setLang(l.id)}
          className={`relative min-h-9 min-w-10 rounded-full px-2.5 text-xs font-bold tracking-wider transition-colors ${lang === l.id ? 'text-navy' : 'text-ivory/75 hover:text-ivory'}`}>
          {lang === l.id && <m.span layoutId="lang-pill" className="absolute inset-0 rounded-full bg-ivory" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
          <span className="relative">{l.label}</span>
        </button>
      ))}
    </div>
  );

  return (
    <>
      <a className="skip sr-only z-[60] rounded-full bg-amber px-5 py-3 font-semibold text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        href="#main" onClick={(e) => { e.preventDefault(); main.current?.focus(); }}>{t('skip')}</a>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-navy text-ivory">
        <div className="wrap flex h-16 items-center gap-4 lg:h-[72px]">
          <a className="mr-auto flex min-h-11 items-center gap-3" href="#/" aria-label="HUMANITY 2046">
            <Mark />
            <span className="flex flex-col leading-tight">
              <b className="font-display text-[1.05rem] tracking-[0.08em]">HUMANITY 2046</b>
              <small className="hidden text-[0.72rem] text-mist sm:block">{t('brandSub')}</small>
            </span>
          </a>
          <nav aria-label="Menu" className="nav hidden items-center gap-0.5 xl:flex">
            {nav.map((n) => {
              const on = zone === n.page;
              return (
                <a key={n.page} href={n.href} aria-current={on ? 'page' : undefined}
                  className={`relative whitespace-nowrap rounded-full px-3 py-2.5 text-sm font-medium transition-colors ${on ? 'text-ivory' : 'text-ivory/70 hover:text-ivory'}`}>
                  {on && <m.span layoutId="nav-pill" className="absolute inset-0 rounded-full border border-white/10 bg-white/10" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                  <span className="relative">{n.label}</span>
                  {on && <m.span layoutId="nav-dot" className="absolute -bottom-[3px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-amber" />}
                </a>
              );
            })}
          </nav>
          <div className="hidden xl:block">{langSwitch}</div>
          <button type="button" className="grid size-11 place-items-center rounded-full border border-white/15 xl:hidden"
            aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t('menuClose') : t('menuOpen')} onClick={() => setOpen((o) => !o)}>
            {open ? <X aria-hidden size={20} /> : <Menu aria-hidden size={20} />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <m.div id="mobile-menu" key="menu" className="overflow-hidden border-t border-white/10 xl:hidden"
              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
              <nav aria-label="Menu mobile" className="wrap grid gap-1 py-4 sm:grid-cols-2">
                {nav.map((n, i) => (
                  <m.a key={n.page} href={n.href} aria-current={zone === n.page ? 'page' : undefined}
                    initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}
                    className={`flex min-h-12 items-center rounded-xl px-4 font-display text-xl ${zone === n.page ? 'bg-white/10 text-ivory' : 'text-ivory/80'}`}>
                    {n.label}
                  </m.a>
                ))}
                <div className="mt-3 px-1 sm:col-span-2">{langSwitch}</div>
              </nav>
            </m.div>
          )}
        </AnimatePresence>
      </header>
      <main id="main" ref={main} tabIndex={-1} className="outline-none">
        <AnimatePresence mode="wait" initial={false}>
          <m.div key={key} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
            <Suspense fallback={<Loading />}>
              <Page route={route} />
            </Suspense>
          </m.div>
        </AnimatePresence>
      </main>
      <footer className="foot bg-navy text-ivory">
        <div className="wrap grid gap-8 py-14 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <p className="mb-4 flex items-center gap-3"><Anomaly id="logo" label="HUMANITY 2046" className="inline-flex"><Mark size={26} mirrored /></Anomaly><b className="font-display tracking-[0.08em]">HUMANITY 2046</b></p>
            <p className="max-w-xl text-sm leading-relaxed text-mist">{t('footer')}</p>
            <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              <MuseumClock />
              <OpenInvestigation label={MX.report} className="inline-flex min-h-10 items-center gap-2 text-sm text-ivory/80 underline-offset-4 hover:text-amber-300 hover:underline" />
            </p>
          </div>
          <p className="flex flex-wrap gap-x-6 gap-y-2 text-sm md:justify-end">
            {[['#/rooms', t('navRooms')], ['#/collections', t('navCollections')], ['#/tours', t('navTours')], ['#/map', t('mapTitle')], ['#/future', t('navFuture')], ['#/explore', t('navExplore')],
              ['#/build', t('bfTitle')], ['#/suggest', t('sgTitle')], ['#/method', t('navMethod')]].map(([h, l]) => (
              <a key={h} className="text-ivory/80 underline-offset-4 hover:text-amber-300 hover:underline" href={h}>{l}</a>
            ))}
          </p>
        </div>
      </footer>
    </>
  );
}

function Page({ route }: { route: Route }) {
  const { t } = useLang();
  switch (route.page) {
    case 'home': return <Home />;
    case 'explore': return <Explore {...route} />;
    case 'exhibit': return <Exhibit id={route.id} />;
    case 'method': return <Method />;
    case 'suggest': return <Suggest />;
    case 'build': return <Suggest world="future" />;
    case 'rooms': return <Rooms id={route.id} />;
    case 'collections': return <Collections id={route.id} />;
    case 'tours': return <Tours minutes={route.minutes} />;
    case 'future': return <FutureGallery id={route.id} />;
    case 'map': return <MemoryMap id={route.id} />;
    case 'admin': return <Admin />;
    default: return (
      <section className="wrap py-28 text-center">
        <h1 className="font-display text-7xl text-navy">404</h1>
        <p className="mt-4 text-muted">{t('notFound')}</p>
        <p className="mt-8"><a className={btn.dark} href="#/">{t('navHome')}</a></p>
      </section>
    );
  }
}
