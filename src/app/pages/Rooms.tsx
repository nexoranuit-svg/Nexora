import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import Card from '../components/Card';
import { BY_ID } from '../data/exhibits';
import { PHOTOS } from '../data/images';
import { ROOMS, ROOM_BY_ID, roomEntries, type Room } from '../data/museum';
import { STRAND } from '../data/thread';
import { ICONS } from '../icons';
import { useLang } from '../lib/lang';
import { roomHref } from '../lib/router';
import { ARROW, Credit, PageHead, Photo, Reveal } from '../ui';

function counts(r: Room) {
  const list = roomEntries(r);
  return { all: list.length, facts: list.filter((e) => e.era !== 'future').length, scenarios: list.filter((e) => e.era === 'future').length };
}

/** A room as a large photo door. The cover is always a documented entry with a free-licence photo. */
function Door({ r, i, small = false }: { r: Room; i: number; small?: boolean }) {
  const { lang, t } = useLang();
  const p = PHOTOS[r.cover];
  const c = counts(r);
  const Icon = ICONS[STRAND[r.strands[0]].icon];
  return (
    <article className={`room-door group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-navy text-ivory shadow-card transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-lift focus-within:-translate-y-1.5 ${small ? 'min-h-56' : 'min-h-80 md:min-h-[26rem]'}`}>
      {p && <div className="absolute inset-0 -z-10"><Photo p={p} sizes={small ? '(min-width: 768px) 25vw, 90vw' : '(min-width: 1024px) 45vw, 92vw'} /></div>}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/75 to-navy/10" />
      <div className="p-6 md:p-8">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
          {Icon && <Icon aria-hidden size={15} />}{String(i + 1).padStart(2, '0')}
        </p>
        <h2 className={`mt-2 font-display leading-tight ${small ? 'text-2xl' : 'text-3xl md:text-4xl'}`}>
          <a href={roomHref(r.id)} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">{r.name[lang]}</a>
        </h2>
        {!small && <p className="mt-3 max-w-md leading-relaxed text-ivory/80">{r.intro[lang]}</p>}
        <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-mist">
          <span className="text-emerald-300">{t('roomFacts', { n: c.facts })}</span>
          {c.scenarios > 0 && <span className="text-future-300">{t('roomScenarios', { n: c.scenarios })}</span>}
          <span className="ml-auto inline-flex items-center gap-1 font-semibold text-ivory group-hover:underline">{t('roomEnter')}<ArrowRight aria-hidden size={16} className="transition-transform duration-300 group-hover:translate-x-1" /></span>
        </p>
      </div>
    </article>
  );
}

export default function Rooms({ id }: { id: string }) {
  const { lang, t } = useLang();
  const room = ROOM_BY_ID[id];

  if (!room) {
    return (
      <section className="rooms" aria-labelledby="rooms-h">
        <PageHead id="rooms-h" eyebrow="2006 — 2046" title={t('roomsTitle')} intro={t('roomsIntro')} />
        <ul className="wrap grid gap-6 py-14 md:grid-cols-2 lg:py-20">
          {ROOMS.map((r, i) => (
            <Reveal as="li" key={r.id} delay={(i % 2) * 0.08} className={i === 0 ? 'md:col-span-2' : ''}><Door r={r} i={i} /></Reveal>
          ))}
        </ul>
      </section>
    );
  }

  const list = roomEntries(room);
  const i = ROOMS.indexOf(room);
  const cover = PHOTOS[room.cover];
  return (
    <section className="room" aria-labelledby="room-h">
      <PageHead id="room-h" eyebrow={<a className="inline-flex items-center gap-1 hover:underline" href={roomHref()}><ArrowLeft aria-hidden size={14} />{t('roomsTitle')}</a>}
        title={room.name[lang]} intro={room.intro[lang]} glow="bg-amber/20">
        <p className="mt-6 flex flex-wrap gap-2">
          {room.strands.map((s) => <span key={s} className="rounded-full border border-white/15 px-3 py-1 text-sm text-ivory/80">{STRAND[s].name[lang]}</span>)}
          <span className="rounded-full bg-white/10 px-3 py-1 text-sm">{t('worksCount', { n: list.length })}</span>
        </p>
        {cover && <div className="mt-6 max-w-xl"><Credit p={cover} dark short /></div>}
      </PageHead>
      <ul className="wrap grid gap-6 py-14 sm:grid-cols-2 lg:grid-cols-3 lg:py-20">
        {list.map((e, k) => (
          <motion.li key={e.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: (k % 3) * 0.06 }}>
            <Card e={BY_ID[e.id]} />
          </motion.li>
        ))}
      </ul>
      <nav aria-labelledby="other-h" className="border-t border-navy/10 bg-paper">
        <div className="wrap py-14">
          <h2 id="other-h" className="mb-6 font-display text-3xl text-navy">{t('roomOther')}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ROOMS.filter((r) => r !== room).map((r) => <li key={r.id}><Door r={r} i={ROOMS.indexOf(r)} small /></li>)}
          </ul>
          <p className="mt-8"><a className="group/btn inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-700 hover:underline" href={roomHref(ROOMS[(i + 1) % ROOMS.length].id)}>
            {ROOMS[(i + 1) % ROOMS.length].name[lang]}<ArrowRight aria-hidden size={16} className={ARROW} /></a></p>
        </div>
      </nav>
    </section>
  );
}
