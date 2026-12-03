import { IconCalendarEvent, IconCircleCheck, IconCircleDotted } from '@tabler/icons-react';
import type { Era } from './data/types';
import { STRAND, type StrandId } from './data/thread';
import { ICONS } from './icons';
import { useLang } from './lib/lang';

/** Era identity: documented (petrol, solid) · 2026 (copper) · scenario (cobalt, dotted). Same icon family everywhere. */
export const ERA_ICON = { past: IconCircleCheck, present: IconCalendarEvent, future: IconCircleDotted } as const;

export function EraBadge({ era, long = false }: { era: Era; long?: boolean }) {
  const { t } = useLang();
  const Icon = ERA_ICON[era];
  const label = long
    ? era === 'future' ? t('scenarioLabel') : t('factLabel')
    : era === 'future' ? t('eraFuture') : era === 'present' ? t('eraPresent') : t('eraPast');
  return <span className={`badge badge-${era}`}><Icon aria-hidden size={15} stroke={1.75} />{label}</span>;
}

export function StrandTag({ id, second = false }: { id: StrandId; second?: boolean }) {
  const { lang } = useLang();
  const s = STRAND[id];
  const Icon = ICONS[s.icon];
  return <span className={`strand-tag s-${id}${second ? ' second' : ''}`}><Icon aria-hidden size={15} stroke={1.5} />{s.name[lang]}</span>;
}

/** The museum's mark: the 2006–2046 ring with its 2026 point — a miniature of the time portal. */
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="mark">
      <circle cx="16" cy="16" r="12" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="44 4 28" transform="rotate(-80 16 16)" />
      <circle cx="16" cy="16" r="2.4" fill="currentColor" />
      <circle cx="26.4" cy="22" r="2.6" className="mark-now" />
    </svg>
  );
}
