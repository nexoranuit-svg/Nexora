import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, MessageCircleQuestion, Split } from 'lucide-react';
import { BY_ID } from '../data/exhibits';
import { FUTURES, FUTURES_OF } from '../data/futures';
import { useLang } from '../lib/lang';
import { exhibitHref } from '../lib/router';
import { ARROW } from '../ui';

/*
 * TWO FUTURES — ONE HUMANITY. For a few scenarios, two hypothetical paths from the same crossroads.
 * Always labelled as a hypothesis; each path only develops what the scenario's own text already says.
 * With `pick`, the visitor can also switch scenario (home page).
 */
export default function TwoFutures({ id, pick = false, headingLevel = 2 }: { id: string; pick?: boolean; headingLevel?: 2 | 3 }) {
  const { lang, t } = useLang();
  const uid = useId();
  const [cur, setCur] = useState(id);
  const [path, setPath] = useState<'bright' | 'hard'>('bright');
  const f = FUTURES_OF[cur];
  if (!f) return null;
  const e = BY_ID[f.id];
  const p = f[path];
  const H = `h${headingLevel}` as 'h2';
  const Sub = `h${headingLevel + 1}` as 'h3';
  const bright = path === 'bright';

  return (
    <section className="futures" aria-labelledby={`${uid}-h`}>
      <H id={`${uid}-h`} className="flex items-center gap-3 font-display text-3xl text-navy md:text-4xl"><Split aria-hidden size={28} className="text-future" />{t('futuresTitle')}</H>
      <p className="futures-banner mt-4 inline-flex items-center gap-2 rounded-full border border-dashed border-future/50 bg-future-50 px-4 py-2 text-sm font-medium text-future-700" role="note">{t('futuresBanner')}</p>
      {pick && (
        <div className="futures-pick mt-6 flex gap-2 overflow-x-auto pb-2" role="group" aria-label={t('futuresScenario')}>
          {FUTURES.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === cur} onClick={() => { setCur(x.id); setPath('bright'); }}
              className={`flex min-h-12 shrink-0 items-center gap-2 rounded-2xl border px-4 py-2 text-left text-sm transition-all ${x.id === cur ? 'border-future bg-future text-white shadow-card' : 'border-navy/15 bg-paper text-ink hover:border-future/50'}`}>
              <span className="font-display text-base font-semibold">{BY_ID[x.id].year}</span>{BY_ID[x.id].title[lang]}
            </button>
          ))}
        </div>
      )}
      <div className="mt-8 grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="rounded-3xl border border-navy/10 bg-paper p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{t('futuresFork')} · {e.year}</p>
          <p className="fork-q mt-3 font-display text-lg leading-snug text-navy">{f.fork[lang]}</p>
          <svg viewBox="0 0 160 120" className={`fork ${path} mx-auto my-5 w-40`} aria-hidden="true">
            <path d="M80 118 V70" className="stroke-navy/40" strokeWidth={3} fill="none" />
            <path d="M80 70 C80 40 30 44 22 8" fill="none" strokeWidth={bright ? 4 : 2} className={`transition-all duration-500 ${bright ? 'stroke-emerald' : 'stroke-navy/20'}`} />
            <path d="M80 70 C80 40 130 44 138 8" fill="none" strokeWidth={!bright ? 4 : 2} className={`transition-all duration-500 ${!bright ? 'stroke-amber' : 'stroke-navy/20'}`} />
            <circle cx="80" cy="70" r="5" className="fill-navy" />
            <circle cx="22" cy="8" r="6" className={bright ? 'fill-emerald' : 'fill-navy/20'} />
            <circle cx="138" cy="8" r="6" className={!bright ? 'fill-amber' : 'fill-navy/20'} />
          </svg>
          <fieldset className="grid grid-cols-2 gap-2">
            <legend className="sr-only">{t('futuresPick')}</legend>
            {(['bright', 'hard'] as const).map((k) => (
              <label key={k} className={`fr-opt ${k} flex min-h-12 cursor-pointer items-center justify-center rounded-xl border px-3 text-center text-sm font-semibold transition-all has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-amber ${path === k ? (k === 'bright' ? 'border-emerald bg-emerald-50 text-emerald-700' : 'border-amber bg-amber-50 text-amber-700') : 'border-navy/15 text-muted hover:border-navy/40'}`}>
                <input type="radio" className="sr-only" name={`${uid}-path`} value={k} checked={path === k} onChange={() => setPath(k)} />
                <span>{k === 'bright' ? t('futuresBright') : t('futuresHard')}</span>
              </label>
            ))}
          </fieldset>
        </div>
        <div className={`path-card ${path} relative overflow-hidden rounded-3xl border p-7 md:p-9 ${bright ? 'border-emerald/30 bg-emerald-50/60' : 'border-amber/40 bg-amber-50/60'}`} aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={cur + path} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3 }}>
              <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${bright ? 'text-emerald-700' : 'text-amber-700'}`}>{bright ? t('futuresBright') : t('futuresHard')} — {t('hypothesis')}</p>
              <Sub className="path-title mt-3 font-display text-2xl leading-snug text-navy md:text-3xl">{p.title[lang]}</Sub>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/85">{p.text[lang]}</p>
              <p className="mt-6 flex items-start gap-3 rounded-2xl bg-paper/80 p-4 font-display text-lg text-navy"><MessageCircleQuestion aria-hidden size={22} className="mt-1 shrink-0 text-future" />{f.question[lang]}</p>
              {pick && <a className="group/btn mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline-offset-4 hover:underline" href={exhibitHref(f.id)}>{e.title[lang]}<ArrowRight aria-hidden size={16} className={ARROW} /></a>}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
