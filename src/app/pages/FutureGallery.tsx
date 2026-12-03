import { lazy, Suspense, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CircleDashed, FlaskConical, Sparkles, TriangleAlert } from 'lucide-react';
import { EXHIBITS, BY_ID } from '../data/exhibits';
import { FUTURES_OF } from '../data/futures';
import { ICONS } from '../icons';
import { useLang } from '../lib/lang';
import { exhibitHref, futureHref } from '../lib/router';
import { ARROW, PageHead, Visual } from '../ui';
import { Loading } from '../App';

const TwoFutures = lazy(() => import('../components/TwoFutures'));
const SCENARIOS = EXHIBITS.filter((e) => e.era === 'future');

/** 5 segments: how far today's science is from the scenario (editorial estimate, shown as such). */
function Meter({ n }: { n: number }) {
  const { t } = useLang();
  return (
    <p className="meter flex items-center gap-3 text-sm text-ivory/80">
      <span aria-hidden className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => <span key={i} className={`h-2 w-6 rounded-full ${i <= n ? 'bg-future-300' : 'bg-white/15'}`} />)}
      </span>
      {t('maturity', { n })}
    </p>
  );
}


export default function FutureGallery({ id }: { id: string }) {
  const { lang, t } = useLang();
  const [sort, setSort] = useState<'year' | 'maturity'>('year');
  const [view, setView] = useState<'imagine' | 'today'>('imagine');
  const list = [...SCENARIOS].sort((a, b) => (sort === 'year' ? a.year - b.year : (b.maturity ?? 0) - (a.maturity ?? 0) || a.year - b.year));
  const cur = BY_ID[id] ?? list[0];
  const Icon = ICONS[cur.icon];

  const select = (x: string) => {
    setView('imagine');
    history.replaceState(null, '', futureHref(x));
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  };

  return (
    <section className="future-gallery" aria-labelledby="fg-h">
      <PageHead id="fg-h" eyebrow="2027 — 2046" title={t('fgTitle')} intro={t('fgIntro')} glow="bg-future/40">
        <p role="note" className="fg-banner mt-8 inline-flex items-center gap-2 rounded-full border border-dashed border-future-300/60 bg-future/15 px-4 py-2 text-sm font-semibold text-future-300">
          <CircleDashed aria-hidden size={16} />{t('fgBanner')}
        </p>
      </PageHead>

      <div className="bg-navy-800 text-ivory">
        <div className="wrap grid gap-8 py-12 lg:grid-cols-[19rem_1fr] lg:gap-12 lg:py-16">
          {/* scenario selector */}
          <div className="min-w-0">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-mist">{t('fgPick')}</h2>
              <div role="group" aria-label={t('fgSort')} className="flex rounded-full border border-white/15 p-1">
                {(['year', 'maturity'] as const).map((k) => (
                  <button key={k} type="button" aria-pressed={sort === k} onClick={() => setSort(k)}
                    className={`fg-sort relative min-h-8 whitespace-nowrap rounded-full px-3 text-xs font-semibold ${sort === k ? 'text-navy' : 'text-ivory/75 hover:text-ivory'}`}>
                    {sort === k && <motion.span layoutId="fg-sort" className="absolute inset-0 rounded-full bg-ivory" />}
                    <span className="relative">{k === 'year' ? t('fgSortYear') : t('fgSortMat')}</span>
                  </button>
                ))}
              </div>
            </div>
            <ul className="fg-list grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
              {list.map((e) => {
                const on = e.id === cur.id;
                const I = ICONS[e.icon];
                return (
                  <motion.li layout key={e.id}>
                    <button type="button" aria-pressed={on} onClick={() => select(e.id)}
                      className={`fg-item relative flex w-full min-h-12 items-center gap-3 rounded-2xl px-4 py-2.5 text-left transition-colors ${on ? 'text-ivory' : 'text-ivory/70 hover:bg-white/5 hover:text-ivory'}`}>
                      {on && <motion.span layoutId="fg-on" className="absolute inset-0 rounded-2xl border border-future-300/40 bg-future/20" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                      {I && <I aria-hidden size={18} className="relative shrink-0 text-future-300" />}
                      <span className="relative font-display text-lg text-amber-300">{e.year}</span>
                      <span className="relative text-sm">{e.title[lang]}</span>
                    </button>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          {/* selected scenario */}
          <div className="min-w-0" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article key={cur.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}
                className="fg-detail grid gap-8 md:grid-cols-[1fr_1.1fr] lg:grid-cols-1 xl:grid-cols-[1fr_1.15fr]">
                <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-dashed border-future-300/40 bg-navy">
                  <Visual e={cur} sizes="(min-width: 1024px) 30vw, 90vw" />
                </div>
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full bg-future/25 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-future-300">
                    <CircleDashed aria-hidden size={14} />{t('eraFuture')} · {cur.year}
                  </p>
                  <h2 className="mt-4 flex items-start gap-3 font-display text-3xl leading-tight md:text-4xl">
                    {Icon && <Icon aria-hidden size={30} className="mt-1 shrink-0 text-future-300" />}{cur.title[lang]}
                  </h2>
                  <div className="mt-4">{cur.maturity && <Meter n={cur.maturity} />}</div>
                  <div role="group" aria-label={t('fgTitle')} className="mt-6 inline-flex max-w-full flex-wrap rounded-3xl border border-white/15 p-1">
                    {(['imagine', 'today'] as const).map((k) => (
                      <button key={k} type="button" aria-pressed={view === k} onClick={() => setView(k)}
                        className={`fg-view relative inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold ${view === k ? 'text-navy' : 'text-ivory/75 hover:text-ivory'}`}>
                        {view === k && <motion.span layoutId="fg-view" className="absolute inset-0 rounded-full bg-ivory" />}
                        <span className="relative inline-flex items-center gap-2">
                          {k === 'imagine' ? <Sparkles aria-hidden size={16} /> : <FlaskConical aria-hidden size={16} />}
                          {k === 'imagine' ? t('fgImagine') : t('fgToday')}
                        </span>
                      </button>
                    ))}
                  </div>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p key={view} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
                      className="fg-text mt-5 text-lg leading-relaxed text-ivory/85">
                      {view === 'imagine' ? cur.what[lang] : cur.basis?.[lang]}
                    </motion.p>
                  </AnimatePresence>
                  <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
                    <h3 className="flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.14em] text-amber-300"><TriangleAlert aria-hidden size={16} />{t('fgLimits')}</h3>
                    <p className="mt-2 leading-relaxed text-ivory/80">{cur.limits[lang]}</p>
                  </div>
                  <a className="group/btn mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-amber-300 underline-offset-4 hover:underline" href={exhibitHref(cur.id)}>
                    {t('fgOpen')}<ArrowRight aria-hidden size={16} className={ARROW} />
                  </a>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {FUTURES_OF[cur.id] && (
        <div className="bg-ivory-200/60 py-16 lg:py-20">
          <div className="wrap">
            <Suspense fallback={<Loading />}><TwoFutures key={cur.id} id={cur.id} /></Suspense>
          </div>
        </div>
      )}
    </section>
  );
}
