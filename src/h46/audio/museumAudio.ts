/* Museum sound engine: everything is synthesised with WebAudio (no files to download).
 * The AudioContext is only created after a user gesture (the door click), as browsers require.
 * Three buses: master ← music + sfx, each with its own volume. */
import { storage } from '../store';

export interface SoundPrefs {
  master: number;
  music: number;
  sfx: number;
  muted: boolean;
}
export const DEFAULT_SOUND: SoundPrefs = { master: 0.8, music: 0.35, sfx: 0.8, muted: false };

type Caption = { key: string; ms: number };

class MuseumAudio {
  ctx: AudioContext | null = null;
  private master!: GainNode;
  private music!: GainNode;
  private sfx!: GainNode;
  private noise!: AudioBuffer;
  private pad: { stop: () => void } | null = null;
  prefs: SoundPrefs = storage.get('sound', DEFAULT_SOUND);

  /** Must be called from a click/keyboard handler. Returns false if WebAudio is unavailable. */
  unlock(): boolean {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return true;
    }
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return false;
    try {
      const ctx = new AC();
      this.ctx = ctx;
      this.master = ctx.createGain();
      const comp = ctx.createDynamicsCompressor();
      this.master.connect(comp).connect(ctx.destination);
      this.music = ctx.createGain();
      this.sfx = ctx.createGain();
      this.music.connect(this.master);
      this.sfx.connect(this.master);
      const len = ctx.sampleRate * 2;
      this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.apply();
      return true;
    } catch {
      return false;
    }
  }

  setPrefs(p: Partial<SoundPrefs>) {
    this.prefs = { ...this.prefs, ...p };
    storage.set('sound', this.prefs);
    this.apply();
  }

  private apply() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const p = this.prefs;
    this.master.gain.setTargetAtTime(p.muted ? 0 : p.master, t, 0.05);
    this.music.gain.setTargetAtTime(p.music, t, 0.1);
    this.sfx.gain.setTargetAtTime(p.sfx, t, 0.05);
  }

  private caption(c: Caption) {
    window.dispatchEvent(new CustomEvent('h46-caption', { detail: c }));
  }

  private get ok() {
    return !!this.ctx && !this.prefs.muted;
  }

  private env(g: GainNode, t: number, a: number, peak: number, d: number) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }

  private tone(freq: number, at: number, dur: number, type: OscillatorType = 'sine', vol = 0.2, bus = this.sfx, glide?: number) {
    const c = this.ctx!;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, at);
    if (glide) o.frequency.exponentialRampToValueAtTime(glide, at + dur);
    this.env(g, at, Math.min(0.02, dur / 4), vol, dur);
    o.connect(g).connect(bus);
    o.start(at);
    o.stop(at + dur + 0.05);
  }

  private burst(at: number, dur: number, f: number, q: number, vol: number, type: BiquadFilterType = 'bandpass', sweepTo?: number) {
    const c = this.ctx!;
    const s = c.createBufferSource();
    s.buffer = this.noise;
    const bf = c.createBiquadFilter();
    bf.type = type;
    bf.frequency.setValueAtTime(f, at);
    if (sweepTo) bf.frequency.exponentialRampToValueAtTime(sweepTo, at + dur);
    bf.Q.value = q;
    const g = c.createGain();
    this.env(g, at, Math.min(0.01, dur / 5), vol, dur);
    s.connect(bf).connect(g).connect(this.sfx);
    s.start(at, Math.random());
    s.stop(at + dur + 0.05);
  }

  /* ───── Door sequence ───── */
  lightsOn() {
    if (!this.ok) return;
    const t = this.ctx!.currentTime;
    [261.6, 329.6, 392, 523.3].forEach((f, i) => this.tone(f, t + i * 0.12, 1.6, 'sine', 0.06));
  }
  mechanism(count = 8) {
    if (!this.ok) return;
    const t = this.ctx!.currentTime;
    for (let i = 0; i < count; i++) {
      this.burst(t + i * 0.11, 0.04, 3200 + (i % 3) * 600, 8, 0.35);
      this.tone(140 + (i % 2) * 30, t + i * 0.11, 0.08, 'square', 0.03);
    }
    this.caption({ key: 'door.cap.mech', ms: 1600 });
  }
  lock(i = 0) {
    if (!this.ok) return;
    const t = this.ctx!.currentTime;
    this.tone(90 - i * 6, t, 0.35, 'triangle', 0.35, this.sfx, 45);
    this.burst(t, 0.12, 900, 2, 0.5, 'lowpass');
    this.burst(t + 0.02, 0.05, 4000, 6, 0.2);
    if (i === 0) this.caption({ key: 'door.cap.lock', ms: 1800 });
  }
  bolt() {
    if (!this.ok) return;
    const t = this.ctx!.currentTime;
    this.burst(t, 0.45, 1800, 3, 0.22, 'bandpass', 500);
    this.tone(70, t + 0.42, 0.25, 'sine', 0.3);
  }
  creak(dur = 3) {
    if (!this.ok) return;
    const c = this.ctx!;
    const t = c.currentTime;
    const o = c.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(70, t);
    o.frequency.linearRampToValueAtTime(115, t + dur * 0.4);
    o.frequency.linearRampToValueAtTime(60, t + dur);
    const lfo = c.createOscillator();
    lfo.frequency.value = 13;
    const lg = c.createGain();
    lg.gain.value = 9;
    lfo.connect(lg).connect(o.frequency);
    const bf = c.createBiquadFilter();
    bf.type = 'bandpass';
    bf.frequency.value = 600;
    bf.Q.value = 4;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.12, t + 0.4);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(bf).connect(g).connect(this.sfx);
    o.start(t); lfo.start(t);
    o.stop(t + dur + 0.1); lfo.stop(t + dur + 0.1);
    this.burst(t, dur, 120, 0.7, 0.3, 'lowpass');
    this.caption({ key: 'door.cap.creak', ms: dur * 1000 });
  }
  rumble(dur = 2.5) {
    if (!this.ok) return;
    const t = this.ctx!.currentTime;
    this.tone(42, t, dur, 'sine', 0.35);
    this.burst(t, dur, 90, 0.5, 0.25, 'lowpass');
  }
  travel(dur = 2.6) {
    if (!this.ok) return;
    const t = this.ctx!.currentTime;
    this.burst(t, dur, 200, 1.2, 0.35, 'bandpass', 6000);
    this.tone(110, t, dur, 'sawtooth', 0.05, this.sfx, 880);
    [523.3, 659.3, 784, 1046.5, 1318.5].forEach((f, i) => this.tone(f, t + dur * 0.55 + i * 0.09, 1.4, 'sine', 0.07));
    this.caption({ key: 'door.cap.travel', ms: dur * 1000 });
  }

  /* ───── Showcase & navigation ───── */
  showcaseOpen() {
    if (!this.ok) return;
    const t = this.ctx!.currentTime;
    this.burst(t, 0.06, 2500, 5, 0.3);
    this.burst(t + 0.12, 0.06, 2000, 5, 0.25);
    this.burst(t + 0.2, 0.9, 700, 1, 0.12, 'bandpass', 2400);
    this.caption({ key: 'w.cap.open', ms: 1200 });
  }
  reveal() {
    if (!this.ok) return;
    const t = this.ctx!.currentTime;
    [392, 493.9, 587.3, 784].forEach((f, i) => this.tone(f, t + i * 0.07, 1.8, 'sine', 0.08));
    this.tone(1568, t + 0.3, 1.2, 'triangle', 0.03);
    this.caption({ key: 'w.cap.reveal', ms: 1400 });
  }
  close() {
    if (!this.ok) return;
    const t = this.ctx!.currentTime;
    this.burst(t, 0.4, 2400, 1, 0.12, 'bandpass', 500);
    this.tone(220, t + 0.3, 0.3, 'triangle', 0.08);
  }
  transition() {
    if (!this.ok) return;
    const t = this.ctx!.currentTime;
    this.burst(t, 0.5, 400, 0.8, 0.08, 'bandpass', 2200);
  }
  click() {
    if (!this.ok) return;
    this.tone(880, this.ctx!.currentTime, 0.08, 'sine', 0.05);
  }
  success() {
    if (!this.ok) return;
    const t = this.ctx!.currentTime;
    [523.3, 659.3, 784].forEach((f, i) => this.tone(f, t + i * 0.08, 0.5, 'sine', 0.08));
  }
  fail() {
    if (!this.ok) return;
    const t = this.ctx!.currentTime;
    this.tone(220, t, 0.3, 'triangle', 0.08, this.sfx, 160);
  }

  /** Slow evolving pad (discreet background music). */
  startMusic() {
    if (!this.ctx || this.pad) return;
    const c = this.ctx;
    const out = c.createGain();
    out.gain.value = 0;
    out.gain.setTargetAtTime(0.16, c.currentTime, 3);
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 900;
    out.connect(lp).connect(this.music);
    const chords = [[130.8, 196, 261.6, 329.6], [110, 164.8, 220, 277.2], [146.8, 220, 293.7, 349.2], [123.5, 185, 246.9, 311.1]];
    const voices = chords[0].map((f, i) => {
      const o = c.createOscillator();
      o.type = i % 2 ? 'triangle' : 'sine';
      o.frequency.value = f;
      const det = c.createOscillator();
      det.frequency.value = 0.07 + i * 0.03;
      const dg = c.createGain();
      dg.gain.value = 2;
      det.connect(dg).connect(o.detune);
      const g = c.createGain();
      g.gain.value = 0.25;
      o.connect(g).connect(out);
      o.start(); det.start();
      return { o, det };
    });
    let k = 0;
    const timer = window.setInterval(() => {
      k = (k + 1) % chords.length;
      voices.forEach((v, i) => v.o.frequency.setTargetAtTime(chords[k][i], c.currentTime, 1.6));
    }, 9000);
    this.pad = {
      stop: () => {
        window.clearInterval(timer);
        out.gain.setTargetAtTime(0, c.currentTime, 0.8);
        window.setTimeout(() => voices.forEach((v) => { v.o.stop(); v.det.stop(); }), 3000);
      },
    };
  }
  stopMusic() {
    this.pad?.stop();
    this.pad = null;
  }
  get musicOn() {
    return !!this.pad;
  }
}

export const audio = new MuseumAudio();
