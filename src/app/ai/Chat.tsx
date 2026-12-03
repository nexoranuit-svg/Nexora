import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookMarked, Check, Copy, ExternalLink, History, Info, Plus, SendHorizontal, Sparkles, Square, Trash2, TriangleAlert, Volume2, X } from 'lucide-react';
import { useNet } from '../lib/net';
import { AI_LANG_META, SUGGEST, as } from './strings';
import { ask } from './runtime';
import { convs, persistentStore, uid } from './store';
import { RTL, type AiLang, type Answer, type Block, type Conversation, type Msg } from './types';

/** Plain text of an answer: for copy and for reading aloud. */
export function answerText(a: Answer): string {
  return a.blocks.map((b) => {
    switch (b.t) {
      case 'p': case 'h': case 'note': return b.text;
      case 'list': return b.items.map((i) => '• ' + i).join('\n');
      case 'links': return b.items.map((i) => i.label).join(' · ');
      case 'sources': return b.items.map((s) => `${s.title} — ${s.url}`).join('\n');
    }
  }).join('\n');
}

function confLabel(lang: AiLang, c: number) {
  return c >= 0.75 ? as(lang, 'confHigh') : c >= 0.45 ? as(lang, 'confMid') : as(lang, 'confLow');
}

function BlockView({ b, lang }: { b: Block; lang: AiLang }) {
  switch (b.t) {
    case 'h': return <h3 className="font-display text-lg text-ivory">{b.text}</h3>;
    case 'p': return <p className="leading-relaxed text-ivory/90">{b.text}</p>;
    case 'list': return <ul className="grid gap-1.5 ps-5 text-ivory/90 [list-style:disc]">{b.items.map((i, k) => <li key={k} className="leading-relaxed">{i}</li>)}</ul>;
    case 'links': return (
      <p className="flex flex-wrap gap-2">
        {b.items.map((l) => (
          <a key={l.href + l.label} href={l.href} className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/15 px-3 text-sm text-ivory/90 no-underline hover:border-gold-300/60 hover:text-gold-300">
            {l.label}
          </a>
        ))}
      </p>
    );
    case 'sources': return (
      <div className="rounded-xl border border-white/10 bg-black/20 p-3">
        <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-mist"><BookMarked aria-hidden size={14} />{as(lang, 'sources')}</p>
        <ul className="grid gap-1 text-sm">
          {b.items.map((s) => (
            <li key={s.url} dir="ltr" lang="en" className="text-start">
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1">{s.title}<ExternalLink aria-hidden size={12} className="mt-1 shrink-0" /></a>
              {s.publisher && <span className="text-mist"> — {s.publisher}</span>}
            </li>
          ))}
        </ul>
      </div>
    );
    case 'note': {
      const tone = b.tone === 'scenario' ? 'border-dashed border-future-300/50 text-future-300' : b.tone === 'warn' ? 'border-gold-300/40 text-gold-300' : 'border-white/10 text-mist';
      const Icon = b.tone === 'info' ? Info : TriangleAlert;
      return <p className={`flex gap-2 rounded-xl border px-3 py-2 text-sm ${tone}`}><Icon aria-hidden size={16} className="mt-0.5 shrink-0" />{b.text}</p>;
    }
  }
}

