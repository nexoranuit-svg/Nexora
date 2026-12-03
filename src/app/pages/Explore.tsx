import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { IconLayoutList, IconSearch, IconTimeline, IconX } from '@tabler/icons-react';
import { SORTED } from '../data/exhibits';
import { STRANDS, STRANDS_OF } from '../data/thread';
import type { Exhibit, Lang } from '../data/types';
import { fold } from '../i18n';
import { ICONS } from '../icons';
import { useLang } from '../lib/lang';
import { exhibitHref, exploreHref } from '../lib/router';
import { ERA_ICON, StrandTag } from '../ui';

const Thread = lazy(() => import('../components/Thread'));
const ERAS = ['past', 'present', 'future'] as const;

function haystack(e: Exhibit, lang: Lang) {
  // search in the current language, plus titles in all languages and the year
  return fold([e.title.fr, e.title.ar, e.title.en, e.year, e.by[lang], e.what[lang], e.how[lang], e.why[lang], e.date[lang]].join(' '));
}

interface Props { q: string; era: string; theme: string; strand: string; view: 'thread' | 'index' }

export default function Explore({ q, era, theme, strand, view }: Props) {
  const { lang, t } = useLang();
  const [text, setText] = useState(q);
  useEffect(() => setText(q), [q]);

  // keep the URL in sync (shareable searches) without adding history entries on each key press
  useEffect(() => {
    const id = setTimeout(() => {
      const h = exploreHref({ q: text.trim(), era, theme, strand, view });
      if (location.hash !== h) history.replaceState(null, '', h);
    }, 300);
    return () => clearTimeout(id);
  }, [text, era, theme, strand, view]);

  const index = useMemo(() => SORTED.map((e) => [e, haystack(e, lang)] as const), [lang]);
  const words = fold(text).split(/\s+/).filter(Boolean);
  const list = index
    .filter(([e, h]) => (!era || e.era === era) && (!theme || e.theme === theme) && (!strand || STRANDS_OF[e.id].includes(strand as never)) && words.every((w) => h.includes(w)))
    .map(([e]) => e);

  const eraLabel = { past: t('eraPast'), present: t('eraPresent'), future: t('eraFuture') };
  const any = text || era || theme || strand;
  const f = { q: text, era, theme, strand, view };

  return (
    <section className="wrap page explore" aria-labelledby="ex-h">
      <header className="page-head">
        <h1 id="ex-h">{t('exploreTitle')}</h1>
        <nav className="view-switch" aria-label={t('viewLabel')}>
          <a href={exploreHref({ ...f, view: 'index' })} aria-current={view === 'index' ? 'page' : undefined}><IconLayoutList aria-hidden size={18} stroke={1.75} />{t('viewIndex')}</a>
          <a href={exploreHref({ ...f, view: 'thread' })} aria-current={view === 'thread' ? 'page' : undefined}><IconTimeline aria-hidden size={18} stroke={1.75} />{t('viewThread')}</a>
        </nav>
      </header>

      {view === 'thread' ? (
        <>
          <p className="section-lead">{t('threadIntro')}</p>
          <Suspense fallback={<p role="status">{t('loading')}</p>}>
            <Thread strand={strand} onStrand={(s) => { location.hash = exploreHref({ strand: s, view: 'thread' }).slice(1); }} headingLevel={2} />
          </Suspense>
        </>
      ) : (
        <>
          <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
            <label className="search">
              <span className="sr">{t('searchLabel')}</span>
              <IconSearch aria-hidden size={20} stroke={1.75} />
              <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder={t('searchPh')} enterKeyHint="search" />
            </label>
            <fieldset>
              <legend>{t('filterEra')}</legend>
              <div className="seg">
                <a href={exploreHref({ ...f, era: '' })} aria-current={!era ? 'true' : undefined}>{t('all')}</a>
                {ERAS.map((x) => {
                  const Icon = ERA_ICON[x];
                  return <a key={x} className={`seg-${x}`} href={exploreHref({ ...f, era: x })} aria-current={era === x ? 'true' : undefined}><Icon aria-hidden size={16} stroke={1.75} />{eraLabel[x]}</a>;
                })}
              </div>
            </fieldset>
            <fieldset>
              <legend>{t('filterStrand')}</legend>
              <div className="chips">
                <a href={exploreHref({ ...f, strand: '' })} aria-current={!strand ? 'true' : undefined}>{t('all')}</a>
                {STRANDS.map((s) => {
                  const Icon = ICONS[s.icon];
                  return <a key={s.id} className={`s-${s.id}`} href={exploreHref({ ...f, strand: s.id })} aria-current={strand === s.id ? 'true' : undefined}><Icon aria-hidden size={16} stroke={1.5} />{s.short[lang]}</a>;
                })}
              </div>
            </fieldset>
          </form>
          <p className="results" role="status" aria-live="polite">
            {t('results', { n: list.length })}
            {any && <a className="link" href={exploreHref({ view })} onClick={() => setText('')}><IconX aria-hidden size={16} stroke={1.75} />{t('reset')}</a>}
          </p>
          {list.length === 0
            ? <p className="empty">{t('noResults')}</p>
            : <ol className="catalogue">{list.map((e) => <Entry key={e.id} e={e} />)}</ol>}
        </>
      )}
    </section>
  );
}

/** One line of the catalogue: year, era mark, title, author/institution, why it matters, threads. */
function Entry({ e }: { e: Exhibit }) {
  const { lang } = useLang();
  const Icon = ICONS[e.icon];
  const EraI = ERA_ICON[e.era];
  const [main, second] = STRANDS_OF[e.id];
  return (
    <li className={`entry ${e.era}`}>
      <a href={exhibitHref(e.id)}>
        <span className="en-year">{e.year}</span>
        <span className="en-ico" aria-hidden>{Icon && <Icon size={26} stroke={1.5} />}</span>
        <span className="en-body">
          <span className="en-title">{e.title[lang]}</span>
          <span className="en-by"><EraI aria-hidden size={14} stroke={2} />{e.date[lang]} · {e.by[lang]}</span>
          <span className="en-why">{e.why[lang]}</span>
        </span>
      </a>
      <p className="en-strands"><StrandTag id={main} />{second && <StrandTag id={second} second />}</p>
    </li>
  );
}
