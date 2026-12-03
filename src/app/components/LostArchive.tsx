import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { ArrowRight, BookOpenText, Check, CircleCheck, CircleDashed, Clock, Ghost, Network, RotateCcw, Telescope } from 'lucide-react';
import { SORTED } from '../data/exhibits';
import { ARCHIVE, ROOMS, roomEntries } from '../data/museum';
import { useLang } from '../lib/lang';
import { exhibitHref, roomHref } from '../lib/router';
import { ARROW, btn } from '../ui';
import { Anomaly } from '../matrix/Matrix';
import { MX } from '../matrix/anomalies';

const KEY = 'h46.archive';
const IDS = new Set(SORTED.map((e) => e.id));
function load(): string[] {
  try { const v = JSON.parse(sessionStorage.getItem(KEY) ?? '[]'); return Array.isArray(v) ? v.filter((x) => typeof x === 'string' && IDS.has(x)) : []; } catch { return []; }
}
const FACTS = SORTED.filter((e) => e.era !== 'future');
const SCEN = SORTED.filter((e) => e.era === 'future');
const ROOM_IDS = ROOMS.map((r) => ({ r, ids: roomEntries(r).map((e) => e.id) }));
const SOURCES = new Set(FACTS.flatMap((e) => e.sources.map((s) => s.url))).size;

