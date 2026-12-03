import { useI18n } from '../i18n';
import { href } from '../router';
import { roomById, textOf, eraOf, type Work } from '../data';
import { WorkArt } from '../art/WorkArt';
import { useFavorites, useHistory } from '../visits';
import { Icon } from './icons';

export function EraBadge({ work, long }: { work: Work; long?: boolean }) {
  const { t } = useI18n();
  const era = eraOf(work.year);
  if (work.fiction) return <span className="badge fiction">{long ? t('badge.fiction') : t('era.future')}</span>;
  if (era === 'present') return <span className="badge present">{long ? t('badge.present') : t('era.present')}</span>;
  return <span className="badge past">{long ? t('badge.history') : t('era.past')}</span>;
}

export function WorkCard({ work, compact }: { work: Work; compact?: boolean }) {
  const { content, t } = useI18n();
  const x = textOf(work, content);
  const room = roomById(work.room)!;
  const { has } = useFavorites();
  const { seen } = useHistory();
  return (
    <a className={`work-card era-${eraOf(work.year)}${compact ? ' compact' : ''}`} href={href('work', work.id)} style={{ ['--hue' as string]: room.hue }}
      lang={x.langOf('name')}>
      <div className="wc-frame">
        <WorkArt work={work} alt={x.alt} className="wc-art" />
        <span className="wc-year">{work.year}</span>
        {has(work.id) && <span className="wc-fav" aria-label={t('nav.favorites')}><Icon name="star" size={14} /></span>}
        {seen(work.id) && <span className="wc-seen">{t('w.seen')}</span>}
      </div>
      <div className="wc-body">
        <EraBadge work={work} />
        <h3>{x.name}</h3>
        {!compact && <p className="wc-cat">{x.category}</p>}
      </div>
    </a>
  );
}
