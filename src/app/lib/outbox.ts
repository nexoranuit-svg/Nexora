/*
 * Outbox: an idea submitted without network is kept on the device (IndexedDB) and sent
 * automatically when the connection returns ("online" event, app start, or the "Sync now" button).
 * Only the idea form uses it: conversations are never sent anywhere.
 */
import { useSyncExternalStore } from 'react';
import { all, del, get, put, uid } from '../ai/store';
import { isOnline, subscribeNet } from './net';

export interface OutItem { id: string; kind: 'idea'; body: unknown; created: number; tries: number }
type Sender = (body: unknown) => Promise<void>;

const senders: Record<string, Sender> = {};
let info = { pending: 0, lastSent: 0, lastError: '', flushing: false };
const subs = new Set<() => void>();
const emit = () => { info = { ...info }; subs.forEach((f) => f()); };

export function registerSender(kind: OutItem['kind'], fn: Sender) { senders[kind] = fn; }

export async function enqueue(kind: OutItem['kind'], body: unknown) {
  const it: OutItem = { id: uid(), kind, body, created: Date.now(), tries: 0 };
  await put('outbox', it.id, it);
  await refresh();
}

export async function refresh() {
  info.pending = (await all<OutItem>('outbox')).length;
  info.lastSent = (await get<number>('kv', 'outbox.lastSent')) ?? info.lastSent;
  emit();
}

/** Send what is waiting. Returns how many items were sent. */
export async function flush(): Promise<number> {
  if (info.flushing || !isOnline()) return 0;
  info.flushing = true; emit();
  let sent = 0;
  try {
    const items = await all<OutItem>('outbox');
    if (items.length && !senders.idea) await import('./api'); // registers the idea sender
    for (const it of items) {
      const fn = senders[it.kind];
      if (!fn) continue;
      try {
        await fn(it.body);
        await del('outbox', it.id);
        sent++;
      } catch (e) {
        info.lastError = e instanceof Error ? e.message : String(e);
        await put('outbox', it.id, { ...it, tries: it.tries + 1 });
        if (e instanceof TypeError) break; // network still down: stop here
      }
    }
    if (sent) { info.lastSent = Date.now(); await put('kv', 'outbox.lastSent', info.lastSent); }
  } finally {
    info.flushing = false;
    await refresh();
  }
  return sent;
}

let started = false;
export function startOutbox() {
  if (started || typeof window === 'undefined') return;
  started = true;
  subscribeNet((on) => { if (on) void flush(); });
  void refresh().then(() => flush());
}

export function useOutbox() {
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => info, () => info);
}
