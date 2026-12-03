/*
 * BM25 full-text index, in memory. ~200 documents index in a few milliseconds on a phone,
 * so no Web Worker is needed (measured on the demo page: "index build time").
 */
import type { Doc } from './types';
import { tokens } from './text';

interface Entry { doc: Doc; len: number; tf: Map<string, number> }
export interface Hit { doc: Doc; score: number; matched: number }

const K1 = 1.2;
const B = 0.75;
const TITLE_BOOST = 3;

export class Index {
  private entries: Entry[] = [];
  private df = new Map<string, number>();
  private avg = 1;
  buildMs = 0;

  constructor(docs: Doc[] = []) { this.rebuild(docs); }

  get size() { return this.entries.length; }
  get terms() { return this.df.size; }
  docs(): Doc[] { return this.entries.map((e) => e.doc); }

  rebuild(docs: Doc[]) {
    const t0 = performance.now();
    this.entries = [];
    this.df.clear();
    for (const d of docs) this.addOne(d);
    this.recompute();
    this.buildMs = performance.now() - t0;
  }

  private addOne(d: Doc) {
    const tf = new Map<string, number>();
    const add = (w: string, n: number) => tf.set(w, (tf.get(w) ?? 0) + n);
    for (const w of tokens(d.title)) add(w, TITLE_BOOST);
    for (const w of tokens(d.tags ?? '')) add(w, 2);
    let len = 0;
    for (const w of tokens(d.body)) { add(w, 1); len++; }
    for (const w of tf.keys()) this.df.set(w, (this.df.get(w) ?? 0) + 1);
    this.entries.push({ doc: d, len: len + 10, tf });
  }

  private recompute() {
    this.avg = this.entries.reduce((a, e) => a + e.len, 0) / Math.max(1, this.entries.length);
  }

  /** Search. `prefer` puts documents in this language first when scores are close. */
  search(q: string, opt: { limit?: number; prefer?: string[]; kinds?: Doc['kind'][] } = {}): Hit[] {
    const qt = [...new Set(tokens(q))];
    if (!qt.length) return [];
    const N = this.entries.length;
    const hits: Hit[] = [];
    for (const e of this.entries) {
      if (opt.kinds && !opt.kinds.includes(e.doc.kind)) continue;
      let score = 0;
      let matched = 0;
      for (const w of qt) {
        let f = e.tf.get(w) ?? 0;
        let df = this.df.get(w) ?? 0;
        if (!f && w.length >= 5) {
          // prefix match for long words (typos at the end, plural forms the stemmer missed)
          for (const [k, v] of e.tf) if (k.length >= 5 && (k.startsWith(w) || w.startsWith(k))) { f = v * 0.6; df = Math.max(df, this.df.get(k) ?? 1); break; }
        }
        if (!f) continue;
        matched++;
        const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
        score += idf * ((f * (K1 + 1)) / (f + K1 * (1 - B + (B * e.len) / this.avg)));
      }
      if (!score) continue;
      score *= 0.5 + matched / qt.length / 2; // reward documents that match more of the question
      if (opt.prefer?.includes(e.doc.lang)) score *= 1.15;
      hits.push({ doc: e.doc, score, matched });
    }
    hits.sort((a, b) => b.score - a.score);
    return hits.slice(0, opt.limit ?? 5);
  }

  /** Coverage of the question by the best hit, 0–1 (used for the confidence shown to the user). */
  static coverage(q: string, h: Hit | undefined): number {
    if (!h) return 0;
    const n = new Set(tokens(q)).size;
    return n ? Math.min(1, h.matched / n) : 0;
  }
}
