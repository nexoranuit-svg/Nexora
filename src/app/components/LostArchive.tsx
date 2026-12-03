import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArchiveRestore, ArrowRight, BookOpenText, CircleCheck, CircleDashed } from 'lucide-react';
import { SORTED } from '../data/exhibits';
import { ARCHIVE } from '../data/museum';
import { useLang } from '../lib/lang';
import { exhibitHref } from '../lib/router';
import { ARROW, btn } from '../ui';

const KEY = 'h46.archive';
function load(): string[] {
  try { const v = JSON.parse(sessionStorage.getItem(KEY) ?? '[]'); return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []; } catch { return []; }
}

/**
 * THE LOST ARCHIVE — the museum's framing story (always labelled as fiction).
 * Each of the 29 entries is a fragment of memory that slowly fades; touching it saves it and shows
 * what it really is: a fact checked against sources, or an uncertain memory = an imagined scenario.
 * Progress is kept for the browser tab only (sessionStorage), nothing is sent anywhere.
 */
export default function LostArchive() {
  const { lang, t } = useLang();
  const tr = (x: { fr: string; en: string }) => x[lang];
  const [saved, setSaved] = useState<string[]>(load);
  const [last, setLast] = useState('');
  useEffect(() => { try { sessionStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* private mode */ } }, [saved]);
  // the saved fragment replaces the button: keep keyboard focus on it
  useEffect(() => { if (last) document.querySelector<HTMLElement>(`.fragment[data-id="${last}"]`)?.focus({ preventScroll: true }); }, [last]);

  const save = (id: string) => { setLast(id); setSaved((s) => (s.includes(id) ? s : [...s, id])); };
  const all = SORTED.length;
  const n = saved.filter((id) => SORTED.some((e) => e.id === id)).length;
  const done = n === all;
  const fill = (s: string) => s.replace('{n}', String(n)).replace('{m}', String(all));

  return (
    <section id="archive" className="archive relative isolate scroll-mt-20 overflow-hidden bg-navy text-ivory" aria-labelledby="archive-h">
      <div aria-hidden className="grain absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden className="absolute left-1/2 top-0 -z-10 size-[640px] -translate-x-1/2 rounded-full bg-future/20 blur-[140px]" />
      <div className="wrap py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <p className="archive-label inline-flex items-center gap-2 rounded-full border border-amber-300/50 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
              <BookOpenText aria-hidden size={14} />{tr(ARCHIVE.label)}
            </p>
            <h2 id="archive-h" className="mt-5 font-display text-4xl leading-tight md:text-5xl">{tr(ARCHIVE.title)}</h2>
            <div className="mt-6 space-y-3 font-display text-xl leading-relaxed text-ivory/85">
              {ARCHIVE.lines.map((l, i) => (
                <motion.p key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.35, duration: 0.7 }}>{tr(l)}</motion.p>
              ))}
            </div>
            <p className="archive-note mt-6 border-l-2 border-amber-300/60 pl-4 text-sm leading-relaxed text-mist">{tr(ARCHIVE.note)}</p>

            <div className="mt-8" aria-live="polite">
              <p className="archive-count text-sm font-semibold text-ivory">{fill(tr(ARCHIVE.saved))}</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden>
                <motion.div className="h-full rounded-full bg-gradient-to-r from-emerald-300 via-amber-300 to-future-300" initial={false} animate={{ width: `${(n / all) * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
              </div>
              {done && <p className="archive-done mt-4 font-display text-lg text-amber-300">{tr(ARCHIVE.done)}</p>}
            </div>
            <p className="mt-6 flex flex-wrap gap-3">
              {!done && <button type="button" className={`${btn.ghostLight} archive-all`} onClick={() => setSaved(SORTED.map((e) => e.id))}><ArchiveRestore aria-hidden size={18} />{tr(ARCHIVE.saveAll)}</button>}
              {done && <a className={btn.amber} href="#/tours">{t('navTours')}<ArrowRight aria-hidden size={18} className={ARROW} /></a>}
            </p>
          </div>

          <div>
            <p className="mb-4 text-sm text-mist">{tr(ARCHIVE.howTo)}</p>
            <ul className="fragments grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
              {SORTED.map((e, i) => {
                const ok = saved.includes(e.id);
                const fut = e.era === 'future';
                return (
                  <li key={e.id}>
                    {ok ? (
                      <motion.a data-id={e.id} href={exhibitHref(e.id)} initial={last === e.id ? { scale: 0.92, opacity: 0.4 } : false} animate={{ scale: 1, opacity: 1 }}
                        className={`fragment saved group flex h-full min-h-20 flex-col justify-between rounded-xl border p-3 text-left transition-colors ${fut ? 'border-dashed border-future-300/60 bg-future/15 hover:bg-future/25' : 'border-emerald-300/40 bg-emerald/15 hover:bg-emerald/25'}`}>
                        <span className={`flex items-center gap-1 text-[0.68rem] font-semibold uppercase tracking-wider ${fut ? 'text-future-300' : 'text-emerald-300'}`}>
                          {fut ? <CircleDashed aria-hidden size={12} /> : <CircleCheck aria-hidden size={12} />}{fut ? tr(ARCHIVE.uncertain) : tr(ARCHIVE.verified)}
                        </span>
                        <span className="mt-1 text-sm leading-snug text-ivory"><b className="font-display text-amber-300">{e.year}</b> {e.title[lang]}</span>
                      </motion.a>
                    ) : (
                      <button type="button" onClick={() => save(e.id)}
                        className="fragment group flex h-full min-h-20 w-full flex-col justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3 text-left transition-colors hover:border-amber-300/60 hover:bg-white/10">
                        <span className="motion-safe:animate-fade text-sm leading-snug text-ivory/80 group-hover:[animation-play-state:paused] group-focus-visible:[animation-play-state:paused]"
                          style={{ animationDelay: `${-((i * 0.7) % 4.5)}s` }}>
                          <b className="font-display text-amber-300/90">{e.year}</b> {e.title[lang]}
                        </span>
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
            <AnimatePresence>
              {last && (
                <motion.p key={last} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="sr-only" role="status">
                  {SORTED.find((e) => e.id === last)?.title[lang]} — {SORTED.find((e) => e.id === last)?.era === 'future' ? tr(ARCHIVE.uncertain) : tr(ARCHIVE.verified)}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
