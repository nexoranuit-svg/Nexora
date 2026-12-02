import { useEffect } from "react";

/**
 * Global motion layer (pure progressive enhancement — without JS every element stays visible):
 *  - scroll reveal with per-group stagger,
 *  - pointer spotlight (--mx / --my) on interactive surfaces,
 *  - "scrolled" state for the sticky header + reading progress (--scroll).
 * Everything is skipped with prefers-reduced-motion or the site's "calm" mode.
 */
const REVEAL = [
  ".past-hero .wrap > *", ".f-hero-text > *", ".f-hero-side", ".f-h2", ".f-spot-grid", ".hall-tile", ".g-tile",
  ".hall-intro", ".toolbar", ".f-filters", ".p-card", ".f-card", ".frise-year", ".f-timeline li", ".f-cta",
  ".tm-head", ".tm-console", ".tm-item", ".fd-hero > *", ".d-hero > *", ".d-side > *", ".fd-grid > *", ".story",
  ".facts", ".sources", ".related", ".bridge", ".lab-grid > *", ".idea", ".site-footer .footer-grid > *", ".quiz-box", ".engage",
].join(",");

const GLOW = ".btn, .btn-ghost, .chip, .hall-tile, .g-tile, .p-card, .f-card, .glass, .frise-item, .tm-console";

const calm = () =>
  document.documentElement.dataset.calm === "true" || matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useMotion(pathname: string) {
  // Scroll reveal — re-scanned whenever the DOM changes (lazy pages, filters, language switch).
  useEffect(() => {
    if (calm() || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("rv-in");
        io.unobserve(e.target);
      }
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });

    const scan = () => {
      const fresh = Array.from(document.querySelectorAll<HTMLElement>(REVEAL)).filter((el) => !el.classList.contains("rv"));
      const groups = new Map<Element | null, number>();
      for (const el of fresh) {
        const n = groups.get(el.parentElement) ?? 0;
        groups.set(el.parentElement, n + 1);
        el.style.setProperty("--rv-d", `${Math.min(n, 8) * 70}ms`);
        el.classList.add("rv");
        io.observe(el);
      }
    };
    scan();
    let raf = 0;
    const mo = new MutationObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(scan); });
    mo.observe(document.getElementById("main") ?? document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); cancelAnimationFrame(raf); };
  }, [pathname]);

  // Pointer spotlight + header state.
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element | null)?.closest?.(GLOW) as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--gx", `${e.clientX - r.left}px`);
      el.style.setProperty("--gy", `${e.clientY - r.top}px`);
    };
    const scroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - innerHeight;
      h.style.setProperty("--scroll", max > 0 ? (scrollY / max).toFixed(4) : "0");
      h.classList.toggle("is-scrolled", scrollY > 12);
    };
    scroll();
    addEventListener("pointermove", move, { passive: true });
    addEventListener("scroll", scroll, { passive: true });
    addEventListener("resize", scroll, { passive: true });
    return () => { removeEventListener("pointermove", move); removeEventListener("scroll", scroll); removeEventListener("resize", scroll); };
  }, []);
}
