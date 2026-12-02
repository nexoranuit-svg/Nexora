// Visitor ideas for 2046: approved ideas come from Supabase (public RPC, public columns only);
// new ideas are inserted as "pending" and only appear publicly after moderation.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { supabase, withTimeout } from "../lib/supabase";

export interface Idea { id: string; title: string; description: string; problem: string; category_id: string; author_name: string | null; mine?: boolean }
export interface NewIdea { title: string; description: string; problem: string; category: string; author: string }

const MINE = "nexora:my-idea";

interface Ideas { wall: Idea[]; loading: boolean; mine: Idea | null; submit: (i: NewIdea) => Promise<"ok" | "error"> }
const Ctx = createContext<Ideas | null>(null);

export function IdeasProvider({ children }: { children: ReactNode }) {
  const [approved, setApproved] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);
  const [mine, setMine] = useState<Idea | null>(() => {
    try { return JSON.parse(localStorage.getItem(MINE) || "null"); } catch { return null; }
  });

  useEffect(() => {
    let alive = true;
    withTimeout(supabase.rpc("approved_ideas"), 8000)
      .then(({ data }) => { if (alive && Array.isArray(data)) setApproved(data as Idea[]); })
      .catch(() => { /* offline: the wall shows the visitor's own idea only */ })
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, []);

  const submit = useCallback(async (i: NewIdea) => {
    const row = {
      title: i.title.trim(), description: i.description.trim(), problem: i.problem.trim(),
      category_id: i.category, world: "future", author_name: i.author.trim() || null,
    };
    try {
      const { error } = await withTimeout(supabase.from("submissions").insert(row), 10000);
      if (error) return "error";
    } catch { return "error"; }
    const m: Idea = { id: "mine", title: row.title, description: row.description, problem: row.problem, category_id: row.category_id, author_name: row.author_name, mine: true };
    setMine(m);
    try { localStorage.setItem(MINE, JSON.stringify(m)); } catch { /* ignore */ }
    return "ok";
  }, []);

  const wall = useMemo(() => (mine ? [mine, ...approved.filter((a) => a.title !== mine.title)] : approved), [mine, approved]);
  const value = useMemo(() => ({ wall, loading, mine, submit }), [wall, loading, mine, submit]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useIdeas() {
  const c = useContext(Ctx);
  if (!c) throw new Error("IdeasProvider missing");
  return c;
}

/** Limits that mirror the database constraints on public.submissions. */
export const IDEA_LIMITS = { title: [3, 100], description: [10, 1200], problem: [5, 600], author: [0, 60] } as const;
