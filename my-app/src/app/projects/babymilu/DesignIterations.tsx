"use client";

import type { ModelViewerElement } from "@google/model-viewer";
import { createElement, useEffect, useRef, useState } from "react";
import s from "./DesignIterations.module.css";

const base = "/babymilu/design-iterations";
const studies = [
  { id: "film", label: "360° film", caption: "The finished plush. Choose a CAD model to turn it yourself." },
  { id: "concept", label: "Concept", caption: "I made this CAD illustration to show how I imagined Milu would look." },
  { id: "oval", label: "Oval prototype", caption: "My early prototype had an oval face." },
  { id: "plushie", label: "Plush form", caption: "The shape of the plush, from our 3D model." },
  { id: "working", label: "First working fit", caption: "Our October 23 prototype was the first working assembly that fit inside the plush." },
  { id: "final", label: "Final assembly", caption: "We hired a structural engineer to finalize the CAD. This is the resulting assembly." },
] as const;

type ModelId = Exclude<typeof studies[number]["id"], "film">;
const initialOrbits: Record<ModelId, string> = {
  concept: "22deg 75deg 110%",
  oval: "22deg 75deg 110%",
  plushie: "174deg 78deg 110%",
  working: "22deg 75deg 110%",
  final: "15deg 22deg 110%",
};

function InteractiveModel({ id, label }: { id: ModelId; label: string }) {
  const viewer = useRef<ModelViewerElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const src = `${base}/${id}.glb${attempt ? `?retry=${attempt}` : ""}`;

  useEffect(() => {
    const element = viewer.current;
    if (!element) return;
    let mounted = true;
    const ready = () => setStatus("ready");
    const failed = () => setStatus("error");
    element.addEventListener("load", ready);
    element.addEventListener("error", failed);
    // The library and geometry are requested when someone selects a model.
    import("@google/model-viewer").then(() => {
      if (mounted && element.loaded) ready();
    }).catch(() => {
      if (mounted) failed();
    });
    return () => {
      mounted = false;
      element.removeEventListener("load", ready);
      element.removeEventListener("error", failed);
    };
  }, [attempt]);

  function turn(degrees: number) {
    const element = viewer.current;
    if (!element) return;
    const orbit = element.getCameraOrbit();
    const angle = orbit.theta + degrees * Math.PI / 180;
    element.cameraOrbit = `${angle}rad ${orbit.phi}rad ${orbit.radius}m`;
    element.jumpCameraToGoal();
  }

  return <>
    {createElement("model-viewer", {
      key: attempt,
      ref: viewer,
      class: s.model,
      src,
      alt: `Interactive CAD model of Milu’s ${label.toLowerCase()}`,
      loading: "eager",
      "camera-controls": "",
      "camera-orbit": initialOrbits[id],
      "touch-action": "pan-y",
      "disable-zoom": "",
      "disable-pan": "",
      "interaction-prompt": "none",
      "interpolation-decay": "0",
      "shadow-intensity": "0.35",
    })}
    {status !== "ready" && <img className={s.poster} src={`${base}/${id}.webp`} alt={`Preview of the ${label.toLowerCase()}`} />}
    {status === "loading" && <span className={s.notice} role="status">Loading model…</span>}
    {status === "error" && <div className={s.notice} role="status">
      The 3D view couldn’t load.{" "}
      <button type="button" onClick={() => { setStatus("loading"); setAttempt(attempt + 1); }}>Try again</button>
    </div>}
    {status === "ready" && <div className={s.turn} role="group" aria-label="Rotate the model">
      <button type="button" onClick={() => turn(-30)} aria-label="Turn model left">←</button>
      <span>Drag to turn</span>
      <button type="button" onClick={() => turn(30)} aria-label="Turn model right">→</button>
    </div>}
  </>;
}

export default function DesignIterations() {
  const [selected, setSelected] = useState<typeof studies[number]>(studies[0]);
  return <figure className={s.gallery} aria-label="Industrial design studies">
    <div className={s.frame}>
      {selected.id === "film" ? (
        <video controls playsInline preload="none" poster={`${base}/turntable.webp`} src={`${base}/turntable.mp4`} aria-label="360-degree film of the Milu design" />
      ) : <InteractiveModel key={selected.id} id={selected.id} label={selected.label} />}
    </div>
    <div className={s.choices} role="group" aria-label="Choose a film or 3D model">
      {studies.map(study => <button key={study.id} type="button" aria-pressed={study.id === selected.id} onClick={() => setSelected(study)}>
        {study.label}
      </button>)}
    </div>
    <figcaption aria-live="polite">{selected.caption}</figcaption>
  </figure>;
}
