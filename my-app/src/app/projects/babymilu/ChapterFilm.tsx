"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ChapterFilm.module.css";

const films = {
  brand: {
    path: "/babymilu/cinema/landing",
    name: "launch animation",
    description: "Milu in a white plush suit against a lilac background with the BabyMilu wordmark",
    height: 720,
  },
  assembly: {
    path: "/babymilu/build/beta-assembly-timelapse",
    name: "assembly film",
    description: "Yan assembling beta Milus at a worktable covered in plushes and electronics",
    height: 1280,
  },
};

export default function ChapterFilm({ film, active }: { film: keyof typeof films; active: boolean }) {
  const { path, name, description, height } = films[film];
  const filmRef = useRef<HTMLVideoElement>(null);
  const playback = useRef<"auto" | "play" | "pause">("auto");
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = filmRef.current;
    if (!active || !video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false;

    const syncPlayback = () => {
      const allowMotion = playback.current === "play" ||
        (playback.current === "auto" && !motion.matches && !connection?.saveData);
      if (visible && !document.hidden && allowMotion) {
        void video.play().catch(() => setPlaying(!video.paused));
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.2;
      syncPlayback();
    }, { threshold: [0, 0.2] });
    observer.observe(video);
    motion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, [active]);

  function togglePlayback() {
    const video = filmRef.current;
    if (!active || !video) return;
    if (video.paused) {
      playback.current = "play";
      void video.play().catch(() => setPlaying(!video.paused));
    } else {
      playback.current = "pause";
      video.pause();
    }
  }

  return (
    <div className={`${styles.film} ${styles[film]}`}>
      <video ref={filmRef} src={`${path}.mp4`} poster={`${path}.jpg`}
        width={720} height={height} muted playsInline loop preload="none"
        aria-label={description}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <a href={`${path}.mp4`}>Watch the {name}</a>
      </video>
      <button type="button" className={styles.toggle} data-playing={playing}
        aria-label={`${playing ? "Pause" : "Play"} ${name}`} onClick={togglePlayback}>
        <span aria-hidden="true">{playing ? "Ⅱ" : "▷"}</span>
      </button>
    </div>
  );
}
