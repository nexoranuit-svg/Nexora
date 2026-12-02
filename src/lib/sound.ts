// Small synthesized soundscape (Web Audio): no audio files to download.
let ctx: AudioContext | null = null;
let master: GainNode | null = null;

function ac() {
  if (!ctx) {
    const C = window.AudioContext || (window as any).webkitAudioContext;
    if (!C) return null;
    ctx = new C();
    master = ctx.createGain();
    master.gain.value = 0.18;
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

export function setMuted(m: boolean) {
  if (master && ctx) master.gain.setTargetAtTime(m ? 0 : 0.18, ctx.currentTime, 0.05);
}

/** Rising portal hum over `seconds`, ending with a bright chime. Returns a stop function. */
export function portalSound(seconds: number) {
  const c = ac();
  if (!c || !master) return () => {};
  const t = c.currentTime;
  const nodes: AudioScheduledSourceNode[] = [];
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.9, t + seconds * 0.7);
  g.gain.exponentialRampToValueAtTime(0.0001, t + seconds + 1.2);
  const f = c.createBiquadFilter();
  f.type = "lowpass";
  f.frequency.setValueAtTime(300, t);
  f.frequency.exponentialRampToValueAtTime(4000, t + seconds);
  f.connect(g); g.connect(master);
  for (const [base, type] of [[55, "sawtooth"], [82.5, "triangle"], [110.4, "sine"]] as const) {
    const o = c.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(base, t);
    o.frequency.exponentialRampToValueAtTime(base * 4, t + seconds);
    o.connect(f); o.start(t); o.stop(t + seconds + 1.3);
    nodes.push(o);
  }
  // Chime at the arrival.
  [880, 1318.5, 1760].forEach((fr, i) => {
    const o = c.createOscillator();
    const cg = c.createGain();
    o.type = "sine"; o.frequency.value = fr;
    const at = t + seconds + i * 0.08;
    cg.gain.setValueAtTime(0.0001, at);
    cg.gain.exponentialRampToValueAtTime(0.35, at + 0.02);
    cg.gain.exponentialRampToValueAtTime(0.0001, at + 1.6);
    o.connect(cg); cg.connect(master!); o.start(at); o.stop(at + 1.7);
    nodes.push(o);
  });
  return () => nodes.forEach((n) => { try { n.stop(); } catch { /* already stopped */ } });
}

export function blip(freq = 660) {
  const c = ac();
  if (!c || !master) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.frequency.value = freq; o.type = "sine";
  g.gain.setValueAtTime(0.0001, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.2, c.currentTime + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.25);
  o.connect(g); g.connect(master); o.start(); o.stop(c.currentTime + 0.3);
}
