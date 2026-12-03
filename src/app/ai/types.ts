/** Languages of NEXORA AI. `hsn` = Hassaniya (Mauritanian Arabic), written in Arabic script, always marked approximate. */
export type AiLang = 'fr' | 'en' | 'ar' | 'hsn';
export const AI_LANGS: AiLang[] = ['fr', 'en', 'ar', 'hsn'];
export const RTL: Record<AiLang, boolean> = { fr: false, en: false, ar: true, hsn: true };

/** A real reference. NEXORA AI only ever shows sources that exist in its documents: it never makes one up. */
export interface DocSource { title: string; publisher?: string; url: string }

export type DocKind = 'museum' | 'guide' | 'national' | 'user';

/** One entry of the local knowledge base. */
export interface Doc {
  id: string;
  kind: DocKind;
  /** language of `title` and `body` */
  lang: 'fr' | 'en' | 'ar' | 'hsn';
  title: string;
  body: string;
  /** extra words that should find this document (synonyms, other languages) */
  tags?: string;
  /** page of the site to open, e.g. "#/exhibit/crispr" */
  href?: string;
  sources?: DocSource[];
  /** for museum entries: imagined scenario (2027–2046), never presented as a fact */
  scenario?: boolean;
  year?: number;
}

export type Intent = 'greet' | 'help' | 'summarize' | 'translate' | 'quiz' | 'orient' | 'privacy' | 'offline' | 'explain' | 'thanks';

export type Block =
  | { t: 'p'; text: string }
  | { t: 'h'; text: string }
  | { t: 'list'; items: string[] }
  | { t: 'links'; items: { label: string; href: string }[] }
  | { t: 'sources'; items: DocSource[] }
  | { t: 'note'; tone: 'info' | 'warn' | 'scenario'; text: string };

export interface Answer {
  intent: Intent;
  lang: AiLang;
  blocks: Block[];
  /** 0–1: how well the local documents cover the question (shown to the user, never hidden) */
  confidence: number;
  /** ids of the documents used */
  used: string[];
  /** measured with performance.now(), in milliseconds */
  ms: number;
  /** which engine answered — today always the local rule + search engine */
  engine: string;
}

export interface Msg {
  id: string;
  role: 'user' | 'bot';
  text: string;
  answer?: Answer;
  at: number;
  offline?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  lang: AiLang;
  created: number;
  updated: number;
  msgs: Msg[];
}
