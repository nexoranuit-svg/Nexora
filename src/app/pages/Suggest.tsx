import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, CircleCheck, ExternalLink, LoaderCircle, Pencil, Send } from 'lucide-react';
import { ARROW, Eyebrow, btn } from '../ui';
import { FIELDS, LANGS } from '../i18n';
import type { UIKey } from '../i18n';
import { listApproved, submitIdea, type Idea } from '../lib/api';
import { enqueue } from '../lib/outbox';
import { isNetworkError, isOnline } from '../lib/net';
import { useLang } from '../lib/lang';
import { check, P_LIMITS, parseDescription, toRow, type Problem, type Proposal, type ProposalLang, type World } from '../lib/proposal';

const COOLDOWN_KEY = 'h46.lastIdea';
const COOLDOWN_MS = 60_000;
const CHECKS_P: UIKey[] = ['chkDoc', 'chkSrc', 'chkHuman', 'chkDate', 'chkReal'];
const CHECKS_F: UIKey[] = ['bfChkIdea', 'bfChkHuman', 'bfChkSafe'];
type Key = 'title' | 'year' | 'field' | 'short' | 'why' | 'impact' | 'source' | 'by' | 'name';
const STEPS_P: { title: UIKey; fields: Key[] }[] = [
  { title: 'sgS1', fields: ['title', 'year', 'field'] },
  { title: 'sgS2', fields: ['short', 'why', 'impact'] },
  { title: 'sgS3', fields: ['source', 'by'] },
  { title: 'sgS4', fields: ['name'] },
];
const STEPS_F: { title: UIKey; fields: Key[] }[] = [
  { title: 'bfS1', fields: ['title', 'year', 'field'] },
  { title: 'bfS2', fields: ['short', 'why', 'impact'] },
  { title: 'bfS3', fields: ['source'] },
  { title: 'sgS4', fields: ['name'] },
];
const LABEL_P: Record<Key, UIKey> = { title: 'fTitle', year: 'fYear', field: 'fField', short: 'fShort', why: 'fWhy', impact: 'fImpact', source: 'fSource', by: 'fBy', name: 'fName' };
const LABEL_F: Record<Key, UIKey> = { ...LABEL_P, title: 'bfFTitle', year: 'bfYear', short: 'bfShort', why: 'bfWhy', impact: 'bfImpact', source: 'bfSource' };

/** Tabs shared by the two ways to contribute. */
function ContributeTabs({ world }: { world: World }) {
  const { t } = useLang();
  return (
    <nav className="contribute-tabs mt-8 grid grid-cols-2 rounded-3xl border border-white/15 p-1 sm:inline-grid sm:rounded-full" aria-label={t('navBuild')}>
      {([['future', '#/build', t('bfTabFuture')], ['past', '#/suggest', t('bfTabPast')]] as const).map(([w, href, label]) => (
        <a key={w} href={href} aria-current={world === w ? 'page' : undefined}
          className={`relative inline-flex min-h-11 items-center justify-center rounded-full px-3 py-1.5 text-center text-sm font-semibold leading-tight transition-colors sm:px-5 ${world === w ? 'text-navy' : 'text-ivory/80 hover:text-ivory'}`}>
          {world === w && <motion.span layoutId="contribute-pill" className="absolute inset-0 rounded-full bg-ivory" />}
          <span className="relative">{label}</span>
        </a>
      ))}
    </nav>
  );
}
type Status = 'idle' | 'sending' | 'sent' | 'queued' | 'error' | 'wait';

