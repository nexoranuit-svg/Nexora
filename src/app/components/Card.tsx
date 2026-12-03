import { ArrowUpRight } from 'lucide-react';
import type { Exhibit } from '../data/types';
import { THEME } from '../data/themes';
import { PHOTOS } from '../data/images';
import { ICONS } from '../icons';
import { useLang } from '../lib/lang';
import { exhibitHref } from '../lib/router';
import { EraBadge, Visual } from '../ui';

/** Gallery card: picture (photo or scenario plate), era, year, title. The whole card is one link. */
export default function Card({ e, sizes = '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw', eager = false }: { e: Exhibit; sizes?: string; eager?: boolean }) {
  const { lang, t } = useLang();
  const Icon = ICONS[e.icon];
  const p = PHOTOS[e.id];
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-paper shadow-card transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-lift focus-within:-translate-y-1.5 focus-within:shadow-lift">
      <div className={`relative aspect-[4/3] overflow-hidden ${e.era === 'future' ? 'bg-navy' : 'bg-ivory-200'}`}>
        <Visual e={e} sizes={sizes} eager={eager} />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy/70 to-transparent" />
        <div className="absolute left-3 top-3"><EraBadge era={e.era} /></div>
        <span aria-hidden className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-ivory/95 text-navy opacity-0 shadow-card transition-all duration-300 group-hover:opacity-100 group-focus-within:opacity-100 max-md:opacity-100">
          <ArrowUpRight size={18} />
        </span>
        <span className="absolute bottom-3 left-4 font-display text-3xl font-semibold text-ivory drop-shadow">{e.year}</span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          {Icon && <Icon aria-hidden size={15} strokeWidth={1.75} className={e.era === 'future' ? 'text-future' : 'text-emerald-700'} />}
          {THEME[e.theme].name[lang]}
        </p>
        <h3 className="font-display text-xl leading-snug text-navy">
          <a href={exhibitHref(e.id)} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">{e.title[lang]}</a>
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted">{e.what[lang]}</p>
        {p && <p className="mt-auto pt-2 text-[0.7rem] text-muted/90">{t('photoBy')} {p.author.split(', ').length > 3 ? `${p.author.split(', ')[0]} et al.` : p.author} · {p.licence}</p>}
      </div>
    </article>
  );
}
