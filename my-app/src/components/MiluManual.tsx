"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import pages from "@/data/milu-manual.json";
import styles from "./MiluManual.module.css";

export default function MiluManual() {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const page = pages[index];
  // Original artwork joins odd/even source pages (not a solo cover followed by pairs).
  const spreadStart = Math.floor(index / 2) * 2;
  const spread = pages.slice(spreadStart, spreadStart + 2);
  const spreadLabel = spread.length === 2 ? `${spreadStart + 1}–${spreadStart + 2}` : `${spreadStart + 1}`;
  const turn = (direction: number, bySpread = false) => setIndex(i => {
    const next = bySpread ? Math.floor(i / 2) * 2 + direction * 2 : i + direction;
    const last = bySpread ? Math.floor((pages.length - 1) / 2) * 2 : pages.length - 1;
    const destination = Math.max(0, Math.min(last, next));
    return bySpread && destination === Math.floor(i / 2) * 2 ? i : destination;
  });
  const keys = (event: KeyboardEvent) => {
    if (event.target instanceof HTMLSelectElement) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      turn(event.key === "ArrowRight" ? 1 : -1, dialog.current?.open);
    }
  };
  const controls = (bySpread = false) => (
    <div className={styles.controls}>
      <button type="button" aria-disabled={bySpread ? spreadStart === 0 : index === 0} onClick={() => turn(-1, bySpread)} aria-label={bySpread ? "Previous manual spread" : "Previous manual page"}>← Previous</button>
      <span aria-live="polite">{bySpread ? spreadLabel : index + 1} / {pages.length}</span>
      <button type="button" aria-disabled={bySpread ? spreadStart + spread.length === pages.length : index === pages.length - 1} onClick={() => turn(1, bySpread)} aria-label={bySpread ? "Next manual spread" : "Next manual page"}>Next →</button>
    </div>
  );

  return (
    <section className={styles.manual} aria-label="BabyMilu manga user manual" onKeyDown={keys}>
      <p className={styles.invitation}>our user manual, as a manga.</p>
      <button type="button" className={styles.page} onClick={() => { setExpanded(true); dialog.current?.showModal(); }} aria-label={`Open manual pages ${spreadLabel}, including ${page.title}`}>
        <img key={page.image} src={`/babymilu/manual/${page.image}`} width={1344} height={1344} alt={page.alt} loading="lazy" />
        <span>Open to read</span>
      </button>
      {controls()}
      <label className={styles.jump}>
        Turn to
        <select value={index} onChange={event => setIndex(Number(event.target.value))} aria-label="Choose a manual page">
          {pages.map((p, i) => <option key={p.page} value={i}>{i + 1}. {p.title}</option>)}
        </select>
      </label>
      <div className={styles.sources}>
        <a href="/babymilu/manual/user-manual.pdf" download>Download the manga · PDF</a>
        <a href="https://www.figma.com/design/VynB6G2ImF1NvRbVNwafIG/User-Manual?node-id=8053-87" target="_blank" rel="noreferrer">Original in Figma ↗</a>
      </div>
      <dialog ref={dialog} className={styles.dialog} aria-label="Read the BabyMilu manga manual" onClose={() => setExpanded(false)} onClick={event => {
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
        {controls(true)}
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
