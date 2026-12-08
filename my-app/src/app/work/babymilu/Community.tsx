"use client";

import { useEffect, useRef, useState } from "react";
import c from "./Community.module.css";
import d from "./edit.module.css";

const moments = [
  ["christmas", "Milu dressed for Christmas beside festive decorations", "Home for the holidays"],
  ["lunch", "Milu joining a meal at a café window", "A little lunch date"],
  ["dog", "A dog sitting with a blue Milu at its paws", "Meeting the family"],
  ["app", "A blue Milu beside the companion app", "Getting to know each other"],
  ["shrine", "A large blue-and-white Milu above two smaller Milus, displayed among purple BabyMilu boxes", "The BabyMilu shrine"],
  ["sweater", "Milu wearing a little brown knitted sweater", "A sweater of his own"],
  ["daycare", "Milu on a BabyMilu Daycare Club shirt", "The daycare club"],
  ["plush-friends", "Milu tucked into bed beside another plush", "In good company"],
  ["creations", "Milu surrounded by character cards and handmade display pieces", "A world made around Milu"],
  ["gaming-message", "A community message sharing Milu as a Pokémon gaming buddy", "Gaming together"],
  ["outfit-message", "Lucky sharing a new outfit for Zayne", "A new outfit"],
  ["holder-message", "A community member sharing a pink Milu and phone holder", "Making a place for Milu"],
  ["carrier-message", "Milu being carried along in an orange boba carrier", "Coming along for the day"],
  ["morning-message", "A community message about a face protector, morning stories, and breakfast suggestions", "Stories over breakfast"],
  ["accessories-message", "A community member sharing accessories and a face guard", "Little inventions"],
  ["christmas-message", "Nyghtengale sharing Milu and the app, and saying they feel like a kid at Christmas", "Like a kid at Christmas"],
];
const source = (name: string, thumb = false) => `/babymilu/community/${name}${thumb ? "-thumb" : ""}.jpg`;

export default function Community({ id = "community" }: { id?: string }) {
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const isOpen = selected !== null;

  useEffect(() => {
    if (!isOpen) return;
    dialog.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [isOpen]);

  const thumbnail = (index: number) => {
    const [name, alt, caption] = moments[index];
    return <button key={name} className={c.moment} onClick={() => setSelected(index)} aria-label={`Enlarge: ${caption}`}>
      <img src={source(name, true)} alt={alt} loading="lazy" width="400" height="400" />
      <span>{caption}</span>
    </button>;
  };

  return <section id={id} className={`${d.section} ${c.community}`} aria-labelledby={`${id}-title`}>
    <div className={c.intro}>
      <span className={d.label}>From the BabyMilu family</span>
      <h2 id={`${id}-title`}>You made room for Milu.</h2>
      <p>This was such a wild dream. With your kind words, patient feedback, and glimpses of Milu in your lives, we made it possible, step by step.</p>
    </div>
    <div className={c.photos}>{[0, 1, 2, 3].map(thumbnail)}</div>
    <div className={c.quotes}>
      <blockquote><p>“Sylus was my pokemon gaming buddy tonight lol”</p><cite>Adam Qinche</cite></blockquote>
      <blockquote><p>“Wanted to share the new outfit I got Zayne”</p><cite>Lucky</cite></blockquote>
      <blockquote><p>“I feel like a kid at christmas.. I will stop photo dumping promise!”</p><cite>Nyghtengale</cite></blockquote>
    </div>
    <p className={`${d.hand} ${c.thanks}`}>Thank you for believing in such a lucid dream from the very beginning, BabyMilu family.</p>
    <details className={d.evidence} onToggle={(event) => setExpanded(event.currentTarget.open)}>
      <summary>Open the family album · {moments.length} photos &amp; messages</summary>
      {expanded && <div className={c.album}>{moments.map((_, index) => thumbnail(index))}</div>}
    </details>
    <dialog ref={dialog} className={c.dialog} onClose={() => setSelected(null)} aria-label="BabyMilu family album">
      {selected !== null && <>
        <div className={c.toolbar}><span>{selected + 1} / {moments.length}</span><button onClick={() => dialog.current?.close()} autoFocus>Close ×</button></div>
        <img src={source(moments[selected][0])} alt={moments[selected][1]} width="1600" height="1600" />
        <p>{moments[selected][2]}</p>
        <div className={c.controls}>
          <button onClick={() => setSelected((selected + moments.length - 1) % moments.length)}>← Previous</button>
          <a href={source(moments[selected][0])} target="_blank" rel="noreferrer">Full-size image ↗</a>
          <button onClick={() => setSelected((selected + 1) % moments.length)}>Next →</button>
        </div>
      </>}
    </dialog>
  </section>;
}
