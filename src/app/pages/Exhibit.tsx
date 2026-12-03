import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, MessageCircleQuestion, Sparkles } from 'lucide-react';
import { ExhibitArt } from '../art/ExhibitArt';
import { BY_ID, SORTED } from '../data/exhibits';
import { THEME } from '../data/themes';
import type { Source } from '../data/types';
import { ICONS } from '../icons';
import { useLang } from '../lib/lang';
import { exhibitHref, exploreHref } from '../lib/router';
import { EraBadge } from '../ui';

/** One exhibit: the six questions, the human question, and the sources. Loaded only when opened. */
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
  const Back = rtl ? ArrowRight : ArrowLeft;
  const Fwd = rtl ? ArrowLeft : ArrowRight;

  const sections: { k: string; title: string; body: string }[] = [
    { k: 'what', title: future ? t('qWhatFuture') : t('qWhat'), body: e.what[lang] },
    { k: 'how', title: t('qHow'), body: e.how[lang] },
    ...(e.basis ? [{ k: 'basis', title: t('qBasis'), body: e.basis[lang] }] : []),
    { k: 'why', title: t('qWhy'), body: e.why[lang] },
    { k: 'impact', title: future ? t('qImpactFuture') : t('qImpact'), body: e.impact[lang] },
    { k: 'limits', title: t('qLimits'), body: e.limits[lang] },
  ];

  return (
    <article className={`wrap page exhibit ex-${e.era}`} aria-labelledby="ex-title">
      <p><a className="link" href={exploreHref()}><Back aria-hidden size={16} />{t('back')}</a></p>

      <header className="ex-head">
        <div className="ex-intro">
          <p className="ex-meta"><EraBadge era={e.era} /><span>{THEME[e.theme].name[lang]}</span></p>
          <h1 id="ex-title">{Icon && <Icon aria-hidden size={30} strokeWidth={1.75} />}<span>{e.title[lang]}</span></h1>
          <p className="ex-date"><b>{e.date[lang]}</b> · {e.by[lang]}</p>
          {future && (
            <p className="scenario" role="note">
              <Sparkles aria-hidden size={18} />
              <span>{t('scenarioBanner')}{e.maturity && <><br /><b>{t('maturity', { n: e.maturity })}</b></>}</span>
            </p>
          )}
        </div>
        <figure className="art">
          <ExhibitArt art={e.art} era={e.era} label={t('artAlt', { t: e.title[lang] })} />
        </figure>
      </header>

      <div className="ex-body">
        {sections.map((s) => (
          <section key={s.k} className={`q q-${s.k}`} aria-labelledby={`q-${s.k}`}>
            <h2 id={`q-${s.k}`}>{s.title}</h2>
            <p>{s.body}</p>
          </section>
        ))}
        <aside className="hq-box" aria-labelledby="hq-h">
          <h2 id="hq-h"><MessageCircleQuestion aria-hidden size={20} />{t('humanQ')}</h2>
          <p className="hq big">{e.question[lang]}</p>
        </aside>
        <section className="sources" aria-labelledby="src-h">
          <h2 id="src-h"><BookOpen aria-hidden size={20} />{t('qSources')}</h2>
          {future && <p className="muted small">{t('legendFuture')}</p>}
          <ol>{e.sources.map((s) => <SourceItem key={s.url} s={s} />)}</ol>
          {lang !== 'en' && <p className="muted small">{t('srcLangNote')}</p>}
        </section>
      </div>

      <nav className="prevnext" aria-label={t('navExplore')}>
        {prev ? <a href={exhibitHref(prev.id)} rel="prev"><Back aria-hidden size={18} /><span><small>{t('prevWork')}</small>{prev.year} · {prev.title[lang]}</span></a> : <span />}
        {next ? <a href={exhibitHref(next.id)} rel="next"><span><small>{t('nextWork')}</small>{next.year} · {next.title[lang]}</span><Fwd aria-hidden size={18} /></a> : <span />}
      </nav>
    </article>
  );
}

function SourceItem({ s }: { s: Source }) {
  const { t } = useLang();
  const kind = s.kind === 'paper' ? t('kindPaper') : s.kind === 'institution' ? t('kindInstitution') : t('kindSecondary');
  return (
    <li className="src">
      <a href={s.url} target="_blank" rel="noopener noreferrer" lang="en" dir="ltr">
        {s.title} <ExternalLink aria-hidden size={14} /><span className="sr"> {t('opensNew')}</span>
      </a>
      <dl>
        <div><dt>{t('srcAuthor')}</dt><dd lang={s.author ? 'en' : undefined} dir={s.author ? 'ltr' : undefined}>{s.author ?? t('srcNoAuthor')}</dd></div>
        <div><dt>{t('srcPublisher')}</dt><dd lang="en" dir="ltr">{s.publisher}, {s.year}</dd></div>
      </dl>
      <span className={`kind kind-${s.kind}`}>{kind}</span>
    </li>
  );
}
