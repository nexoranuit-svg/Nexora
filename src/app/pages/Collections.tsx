import { useEffect } from 'react';
import { motion } from 'motion/react';
import { BY_ID } from '../data/exhibits';
import { COLLECTIONS } from '../data/museum';
import type { Exhibit } from '../data/types';
import { useLang } from '../lib/lang';
import { collectionHref, exhibitHref } from '../lib/router';
import { EraBadge, PageHead, Reveal, Visual } from '../ui';

/** Compact piece of a collection: picture, year, title; the whole tile is one link. */
function Piece({ e, i }: { e: Exhibit; i: number }) {
  const { lang } = useLang();
  return (
    <motion.li initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.05 }}
      className="w-[15.5rem] shrink-0 snap-start sm:w-auto">
      <article className="piece group relative h-full overflow-hidden rounded-2xl border border-navy/10 bg-paper shadow-card transition-all duration-500 ease-out-soft hover:-translate-y-1 hover:shadow-lift focus-within:-translate-y-1">
        <div className={`relative aspect-[3/2] overflow-hidden ${e.era === 'future' ? 'bg-navy' : 'bg-ivory-200'}`}>
          <Visual e={e} sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 60vw" />
          <div className="absolute left-2 top-2"><EraBadge era={e.era} /></div>
        </div>
        <div className="p-4">
          <p className="font-display text-lg font-semibold text-amber-700">{e.year}</p>
          <h3 className="mt-1 font-display leading-snug text-navy">
            <a href={exhibitHref(e.id)} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">{e.title[lang]}</a>
          </h3>
        </div>
      </article>
    </motion.li>
  );
}

export default function Collections({ id }: { id: string }) {
  const { lang, t } = useLang();

  // deep link to one collection: scroll to it once the page is there
  useEffect(() => {
    if (!id) return;
    const r = requestAnimationFrame(() => document.getElementById('col-' + id)?.scrollIntoView({ block: 'start' }));
    return () => cancelAnimationFrame(r);
  }, [id]);

  return (
    <section className="collections" aria-labelledby="col-h">
      <PageHead id="col-h" eyebrow={t('navCollections')} title={t('colTitle')} intro={t('colIntro')} glow="bg-future/30">
        <nav aria-label={t('colTitle')} className="mt-8 flex flex-wrap gap-2">
          {COLLECTIONS.map((c) => (
            <a key={c.id} href={collectionHref(c.id)} aria-current={id === c.id ? 'true' : undefined}
              className={`inline-flex min-h-10 items-center rounded-full border px-4 text-sm transition-colors ${id === c.id ? 'border-amber bg-amber text-navy' : 'border-white/15 text-ivory/85 hover:border-white/40 hover:text-ivory'}`}>
              {c.name[lang]}
            </a>
          ))}
        </nav>
      </PageHead>
      <div className="wrap divide-y divide-navy/10 py-6">
        {COLLECTIONS.map((c, k) => {
          const list = c.ids.map((x) => BY_ID[x]).filter(Boolean).sort((a, b) => a.year - b.year);
          return (
            <section key={c.id} id={'col-' + c.id} aria-labelledby={`col-${c.id}-h`} className="collection scroll-mt-24 grid gap-8 py-14 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-12">
              <Reveal>
                <p className="font-display text-5xl font-semibold text-navy/15">{String(k + 1).padStart(2, '0')}</p>
                <h2 id={`col-${c.id}-h`} className="mt-1 font-display text-3xl leading-tight text-navy md:text-4xl">{c.name[lang]}</h2>
                <p className="mt-4 leading-relaxed text-muted">{c.angle[lang]}</p>
                <p className="mt-4 text-sm font-semibold text-emerald-700">{t('worksCount', { n: list.length })}</p>
              </Reveal>
              <ul className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
                {list.map((e, i) => <Piece key={e.id} e={e} i={i} />)}
              </ul>
            </section>
          );
        })}
      </div>
    </section>
  );
}
