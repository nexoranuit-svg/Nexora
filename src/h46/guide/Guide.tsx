import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import type { Key } from '../i18n';
import { ROOMS, t3, workById, textOf } from '../data';
import { href } from '../router';
import { Icon } from '../ui/icons';
import { useGuide } from './GuideContext';
import { speechSupported } from './speech';

const BASE = import.meta.env.BASE_URL;
const QUICK: Key[] = ['g.q.what', 'g.q.why', 'g.q.who', 'g.q.how', 'g.q.impact', 'g.q.limits', 'g.q.next'];

/** The Guide's portrait with its expressive states (CSS animations per state). */
export function GuideAvatar({ size = 'sm' }: { size?: 'sm' | 'lg' }) {
  const { state } = useGuide();
  const { t } = useI18n();
  return (
    <div className={`guide-avatar ${size} st-${state}`} title={t(`g.state.${state}` as Key)}>
      <img src={`${BASE}guide/${size === 'lg' ? 'guide-portrait' : 'guide-avatar'}.webp`} alt={t('g.name')} draggable={false} />
      <span className="guide-state-dot" aria-hidden="true" />
      {state === 'thinking' && <span className="guide-bubble dots" aria-hidden="true"><i /><i /><i /></span>}
      {state === 'surprised' && <span className="guide-bubble" aria-hidden="true">!</span>}
      {state === 'pointing' && <span className="guide-point" aria-hidden="true">➜</span>}
      {state === 'speaking' && <span className="guide-waves" aria-hidden="true"><i /><i /><i /></span>}
    </div>
  );
}

