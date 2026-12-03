import { useEffect, useMemo, useRef, useState } from 'react';
import { useI18n, LANGUAGES, defaultLang, langInfo } from '../i18n';
import { MR_LANGS, type LangInfo } from '../i18n/languages';
import { norm } from '../data';
import { Icon } from './icons';

const statusKey = { complete: 'lang.complete', partial: 'lang.partial', fallback: 'lang.fallback' } as const;

/** Searchable list of every language, with native names and an honest translation status. */
export function LangList({ onPick, autoFocus }: { onPick: (code: string) => void; autoFocus?: boolean }) {
  const { t, lang } = useI18n();
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const n = norm(q.trim());
    // also match language names written in the current interface language ("japonais", "اليابانية"…)
    let dn: Intl.DisplayNames | undefined;
    try { dn = new Intl.DisplayNames([lang, 'fr', 'en'], { type: 'language' }); } catch { /* old browser */ }
    const local = (c: string) => { try { return dn?.of(c) ?? ''; } catch { return ''; } };
    const match = (l: LangInfo) => !n || norm(`${l.native} ${l.name} ${l.code} ${local(l.code)}`).includes(n);
    return LANGUAGES.filter(match);
  }, [q, lang]);
  const mr = list.filter((l) => MR_LANGS.includes(l.code));
  return (
    <div className="lang-list">
      <label className="search-field">
        <Icon name="search" size={18} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('lang.search')} aria-label={t('lang.search')} autoFocus={autoFocus} />
      </label>
      <p className="muted small">{t('lang.count', { n: LANGUAGES.length })} · {t('lang.machine')}</p>
      {!q && mr.length > 0 && (
        <>
          <h3 className="lang-group">{t('welcome.mr')}</h3>
          <ul className="lang-grid">{mr.map((l) => <LangItem key={'mr' + l.code} l={l} active={l.code === lang} onPick={onPick} />)}</ul>
          <h3 className="lang-group">{t('lang.label')} · A–Z</h3>
        </>
      )}
      {list.length === 0 && <p className="muted">{t('lang.none')}</p>}
      <ul className="lang-grid">{list.map((l) => <LangItem key={l.code} l={l} active={l.code === lang} onPick={onPick} />)}</ul>
      <button className="btn-ghost small" onClick={() => onPick(defaultLang)}>{t('lang.reset')}</button>
    </div>
  );

  function LangItem({ l, active, onPick }: { l: LangInfo; active: boolean; onPick: (c: string) => void }) {
    return (
      <li>
        <button className={`lang-item${active ? ' on' : ''}`} onClick={() => onPick(l.code)} lang={l.code} dir={l.dir} aria-pressed={active}>
          <span className="lang-native">{l.native}</span>
          <span className="lang-meta" lang="" dir="auto">{l.name} · <i className={`st ${l.status}`}>{t(statusKey[l.status])}</i></span>
        </button>
      </li>
    );
  }
}

/** Header button + popover. */
export function LangPicker() {
  const { info, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('pointerdown', close);
    window.addEventListener('keydown', esc);
    return () => { window.removeEventListener('pointerdown', close); window.removeEventListener('keydown', esc); };
  }, [open]);
  return (
    <div className="lang-picker" ref={ref}>
      <button className="icon-btn lang-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="dialog" aria-label={`${t('lang.label')} : ${info.native}`}>
        <Icon name="globe" size={18} /><span className="lang-cur">{info.native}</span>
      </button>
      {open && (
        <div className="lang-pop panel" role="dialog" aria-label={t('lang.label')}>
          <LangList autoFocus onPick={(c) => { setLang(c); setOpen(false); }} />
        </div>
      )}
    </div>
  );
}

/** Honest notice when the UI or the exhibit sheets are not (fully) in the chosen language. */
export function LangNotice() {
  const { info, t, uiLang, content } = useI18n();
  const msgs: string[] = [];
  if (info.status !== 'complete' || uiLang !== info.code) {
    msgs.push(t('lang.noticeUi', {
      lang: langInfo(uiLang).native, target: info.native,
      status: t(statusKey[info.status]).toLowerCase(),
    }));
  }
  if (content !== info.code) msgs.push(t('lang.noticeContent', { lang: langInfo(content).native }));
  if (!msgs.length) return null;
  return (
    <div className="lang-notice" role="note">
      <Icon name="info" size={16} />
      <span>{msgs.join(' ')}</span>
    </div>
  );
}
