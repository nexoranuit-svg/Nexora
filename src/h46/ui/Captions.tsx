import { useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import type { Key } from '../i18n';
import { usePrefs } from '../store';

/** Text captions for sound effects (accessibility for deaf / hard-of-hearing visitors). */
export function Captions() {
  const { t } = useI18n();
  const [prefs] = usePrefs();
  const [items, setItems] = useState<{ id: number; key: string }[]>([]);
  useEffect(() => {
    let n = 0;
    const on = (e: Event) => {
      const { key, ms } = (e as CustomEvent<{ key: string; ms: number }>).detail;
      const id = ++n;
      setItems((a) => [...a.filter((x) => x.key !== key), { id, key }].slice(-3));
      window.setTimeout(() => setItems((a) => a.filter((x) => x.id !== id)), Math.max(1400, ms));
    };
    window.addEventListener('h46-caption', on);
    return () => window.removeEventListener('h46-caption', on);
  }, []);
  if (!prefs.captions || !items.length) return null;
  return (
    <div className="h-captions" aria-live="polite">
      {items.map((c) => <span key={c.id}>{t(c.key as Key)}</span>)}
    </div>
  );
}
