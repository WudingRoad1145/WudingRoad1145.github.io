"use client";

import { useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import pages from "@/data/milu-manual.json";
import styles from "./MiluManual.module.css";

export default function MiluManual() {
  const [spreadStart, setSpreadStart] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const cover = pages[0];
  // Original artwork joins odd/even source pages (not a solo cover followed by pairs).
  const spread = pages.slice(spreadStart, spreadStart + 2);
  const spreadLabel = spread.length === 2 ? `${spreadStart + 1}–${spreadStart + 2}` : `${spreadStart + 1}`;
  const turn = (direction: number) => setSpreadStart(i =>
    Math.max(0, Math.min(Math.floor((pages.length - 1) / 2) * 2, i + direction * 2))
  );
  const open = (event: MouseEvent<HTMLButtonElement>) => {
    opener.current = event.currentTarget;
    setSpreadStart(0);
    setExpanded(true);
    if (dialog.current) {
      dialog.current.showModal();
      dialog.current.scrollTop = 0;
    }
  };
  const keys = (event: KeyboardEvent) => {
    if (!dialog.current?.open) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      turn(event.key === "ArrowRight" ? 1 : -1);
    }
  };

  return (
    <section className={styles.manual} aria-label="BabyMilu manga user manual">
      <p className={styles.invitation}>our user manual, as a manga.</p>
      <button type="button" className={styles.page} onClick={open} aria-label="Open BabyMilu manga manual" aria-haspopup="dialog">
        <img src={`/babymilu/manual/${cover.image}`} width={1344} height={1344} alt={cover.alt} loading="lazy" />
      </button>
      <div className={styles.openRow}>
        <button type="button" onClick={open} aria-haspopup="dialog">Open to read</button>
      </div>
      <div className={styles.sources}>
        <a href="/babymilu/manual/user-manual.pdf" download>Download the manga · PDF</a>
        <a href="https://www.figma.com/design/VynB6G2ImF1NvRbVNwafIG/User-Manual?node-id=8053-87" target="_blank" rel="noreferrer">Original in Figma ↗</a>
      </div>
      <dialog ref={dialog} className={styles.dialog} aria-label="Read the BabyMilu manga manual" onKeyDown={keys} onClose={() => {
        setExpanded(false);
        opener.current?.focus({ preventScroll: true });
      }} onClick={event => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close();
      }}>
        <header>
          <span>BabyMilu · Pages {spreadLabel}</span>
          <button type="button" onClick={() => dialog.current?.close()}>Close</button>
        </header>
        {expanded && <div className={styles.spread} aria-label={`Manual pages ${spreadLabel}`}>
          {spread.map((p, slot) => <a key={slot} href={`/babymilu/manual/${p.image}`} target="_blank" rel="noreferrer" aria-label={`Open page ${p.page} at full size: ${p.title}`}>
            <img src={`/babymilu/manual/${p.image}`} width={1344} height={1344} alt={p.alt} />
          </a>)}
        </div>}
        <div className={styles.controls}>
          <button type="button" aria-disabled={spreadStart === 0} onClick={() => turn(-1)} aria-label="Previous manual spread">← Previous</button>
          <span aria-live="polite">{spreadLabel} / {pages.length}</span>
          <button type="button" aria-disabled={spreadStart + spread.length === pages.length} onClick={() => turn(1)} aria-label="Next manual spread">Next →</button>
        </div>
        <p className={styles.readingHint}>Open either page at full size for a closer look.</p>
        <details className={styles.transcript}>
          <summary>Page text</summary>
          {spread.map((p, slot) => <section key={slot}>
            <h3>Page {p.page} · {p.title}</h3>
            {p.text.length ? p.text.map((text, i) => <p key={i}>{text}</p>) : <p>This page has no separate text.</p>}
          </section>)}
        </details>
      </dialog>
    </section>
  );
}