/** Floating Guide: can be hidden, recalled, moved to the other side. Never blocks the page. */
export function Guide() {
  const g = useGuide();
  const { t, content } = useI18n();
  const [q, setQ] = useState('');
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' });
  }, [g.messages.length, g.open]);

  if (!g.visible) {
    return (
      <button className={`guide-recall ${g.side}`} onClick={() => { g.setVisible(true); g.setOpen(true); }} aria-label={t('g.call')}>
        <img src={`${BASE}guide/guide-avatar.webp`} alt="" /><span>{t('g.call')}</span>
      </button>
    );
  }

  const send = (text: string) => { g.ask(text); setQ(''); };
  const tour = g.tour;

  return (
    <aside className={`guide ${g.side}${g.open ? ' open' : ''}`} aria-label={t('g.name')}>
      {g.open && (
        <div className="guide-panel panel" role="dialog" aria-label={t('g.name')}>
          <header className="guide-head">
            <GuideAvatar />
            <div className="guide-title">
              <b>{t('g.name')}</b>
              <span className="muted small">{t(`g.state.${g.state}` as Key)} · {t(g.mode === 'voice' ? 'g.voice' : g.mode === 'text' ? 'g.text' : 'g.role')}</span>
            </div>
            <button className="icon-btn" onClick={g.toggleSide} aria-label={t('g.move')} title={t('g.move')}><Icon name="swap" size={18} /></button>
            <button className="icon-btn" onClick={() => g.setVisible(false)} aria-label={t('g.hide')} title={t('g.hide')}><Icon name="eye" size={18} /></button>
            <button className="icon-btn" onClick={() => g.setOpen(false)} aria-label={t('close')} title={t('close')}><Icon name="close" size={18} /></button>
          </header>

          {g.mode === 'choose' ? (
            <div className="guide-choose">
              <p className="guide-hello">{t('g.hello')}</p>
              <p><b>{t('g.choose')}</b></p>
              <button className="mode-card" onClick={() => g.setMode('voice')} disabled={!speechSupported}>
                <Icon name="voice" /><span><b>{t('g.voice')}</b><small>{speechSupported ? t('g.voiceDesc') : t('g.noVoice')}</small></span>
              </button>
              <button className="mode-card" onClick={() => g.setMode('text')}>
                <Icon name="chat" /><span><b>{t('g.text')}</b><small>{t('g.textDesc')}</small></span>
              </button>
            </div>
          ) : (
            <>
              {g.voiceNote && g.mode === 'voice' && <p className="guide-note small">{g.voiceNote}</p>}
              <div className="guide-log" ref={logRef} aria-live="polite">
                {g.messages.length === 0 && <p className="msg from-guide">{t('g.hello')} {t('g.proposeRooms')}</p>}
                {g.messages.map((m) => {
                  const w = m.work ? workById(m.work) : undefined;
                  return (
                    <div key={m.id} className={`msg from-${m.from}`}>
                      <p>{m.text}</p>
                      {w && m.from === 'guide' && (
                        <a className="msg-link" href={href('work', w.id)}>{t('g.openWork')} : {textOf(w, content).name} →</a>
                      )}
                    </div>
                  );
                })}
              </div>

              {tour ? (
                <div className="tour-bar">
                  <span className="small muted">{t('w.step', { i: tour.i + 1, n: tour.steps.length })}</span>
                  <div className="tour-btns">
                    {tour.paused || (!tour.playing && g.mode === 'text')
                      ? <button className="icon-btn" onClick={g.resume} aria-label={g.mode === 'text' ? t('g.nextStep') : t('g.resume')} title={t('g.resume')}><Icon name="play" size={18} /></button>
                      : <button className="icon-btn" onClick={g.pause} aria-label={t('g.pause')} title={t('g.pause')}><Icon name="pause" size={18} /></button>}
                    <button className="icon-btn" onClick={g.stop} aria-label={t('g.stop')} title={t('g.stop')}><Icon name="stop" size={18} /></button>
                    <button className="icon-btn" onClick={g.repeat} aria-label={t('g.repeat')} title={t('g.repeat')}><Icon name="repeat" size={18} /></button>
                    <button className="icon-btn" onClick={g.nextStep} aria-label={t('g.nextStep')} title={t('g.nextStep')}><Icon name="right" size={18} /></button>
                    <button className="btn-ghost small" onClick={g.quit}>{t('g.quit')}</button>
                  </div>
                  {g.mode === 'voice' && (
                    <label className="small rate">{t('g.speed')}
                      <input type="range" min={0.7} max={1.4} step={0.1} value={g.rate} onChange={(e) => g.setRate(Number(e.target.value))} />
                    </label>
                  )}
                </div>
              ) : (
                <div className="tour-start">
                  <button className="chip gold" onClick={() => g.startTour(g.current ? 'work' : 'museum', g.current?.id)}>
                    <Icon name="play" size={14} /> {t('g.start')}
                  </button>
                  {ROOMS.map((r) => (
                    <button key={r.id} className="chip" onClick={() => g.startTour('room', r.id)} style={{ ['--hue' as string]: r.hue }}>
                      {r.n}. {t3(r.name, content).replace(/^(Salle (de la |de l’|des |du )?|Hall of (the )?|قاعة )/, '')}
                    </button>
                  ))}
                </div>
              )}

              <div className="quick-q">
                {QUICK.map((k) => <button key={k} className="chip small" onClick={() => send(t(k))}>{t(k)}</button>)}
              </div>
              <form className="guide-input" onSubmit={(e) => { e.preventDefault(); send(q); }}>
                <input value={q} onChange={(e) => setQ(e.target.value)} onFocus={() => g.setListening(true)} onBlur={() => g.setListening(false)}
                  placeholder={t('g.input')} aria-label={t('g.input')} />
                <button className="icon-btn gold" type="submit" aria-label={t('g.send')}><Icon name="send" size={18} /></button>
              </form>
              <p className="tiny muted">{t('g.local')}</p>
              <button className="btn-link small" onClick={() => g.setMode(g.mode === 'voice' ? 'text' : 'voice')}>
                {g.mode === 'voice' ? t('g.text') : t('g.voice')}
              </button>
            </>
          )}
        </div>
      )}
      <button className="guide-fab" onClick={() => g.setOpen(!g.open)} aria-expanded={g.open} aria-label={g.open ? t('close') : t('g.call')}>
        <GuideAvatar />
        {!g.open && <span className="guide-fab-label">{t('g.name')}</span>}
      </button>
    </aside>
  );
}
