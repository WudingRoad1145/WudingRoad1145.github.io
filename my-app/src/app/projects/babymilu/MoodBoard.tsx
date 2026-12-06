"use client";

import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import c from "./case.module.css";

/*
 * The CMF mood board, made playable. Product stickers are cut out of Yan's
 * own photos from beauty stores; the words are her description of the feel.
 * x/y place each item's centre as a percentage of the board on desktop;
 * m is the same for the narrow (phone) board. w is width as % of the board.
 */
type Item = {
  id: string;
  label: string;
  x: number;
  y: number;
  m: [number, number];
  r: number;
  src?: string;
  w?: number;
};

const start: Item[] = [
  { id: "milu", src: "cmf-milu", w: 17, x: 51, y: 52, m: [50, 50], r: -2, label: "BabyMilu, the plush" },
  { id: "laneige", src: "cmf-laneige", w: 14, x: 17, y: 30, m: [21, 19], r: -8, label: "Laneige: glossy pale blue, with cushiony corners" },
  { id: "rarebeauty", src: "cmf-rarebeauty", w: 13, x: 35, y: 24, m: [78, 17], r: 6, label: "Rare Beauty: a matte dusty-rose pebble" },
  { id: "prada-triangle", src: "cmf-prada-triangle", w: 16, x: 78, y: 24, m: [50, 87], r: 5, label: "Prada: a matte pale-green triangle with an embossed logo" },
  { id: "glossier", src: "cmf-glossier", w: 9, x: 10, y: 68, m: [11, 55], r: 4, label: "Glossier You bottle: milky pink glass with a thumb-shaped dent" },
  { id: "prada-pill", src: "cmf-prada-pill", w: 5.5, x: 27, y: 72, m: [22, 84], r: -20, label: "Prada: a matte pale-green pill" },
  { id: "glowrecipe", src: "cmf-glowrecipe", w: 5.5, x: 67, y: 70, m: [89, 52], r: 8, label: "Glow Recipe toner: translucent pink" },
  { id: "soldejaneiro", src: "cmf-soldejaneiro", w: 12, x: 86, y: 68, m: [80, 84], r: -6, label: "Sol de Janeiro jar: candy-bright yellow gloss" },
  { id: "w-dreamcore", x: 54, y: 11, m: [50, 5], r: -3, label: "a little dreamcore" },
  { id: "w-warm", x: 65, y: 42, m: [74, 34], r: 4, label: "warm" },
  { id: "w-familiar", x: 36, y: 48, m: [27, 37], r: -5, label: "familiar" },
  { id: "w-matte", x: 92, y: 44, m: [88, 70], r: 6, label: "matte" },
  { id: "w-soft", x: 8, y: 44, m: [12, 74], r: -6, label: "soft" },
  { id: "w-caring", x: 45, y: 87, m: [36, 71], r: 3, label: "caring" },
  { id: "w-energetic", x: 76, y: 89, m: [65, 69], r: -4, label: "energetic" },
];

export const materialReferences = start.filter(item => item.src && item.id !== "milu");

const clamp = (v: number) => Math.min(96, Math.max(4, v));

export default function MoodBoard() {
  const board = useRef<HTMLDivElement>(null);
  const grab = useRef<{ id: string; dx: number; dy: number } | null>(null);
  const [items, setItems] = useState(start);
  const [order, setOrder] = useState(start.map((i) => i.id));
  const [moved, setMoved] = useState(false);

  const toFront = (id: string) =>
    setOrder((o) => [...o.filter((x) => x !== id), id]);

  // One position for whichever layout is showing; both layouts follow it.
  const place = (id: string, x: number, y: number) => {
    const nx = clamp(x);
    const ny = clamp(y);
    setItems((list) =>
      list.map((it) =>
        it.id === id ? { ...it, x: nx, y: ny, m: [nx, ny] } : it,
      ),
    );
    setMoved(true);
  };

  // Positions as % of the board, read from the page so they match the layout.
  const pct = (clientX: number, clientY: number) => {
    const rect = board.current!.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * 100,
      y: ((clientY - rect.top) / rect.height) * 100,
    };
  };
  const centre = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return pct(r.left + r.width / 2, r.top + r.height / 2);
  };

  const down = (e: PointerEvent<HTMLButtonElement>, it: Item) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = pct(e.clientX, e.clientY);
    const at = centre(e.currentTarget);
    grab.current = { id: it.id, dx: p.x - at.x, dy: p.y - at.y };
    toFront(it.id);
  };
  const drag = (e: PointerEvent<HTMLButtonElement>, it: Item) => {
    const g = grab.current;
    if (!g || g.id !== it.id) return;
    const p = pct(e.clientX, e.clientY);
    place(it.id, p.x - g.dx, p.y - g.dy);
  };
  const up = () => {
    grab.current = null;
  };
  const keys = (e: KeyboardEvent<HTMLButtonElement>, it: Item) => {
    const step = e.shiftKey ? 6 : 2;
    const delta: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const d = delta[e.key];
    if (!d) return;
    e.preventDefault();
    e.stopPropagation();
    const at = centre(e.currentTarget);
    toFront(it.id);
    place(it.id, at.x + d[0], at.y + d[1]);
  };

  return (
    <div className={c.mood}>
      <div
        ref={board}
        className={c.moodBoard}
        role="group"
        aria-label="Mood board. Drag the stickers and words to rearrange them, or focus one and use the arrow keys."
      >
        <span className={c.moodSpark} style={{ left: "24%", top: "13%" }} aria-hidden="true">✦</span>
        <span className={c.moodSpark} style={{ left: "71%", top: "56%" }} aria-hidden="true">✧</span>
        <span className={c.moodSpark} style={{ left: "57%", top: "79%" }} aria-hidden="true">✦</span>
        <span className={c.moodSpark} style={{ left: "93%", top: "9%" }} aria-hidden="true">✧</span>
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            className={it.src ? c.moodSticker : c.moodWord}
            style={
              {
                "--x": it.x,
                "--y": it.y,
                "--mx": it.m[0],
                "--my": it.m[1],
                "--w": it.w ?? 0,
                "--r": `${it.r}deg`,
                zIndex: order.indexOf(it.id) + 1,
              } as CSSProperties
            }
            aria-label={it.src ? it.label : `Word: ${it.label}`}
            onPointerDown={(e) => down(e, it)}
            onPointerMove={(e) => drag(e, it)}
            onPointerUp={up}
            onPointerCancel={up}
            onKeyDown={(e) => keys(e, it)}
          >
            {it.src ? (
              <img
                src={`/babymilu/cmf/${it.src}.webp`}
                alt=""
                loading="lazy"
                draggable={false}
              />
            ) : (
              it.label
            )}
          </button>
        ))}
      </div>
      <div className={c.moodFoot}>
        <span>Cut out of photos I took in beauty stores, plus Milu</span>
        {moved && (
          <button
            type="button"
            onClick={() => {
              setItems(start);
              setOrder(start.map((i) => i.id));
              setMoved(false);
            }}
          >
            Tidy up
          </button>
        )}
      </div>
    </div>
  );
}
