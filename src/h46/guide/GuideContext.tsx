import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useI18n } from '../i18n';
import { langInfo } from '../i18n';
import { usePersisted } from '../store';
import { ROOMS, WORKS, t3, textOf, workById, worksOfRoom, worksOfYear, type Work } from '../data';
import { go } from '../router';
import { answer } from './brain';
import { loadVoices, pauseSpeech, pickVoice, resumeSpeech, speak, speechSupported, stopSpeech } from './speech';

export type GuideState = 'welcome' | 'speaking' | 'listening' | 'thinking' | 'explaining' | 'surprised' | 'pointing';
export type GuideMode = 'choose' | 'voice' | 'text';
export interface Msg { id: number; from: 'guide' | 'me'; text: string; work?: string }
interface Step { text: string; work?: string; room?: string }

interface GuideApi {
  visible: boolean;
  setVisible: (v: boolean) => void;
  open: boolean;
  setOpen: (v: boolean) => void;
  side: 'left' | 'right';
  toggleSide: () => void;
  mode: GuideMode;
  setMode: (m: GuideMode) => void;
  state: GuideState;
  messages: Msg[];
  ask: (q: string) => void;
  setListening: (b: boolean) => void;
  current?: Work;
  setCurrent: (id?: string) => void;
  /* tour */
  tour: { steps: Step[]; i: number; playing: boolean; paused: boolean } | null;
  startTour: (kind: 'museum' | 'room' | 'year' | 'work', arg?: string | number) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  repeat: () => void;
  nextStep: () => void;
  quit: () => void;
  rate: number;
  setRate: (r: number) => void;
  voiceNote: string | null;
  say: (text: string, work?: string) => void;
}

const Ctx = createContext<GuideApi | null>(null);
export const useGuide = () => useContext(Ctx)!;

let nid = 0;

