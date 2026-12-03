import { useId, useState } from 'react';
import { IconArrowRight, IconArrowsSplit2, IconMessageCircleQuestion } from '@tabler/icons-react';
import { BY_ID } from '../data/exhibits';
import { FUTURES, FUTURES_OF } from '../data/futures';
import { useLang } from '../lib/lang';
import { exhibitHref } from '../lib/router';

/*
 * TWO FUTURES — ONE HUMANITY. For a few scenarios, two hypothetical paths from the same crossroads.
 * Always labelled as a hypothesis; each path only develops what the scenario's own text already says.
 * With `pick`, the visitor can also switch scenario (home page).
 */
export default function TwoFutures({ id, pick = false, headingLevel = 2 }: { id: string; pick?: boolean; headingLevel?: 2 | 3 }) {
  const { lang, t } = useLang();
  const uid = useId();
  const [cur, setCur] = useState(id);
  const [path, setPath] = useState<'bright' | 'hard'>('bright');
  const f = FUTURES_OF[cur];
  if (!f) return null;
  const e = BY_ID[f.id];
  const p = f[path];
  const H = `h${headingLevel}` as 'h2';
  const Sub = `h${headingLevel + 1}` as 'h3';

  return (
    <section className="futures" aria-labelledby={`${uid}-h`}>
      <H id={`${uid}-h`} className="futures-h"><IconArrowsSplit2 aria-hidden size={24} stroke={1.5} />{t('futuresTitle')}</H>
      <p className="futures-banner" role="note">{t('futuresBanner')}</p>
      {pick && (
        <div className="futures-pick" role="group" aria-label={t('futuresScenario')}>
          {FUTURES.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === cur} onClick={() => { setCur(x.id); setPath('bright'); }}>
              <span>{BY_ID[x.id].year}</span>{BY_ID[x.id].title[lang]}
            </button>
          ))}
        </div>
      )}
      <div className="futures-grid">
        <div className="fork-col">
          <p className="fork-label">{t('futuresFork')} · {e.year}</p>
          <p className="fork-q">{f.fork[lang]}</p>
          <svg viewBox="0 0 160 120" className={`fork ${path}`} aria-hidden="true">
            <path d="M80 118 V70" className="trunk" />
            <path d="M80 70 C80 40 30 44 22 8" className="br bright" />
            <path d="M80 70 C80 40 130 44 138 8" className="br hard" />
            <circle cx="80" cy="70" r="5" className="knot" />
            <circle cx="22" cy="8" r="5" className="end bright" />
            <circle cx="138" cy="8" r="5" className="end hard" />
          </svg>
          <fieldset className="futures-radios">
            <legend className="sr">{t('futuresPick')}</legend>
            {(['bright', 'hard'] as const).map((k) => (
              <label key={k} className={`fr-opt ${k}`}>
                <input type="radio" name={`${uid}-path`} value={k} checked={path === k} onChange={() => setPath(k)} />
                <span>{k === 'bright' ? t('futuresBright') : t('futuresHard')}</span>
              </label>
            ))}
          </fieldset>
        </div>
        <div className={`path-card ${path}`} aria-live="polite">
          <p className="path-kind">{path === 'bright' ? t('futuresBright') : t('futuresHard')} — {t('hypothesis')}</p>
          <Sub className="path-title">{p.title[lang]}</Sub>
          <p>{p.text[lang]}</p>
          <p className="path-q"><IconMessageCircleQuestion aria-hidden size={20} stroke={1.5} />{f.question[lang]}</p>
          {pick && <a className="link strong" href={exhibitHref(f.id)}>{e.title[lang]}<IconArrowRight aria-hidden size={16} stroke={1.75} className="flip" /></a>}
        </div>
      </div>
    </section>
  );
}
