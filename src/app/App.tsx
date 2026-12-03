import { lazy, Suspense, useEffect, useRef } from 'react';
import { LANGS } from './i18n';
import { LangProvider, useLang } from './lib/lang';
import { useRoute, type Route } from './lib/router';
import Home from './pages/Home';
import Explore from './pages/Explore';
import { Mark } from './ui';

// Loaded only when opened: keeps the first page light.
const Exhibit = lazy(() => import('./pages/Exhibit'));
const Method = lazy(() => import('./pages/Method'));
const Admin = lazy(() => import('./pages/Admin'));
const Suggest = lazy(() => import('./pages/Suggest'));

export default function App() {
  return (
    <LangProvider>
      <Shell />
    </LangProvider>
  );
}

function Shell() {
  const { lang, setLang, t } = useLang();
  const route = useRoute();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const key = route.page === 'exhibit' ? 'exhibit:' + route.id : route.page;

  // On page change: scroll to top and move focus to the content (screen readers, keyboard).
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [key]);

  const zone = route.page === 'exhibit' ? 'explore' : route.page;
  const nav: { href: string; page: string; label: string }[] = [
    { href: '#/', page: 'home', label: t('navHome') },
    { href: '#/explore', page: 'explore', label: t('navExplore') },
    { href: '#/method', page: 'method', label: t('navMethod') },
    { href: '#/suggest', page: 'suggest', label: t('navSuggest') },
  ];

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); main.current?.focus(); }}>{t('skip')}</a>
      <header className="top">
        <div className="wrap top-in">
          <a className="brand" href="#/" aria-label="HUMANITY 2046">
            <Mark />
            <span><b>HUMANITY 2046</b><small>{t('brandSub')}</small></span>
          </a>
          <nav aria-label="Menu" className="nav">
            {nav.map((n) => (
              <a key={n.page} href={n.href} aria-current={zone === n.page ? 'page' : undefined}>{n.label}</a>
            ))}
          </nav>
          <div className="langs" role="group" aria-label={t('langLabel')}>
            {LANGS.map((l) => (
              <button key={l.id} type="button" lang={l.id} aria-pressed={lang === l.id} title={l.name} aria-label={l.name} onClick={() => setLang(l.id)}>
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </header>
      <main id="main" ref={main} tabIndex={-1}>
        <Suspense fallback={<p className="wrap loading" role="status">{t('loading')}</p>}>
          <Page route={route} />
        </Suspense>
      </main>
      <footer className="foot">
        <div className="wrap">
          <p className="foot-brand"><Mark size={22} /><b>HUMANITY 2046</b></p>
          <p>{t('footer')}</p>
          <p className="foot-links"><a href="#/method">{t('navMethod')}</a><a href="#/suggest">{t('sgTitle')}</a></p>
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
    case 'admin': return <Admin />;
    default: return <section className="wrap page notfound"><h1>404</h1><p>{t('notFound')}</p><p><a className="btn" href="#/">{t('navHome')}</a></p></section>;
  }
}
