import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { ArrowRight, CircleDashed, Crosshair, List, Network, Quote } from 'lucide-react';
import { BY_ID, SORTED } from '../data/exhibits';
import { LINKS, STRAND, STRANDS_OF } from '../data/thread';
import { relations, type Relation } from '../data/museum';
import type { Exhibit } from '../data/types';
import { ICONS } from '../icons';
import { useLang } from '../lib/lang';
import { exhibitHref, mapHref } from '../lib/router';
import { ARROW, EraBadge, PageHead, SourceList, StrandTag } from '../ui';

const DEFAULT = 'crispr';
const ERA_RING = { past: 'border-emerald/40', present: 'border-amber/50', future: 'border-dashed border-future/50' } as const;
const DOT = { past: 'bg-emerald', present: 'bg-amber', future: 'border-2 border-future-300 bg-transparent' } as const;

/** A related memory: why it is connected (cited sentence or shared thread) and a button to centre the map on it. */
function Related({ r, focus, onFocus }: { r: Relation; focus: Exhibit; onFocus: (id: string) => void }) {
  const { lang, t } = useLang();
  const e = BY_ID[r.id];
  const cited = r.kind === 'cited';
  return (
    <li data-rel={r.id} data-kind={r.kind}
      className={`map-rel relative rounded-2xl border bg-paper p-4 shadow-card transition-shadow hover:shadow-lift ${cited ? 'border-amber/60 ring-1 ring-amber/30' : ERA_RING[e.era]}`}>
      <p className="flex flex-wrap items-center gap-2">
        <EraBadge era={e.era} />
        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.7rem] font-bold uppercase tracking-wider ${cited ? 'bg-amber-50 text-amber-700' : 'bg-ivory-200 text-muted'}`}>
          {cited ? <><Quote aria-hidden size={11} />{t('mapCited')}</> : t('mapEditorial', { s: r.strands.map((s) => STRAND[s].short[lang]).join(', ') })}
        </span>
      </p>
      <h3 className="mt-2 font-display text-lg leading-snug text-navy"><span className="text-amber-700">{e.year}</span> {e.title[lang]}</h3>
      {cited && r.link && (
        <p className="mt-1 text-sm leading-snug text-ink/80">
          {r.link.label[lang]} <span className="block text-xs text-muted">{t('mapCitedIn', { t: BY_ID[r.link.cite.id].title[lang] })}</span>
        </p>
      )}
      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
        <button type="button" onClick={() => onFocus(e.id)} aria-label={`${t('mapFocus')} : ${e.title[lang]}`}
          className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-navy underline-offset-4 hover:underline">
          <Crosshair aria-hidden size={15} />{t('mapFocus')}
        </button>
        <a className="inline-flex min-h-10 items-center text-sm text-emerald-700 underline-offset-4 hover:underline" href={exhibitHref(e.id)}>{t('mapOpen')}<span className="sr-only"> : {e.title[lang]}</span></a>
      </p>
    </li>
  );
}

function Side({ title, list, focus, onFocus }: { title: string; list: Relation[]; focus: Exhibit; onFocus: (id: string) => void }) {
  const { t } = useLang();
  return (
    <section aria-label={title} className="min-w-0">
      <h2 className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.18em] text-muted">{title}</h2>
      {list.length ? <ul className="space-y-3">{list.map((r) => <Related key={r.id} r={r} focus={focus} onFocus={onFocus} />)}</ul>
        : <p className="rounded-2xl border border-dashed border-navy/15 p-4 text-sm text-muted">{t('mapNone')}</p>}
    </section>
  );
}

export default function MemoryMap({ id }: { id: string }) {
  const { lang, t } = useLang();
  const cur = BY_ID[id] ?? BY_ID[DEFAULT];
  const [view, setView] = useState<'graph' | 'list'>('graph');
  const { before, after } = relations(cur.id);
  const box = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<{ d: string; kind: string; id: string }[]>([]);
  const Icon = ICONS[cur.icon];
  const fut = cur.era === 'future';

  const focus = useCallback((x: string) => {
    history.replaceState(null, '', mapHref(x));
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    requestAnimationFrame(() => document.getElementById('map-focus-h')?.focus({ preventScroll: false }));
  }, []);

  // curves from the focus card to each related card (wide screens only; the cards also say why they are linked)
  useLayoutEffect(() => {
    const el = box.current;
    if (!el || view !== 'graph') return;
    const draw = () => {
      const c = el.querySelector<HTMLElement>('.map-focus');
      if (!c || getComputedStyle(el).getPropertyValue('--wide').trim() !== '1') { setLines([]); return; }
      const o = el.getBoundingClientRect(); const f = c.getBoundingClientRect();
      const rels = [...el.querySelectorAll<HTMLElement>('.map-rel')];
      const count = { l: 0, r: 0 }; const total = { l: 0, r: 0 };
      rels.forEach((n) => { total[n.getBoundingClientRect().right < f.left ? 'l' : 'r']++; });
      setLines(rels.map((n) => {
        const r = n.getBoundingClientRect(); const left = r.right < f.left; const k = left ? 'l' : 'r';
        // anchors spread along the focus card's edge, in the same order as the cards
        const slot = (count[k]++ + 1) / (total[k] + 1);
        const x1 = (left ? r.right : r.left) - o.left; const y1 = r.top + r.height / 2 - o.top;
        const x2 = (left ? f.left : f.right) - o.left; const y2 = f.top + 32 + slot * Math.max(0, f.height - 64) - o.top;
        const mx = (x1 + x2) / 2;
        return { d: `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`, kind: n.dataset.kind ?? '', id: n.dataset.rel ?? '' };
      }));
    };
    draw();
    const ro = new ResizeObserver(draw); ro.observe(el);
    const late = window.setTimeout(draw, 450); // after fonts / fade-in
    return () => { ro.disconnect(); clearTimeout(late); };
  }, [cur.id, view, lang]);

  return (
    <section className="memory-map" aria-labelledby="map-h">
      <PageHead id="map-h" eyebrow="2006 — 2046" title={t('mapTitle')} intro={t('mapIntro')} glow="bg-future/30">
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <label className="sr-only" htmlFor="map-pick">{t('mapPick')}</label>
          <select id="map-pick" value={cur.id} onChange={(e) => focus(e.target.value)}
            className="min-h-11 max-w-full rounded-full border border-white/20 bg-navy-800 px-4 text-sm text-ivory focus:border-amber focus:outline-none">
            {SORTED.map((e) => <option key={e.id} value={e.id}>{e.year} · {e.title[lang]}{e.era === 'future' ? ` (${t('eraFuture')})` : ''}</option>)}
          </select>
          <div role="group" aria-label={t('mapViews')} className="inline-flex rounded-full border border-white/15 p-1">
            {([['graph', t('mapGraph'), Network], ['list', t('mapList'), List]] as const).map(([k, label, I]) => (
              <button key={k} type="button" aria-pressed={view === k} onClick={() => setView(k)}
                className={`map-view relative inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 text-sm font-semibold ${view === k ? 'text-navy' : 'text-ivory/75 hover:text-ivory'}`}>
                {view === k && <m.span layoutId="map-view" className="absolute inset-0 rounded-full bg-ivory" />}
                <span className="relative inline-flex items-center gap-1.5"><I aria-hidden size={15} />{label}</span>
              </button>
            ))}
          </div>
        </div>
        {/* the whole collection as a strip of memories: click a dot to centre the map */}
        <ol className="map-strip mt-8 flex flex-wrap gap-1.5" aria-label={t('mapPick')}>
          {SORTED.map((e) => (
            <li key={e.id}>
              <button type="button" onClick={() => focus(e.id)} aria-current={e.id === cur.id ? 'true' : undefined} title={`${e.year} · ${e.title[lang]}`}
                aria-label={`${e.year} · ${e.title[lang]}`}
                className={`grid size-7 place-items-center rounded-full transition-transform hover:scale-125 ${e.id === cur.id ? 'ring-2 ring-amber ring-offset-2 ring-offset-navy' : ''}`}>
                <span aria-hidden className={`block size-3 rounded-full ${DOT[e.era]}`} />
              </button>
            </li>
          ))}
        </ol>
      </PageHead>

      <div className="wrap py-12 lg:py-16">
        <p className="mb-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <span className="inline-flex items-center gap-2"><span aria-hidden className="h-0.5 w-8 rounded bg-amber" />{t('mapLegendCited')}</span>
          <span className="inline-flex items-center gap-2"><span aria-hidden className="w-8 border-t-2 border-dashed border-navy/30" />{t('mapLegendEditorial')}</span>
          <span>{t('mapNoCause')}</span>
        </p>

        {view === 'graph' ? (
          <div ref={box} className="map-graph relative grid gap-8 [--wide:0] lg:grid-cols-[1fr_1.25fr_1fr] lg:gap-14 lg:[--wide:1]">
            <svg aria-hidden className="map-lines pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block">
              {lines.map((l) => (
                <path key={l.id} d={l.d} fill="none" className={l.kind === 'cited' ? 'stroke-amber' : 'stroke-navy/25'}
                  strokeWidth={l.kind === 'cited' ? 2.5 : 1.5} strokeDasharray={l.kind === 'cited' ? undefined : '5 6'} />
              ))}
            </svg>
            <div className="order-2 lg:order-1"><Side title={t('mapBefore')} list={before} focus={cur} onFocus={focus} /></div>
            <AnimatePresence mode="wait" initial={false}>
              <m.article key={cur.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
                className={`map-focus relative order-1 self-start rounded-3xl border-2 p-6 shadow-lift lg:order-2 lg:sticky lg:top-24 ${fut ? 'border-dashed border-future/60 bg-navy text-ivory' : cur.era === 'present' ? 'border-amber bg-paper' : 'border-emerald bg-paper'}`}>
                <p className="flex flex-wrap items-center gap-2"><EraBadge era={cur.era} long dark={fut} /></p>
                <h2 id="map-focus-h" tabIndex={-1} className={`mt-4 flex items-start gap-3 font-display text-3xl leading-tight outline-none ${fut ? 'text-ivory' : 'text-navy'}`}>
                  {Icon && <Icon aria-hidden size={28} className={`mt-1 shrink-0 ${fut ? 'text-future-300' : 'text-emerald-700'}`} />}
                  <span><span className={fut ? 'text-amber-300' : 'text-amber-700'}>{cur.year}</span> {cur.title[lang]}</span>
                </h2>
                <p className={`mt-3 leading-relaxed ${fut ? 'text-ivory/85' : 'text-ink/85'}`}>{cur.what[lang]}</p>
                {fut && cur.basis && (
                  <p className="mt-4 rounded-2xl bg-white/5 p-4 text-sm leading-relaxed text-ivory/85">
                    <b className="flex items-center gap-1.5 text-future-300"><CircleDashed aria-hidden size={14} />{t('fgToday')}</b>{cur.basis[lang]}
                  </p>
                )}
                <p className="mt-4 flex flex-wrap gap-2">{(STRANDS_OF[cur.id] ?? []).map((s, i) => <StrandTag key={s} id={s} second={i > 0} dark={fut} />)}</p>
                <h3 className={`mt-5 font-sans text-xs font-bold uppercase tracking-[0.18em] ${fut ? 'text-mist' : 'text-muted'}`}>{t('mapSources')}</h3>
                <div className="mt-2"><SourceList e={cur} dark={fut} /></div>
                <a className={`group/btn mt-5 inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline ${fut ? 'text-amber-300' : 'text-emerald-700'}`} href={exhibitHref(cur.id)}>
                  {t('mapOpen')}<ArrowRight aria-hidden size={16} className={ARROW} />
                </a>
              </m.article>
            </AnimatePresence>
            <div className="order-3"><Side title={t('mapAfter')} list={after} focus={cur} onFocus={focus} /></div>
          </div>
        ) : (
          /* text alternative: every memory with its connections, as plain lists and links */
          <ol className="map-list divide-y divide-navy/10 rounded-3xl border border-navy/10 bg-paper">
            {SORTED.map((e) => {
              const cites = LINKS.filter((l) => l.from === e.id || l.to === e.id);
              return (
                <li key={e.id} className="grid gap-2 p-5 md:grid-cols-[14rem_1fr]">
                  <p className="flex flex-col gap-1">
                    <a className="font-display text-lg leading-snug text-navy underline-offset-4 hover:underline" href={exhibitHref(e.id)}><span className="text-amber-700">{e.year}</span> {e.title[lang]}</a>
                    <span><EraBadge era={e.era} /></span>
                  </p>
                  <div className="text-sm leading-relaxed text-ink/85">
                    <p>{t('mapEditorial', { s: (STRANDS_OF[e.id] ?? []).map((s) => STRAND[s].name[lang]).join(', ') })}</p>
                    {cites.map((l) => (
                      <p key={l.from + l.to} className="mt-1"><b className="text-amber-700">{t('mapCited')} :</b> {l.label[lang]}{' '}
                        <a className="text-emerald-700 underline underline-offset-2" href={exhibitHref(l.from === e.id ? l.to : l.from)}>{BY_ID[l.from === e.id ? l.to : l.from].title[lang]}</a></p>
                    ))}
                    <button type="button" className="mt-1 inline-flex min-h-10 items-center gap-1.5 font-semibold text-navy underline-offset-4 hover:underline" onClick={() => { setView('graph'); focus(e.id); }}>
                      <Crosshair aria-hidden size={15} />{t('mapFocus')}<span className="sr-only"> : {e.title[lang]}</span>
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}
