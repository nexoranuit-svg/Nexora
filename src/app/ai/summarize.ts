/*
 * Extractive summary: keeps the most informative sentences of the text, in their original order.
 * Nothing is rewritten or invented: every sentence of the summary is a sentence of the source.
 * Score = sum of the term frequencies of a sentence (stop words removed), normalised by length,
 * plus a small bonus for the first sentences and for sentences that share words with the title.
 */
import { sentences, tokens } from './text';

export interface Summary { sentences: string[]; kept: number; total: number; words: number; wordsIn: number }

export function summarize(text: string, opt: { ratio?: number; max?: number; title?: string } = {}): Summary {
  const all = sentences(text);
  const wordsIn = text.split(/\s+/).filter(Boolean).length;
  if (all.length <= 2) return { sentences: all, kept: all.length, total: all.length, words: wordsIn, wordsIn };
  const freq = new Map<string, number>();
  const toks = all.map((s) => tokens(s));
  for (const ts of toks) for (const w of ts) freq.set(w, (freq.get(w) ?? 0) + 1);
  const title = new Set(tokens(opt.title ?? ''));
  const scored = all.map((s, i) => {
    const ts = toks[i];
    if (!ts.length) return { i, s, v: 0 };
    let v = 0;
    for (const w of new Set(ts)) v += (freq.get(w) ?? 0) + (title.has(w) ? 2 : 0);
    v /= Math.sqrt(ts.length + 4);
    if (i === 0) v *= 1.4;
    else if (i < 3) v *= 1.1;
    return { i, s, v };
  });
  const want = Math.max(1, Math.min(opt.max ?? 5, Math.round(all.length * (opt.ratio ?? 0.3))));
  const keep = [...scored].sort((a, b) => b.v - a.v).slice(0, want).sort((a, b) => a.i - b.i).map((x) => x.s);
  return { sentences: keep, kept: keep.length, total: all.length, words: keep.join(' ').split(/\s+/).length, wordsIn };
}

/** Key words of a text (for "key ideas" and quiz generation). */
export function keywords(text: string, n = 6): string[] {
  const freq = new Map<string, { n: number; w: string }>();
  for (const raw of text.split(/[^\p{L}\p{N}-]+/u)) {
    if (raw.length < 5) continue;
    const k = tokens(raw)[0];
    if (!k) continue;
    const e = freq.get(k);
    if (e) e.n++; else freq.set(k, { n: 1, w: raw });
  }
  return [...freq.values()].sort((a, b) => b.n - a.n || b.w.length - a.w.length).slice(0, n).map((e) => e.w);
}
