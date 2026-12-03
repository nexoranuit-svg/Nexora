/*
 * One NEXORA AI instance per page: the index (built-in + user documents) and real measurements.
 */
import { useSyncExternalStore } from 'react';
import { Index } from './search';
import { LocalEngine } from './engine';
import { builtinDocs } from './kb';
import { get, put, userDocs } from './store';
import type { AiLang, Answer, Doc } from './types';
import { isOnline, subscribeNet } from '../lib/net';

const BUILTIN = builtinDocs();
const index = new Index(BUILTIN);
export const engine = new LocalEngine(index);

interface Metrics { times: number[]; buildMs: number; docs: number; terms: number; user: number; loaded: boolean }
let metrics: Metrics = { times: [], buildMs: index.buildMs, docs: index.size, terms: index.terms, user: 0, loaded: false };
const subs = new Set<() => void>();
const emit = () => { metrics = { ...metrics }; subs.forEach((f) => f()); };

let mine: Doc[] = [];

async function load() {
  try { mine = await userDocs.list(); } catch { mine = []; }
  try { metrics.times = (await get<number[]>('kv', 'metrics.times')) ?? []; } catch { /* first visit */ }
  reindex();
  metrics.loaded = true;
  emit();
}
void load();

function reindex() {
  index.rebuild([...BUILTIN, ...mine]);
  metrics.buildMs = index.buildMs;
  metrics.docs = index.size;
  metrics.terms = index.terms;
  metrics.user = mine.length;
}

/* Demo scenario A–D: what has been observed in this tab (kept across a reload, for scenario C). */
export interface Scen { a: boolean; b: boolean; c: boolean; d: boolean }
const SKEY = 'nexora.scenario';
function readScen(): Scen { try { return { a: false, b: false, c: false, d: false, ...JSON.parse(sessionStorage.getItem(SKEY) ?? '{}') }; } catch { return { a: false, b: false, c: false, d: false }; } }
export let scen: Scen = readScen();
function mark(p: Partial<Scen>) {
  const n = { ...scen, ...p };
  if (JSON.stringify(n) === JSON.stringify(scen)) return;
  scen = n;
  try { sessionStorage.setItem(SKEY, JSON.stringify(scen)); } catch { /* ignore */ }
  emit();
}
export const resetScen = () => { scen = { a: false, b: false, c: false, d: false }; try { sessionStorage.removeItem(SKEY); } catch { /* ignore */ } emit(); };
if (typeof window !== 'undefined') {
  if (!isOnline()) mark({ b: true });
  subscribeNet((on) => { if (!on) mark({ b: true }); else if (scen.b) mark({ d: true }); });
}

export function ask(q: string, lang: AiLang): Answer {
  const a = engine.answer(q, lang);
  mark(isOnline() ? { a: true } : { c: true });
  metrics.times = [...metrics.times, a.ms].slice(-100);
  void put('kv', 'metrics.times', metrics.times);
  emit();
  return a;
}

export async function addDoc(d: Doc) {
  await userDocs.save(d);
  mine = [...mine.filter((x) => x.id !== d.id), d];
  reindex(); emit();
}
export async function removeDoc(id: string) {
  await userDocs.remove(id);
  mine = mine.filter((x) => x.id !== id);
  reindex(); emit();
}
export const myDocs = () => mine;
export const allDocs = () => index.docs();
export const builtin = BUILTIN;

export function useMetrics() {
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => metrics, () => metrics);
}

export function median(xs: number[]) {
  if (!xs.length) return 0;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}
