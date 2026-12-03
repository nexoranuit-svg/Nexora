import { lazy, Suspense } from 'react';
import { BarChart3, BookOpen, CloudOff, MessageSquare, Sparkles, Wifi, WifiOff } from 'lucide-react';
import { useLang } from '../lib/lang';
import { useNet } from '../lib/net';
import { aiHref, type AiSub } from '../lib/router';
import { as, type AsKey } from './strings';
import type { AiLang } from './types';
import Chat from './Chat';

const Library = lazy(() => import('./Library'));
const Modes = lazy(() => import('./Modes'));
const Demo = lazy(() => import('./Demo'));

const TABS: { sub: AiSub; key: AsKey; Icon: typeof MessageSquare }[] = [
  { sub: 'chat', key: 'tabChat', Icon: MessageSquare },
  { sub: 'library', key: 'tabLibrary', Icon: BookOpen },
  { sub: 'modes', key: 'tabModes', Icon: CloudOff },
  { sub: 'demo', key: 'tabDemo', Icon: BarChart3 },
];

export function NetChip({ lang }: { lang: AiLang }) {
  const net = useNet();
  const ready = net.sw === 'active';
  return (
    <span className="flex flex-wrap items-center gap-2" role="status" aria-live="polite">
      <span className={`inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold ${net.up ? 'border-emerald-300/40 text-emerald-300' : 'border-gold-300/50 text-gold-300'}`}>
        {net.up ? <Wifi aria-hidden size={14} /> : <WifiOff aria-hidden size={14} />}
        {as(lang, net.up ? 'online' : 'offline')}{net.simulated ? ' ' + as(lang, 'simulated') : ''}
      </span>
      <span className={`inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold ${ready ? 'border-white/20 text-ivory/90' : 'border-white/10 text-mist'}`}>
        <CloudOff aria-hidden size={14} />{as(lang, ready ? 'offlineReady' : 'offlineNotReady')}
      </span>
    </span>
  );
}

export default function AiApp({ sub }: { sub: AiSub }) {
  const { ui } = useLang();
  const lang = ui as AiLang;
  return (
    <div className="ai-shell min-h-[calc(100vh-4rem)] bg-[#05080f] text-ivory">
      <div className="ai-glow" aria-hidden />
      <section className="wrap relative pt-8 pb-4 md:pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
              <Sparkles aria-hidden size={14} />{as(lang, 'brandSub')}
            </p>
            <h1 className="mt-2 font-display text-4xl leading-tight md:text-5xl">
              NEXORA <span className="bg-gradient-to-r from-gold-300 to-gold bg-clip-text text-transparent">AI</span>
            </h1>
            <p className="mt-2 max-w-2xl text-mist">{as(lang, 'tagline')}</p>
          </div>
          <NetChip lang={lang} />
        </div>
        {lang === 'hsn' && <p className="mt-4 rounded-xl border border-gold-300/30 bg-gold/10 px-4 py-2 text-sm text-gold-300" role="note">{as(lang, 'hsnWarn')}</p>}
        <nav aria-label={as(lang, 'subnav')} className="mt-6 -mx-1 flex gap-1 overflow-x-auto pb-1">
          {TABS.map(({ sub: s, key, Icon }) => (
            <a key={s} href={aiHref(s)} aria-current={sub === s ? 'page' : undefined}
              className={`flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${sub === s ? 'border-gold-300/60 bg-gold-300/15 text-gold-300' : 'border-white/10 text-ivory/80 hover:border-white/30 hover:text-ivory'}`}>
              <Icon aria-hidden size={16} />{as(lang, key)}
            </a>
          ))}
        </nav>
      </section>
      <div className="wrap relative pb-16">
        <Suspense fallback={<p role="status" className="py-10 text-mist">…</p>}>
          {sub === 'chat' && <Chat lang={lang} />}
          {sub === 'library' && <Library lang={lang} />}
          {sub === 'modes' && <Modes lang={lang} />}
          {sub === 'demo' && <Demo lang={lang} />}
        </Suspense>
      </div>
    </div>
  );
}
