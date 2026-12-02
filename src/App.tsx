import { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { VisitProvider } from "./museum/state";
import { IdeasProvider } from "./museum/ideas";
import Museum from "./ui/Museum";

const Admin = lazy(() => import("./pages/Admin"));

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<VisitProvider><IdeasProvider><Museum /></IdeasProvider></VisitProvider>} />
      <Route path="/admin/*" element={<Suspense fallback={<p role="status">…</p>}><div className="admin-shell"><Admin /></div></Suspense>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
