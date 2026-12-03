import type { Era, Exhibit } from './data/types';
import { ICONS } from './icons';
import { useLang } from './lib/lang';
import { exhibitHref } from './lib/router';
import { THEME } from './data/themes';
import { BadgeCheck, Hourglass, Sparkles } from 'lucide-react';

export function EraBadge({ era }: { era: Era }) {
  const { t } = useLang();
  const Icon = era === 'future' ? Sparkles : era === 'present' ? Hourglass : BadgeCheck;
  const label = era === 'future' ? t('eraFuture') : era === 'present' ? t('eraPresent') : t('eraPast');
  return <span className={`badge badge-${era}`}><Icon aria-hidden size={14} strokeWidth={2} />{label}</span>;
}

/** Text-only card: no image is downloaded for the lists. */
export function Card({ e }: { e: Exhibit }) {
  const { lang } = useLang();
  const Icon = ICONS[e.icon];
  return (
    <li className={`card card-${e.era}`}>
      <a href={exhibitHref(e.id)}>
        <span className="card-top">
          <span className="card-ico" aria-hidden>{Icon && <Icon size={22} strokeWidth={1.75} />}</span>
          <span className="card-year">{e.year}</span>
        </span>
        <span className="card-title">{e.title[lang]}</span>
        <span className="card-sum">{e.why[lang]}</span>
        <span className="card-meta"><EraBadge era={e.era} /><span className="card-theme">{THEME[e.theme].name[lang]}</span></span>
      </a>
    </li>
  );
}
