import type { L } from "../i18n";

export interface HistoryExhibit {
  id: string;
  model: string;
  /** Large objects sit on an open platform, small ones in a glass case. */
  size: "case" | "platform";
  year: number;
  title: L;
  date: L;
  by: L;
  context: L;
  how: L;
  contribution: L;
  /** English Wikipedia article whose lead photo illustrates the real object. */
  wiki: string | null;
  sources: [string, string][];
}
export interface HistoryHall { id: string; name: L; intro: L; exhibits: HistoryExhibit[] }

export interface FutureExhibit {
  id: string;
  model: string;
  year: number;
  maturity: 1 | 2 | 3 | 4 | 5;
  title: L;
  problem: L;
  principle: L;
  foundations: L;
  benefits: L;
  limits: L;
}
export interface FutureGallery { id: string; category: string; name: L; intro: L; exhibits: FutureExhibit[] }