function Bot({ m, lang, speaking, onSpeak }: { m: Msg; lang: AiLang; speaking: boolean; onSpeak: () => void }) {
  const [copied, setCopied] = useState<'' | 'ok' | 'fail'>('');
  const a = m.answer!;
  const dir = RTL[a.lang] ? 'rtl' : 'ltr';
  async function copy() {
    try { await navigator.clipboard.writeText(answerText(a)); setCopied('ok'); } catch { setCopied('fail'); }
    setTimeout(() => setCopied(''), 1800);
  }
  const conf = Math.round(a.confidence * 100);
  return (
    <div className="ai-msg glass grid gap-3 rounded-2xl rounded-ss-md p-4 md:p-5" dir={dir} lang={a.lang === 'hsn' ? 'ar' : a.lang}>
      {a.blocks.map((b, i) => <BlockView key={i} b={b} lang={a.lang} />)}
      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-3 text-xs text-mist">
        {a.intent !== 'greet' && a.intent !== 'thanks' && a.intent !== 'help' && (
          <span className="inline-flex items-center gap-1.5" title={`${conf} %`}>
            <span aria-hidden className="h-1.5 w-12 overflow-hidden rounded-full bg-white/10"><span className={`block h-full ${conf >= 75 ? 'bg-emerald-300' : conf >= 45 ? 'bg-gold-300' : 'bg-amber-300'}`} style={{ width: `${Math.max(6, conf)}%` }} /></span>
            {as(lang, 'confidence')} : {confLabel(lang, a.confidence)} ({conf} %)
          </span>
        )}
        <span>{as(lang, 'answeredIn', { ms: a.ms < 1 ? a.ms.toFixed(2) : a.ms.toFixed(1) })}</span>
        {m.offline && <span className="text-gold-300">· {as(lang, 'offline')}</span>}
        <span className="ms-auto flex gap-1">
          <button type="button" onClick={copy} className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/10 px-3 hover:border-white/30 hover:text-ivory" aria-live="polite">
            {copied === 'ok' ? <Check aria-hidden size={14} /> : <Copy aria-hidden size={14} />}{as(lang, copied === 'ok' ? 'copied' : copied === 'fail' ? 'copyFail' : 'copy')}
          </button>
          <button type="button" onClick={onSpeak} aria-pressed={speaking} className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/10 px-3 hover:border-white/30 hover:text-ivory">
            {speaking ? <Square aria-hidden size={14} /> : <Volume2 aria-hidden size={14} />}{as(lang, speaking ? 'stop' : 'read')}
          </button>
        </span>
      </div>
    </div>
  );
}

const newConv = (lang: AiLang): Conversation => ({ id: uid(), title: '', lang, created: Date.now(), updated: Date.now(), msgs: [] });

