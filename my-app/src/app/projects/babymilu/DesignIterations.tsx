"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { createWorkbench } from "./designWorkbench";
import MoodBoard, { materialReferences } from "./MoodBoard";
import s from "./DesignIterations.module.css";

const studies = [
  { id: "oval", label: "My concept", detail: "I taught myself CAD to model this oval shape for Milu’s face.", position: [-0.78, 0.68, -0.12], yaw: -40, pitch: 9 },
  { id: "plushie", label: "Plush form", detail: "The soft body, modeled around Milu’s face.", position: [0.78, 0.68, -0.12], yaw: 174, pitch: 12 },
  { id: "concept", label: "DVT", detail: "Our enclosure for design validation testing (DVT).", position: [-0.78, -0.62, 0.12], yaw: 22, pitch: 15 },
  { id: "final", label: "Final assembly", detail: "We hired a structural engineer to finalize the CAD. These are the six parts from mold confirmation.", position: [0.78, -0.62, 0.12], yaw: 90, pitch: 110 },
] as const;
type Study = typeof studies[number];
type Workbench = ReturnType<typeof createWorkbench>;

export default function DesignIterations() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef(new Map<string, HTMLButtonElement>());
  const bench = useRef<Workbench | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [selected, setSelected] = useState<Study | undefined>();
  const [materialsOpen, setMaterialsOpen] = useState(false);
  const materialsId = useId();
  const materialsPanel = useRef<HTMLDivElement>(null);
  const materialsToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (materialsOpen) materialsPanel.current?.focus({ preventScroll: true });
  }, [materialsOpen]);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let canceled = false;
    let instance: Workbench | undefined;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting || canceled) return;
      observer.disconnect();
      setStatus("loading");
      try {
        const { createWorkbench } = await import("./designWorkbench");
        if (canceled) return;
        instance = createWorkbench(element, studies, labels.current, (id: string | null) => {
          setSelected(studies.find(study => study.id === id));
        });
        bench.current = instance;
        await instance.ready;
        if (!canceled) setStatus("ready");
      } catch {
        if (!canceled) {
          instance?.dispose();
          instance = undefined;
          bench.current = null;
          setStatus("error");
        }
      }
    }, { rootMargin: "120px" });
    observer.observe(element);
    return () => {
      canceled = true;
      observer.disconnect();
      instance?.dispose();
      bench.current = null;
    };
  }, [attempt]);

  const ready = status === "ready";
  function keydown(event: KeyboardEvent<HTMLCanvasElement>) {
    if (!ready || event.metaKey || event.ctrlKey || event.altKey) return;
    const view = bench.current;
    switch (event.key) {
      case "ArrowLeft": view?.rotate(-0.22, 0); break;
      case "ArrowRight": view?.rotate(0.22, 0); break;
      case "ArrowUp": view?.rotate(0, -0.18); break;
      case "ArrowDown": view?.rotate(0, 0.18); break;
      case "+": case "=": view?.zoom(1.25); break;
      case "-": view?.zoom(0.8); break;
      case "Escape": case "Home": view?.focus(); break;
      default: return;
    }
    event.preventDefault();
    event.stopPropagation();
  }

  return <figure className={s.gallery} aria-label="Milu CAD workbench">
    <div className={s.frame} hidden={materialsOpen}>
      <canvas ref={canvas} className={s.canvas} tabIndex={ready ? 0 : -1}
        aria-label="Milu CAD models. Arrow keys orbit, plus and minus zoom, Home shows all."
        onKeyDown={keydown} />
      {!ready && <div className={s.posters} aria-label="CAD model previews">
        {studies.map(study => <div key={study.id}>
          <img src={`/babymilu/design-iterations/${study.id}.webp`} alt={study.detail} loading="lazy" />
          <span>{study.label}</span>
        </div>)}
      </div>}
      <div className={s.labels} hidden={!ready}>
        {studies.map(study => <button key={study.id} type="button" aria-label={`Focus on ${study.label.toLowerCase()}`}
          ref={node => { if (node) labels.current.set(study.id, node); else labels.current.delete(study.id); }}
          onClick={() => bench.current?.focus(study.id)}>
          {study.label}
        </button>)}
      </div>
    </div>
    <div id={materialsId} ref={materialsPanel} hidden={!materialsOpen} tabIndex={-1}
      role="region" aria-label="Material references" className={s.materialsPanel}
      onKeyDown={event => {
        if (event.key !== "Escape") return;
        event.stopPropagation();
        setMaterialsOpen(false);
        materialsToggle.current?.focus({ preventScroll: true });
      }}>
      <MoodBoard />
    </div>
    <button type="button" ref={materialsToggle} className={s.materialStrip}
      aria-expanded={materialsOpen} aria-controls={materialsId}
      onClick={() => setMaterialsOpen(open => !open)}>
      {!materialsOpen && <span className={s.samples} aria-hidden="true">
        {materialReferences.map(item => <img key={item.id} src={`/babymilu/cmf/${item.src}.webp`}
          alt="" title={item.label} loading="lazy" draggable={false} />)}
      </span>}
      <span>{materialsOpen ? "← Back to CAD models" : "Open material board →"}</span>
    </button>
    {!materialsOpen && <figcaption className={s.toolbar}>
      <span aria-live="polite">
        {ready ? (selected?.detail ?? "Drag to orbit. Select a model for a closer look.") :
          status === "error" ? "The 3D scene couldn’t load." :
          status === "loading" ? "Loading the 3D workbench…" : "Milu design studies"}
      </span>
      {ready && <div role="group" aria-label="Camera controls">
        <button type="button" aria-label="Zoom out" onClick={() => bench.current?.zoom(0.8)}>−</button>
        <button type="button" aria-label="Zoom in" onClick={() => bench.current?.zoom(1.25)}>+</button>
        <button type="button" onClick={() => bench.current?.focus()}>Show all</button>
      </div>}
      {status === "error" && <button type="button" onClick={() => setAttempt(value => value + 1)}>Try 3D again</button>}
    </figcaption>}
  </figure>;
}
