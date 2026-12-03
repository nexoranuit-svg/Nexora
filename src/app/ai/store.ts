/*
 * Local storage for NEXORA AI, on IndexedDB (no library: ~2 kB).
 * Stores: conversations, user documents, outbox (sends waiting for the network), kv (small settings/metrics).
 * If IndexedDB is unavailable (some private modes, old Safari), falls back to memory and says so in the UI.
 */
import type { Conversation, Doc } from './types';

const DB = 'nexora-ai';
const VERSION = 1;
type StoreName = 'convs' | 'docs' | 'outbox' | 'kv';

let dbp: Promise<IDBDatabase | null> | null = null;
const mem: Record<StoreName, Map<string, unknown>> = { convs: new Map(), docs: new Map(), outbox: new Map(), kv: new Map() };
export let persistentStore = true;

function open(): Promise<IDBDatabase | null> {
  if (dbp) return dbp;
  dbp = new Promise((resolve) => {
    try {
      if (!('indexedDB' in globalThis)) { persistentStore = false; return resolve(null); }
      const req = indexedDB.open(DB, VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        for (const s of ['convs', 'docs', 'outbox', 'kv'] as StoreName[]) if (!db.objectStoreNames.contains(s)) db.createObjectStore(s);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => { persistentStore = false; resolve(null); };
      req.onblocked = () => { persistentStore = false; resolve(null); };
    } catch { persistentStore = false; resolve(null); }
  });
  return dbp;
}

function run<T>(store: StoreName, mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest): Promise<T> {
  return open().then((db) => new Promise<T>((resolve, reject) => {
    if (!db) return reject(new Error('no-idb'));
    const tx = db.transaction(store, mode);
    const req = fn(tx.objectStore(store));
    tx.oncomplete = () => resolve(req.result as T);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  }));
}

export async function put<T>(store: StoreName, key: string, value: T): Promise<void> {
  try { await run(store, 'readwrite', (s) => s.put(value, key)); } catch { mem[store].set(key, value); }
}
export async function get<T>(store: StoreName, key: string): Promise<T | undefined> {
  try { return await run<T>(store, 'readonly', (s) => s.get(key)); } catch { return mem[store].get(key) as T | undefined; }
}
export async function del(store: StoreName, key: string): Promise<void> {
  try { await run(store, 'readwrite', (s) => s.delete(key)); } catch { mem[store].delete(key); }
}
export async function all<T>(store: StoreName): Promise<T[]> {
  try { return await run<T[]>(store, 'readonly', (s) => s.getAll()); } catch { return [...mem[store].values()] as T[]; }
}
export async function clear(store: StoreName): Promise<void> {
  try { await run(store, 'readwrite', (s) => s.clear()); } catch { mem[store].clear(); }
}
export async function keys(store: StoreName): Promise<string[]> {
  try { return (await run<IDBValidKey[]>(store, 'readonly', (s) => s.getAllKeys())).map(String); } catch { return [...mem[store].keys()]; }
}

/* ── typed helpers ── */
export const convs = {
  list: async () => (await all<Conversation>('convs')).sort((a, b) => b.updated - a.updated),
  save: (c: Conversation) => put('convs', c.id, c),
  remove: (id: string) => del('convs', id),
  clear: () => clear('convs'),
};
export const userDocs = {
  list: async () => (await all<Doc>('docs')).sort((a, b) => a.title.localeCompare(b.title)),
  save: (d: Doc) => put('docs', d.id, d),
  remove: (id: string) => del('docs', id),
};

/** Write then read back a value: used by the offline self-test. */
export async function selfTest(): Promise<boolean> {
  const k = 'selftest';
  const v = String(Date.now());
  await put('kv', k, v);
  const back = await get<string>('kv', k);
  await del('kv', k);
  return back === v && persistentStore;
}

export const uid = () => (globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`);