export default function Chat({ lang }: { lang: AiLang }) {
  const net = useNet();
  const [list, setList] = useState<Conversation[]>([]);
  const [cur, setCur] = useState<Conversation>(() => newConv(lang));
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [showHist, setShowHist] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [notice, setNotice] = useState('');
  const [speaking, setSpeaking] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const dir = RTL[lang] ? 'rtl' : 'ltr';

  useEffect(() => { convs.list().then(setList).catch(() => setList([])); }, []);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [cur.msgs.length]);
  useEffect(() => () => { try { speechSynthesis.cancel(); } catch { /* none */ } }, []);
  useEffect(() => { if (!notice) return; const id = setTimeout(() => setNotice(''), 4000); return () => clearTimeout(id); }, [notice]);

  async function save(c: Conversation) {
    setCur(c);
    try { await convs.save(c); setList(await convs.list()); } catch { /* memory only */ }
  }

  async function send(q: string) {
    const question = q.trim();
    if (!question || busy) return;
    setBusy(true);
    setText('');
    const userMsg: Msg = { id: uid(), role: 'user', text: question, at: Date.now() };
    const withQ = { ...cur, title: cur.title || question.slice(0, 60), lang, updated: Date.now(), msgs: [...cur.msgs, userMsg] };
    setCur(withQ);
    // let the question paint before computing (keeps the UI responsive on slow phones)
    await new Promise((r) => setTimeout(r, 30));
    const answer = ask(question, lang);
    const botMsg: Msg = { id: uid(), role: 'bot', text: answerText(answer), answer, at: Date.now(), offline: !net.up };
    await save({ ...withQ, updated: Date.now(), msgs: [...withQ.msgs, botMsg] });
    setBusy(false);
    inputRef.current?.focus();
  }

  function onSubmit(e: FormEvent) { e.preventDefault(); void send(text); }
  function onKey(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(text); }
  }

  function speak(m: Msg) {
    const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
    if (!synth) { setNotice(as(lang, 'noVoice')); return; }
    if (speaking === m.id) { synth.cancel(); setSpeaking(''); return; }
    synth.cancel();
    const code = AI_LANG_META[m.answer!.lang].speech;
    const voice = synth.getVoices().find((v) => v.lang.toLowerCase().startsWith(code.slice(0, 2)));
    if (!voice && synth.getVoices().length) { setNotice(as(lang, 'noVoice')); return; }
    const u = new SpeechSynthesisUtterance(m.text.replace(/https?:\/\/\S+/g, ''));
    u.lang = code;
    if (voice) u.voice = voice;
    u.onend = () => setSpeaking('');
    u.onerror = () => setSpeaking('');
    setSpeaking(m.id);
    synth.speak(u);
  }

  async function remove(id: string) {
    await convs.remove(id);
    setList(await convs.list());
    if (cur.id === id) setCur(newConv(lang));
  }
  async function clearAll() {
    await convs.clear();
    setList([]); setCur(newConv(lang)); setConfirm(false); setNotice(as(lang, 'cleared'));
  }
  function startNew() { setCur(newConv(lang)); setShowHist(false); inputRef.current?.focus(); }

  const suggestions = useMemo(() => SUGGEST[lang], [lang]);
  const msgCount = cur.msgs.length;

  const history = (
    <div className="grid gap-3">
      <button type="button" onClick={startNew} className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold-300 px-4 font-semibold text-night hover:bg-gold-300/90">
        <Plus aria-hidden size={18} />{as(lang, 'newChat')}
      </button>
      <h2 className="mt-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mist"><History aria-hidden size={14} />{as(lang, 'history')}</h2>
      {list.length === 0 ? <p className="text-sm text-mist">{as(lang, 'noHistory')}</p> : (
        <ul className="grid max-h-[50vh] gap-1 overflow-y-auto">
          {list.map((c) => (
            <li key={c.id} className="group flex items-center gap-1">
              <button type="button" onClick={() => { setCur(c); setShowHist(false); }} aria-current={c.id === cur.id ? 'true' : undefined}
                className={`min-h-10 flex-1 truncate rounded-lg px-3 text-start text-sm ${c.id === cur.id ? 'bg-white/10 text-ivory' : 'text-ivory/80 hover:bg-white/5'}`}>
                {c.title || as(lang, 'untitled')}
              </button>
              <button type="button" onClick={() => void remove(c.id)} className="grid size-10 shrink-0 place-items-center rounded-lg text-mist hover:bg-white/5 hover:text-ivory" aria-label={`${as(lang, 'deleteConv')} : ${c.title}`}>
                <Trash2 aria-hidden size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
      {list.length > 0 && (confirm ? (
        <div className="flex gap-2" role="group">
          <button type="button" onClick={() => void clearAll()} className="min-h-10 flex-1 rounded-full bg-danger px-3 text-sm font-semibold text-white">{as(lang, 'confirmClear')}</button>
          <button type="button" onClick={() => setConfirm(false)} className="min-h-10 rounded-full border border-white/15 px-3 text-sm">{as(lang, 'cancel')}</button>
        </div>
      ) : (
        <button type="button" onClick={() => setConfirm(true)} className="flex min-h-10 items-center justify-center gap-2 rounded-full border border-white/15 px-3 text-sm text-ivory/80 hover:border-white/40">
          <Trash2 aria-hidden size={14} />{as(lang, 'clearAll')}
        </button>
      ))}
      <p className="text-xs leading-relaxed text-mist">{as(lang, 'privacyLine')}</p>
    </div>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]" dir={dir}>
      <aside className="glass hidden h-fit rounded-2xl p-4 lg:block" aria-label={as(lang, 'history')}>{history}</aside>

      <section className="flex min-h-[60vh] flex-col" aria-label={as(lang, 'tabChat')}>
        <div className="mb-3 flex items-center gap-2 lg:hidden">
          <button type="button" onClick={() => setShowHist((s) => !s)} aria-expanded={showHist} aria-controls="ai-history" className="flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm">
            {showHist ? <X aria-hidden size={16} /> : <History aria-hidden size={16} />}{as(lang, 'history')} ({list.length})
          </button>
          <button type="button" onClick={startNew} className="flex min-h-11 items-center gap-2 rounded-full border border-gold-300/50 px-4 text-sm text-gold-300">
            <Plus aria-hidden size={16} />{as(lang, 'newChat')}
          </button>
        </div>
        <AnimatePresence>
          {showHist && (
            <motion.div id="ai-history" className="glass mb-4 rounded-2xl p-4 lg:hidden" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{history}</motion.div>
          )}
        </AnimatePresence>

        {!persistentStore && <p className="mb-3 rounded-xl border border-gold-300/40 px-4 py-2 text-sm text-gold-300" role="note">{as(lang, 'storageMemory')}</p>}

        <div className="flex-1 space-y-4" aria-live="polite" aria-relevant="additions" aria-busy={busy}>
          {msgCount === 0 && (
            <div className="glass rounded-2xl p-6 md:p-8">
              <p className="flex items-center gap-2 font-display text-2xl text-ivory"><Sparkles aria-hidden className="text-gold-300" size={22} />{as(lang, 'welcomeTitle')}</p>
              <p className="mt-3 max-w-2xl leading-relaxed text-mist">{as(lang, 'welcomeText')}</p>
              <h2 className="mt-6 text-xs font-semibold uppercase tracking-wider text-gold-300">{as(lang, 'suggestTitle')}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <li key={s}><button type="button" onClick={() => void send(s)} className="min-h-11 rounded-full border border-white/15 px-4 text-start text-sm text-ivory/90 transition-colors hover:border-gold-300/60 hover:text-gold-300">{s}</button></li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-mist">{as(lang, 'engineNote')}</p>
            </div>
          )}
          {cur.msgs.map((m) => (
            <motion.div key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}
              className={m.role === 'user' ? 'flex justify-end' : ''}>
              {m.role === 'user' ? (
                <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-se-md bg-gold-300/15 px-4 py-3 text-ivory ring-1 ring-gold-300/30" dir="auto">
                  <span className="sr-only">{as(lang, 'you')} : </span>{m.text}
                </p>
              ) : m.answer ? (
                <Bot m={m} lang={lang} speaking={speaking === m.id} onSpeak={() => speak(m)} />
              ) : null}
            </motion.div>
          ))}
          {busy && <p className="text-sm text-mist" role="status">{as(lang, 'thinking')}</p>}
          <div ref={endRef} />
        </div>

        {notice && <p className="mt-3 rounded-xl border border-white/15 px-4 py-2 text-sm text-ivory" role="status">{notice}</p>}

        <form onSubmit={onSubmit} className="glass sticky bottom-3 mt-6 flex items-end gap-2 rounded-2xl p-2">
          <label htmlFor="ai-input" className="sr-only">{as(lang, 'inputLabel')}</label>
          <textarea id="ai-input" ref={inputRef} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={onKey} rows={1} dir="auto"
            placeholder={as(lang, 'placeholder')} maxLength={20000}
            className="max-h-48 min-h-12 flex-1 resize-none bg-transparent px-3 py-3 text-base text-ivory placeholder:text-mist/80 focus:outline-none [field-sizing:content]" />
          <button type="submit" disabled={busy || !text.trim()} aria-label={as(lang, 'send')}
            className="grid size-12 shrink-0 place-items-center rounded-xl bg-gold-300 text-night transition-opacity disabled:opacity-40">
            <SendHorizontal aria-hidden size={20} className="flip-rtl" />
          </button>
        </form>
      </section>
    </div>
  );
}