export default function Suggest({ world = 'past' }: { world?: World }) {
  const { lang, t } = useLang();
  const F = world === 'future';
  const STEPS = F ? STEPS_F : STEPS_P;
  const CHECKS = F ? CHECKS_F : CHECKS_P;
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

  useEffect(() => { document.title = `${t(F ? 'bfTitle' : 'sgTitle')} — HUMANITY 2046`; return () => { document.title = 'HUMANITY 2046'; }; }, [t, F]);
  useEffect(() => { if (moved.current) heading.current?.focus(); moved.current = true; }, [step, status === 'sent' || status === 'queued']);

  const probs = (keys: Key[]) => Object.fromEntries(keys.map((k) => [k, check(k, v[k], world)])) as Record<Key, Problem | null>;
  const set = (k: Key) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setV((x) => ({ ...x, [k]: ev.target.value }));
    if (shown[k]) setShown((s) => ({ ...s, [k]: check(k, ev.target.value, world) })); // live re-check once an error was shown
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
    const row = toRow(p, world);
    const queue = async () => { await enqueue('idea', row); setStatus('queued'); };
    try {
      // No network: the idea waits on the device and leaves automatically when the connection returns.
      if (!isOnline()) { await queue(); return; }
      await submitIdea(row);
      try { localStorage.setItem(COOLDOWN_KEY, String(Date.now())); } catch { /* ignore */ }
      setStatus('sent');
    } catch (e) {
      if (isNetworkError(e)) { try { await queue(); return; } catch { /* storage failed too */ } }
      setStatus('error');
    }
  }

  function restart() {
    setV({ title: '', year: '', field: '', short: '', why: '', impact: '', source: '', by: '', name: '' });
    setTicks({}); setShown({}); setStep(0); setStatus('idle');
  }

  const errText = (p: Problem | null | undefined) => !p ? '' : p.key === 'min' ? t('errMin', { n: p.n! }) : p.key === 'max' ? t('errMax', { n: p.n! }) : p.key === 'year' ? t(F ? 'errYearF' : 'errYear') : p.key === 'url' ? t('errUrl') : t('errRequired');
  const stepErrors = [...STEPS[step].fields.filter((k) => shown[k]), ...(step === 2 && shown.checks ? ['checks' as const] : [])];
  const labelOf = F ? LABEL_F : LABEL_P;

  const input = (bad: boolean) => `w-full rounded-2xl border bg-ivory px-4 py-3 text-base text-ink transition-shadow placeholder:text-muted/70 focus:outline-none ${bad ? 'border-danger focus:shadow-[0_0_0_4px_rgb(163_38_27/0.15)]' : 'border-navy/15 focus:border-emerald focus:shadow-[0_0_0_4px_rgb(19_132_119/0.15)]'}`;
  const labelCls = 'block font-semibold text-navy';

  function Field({ k, area = false, hint, ex, type = 'text', dir }: { k: Key; area?: boolean; hint?: UIKey; ex?: UIKey; type?: string; dir?: 'ltr' }) {
    const lim = (P_LIMITS as Record<string, readonly [number, number]>)[k];
    const err = shown[k];
    const ids = [hint && `sg-${k}-hint`, ex && `sg-${k}-ex`, err && `sg-${k}-err`].filter(Boolean).join(' ') || undefined;
    const common = {
      id: `sg-${k}`, name: k, value: v[k], onChange: set(k), 'aria-invalid': err ? true : undefined, 'aria-describedby': ids,
      maxLength: lim ? lim[1] + 20 : undefined, dir, autoComplete: k === 'name' ? 'given-name' : 'off', className: input(!!err),
    };
    const n = v[k].trim().length;
    return (
      <div className={`field${err ? ' bad' : ''} space-y-2`}>
        <label className={labelCls} htmlFor={`sg-${k}`}>{t(labelOf[k])}{k === 'name' && <small className="font-normal text-muted"> ({t('fOptional')})</small>}</label>
        {hint && <p className="text-sm text-muted" id={`sg-${k}-hint`}>{t(hint)}</p>}
        {area ? <textarea rows={3} {...common} /> : <input type={type} inputMode={k === 'year' ? 'numeric' : undefined} {...common} />}
        <p className="flex justify-between gap-4 text-sm">
          {err ? <span className="err font-medium text-danger" id={`sg-${k}-err`}>{errText(err)}</span> : <span />}
          {lim && lim[1] > 60 && <span className={`tabular-nums ${n > lim[1] ? 'text-danger' : 'text-muted'}`} aria-hidden="true">{n}/{lim[1]}</span>}
        </p>
        {ex && <p className="rounded-xl bg-ivory-200/70 px-4 py-2 text-sm text-muted" id={`sg-${k}-ex`}><b className="text-ink">{t('sgExample')} :</b> {t(ex)}</p>}
      </div>
    );
  }

  return (
    <div className="suggest">
      <header className="relative isolate overflow-hidden bg-navy text-ivory">
        <div aria-hidden className="grain absolute inset-0 -z-10 opacity-60" />
        <div aria-hidden className="absolute -right-24 top-0 -z-10 size-96 rounded-full bg-amber/20 blur-[100px]" />
        <div className="wrap pb-14 pt-14 lg:pb-20 lg:pt-20">
          <Eyebrow dark>{F ? '2027 — 2046' : '2006 — 2026'}</Eyebrow>
          <h1 className="max-w-3xl font-display text-[clamp(2.4rem,5.5vw,4.2rem)] leading-[1.05]">{t(F ? 'bfTitle' : 'sgTitle')}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ivory/80">{t(F ? 'bfIntro' : 'sgIntro')}</p>
          <ContributeTabs world={world} />
        </div>
      </header>

      <div className="wrap grid gap-10 py-12 lg:grid-cols-[1fr_380px] lg:py-16">
        <div className="wizard rounded-[2rem] border border-navy/10 bg-paper p-6 shadow-card md:p-10">
          <AnimatePresence mode="wait" initial={false}>
          {status === 'sent' || status === 'queued' ? (
            <motion.div key="done" className="sg-done py-6 text-center" role="status" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <motion.span className="mx-auto grid size-20 place-items-center rounded-full bg-emerald-50 text-emerald-700" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}>
                <CircleCheck aria-hidden size={44} />
              </motion.span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">{t(status === 'queued' ? 'sgQueuedTitle' : 'sgSuccessTitle')}</p>
              <h2 ref={heading} tabIndex={-1} className="mx-auto mt-3 max-w-xl font-display text-2xl leading-snug text-navy outline-none">{status === 'queued' ? t('sgQueued') : t(F ? 'bfSent' : 'fSent')}</h2>
              <p className="mx-auto mt-4 max-w-xl text-muted">{t(F ? 'bfReviewNote' : 'sgReviewNote')}</p>
              <button type="button" className={`${btn.ghost} mt-8`} onClick={restart}>{t('sgAgain')}</button>
            </motion.div>
          ) : (
            <motion.form key="form" noValidate onSubmit={(ev) => { ev.preventDefault(); if (step < 3) next(); else send(); }} exit={{ opacity: 0 }}>
              <ol className="sg-progress grid grid-cols-4 gap-2" aria-label={t('sgStep', { n: step + 1, m: STEPS.length })}>
                {STEPS.map((s, i) => (
                  <li key={i} className={i < step ? 'done' : i === step ? 'cur' : ''} aria-current={i === step ? 'step' : undefined}>
                    <span className="block h-1.5 overflow-hidden rounded-full bg-navy/10">
                      <motion.span className="block h-full rounded-full bg-emerald" initial={false} animate={{ width: i <= step ? '100%' : '0%' }} transition={{ duration: 0.5 }} />
                    </span>
                    <span className={`mt-2 flex items-center gap-1.5 text-xs font-semibold ${i === step ? 'text-navy' : i < step ? 'text-emerald-700' : 'text-muted'}`}>
                      <span className={`grid size-5 shrink-0 place-items-center rounded-full text-[0.65rem] ${i < step ? 'bg-emerald text-white' : i === step ? 'bg-navy text-ivory' : 'bg-navy/10'}`}>{i < step ? <Check aria-hidden size={12} strokeWidth={3} /> : i + 1}</span>
                      <span className="hidden sm:inline">{t(s.title)}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} className="mt-8 space-y-6">
              <div>
                <p className="text-sm font-semibold text-amber-700">{t('sgStep', { n: step + 1, m: STEPS.length })}</p>
                <h2 ref={heading} tabIndex={-1} className="sg-h mt-1 font-display text-3xl text-navy outline-none">{t(STEPS[step].title)}</h2>
              </div>

              <div ref={summary} tabIndex={-1} className="sg-summary outline-none" role="alert">
                {stepErrors.length > 0 && <p className="rounded-2xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm font-medium text-danger">{t('errFix', { n: stepErrors.map((k) => k === 'checks' ? t('chkTitle').replace(/\s*:$/, '') : t(labelOf[k as Key])).join(' · ') })}</p>}
              </div>

              {step === 0 && (
                <>
                  {Field({ k: 'title', ex: F ? 'bfFTitleEx' : 'fTitleEx' })}
                  <div className="grid gap-6 sm:grid-cols-2">
                    {Field({ k: 'year', hint: F ? 'bfYearHint' : 'fYearHint', dir: 'ltr' })}
                    <div className={`field${shown.field ? ' bad' : ''} space-y-2`}>
                      <label className={labelCls} htmlFor="sg-field">{t('fField')}</label>
                      <p className="text-sm text-transparent select-none" aria-hidden="true">·</p>
                      <select id="sg-field" name="field" value={v.field} onChange={set('field')} aria-invalid={shown.field ? true : undefined} aria-describedby={shown.field ? 'sg-field-err' : undefined} className={input(!!shown.field)}>
                        <option value="">—</option>
                        {FIELDS.map((f) => <option key={f.id} value={f.id}>{f.name[lang]}</option>)}
                      </select>
                      <p className="text-sm">{shown.field && <span className="err font-medium text-danger" id="sg-field-err">{errText(shown.field)}</span>}</p>
                    </div>
                  </div>
                </>
              )}
              {step === 1 && (
                <>
                  {Field({ k: 'short', area: true, hint: F ? 'bfShortHint' : 'fShortHint' })}
                  {Field({ k: 'why', area: true, hint: F ? 'bfWhyHint' : 'fWhyHint' })}
                  {Field({ k: 'impact', area: true, hint: F ? 'bfImpactHint' : 'fImpactHint' })}
                </>
              )}
              {step === 2 && (
                <>
                  {Field({ k: 'source', type: 'url', hint: F ? 'bfSourceHint' : 'fSourceHint', dir: 'ltr' })}
                  {!F && Field({ k: 'by' })}
                  <fieldset id="sg-checks" className={`checklist${shown.checks ? ' bad border-danger/50' : ' border-navy/10'} space-y-2 rounded-2xl border bg-ivory p-5`} aria-describedby={shown.checks ? 'sg-checks-err' : undefined}>
                    <legend className="px-1 font-semibold text-navy">{t('chkTitle')}</legend>
                    {CHECKS.map((c) => (
                      <label key={c} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-2 hover:bg-paper">
                        <input type="checkbox" className="size-5 shrink-0 accent-emerald" checked={!!ticks[c]} onChange={(ev) => {
                          const nt = { ...ticks, [c]: ev.target.checked };
                          setTicks(nt);
                          if (shown.checks) setShown((s) => ({ ...s, checks: CHECKS.every((x) => nt[x]) ? null : { key: 'required' } }));
                        }} />
                        <span>{t(c)}</span>
                      </label>
                    ))}
                    {shown.checks && <p className="err text-sm font-medium text-danger" id="sg-checks-err">{t('errCheck')}</p>}
                  </fieldset>
                </>
              )}
              {step === 3 && (
                <>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="field space-y-2">
                      <label className={labelCls} htmlFor="sg-lang">{t('fLang')}</label>
                      <select id="sg-lang" value={writing} onChange={(ev) => setWriting(ev.target.value as ProposalLang)} className={input(false)}>
                        {LANGS.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
                      </select>
                    </div>
                    {Field({ k: 'name' })}
                  </div>
                  <section className="sg-review rounded-2xl border border-navy/10 bg-ivory" aria-labelledby="sg-rev-h">
                    <h3 id="sg-rev-h" className="border-b border-navy/10 px-5 py-3 font-display text-lg text-navy">{t('sgS4')}</h3>
                    <dl dir="auto" className="divide-y divide-navy/10">
                      {((F ? ['title', 'year', 'field', 'short', 'why', 'impact', 'source'] : ['title', 'year', 'field', 'short', 'why', 'impact', 'source', 'by']) as Key[]).map((k) => (
                        <div key={k} className="grid gap-1 px-5 py-3 sm:grid-cols-[180px_1fr_auto] sm:gap-4">
                          <dt className="text-sm font-semibold text-muted">{t(labelOf[k])}</dt>
                          <dd dir={k === 'source' ? 'ltr' : 'auto'} className="min-w-0 break-words text-ink">{k === 'field' ? FIELDS.find((f) => f.id === v.field)?.name[lang] : v[k]}</dd>
                          <dd className="edit"><button type="button" className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline" onClick={() => setStep(STEPS.findIndex((s) => s.fields.includes(k)))}><Pencil aria-hidden size={14} />{t('sgEdit')}<span className="sr-only"> {t(labelOf[k])}</span></button></dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                  <p className="rounded-2xl border-l-4 border-amber bg-amber-50 p-4 text-sm leading-relaxed text-ink">{t(F ? 'bfReviewNote' : 'sgReviewNote')}</p>
                  <p className="text-sm text-muted">{t('fPrivacy')}</p>
                  <label className="hp absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">Website<input ref={hp} name="website" tabIndex={-1} autoComplete="off" /></label>
                </>
              )}
                </motion.div>
              </AnimatePresence>

              <div className="sg-nav mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-6">
                {step > 0 ? <button type="button" className={btn.ghost} onClick={back}><ArrowLeft aria-hidden size={18} />{t('sgBack')}</button> : <span />}
                {step < 3
                  ? <button type="submit" className={btn.dark}>{t('sgNext')}<ArrowRight aria-hidden size={18} className={ARROW} /></button>
                  : <button type="submit" className={btn.amber} disabled={status === 'sending'}>
                      {status === 'sending' ? <LoaderCircle aria-hidden size={18} className="animate-spin" /> : <Send aria-hidden size={18} />}{status === 'sending' ? t('fSending') : t('fSend')}
                    </button>}
              </div>
              <p className={`form-msg ${status} mt-4 text-sm font-medium ${status === 'error' ? 'text-danger' : 'text-amber-700'}`} role="status" aria-live="polite">{status === 'error' ? t('fError') : status === 'wait' ? t('fWait') : ''}</p>
            </motion.form>
          )}
          </AnimatePresence>
        </div>
        <Approved world={world} />
      </div>
    </div>
  );
}

/** Suggestions accepted by a moderator — clearly separated from the museum's sourced collection. */
function Approved({ world }: { world: World }) {
  const F = world === 'future';
  const { lang, t } = useLang();
  const [ideas, setIdeas] = useState<Idea[] | null>(null);
  const [err, setErr] = useState(false);
  useEffect(() => {
    const ctrl = new AbortController();
    listApproved(world, ctrl.signal).then(setIdeas).catch((e) => { if (e.name !== 'AbortError') setErr(true); });
    return () => ctrl.abort();
  }, [world]);
  return (
    <aside className="approved h-fit lg:sticky lg:top-24" aria-labelledby="ap-h">
      <h2 id="ap-h" className="font-display text-2xl text-navy">{t(F ? 'bfApprovedTitle' : 'approvedTitle')}</h2>
      <p className="mt-2 text-sm text-muted">{t(F ? 'bfApprovedNote' : 'approvedNote')}</p>
      {err ? <p className="mt-6 text-muted">{t('approvedError')}</p>
        : ideas === null ? <p className="mt-6 flex items-center gap-2 text-muted" role="status"><LoaderCircle aria-hidden size={18} className="animate-spin text-emerald" />{t('loading')}</p>
        : ideas.length === 0 ? <p className="mt-6 rounded-2xl border border-dashed border-navy/20 p-6 text-center text-muted">{t('approvedNone')}</p>
        : (
          <ul className="mt-6 space-y-4">
            {ideas.map((i) => {
              const d = parseDescription(i.description);
              return (
                <li key={i.id} className="idea rounded-3xl border border-navy/10 bg-paper p-5 shadow-card" lang={d.lang} dir="auto">
                  <p className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full border border-dashed border-amber/60 bg-amber-50 px-2.5 py-1 font-semibold text-amber-700">{t(F ? 'ideaTagFuture' : 'ideaTag')}</span>
                    {d.year && <span className="font-semibold text-navy">{d.year}</span>}
                    <span className="text-muted">{FIELDS.find((f) => f.id === i.category_id)?.name[lang]}</span>
                  </p>
                  <h3 className="mt-3 font-display text-lg text-navy">{i.title}</h3>
                  {d.short && <p className="mt-2 text-sm leading-relaxed">{d.short}</p>}
                  <p className="mt-2 text-sm text-muted">{i.problem}</p>
                  {d.by && <p className="mt-2 text-sm">{d.by}</p>}
                  {d.source && <p className="mt-2 text-sm"><a className="inline-flex items-center gap-1 font-semibold text-emerald-700 underline underline-offset-2" href={d.source} target="_blank" rel="noopener noreferrer nofollow ugc" dir="ltr">{t('ideaSource')} <ExternalLink aria-hidden size={13} /><span className="sr-only"> {t('opensNew')}</span></a></p>}
                  {i.author_name && <p className="mt-2 text-xs text-muted">{t('approvedBy', { name: i.author_name })}</p>}
                </li>
              );
            })}
          </ul>
        )}
    </aside>
  );
}
