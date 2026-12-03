import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { m } from 'motion/react';
import Card from '../components/Card';
import RoomDoor, { ROOM_TONE } from '../components/RoomDoor';
import { BY_ID } from '../data/exhibits';
import { PHOTOS } from '../data/images';
import { ROOMS, ROOM_BY_ID, roomEntries } from '../data/museum';
import { LINKS, STRAND } from '../data/thread';
import { useLang } from '../lib/lang';
import { exhibitHref, mapHref, roomHref } from '../lib/router';
import { ARROW, Credit, EraBadge, Eyebrow, PageHead, Photo, Reveal, btn } from '../ui';
import { Anomaly } from '../matrix/Matrix';
import { CURATORS, ECHO_ROOM, MX } from '../matrix/anomalies';

export default function Rooms({ id }: { id: string }) {
  const { lang, t } = useLang();
  // anomaly "echo-room": after the last room, the corridor leads to a mirrored copy of the first one
  const echo = id === ECHO_ROOM;
  const room = echo ? ROOMS[0] : ROOM_BY_ID[id];

  if (!room) {
    return (
      <section className="rooms" aria-labelledby="rooms-h">
        <PageHead id="rooms-h" eyebrow="2006 — 2046" title={t('roomsTitle')} intro={t('roomsIntro')} />
        <ul className="wrap grid gap-6 py-14 md:grid-cols-2 lg:py-20">
          {ROOMS.map((r, i) => (
            <Reveal as="li" key={r.id} delay={(i % 2) * 0.08} className={i === 0 ? 'md:col-span-2' : ''}><RoomDoor r={r} i={i} /></Reveal>
          ))}
        </ul>
      </section>
    );
  }

  const list = roomEntries(room);
  const i = ROOMS.indexOf(room);
  const last = !echo && i === ROOMS.length - 1;
  const prev = echo ? ROOMS[ROOMS.length - 1] : ROOMS[(i + ROOMS.length - 1) % ROOMS.length];
  const next = ROOMS[(i + 1) % ROOMS.length];
  const nextHref = last ? roomHref(ECHO_ROOM) : roomHref(next.id);
  const mirror = echo ? { transform: 'scaleX(-1)' } : undefined;
  const counter = `${String(echo ? ROOMS.length + 1 : i + 1).padStart(2, '0')}/${ROOMS.length}`;
  const cover = PHOTOS[room.cover];
  const centre = BY_ID[room.cover];
  const tone = ROOM_TONE[room.id];
  const ids = new Set(list.map((e) => e.id));
  const links = LINKS.filter((l) => ids.has(l.from) && ids.has(l.to));

  return (
    <section className={`room room-${room.id}${echo ? ' room-echo' : ''}`} aria-labelledby="room-h">
      {/* opening: the room's own documentary photo, full width, with its credit */}
      <header className="relative isolate overflow-hidden bg-navy text-ivory">
        {cover && <div aria-hidden className="absolute inset-0 -z-20 opacity-55" style={mirror}><Photo p={cover} sizes="100vw" eager /></div>}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/30" />
        <div aria-hidden className={`absolute -left-24 -top-24 -z-10 size-96 rounded-full blur-[110px] ${tone.glow}`} />
        <div className="wrap pb-12 pt-14 lg:pb-20 lg:pt-24">
          <m.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl">
            <p className={`mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${tone.text}`}>
              <a className="inline-flex min-h-10 items-center gap-1 hover:underline" href={roomHref()}><ArrowLeft aria-hidden size={14} />{t('roomsTitle')}</a>
              <span aria-hidden>·</span>
              {echo ? <Anomaly id="echo-room" className="tabular-nums">{counter}</Anomaly> : <span className="tabular-nums">{counter}</span>}
            </p>
            <h1 id="room-h" className="font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.02] tracking-tight">{room.name[lang]}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ivory/85">{room.intro[lang]}</p>
            <p className="mt-6 flex flex-wrap gap-2">
              {room.strands.map((s) => <span key={s} className="rounded-full border border-white/20 px-3 py-1 text-sm text-ivory/85">{STRAND[s].name[lang]}</span>)}
              <span className="rounded-full bg-white/10 px-3 py-1 text-sm">{t('worksCount', { n: list.length })}</span>
            </p>
          </m.div>
          {cover && <div className="mt-10 max-w-xl"><Credit p={cover} dark short /></div>}
        </div>
      </header>

      {/* the centrepiece */}
      <div className="wrap py-14 lg:py-20">
        <Reveal className="room-centre grid items-center gap-8 rounded-[2rem] border border-navy/10 bg-paper p-6 shadow-card md:grid-cols-[1.1fr_1fr] md:p-10">
          <div>
            <Eyebrow>{t('roomCenter')}</Eyebrow>
            <h2 className="font-display text-3xl leading-tight text-navy md:text-4xl"><span className="text-amber-700">{centre.year}</span> {centre.title[lang]}</h2>
            <p className="mt-3"><EraBadge era={centre.era} long /></p>
            <p className="mt-4 leading-relaxed text-ink/85">{centre.what[lang]}</p>
            <h3 className="mt-5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-muted">{t('roomWhy')}</h3>
            <p className="mt-1 leading-relaxed text-ink/85">{centre.why[lang]}</p>
            <p className="mt-6"><a className={btn.dark} href={exhibitHref(centre.id)}>{t('mapOpen')}<ArrowRight aria-hidden size={18} className={ARROW} /></a></p>
          </div>
          {cover && <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-navy" style={mirror}><Photo p={cover} sizes="(min-width: 768px) 40vw, 90vw" /></div>}
        </Reveal>

        {links.length > 0 && (
          <section aria-labelledby="room-links-h" className="mt-12">
            <h2 id="room-links-h" className="font-display text-2xl text-navy">{t('roomLinks')}</h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {links.map((l) => (
                <li key={l.from + l.to} className="flex gap-3 rounded-2xl border border-amber/40 bg-amber-50/60 p-4">
                  <Quote aria-hidden size={18} className="mt-0.5 shrink-0 text-amber-700" />
                  <p className="text-sm leading-relaxed text-ink">
                    <a className="font-semibold text-navy underline-offset-4 hover:underline" href={exhibitHref(l.from)}>{BY_ID[l.from].title[lang]}</a> → <a className="font-semibold text-navy underline-offset-4 hover:underline" href={exhibitHref(l.to)}>{BY_ID[l.to].title[lang]}</a>
                    <span className="block text-muted">{l.label[lang]}</span>
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-3"><a className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-700 underline-offset-4 hover:underline" href={mapHref(links[0].from)}>{t('roomMap')}<ArrowRight aria-hidden size={15} /></a></p>
          </section>
        )}

        <h2 className="mb-6 mt-14 font-display text-3xl text-navy">{t('roomAll')}</h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((e, k) => (
            <m.li key={e.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -5% 0px' }} transition={{ duration: 0.5, delay: (k % 3) * 0.06 }}>
              <Card e={BY_ID[e.id]} />
            </m.li>
          ))}
        </ul>
      </div>

      {/* anomaly "curator": five rooms, five signatures, one identical sentence */}
      <aside aria-labelledby="curator-h" className="room-curator wrap pb-14">
        <div className="max-w-3xl rounded-[2rem] border border-navy/10 bg-ivory-200/50 p-6 md:p-8">
          <h2 id="curator-h" className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-muted">{MX.curatorH[lang]}</h2>
          <blockquote className="mt-3 font-display text-xl leading-snug text-navy md:text-2xl">
            <Anomaly id="curator">{lang === 'fr' ? `« ${MX.curatorText.fr} »` : `“${MX.curatorText.en}”`}</Anomaly>
          </blockquote>
          <p className="mt-3 text-sm text-muted">— {CURATORS[room.id]}, {room.name[lang]}</p>
        </div>
      </aside>

      <nav aria-labelledby="other-h" className="border-t border-navy/10 bg-paper">
        <div className="wrap py-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 id="other-h" className="font-display text-3xl text-navy">{t('roomOther')}</h2>
            <p className="flex gap-2">
              <a className={`${btn.ghost} room-prev`} href={roomHref(prev.id)}><ArrowLeft aria-hidden size={18} /><span className="sr-only">{t('roomPrev')} : </span>{prev.name[lang]}</a>
              <a className={`${btn.dark} room-next`} href={nextHref}><span className="sr-only">{t('roomNext')} : </span>{next.name[lang]}<ArrowRight aria-hidden size={18} className={ARROW} /></a>
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ROOMS.filter((r) => r !== room).map((r) => <li key={r.id}><RoomDoor r={r} i={ROOMS.indexOf(r)} size="small" /></li>)}
          </ul>
        </div>
      </nav>
    </section>
  );
}
