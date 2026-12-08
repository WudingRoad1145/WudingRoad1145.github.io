"use client";

import { useEffect, useRef, useState } from "react";
import c from "./case.module.css";

/*
 * Real footage from the build. Sources, dates and edits are listed in README.md.
 * Videos never autoplay with sound. Short silent loops play only while visible,
 * and not at all under reduced motion.
 */

function useReducedMotion() {
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

type ClipProps = {
  src: string;
  poster: string;
  title: string;
  meta: string;
  note?: string;
  label: string;
  /** A short silent loop that plays while it is on screen. */
  loop?: boolean;
};

export function Clip({ src, poster, title, meta, note, label, loop }: ClipProps) {
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = video.current;
    if (!el || !loop || reduced) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [loop, reduced]);
  return (
    <figure className={c.clip}>
      <video
        ref={video}
        src={src}
        poster={poster}
        aria-label={label}
        playsInline
        preload="metadata"
        controls
        {...(loop ? { muted: true, loop: true } : {})}
      />
      <figcaption>
        <strong>{title}</strong>
        <span>{meta}</span>
        {note && <span className={c.clipNote}>{note}</span>}
      </figcaption>
    </figure>
  );
}

const chapters = [
  { at: 0, label: "How we make them" },
  { at: 10.1, label: "Shaping the shell in CAD" },
  { at: 16.1, label: "A 3D printer for fast prototyping" },
  { at: 19.1, label: "All those cases" },
  { at: 25.1, label: "Hand-picking every component" },
  { at: 28.6, label: "Flashing the code" },
  { at: 34.6, label: "A face comes alive" },
];

const clock = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** The October 2025 behind-the-scenes post: the build method, start to finish. */
export default function BuildFilms() {
  const video = useRef<HTMLVideoElement>(null);
  const [now, setNow] = useState(0);
  const current = chapters.reduce(
    (found, chapter, index) => (now >= chapter.at ? index : found),
    0,
  );
  const jump = (at: number) => {
    const el = video.current;
    if (!el) return;
    el.currentTime = at;
    el.play().catch(() => {});
  };
  return (
    <div className={c.buildFilm}>
      <figure className={c.buildVideo}>
        <video
          ref={video}
          src="/babymilu/build/behind-the-scenes.mp4"
          poster="/babymilu/build/behind-the-scenes.jpg"
          aria-label="Behind the scenes of our first pre-order batch: CAD, 3D-printed cases, hand-picked components, flashing the code, and a character face coming alive on the screen"
          controls
          playsInline
          preload="metadata"
          onTimeUpdate={(event) => setNow(event.currentTarget.currentTime)}
        />
        <figcaption>
          Posted to our followers · October 2025 · Sound on for my voiceover
        </figcaption>
      </figure>
      <div className={c.buildSteps}>
        <span className={c.loopLabel}>The method, step by step</span>
        <h3>A build we could repeat</h3>
        <p>
          Every beta unit went through the same steps. We filmed one batch for
          the people who had pre-ordered.
        </p>
        <ol>
          {chapters.map((chapter, index) => (
            <li key={chapter.at}>
              <button
                type="button"
                aria-current={index === current && now > 0 ? "step" : undefined}
                onClick={() => jump(chapter.at)}
              >
                <span>{clock(chapter.at)}</span>
                {chapter.label}
              </button>
            </li>
          ))}
        </ol>
        <span className={c.handNote}>watch with sound ♪</span>
      </div>
    </div>
  );
}