/** Two-tone progress: documented facts (solid, emerald) and scenarios (dashed, future blue). */
function Bar({ label, n, all, tone }: { label: string; n: number; all: number; tone: 'fact' | 'scen' }) {
  return (
    <div>
      <p className="flex items-baseline justify-between gap-3 text-sm">
        <span className={tone === 'fact' ? 'text-emerald-300' : 'text-future-300'}>{label}</span>
        <b className="tabular-nums text-ivory">{n}<span className="font-normal text-mist">/{all}</span></b>
      </p>
      <div aria-hidden className={`mt-1.5 h-2 overflow-hidden rounded-full ${tone === 'fact' ? 'bg-white/10' : 'border border-dashed border-future-300/40 bg-transparent'}`}>
        <m.div className={`h-full rounded-full ${tone === 'fact' ? 'bg-emerald-300' : 'bg-future-300'}`} initial={false}
          animate={{ width: `${(n / all) * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
      </div>
    </div>
  );
}

/**
 * THE LOST ARCHIVE — the museum's framing story (always labelled as fiction).
 * Each of the 29 entries is a fragment of memory that slowly fades; touching it saves it and shows
 * what it really is: a fact checked against sources, or an uncertain memory = an imagined scenario.
 * Completing a room is rewarded; when everything is saved, a summary shows what the visitor found.
 * Progress is kept for the browser tab only (sessionStorage), nothing is sent anywhere.
 */
export default function LostArchive({ next = '' }: { next?: string }) {
  const { lang, t } = useLang();
  const tr = (x: { fr: string; en: string }) => x[lang];
  const [saved, setSaved] = useState<string[]>(load);
  const [last, setLast] = useState('');
  const [reward, setReward] = useState('');
  const [grid, setGrid] = useState(false); // show the fragments again after the end
  const prevRooms = useRef(new Set(ROOM_IDS.filter((x) => x.ids.every((id) => saved.includes(id))).map((x) => x.r.id)));
  useEffect(() => { try { sessionStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* private mode */ } }, [saved]);
  // the saved fragment replaces the button: keep keyboard focus on it
  useEffect(() => { if (last) document.querySelector<HTMLElement>(`.fragment[data-id="${last}"]`)?.focus({ preventScroll: true }); }, [last]);

  const roomsDone = useMemo(() => ROOM_IDS.filter((x) => x.ids.every((id) => saved.includes(id))).map((x) => x.r.id), [saved]);
  // reward: a room whose fragments are now all saved (one at a time, not on "restore the rest")
  useEffect(() => {
    const fresh = roomsDone.filter((id) => !prevRooms.current.has(id));
    prevRooms.current = new Set(roomsDone);
    if (fresh.length === 1 && saved.length < SORTED.length) {
      setReward(fresh[0]);
      const k = window.setTimeout(() => setReward(''), 6000);
      return () => clearTimeout(k);
    }
  }, [roomsDone, saved.length]);

  const save = (id: string) => { setLast(id); setSaved((s) => (s.includes(id) ? s : [...s, id])); };
  const nFacts = FACTS.filter((e) => saved.includes(e.id)).length;
  const nScen = SCEN.filter((e) => saved.includes(e.id)).length;
  const n = nFacts + nScen;
  const done = n === SORTED.length;
  const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
  const skip = () => { const el = next && document.getElementById(next); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true }); } };
  const restart = () => { setSaved([]); setLast(''); setGrid(false); prevRooms.current = new Set(); };
  const rewardRoom = ROOMS.find((r) => r.id === reward);

  return (
    <section id="archive" className="archive relative isolate scroll-mt-20 overflow-hidden bg-navy text-ivory" aria-labelledby="archive-h">
      <div aria-hidden className="grain absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden className="absolute left-1/2 top-0 -z-10 size-[640px] -translate-x-1/2 rounded-full bg-future/20 blur-[140px]" />
      <div className="wrap py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <div className="flex items-center justify-between gap-4">
              <p className="archive-label inline-flex items-center gap-2 rounded-full border border-amber-300/50 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                <BookOpenText aria-hidden size={14} />{tr(ARCHIVE.label)}
              </p>
              {next && !done && (
                <button type="button" onClick={skip} className="archive-skip inline-flex min-h-10 items-center gap-1 text-sm text-mist underline-offset-4 hover:text-ivory hover:underline">
                  {tr(ARCHIVE.skip)}<ArrowRight aria-hidden size={14} />
                </button>
              )}
            </div>
            <h2 id="archive-h" tabIndex={-1} className="mt-5 font-display text-4xl leading-tight outline-none md:text-5xl">{tr(ARCHIVE.title)}</h2>
            <div className="mt-6 space-y-3 font-display text-xl leading-relaxed text-ivory/85">
              {ARCHIVE.lines.map((l, i) => (
                <m.p key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.35, duration: 0.7 }}>{tr(l)}</m.p>
              ))}
            </div>
            <p className="archive-note mt-6 border-l-2 border-amber-300/60 pl-4 text-sm leading-relaxed text-mist">{tr(ARCHIVE.note)}</p>

            <div className="archive-progress mt-8 space-y-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
              <p className="archive-count sr-only" aria-live="polite">{fill(tr(ARCHIVE.saved), { n, m: SORTED.length })}</p>
              <Bar label={tr(ARCHIVE.facts)} n={nFacts} all={FACTS.length} tone="fact" />
              <Bar label={tr(ARCHIVE.scenarios)} n={nScen} all={SCEN.length} tone="scen" />
              <div>
                <p className="text-sm text-mist">{tr(ARCHIVE.rooms)} <b className="tabular-nums text-ivory">{roomsDone.length}</b>/{ROOMS.length}</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {ROOM_IDS.map(({ r, ids }) => {
                    const k = ids.filter((id) => saved.includes(id)).length;
                    const ok = k === ids.length;
                    return (
                      <li key={r.id} className={`room-chip relative inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-colors ${ok ? 'border-amber-300 bg-amber-300/15 text-amber-300' : 'border-white/15 text-ivory/75'}`}>
                        {ok && <Check aria-hidden size={12} />}{r.name[lang]} <span className="tabular-nums text-mist">{k}/{ids.length}</span>
                        {reward === r.id && <m.span aria-hidden className="absolute inset-0 rounded-full border-2 border-amber-300" initial={{ opacity: 1, scale: 1 }} animate={{ opacity: 0, scale: 1.6 }} transition={{ duration: 1.2, repeat: 2 }} />}
                      </li>
                    );
                  })}
                </ul>
              </div>
              <AnimatePresence>
                {rewardRoom && (
                  <m.p key={reward} role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="archive-reward flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl bg-amber-300/15 px-4 py-3 text-sm text-amber-300">
                    <b>{fill(tr(ARCHIVE.roomDone), { r: rewardRoom.name[lang] })}</b>
                    <a className="inline-flex min-h-10 items-center gap-1 text-ivory underline underline-offset-4" href={roomHref(rewardRoom.id)}>{tr(ARCHIVE.visitRoom)}<ArrowRight aria-hidden size={14} /></a>
                  </m.p>
                )}
              </AnimatePresence>
            </div>
            {/* a shortcut, only once the visitor has played: it never replaces the experience */}
            {n >= 5 && !done && (
              <p className="mt-4"><button type="button" className="archive-all inline-flex min-h-10 items-center text-sm text-mist underline underline-offset-4 hover:text-ivory" onClick={() => setSaved(SORTED.map((e) => e.id))}>{tr(ARCHIVE.saveRest)}</button></p>
            )}
          </div>

          <div id="fragments-start" tabIndex={-1} className="scroll-mt-32 outline-none">
            <AnimatePresence mode="wait" initial={false}>
              {done && !grid ? (
                <m.div key="end" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
                  className="archive-end rounded-3xl border border-amber-300/30 bg-gradient-to-br from-white/[0.06] to-transparent p-7 md:p-9">
                  <p className="archive-done font-display text-2xl text-amber-300 md:text-3xl">{tr(ARCHIVE.done)}</p>
                  <h3 className="mt-6 font-sans text-xs font-bold uppercase tracking-[0.18em] text-mist">{tr(ARCHIVE.summaryTitle)}</h3>
                  <ul className="mt-3 space-y-3 text-ivory/90">
                    <li className="flex gap-3"><CircleCheck aria-hidden size={20} className="mt-0.5 shrink-0 text-emerald-300" />{fill(tr(ARCHIVE.summaryFacts), { n: FACTS.length, a: FACTS[0].year, b: FACTS[FACTS.length - 1].year, s: SOURCES })}</li>
                    <li className="flex gap-3"><CircleDashed aria-hidden size={20} className="mt-0.5 shrink-0 text-future-300" />{fill(tr(ARCHIVE.summaryScenarios), { n: SCEN.length, a: SCEN[0].year, b: SCEN[SCEN.length - 1].year })}</li>
                    <li className="flex gap-3"><Check aria-hidden size={20} className="mt-0.5 shrink-0 text-amber-300" />{tr(ARCHIVE.rooms)} : {ROOMS.map((r) => r.name[lang]).join(', ')}.</li>
                    {/* anomaly "fragment-2047": a 30th fragment, from after the museum's last year */}
                    <li className="archive-ghost flex gap-3 text-mist"><Ghost aria-hidden size={20} className="mt-0.5 shrink-0 opacity-70" /><Anomaly id="fragment-2047">{tr(MX.ghost)}</Anomaly></li>
                  </ul>
                  <h3 className="mt-8 font-sans text-xs font-bold uppercase tracking-[0.18em] text-mist">{tr(ARCHIVE.summaryNext)}</h3>
                  <p className="mt-3 flex flex-wrap gap-3">
                    <a className={btn.amber} href="#/tours/1"><Clock aria-hidden size={18} />{t('tourRecommended')}</a>
                    <a className={btn.ghostLight} href="#/map"><Network aria-hidden size={18} />{t('mapCta')}</a>
                    <a className={btn.ghostLight} href="#/future"><Telescope aria-hidden size={18} />{t('fgTitle')}<ArrowRight aria-hidden size={16} className={ARROW} /></a>
                  </p>
                  <p className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                    <button type="button" className="archive-review inline-flex min-h-10 items-center text-mist underline underline-offset-4 hover:text-ivory" onClick={() => setGrid(true)}>{tr(ARCHIVE.review)}</button>
                    <button type="button" className="archive-restart inline-flex min-h-10 items-center gap-1.5 text-mist underline underline-offset-4 hover:text-ivory" onClick={restart}><RotateCcw aria-hidden size={14} />{tr(ARCHIVE.restart)}</button>
                  </p>
                </m.div>
              ) : (
                <m.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <p className="mb-4 text-sm text-mist">{tr(ARCHIVE.howTo)}</p>
                  <ul className="fragments grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
                    {SORTED.map((e, i) => {
                      const ok = saved.includes(e.id);
                      const fut = e.era === 'future';
                      return (
                        <li key={e.id} className="relative">
                          {ok ? (
                            <m.a data-id={e.id} href={exhibitHref(e.id)} initial={last === e.id ? { scale: 0.94, opacity: 0.5 } : false} animate={{ scale: 1, opacity: 1 }}
                              className={`fragment saved group relative flex h-full min-h-24 flex-col justify-between overflow-hidden rounded-xl border p-3 text-left transition-colors ${fut ? 'border-dashed border-future-300/60 bg-future/15 hover:bg-future/25' : 'border-emerald-300/40 bg-emerald/15 hover:bg-emerald/25'}`}>
                              {/* the memory comes back: a short burst of light */}
                              {last === e.id && <m.span aria-hidden className={`pointer-events-none absolute inset-0 ${fut ? 'bg-future-300/40' : 'bg-emerald-300/40'}`} initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.9 }} />}
                              <span className={`relative flex items-center gap-1 text-[0.68rem] font-semibold uppercase tracking-wider ${fut ? 'text-future-300' : 'text-emerald-300'}`}>
                                {fut ? <CircleDashed aria-hidden size={12} /> : <CircleCheck aria-hidden size={12} />}{fut ? tr(ARCHIVE.uncertain) : tr(ARCHIVE.verified)}
                              </span>
                              <span className="relative mt-1 text-sm leading-snug text-ivory"><b className="font-display text-amber-300">{e.year}</b> {e.title[lang]}</span>
                            </m.a>
                          ) : (
                            <button type="button" data-id={e.id} onClick={() => save(e.id)}
                              className="fragment group flex h-full min-h-24 w-full touch-manipulation flex-col justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3 text-left transition-colors hover:border-amber-300/60 hover:bg-white/10 active:scale-[0.98]">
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
                  {done && <p className="mt-4"><button type="button" className="inline-flex min-h-10 items-center text-sm text-mist underline underline-offset-4 hover:text-ivory" onClick={() => setGrid(false)}>{tr(ARCHIVE.summaryTitle)}</button></p>}
                </m.div>
              )}
            </AnimatePresence>
            <AnimatePresence>
              {last && (
                <m.p key={last} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="sr-only" role="status">
                  {SORTED.find((e) => e.id === last)?.title[lang]} — {SORTED.find((e) => e.id === last)?.era === 'future' ? tr(ARCHIVE.uncertain) : tr(ARCHIVE.verified)}
                </m.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
