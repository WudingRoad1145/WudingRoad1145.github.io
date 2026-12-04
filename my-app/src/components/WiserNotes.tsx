"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Movable from "./Movable";
const notes = [
  { id: 1, w: 1764, h: 2592 }, { id: 2, w: 1612, h: 2352 },
  { id: 3, w: 2228, h: 1512 }, { id: 4, w: 2048, h: 1540 },
  { id: 5, w: 1960, h: 1376 }, { id: 6, w: 1580, h: 960 },
  { id: 7, w: 792, h: 2092 }, { id: 8, w: 1988, h: 2116 },
  { id: 10, w: 1588, h: 1676 }, { id: 11, w: 1400, h: 2132 },
  { id: 12, w: 1580, h: 1708 }, { id: 13, w: 2228, h: 1168 },
  { id: 14, w: 1216, h: 1732 },
];
type Position = [number, number, number];
function scatter(): Position[] {
  const slots = notes.map((_, i) => i);
  for (let i = slots.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [slots[i], slots[j]] = [slots[j], slots[i]];
  }
  return slots.map((slot) => [
    3 + (slot % 3) * 30 + Math.random() * 9,
    8 + Math.floor(slot / 3) * 16 + Math.random() * 7,
    Math.random() * 30 - 15,
  ]);
}
export default function WiserNotes({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [reset, setReset] = useState(0);
  const [positions, setPositions] = useState<Position[] | null>(null);
  const canvas = useRef<HTMLElement | null>(null);
  const section = useRef<HTMLElement>(null);
  const story = useRef<HTMLDivElement>(null);
  const cleared = useRef(false);
  const [compact, setCompact] = useState(false);

  const parkLetters = useCallback(() => {
    const page = canvas.current;
    const essay = story.current;
    if (!page || !essay) return;
    const bounds = page.getBoundingClientRect();
    const text = essay.getBoundingClientRect();
    const cards = section.current?.querySelectorAll<HTMLElement>(".loose-letter");
    if (!cards?.length || !cards[0].offsetWidth) return;
    // Reserve the actual rotated footprint, including the tall rose letter.
    setPositions(Array.from(cards, (card, i): Position => {
      const angle = (i % 2 ? 1 : -1) * (2 + i % 4);
      const radians = Math.abs(angle) * Math.PI / 180;
      const w = card.offsetWidth, h = card.offsetHeight;
      const rotatedWidth = w * Math.cos(radians) + h * Math.sin(radians);
      const inset = (rotatedWidth - w) / 2;
      const left = i % 2 === 0;
      const minX = left ? 10 + inset : text.right - bounds.left + 20 + inset;
      const maxX = left ? text.left - bounds.left - 20 - w - inset : bounds.width - 10 - w - inset;
      const x = minX + Math.max(0, maxX - minX) * ((i % 3 + 1) / 4);
      const row = Math.floor(i / 2), rows = left ? 7 : 6;
      const y = text.top - bounds.top + 16 + row * Math.max(0, text.height - h - 32) / (rows - 1);
      return [x / bounds.width * 100, y / bounds.height * 100, angle];
    }));
    setReset(r => r + 1);
  }, []);

  const clearEssay = useCallback(() => {
    if (compact || cleared.current) return;
    cleared.current = true;
    parkLetters();
  }, [compact, parkLetters]);

  useEffect(() => {
    canvas.current = section.current?.closest("main") ?? null;
    const media = window.matchMedia("(max-width: 960px), (pointer: coarse)");
    const update = () => setCompact(media.matches);
    update();
    setPositions(scatter());
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const hasPositions = positions !== null;
  useEffect(() => {
    if (compact || !hasPositions || !canvas.current || !story.current) return;
    // Re-park after font/image loading or resizing, using the new gutter sizes.
    const observer = new ResizeObserver(() => {
      if (cleared.current) parkLetters();
    });
    observer.observe(canvas.current);
    observer.observe(story.current);
    section.current?.querySelectorAll(".loose-letter").forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, [compact, hasPositions, parkLetters]);
  const [lettersVisible, setLettersVisible] = useState(true);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (selected !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);
  const close = () => {
    dialog.current?.close();
    setSelected(null);
  };
  return (
    <section ref={section} className={`wiser-scatter${compact ? " wiser-compact" : ""}`} aria-label="The Wiser story and letters"
      onPointerMoveCapture={event => {
        if (event.pointerType !== "mouse" || event.buttons || cleared.current) return;
        const rect = story.current?.getBoundingClientRect();
        // Capture also sees movement over a letter covering the essay.
        if (rect && event.clientX >= rect.left && event.clientX <= rect.right
          && event.clientY >= rect.top && event.clientY <= rect.bottom) clearEssay();
      }}>

      <div className="pile-tools">
        <p id="wiser-letter-hint" className="handwritten">
          {compact ? "A few letters I brought home. Tap one to feel the love." : "Move the letters anywhere. They’ll make room when you come to read."}
        </p>
        <div>
          <button type="button" onClick={() => setLettersVisible((v) => !v)}>
            {lettersVisible ? "Read without letters" : "Bring the letters back"}
          </button>
          {!compact && <button
            type="button"
            onClick={() => {
              cleared.current = false;
              setPositions(scatter());
              setReset((r) => r + 1);
              setLettersVisible(true);
            }}
          >
            Random scatter
          </button>}
        </div>
      </div>
      <div className="letter-pile" aria-describedby="wiser-letter-hint">
        <div ref={story} className="wiser-story" tabIndex={0} role="article" aria-label="The Wiser essay" onFocus={clearEssay}>{children}</div>
      </div>
      <div className={`wiser-letters${lettersVisible ? "" : " letter-hidden"}`} aria-label="Letters from Wiser">
        {positions && notes.map((note, i) => compact ? (
          <button key={note.id} type="button" className="wiser-gallery-letter" aria-label={`Open Wiser keepsake ${i + 1}`} onClick={() => setSelected(i)}>
            <img src={`/images/notes/note${note.id}.jpg`} width={note.w} height={note.h} alt={`Handwritten keepsake ${i + 1} from Wiser`} loading="lazy" />
          </button>
        ) : (
          <Movable key={note.id} x={positions[i][0]} y={positions[i][1]} angle={positions[i][2]}
            placementKey={reset} boundsRef={canvas} label={`Open Wiser keepsake ${i + 1}`} className="loose-letter" onOpen={() => setSelected(i)}>
            <img src={`/images/notes/note${note.id}.jpg`} width={note.w} height={note.h} alt={`Handwritten keepsake ${i + 1} from Wiser`} loading="lazy" />
          </Movable>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="note-dialog"
        aria-label="Wiser keepsakes"
        onCancel={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {selected !== null && (
          <>
            <header>
              <span>A letter I brought home</span>
              <button type="button" onClick={close}>
                Close
              </button>
            </header>
            <img
              src={`/images/notes/note${notes[selected].id}.jpg`}
              alt={`Handwritten Wiser keepsake ${selected + 1}`}
            />
            <footer>
              <button
                type="button"
                onClick={() =>
                  setSelected((selected + notes.length - 1) % notes.length)
                }
              >
                Previous
              </button>
              <span aria-live="polite">
                {selected + 1} of {notes.length}
              </span>
              <button
                type="button"
                onClick={() => setSelected((selected + 1) % notes.length)}
              >
                Next
              </button>
            </footer>
          </>
        )}
      </dialog>
    </section>
  );
}