export function GuideProvider({ children }: { children: ReactNode }) {
  const { t, info, content } = useI18n();
  const [visible, setVisible] = usePersisted('guide.visible', true);
  const [side, setSide] = usePersisted<'left' | 'right'>('guide.side', 'right');
  const [open, setOpen] = useState(false);
  const [mode, setModeState] = useState<GuideMode>('choose');
  const [state, setState] = useState<GuideState>('welcome');
  const [messages, setMessages] = useState<Msg[]>([]);
  const [currentId, setCurrentId] = useState<string | undefined>();
  const [tour, setTour] = useState<GuideApi['tour']>(null);
  const [rate, setRate] = usePersisted('guide.rate', 1);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const voice = useRef<SpeechSynthesisVoice | undefined>();
  const tourRef = useRef(tour);
  tourRef.current = tour;
  const current = currentId ? workById(currentId) : undefined;

  const push = useCallback((m: Omit<Msg, 'id'>) => setMessages((a) => [...a.slice(-60), { ...m, id: ++nid }]), []);

  /* choose a voice for the visitor's language; fall back to the content language, then to text mode */
  const prepareVoice = useCallback(async (): Promise<boolean> => {
    if (!speechSupported) return false;
    await loadVoices();
    let v = pickVoice(info.speech);
    let note: string | null = null;
    if (!v) {
      v = pickVoice(langInfo(content).speech);
      if (v) note = t('g.voiceOther', { lang: langInfo(content).native });
    }
    voice.current = v;
    setVoiceNote(note);
    return !!v;
  }, [info, content, t]);

  const setMode = useCallback(async (m: GuideMode) => {
    if (m === 'voice') {
      const ok = await prepareVoice();
      if (!ok) {
        setModeState('text');
        push({ from: 'guide', text: t('g.noVoice') });
        return;
      }
    } else stopSpeech();
    setModeState(m);
  }, [prepareVoice, push, t]);

  useEffect(() => { if (mode === 'voice') void prepareVoice(); }, [info.code]); // eslint-disable-line react-hooks/exhaustive-deps

  const say = useCallback((text: string, work?: string, after?: () => void) => {
    push({ from: 'guide', text, work });
    if (mode === 'voice') {
      speak(text, voice.current, rate, {
        start: () => setState('speaking'),
        end: () => { setState('explaining'); after?.(); },
      });
    } else {
      setState('speaking');
      window.setTimeout(() => { setState('explaining'); after?.(); }, Math.min(2500, 400 + text.length * 12));
    }
  }, [mode, rate, push]);

  const ask = useCallback((q: string) => {
    if (!q.trim()) return;
    push({ from: 'me', text: q });
    setState('thinking');
    window.setTimeout(() => {
      const a = answer(q, { current, content, t });
      setState(a.state);
      say(a.text, a.work?.id);
    }, 450);
  }, [push, current, content, t, say]);

  /* ───── guided tours ───── */
  const workStep = useCallback((w: Work): Step[] => {
    const x = textOf(w, content);
    return [
      { text: t('g.goTo', { name: x.name }), work: w.id },
      { text: `${t('g.present', { name: x.name, year: w.year })} ${x.overview}${w.fiction ? ' ' + t('g.fictionWarn') : ''}`, work: w.id },
      { text: `${t('w.guideTip')} : ${x.tip}`, work: w.id },
    ];
  }, [content, t]);

  const buildSteps = useCallback((kind: 'museum' | 'room' | 'year' | 'work', arg?: string | number): Step[] => {
    if (kind === 'room') {
      const r = ROOMS.find((x) => x.id === arg) ?? ROOMS[0];
      return [
        { text: t('g.roomIntro', { room: t3(r.name, content), intro: t3(r.intro, content) }), room: r.id },
        ...worksOfRoom(r.id).flatMap(workStep),
        { text: t('g.tourEnd') },
      ];
    }
    if (kind === 'year') {
      const y = Number(arg);
      return [...worksOfYear(y).flatMap(workStep), { text: t('g.tourEnd') }];
    }
    if (kind === 'work') {
      const w = workById(String(arg));
      return w ? [...workStep(w).slice(1), { text: t('g.continue') }] : [];
    }
    // museum: one highlight per room
    const highlights = ROOMS.map((r) => worksOfRoom(r.id).sort((a, b) => b.importance - a.importance)[0]).filter(Boolean);
    return [
      { text: t('g.hello') },
      { text: t('g.intro', { n: WORKS.length }) },
      ...highlights.flatMap((w) => workStep(w).slice(0, 2)),
      { text: t('g.tourEnd') },
    ];
  }, [content, t, workStep]);

  const playStep = useCallback((i: number) => {
    const cur = tourRef.current;
    if (!cur) return;
    const s = cur.steps[i];
    if (!s) { setTour(null); return; }
    setTour({ ...cur, i, playing: true, paused: false });
    if (s.work) { setState('pointing'); go('work', s.work); }
    else if (s.room) go('room', s.room);
    say(s.text, s.work, () => {
      const now = tourRef.current;
      if (!now || now.paused || now.i !== i) return;
      if (mode === 'voice') window.setTimeout(() => {
        const n = tourRef.current;
        if (n && !n.paused && n.i === i) playStep(i + 1);
      }, 700);
      else setTour((tt) => (tt ? { ...tt, playing: false } : tt));
    });
  }, [say, mode]);

  const startTour = useCallback((kind: 'museum' | 'room' | 'year' | 'work', arg?: string | number) => {
    const steps = buildSteps(kind, arg);
    const tt = { steps, i: 0, playing: true, paused: false };
    tourRef.current = tt;
    setTour(tt);
    setOpen(true);
    window.setTimeout(() => playStep(0), 50);
  }, [buildSteps, playStep]);

  const api = useMemo<GuideApi>(() => ({
    visible, setVisible: (v) => { setVisible(v); if (!v) { stopSpeech(); setOpen(false); } },
    open, setOpen,
    side, toggleSide: () => setSide(side === 'right' ? 'left' : 'right'),
    mode, setMode: (m) => void setMode(m),
    state, messages, ask,
    setListening: (b) => setState(b ? 'listening' : 'welcome'),
    current, setCurrent: setCurrentId,
    tour, startTour,
    pause: () => { pauseSpeech(); setTour((x) => (x ? { ...x, paused: true } : x)); },
    resume: () => {
      setTour((x) => (x ? { ...x, paused: false } : x));
      if (mode === 'voice' && speechSupported && speechSynthesis.paused) resumeSpeech();
      else if (tourRef.current) { tourRef.current = { ...tourRef.current, paused: false }; playStep(tourRef.current.i + (mode === 'text' ? 1 : 0)); }
    },
    stop: () => { stopSpeech(); setTour((x) => (x ? { ...x, paused: true, playing: false } : x)); },
    repeat: () => { if (tourRef.current) { stopSpeech(); playStep(tourRef.current.i); } },
    nextStep: () => { if (tourRef.current) { stopSpeech(); playStep(tourRef.current.i + 1); } },
    quit: () => { stopSpeech(); tourRef.current = null; setTour(null); setState('welcome'); },
    rate, setRate,
    voiceNote,
    say: (text, work) => say(text, work),
  }), [visible, setVisible, open, side, setSide, mode, setMode, state, messages, ask, current, tour, startTour, playStep, rate, setRate, voiceNote, say]);

  useEffect(() => () => { stopSpeech(); }, []);
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}
