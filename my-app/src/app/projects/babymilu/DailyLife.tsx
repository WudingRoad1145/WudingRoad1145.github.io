"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import styles from "./DailyLife.module.css";

const scenes = [
  {
    label: "Morning",
    title: "A reason to begin",
    copy: "A character alarm gave us a moment to design around: a familiar voice helping someone start the day. We explored how timing, tone, and room for a response could make waking up feel personal.",
    videoId: "7525133850285002014",
    caption: "Sylus getting me out of bed",
  },
  {
    label: "During the day",
    title: "A little encouragement",
    copy: "We imagined a companion for things someone already wanted to do—a check-in before heading out, or a nudge to follow through. The question was whether it helped in that moment.",
    videoId: "7591348829903916319",
    caption: "Gojo getting me out for a run",
  },
  {
    label: "Evening",
    title: "Company, on your terms",
    copy: "A goodnight, a quiet presence, or nothing at all. Early conversations with users reminded us that feeling accompanied did not have to mean keeping a conversation going.",
    videoId: "7531096081304784158",
    caption: "Tucking Sylus in for the night",
  },
] as const;

export default function DailyLife() {
  const [activeScene, setActiveScene] = useState(0);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const id = useId();
  const headingId = `${id}-heading`;
  const panelId = `${id}-panel`;
  const scene = scenes[activeScene];
  const postUrl = `https://www.tiktok.com/@lucie_luv_/video/${scene.videoId}`;

  const handleSceneKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const focusedIndex = buttonRefs.current.indexOf(
      event.target as HTMLButtonElement,
    );
    if (focusedIndex < 0) return;

    let nextIndex: number;
    if (event.key === "ArrowRight")
      nextIndex = (focusedIndex + 1) % scenes.length;
    else if (event.key === "ArrowLeft")
      nextIndex = (focusedIndex - 1 + scenes.length) % scenes.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = scenes.length - 1;
    else return;

    event.preventDefault();
    buttonRefs.current[nextIndex]?.focus({ preventScroll: true });
    setActiveScene(nextIndex);
  };

  return (
    <section
      id="daily-life"
      aria-labelledby={headingId}
      className={styles.section}
    >
      <header className={styles.header}>
        <h2 id={headingId}>A familiar voice, an ordinary day</h2>
        <p>Three moments from our TikToks: waking up, heading out, and winding down.</p>
      </header>

      <div
        role="group"
        aria-label="Choose a moment in the day"
        className={styles.controls}
        onKeyDown={handleSceneKey}
      >
        {scenes.map((item, index) => (
          <button
            key={item.label}
            type="button"
            ref={(element) => { buttonRefs.current[index] = element; }}
            aria-pressed={activeScene === index}
            aria-controls={panelId}
            onClick={() => setActiveScene(index)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className={styles.sequence} id={panelId}>
        <figure className={styles.figure}>
          <div className={styles.player}>
            <iframe
              key={scene.videoId}
              src={`https://www.tiktok.com/player/v1/${scene.videoId}?autoplay=0&loop=0&controls=1&rel=0`}
              title={`${scene.label}: ${scene.caption} — BabyMilu on TikTok`}
              loading="lazy"
              allow="fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
          <figcaption>
            {scene.caption}
            <a href={postUrl} target="_blank" rel="noopener noreferrer">
              Watch on TikTok <span aria-hidden="true">↗</span>
            </a>
          </figcaption>
        </figure>
        <article className={styles.sceneCopy} aria-labelledby={`${id}-scene-title`}>
          <p className={styles.sceneLabel}>{scene.label}</p>
          <h3 id={`${id}-scene-title`}>{scene.title}</h3>
          <p className={styles.body}>{scene.copy}</p>
        </article>
      </div>
    </section>
  );
}
