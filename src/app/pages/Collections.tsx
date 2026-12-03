import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { BY_ID } from '../data/exhibits';
import { COLLECTIONS } from '../data/museum';
import { STRAND, STRANDS_OF, type StrandId } from '../data/thread';
import { useLang } from '../lib/lang';
import { collectionHref, exhibitHref } from '../lib/router';
import { ARROW, EraBadge, PageHead, Visual, btn } from '../ui';

/** Threads shared by at least two pieces of the collection (from the editorial classification). */
function shared(ids: string[]): StrandId[] {
  const n: Partial<Record<StrandId, number>> = {};
  ids.forEach((id) => (STRANDS_OF[id] ?? []).forEach((s) => { n[s] = (n[s] ?? 0) + 1; }));
  return (Object.keys(n) as StrandId[]).filter((s) => (n[s] ?? 0) >= 2).sort((a, b) => (n[b] ?? 0) - (n[a] ?? 0));
}

export default function Collections({ id }: { id: string }) {
  const { lang, t } = useLang();
  const col = COLLECTIONS.find((c) => c.id === id) ?? COLLECTIONS[0];
  const list = col.ids.map((x) => BY_ID[x]).filter(Boolean).sort((a, b) => a.year - b.year);
  const [k, setK] = useState(0);
  useEffect(() => setK(0), [col.id]);
  const e = list[Math.min(k, list.length - 1)];
  const go = (d: number) => setK((x) => (x + d + list.length) % list.length);
  const pick = (c: string) => { history.replaceState(null, '', collectionHref(c)); window.dispatchEvent(new HashChangeEvent('hashchange')); };
  const threads = shared(col.ids);
  const fut = e.era === 'future';

  return (
    <section className="collections" aria-labelledby="col-h">
      <PageHead id="col-h" eyebrow={t('navCollections')} title={t('colTitle')} intro={t('colIntro')} glow="bg-future/30">
        <nav aria-label={t('colPick')} className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {COLLECTIONS.map((c, i) => {
            const on = c.id === col.id;
            return (
              <a key={c.id} href={collectionHref(c.id)} aria-current={on ? 'true' : undefined} onClick={(ev) => { ev.preventDefault(); pick(c.id); }}
                className={`col-tab relative flex min-h-16 flex-col justify-between rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${on ? 'border-amber text-navy' : 'border-white/15 text-ivory/85 hover:border-white/40 hover:text-ivory'}`}>
                {on && <m.span layoutId="col-on" className="absolute inset-0 rounded-2xl bg-amber" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                <span className={`relative text-xs font-bold ${on ? 'text-navy/70' : 'text-mist'}`}>{String(i + 1).padStart(2, '0')} · {c.ids.length}</span>
                <span className="relative font-semibold leading-snug">{c.name[lang]}</span>
              </a>
            );
          })}
        </nav>
      </PageHead>

      <div className="wrap py-12 lg:py-16">
        <AnimatePresence mode="wait" initial={false}>
          <m.section key={col.id} id={'col-' + col.id} aria-labelledby="col-cur-h" className="collection grid gap-10 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-14"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <div>
              <p className="font-display text-5xl font-semibold text-navy/15">{String(COLLECTIONS.indexOf(col) + 1).padStart(2, '0')}</p>
              <h2 id="col-cur-h" className="mt-1 font-display text-3xl leading-tight text-navy md:text-4xl">{col.name[lang]}</h2>
              <h3 className="mt-6 font-sans text-xs font-bold uppercase tracking-[0.18em] text-amber-700">{t('colLink')}</h3>
              <p className="col-angle mt-2 leading-relaxed text-ink/85">{col.angle[lang]}</p>
              {threads.length > 0 && <>
                <h3 className="mt-6 font-sans text-xs font-bold uppercase tracking-[0.18em] text-muted">{t('colThreads')}</h3>
                <p className="mt-2 flex flex-wrap gap-2">{threads.map((s) => <span key={s} className="rounded-full border border-navy/15 bg-paper px-3 py-1 text-sm">{STRAND[s].name[lang]}</span>)}</p>
              </>}
            </div>

            <div className="min-w-0">
              {/* spotlight: one piece at a time, arrows or keyboard to move */}
              <div className="col-viewer rounded-[2rem] border border-navy/10 bg-paper p-4 shadow-card md:p-6" role="group" aria-roledescription="carousel" aria-label={col.name[lang]}
                onKeyDown={(ev) => { if (ev.key === 'ArrowRight') { go(1); ev.preventDefault(); } else if (ev.key === 'ArrowLeft') { go(-1); ev.preventDefault(); } }}>
                <AnimatePresence mode="wait" initial={false}>
                  <m.article key={e.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3 }}
                    className="piece grid items-center gap-6 md:grid-cols-[1.1fr_1fr]" aria-live="polite">
                    <div className={`group relative aspect-[4/3] overflow-hidden rounded-3xl ${fut ? 'border border-dashed border-future/50 bg-navy' : 'bg-ivory-200'}`}>
                      <Visual e={e} sizes="(min-width: 1024px) 35vw, 90vw" />
                      <div className="absolute left-3 top-3"><EraBadge era={e.era} /></div>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-muted">{t('colPiece', { n: k + 1, m: list.length })}</p>
                      <h3 className="mt-2 font-display text-2xl leading-snug text-navy md:text-3xl"><span className="text-amber-700">{e.year}</span> {e.title[lang]}</h3>
                      <p className="mt-3 leading-relaxed text-ink/85">{e.what[lang]}</p>
                      <a className={`${btn.dark} mt-5`} href={exhibitHref(e.id)}>{t('mapOpen')}<ArrowRight aria-hidden size={18} className={ARROW} /></a>
                    </div>
                  </m.article>
                </AnimatePresence>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-navy/10 pt-4">
                  <button type="button" className="col-prev grid size-12 place-items-center rounded-full border border-navy/15 text-navy hover:border-navy/40" onClick={() => go(-1)} aria-label={t('colPrev')}><ChevronLeft aria-hidden size={20} /></button>
                  <ol className="flex gap-1.5" aria-label={t('colPieces')}>
                    {list.map((x, i) => (
                      <li key={x.id}>
                        <button type="button" onClick={() => setK(i)} aria-current={i === k ? 'true' : undefined} aria-label={`${x.year} · ${x.title[lang]}`}
                          className="grid size-7 place-items-center">
                          <span aria-hidden className={`block h-2 rounded-full transition-all ${i === k ? 'w-6 bg-amber' : 'w-2 bg-navy/25'}`} />
                        </button>
                      </li>
                    ))}
                  </ol>
                  <button type="button" className="col-next grid size-12 place-items-center rounded-full bg-navy text-ivory hover:bg-navy-700" onClick={() => go(1)} aria-label={t('colNext')}><ChevronRight aria-hidden size={20} /></button>
                </div>
              </div>

              {/* every piece at a glance (also the way to jump directly) */}
              <ul className="col-thumbs mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
                {list.map((x, i) => (
                  <li key={x.id}>
                    <button type="button" onClick={() => setK(i)} aria-pressed={i === k}
                      className={`group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border-2 transition-colors ${i === k ? 'border-amber' : 'border-transparent opacity-80 hover:opacity-100'}`}>
                      <Visual e={x} sizes="120px" />
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent px-2 pb-1 pt-4 text-left text-xs font-semibold text-ivory">{x.year}<span className="sr-only"> · {x.title[lang]}</span></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </m.section>
        </AnimatePresence>
      </div>
    </section>
  );
}
