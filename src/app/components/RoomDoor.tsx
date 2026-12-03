import { ArrowRight } from 'lucide-react';
import { PHOTOS } from '../data/images';
import { roomEntries, type Room } from '../data/museum';
import { STRAND } from '../data/thread';
import { ICONS } from '../icons';
import { useLang } from '../lib/lang';
import { roomHref } from '../lib/router';
import { Photo } from '../ui';

/** Each room has its own accent colour (text on navy: all ≥ AA contrast). */
export const ROOM_TONE: Record<string, { text: string; bar: string; glow: string }> = {
  science: { text: 'text-future-300', bar: 'bg-future-300', glow: 'bg-future/40' },
  health: { text: 'text-emerald-300', bar: 'bg-emerald-300', glow: 'bg-emerald/35' },
  space: { text: 'text-amber-300', bar: 'bg-amber-300', glow: 'bg-amber/30' },
  technology: { text: 'text-sky-300', bar: 'bg-sky-300', glow: 'bg-sky-300/25' },
  environment: { text: 'text-leaf-300', bar: 'bg-leaf-300', glow: 'bg-leaf-300/25' },
};

export function roomCounts(r: Room) {
  const list = roomEntries(r);
  return { all: list.length, facts: list.filter((e) => e.era !== 'future').length, scenarios: list.filter((e) => e.era === 'future').length };
}

/** A room as a photo door. The cover is always a documented entry with a free-licence photo. */
export default function RoomDoor({ r, i, size = 'large', level = 2 }: { r: Room; i: number; size?: 'large' | 'small'; level?: 2 | 3 }) {
  const { lang, t } = useLang();
  const p = PHOTOS[r.cover];
  const c = roomCounts(r);
  const tone = ROOM_TONE[r.id];
  const Icon = ICONS[STRAND[r.strands[0]].icon];
  const H = `h${level}` as 'h2';
  const small = size === 'small';
  return (
    <article className={`room-door group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-navy text-ivory shadow-card transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-lift focus-within:-translate-y-1.5 ${small ? 'min-h-60' : 'min-h-80 md:min-h-[26rem]'}`}>
      {p && <div className="absolute inset-0 -z-10"><Photo p={p} sizes={small ? '(min-width: 1024px) 20vw, (min-width: 640px) 45vw, 90vw' : '(min-width: 1024px) 45vw, 92vw'} /></div>}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/80 to-navy/10" />
      <span aria-hidden className={`absolute inset-x-6 top-0 h-1 rounded-b-full ${tone?.bar ?? 'bg-amber'}`} />
      <div className={small ? 'p-5' : 'p-6 md:p-8'}>
        <p className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] ${tone?.text ?? 'text-amber-300'}`}>
          {Icon && <Icon aria-hidden size={15} />}{String(i + 1).padStart(2, '0')}
        </p>
        <H className={`mt-2 font-display leading-tight ${small ? 'text-xl' : 'text-3xl md:text-4xl'}`}>
          <a href={roomHref(r.id)} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">{r.name[lang]}</a>
        </H>
        {!small && <p className="mt-3 max-w-md leading-relaxed text-ivory/80">{r.intro[lang]}</p>}
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-mist">
          <span className="text-emerald-300">{t('roomFacts', { n: c.facts })}</span>
          {c.scenarios > 0 && <span className="text-future-300">{t('roomScenarios', { n: c.scenarios })}</span>}
          {!small && <span className="ml-auto inline-flex items-center gap-1 font-semibold text-ivory group-hover:underline">{t('roomEnter')}<ArrowRight aria-hidden size={16} className="transition-transform duration-300 group-hover:translate-x-1" /></span>}
        </p>
      </div>
    </article>
  );
}
