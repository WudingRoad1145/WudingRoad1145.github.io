"use client";

import { useState } from "react";
import styles from "./PlayOnDemandClip.module.css";

export default function PlayOnDemandClip({
  name, title, caption, alt,
}: { name: string; title: string; caption?: string; alt: string }) {
  const [requested, setRequested] = useState(false);
  const base = `/babymilu/build/${name}`;

  return (
    <figure className={styles.clip}>
      <div className={styles.frame}>
        {requested ? (
          <video src={`${base}.mp4`} poster={`${base}.jpg`} controls playsInline autoPlay preload="none" aria-label={title} />
        ) : (
          <button type="button" className={styles.play} onClick={() => setRequested(true)} aria-label={`Play ${title}`}>
            <img src={`${base}.jpg`} alt={alt} loading="lazy" width={540} height={960} />
            <span className={styles.playLabel}><span aria-hidden="true">▶</span> Play film</span>
          </button>
        )}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
