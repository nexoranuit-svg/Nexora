import { useEffect, useRef, useState } from 'react';
import { IconArrowLeft, IconArrowRight, IconCircleCheck, IconExternalLink, IconPencil, IconSend } from '@tabler/icons-react';
import { FIELDS, LANGS } from '../i18n';
import type { UIKey } from '../i18n';
import { listApproved, submitIdea, type Idea } from '../lib/api';
import { useLang } from '../lib/lang';
import { check, P_LIMITS, parseDescription, toRow, type Problem, type Proposal, type ProposalLang } from '../lib/proposal';

const COOLDOWN_KEY = 'h46.lastIdea';
const COOLDOWN_MS = 60_000;
const CHECKS = ['chkDoc', 'chkSrc', 'chkHuman', 'chkDate', 'chkReal'] as const;
type Key = 'title' | 'year' | 'field' | 'short' | 'why' | 'impact' | 'source' | 'by' | 'name';
const STEPS: { title: UIKey; fields: Key[] }[] = [
  { title: 'sgS1', fields: ['title', 'year', 'field'] },
  { title: 'sgS2', fields: ['short', 'why', 'impact'] },
  { title: 'sgS3', fields: ['source', 'by'] },
  { title: 'sgS4', fields: ['name'] },
];
type Status = 'idle' | 'sending' | 'sent' | 'error' | 'wait';

