"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./BetaAssemblyFilm.module.css";

const film = "/babymilu/build/beta-assembly-timelapse";

export default function BetaAssemblyFilm({ active }: { active: boolean }) {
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
    <div className={styles.film}>
      <video ref={filmRef} src={`${film}.mp4`} poster={`${film}.jpg`}
        width={720} height={1280} muted playsInline loop preload="none"
        aria-label="Yan assembling beta Milus at a worktable covered in plushes and electronics"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <a href={`${film}.mp4`}>Watch the beta assembly film</a>
      </video>
      <button type="button" className={styles.toggle} data-playing={playing}
        aria-label={playing ? "Pause assembly film" : "Play assembly film"} onClick={togglePlayback}>
        <span aria-hidden="true">{playing ? "Ⅱ" : "▷"}</span>
      </button>
    </div>
  );
}
