import { lazy, Suspense, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, Link2, TriangleAlert } from 'lucide-react';
import { BY_ID, SORTED } from '../data/exhibits';
import { LINKS, STRANDS_OF } from '../data/thread';
import { FUTURES_OF } from '../data/futures';
import { PHOTOS } from '../data/images';
import type { Source } from '../data/types';
import { ICONS } from '../icons';
import { useLang } from '../lib/lang';
import { exhibitHref, exploreHref } from '../lib/router';
import { ARROW, Credit, EraBadge, Reveal, StrandTag, Visual } from '../ui';
import { Loading } from '../App';

const TwoFutures = lazy(() => import('../components/TwoFutures'));

/** One entry: large picture, era, the questions, the human question, its place on the thread, and numbered references. */
export default function Exhibit({ id }: { id: string }) {
  const { lang, t } = useLang();
  const reduce = useReducedMotion();
  const e = BY_ID[id];
  const future = e.era === 'future';
  const photo = PHOTOS[e.id];
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);

  useEffect(() => {
    document.title = `${e.title[lang]} — HUMANITY 2046`;
    return () => { document.title = 'HUMANITY 2046'; };
  }, [e, lang]);

  const i = SORTED.findIndex((x) => x.id === id);
  const prev = SORTED[i - 1];
  const next = SORTED[i + 1];
  const Icon = ICONS[e.icon];
  const [main, second] = STRANDS_OF[e.id];
  const links = LINKS.filter((l) => l.from === e.id || l.to === e.id);
  const neighbours = SORTED.filter((x) => x.id !== e.id && STRANDS_OF[x.id][0] === main);
  const near = [...neighbours.filter((x) => x.year <= e.year).slice(-2), ...neighbours.filter((x) => x.year > e.year).slice(0, 2)];

  const sections: { k: string; title: string; body: string }[] = [
    { k: 'what', title: future ? t('qWhatFuture') : t('qWhat'), body: e.what[lang] },
    { k: 'how', title: t('qHow'), body: e.how[lang] },
    ...(e.basis ? [{ k: 'basis', title: t('qBasis'), body: e.basis[lang] }] : []),
    { k: 'why', title: t('qWhy'), body: e.why[lang] },
    { k: 'impact', title: future ? t('qImpactFuture') : t('qImpact'), body: e.impact[lang] },
    { k: 'limits', title: t('qLimits'), body: e.limits[lang] },
  ];
  const accent = future ? 'text-future' : e.era === 'present' ? 'text-amber-700' : 'text-emerald-700';

  return (
    <article className={`exhibit ex-${e.era}`} aria-labelledby="ex-title">
      <header ref={hero} className="relative isolate overflow-hidden bg-navy text-ivory">
        <div aria-hidden className="grain absolute inset-0 -z-10 opacity-50" />
        <div className="wrap grid items-center gap-10 pb-14 pt-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:pb-20 lg:pt-14">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <a className="group/btn inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ivory/80 hover:text-ivory" href={exploreHref()}>
              <ArrowLeft aria-hidden size={16} className="transition-transform group-hover/btn:-translate-x-1" />{t('back')}
            </a>
            <p aria-hidden="true" className={`mt-6 font-display text-[clamp(4rem,11vw,8.5rem)] font-semibold leading-none tracking-tight ${future ? 'text-future-300' : e.era === 'present' ? 'text-amber-300' : 'text-emerald-300'}`}>{e.year}</p>
            <p className="ex-meta mt-5 flex flex-wrap gap-2"><EraBadge era={e.era} long dark /><StrandTag id={main} dark />{second && <StrandTag id={second} dark />}</p>
            <h1 id="ex-title" className="mt-5 font-display text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.08]">{e.title[lang]}</h1>
            <p className="mt-5 flex items-start gap-3 text-ivory/80">{Icon && <Icon aria-hidden size={22} className="mt-0.5 shrink-0 text-amber-300" />}<span><b className="text-ivory">{e.date[lang]}</b> · {e.by[lang]}</span></p>
          </motion.div>
          <motion.figure className="plate" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            <div className={`group relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-white/10 ${future ? 'bg-navy-800' : 'bg-navy-700'}`}>
              <motion.div style={{ y: imgY }} className="absolute -inset-y-8 inset-x-0"><Visual e={e} sizes="(min-width: 1024px) 50vw, 94vw" eager /></motion.div>
            </div>
            {photo && <figcaption className="mt-3"><Credit p={photo} dark /></figcaption>}
          </motion.figure>
        </div>
      </header>

      <div className="wrap py-12 lg:py-16">
        {future && (
          <p className="scenario mb-10 flex items-start gap-4 rounded-3xl border-2 border-dashed border-future/50 bg-future-50 p-5 text-ink md:p-6" role="note">
            <TriangleAlert aria-hidden size={24} className="mt-0.5 shrink-0 text-future" />
            <span className="leading-relaxed">{t('scenarioBanner')}{e.maturity && <><br /><b className="mt-2 inline-block text-future-700">{t('maturity', { n: e.maturity })}</b>{' '}
              <span className="ml-2 inline-flex gap-1 align-middle" aria-hidden="true">{[1, 2, 3, 4, 5].map((n) => <i key={n} className={`block h-2 w-6 rounded-full ${n <= e.maturity! ? 'bg-future' : 'bg-future/20'}`} />)}</span></>}</span>
          </p>
        )}

        <div className="grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
          <div className="space-y-12">
            {sections.map((s, n) => (
              <Reveal as="section" key={s.k} className={`q q-${s.k} grid gap-3 md:grid-cols-[64px_1fr]`}>
                <span aria-hidden="true" className={`font-display text-3xl font-semibold ${accent} opacity-70`}>{String(n + 1).padStart(2, '0')}</span>
                <div>
                  <h2 id={`q-${s.k}`} className="font-display text-2xl text-navy md:text-3xl">{s.title}</h2>
                  <p className="mt-3 max-w-[68ch] text-lg leading-[1.75] text-ink/85">{s.body}</p>
                </div>
              </Reveal>
            ))}
            <Reveal>
              <blockquote className="hq-box relative overflow-hidden rounded-[2rem] bg-navy p-8 text-ivory md:p-10">
                <div aria-hidden className="absolute -right-10 -top-10 size-48 rounded-full bg-amber/20 blur-3xl" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">{t('humanQ')}</p>
                <p className="mt-4 font-display text-2xl leading-snug md:text-3xl">{e.question[lang]}</p>
              </blockquote>
            </Reveal>
          </div>

          <aside className="ex-side h-fit space-y-6 rounded-3xl border border-navy/10 bg-paper p-6 shadow-card lg:sticky lg:top-24" aria-labelledby="ot-h">
            <h2 id="ot-h" className="font-display text-xl text-navy">{t('exOnThread')}</h2>
            <p className="flex flex-wrap gap-2"><StrandTag id={main} />{second && <StrandTag id={second} second />}</p>
            {links.length > 0 && (
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-amber-700"><Link2 aria-hidden size={16} />{t('threadLinks')}</h3>
                <ul className="mt-2 space-y-3 text-sm">
                  {links.map((l) => {
                    const o = BY_ID[l.from === e.id ? l.to : l.from];
                    return <li key={l.from + l.to}><a className="font-semibold text-navy underline underline-offset-2" href={exhibitHref(o.id)}>{o.year} · {o.title[lang]}</a><span className="block text-muted">{l.label[lang]}</span></li>;
                  })}
                </ul>
              </div>
            )}
            {near.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-muted">{t('exSameStrand')}</h3>
                <ul className="mt-2 divide-y divide-navy/10">
                  {near.map((x) => (
                    <li key={x.id}>
                      <a className="group flex min-h-12 items-baseline gap-3 py-2 text-sm hover:text-emerald-700" href={exhibitHref(x.id)}>
                        <span className={`font-display font-semibold ${x.era === 'future' ? 'text-future' : 'text-emerald-700'}`}>{x.year}</span>
                        <span className="text-ink group-hover:underline">{x.title[lang]}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <p><a className="group/btn inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-700 hover:underline" href={exploreHref({ strand: main, view: 'thread' })}>{t('threadTitle')}<ArrowRight aria-hidden size={16} className={ARROW} /></a></p>
          </aside>
        </div>

        {FUTURES_OF[e.id] && (
          <div className="mt-16">
            <Suspense fallback={<Loading />}>
              <TwoFutures id={e.id} />
            </Suspense>
          </div>
        )}

        <section className="sources mt-16 border-t border-navy/10 pt-12" aria-labelledby="src-h">
          <h2 id="src-h" className="flex items-center gap-3 font-display text-3xl text-navy"><BookOpen aria-hidden size={26} className={accent} />{t('qSources')}</h2>
          {future && <p className="mt-3 max-w-3xl text-muted">{t('legendFuture')}</p>}
          <ol className="mt-8 grid gap-4 md:grid-cols-2">{e.sources.map((s, n) => <SourceItem key={s.url} s={s} n={n + 1} />)}</ol>
          {lang !== 'en' && <p className="mt-4 text-sm text-muted">{t('srcLangNote')}</p>}
        </section>

        <nav className="mt-16 grid gap-4 md:grid-cols-2" aria-label={t('navExplore')}>
          {prev ? (
            <a href={exhibitHref(prev.id)} rel="prev" className="group flex min-h-20 items-center gap-4 rounded-3xl border border-navy/10 bg-paper p-5 transition-all hover:-translate-y-0.5 hover:shadow-lift">
              <ArrowLeft aria-hidden size={22} className="shrink-0 text-muted transition-transform group-hover:-translate-x-1" />
              <span><small className="block text-xs uppercase tracking-wider text-muted">{t('prevWork')}</small><span className="font-display text-lg text-navy">{prev.year} · {prev.title[lang]}</span></span>
            </a>
          ) : <span />}
          {next ? (
            <a href={exhibitHref(next.id)} rel="next" className="group flex min-h-20 items-center justify-end gap-4 rounded-3xl border border-navy/10 bg-paper p-5 text-right transition-all hover:-translate-y-0.5 hover:shadow-lift">
              <span><small className="block text-xs uppercase tracking-wider text-muted">{t('nextWork')}</small><span className="font-display text-lg text-navy">{next.year} · {next.title[lang]}</span></span>
              <ArrowRight aria-hidden size={22} className="shrink-0 text-muted transition-transform group-hover:translate-x-1" />
            </a>
          ) : <span />}
        </nav>
      </div>
    </article>
  );
}

function SourceItem({ s, n }: { s: Source; n: number }) {
  const { t } = useLang();
  const kind = s.kind === 'paper' ? t('kindPaper') : s.kind === 'institution' ? t('kindInstitution') : t('kindSecondary');
  const tone = s.kind === 'paper' ? 'bg-future-50 text-future-700' : s.kind === 'institution' ? 'bg-emerald-50 text-emerald-700' : 'bg-ivory-200 text-muted';
  return (
    <li className="src flex gap-4 rounded-3xl border border-navy/10 bg-paper p-5 transition-shadow hover:shadow-card">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy font-display text-sm font-semibold text-ivory" aria-hidden="true">{n}</span>
      <div className="min-w-0">
        <a href={s.url} target="_blank" rel="noopener noreferrer" lang="en" className="font-semibold leading-snug text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-amber">
          {s.title} <ExternalLink aria-hidden size={14} className="inline align-baseline" /><span className="sr-only"> {t('opensNew')}</span>
        </a>
        <dl className="mt-3 grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[auto_1fr]">
          <div className="contents"><dt className="text-muted">{t('srcAuthor')}</dt><dd lang={s.author ? 'en' : undefined} className="break-words text-ink">{s.author ?? t('srcNoAuthor')}</dd></div>
          <div className="contents"><dt className="text-muted">{t('srcPublisher')}</dt><dd lang="en" className="break-words text-ink">{s.publisher}</dd></div>
          <div className="contents"><dt className="text-muted">{t('srcYear')}</dt><dd className="text-ink">{s.year}</dd></div>
          <div className="contents"><dt className="text-muted">{t('srcType')}</dt><dd><span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone}`}>{kind}</span></dd></div>
        </dl>
      </div>
    </li>
  );
}
