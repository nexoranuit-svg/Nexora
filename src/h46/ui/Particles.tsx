import { useEffect, useRef } from 'react';
import { usePrefs } from '../store';

/** Slow golden dust floating in the museum. Disabled with "reduce motion" or "light effects". */
export function Particles({ density = 1, violet = false }: { density?: number; violet?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [prefs] = usePrefs();
  const off = prefs.reduceMotion || prefs.lightFx;
  useEffect(() => {
    const c = ref.current;
    if (!c || off) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const resize = () => {
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const n = Math.round(Math.min(70, (w * h) / 22000) * density);
    const ps = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.6 + 0.4,
      vy: -(Math.random() * 0.25 + 0.05), vx: (Math.random() - 0.5) * 0.15, p: Math.random() * 6.28,
    }));
    const col = violet ? '200,160,255' : '243,212,140';
    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.x += p.vx; p.y += p.vy; p.p += 0.02;
        if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
        const a = 0.35 + Math.sin(p.p) * 0.3;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${col},${a})`;
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    };
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden) loop(); };
    loop();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', vis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', vis);
    };
  }, [off, density, violet]);
  if (off) return null;
  return <canvas ref={ref} className="h-particles" aria-hidden="true" />;
}
