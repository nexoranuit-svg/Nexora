/* Small inline icon set (stroke icons, currentColor). */
const P: Record<string, string> = {
  chip: 'M7 7h10v10H7z M10 10h4v4h-4z M9 3v4 M15 3v4 M9 17v4 M15 17v4 M3 9h4 M3 15h4 M17 9h4 M17 15h4',
  dna: 'M7 3c0 6 10 6 10 12s-10 6-10 6 M17 3c0 6-10 6-10 12 M8 7h8 M8 17h8',
  leaf: 'M5 19c0-9 6-14 15-14 0 9-5 15-14 15 M5 19l8-8',
  rocket: 'M12 2c4 3 5 8 4 12l-4 3-4-3c-1-4 0-9 4-12z M12 9a1.5 1.5 0 1 0 0 .1 M8 14l-3 4h4 M16 14l3 4h-4 M10 20l2 2 2-2',
  wheel: 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z M12 3v6 M12 15v6 M3 12h6 M15 12h6',
  book: 'M4 5c3-1 6-1 8 1v14c-2-2-5-2-8-1z M20 5c-3-1-6-1-8 1v14c2-2 5-2 8-1z',
  column: 'M4 21h16 M5 18h14 M6 18V7 M10 18V7 M14 18V7 M18 18V7 M4 7h16 M12 2l9 4H3z',
  spark: 'M12 2l2 7 7 3-7 3-2 7-2-7-7-3 7-3z',
  menu: 'M4 6h16 M4 12h16 M4 18h16',
  close: 'M6 6l12 12 M18 6L6 18',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z M20 20l-4-4',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18',
  sound: 'M4 9h4l5-4v14l-5-4H4z M16 9c1.5 1.5 1.5 4.5 0 6 M18.5 6.5c3 3 3 8 0 11',
  mute: 'M4 9h4l5-4v14l-5-4H4z M16 9l5 6 M21 9l-5 6',
  gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  share: 'M18 5a2 2 0 1 0 0 .1 M6 12a2 2 0 1 0 0 .1 M18 19a2 2 0 1 0 0 .1 M8 11l8-5 M8 13l8 5',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  play: 'M7 4l13 8-13 8z',
  pause: 'M7 4h4v16H7z M14 4h4v16h-4z',
  stop: 'M6 6h12v12H6z',
  repeat: 'M4 12a8 8 0 0 1 14-5l2-2v6h-6l2-2a5 5 0 0 0-9 3 M20 12a8 8 0 0 1-14 5l-2 2v-6h6l-2 2a5 5 0 0 0 9-3',
  chat: 'M4 5h16v11H9l-5 4z',
  voice: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z M5 11a7 7 0 0 0 14 0 M12 18v3',
  dice: 'M4 4h16v16H4z M8.5 8.5h.1 M15.5 15.5h.1 M15.5 8.5h.1 M8.5 15.5h.1 M12 12h.1',
  map: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15 M15 6v15',
  cube: 'M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10',
  swap: 'M7 7h13l-4-4 M17 17H4l4 4',
  send: 'M3 11l18-8-8 18-2-8z',
  external: 'M14 4h6v6 M20 4l-9 9 M18 14v6H4V6h6',
  door: 'M5 21V4l10-2v19 M15 4h4v17 M3 21h18 M12 12h.1',
  check: 'M5 12l5 5L20 7',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z M12 7v5l3 3',
  quiz: 'M9 9a3 3 0 1 1 4 2.8c-.7.3-1 1-1 1.7v.5 M12 18h.1',
  pen: 'M4 20l4-1 11-11-3-3L5 16z M14 6l3 3',
  bulb: 'M9 18h6 M10 21h4 M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.5 1 2.5h6c0-1 .4-1.9 1-2.5A6 6 0 0 0 12 3z',
  info: 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z M12 11v6 M12 7.5h.1',
  download: 'M12 3v12 M7 10l5 5 5-5 M4 20h16',
};

export function Icon({ name, size = 20, className }: { name: string; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={P[name] ?? P.spark} />
    </svg>
  );
}
