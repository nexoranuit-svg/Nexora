import { m, useReducedMotion } from 'motion/react';
import { CalendarDays, CircleCheck, CircleDashed, Camera, ExternalLink } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Era, Exhibit } from './data/types';
import { STRAND, type StrandId } from './data/thread';
import { PHOTOS, type Photo as PhotoT } from './data/images';
import { ExhibitArt } from './art/ExhibitArt';
import { ICONS } from './icons';
import { useLang } from './lib/lang';

/* ── Buttons ───────────────────────────────────────────────────────────── */
const BASE = 'group/btn inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-semibold leading-tight transition-all duration-300 ease-out-soft active:scale-[0.97] disabled:cursor-progress disabled:opacity-60';
export const btn = {
  amber: `${BASE} bg-amber text-navy shadow-[0_10px_30px_-12px_rgb(215_122_54/0.8)] hover:-translate-y-0.5 hover:bg-amber-300`,
  dark: `${BASE} bg-navy text-ivory hover:-translate-y-0.5 hover:bg-navy-700`,
  ghostLight: `${BASE} border border-white/25 text-ivory hover:border-white/60 hover:bg-white/5`,
  ghost: `${BASE} border border-navy/20 text-navy hover:border-navy/50 hover:bg-navy/5`,
};
export const ARROW = 'transition-transform duration-300 group-hover/btn:translate-x-1';

/* ── Era identity: documented (emerald, solid) · 2026 (amber) · scenario (future blue, dashed) ── */
export const ERA_ICON = { past: CircleCheck, present: CalendarDays, future: CircleDashed } as const;
export const ERA_TEXT = { past: 'text-emerald-700', present: 'text-amber-700', future: 'text-future' } as const;
export const ERA_DOT = { past: 'bg-emerald', present: 'bg-amber', future: 'bg-future' } as const;

export function EraBadge({ era, long = false, dark = false }: { era: Era; long?: boolean; dark?: boolean }) {
  const { t } = useLang();
  const Icon = ERA_ICON[era];
  const label = long
    ? era === 'future' ? t('scenarioLabel') : t('factLabel')
    : era === 'future' ? t('eraFuture') : era === 'present' ? t('eraPresent') : t('eraPast');
  const tone = dark
    ? { past: 'border-emerald-300/50 text-emerald-300', present: 'border-amber-300/50 text-amber-300', future: 'border-dashed border-future-300/60 text-future-300' }[era]
    : { past: 'border-emerald/30 bg-emerald-50 text-emerald-700', present: 'border-amber/40 bg-amber-50 text-amber-700', future: 'border-dashed border-future/50 bg-future-50 text-future-700' }[era];
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold ${tone}`}>
      <Icon aria-hidden size={14} strokeWidth={2} />{label}
    </span>
  );
}

export function StrandTag({ id, second = false, dark = false }: { id: StrandId; second?: boolean; dark?: boolean }) {
  const { lang } = useLang();
  const s = STRAND[id];
  const Icon = ICONS[s.icon];
  const tone = dark ? 'border-white/20 text-ivory/90' : second ? 'border-dashed border-navy/25 text-muted' : 'border-navy/15 bg-paper text-ink';
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium ${tone}`}>
      <Icon aria-hidden size={14} strokeWidth={1.75} />{s.name[lang]}
    </span>
  );
}

/** The NEXORA mark: the 2006–2046 ring with its 2026 point — a miniature of the time portal. */
/** The museum's mark. `mirrored`: the footer copy, flipped on purpose (anomaly "logo", see src/app/matrix). */
export function Mark({ size = 30, mirrored = false }: { size?: number; mirrored?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="shrink-0" style={mirrored ? { transform: 'scaleX(-1)' } : undefined}>
      <circle cx="16" cy="16" r="12" fill="none" stroke="var(--color-emerald-300)" strokeWidth="2" strokeDasharray="44 4 28" transform="rotate(-80 16 16)" />
      <circle cx="16" cy="16" r="2.4" fill="var(--color-ivory)" />
      <circle cx="26.4" cy="22" r="2.8" fill="var(--color-amber)" />
    </svg>
  );
}

