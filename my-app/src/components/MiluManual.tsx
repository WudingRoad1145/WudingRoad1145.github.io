"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import pages from "@/data/milu-manual.json";
import styles from "./MiluManual.module.css";

export default function MiluManual() {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const page = pages[index];
  const turn = (direction: number) => setIndex(i => Math.max(0, Math.min(pages.length - 1, i + direction)));
  const keys = (event: KeyboardEvent) => {
    if (event.target instanceof HTMLSelectElement) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      turn(event.key === "ArrowRight" ? 1 : -1);
    }
  };
  const controls = (expanded = false) => (
    <div className={styles.controls}>
      <button type="button" aria-disabled={index === 0} onClick={() => turn(-1)} aria-label={expanded ? "Previous enlarged manual page" : "Previous manual page"}>← Previous</button>
      <span aria-live="polite">{index + 1} / {pages.length}</span>
      <button type="button" aria-disabled={index === pages.length - 1} onClick={() => turn(1)} aria-label={expanded ? "Next enlarged manual page" : "Next manual page"}>Next →</button>
    </div>
  );

  return (
    <section className={styles.manual} aria-label="BabyMilu manga user manual" onKeyDown={keys}>
      <p className={styles.invitation}>our user manual, as a manga.</p>
      <button type="button" className={styles.page} onClick={() => dialog.current?.showModal()} aria-label={`Enlarge manual page ${index + 1}: ${page.title}`}>
        <img key={page.image} src={`/babymilu/manual/${page.image}`} width={1344} height={1344} alt={page.alt} loading="lazy" />
        <span>Open to read</span>
      </button>
      {controls()}
      <label className={styles.jump}>
        Turn to
        <select value={index} onChange={event => setIndex(Number(event.target.value))} aria-label="Choose a manual page">
          {pages.map((p, i) => <option key={p.page} value={i}>{p.page}. {p.title}</option>)}
        </select>
      </label>
      <div className={styles.sources}>
        <a href="/babymilu/manual/user-manual.pdf" download>Download the manga · PDF</a>
        <a href="https://www.figma.com/design/VynB6G2ImF1NvRbVNwafIG/User-Manual?node-id=8053-87" target="_blank" rel="noreferrer">Original in Figma ↗</a>
      </div>
      <dialog ref={dialog} className={styles.dialog} aria-label="Read the BabyMilu manga manual" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <header>
          <span>{page.title}</span>
          <button type="button" onClick={() => dialog.current?.close()}>Close</button>
        </header>
        <img className={styles.enlarged} src={`/babymilu/manual/${page.image}`} width={1344} height={1344} alt={page.alt} />
        {controls(true)}
        <a className={styles.fullSize} href={`/babymilu/manual/${page.image}`} target="_blank" rel="noreferrer">Open this page at full size ↗</a>
        <details className={styles.transcript}>
          <summary>Page text</summary>
          {page.text.length ? page.text.map((text, i) => <p key={i}>{text}</p>) : <p>This page has no separate text.</p>}
        </details>
      </dialog>
    </section>
  );
}