export default function Suggest() {
  const { lang, t } = useLang();
  const [step, setStep] = useState(0);
  const [v, setV] = useState<Record<Key, string>>({ title: '', year: '', field: '', short: '', why: '', impact: '', source: '', by: '', name: '' });
  const [writing, setWriting] = useState<ProposalLang>(lang);
  const [ticks, setTicks] = useState<Record<string, boolean>>({});
  const [shown, setShown] = useState<Partial<Record<Key | 'checks', Problem | null>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const heading = useRef<HTMLHeadingElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const hp = useRef<HTMLInputElement>(null);

  useEffect(() => { document.title = `${t('sgTitle')} — HUMANITY 2046`; return () => { document.title = 'HUMANITY 2046'; }; }, [t]);
  useEffect(() => { if (moved.current) heading.current?.focus(); moved.current = true; }, [step, status === 'sent']);

  const probs = (keys: Key[]) => Object.fromEntries(keys.map((k) => [k, check(k, v[k])])) as Record<Key, Problem | null>;
  const set = (k: Key) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setV((x) => ({ ...x, [k]: ev.target.value }));
    if (shown[k]) setShown((s) => ({ ...s, [k]: check(k, ev.target.value) })); // live re-check once an error was shown
  };

  function validate(i: number): boolean {
    const p = probs(STEPS[i].fields);
    const missingChecks = i === 2 && !CHECKS.every((c) => ticks[c]);
    setShown((s) => ({ ...s, ...p, checks: missingChecks ? { key: 'required' } : null }));
    const bad = STEPS[i].fields.filter((k) => p[k]);
    if (bad.length || missingChecks) {
      requestAnimationFrame(() => {
        const first = bad[0] ? document.getElementById(`sg-${bad[0]}`) : document.getElementById('sg-checks');
        summary.current?.focus();
        first?.scrollIntoView({ block: 'center' });
      });
      return false;
    }
    return true;
  }

  const next = () => { if (validate(step)) setStep(step + 1); };
  const back = () => setStep(step - 1);

  async function send() {
    if (hp.current?.value) { setStatus('sent'); return; } // honeypot: only bots fill the hidden field
    for (let i = 0; i < STEPS.length; i++) if (!validate(i)) { setStep(i); return; }
    try {
      const last = Number(localStorage.getItem(COOLDOWN_KEY) ?? 0);
      if (Date.now() - last < COOLDOWN_MS) { setStatus('wait'); return; }
    } catch { /* storage blocked */ }
    setStatus('sending');
    const p: Proposal = { ...v, year: Number(v.year), lang: writing };
    try {
      await submitIdea(toRow(p));
      try { localStorage.setItem(COOLDOWN_KEY, String(Date.now())); } catch { /* ignore */ }
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  function restart() {
    setV({ title: '', year: '', field: '', short: '', why: '', impact: '', source: '', by: '', name: '' });
    setTicks({}); setShown({}); setStep(0); setStatus('idle');
  }

  const errText = (p: Problem | null | undefined) => !p ? '' : p.key === 'min' ? t('errMin', { n: p.n! }) : p.key === 'max' ? t('errMax', { n: p.n! }) : p.key === 'year' ? t('errYear') : p.key === 'url' ? t('errUrl') : t('errRequired');
  const stepErrors = [...STEPS[step].fields.filter((k) => shown[k]), ...(step === 2 && shown.checks ? ['checks' as const] : [])];
  const labelOf: Record<Key, UIKey> = { title: 'fTitle', year: 'fYear', field: 'fField', short: 'fShort', why: 'fWhy', impact: 'fImpact', source: 'fSource', by: 'fBy', name: 'fName' };

  function Field({ k, area = false, hint, ex, type = 'text', dir }: { k: Key; area?: boolean; hint?: UIKey; ex?: UIKey; type?: string; dir?: 'ltr' }) {
    const lim = (P_LIMITS as Record<string, readonly [number, number]>)[k];
    const err = shown[k];
    const ids = [hint && `sg-${k}-hint`, ex && `sg-${k}-ex`, err && `sg-${k}-err`].filter(Boolean).join(' ') || undefined;
    const common = {
      id: `sg-${k}`, name: k, value: v[k], onChange: set(k), 'aria-invalid': err ? true : undefined, 'aria-describedby': ids,
      maxLength: lim ? lim[1] + 20 : undefined, dir, autoComplete: k === 'name' ? 'given-name' : 'off',
    };
    return (
      <div className={`field${err ? ' bad' : ''}`}>
        <label htmlFor={`sg-${k}`}>{t(labelOf[k])}{k === 'name' && <small> ({t('fOptional')})</small>}</label>
        {hint && <p className="hint" id={`sg-${k}-hint`}>{t(hint)}</p>}
        {area ? <textarea rows={3} {...common} /> : <input type={type} inputMode={k === 'year' ? 'numeric' : undefined} {...common} />}
        <p className="field-foot">
          {err ? <span className="err" id={`sg-${k}-err`}>{errText(err)}</span> : <span />}
          {lim && lim[1] > 60 && <span className="count" aria-hidden="true">{v[k].trim().length}/{lim[1]}</span>}
        </p>
        {ex && <p className="example" id={`sg-${k}-ex`}><b>{t('sgExample')} :</b> {t(ex)}</p>}
      </div>
    );
  }

  return (
    <div className="wrap page suggest">
      <header className="page-head">
        <h1>{t('sgTitle')}</h1>
        <p className="section-lead">{t('sgIntro')}</p>
      </header>

      <div className="sg-grid">
        <div className="wizard">
          {status === 'sent' ? (
            <div className="sg-done" role="status">
              <IconCircleCheck aria-hidden size={40} stroke={1.5} />
              <h2 ref={heading} tabIndex={-1}>{t('fSent')}</h2>
              <p>{t('sgReviewNote')}</p>
              <button type="button" className="btn ghost" onClick={restart}>{t('sgAgain')}</button>
            </div>
          ) : (
            <form noValidate onSubmit={(ev) => { ev.preventDefault(); if (step < 3) next(); else send(); }}>
              <ol className="sg-progress" aria-label={t('sgStep', { n: step + 1, m: STEPS.length })}>
                {STEPS.map((s, i) => (
                  <li key={i} className={i < step ? 'done' : i === step ? 'cur' : ''} aria-current={i === step ? 'step' : undefined}>
                    <span className="sp-n">{i + 1}</span><span className="sp-t">{t(s.title)}</span>
                  </li>
                ))}
              </ol>
              <p className="sg-stepno">{t('sgStep', { n: step + 1, m: STEPS.length })}</p>
              <h2 ref={heading} tabIndex={-1} className="sg-h">{t(STEPS[step].title)}</h2>

              <div ref={summary} tabIndex={-1} className="sg-summary" role="alert">
                {stepErrors.length > 0 && <p>{t('errFix', { n: stepErrors.map((k) => k === 'checks' ? t('chkTitle').replace(/\s*:$/, '') : t(labelOf[k as Key])).join(' · ') })}</p>}
              </div>

              {step === 0 && (
                <>
                  {Field({ k: 'title', ex: 'fTitleEx' })}
                  <div className="field-row">
                    {Field({ k: 'year', hint: 'fYearHint', dir: 'ltr' })}
                    <div className={`field${shown.field ? ' bad' : ''}`}>
                      <label htmlFor="sg-field">{t('fField')}</label>
                      <select id="sg-field" name="field" value={v.field} onChange={set('field')} aria-invalid={shown.field ? true : undefined} aria-describedby={shown.field ? 'sg-field-err' : undefined}>
                        <option value="">—</option>
                        {FIELDS.map((f) => <option key={f.id} value={f.id}>{f.name[lang]}</option>)}
                      </select>
                      <p className="field-foot">{shown.field && <span className="err" id="sg-field-err">{errText(shown.field)}</span>}</p>
                    </div>
                  </div>
                </>
              )}
              {step === 1 && (
                <>
                  {Field({ k: 'short', area: true, hint: 'fShortHint' })}
                  {Field({ k: 'why', area: true, hint: 'fWhyHint' })}
                  {Field({ k: 'impact', area: true, hint: 'fImpactHint' })}
                </>
              )}
              {step === 2 && (
                <>
                  {Field({ k: 'source', type: 'url', hint: 'fSourceHint', dir: 'ltr' })}
                  {Field({ k: 'by' })}
                  <fieldset id="sg-checks" className={`checklist${shown.checks ? ' bad' : ''}`} aria-describedby={shown.checks ? 'sg-checks-err' : undefined}>
                    <legend>{t('chkTitle')}</legend>
                    {CHECKS.map((c) => (
                      <label key={c}>
                        <input type="checkbox" checked={!!ticks[c]} onChange={(ev) => {
                          const nt = { ...ticks, [c]: ev.target.checked };
                          setTicks(nt);
                          if (shown.checks) setShown((s) => ({ ...s, checks: CHECKS.every((x) => nt[x]) ? null : { key: 'required' } }));
                        }} />
                        <span>{t(c)}</span>
                      </label>
                    ))}
                    {shown.checks && <p className="err" id="sg-checks-err">{t('errCheck')}</p>}
                  </fieldset>
                </>
              )}
              {step === 3 && (
                <>
                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="sg-lang">{t('fLang')}</label>
                      <select id="sg-lang" value={writing} onChange={(ev) => setWriting(ev.target.value as ProposalLang)}>
                        {LANGS.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
                      </select>
                    </div>
                    {Field({ k: 'name' })}
                  </div>
                  <section className="sg-review" aria-labelledby="sg-rev-h">
                    <h3 id="sg-rev-h">{t('sgS4')}</h3>
                    <dl dir="auto">
                      {(['title', 'year', 'field', 'short', 'why', 'impact', 'source', 'by'] as Key[]).map((k) => (
                        <div key={k}>
                          <dt>{t(labelOf[k])}</dt>
                          <dd dir={k === 'source' ? 'ltr' : 'auto'}>{k === 'field' ? FIELDS.find((f) => f.id === v.field)?.name[lang] : v[k]}</dd>
                          <dd className="edit"><button type="button" className="link" onClick={() => setStep(STEPS.findIndex((s) => s.fields.includes(k)))}><IconPencil aria-hidden size={15} stroke={1.75} />{t('sgEdit')}<span className="sr"> {t(labelOf[k])}</span></button></dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                  <p className="note">{t('sgReviewNote')}</p>
                  <p className="muted small">{t('fPrivacy')}</p>
                  <label className="hp" aria-hidden="true">Website<input ref={hp} name="website" tabIndex={-1} autoComplete="off" /></label>
                </>
              )}

              <div className="sg-nav">
                {step > 0 ? <button type="button" className="btn ghost" onClick={back}>{lang === 'ar' ? <IconArrowRight aria-hidden size={18} stroke={1.75} /> : <IconArrowLeft aria-hidden size={18} stroke={1.75} />}{t('sgBack')}</button> : <span />}
                {step < 3
                  ? <button type="submit" className="btn">{t('sgNext')}<IconArrowRight aria-hidden size={18} stroke={1.75} className="flip" /></button>
                  : <button type="submit" className="btn copper" disabled={status === 'sending'}><IconSend aria-hidden size={18} stroke={1.75} className="flip" />{status === 'sending' ? t('fSending') : t('fSend')}</button>}
              </div>
              <p className={`form-msg ${status}`} role="status" aria-live="polite">{status === 'error' ? t('fError') : status === 'wait' ? t('fWait') : ''}</p>
            </form>
          )}
        </div>
        <Approved />
      </div>
    </div>
  );
}

/** Suggestions accepted by a moderator — clearly separated from the museum's sourced collection. */
function Approved() {
  const { lang, t } = useLang();
  const [ideas, setIdeas] = useState<Idea[] | null>(null);
  const [err, setErr] = useState(false);
  useEffect(() => {
    const ctrl = new AbortController();
    listApproved(ctrl.signal).then(setIdeas).catch((e) => { if (e.name !== 'AbortError') setErr(true); });
    return () => ctrl.abort();
  }, []);
  return (
    <aside className="approved" aria-labelledby="ap-h">
      <h2 id="ap-h">{t('approvedTitle')}</h2>
      <p className="muted small">{t('approvedNote')}</p>
      {err ? <p className="muted">{t('approvedError')}</p>
        : ideas === null ? <p className="muted" role="status">{t('loading')}</p>
        : ideas.length === 0 ? <p className="muted">{t('approvedNone')}</p>
        : (
          <ul className="idea-list">
            {ideas.map((i) => {
              const d = parseDescription(i.description);
              return (
                <li key={i.id} className="idea" lang={d.lang} dir="auto">
                  <p className="idea-tag"><span className="badge badge-visitor">{t('ideaTag')}</span>{d.year && <span className="small"> {d.year}</span>} <span className="muted small">{FIELDS.find((f) => f.id === i.category_id)?.name[lang]}</span></p>
                  <h3>{i.title}</h3>
                  {d.short && <p>{d.short}</p>}
                  <p className="muted small">{i.problem}</p>
                  {d.by && <p className="small">{d.by}</p>}
                  {d.source && <p className="small"><a href={d.source} target="_blank" rel="noopener noreferrer nofollow ugc" dir="ltr">{t('ideaSource')} <IconExternalLink aria-hidden size={14} stroke={1.75} /><span className="sr"> {t('opensNew')}</span></a></p>}
                  {i.author_name && <p className="small">{t('approvedBy', { name: i.author_name })}</p>}
                </li>
              );
            })}
          </ul>
        )}
    </aside>
  );
}
