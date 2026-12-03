import type { ContentLang } from '../i18n/languages';

export type RoomId = 'tech' | 'health' | 'planet' | 'space' | 'mobility' | 'knowledge' | 'culture' | 'future';
export type Era = 'past' | 'present' | 'future';
export type Kind = 'invention' | 'discovery' | 'exploration' | 'agreement' | 'concept';
export type T3 = { fr: string; en: string; ar: string };

export interface Source {
  label: string;
  url: string;
}

/** Only legally embeddable videos whose identifiers have been checked by a human. */
export interface Video {
  provider: 'youtube';
  id: string;
  title: string;
  credit: string;
}

/** Text of one exhibit sheet in one language. */
export interface WorkText {
  name: string;
  category: string;
  place: string;
  overview: string;
  context: string;
  origin: string;
  people: string;
  problem: string;
  how: string;
  tech: string[];
  milestones: string[];
  innovations: string;
  importance: string;
  advantages: string[];
  limits: string[];
  risks: string[];
  economic: string;
  social: string;
  environmental?: string;
  evolution: string;
  future: string;
  anecdote: string;
  takeaways: string[];
  tip: string;
  alt: string;
}

export interface Work {
  id: string;
  year: number;
  /** thematic room (1–7). Fiction works also appear in room 8. */
  room: Exclude<RoomId, 'future'>;
  kind: Kind;
  importance: 1 | 2 | 3;
  fiction?: boolean;
  /** fiction only: 1–5, how close current research is */
  feasibility?: number;
  /** id of the illustration drawn for this work (src/h46/art) */
  art: string;
  /** search terms for Wikimedia Commons / documentaries (English) */
  query: string;
  sources: Source[];
  videos?: Video[];
  /** matching exhibit in the original 3D wing, if any */
  link3d?: string;
  fr: WorkText;
  en: WorkText;
}

export interface Room {
  id: RoomId;
  n: number;
  icon: string;
  hue: string;
  name: T3;
  intro: T3;
}

export type ContentText = Partial<WorkText>;
export type ByLang<T> = Partial<Record<ContentLang, T>>;
