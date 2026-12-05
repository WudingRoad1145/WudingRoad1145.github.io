"use client";

import { useEffect, useRef } from "react";

/** Real repair footage: play on request, pause when it leaves the reader's view. */
export default function RepairVideo({ src, poster, label }: {
  src: string;
  poster: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
    });
    const pauseWhenHidden = () => {
      if (document.hidden) video.pause();
    };
    observer.observe(video);
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", pauseWhenHidden);
    };
  }, []);
  return (
    <video ref={ref} controls playsInline preload="none" poster={poster} aria-label={label}
      onPlay={event => {
        const current = event.currentTarget;
        current.closest("main")?.querySelectorAll("video").forEach(video => {
          if (video !== current) video.pause();
        });
      }}>
      <source src={src} type="video/mp4" />
      Your browser cannot play this video. <a href={src}>Open the repair film.</a>
    </video>
  );
}
