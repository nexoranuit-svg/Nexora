import { Accessibility, BookOpen, Camera, CircleCheck, CircleDashed, ExternalLink, Image, Landmark, Scale, ShieldCheck, GitCommitHorizontal, Users, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { PHOTOS } from '../data/images';
import { BY_ID } from '../data/exhibits';
import { Eyebrow, Reveal, btn } from '../ui';
import { Anomaly, OpenInvestigation } from '../matrix/Matrix';
import { MX } from '../matrix/anomalies';
import { LINKS } from '../data/thread';
import { FUTURES } from '../data/futures';
import { EXHIBITS } from '../data/exhibits';
import type { L } from '../data/types';
import { useLang } from '../lib/lang';

const t3 = (fr: string, en: string): L => ({ fr, en });

/* Page text lives here (only this lazily-loaded page needs it). */
const M = {
  title: t3('Méthode & sources', 'Method & sources'),
  intro: t3(
    'Comment nous avons choisi les œuvres, vérifié les informations et respecté les droits des images.',
    'How we chose the works, checked the information and respected image rights.',
  ),
  ctxH: t3('Le projet', 'The project'),
  ctx: t3(
    'Un musée numérique des réussites humaines de 2006 à 2046. Le passé et 2026 sont documentés par des sources vérifiables ; l’avenir est présenté comme des scénarios imaginés, jamais comme des faits.',
    'A digital museum of human achievements from 2006 to 2046. The past and 2026 are documented with verifiable sources; the future is shown as imagined scenarios, never as facts.',
  ),
  selH: t3('Comment les œuvres sont choisies', 'How works are chosen'),
  sel: [
    t3('Une réussite qui a changé la vie des gens ou notre connaissance du monde, entre 2006 et 2026.', 'An achievement that changed people’s lives or our knowledge of the world, between 2006 and 2026.'),
    t3('Un équilibre entre santé, espace, planète et numérique, et entre régions du monde.', 'A balance between health, space, planet and digital, and between regions of the world.'),
    t3('Chaque œuvre répond aux mêmes questions : quoi, comment, pourquoi, effet sur les gens, limites, sources — plus une question humaine.', 'Every work answers the same questions: what, how, why, effect on people, limits, sources — plus one human question.'),
  ],
  counts: t3(
    'La collection compte {t} entrées : {d} réussites documentées et sourcées ({p} de 2006 à 2025 et {n} de 2026) et {f} scénarios d’avenir (2027–2046).',
    'The collection has {t} entries: {d} documented, sourced achievements ({p} from 2006 to 2025 and {n} from 2026) and {f} future scenarios (2027–2046).',
  ),
  splitH: t3('Faits et scénarios ne se mélangent pas', 'Facts and scenarios never mix'),
  past: t3(
    'Réalisé (2006–2026) : seuls les faits présents dans les sources citées sont écrits. Les chiffres que nous n’avons pas pu vérifier ont été retirés.',
    'Achieved (2006–2026): only facts found in the cited sources are written. Figures we could not verify were removed.',
  ),
  future: t3(
    'Scénario (2027–2046) : une projection imaginée par l’équipe, toujours signalée par la couleur bleue, un cercle en pointillés et un avertissement. Chaque scénario indique ce qui existe déjà et une note de maturité.',
    'Scenario (2027–2046): a projection imagined by the team, always marked by the blue colour, a dotted circle and a warning. Each scenario states what already exists and a maturity score.',
  ),
  futureNote: t3(
    'Les sources d’un scénario soutiennent la science actuelle ; elles ne prouvent pas que l’invention aura lieu. La note de maturité est une estimation éditoriale de l’équipe, pas une mesure.',
    'A scenario’s sources support current science; they do not prove that the invention will happen. The maturity score is the team’s editorial estimate, not a measurement.',
  ),
  matH: t3('Échelle de maturité (scénarios)', 'Maturity scale (scenarios)'),
  mat: [
    t3('idée théorique', 'theoretical idea'),
    t3('premiers résultats en laboratoire', 'first lab results'),
    t3('prototypes ou essais sur l’humain', 'prototypes or human trials'),
    t3('technologie qui existe, à améliorer', 'existing technology, to be improved'),
    t3('presque prêt', 'almost ready'),
  ],
  srcH: t3('Les sources', 'Sources'),
  src: [
    t3('Priorité aux institutions (NASA, ESO, CERN, OMS, FDA, ISRO, ministère américain de l’Énergie, ONU, comité Nobel) et aux articles scientifiques évalués par des pairs, cités par leur DOI.', 'Institutions come first (NASA, ESO, CERN, WHO, FDA, ISRO, US Department of Energy, UN, Nobel committee), then peer-reviewed papers, cited by DOI.'),
    t3('Pour chaque source : titre, auteur(s) s’ils sont indiqués — sinon « auteur non précisé » et l’éditeur —, année, lien et type.', 'For each source: title, author(s) when stated — otherwise “author not stated” and the publisher —, year, link and type.'),
    t3('Aucune encyclopédie en ligne n’est utilisée comme source unique. Tous les liens ont été ouverts et vérifiés le 3 décembre 2026.', 'No online encyclopaedia is used as the only source. Every link was opened and checked on 3 December 2026.'),
  ],
  srcCount: t3('{n} sources pour {w} œuvres.', '{n} sources for {w} works.'),
  imgH: t3('Images, icônes et polices', 'Images, icons and fonts'),
  img: [
    t3('Photographies documentaires : fichiers de Wikimedia Commons publiés par des agences et institutions (NASA, ESO, CERN, ISRO…) ou par leurs auteurs, sous licence libre (domaine public, CC BY, CC BY-SA). Auteur, licence et lien vers la page d’origine sont affichés sous chaque photo et listés ci-dessous.', 'Documentary photographs: Wikimedia Commons files published by agencies and institutions (NASA, ESO, CERN, ISRO…) or by their authors, under free licences (public domain, CC BY, CC BY-SA). Author, licence and a link to the original page are shown under each photo and listed below.'),
    t3('Les scénarios et les entrées sans photo libre adaptée gardent une illustration SVG originale : elle évoque le sujet, ce n’est pas une image documentaire.', 'Scenarios and entries without a suitable free photo keep an original SVG illustration: it evokes the subject, it is not a documentary image.'),
    t3('Icônes : Lucide (licence ISC), une seule famille, un seul trait.', 'Icons: Lucide (ISC licence), one family, one stroke.'),
    t3('Polices : Fraunces et Inter (licence SIL Open Font), hébergées avec le site. Aucune police n’est chargée depuis un service externe.', 'Fonts: Fraunces and Inter (SIL Open Font Licence), hosted with the site. No font is loaded from an external service.'),
    t3('Code : React, Vite, Tailwind CSS et Motion (licence MIT).', 'Code: React, Vite, Tailwind CSS and Motion (MIT licence).'),
  ],
  ideasH: t3('Idées des visiteurs et vie privée', 'Visitors’ ideas and privacy'),
  ideas: [
    t3('Une proposition envoyée est enregistrée « en attente ». Elle n’est visible qu’après validation par un modérateur, et toujours comme « proposition de visiteur », jamais comme une entrée sourcée du musée.', 'A submitted suggestion is stored as “pending”. It becomes visible only after a moderator approves it, and always as a “visitor suggestion”, never as a sourced museum entry.'),
    t3('Les règles sont appliquées par la base de données elle-même (Row Level Security) : le site public ne peut lire que les idées validées et leurs champs publics.', 'The rules are enforced by the database itself (Row Level Security): the public site can only read approved ideas and their public fields.'),
    t3('Pas de compte, pas de cookie publicitaire, pas de mesure d’audience. Votre navigateur mémorise seulement votre langue et l’heure de votre dernier envoi (pour limiter les envois répétés).', 'No account, no advertising cookies, no analytics. Your browser only remembers your language and the time of your last submission (to limit repeated sending).'),
  ],
  threadH: t3('Le fil, les liens et les deux futurs', 'The thread, the links and the two futures'),
  thread: [
    t3('Le fil de l’humanité range chaque entrée sur un ou deux fils d’impact humain (santé, science, technologie, environnement, communication, exploration, société). C’est un choix éditorial de l’équipe, pas une relation de cause à effet.', 'The thread of humanity places each entry on one or two strands of human impact (health, science, technology, environment, communication, exploration, society). This is an editorial choice by the team, not a cause-and-effect claim.'),
    t3('Un lien entre deux entrées n’est tracé que si le texte de l’une nomme l’autre. Il y en a {l} ; un test automatique vérifie que la phrase citée existe bien dans les deux langues.', 'A link between two entries is drawn only when one entry’s text names the other. There are {l}; an automatic test checks that the cited sentence exists in both languages.'),
    t3('La carte des souvenirs relie une entrée à ses voisines dans le temps : un trait plein ambré pour un lien cité, un trait en pointillés quand deux entrées partagent seulement un fil. Aucune nouvelle relation n’est inventée.', 'The memory map connects an entry to its neighbours in time: a solid amber line for a cited link, a dashed line when two entries only share a thread. No new relation is invented.'),
    t3('« Deux futurs » existe pour {f} scénarios. Les deux chemins sont des hypothèses : ils ne développent que ce que le scénario dit déjà de ses effets et de ses limites.', '“Two futures” exists for {f} scenarios. Both paths are hypotheses: they only develop what the scenario already says about its effects and limits.'),
  ],
  bibH: t3('Toutes les références', 'All references'),
  bibIntro: t3('Chaque source citée par la collection, avec son auteur, son éditeur et sa date de publication.', 'Every source cited by the collection, with its author, publisher and publication date.'),
  storyH: t3('Un récit, des salles, des visites', 'A story, rooms and tours'),
  story: [
    t3('« The Lost Archive » est une fiction qui sert de fil conducteur : des visiteurs venus de 2046 tentent de sauver leurs souvenirs du futur. Elle est toujours signalée comme un récit et n’ajoute aucun fait.', '“The Lost Archive” is a fiction that guides the visit: visitors from 2046 try to save their memories of the future. It is always marked as a story and adds no fact.'),
    t3('Les salles regroupent les entrées selon leurs fils d’impact ; une entrée peut être dans deux salles. C’est un classement éditorial.', 'The rooms group entries by their impact threads; an entry can be in two rooms. This is an editorial arrangement.'),
    t3('Les collections insolites et les visites guidées réutilisent les mêmes fiches et les mêmes sources : elles ne contiennent aucune information nouvelle.', 'The unusual collections and guided tours reuse the same entries and the same sources: they contain no new information.'),
    t3('La Galerie du futur et les idées de « Construire l’avenir » sont des hypothèses. Les idées de visiteurs ne sont publiées qu’après relecture et ne deviennent jamais des scénarios du musée.', 'The Future gallery and the “Build the future” ideas are hypotheses. Visitors’ ideas are published only after review and never become museum scenarios.'),
  ],
  a11yH: t3('Accessibilité', 'Accessibility'),
  a11y: t3(
    'Navigation au clavier, contrastes élevés, français et anglais, animations réduites si votre appareil le demande, images chargées à la demande et un site léger pour les connexions lentes.',
    'Keyboard navigation, strong contrast, French and English, reduced motion when your device asks for it, images loaded on demand and a light site for slow connections.',
  ),
};

const fill = (str: string, v: Record<string, number>) => str.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k]));

