import { useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import type { Key } from '../i18n';
import { href, type Route } from '../router';
import { audio } from '../audio/museumAudio';
import { usePersisted } from '../store';
import { DEFAULT_SOUND, type SoundPrefs } from '../audio/museumAudio';
import { Icon } from './icons';
import { LangPicker } from './LangPicker';
import { randomWork } from '../data';

const MAIN: [Key, string, string][] = [
  ['nav.home', 'home', 'door'],
  ['nav.explore', 'map', 'map'],
  ['nav.years', 'years', 'clock'],
  ['nav.rooms', 'rooms', 'column'],
  ['nav.inventions', 'inventions', 'bulb'],
  ['nav.timeline', 'timeline', 'right'],
  ['nav.guide', 'guide', 'chat'],
  ['nav.about', 'about', 'info'],
];
export const MORE: [Key, string, string][] = [
  ['nav.quiz', 'quiz', 'quiz'],
  ['nav.favorites', 'visitor', 'star'],
  ['nav.guestbook', 'guestbook', 'pen'],
  ['nav.propose', 'propose', 'bulb'],
  ['nav.immersive', '3d', 'cube'],
  ['settings', 'settings', 'gear'],
];

export function Header({ route }: { route: Route }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [snd, setSnd] = usePersisted<SoundPrefs>('sound', DEFAULT_SOUND);
  useEffect(() => setOpen(false), [route.page, route.arg]);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  const active = (p: string) =>
    route.page === p || (p === 'years' && route.page === 'year') || (p === 'rooms' && route.page === 'room') || (p === 'inventions' && route.page === 'work');

  const toggleSound = () => {
    audio.unlock();
    const muted = !snd.muted;
    audio.setPrefs({ muted });
    setSnd({ ...snd, muted });
    if (!muted && !audio.musicOn) audio.startMusic();
  };

  return (
    <header className="h-header">
      <a className="h-brand" href="#/" aria-label={`${t('brand')} — ${t('nav.home')}`}>
        <span className="h-brand-mark" aria-hidden="true">H</span>
        <span className="h-brand-text"><b>HUMANITY 2046</b><small>{t('tagline')}</small></span>
      </a>
      <nav className={`h-nav${open ? ' open' : ''}`} aria-label={t('menu')} id="h-nav">
        <ul>
          {MAIN.map(([k, p, ic]) => (
            <li key={p}><a href={href(p)} aria-current={active(p) ? 'page' : undefined}><Icon name={ic} size={16} className="only-mobile" />{t(k)}</a></li>
          ))}
        </ul>
        <ul className="h-more">
          {MORE.map(([k, p, ic]) => (
            <li key={p}><a href={href(p)} aria-current={active(p) ? 'page' : undefined}><Icon name={ic} size={16} />{t(k)}</a></li>
          ))}
          <li><a href={href('work', randomWork().id)}><Icon name="dice" size={16} />{t('nav.random')}</a></li>
        </ul>
      </nav>
      <div className="h-tools">
        <a className="icon-btn hide-sm" href={href('inventions')} aria-label={t('col.search')} title={t('col.search')}><Icon name="search" size={18} /></a>
        <button className="icon-btn" onClick={toggleSound} aria-pressed={!snd.muted} aria-label={snd.muted ? t('snd.on') : t('snd.off')} title={snd.muted ? t('snd.on') : t('snd.off')}>
          <Icon name={snd.muted ? 'mute' : 'sound'} size={18} />
        </button>
        <LangPicker />
        <button className="icon-btn h-burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="h-nav" aria-label={t('menu')}>
          <Icon name={open ? 'close' : 'menu'} size={20} />
        </button>
      </div>
    </header>
  );
}
