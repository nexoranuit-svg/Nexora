import { lazy, Suspense, useEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { useStore } from "./lib/store";
import { supabase } from "./lib/supabase";
import { useI18n } from "./i18n";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import Portal from "./pages/Portal";
import { useMotion } from "./lib/motion";

const Past = lazy(() => import("./pages/Past"));
const Future = lazy(() => import("./pages/Future"));
const Detail = lazy(() => import("./pages/Detail"));
const Lab = lazy(() => import("./pages/Lab"));
const Admin = lazy(() => import("./pages/Admin"));
const NotFound = lazy(() => import("./pages/NotFound"));

export type Theme = "portal" | "past" | "future" | "admin";
export function themeOf(path: string): Theme {
  if (path === "/") return "portal";
  if (path.startsWith("/passe")) return "past";
  if (path.startsWith("/admin")) return "admin";
  return "future";
}

export default function App() {
  const { pathname } = useLocation();
  const { progress, decay, prefs } = useStore();
  const { t, lang } = useI18n();
  const theme = themeOf(pathname);
  const main = useRef<HTMLElement>(null);
  useMotion(pathname);

  useEffect(() => { document.documentElement.dataset.world = theme; }, [theme]);

  // Scroll to top and move focus on navigation (keyboard / screen-reader friendly).
  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  // Anonymous, aggregate page-view counter (no personal data).
  useEffect(() => {
    if (theme === "admin") return;
    const slug = pathname.split("/")[2];
    const world = theme === "portal" ? "portal" : pathname.startsWith("/labo") ? "lab" : theme;
    supabase.from("page_views").insert({ path: pathname.slice(0, 200), world, invention_slug: slug ?? null }).then(() => {}, () => {});
  }, [pathname, theme]);

  // Future Memory fades while you are in the future (1 % / 4 s, only when the tab is visible).
  useEffect(() => {
    if (theme !== "future") return;
    const id = window.setInterval(() => { if (document.visibilityState === "visible") decay(1); }, 4000);
    return () => clearInterval(id);
  }, [theme, decay]);

  const fade = theme === "future" && !prefs.nofade ? (1 - progress.memory / 100) : 0;

  return (
    <div className={`app theme-${theme} lang-${lang}`} style={{ ["--fade" as string]: fade.toFixed(3) }}>
      <a className="skip" href="#main">{t("skip")}</a>
      {theme !== "portal" && <Header theme={theme} />}
      <main id="main" ref={main} tabIndex={-1}>
        <div className={theme === "portal" ? undefined : "page-enter"} key={pathname}>
        <Suspense fallback={<div className="loading" role="status">{t("loading")}</div>}>
          <Routes>
            <Route path="/" element={<Portal />} />
            <Route path="/passe" element={<Past />} />
            <Route path="/passe/:slug" element={<Detail world="past" />} />
            <Route path="/futur" element={<Future />} />
            <Route path="/futur/:slug" element={<Detail world="future" />} />
            <Route path="/labo" element={<Lab />} />
            <Route path="/admin/*" element={<Admin />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        </div>
      </main>
      {theme !== "admin" && <Footer theme={theme} />}
      <Toast />
    </div>
  );
}