function Block({ id, icon: Icon, title, children }: { id: string; icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <Reveal as="section" className="grid gap-4 border-t border-navy/10 py-12 md:grid-cols-[260px_1fr] md:gap-12">
      <h2 id={id} className="flex items-start gap-3 font-display text-2xl leading-snug text-navy md:text-[1.7rem]">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-700"><Icon aria-hidden size={20} /></span>{title}
      </h2>
      <div className="max-w-[70ch] space-y-4 text-lg leading-[1.75] text-ink/85">{children}</div>
    </Reveal>
  );
}
const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">{items.map((x, i) => <li key={i} className="relative pl-6 before:absolute before:left-0 before:top-[0.75em] before:h-1.5 before:w-3 before:rounded-full before:bg-amber">{x}</li>)}</ul>
);

export default function Method() {
  const { lang, t } = useLang();
  const s = (x: L) => x[lang];
  const count = { past: 0, present: 0, future: 0 };
  for (const e of EXHIBITS) count[e.era]++;
  const bib = [...new Map(EXHIBITS.flatMap((e) => e.sources).map((x) => [x.url, x])).values()].sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));
  const photos = Object.entries(PHOTOS);

  return (
    <article className="method" aria-labelledby="m-h">
      <header className="relative isolate overflow-hidden bg-navy text-ivory">
        <div aria-hidden className="grain absolute inset-0 -z-10 opacity-60" />
        <div aria-hidden className="absolute -left-20 bottom-0 -z-10 size-96 rounded-full bg-future/25 blur-[100px]" />
        <div className="wrap pb-16 pt-14 lg:pb-24 lg:pt-20">
          <Eyebrow dark>HUMANITY 2046</Eyebrow>
          <h1 id="m-h" className="max-w-3xl font-display text-[clamp(2.4rem,5.5vw,4.4rem)] leading-[1.05]">{s(M.title)}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ivory/80">{s(M.intro)}</p>
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-4">
            {([[EXHIBITS.length, t('statWorks'), 'text-ivory'], [bib.length, t('statSources'), 'text-amber-300'], [photos.length, t('creditsTitle'), 'text-emerald-300']]).map(([n, label, c]) => (
              <div key={label} className="flex flex-col-reverse"><dt className="text-sm text-mist">{label}</dt><dd className={`font-display text-4xl font-semibold ${c}`}>{n}</dd></div>
            ))}
          </dl>
          {/* the museum's claim, and the way into the investigation (Bug in the matrix, src/app/matrix) */}
          <div className="mx-claim mt-10 flex max-w-2xl flex-wrap items-center gap-x-5 gap-y-3 border-l-2 border-amber-300/60 pl-4">
            <p className="text-ivory/85"><b className="text-ivory">{MX.claim[lang]}</b> {MX.claimMore[lang]}</p>
            <OpenInvestigation className={btn.ghostLight} />
          </div>
        </div>
      </header>

      <div className="wrap py-8 lg:py-12">
        <Block id="m-ctx" icon={Landmark} title={s(M.ctxH)}><p>{s(M.ctx)}</p></Block>
        <Block id="m-sel" icon={Users} title={s(M.selH)}><List items={M.sel.map(s)} /></Block>
        <Block id="m-split" icon={Scale} title={s(M.splitH)}>
          <p>{fill(s(M.counts), { t: EXHIBITS.length, d: count.past + count.present, p: count.past, n: count.present, f: count.future })}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <p className="flex gap-3 rounded-3xl border border-emerald/30 bg-emerald-50 p-5 text-base"><CircleCheck aria-hidden size={22} className="mt-1 shrink-0 text-emerald-700" /><span>{s(M.past)}</span></p>
            <p className="flex gap-3 rounded-3xl border border-dashed border-future/50 bg-future-50 p-5 text-base"><CircleDashed aria-hidden size={22} className="mt-1 shrink-0 text-future" /><span>{s(M.future)} <b>{s(M.futureNote)}</b></span></p>
          </div>
          <h3 className="pt-4 font-display text-xl text-navy">{s(M.matH)}</h3>
          <ol className="grid gap-2 sm:grid-cols-5">
            {M.mat.map((x, i) => (
              <li key={i} className="rounded-2xl border border-navy/10 bg-paper p-4 text-sm leading-snug">
                <span className="mb-2 flex gap-1" aria-hidden>{[0, 1, 2, 3, 4].map((k) => <i key={k} className={`block h-1.5 flex-1 rounded-full ${k <= i ? 'bg-future' : 'bg-future/15'}`} />)}</span>
                <b className="text-future-700">{i + 1}/5</b> {s(x)}
              </li>
            ))}
          </ol>
        </Block>
        <Block id="m-src" icon={BookOpen} title={s(M.srcH)}>
          <List items={M.src.map(s)} />
          <p className="text-base text-muted">{s(M.srcCount).replace('{n}', String(bib.length)).replace('{w}', String(EXHIBITS.length))}</p>
          <p className="mx-self-source text-base text-muted"><Anomaly id="self-source">{MX.selfSource[lang]}</Anomaly></p>
        </Block>
        <Block id="m-img" icon={Image} title={s(M.imgH)}><List items={M.img.map(s)} /></Block>
        <Block id="m-ideas" icon={ShieldCheck} title={s(M.ideasH)}><List items={M.ideas.map(s)} /></Block>
        <Block id="m-thread" icon={GitCommitHorizontal} title={s(M.threadH)}>
          <List items={M.thread.map((x) => fill(s(x), { l: LINKS.length, f: FUTURES.length }))} />
          <p><a className="inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-700 underline-offset-4 hover:underline" href="#/explore?view=thread">{s(M.threadH)}</a></p>
        </Block>
        <Block id="m-story" icon={BookOpen} title={s(M.storyH)}><List items={M.story.map(s)} /></Block>
        <Block id="m-a11y" icon={Accessibility} title={s(M.a11yH)}><p>{s(M.a11y)}</p></Block>

        {photos.length > 0 && (
          <Reveal as="section" className="border-t border-navy/10 py-12">
            <h2 id="m-credits" className="flex items-center gap-3 font-display text-3xl text-navy"><Camera aria-hidden size={26} className="text-amber-700" />{t('creditsTitle')}</h2>
            <p className="mt-3 max-w-3xl text-muted">{t('creditsIntro')}</p>
            <ul className="credits mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map(([id, p]) => (
                <li key={id} className="group flex gap-4 rounded-3xl border border-navy/10 bg-paper p-3">
                  <div className="size-20 shrink-0 overflow-hidden rounded-2xl bg-ivory-200">
                    <img src={`/images/${p.file}-800.webp`} alt="" width={p.w} height={p.h} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="min-w-0 text-sm">
                    <a className="font-semibold text-navy hover:underline" href={`#/exhibit/${id}`}>{BY_ID[id]?.title[lang]}</a>
                    <p className="mt-1 break-words text-muted">{p.author}{p.via && p.via !== p.author ? ` / ${p.via}` : ''}</p>
                    <p className="mt-1 flex flex-wrap gap-x-3 text-xs">
                      {p.licenceUrl ? <a className="text-emerald-700 underline underline-offset-2" href={p.licenceUrl} target="_blank" rel="noopener noreferrer">{p.licence}</a> : <span className="text-emerald-700">{p.licence}</span>}
                      <a className="inline-flex items-center gap-1 text-emerald-700 underline underline-offset-2" href={p.page} target="_blank" rel="noopener noreferrer">Wikimedia Commons <ExternalLink aria-hidden size={11} /><span className="sr-only">{t('opensNew')}</span></a>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        <Reveal as="section" className="border-t border-navy/10 py-12">
          <h2 id="m-bib" className="flex items-center gap-3 font-display text-3xl text-navy"><BookOpen aria-hidden size={26} className="text-amber-700" />{s(M.bibH)}</h2>
          <p className="mt-3 max-w-3xl text-muted">{s(M.bibIntro)}</p>
          <ol className="bib mt-8 divide-y divide-navy/10 rounded-3xl border border-navy/10 bg-paper">
            {bib.map((x) => (
              <li key={x.url} className="grid gap-1 p-5 md:grid-cols-[72px_1fr] md:gap-6">
                <span className="font-display text-xl font-semibold text-amber-700">{x.year}</span>
                <div className="min-w-0">
                  <a className="font-semibold text-navy underline decoration-navy/25 underline-offset-4 hover:decoration-amber" href={x.url} target="_blank" rel="noopener noreferrer" lang="en">
                    {x.title}<span className="sr-only"> {t('opensNew')}</span>
                  </a>
                  <p className="mt-1 break-words text-sm text-muted"><span lang={x.author ? 'en' : undefined}>{x.author ?? t('srcNoAuthor')}</span> · <span lang="en">{x.publisher}</span></p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </article>
  );
}

export { M as METHOD_TEXT };
