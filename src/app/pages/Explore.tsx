import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LayoutGrid, Search, GitCommitHorizontal, X } from 'lucide-react';
import { SORTED } from '../data/exhibits';
import { STRANDS, STRANDS_OF } from '../data/thread';
import type { Exhibit, Lang } from '../data/types';
import { fold } from '../i18n';
import { ICONS } from '../icons';
import { useLang } from '../lib/lang';
import { exploreHref } from '../lib/router';
import Card from '../components/Card';
import { ERA_ICON, Eyebrow } from '../ui';
import { Loading } from '../App';

const Thread = lazy(() => import('../components/Thread'));
const ERAS = ['past', 'present', 'future'] as const;

function haystack(e: Exhibit, lang: Lang) {
  // search in the current language, plus titles in both languages and the year
  return fold([e.title.fr, e.title.en, e.year, e.by[lang], e.what[lang], e.how[lang], e.why[lang], e.date[lang]].join(' '));
}

interface Props { q: string; era: string; theme: string; strand: string; view: 'thread' | 'index' }

const pill = 'relative inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors';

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
    <section className="explore" aria-labelledby="ex-h">
      <header className="relative isolate overflow-hidden bg-navy text-ivory">
        <div aria-hidden className="grain absolute inset-0 -z-10 opacity-60" />
        <div aria-hidden className="absolute -right-20 -top-32 -z-10 size-96 rounded-full bg-emerald/25 blur-[100px]" />
        <div className="wrap flex flex-wrap items-end justify-between gap-6 pb-10 pt-14 lg:pt-20">
          <div className="max-w-2xl">
            <Eyebrow dark>2006 — 2046</Eyebrow>
            <h1 id="ex-h" className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1.05]">{t('exploreTitle')}</h1>
          </div>
          <nav className="view-switch flex rounded-full border border-white/15 p-1" aria-label={t('viewLabel')}>
            {([['index', LayoutGrid, t('viewIndex')], ['thread', GitCommitHorizontal, t('viewThread')]] as const).map(([v, Icon, label]) => (
              <a key={v} href={exploreHref({ ...f, view: v })} aria-current={view === v ? 'page' : undefined}
                className={`${pill} ${view === v ? 'text-navy' : 'text-ivory/80 hover:text-ivory'}`}>
                {view === v && <motion.span layoutId="view-pill" className="absolute inset-0 rounded-full bg-ivory" />}
                <Icon aria-hidden size={18} className="relative" /><span className="relative">{label}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="wrap py-10 lg:py-14">
        {view === 'thread' ? (
          <>
            <p className="mb-8 max-w-3xl text-lg leading-relaxed text-muted">{t('threadIntro')}</p>
            <Suspense fallback={<Loading />}>
              <Thread strand={strand} onStrand={(s) => { location.hash = exploreHref({ strand: s, view: 'thread' }).slice(1); }} headingLevel={2} />
            </Suspense>
          </>
        ) : (
          <>
            <form className="filters grid gap-6 rounded-3xl border border-navy/10 bg-paper p-5 shadow-card md:p-7" role="search" onSubmit={(e) => e.preventDefault()}>
              <label className="relative block">
                <span className="sr-only">{t('searchLabel')}</span>
                <Search aria-hidden size={20} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-muted" />
                <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder={t('searchPh')} enterKeyHint="search"
                  className="h-14 w-full rounded-full border border-navy/15 bg-ivory pl-14 pr-5 text-base text-ink transition-shadow placeholder:text-muted/80 focus:border-emerald focus:shadow-[0_0_0_4px_rgb(19_132_119/0.15)] focus:outline-none" />
              </label>
              <div className="grid gap-5 lg:grid-cols-[auto_1fr] lg:items-start lg:gap-10">
                <fieldset>
                  <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted">{t('filterEra')}</legend>
                  <div className="seg flex flex-wrap gap-2">
                    <a href={exploreHref({ ...f, era: '' })} aria-current={!era ? 'true' : undefined} className={`${pill} border ${!era ? 'border-navy bg-navy text-ivory' : 'border-navy/15 hover:border-navy/40'}`}>{t('all')}</a>
                    {ERAS.map((x) => {
                      const Icon = ERA_ICON[x];
                      const tone = { past: 'border-emerald bg-emerald-700 text-white', present: 'border-amber bg-amber text-navy', future: 'border-future bg-future text-white' }[x];
                      return <a key={x} href={exploreHref({ ...f, era: x })} aria-current={era === x ? 'true' : undefined}
                        className={`${pill} border ${era === x ? tone : 'border-navy/15 hover:border-navy/40'}`}><Icon aria-hidden size={16} />{eraLabel[x]}</a>;
                    })}
                  </div>
                </fieldset>
                <fieldset>
                  <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted">{t('filterStrand')}</legend>
                  <div className="chips flex flex-wrap gap-2">
                    <a href={exploreHref({ ...f, strand: '' })} aria-current={!strand ? 'true' : undefined} className={`${pill} border ${!strand ? 'border-navy bg-navy text-ivory' : 'border-navy/15 hover:border-navy/40'}`}>{t('all')}</a>
                    {STRANDS.map((s) => {
                      const Icon = ICONS[s.icon];
                      return <a key={s.id} href={exploreHref({ ...f, strand: s.id })} aria-current={strand === s.id ? 'true' : undefined}
                        className={`${pill} border ${strand === s.id ? 'border-navy bg-navy text-ivory' : 'border-navy/15 hover:border-navy/40'}`}><Icon aria-hidden size={16} />{s.short[lang]}</a>;
                    })}
                  </div>
                </fieldset>
              </div>
            </form>
            <p className="results mt-8 flex flex-wrap items-center gap-4 text-sm font-medium text-muted" role="status" aria-live="polite">
              {t('results', { n: list.length })}
              {any && <a className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-navy/15 px-3 text-navy hover:border-navy/40" href={exploreHref({ view })} onClick={() => setText('')}><X aria-hidden size={16} />{t('reset')}</a>}
            </p>
            {list.length === 0
              ? <p className="empty mt-6 rounded-3xl border border-dashed border-navy/20 p-12 text-center text-muted">{t('noResults')}</p>
              : (
                <motion.ol layout className="catalogue mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {list.map((e, i) => (
                      <motion.li key={e.id} layout className={`entry ${e.era}`}
                        initial={{ opacity: 0, scale: 0.96, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.4, delay: Math.min(i, 8) * 0.03, ease: [0.22, 1, 0.36, 1] }}>
                        <Card e={e} eager={i < 3} />
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </motion.ol>
              )}
          </>
        )}
      </div>
    </section>
  );
}