/* ── Motion helpers ────────────────────────────────────────────────────── */
/** Fades and rises into view once, when scrolled to. Static with reduced motion. */
export function Reveal({ children, delay = 0, className = '', as = 'div' }: { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'section' | 'li' }) {
  const reduce = useReducedMotion();
  const M = m[as];
  return (
    <M className={className} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </M>
  );
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] ${dark ? 'text-amber-300' : 'text-amber-700'}`}>
      <span aria-hidden className="h-px w-8 bg-current" />{children}
    </p>
  );
}

/* ── Photos ────────────────────────────────────────────────────────────── */
export function photoSrc(p: PhotoT, w: 800 | 1600) { return `/images/${p.file}-${w}.webp`; }

/** A documentary photo, lazy-loaded with fixed ratio (no layout shift); zooms slightly on hover of its group. */
export function Photo({ p, sizes, eager = false, className = '' }: { p: PhotoT; sizes: string; eager?: boolean; className?: string }) {
  const { lang } = useLang();
  return (
    <img src={photoSrc(p, 800)} srcSet={`${photoSrc(p, 800)} 800w, ${photoSrc(p, 1600)} 1600w`} sizes={sizes}
      width={p.w} height={p.h} alt={p.alt[lang]} loading={eager ? 'eager' : 'lazy'} decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      className={`h-full w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.06] ${className}`} />
  );
}

export function Credit({ p, dark = false, short = false }: { p: PhotoT; dark?: boolean; short?: boolean }) {
  const { t } = useLang();
  return (
    <p className={`flex items-start gap-1.5 text-xs leading-snug ${dark ? 'text-mist' : 'text-muted'}`}>
      <Camera aria-hidden size={13} className="mt-0.5 shrink-0" />
      <span>
        {t('photoBy')} {p.author}{p.via && p.via !== p.author ? ` / ${p.via}` : ''}
        {!short && <> · {p.licenceUrl ? <a className="underline underline-offset-2 hover:text-amber-700" href={p.licenceUrl} target="_blank" rel="noopener noreferrer">{p.licence}</a> : p.licence}
          {' · '}<a className="underline underline-offset-2 hover:text-amber-700" href={p.page} target="_blank" rel="noopener noreferrer">Wikimedia Commons<span className="sr-only"> {t('opensNew')}</span></a></>}
        {short && <> · {p.licence}</>}
      </span>
    </p>
  );
}

/** Photo of an entry when one exists (documented works), otherwise its original SVG plate (scenarios). */
export function Visual({ e, sizes, eager = false }: { e: Exhibit; sizes: string; eager?: boolean }) {
  const { t, lang } = useLang();
  const p = PHOTOS[e.id];
  if (p) return <Photo p={p} sizes={sizes} eager={eager} />;
  return (
    <div className="h-full w-full transition-transform duration-700 ease-out-soft group-hover:scale-[1.06]">
      <ExhibitArt art={e.art} era={e.era} label={t('artAlt', { t: e.title[lang] })} />
    </div>
  );
}

/** Dark page header shared by the museum pages. */
export function PageHead({ id, eyebrow, title, intro, glow = 'bg-emerald/25', children }: {
  id: string; eyebrow: ReactNode; title: ReactNode; intro?: ReactNode; glow?: string; children?: ReactNode;
}) {
  return (
    <header className="relative isolate overflow-hidden bg-navy text-ivory">
      <div aria-hidden className="grain absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden className={`absolute -right-20 -top-32 -z-10 size-96 rounded-full blur-[100px] ${glow}`} />
      <div className="wrap pb-12 pt-14 lg:pb-16 lg:pt-20">
        <m.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="max-w-3xl">
          <Eyebrow dark>{eyebrow}</Eyebrow>
          <h1 id={id} className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] tracking-tight">{title}</h1>
          {intro && <p className="mt-5 text-lg leading-relaxed text-ivory/80">{intro}</p>}
        </m.div>
        {children}
      </div>
    </header>
  );
}

/** Compact list of an entry's sources: title (link to the original), author or "not stated", publisher, year, type. */
export function SourceList({ e, dark = false, max }: { e: Exhibit; dark?: boolean; max?: number }) {
  const { t } = useLang();
  const list = max ? e.sources.slice(0, max) : e.sources;
  return (
    <ul className="space-y-2.5">
      {list.map((s) => (
        <li key={s.url} className={`text-sm leading-snug ${dark ? 'text-ivory/80' : 'text-ink/85'}`}>
          <a href={s.url} target="_blank" rel="noopener noreferrer" lang="en"
            className={`group/src inline-flex items-start gap-1.5 font-semibold underline-offset-4 hover:underline ${dark ? 'text-amber-300' : 'text-emerald-700'}`}>
            <span>{s.title}</span><ExternalLink aria-hidden size={13} className="mt-1 shrink-0" /><span className="sr-only"> {t('opensNew')}</span>
          </a>
          <span className={`block text-xs ${dark ? 'text-mist' : 'text-muted'}`}>
            {s.author ? (s.author.split(', ').length > 3 ? `${s.author.split(', ')[0]} et al.` : s.author) : t('srcNoAuthor')} · {s.publisher} · {s.year} · {s.kind === 'paper' ? t('kindPaper') : s.kind === 'institution' ? t('kindInstitution') : t('kindSecondary')}
          </span>
        </li>
      ))}
    </ul>
  );
}
