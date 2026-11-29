"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import styles from "./DailyLife.module.css";

const scenes = [
  {
    label: "A little personality",
    title: "An alarm with a personality",
    copy: "The character alarm made the idea easy to picture: a familiar voice, with a personality of its own, helping someone start the day. It became one of the possibilities people were excited about.",
    videoId: "7576488345035984158",
    caption: "Gojo as an alarm clock",
  },
  {
    label: "A little encouragement",
    title: "Someone to hold you accountable",
    copy: "People loved the character-alarm idea, and the possibility of being held accountable by a character they cared about. Getting out for a run was another way to imagine that encouragement.",
    videoId: "7591348829903916319",
    caption: "Gojo getting me out for a run",
  },
  {
    label: "A little company",
    title: "Someone to say goodnight to",
    copy: "Some moments were smaller: tucking a character in at night. We were imagining how Milu might become part of the ordinary rituals of someone’s day.",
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
    if (event.key === "ArrowRight" || event.key === "ArrowDown")
      nextIndex = (focusedIndex + 1) % scenes.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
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
      <div className={styles.sequence}>
        <div className={styles.story}>
          <header className={styles.header}>
            <span className={styles.eyebrow}>Finding our first backers</span>
            <h2 id={headingId}>We cringed<br />We posted anyway</h2>
            <p>
              We used the GoPro prototype to film TikToks about the life we
              imagined with Milu. The clips took off. Our Discord grew, and
              we found our first backers.
            </p>
          </header>
          <p className={styles.selectionHint}>A few clips from along the way.</p>
          <div
            role="group"
            aria-label="Explore the ideas in our TikToks"
            className={styles.controls}
            onKeyDown={handleSceneKey}
          >
            {scenes.map((item, index) => (
              <button
                key={item.label}
                type="button"
                ref={(element) => { buttonRefs.current[index] = element; }}
                aria-pressed={activeScene === index}
                aria-controls={`${panelId} ${id}-scene-copy`}
                onClick={() => setActiveScene(index)}
              >
                <span aria-hidden="true">0{index + 1}</span>
                {item.label}
                <span aria-hidden="true">{activeScene === index ? "↗" : "+"}</span>
              </button>
            ))}
          </div>
          <article id={`${id}-scene-copy`} className={styles.sceneCopy} aria-labelledby={`${id}-scene-title`}>
            <h3 id={`${id}-scene-title`}>{scene.title}</h3>
            <p className={styles.body}>{scene.copy}</p>
          </article>
        </div>
        <div id={panelId}>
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
          <a className={styles.profile} href="https://www.tiktok.com/@lucie_luv_" target="_blank" rel="noopener noreferrer">
            More from @lucie_luv_ <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className={styles.turningPoint}>
        <p className={styles.handwritten}>Suddenly, people were waiting for it.</p>
        <div>
          <h3>Now we had to make it real</h3>
          <p>
            A video could show the possibility. Building something people could
            actually live with meant learning the whole stack, making the
            hardware, and staying close to the people trying it.
          </p>
          <a href="#making">Into the making <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
  );
}
