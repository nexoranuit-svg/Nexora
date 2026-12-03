import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import { FilePlus2, FileText, Search, Trash2 } from 'lucide-react';
import { as } from './strings';
import { addDoc, allDocs, builtin, myDocs, removeDoc, useMetrics } from './runtime';
import { summarize } from './summarize';
import { uid } from './store';
import { detectLang } from './text';
import { RTL, type AiLang, type Doc } from './types';

const MAX = 100_000;

export default function Library({ lang }: { lang: AiLang }) {
  const m = useMetrics();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [msg, setMsg] = useState('');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<Record<string, string[]>>({});
  const mine = useMemo(() => myDocs(), [m.user]); // eslint-disable-line react-hooks/exhaustive-deps
  const count = (k: Doc['kind']) => builtin.filter((d) => d.kind === k).length;
  const list = useMemo(() => {
    const f = q.trim().toLowerCase();
    return allDocs().filter((d) => d.kind !== 'user' && (!f || d.title.toLowerCase().includes(f))).slice(0, f ? 60 : 24);
  }, [q, m.docs]);

  async function onFile(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > MAX * 2) { setMsg(as(lang, 'libTooBig')); return; }
    const txt = await f.text();
    setBody(txt.slice(0, MAX));
    if (!title) setTitle(f.name.replace(/\.(txt|md)$/i, ''));
  }

  async function save(e: FormEvent) {
    e.preventDefault();
    if (title.trim().length < 2 || body.trim().length < 40) { setMsg(as(lang, 'libNeed')); return; }
    if (body.length > MAX) { setMsg(as(lang, 'libTooBig')); return; }
    const l = detectLang(body, lang);
    await addDoc({ id: `user:${uid()}`, kind: 'user', lang: l, title: title.trim(), body: body.trim() });
    setTitle(''); setBody('');
    setMsg(as(lang, 'libSaved', { n: allDocs().length }));
  }

  const sum = (d: Doc) => setOpen((o) => ({ ...o, [d.id]: o[d.id] ? [] : summarize(d.body, { max: 4, ratio: 0.3, title: d.title }).sentences }));

  const input = 'w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-base text-ivory placeholder:text-mist/70 focus:border-gold-300/70 focus:outline-none';

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr]" dir={RTL[lang] ? 'rtl' : 'ltr'}>
      <section className="glass rounded-2xl p-6" aria-labelledby="lib-mine">
        <h2 id="lib-mine" className="font-display text-2xl">{as(lang, 'libTitle')}</h2>
        <p className="mt-2 text-mist">{as(lang, 'libIntro')}</p>
        <form onSubmit={save} className="mt-6 grid gap-3">
          <h3 className="flex items-center gap-2 font-semibold text-gold-300"><FilePlus2 aria-hidden size={18} />{as(lang, 'libAdd')}</h3>
          <label className="grid gap-1 text-sm">{as(lang, 'libDocTitle')}<input className={input} value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} dir="auto" /></label>
          <label className="grid gap-1 text-sm">{as(lang, 'libDocText')}<textarea className={`${input} min-h-40`} value={body} onChange={(e) => setBody(e.target.value)} maxLength={MAX} dir="auto" /></label>
          <label className="grid gap-1 text-sm text-mist">{as(lang, 'libFile')}<input type="file" accept=".txt,.md,text/plain,text/markdown" onChange={onFile} className="text-sm file:me-3 file:min-h-10 file:rounded-full file:border-0 file:bg-white/10 file:px-4 file:text-ivory" /></label>
          <button type="submit" className="min-h-12 rounded-full bg-gold-300 px-6 font-semibold text-night">{as(lang, 'libSave')}</button>
          <p role="status" aria-live="polite" className="text-sm text-gold-300">{msg}</p>
        </form>

        <h3 className="mt-6 font-semibold">{as(lang, 'libMine')} ({mine.length})</h3>
        {mine.length === 0 ? <p className="mt-2 text-sm text-mist">{as(lang, 'libNone')}</p> : (
          <ul className="mt-3 grid gap-2">
            {mine.map((d) => (
              <li key={d.id} className="rounded-xl border border-white/10 p-3">
                <div className="flex items-center gap-2">
                  <FileText aria-hidden size={16} className="shrink-0 text-gold-300" />
                  <span className="flex-1 truncate font-medium" dir="auto">{d.title}</span>
                  <button type="button" onClick={() => sum(d)} aria-expanded={!!open[d.id]?.length} className="min-h-9 rounded-full border border-white/15 px-3 text-sm">{as(lang, 'libSummarize')}</button>
                  <button type="button" onClick={() => void removeDoc(d.id)} className="grid size-9 place-items-center rounded-full border border-white/15" aria-label={`${as(lang, 'libDelete')} : ${d.title}`}><Trash2 aria-hidden size={14} /></button>
                </div>
                {!!open[d.id]?.length && <ul className="mt-2 list-disc ps-6 text-sm text-ivory/90" dir="auto">{open[d.id].map((s, i) => <li key={i}>{s}</li>)}</ul>}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="glass rounded-2xl p-6" aria-labelledby="lib-builtin">
        <h2 id="lib-builtin" className="font-display text-2xl">{as(lang, 'libBuiltin')} ({builtin.length})</h2>
        <p className="mt-2 text-sm text-mist">{as(lang, 'libKinds', { m: count('museum'), g: count('guide'), n: count('national'), u: mine.length })}</p>
        <label className="relative mt-4 block">
          <span className="sr-only">{as(lang, 'libFilter')}</span>
          <Search aria-hidden size={16} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-mist" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={as(lang, 'libFilter')} className={`${input} ps-10`} dir="auto" />
        </label>
        <ul className="mt-4 grid gap-2">
          {list.map((d) => (
            <li key={d.id} className="rounded-xl border border-white/10 p-3" lang={d.lang === 'hsn' ? 'ar' : d.lang} dir={d.lang === 'ar' || d.lang === 'hsn' ? 'rtl' : 'ltr'}>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[0.7rem] font-semibold uppercase text-mist">{d.kind} · {d.lang}</span>
                {d.href ? <a href={d.href} className="flex-1 truncate font-medium text-ivory hover:text-gold-300">{d.title}</a> : <span className="flex-1 truncate font-medium">{d.title}</span>}
                <button type="button" onClick={() => sum(d)} aria-expanded={!!open[d.id]?.length} className="min-h-9 shrink-0 rounded-full border border-white/15 px-3 text-sm">{as(lang, 'libSummarize')}</button>
              </div>
              {!!open[d.id]?.length && <ul className="mt-2 list-disc ps-6 text-sm text-ivory/90">{open[d.id].map((s, i) => <li key={i}>{s}</li>)}</ul>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
