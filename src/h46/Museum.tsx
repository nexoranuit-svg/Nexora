import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { I18nProvider, useI18n } from './i18n';
import { usePrefs, storage } from './store';
import { useRoute, type Route } from './router';
import { audio } from './audio/museumAudio';
import { ROOMS, workById } from './data';
import { DoorIntro } from './ui/DoorIntro';
import { LangWelcome } from './ui/LangWelcome';
import { LangNotice } from './ui/LangPicker';
import { Header } from './ui/Header';
import { Captions } from './ui/Captions';
import { Icon } from './ui/icons';
import { GuideProvider } from './guide/GuideContext';
import { Guide } from './guide/Guide';
import { Home, Years, YearView, Timeline, Rooms, RoomView, Collection, MuseumMap } from './pages/Explore';
import { WorkPage } from './pages/WorkPage';
import { Quiz, VisitorSpace, Guestbook, Propose, Settings, About, GuidePage, NotFound } from './pages/Visitor';
import './styles/museum.css';

/* The original 3D experience is preserved and loaded only when the visitor enters it. */
const Immersive = lazy(() => import('../App'));
const to3d = (code: string): 'fr' | 'en' | 'ar' =>
  code === 'ar' || code === 'mey' ? 'ar' : ['fr', 'wo', 'ff', 'snk'].includes(code) ? 'fr' : 'en';

class Boundary extends Component<{ children: ReactNode; fallback: ReactNode; k: string }, { err: boolean }> {
  state = { err: false };
  static getDerivedStateFromError() { return { err: true }; }
  componentDidCatch(e: unknown) { console.error('[HUMANITY 2046]', e); }
  componentDidUpdate(p: { k: string }) { if (p.k !== this.props.k && this.state.err) this.setState({ err: false }); }
  render() { return this.state.err ? this.props.fallback : this.props.children; }
}

function ErrorView() {
  const { t } = useI18n();
  return (
    <div className="page narrow-page center">
      <h1 className="page-title">{t('err.title')}</h1>
      <p>{t('err.text')}</p>
      <a className="btn-gold" href="#/">{t('nav.home')}</a>
    </div>
  );
}

function Page({ route, replayDoor }: { route: Route; replayDoor: () => void }) {
  switch (route.page) {
    case 'home': return <Home />;
    case 'years': return <Years />;
    case 'year': {
      const y = Number(route.arg);
      return y >= 2006 && y <= 2046 ? <YearView year={y} /> : <Years />;
    }
    case 'timeline': return <Timeline />;
    case 'rooms': return <Rooms />;
    case 'room': {
      const r = ROOMS.find((x) => x.id === route.arg);
      return r ? <RoomView room={r} /> : <Rooms />;
    }
    case 'inventions': return <Collection />;
    case 'work': {
      const w = route.arg ? workById(route.arg) : undefined;
      return w ? <WorkPage work={w} /> : <NotFound />;
    }
    case 'map': return <MuseumMap />;
    case 'quiz': return <Quiz />;
    case 'visitor': return <VisitorSpace />;
    case 'guestbook': return <Guestbook />;
    case 'propose': return <Propose />;
    case 'settings': return <Settings onReplayDoor={replayDoor} />;
    case 'about': return <About />;
    case 'guide': return <GuidePage />;
    default: return <NotFound />;
  }
}

function Shell() {
  const { t, info, lang, setLang, ready } = useI18n();
  const route = useRoute();
  const [prefs] = usePrefs();
  const [door, setDoor] = useState<boolean>(() => prefs.doorEveryVisit || !storage.get('entered', false));
  const [welcome, setWelcome] = useState(false);
  const [offline, setOffline] = useState(typeof navigator !== 'undefined' && !navigator.onLine);
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const in3d = route.page === '3d';

  /* language attributes (also restored after leaving the 3D wing, which sets its own) */
  useEffect(() => {
    if (in3d) return;
    const h = document.documentElement;
    h.lang = info.code; h.dir = info.dir; h.dataset.font = info.font ?? 'latin';
    document.title = `HUMANITY 2046 — ${t('tagline')}`;
  }, [in3d, info, t]);

  useEffect(() => {
    const h = document.documentElement;
    h.classList.toggle('h46-mode', !in3d);
    h.classList.toggle('reduce-motion', prefs.reduceMotion);
    h.classList.toggle('light-fx', prefs.lightFx);
    h.classList.toggle('high-contrast', prefs.contrast);
    h.style.setProperty('--text-scale', String(prefs.textScale));
  }, [in3d, prefs]);

  /* the 3D wing has its own soundscape: pause the museum music there */
  useEffect(() => {
    if (in3d) audio.stopMusic();
    else if (audio.ctx && !audio.prefs.muted) audio.startMusic();
  }, [in3d]);

  useEffect(() => {
    const on = () => setOffline(!navigator.onLine);
    window.addEventListener('online', on);
    window.addEventListener('offline', on);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', on); };
  }, []);

  /* page transitions: sound + focus the new page title for screen readers */
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (route.page !== 'work') {
      audio.transition();
      window.scrollTo({ top: 0, behavior: prefs.reduceMotion ? 'auto' : 'smooth' });
      requestAnimationFrame(() => main.current?.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true }));
    }
  }, [route.page, route.arg]); // eslint-disable-line react-hooks/exhaustive-deps

  const doorDone = useCallback(() => {
    setDoor(false);
    storage.set('entered', true);
    if (!storage.get('welcomed', false)) setWelcome(true);
  }, []);

  if (in3d) {
    return (
      <Suspense fallback={<div className="h46-loading">{t('loading')}</div>}>
        <Immersive lang={to3d(lang)} onLang={(l) => setLang(l)} onExit={() => { location.hash = '#/'; }} exitLabel={t('im.back')} />
      </Suspense>
    );
  }

  return (
    <div className={`h46 era-${route.page}`}>
      <a className="skip-link" href="#main">{t('skip')}</a>
      {door && <DoorIntro onDone={doorDone} />}
      {!door && welcome && <LangWelcome onClose={() => { setWelcome(false); storage.set('welcomed', true); }} />}
      <Header route={route} />
      <LangNotice />
      {offline && <p className="offline" role="status"><Icon name="info" size={14} /> {t('err.offline')}</p>}
      <main id="main" ref={main} className={`h-main${ready ? '' : ' loading'}`} key={route.page + (route.page === 'work' ? '' : route.arg ?? '')}>
        <Boundary k={route.page + route.arg} fallback={<ErrorView />}>
          <Page route={route} replayDoor={() => setDoor(true)} />
        </Boundary>
      </main>
      <Footer />
      <Guide />
      <Captions />
    </div>
  );
}

function Footer() {
  const { t } = useI18n();
  return (
    <footer className="h-footer">
      <div className="ornament" aria-hidden="true"><i /><b>✦</b><i /></div>
      <p><b>HUMANITY 2046</b> · {t('tagline')}</p>
      <p className="small muted">{t('home.kicker')} · {t('lang.machine')}</p>
      <nav className="footer-links">
        <a href="#/about">{t('nav.about')}</a>
        <a href="#/settings">{t('settings')}</a>
        <a href="#/visitor">{t('prog.title')}</a>
        <a href="#/3d">{t('nav.immersive')}</a>
      </nav>
    </footer>
  );
}

export default function Museum() {
  return (
    <I18nProvider>
      <GuideProvider>
        <Shell />
      </GuideProvider>
    </I18nProvider>
  );
}
