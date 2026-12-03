import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Circle, FlaskConical, Loader2, RefreshCw, RotateCcw, XCircle } from 'lucide-react';
import { setSimulated, useNet } from '../lib/net';
import { flush, useOutbox } from '../lib/outbox';
import { as, type AsKey } from './strings';
import { ask, engine, median, resetScen, scen, useMetrics } from './runtime';
import { convs, selfTest } from './store';
import { RTL, type AiLang } from './types';

/* ── real measurements, nothing estimated ── */
interface Measures {
  cache: { files: number; bytes: number } | null;
  storage: { usage: number; quota: number } | null;
  convs: { n: number; msgs: number };
  heap: number | null;
  res: { n: number; tx: number; dec: number; biggest: { name: string; size: number }[] } | null;
  external: string[];
}

export function fmtBytes(b: number, lang: AiLang) {
  const u = as(lang, 'bytes');
  if (b < 1024) return `${b} ${u}`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} K${u}`;
  if (b < 1024 ** 3) return `${(b / 1024 / 1024).toFixed(2)} M${u}`;
  return `${(b / 1024 ** 3).toFixed(1)} G${u}`;
}

async function measure(): Promise<Measures> {
  let cache: Measures['cache'] = null;
  if ('caches' in window) {
    try {
      let files = 0; let bytes = 0;
      for (const name of await caches.keys()) {
        const c = await caches.open(name);
        for (const req of await c.keys()) {
          const r = await c.match(req);
          if (!r) continue;
          files++;
          const len = Number(r.headers.get('content-length'));
          bytes += len > 0 ? len : (await r.blob()).size;
        }
      }
      cache = { files, bytes };
    } catch { cache = null; }
  }
  let storage: Measures['storage'] = null;
  try { const e = await navigator.storage?.estimate?.(); if (e && e.quota) storage = { usage: e.usage ?? 0, quota: e.quota }; } catch { /* n/a */ }
  const list = await convs.list().catch(() => []);
  const perf = performance as Performance & { memory?: { usedJSHeapSize: number } };
  const entries = [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')] as PerformanceResourceTiming[];
  const same = entries.filter((e) => e.name.startsWith(location.origin));
  const res = entries.length ? {
    n: same.length,
    tx: same.reduce((a, e) => a + (e.transferSize || 0), 0),
    dec: same.reduce((a, e) => a + (e.decodedBodySize || 0), 0),
    biggest: [...same].sort((a, b) => (b.decodedBodySize || 0) - (a.decodedBodySize || 0)).slice(0, 5)
      .map((e) => ({ name: e.name.replace(location.origin, '') || '/', size: e.decodedBodySize || 0 })),
  } : null;
  const external = [...new Set(entries.filter((e) => /^https?:/.test(e.name) && !e.name.startsWith(location.origin)).map((e) => new URL(e.name).hostname))];
  return {
    cache, storage,
    convs: { n: list.length, msgs: list.reduce((a, c) => a + c.msgs.length, 0) },
    heap: perf.memory ? perf.memory.usedJSHeapSize : null,
    res, external,
  };
}

type TestRow = { key: AsKey; vars?: Record<string, number>; ok: boolean; ms: number; detail?: string };

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="glass rounded-2xl p-4">
      <dt className="text-xs font-semibold uppercase tracking-wider text-mist">{label}</dt>
      <dd className="mt-1.5 text-base text-ivory">{children}</dd>
    </div>
  );
}

export default function Demo({ lang }: { lang: AiLang }) {
  const net = useNet();
  const met = useMetrics();
  const box = useOutbox();
  const [m, setM] = useState<Measures | null>(null);
  const [tests, setTests] = useState<TestRow[] | null>(null);
  const [running, setRunning] = useState(false);
  const refresh = useCallback(() => { void measure().then(setM); }, []);
  useEffect(() => { refresh(); }, [refresh, met.times.length, net.sw]);

  async function runTests() {
    setRunning(true);
    const was = net.simulated;
    setSimulated(true);
    const rows: TestRow[] = [];
    const time = async (key: AsKey, fn: () => Promise<boolean> | boolean, vars?: Record<string, number>) => {
      const t0 = performance.now();
      let ok = false; let detail = '';
      try { ok = await fn(); } catch (e) { detail = e instanceof Error ? e.message : String(e); }
      rows.push({ key, vars, ok, ms: performance.now() - t0, detail });
      setTests([...rows]);
    };
    await time('tCache', async () => !!('caches' in window && (await caches.match('/index.html') || await caches.match('/'))));
    await time('tEngine', () => { const a = ask(lang === 'en' ? 'Explain CRISPR' : lang === 'fr' ? 'Explique CRISPR' : 'ما هو الثقب الأسود', lang); return a.blocks.length > 0 && a.confidence > 0.4; });
    await time('tStore', () => selfTest());
    await time('tSearch', () => engine.index.search('vaccin paludisme').length > 0, { n: met.docs });
    await time('tNet', async () => { try { await fetch('/manifest.webmanifest', { cache: 'no-store' }); return false; } catch (e) { return e instanceof TypeError; } });
    setSimulated(was);
    setRunning(false);
    refresh();
  }

  const t = (k: AsKey, v?: Record<string, string | number>) => as(lang, k, v);
  const swLabel = net.sw === 'active' ? t('mSwActive') : net.sw === 'installing' ? t('mSwInstalling') : t('mSwNone');
  const lastSent = box.lastSent ? new Date(box.lastSent).toLocaleTimeString() : t('never');
  const S = [['a', 'scenA'], ['b', 'scenB'], ['c', 'scenC'], ['d', 'scenD']] as const;

  return (
    <div className="grid gap-8" dir={RTL[lang] ? 'rtl' : 'ltr'}>
      <section aria-labelledby="demo-t">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="demo-t" className="font-display text-2xl">{t('demoTitle')}</h2>
            <p className="mt-1 max-w-3xl text-mist">{t('demoIntro')}</p>
          </div>
          <button type="button" onClick={refresh} className="flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm"><RefreshCw aria-hidden size={16} />{t('refresh')}</button>
        </div>
        <dl className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <Stat label={t('mStatus')}>{t(net.up ? 'online' : 'offline')}{net.simulated ? ` ${t('simulated')}` : ''}</Stat>
          <Stat label={t('mSw')}>{swLabel}</Stat>
          <Stat label={t('mCache')}>{m?.cache ? t('mCacheVal', { n: m.cache.files, size: fmtBytes(m.cache.bytes, lang) }) : t('na')}</Stat>
          <Stat label={t('mStorage')}>{m?.storage ? `${fmtBytes(m.storage.usage, lang)} / ${fmtBytes(m.storage.quota, lang)}` : t('na')}</Stat>
          <Stat label={t('mDocs')}>{t('mDocsVal', { n: met.docs, t: met.terms, ms: met.buildMs.toFixed(1) })}</Stat>
          <Stat label={t('mConvs')}>{m ? t('mConvsVal', { n: m.convs.n, m: m.convs.msgs }) : '…'}</Stat>
          <Stat label={t('mResp')}>{met.times.length ? t('mRespVal', { med: median(met.times).toFixed(2), max: Math.max(...met.times).toFixed(1), n: met.times.length }) : t('mRespNone')}</Stat>
          <Stat label={t('mMem')}>{m?.heap ? fmtBytes(m.heap, lang) : t('mMemNA')}</Stat>
          <Stat label={t('mRes')}>{m?.res ? t('mResVal', { n: m.res.n, tx: fmtBytes(m.res.tx, lang), dec: fmtBytes(m.res.dec, lang) }) : t('na')}</Stat>
          <Stat label={t('mNet')}>{m ? (m.external.length ? `${m.external.length} : ${m.external.join(', ')}` : '0') : '…'}</Stat>
          <Stat label={t('mSync')}>
            {t('mSyncVal', { n: box.pending, last: lastSent })}
            <button type="button" onClick={() => void flush()} disabled={!net.up || box.flushing} className="mt-2 flex min-h-10 items-center gap-2 rounded-full border border-white/20 px-3 text-sm disabled:opacity-50">
              <RefreshCw aria-hidden size={14} className={box.flushing ? 'motion-safe:animate-spin' : ''} />{t('syncNow')}
            </button>
          </Stat>
          {m?.res && (
            <Stat label={t('mBiggest')}>
              <ul className="grid gap-0.5 text-sm" dir="ltr">
                {m.res.biggest.map((b) => <li key={b.name} className="flex justify-between gap-3"><span className="truncate text-mist">{b.name}</span><span>{fmtBytes(b.size, lang)}</span></li>)}
              </ul>
            </Stat>
          )}
        </dl>
      </section>

      <section className="glass rounded-2xl p-6" aria-labelledby="test-t">
        <h2 id="test-t" className="flex items-center gap-2 font-display text-xl"><FlaskConical aria-hidden size={20} className="text-gold-300" />{t('selfTest')}</h2>
        <p className="mt-2 max-w-3xl text-sm text-mist">{t('selfTestIntro')}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => void runTests()} disabled={running} className="flex min-h-12 items-center gap-2 rounded-full bg-gold-300 px-6 font-semibold text-night disabled:opacity-60">
            {running ? <Loader2 aria-hidden size={18} className="motion-safe:animate-spin" /> : <FlaskConical aria-hidden size={18} />}{running ? t('running') : t('selfTest')}
          </button>
          <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-full border border-white/20 px-5 text-sm">
            <input type="checkbox" checked={net.simulated} onChange={(e) => setSimulated(e.target.checked)} className="size-5 accent-[#e9cf8b]" />
            {t('simOffline')}
          </label>
        </div>
        {net.simulated && <p className="mt-3 text-sm text-gold-300" role="status">{t('simOn')}</p>}
        {tests && (
          <ul className="mt-5 grid gap-2" aria-live="polite">
            {tests.map((r) => (
              <li key={r.key} className="flex flex-wrap items-center gap-2 rounded-xl border border-white/10 px-4 py-3">
                {r.ok ? <CheckCircle2 aria-hidden size={18} className="text-emerald-300" /> : <XCircle aria-hidden size={18} className="text-[#ff9b8f]" />}
                <span className="flex-1">{t(r.key, r.vars)}</span>
                <span className={r.ok ? 'text-emerald-300' : 'text-[#ff9b8f]'}>{t(r.ok ? 'pass' : 'fail')}</span>
                <span className="text-xs text-mist">{r.ms.toFixed(1)} ms</span>
                {r.detail && <span className="w-full text-xs text-mist">{r.detail}</span>}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="glass rounded-2xl p-6" aria-labelledby="scen-t">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="scen-t" className="font-display text-xl">{t('scenTitle')}</h2>
          <button type="button" onClick={resetScen} className="flex min-h-10 items-center gap-2 rounded-full border border-white/20 px-3 text-sm"><RotateCcw aria-hidden size={14} />{t('reset')}</button>
        </div>
        <ol className="mt-4 grid gap-2">
          {S.map(([k, key]) => (
            <li key={k} className="flex items-start gap-3 rounded-xl border border-white/10 px-4 py-3">
              {scen[k] ? <CheckCircle2 aria-hidden size={20} className="mt-0.5 shrink-0 text-emerald-300" /> : <Circle aria-hidden size={20} className="mt-0.5 shrink-0 text-mist" />}
              <span className="flex-1">{t(key)}</span>
              <span className={`text-sm ${scen[k] ? 'text-emerald-300' : 'text-mist'}`}>{t(scen[k] ? 'scenSeen' : 'scenWait')}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
