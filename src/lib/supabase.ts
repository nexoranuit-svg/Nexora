import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Public values only: the project URL and the *publishable* key (safe in a browser,
// every table is protected by Row Level Security). The service_role / secret key is
// never used anywhere in this frontend.
const URL = import.meta.env.VITE_SUPABASE_URL || "https://vrjsxmgjkqrxaapwyhdi.supabase.co";
const KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_EjAyVWTGNL72wolfqQ1UtQ_9xW6Sf6X";

export const supabase: SupabaseClient = createClient(URL, KEY, {
  auth: { persistSession: true, autoRefreshToken: true, storageKey: "musee-auth" },
});

export const MEDIA_BUCKET = "museum-media";
export const UPLOAD_BUCKET = "idea-uploads";

export function publicMediaUrl(path: string) {
  return supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
}

/** Visitors get an anonymous session (if enabled in the project) for favorites, ratings and progress. */
let anonPromise: Promise<string | null> | null = null;
export function ensureVisitorSession(): Promise<string | null> {
  if (anonPromise) return anonPromise;
  anonPromise = (async () => {
    const { data } = await supabase.auth.getSession();
    if (data.session) return data.session.user.id;
    const { data: d, error } = await supabase.auth.signInAnonymously();
    if (error) { anonPromise = null; return null; }
    return d.user?.id ?? null;
  })();
  return anonPromise;
}

/** Resolves within `ms` or rejects: keeps the UI responsive when the network is slow. */
export function withTimeout<T>(p: PromiseLike<T>, ms = 6000): Promise<T> {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("timeout")), ms);
    Promise.resolve(p).then((v) => { clearTimeout(t); resolve(v); }, (e) => { clearTimeout(t); reject(e); });
  });
}
