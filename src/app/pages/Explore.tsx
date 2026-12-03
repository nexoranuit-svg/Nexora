import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { SORTED } from '../data/exhibits';
import { THEMES } from '../data/themes';
import type { Exhibit, Lang } from '../data/types';
import { fold } from '../i18n';
import { useLang } from '../lib/lang';
import { exploreHref } from '../lib/router';
import { Card } from '../ui';

const ERAS = ['past', 'present', 'future'] as const;

function haystack(e: Exhibit, lang: Lang) {
  // search in the current language first, plus titles in all languages and the year
  return fold([e.title.fr, e.title.ar, e.title.en, e.year, e.by[lang], e.what[lang], e.how[lang], e.why[lang], e.date[lang]].join(' '));
}

export default function Explore({ q, era, theme }: { q: string; era: string; theme: string }) {
  const { lang, t } = useLang();
  const [text, setText] = useState(q);
  useEffect(() => setText(q), [q]);

  // keep the URL in sync (shareable searches) without adding history entries on each key press
  useEffect(() => {
    const id = setTimeout(() => {
      const h = exploreHref({ q: text.trim(), era, theme });
      if (location.hash !== h) history.replaceState(null, '', h);
    }, 300);
    return () => clearTimeout(id);
  }, [text, era, theme]);

  const index = useMemo(() => SORTED.map((e) => [e, haystack(e, lang)] as const), [lang]);
  const words = fold(text).split(/\s+/).filter(Boolean);
  const list = index
    .filter(([e, h]) => (!era || e.era === era) && (!theme || e.theme === theme) && words.every((w) => h.includes(w)))
    .map(([e]) => e);

  const eraLabel = { past: t('eraPast'), present: t('eraPresent'), future: t('eraFuture') };
  const any = text || era || theme;

  return (
    <section className="wrap page" aria-labelledby="ex-h">
      <h1 id="ex-h">{t('exploreTitle')}</h1>
      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="search">
          <span className="sr">{t('searchLabel')}</span>
          <Search aria-hidden size={18} />
          <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder={t('searchPh')} enterKeyHint="search" />
        </label>
        <fieldset>
          <legend>{t('filterEra')}</legend>
          <div className="chips">
            <a href={exploreHref({ q: text, theme })} aria-current={!era ? 'true' : undefined}>{t('all')}</a>
            {ERAS.map((x) => <a key={x} className={`chip-${x}`} href={exploreHref({ q: text, era: x, theme })} aria-current={era === x ? 'true' : undefined}>{eraLabel[x]}</a>)}
          </div>
        </fieldset>
        <fieldset>
          <legend>{t('filterTheme')}</legend>
          <div className="chips">
            <a href={exploreHref({ q: text, era })} aria-current={!theme ? 'true' : undefined}>{t('all')}</a>
            {THEMES.map((th) => <a key={th.id} href={exploreHref({ q: text, era, theme: th.id })} aria-current={theme === th.id ? 'true' : undefined}>{th.name[lang]}</a>)}
          </div>
        </fieldset>
      </form>
      <p className="results" role="status" aria-live="polite">
        {t('results', { n: list.length })}
        {any && <a className="link" href={exploreHref()} onClick={() => setText('')}><X aria-hidden size={14} />{t('reset')}</a>}
      </p>
      {list.length === 0
        ? <p className="empty">{t('noResults')}</p>
        : <ul className="cards">{list.map((e) => <Card key={e.id} e={e} />)}</ul>}
    </section>
  );
}
