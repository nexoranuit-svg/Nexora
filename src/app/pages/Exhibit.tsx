import { lazy, Suspense, useEffect } from 'react';
import { IconAlertTriangle, IconArrowLeft, IconArrowRight, IconBook, IconExternalLink, IconLink } from '@tabler/icons-react';
import { ExhibitArt } from '../art/ExhibitArt';
import { BY_ID, SORTED } from '../data/exhibits';
import { LINKS, STRANDS_OF } from '../data/thread';
import { FUTURES_OF } from '../data/futures';
import type { Source } from '../data/types';
import { ICONS } from '../icons';
import { useLang } from '../lib/lang';
import { exhibitHref, exploreHref } from '../lib/router';
import { EraBadge, StrandTag } from '../ui';

const TwoFutures = lazy(() => import('../components/TwoFutures'));

/** One entry: era band, the questions, the human question, its place on the thread, and numbered references. */
export default function Exhibit({ id }: { id: string }) {
  const { lang, t } = useLang();
  const e = BY_ID[id];
  const future = e.era === 'future';

  useEffect(() => {
    document.title = `${e.title[lang]} — HUMANITY 2046`;
    return () => { document.title = 'HUMANITY 2046'; };
  }, [e, lang]);

  const i = SORTED.findIndex((x) => x.id === id);
  const prev = SORTED[i - 1];
  const next = SORTED[i + 1];
  const Icon = ICONS[e.icon];
  const rtl = lang === 'ar';
  const Back = rtl ? IconArrowRight : IconArrowLeft;
  const Fwd = rtl ? IconArrowLeft : IconArrowRight;
  const [main, second] = STRANDS_OF[e.id];
  const links = LINKS.filter((l) => l.from === e.id || l.to === e.id);
  const neighbours = SORTED.filter((x) => x.id !== e.id && STRANDS_OF[x.id][0] === main);
  const near = [...neighbours.filter((x) => x.year <= e.year).slice(-2), ...neighbours.filter((x) => x.year > e.year).slice(0, 2)];

  const sections: { k: string; title: string; body: string }[] = [
    { k: 'what', title: future ? t('qWhatFuture') : t('qWhat'), body: e.what[lang] },
    { k: 'how', title: t('qHow'), body: e.how[lang] },
    ...(e.basis ? [{ k: 'basis', title: t('qBasis'), body: e.basis[lang] }] : []),
    { k: 'why', title: t('qWhy'), body: e.why[lang] },
    { k: 'impact', title: future ? t('qImpactFuture') : t('qImpact'), body: e.impact[lang] },
    { k: 'limits', title: t('qLimits'), body: e.limits[lang] },
  ];

  return (
    <article className={`exhibit ex-${e.era}`} aria-labelledby="ex-title">
      <header className="ex-band">
        <div className="wrap ex-band-in">
          <div className="ex-intro">
            <p><a className="link light" href={exploreHref()}><Back aria-hidden size={16} stroke={1.75} />{t('back')}</a></p>
            <p className="ex-year" aria-hidden="true">{e.year}</p>
            <p className="ex-meta"><EraBadge era={e.era} long /><StrandTag id={main} />{second && <StrandTag id={second} second />}</p>
            <h1 id="ex-title">{e.title[lang]}</h1>
            <p className="ex-date">{Icon && <Icon aria-hidden size={20} stroke={1.5} />}<span><b>{e.date[lang]}</b> · {e.by[lang]}</span></p>
          </div>
          <figure className="plate">
            <ExhibitArt art={e.art} era={e.era} label={t('artAlt', { t: e.title[lang] })} />
          </figure>
        </div>
      </header>

      <div className="wrap ex-body">
        {future && (
          <p className="scenario" role="note">
            <IconAlertTriangle aria-hidden size={22} stroke={1.75} />
            <span>{t('scenarioBanner')}{e.maturity && <><br /><b>{t('maturity', { n: e.maturity })}</b> <span className="mat" aria-hidden="true">{[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= e.maturity! ? 'on' : ''} />)}</span></>}</span>
          </p>
        )}

        <div className="ex-cols">
          <div className="ex-text">
            {sections.map((s, n) => (
              <section key={s.k} className={`q q-${s.k}`} aria-labelledby={`q-${s.k}`}>
                <h2 id={`q-${s.k}`}><span className="q-n" aria-hidden="true">{String(n + 1).padStart(2, '0')}</span>{s.title}</h2>
                <p>{s.body}</p>
              </section>
            ))}
            <blockquote className="hq-box">
              <p className="hq-label">{t('humanQ')}</p>
              <p className="hq">{e.question[lang]}</p>
            </blockquote>
          </div>

          <aside className="ex-side" aria-labelledby="ot-h">
            <h2 id="ot-h" className="side-h">{t('exOnThread')}</h2>
            <p className="side-strands"><StrandTag id={main} />{second && <StrandTag id={second} second />}</p>
            {links.length > 0 && (
              <>
                <h3 className="side-sub"><IconLink aria-hidden size={16} stroke={1.75} />{t('threadLinks')}</h3>
                <ul className="side-links">
                  {links.map((l) => {
                    const o = BY_ID[l.from === e.id ? l.to : l.from];
                    return <li key={l.from + l.to}><a href={exhibitHref(o.id)}>{o.year} · {o.title[lang]}</a><span>{l.label[lang]}</span></li>;
                  })}
                </ul>
              </>
            )}
            {near.length > 0 && (
              <>
                <h3 className="side-sub">{t('exSameStrand')}</h3>
                <ul className="side-near">
                  {near.map((x) => <li key={x.id} className={x.era}><a href={exhibitHref(x.id)}><span>{x.year}</span>{x.title[lang]}</a></li>)}
                </ul>
              </>
            )}
            <p><a className="link" href={exploreHref({ strand: main, view: 'thread' })}>{t('threadTitle')}<Fwd aria-hidden size={16} stroke={1.75} /></a></p>
          </aside>
        </div>

        {FUTURES_OF[e.id] && (
          <Suspense fallback={<p role="status">{t('loading')}</p>}>
            <TwoFutures id={e.id} />
          </Suspense>
        )}

        <section className="sources" aria-labelledby="src-h">
          <h2 id="src-h"><IconBook aria-hidden size={22} stroke={1.5} />{t('qSources')}</h2>
          {future && <p className="muted">{t('legendFuture')}</p>}
          <ol>{e.sources.map((s, n) => <SourceItem key={s.url} s={s} n={n + 1} />)}</ol>
          {lang !== 'en' && <p className="muted small">{t('srcLangNote')}</p>}
        </section>

        <nav className="prevnext" aria-label={t('navExplore')}>
          {prev ? <a href={exhibitHref(prev.id)} rel="prev"><Back aria-hidden size={20} stroke={1.75} /><span><small>{t('prevWork')}</small>{prev.year} · {prev.title[lang]}</span></a> : <span />}
          {next ? <a href={exhibitHref(next.id)} rel="next"><span><small>{t('nextWork')}</small>{next.year} · {next.title[lang]}</span><Fwd aria-hidden size={20} stroke={1.75} /></a> : <span />}
        </nav>
      </div>
    </article>
  );
}

function SourceItem({ s, n }: { s: Source; n: number }) {
  const { t } = useLang();
  const kind = s.kind === 'paper' ? t('kindPaper') : s.kind === 'institution' ? t('kindInstitution') : t('kindSecondary');
  return (
    <li className="src">
      <span className="src-n" aria-hidden="true">{n}</span>
      <div>
        <a href={s.url} target="_blank" rel="noopener noreferrer" lang="en" dir="ltr">
          {s.title} <IconExternalLink aria-hidden size={15} stroke={1.75} /><span className="sr"> {t('opensNew')}</span>
        </a>
        <dl>
          <div><dt>{t('srcAuthor')}</dt><dd lang={s.author ? 'en' : undefined} dir={s.author ? 'ltr' : undefined}>{s.author ?? t('srcNoAuthor')}</dd></div>
          <div><dt>{t('srcPublisher')}</dt><dd lang="en" dir="ltr">{s.publisher}</dd></div>
          <div><dt>{t('srcYear')}</dt><dd>{s.year}</dd></div>
          <div><dt>{t('srcType')}</dt><dd><span className={`kind kind-${s.kind}`}>{kind}</span></dd></div>
        </dl>
      </div>
    </li>
  );
}
