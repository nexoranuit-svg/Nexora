import { useState } from 'react';
import { useI18n } from '../i18n';
import { MR_LANGS } from '../i18n/languages';
import { langInfo } from '../i18n';
import { LangList } from './LangPicker';

/** Shown once, after the door: confirms the language detected from the browser preferences. */
export function LangWelcome({ onClose }: { onClose: () => void }) {
  const { t, info, setLang, mauritania } = useI18n();
  const [choose, setChoose] = useState(false);
  return (
    <div className="modal-back" role="dialog" aria-modal="true" aria-labelledby="lw-title">
      <div className="modal panel lang-welcome">
        <img src={`${import.meta.env.BASE_URL}guide/guide-avatar.webp`} alt="" width={84} height={84} className="lw-guide" />
        <h2 id="lw-title" className="gold-title">{t('welcome.title')}</h2>
        <p>{t('welcome.text')}</p>
        <p className="lw-detected">
          <span className="muted">{t('welcome.detected')} :</span> <b lang={info.code} dir={info.dir}>{info.native}</b>
        </p>
        {mauritania && !choose && (
          <div className="lw-mr">
            <p className="muted small">{t('welcome.mr')}</p>
            <div className="chips">
              {MR_LANGS.map((c) => {
                const l = langInfo(c);
                return (
                  <button key={c} className={`chip${info.code === c ? ' on' : ''}`} lang={c} dir={l.dir} onClick={() => setLang(c)}>{l.native}</button>
                );
              })}
            </div>
          </div>
        )}
        {choose && <LangList autoFocus onPick={(c) => { setLang(c); setChoose(false); }} />}
        <div className="row-btns">
          <button className="btn-gold" onClick={onClose} autoFocus>{t('welcome.start')}</button>
          {!choose && <button className="btn-ghost" onClick={() => setChoose(true)}>{t('welcome.other')}</button>}
        </div>
      </div>
    </div>
  );
}
