import { useCallback, useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import { audio } from '../audio/museumAudio';
import { usePrefs } from '../store';

/**
 * The monumental entrance. Nothing moves and no sound plays before the visitor clicks.
 * Steps: 1 lights · 2 locks · 3 mechanisms · 4 bolts · 5 opening · 6 golden light ·
 *        7 particles · 8 camera push · 9 time travel · 10 museum reveal · 11 done.
 */
const TIMELINE: [step: number, at: number][] = [
  [1, 0], [2, 700], [3, 1400], [4, 2400], [5, 3700], [6, 4300], [7, 4600], [8, 5000], [9, 5700], [10, 8300], [11, 9300],
];
const REDUCED: [number, number][] = [[1, 0], [5, 300], [10, 900], [11, 1500]];

export function DoorIntro({ onDone }: { onDone: () => void }) {
  const { t } = useI18n();
  const [prefs] = usePrefs();
  const [step, setStep] = useState(0);
  const [year, setYear] = useState(2006);
  const timers = useRef<number[]>([]);
  const done = useRef(false);

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    timers.current.forEach(clearTimeout);
    audio.startMusic();
    onDone();
  }, [onDone]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape' && step > 0) finish(); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [step, finish]);

  const at = (ms: number, f: () => void) => timers.current.push(window.setTimeout(f, ms));

  const open = () => {
    if (step) return;
    audio.unlock(); // sound only starts now, after the click
    const reduced = prefs.reduceMotion;
    (reduced ? REDUCED : TIMELINE).forEach(([s, ms]) => at(ms, () => setStep(s)));
    if (reduced) {
      at(0, () => audio.lightsOn());
      at(300, () => audio.creak(1.2));
      at(1500, finish);
      return;
    }
    at(0, () => audio.lightsOn());
    at(700, () => audio.lock(0));
    at(1000, () => audio.lock(1));
    at(1400, () => audio.mechanism(9));
    [2400, 2700, 3000, 3300].forEach((ms) => at(ms, () => audio.bolt()));
    at(3700, () => { audio.creak(2.6); audio.rumble(2.4); });
    at(5700, () => audio.travel(2.6));
    for (let i = 0; i <= 40; i++) at(5700 + i * 60, () => setYear(2006 + i));
    at(9300, finish);
  };

  const label = step >= 9 ? t('door.step6') : step >= 5 ? t('door.step5') : step >= 4 ? t('door.step4') : step >= 3 ? t('door.step3') : step >= 2 ? t('door.step2') : step >= 1 ? t('door.step1') : '';

  return (
    <div className={`door-intro${prefs.reduceMotion ? ' reduced' : ''}`} data-step={step} role="dialog" aria-modal="true" aria-labelledby="door-title">
      <div className="door-sky" aria-hidden="true" />
      <div className="door-hall" aria-hidden="true">
        <div className="door-col left" /><div className="door-col right" />
      </div>
      <div className="door-stage" aria-hidden="true">
        <div className="door-arch">
          <div className="door-glow" />
          <div className="door-leaf l">
            <div className="leaf-panel" /><div className="leaf-panel" />
            <span className="bolt b1" /><span className="bolt b2" />
          </div>
          <div className="door-leaf r">
            <div className="leaf-panel" /><div className="leaf-panel" />
            <span className="bolt b3" /><span className="bolt b4" />
          </div>
          <svg className="door-lock" viewBox="-60 -60 120 120">
            <circle r="56" fill="url(#lockg)" stroke="#f3d48c" strokeWidth="2" />
            <g className="gear g1">{gear(34, 12)}</g>
            <g className="gear g2" transform="translate(0 0)">{gear(20, 8)}</g>
            <circle r="7" fill="#0b1020" stroke="#f3d48c" />
            <rect className="keyhole" x="-3" y="2" width="6" height="14" rx="2" fill="#0b1020" />
            <defs>
              <radialGradient id="lockg"><stop offset="0" stopColor="#3b2a10" /><stop offset="1" stopColor="#120c04" /></radialGradient>
            </defs>
          </svg>
        </div>
        <div className="door-light" />
      </div>
      {step >= 9 && step < 11 && (
        <div className="door-travel" aria-hidden="true">
          <div className="warp" />
          <div className="year-count">{year}</div>
        </div>
      )}

      {step === 0 ? (
        <div className="door-text">
          <p className="door-kicker">HUMANITY 2046</p>
          <h1 id="door-title">{t('door.title')}</h1>
          <p className="door-sub">{t('door.sub')}</p>
          <button className="btn-gold big door-btn" onClick={open} autoFocus>
            {t('door.open')}
          </button>
          <p className="door-note">{t('door.sound')}</p>
        </div>
      ) : (
        <p className="door-step" aria-live="polite">{label}</p>
      )}
      <button className="door-skip" onClick={finish}>{t('door.skip')}</button>
    </div>
  );
}

function gear(r: number, teeth: number) {
  const pts: string[] = [];
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2;
    const rr = i % 2 ? r : r + 6;
    pts.push(`${(rr * Math.cos(a)).toFixed(1)},${(rr * Math.sin(a)).toFixed(1)}`);
  }
  return <polygon points={pts.join(' ')} fill="none" stroke="#e2b453" strokeWidth="2" />;
}
