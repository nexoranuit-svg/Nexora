/* Thin wrapper around the browser's speechSynthesis (no external service). */
export const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

let voicesCache: SpeechSynthesisVoice[] = [];
export function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (!speechSupported) return Promise.resolve([]);
  const v = speechSynthesis.getVoices();
  if (v.length) return Promise.resolve((voicesCache = v));
  return new Promise((res) => {
    const done = () => res((voicesCache = speechSynthesis.getVoices()));
    speechSynthesis.addEventListener('voiceschanged', done, { once: true });
    setTimeout(done, 1200);
  });
}

/** Best voice for a list of BCP-47 prefixes, or undefined if this device has none. */
export function pickVoice(prefixes: string[]): SpeechSynthesisVoice | undefined {
  for (const p of prefixes) {
    const lp = p.toLowerCase();
    const list = voicesCache.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith(lp));
    if (list.length) return list.find((v) => v.localService) ?? list[0];
  }
  return undefined;
}

export function speak(text: string, voice: SpeechSynthesisVoice | undefined, rate: number, on: { start?: () => void; end?: () => void }) {
  if (!speechSupported) { on.end?.(); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/[«»✦]/g, ''));
  if (voice) { u.voice = voice; u.lang = voice.lang; }
  u.rate = rate;
  u.onstart = () => on.start?.();
  u.onend = () => on.end?.();
  u.onerror = () => on.end?.();
  speechSynthesis.speak(u);
}

export const pauseSpeech = () => speechSupported && speechSynthesis.pause();
export const resumeSpeech = () => speechSupported && speechSynthesis.resume();
export const stopSpeech = () => speechSupported && speechSynthesis.cancel();
