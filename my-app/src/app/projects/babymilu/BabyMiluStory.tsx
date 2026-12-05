"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import PlayOnDemandClip from "./PlayOnDemandClip";
import EnclosurePhoto from "./EnclosurePhoto";
import type { EvidenceKind } from "./StoryEvidence";
import base from "./story.module.css";
import d from "./edit.module.css";
import s from "./sequence.module.css";

const StoryEvidence = dynamic(() => import("./StoryEvidence"), {
  loading: () => <p role="status">Opening the archive…</p>,
});

const chapters = [
  { id: "overview", label: "The story", date: "2025–2026" },
  { id: "beginning", label: "The invitation", date: "July 2025" },
  { id: "zero", label: "A working body", date: "August–October 2025" },
  { id: "factory", label: "At the factory", date: "October–November 2025" },
  { id: "beta", label: "One hundred", date: "Late 2025–early 2026" },
  { id: "workshop", label: "Learning onsite", date: "February 2026" },
  { id: "listening", label: "Small moments", date: "Spring 2026" },
  { id: "cad", label: "The little loop", date: "April–May 2026" },
  { id: "production", label: "One into many", date: "June 2026" },
  { id: "app-world", label: "A little home", date: "July 2026" },
  { id: "shipping", label: "Ten at a time", date: "August 2026" },
  { id: "community", label: "In your lives", date: "Life with Milu" },
  { id: "demand", label: "The harder test", date: "August 2026" },
  { id: "ending", label: "A second question", date: "November 2026 / looking forward" },
];
const evidenceTitles: Record<EvidenceKind, string> = {
  tiktok: "The early TikToks",
  prototypes: "Prototype history & first working demos",
  materials: "Material & color references",
  beta: "From the beta workbench",
  factory: "Factory films & production details",
  production: "One into many · Production photographs & films",
  cad: "The top cover & carrying loop",
  community: "The BabyMilu family album",
  website: "Four versions of the launch website",
  credits: "Made together",
};

function Photo({ file, alt, caption, eager = false }: {
  file: string; alt: string; caption: string; eager?: boolean;
}) {
  return <figure className={s.photo}>
    {file === "proto-three-dvts.webp" ? <EnclosurePhoto alt={alt} /> : <img src={`/babymilu/${file}`} alt={alt} loading={eager ? "eager" : "lazy"} />}
    <figcaption>{caption}</figcaption>
  </figure>;
}

function Copy({ label, title, children }: { label: string; title: ReactNode; children: ReactNode }) {
  return <div className={s.copy}>
    <span className={s.label}>{label}</span>
    <h2>{title}</h2>
    {children}
  </div>;
}

export default function BabyMiluStory() {
  const [active, setActive] = useState(0);
  const [reading, setReading] = useState(false);
  const [evidence, setEvidence] = useState<EvidenceKind | null>(null);
  const theater = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const chapterStrip = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const activeRef = useRef(0);
  const readingRef = useRef(false);
  const scrollFrame = useRef(0);
  const evidenceTrigger = useRef<HTMLElement | null>(null);

  const go = (index: number) => {
    const el = viewport.current;
    if (!el) return;
    const next = Math.max(0, Math.min(index, chapters.length - 1));
    el.scrollTo({ left: next * el.clientWidth, behavior: readingRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" as ScrollBehavior : "smooth" });
  };

  useEffect(() => {
    const el = viewport.current;
    const main = theater.current;
    if (!el || !main) return;
    let lastWheel = -Infinity;
    let accumulated = 0;
    let direction = 0;
    let advanced = false;
    let nativeGesture = false;
    let axis: "horizontal" | "vertical" | null = null;
    let horizontal = 0;
    let vertical = 0;

    const onWheel = (event: WheelEvent) => {
      if (readingRef.current || dialog.current?.open) return;
      const now = performance.now();
      // A trackpad's momentum belongs to the same gesture as the initial flick.
      if (now - lastWheel > 200) {
        accumulated = 0;
        direction = 0;
        advanced = false;
        nativeGesture = false;
        axis = null;
        horizontal = 0;
        vertical = 0;
      }
      lastWheel = now;
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey) {
        nativeGesture = true;
        return;
      }
      if (nativeGesture || !event.cancelable) return;
      const target = event.target;
      if (target instanceof Element && target.closest("input, select, textarea, model-viewer, [contenteditable]")) return;

      // Decide from the gesture, not one noisy diagonal trackpad event.
      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? el.clientHeight : 1;
      const deltaY = event.deltaY * unit;
      horizontal += Math.abs(event.deltaX * unit);
      vertical += Math.abs(deltaY);
      if (!axis && horizontal + vertical >= 12) {
        if (vertical > horizontal * 1.1) axis = "vertical";
        else if (horizontal > vertical * 1.1) axis = "horizontal";
      }
      if (axis === "horizontal") return;
      event.preventDefault();
      if (!axis || advanced || Math.abs(deltaY) < 1) return;
      const index = Math.round(el.scrollLeft / el.clientWidth);
      // Do not interrupt a chapter transition started by buttons or a swipe.
      if (Math.abs(el.scrollLeft - index * el.clientWidth) > 2) {
        advanced = true;
        return;
      }
      const nextDirection = Math.sign(deltaY);
      if (nextDirection !== direction) accumulated = 0;
      direction = nextDirection;
      const next = index + direction;
      // Keep the stage still at either endpoint, including trackpad momentum.
      if (next < 0 || next >= chapters.length) return;
      accumulated += Math.abs(deltaY);
      if (accumulated < 48) return;
      advanced = true;
      el.scrollTo({
        left: next * el.clientWidth,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    };

    main.addEventListener("wheel", onWheel, { passive: false });
    return () => main.removeEventListener("wheel", onWheel);
  }, []);

  useEffect(() => {
    const main = theater.current;
    const el = viewport.current;
    if (!main || !el) return;
    const spreads = Array.from(el.children, panel => panel.firstElementChild as HTMLElement);
    const fit = () => {
      const top = main.getBoundingClientRect().top + window.scrollY;
      main.style.setProperty("--story-top", `${top}px`);
      const chrome = main.firstElementChild!.getBoundingClientRect().height
        + main.lastElementChild!.getBoundingClientRect().height;
      const available = window.innerHeight - top - chrome;
      // Never shrink or clip prose to force a slide to fit. Small/zoomed windows
      // use one document scrollbar, with the current chapter's natural height.
      const needsReading = window.innerWidth <= 760
        || spreads.some(spread => spread.getBoundingClientRect().height > available + 1);
      readingRef.current = needsReading;
      setReading(needsReading);
      el.style.setProperty("--chapter-height", `${Math.ceil(spreads[activeRef.current].getBoundingClientRect().height)}px`);
    };
    fit();
    const observer = new ResizeObserver(fit);
    [...spreads, main.firstElementChild!, main.lastElementChild!, ...Array.from(document.querySelectorAll(".site-header, .home-return"))].forEach(el => observer.observe(el));
    window.addEventListener("resize", fit);
    return () => { observer.disconnect(); window.removeEventListener("resize", fit); };
  }, []);

  useEffect(() => {
    const el = viewport.current;
    const spread = el?.children[active]?.firstElementChild;
    if (!el || !spread) return;
    el.style.setProperty("--chapter-height", `${Math.ceil(spread.getBoundingClientRect().height)}px`);
    if (readingRef.current) {
      // A new chapter starts at its beginning, not the previous chapter's bottom.
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [active]);

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const fromHash = () => {
      const hash = window.location.hash.slice(1);
      if (hash === "website-versions") {
        setEvidence("website");
        return;
      }
      const index = chapters.findIndex(({ id }) => id === (hash === "forward" ? "ending" : hash));
      if (index >= 0) {
        activeRef.current = index;
        setActive(index);
        el.scrollTo({ left: index * el.clientWidth, behavior: "instant" as ScrollBehavior });
      }
    };
    fromHash();
    let previousWidth = el.clientWidth;
    const resize = new ResizeObserver(() => {
      // Reading mode changes height per chapter. Only a width change needs
      // horizontal realignment; a height change must not cancel navigation.
      if (el.clientWidth === previousWidth) return;
      previousWidth = el.clientWidth;
      el.scrollTo({ left: activeRef.current * el.clientWidth, behavior: "instant" as ScrollBehavior });
      const strip = chapterStrip.current;
      const selected = strip?.children[activeRef.current] as HTMLElement | undefined;
      if (strip && selected) strip.scrollTo({ left: selected.offsetLeft - strip.offsetLeft - (strip.clientWidth - selected.clientWidth) / 2, behavior: "auto" });
    });
    resize.observe(el);
    window.addEventListener("hashchange", fromHash);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(scrollFrame.current);
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);

  useEffect(() => {
    // A film started in one chapter must not keep speaking from offscreen.
    viewport.current?.querySelectorAll("video").forEach(video => {
      if (evidence || video.closest("section")?.id !== chapters[active].id) video.pause();
    });
    const strip = chapterStrip.current;
    const selected = strip?.children[active] as HTMLElement | undefined;
    if (strip && selected) strip.scrollTo({ left: selected.offsetLeft - strip.offsetLeft - (strip.clientWidth - selected.clientWidth) / 2, behavior: "auto" });
  }, [active, evidence]);

  useEffect(() => {
    if (!evidence) return;
    const el = dialog.current;
    el?.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      evidenceTrigger.current?.focus({ preventScroll: true });
    };
  }, [evidence]);

  const openEvidence = (kind: EvidenceKind) => {
    evidenceTrigger.current = document.activeElement as HTMLElement;
    setEvidence(kind);
  };
  const archive = (kind: EvidenceKind, label: string) => <button className={s.textButton} onClick={() => openEvidence(kind)}>{label}</button>;
  const onScroll = () => {
    cancelAnimationFrame(scrollFrame.current);
    scrollFrame.current = requestAnimationFrame(() => {
      const el = viewport.current;
      if (!el) return;
      const index = Math.max(0, Math.min(chapters.length - 1, Math.round(el.scrollLeft / el.clientWidth)));
      activeRef.current = index;
      setActive(index);
      if (window.location.hash !== `#${chapters[index].id}`) {
        window.history.replaceState(window.history.state, "", `#${chapters[index].id}`);
      }
    });
  };
  const onKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button, a, input, select, textarea, video, model-viewer, [contenteditable]")) return;
    const destination = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: chapters.length - 1 }[event.key];
    if (destination === undefined) return;
    event.preventDefault();
    go(destination);
  };

  return <div className={`${base.page} ${s.page} ${reading ? s.reading : ""}`}>
    <main ref={theater} className={s.theater} aria-label={`BabyMilu, a story in ${chapters.length} chapters`}>
      <div className={s.masthead}>
        <Link href="/projects">All questions</Link>
        <span>BabyMilu <span className={s.muted}>/ 2025–2026</span></span>
        <button onClick={() => openEvidence("credits")}>Made together</button>
      </div>

      <div ref={viewport} className={s.sequence} onScroll={onScroll} onKeyDown={onKeys}
        tabIndex={0} role="region" aria-label={reading ? "BabyMilu story. Swipe sideways or use left and right arrow keys to move between chapters. Scroll the page to read." : "BabyMilu story. Scroll down or up, or use left and right arrow keys, to move between chapters."}>
        <section id="overview" className={`${s.panel} ${s.overview}`} aria-label="The story">
          <div className={s.spread}>
            <div className={s.copy}>
              <span className={s.label}>The question we started with</span>
              <h1>How could AI become a <em>welcome</em> part of someone’s day?</h1>
              <p>Lora and I wanted to bring a character into ordinary life. BabyMilu became a talking plush with a screen for a face, connected to an app.</p>
              <p>I led interaction, firmware, hardware, and manufacturing with our team: from a GoPro inside a Kuromi to 100 hand-built beta units and shipments across 40 states.</p>
              <p>People made clothes for Milu, took it to meals, and helped us debug it. Their affection was real. Whether we could sustain the product remained a harder question.</p>
              <span className={s.status}>Cofounder & CTO · Wound down November 2026</span>
              <div className={s.invitation}>
                <button className={s.start} onClick={() => go(1)}>See and wonder with us <span aria-hidden="true">→</span></button>
                <span>Milu echoes Japanese <i lang="ja-Latn">miru</i> (見る), “to see,” and Latin <i lang="la">mirari</i>, “to wonder at.”</span>
              </div>
            </div>
            <Photo file="hero.webp" alt="Two finished BabyMilu plush companions, one white and one blue" caption="The finished Milus. This story begins with something much less polished." eager />
          </div>
        </section>

        <section id="beginning" className={s.panel} aria-label="July 2025: The invitation">
          <div className={s.spread}>
            <Copy label="July 2025 · The invitation" title={<>A GoPro. A Kuromi.<br />A question.</>}>
              <p>Lora and I believed people wanted characters, not a bland agent intruding into their lives. I’d seen friends struggle with healthy habits, yet follow a reminder from me because they didn’t want to let me down. Could a familiar character give a reminder some of that personal weight?</p>
              <p>We put my GoPro inside a Kuromi, simulated the face, and took it to Japantown to interview strangers. Then we filmed character-alarm ideas and posted despite the cringe. TikTok attention brought our first backers. We had interest in the invitation; we still had to discover what living with the product would feel like.</p>
              {archive("tiktok", "Watch the early TikToks")}
            </Copy>
            <Photo file="prototype.webp" alt="A dismantled Kuromi plush with a GoPro fitted into its face" caption="July 2025 · The animation was simulated. The GoPro was mine." />
          </div>
        </section>

        <section id="zero" className={s.panel} aria-label="August to October 2025: A working body">
          <div className={s.spread}>
            <Copy label="August–October 2025 · A working body" title={<>The shape changed<br />when making got real.</>}>
              <p>I had never developed production hardware. I carried a huge backpack through Shenzhen, learning from vendors and mechanical collaborators.</p>
              <p>The oval face became round as I understood what its shape would ask of a mold. The first interior was too small and ran hot. A shell that held the parts wasn’t yet a body we could live with.</p>
              <p>For its finish, I looked at cosmetics: familiar, matte, and something you could make your own.</p>
              <div className={s.links}>{archive("prototypes", "The prototypes & the first time it spoke")}{archive("materials", "My material and color references")}</div>
            </Copy>
            <Photo file="proto-three-dvts.webp" alt="Three design-validation prototypes with a rectangular, oval, and circular enclosure" caption="Three early enclosures, side by side. The manufacturing constraints changed the design." />
          </div>
        </section>

        <section id="factory" className={`${s.panel} ${s.dark}`} aria-label="October to November 2025: At the factory">
          <div className={s.spread}>
            <Copy label="October–November 2025 · Dongguan" title={<>Our first sample<br />had a very big butt.</>}>
              <p>The community had already voted out the original design. Our first plush sample still had a long way to go.</p>
              <p>That evening, I assembled updated components in a hotel room, ready for the next version the following day. The factory became part of the design process.</p>
              <p className={s.aside}>I learned how much could change in a day when I stayed onsite, defined the requirements clearly, and gave feedback while the work was happening.</p>
              {archive("factory", "Open the factory films & production details")}
            </Copy>
            <div className={s.filmPair}>
              <PlayOnDemandClip name="first-sample" title="The first plush sample" caption="October 28 · The first sample." alt="The first white plush sample turned around to show its oversized back" />
              <PlayOnDemandClip name="hotel-assembly" title="Assembly in the hotel" caption="That evening · Back to the components." alt="Hands assembling the electronic components on a hotel table" />
            </div>
          </div>
        </section>

        <section id="beta" className={s.panel} aria-label="Late 2025 to early 2026: One hundred beta units">
          <div className={s.spread}>
            <Copy label="Late 2025–early 2026 · One hundred beta units" title={<>Through my<br />own hands.</>}>
              <p>Print the parts, assemble the boards, connect the sensors, then test each device with our voice server and app. We shipped a hundred beta units in about two months.</p>
              <p>I was turning screws while supporting people through calls and Discord. Building, shipping, listening, and changing the next batch became one continuous job.</p>
              <p className={s.aside}>Every little failure on my workbench would become someone else’s experience at home.</p>
              {archive("beta", "More from the beta workbench")}
            </Copy>
            <div className={s.singleFilm}><PlayOnDemandClip name="beta-assembly-timelapse" title="A weekend making beta Milus" caption="One long assembly session, sped up · 17 seconds." alt="Assembling beta units with blue plushes and components spread across a worktable" /></div>
          </div>
        </section>

        <section id="workshop" className={`${s.panel} ${s.dark}`} aria-label="February 2026: Learning onsite">
          <div className={s.spread}>
            <Copy label="February 2026 · Back to Dongguan" title={<>A working prototype<br />was only a beginning.</>}>
              <p>I ate and slept in the workshop. Assembly, inspection, sensors, test procedures, matching a device to its box: so many small details were still unresolved.</p>
              <p>How tight should each screw be? How far could Milu fall? How many presses could a button take and still feel crisp? We designed for adults, but children were drawn to it too.</p>
              <p>Living beside the people making Milu changed my understanding of the labor inside an object. A drawing couldn’t have taught me that.</p>
              {archive("factory", "The details we still had to tune")}
            </Copy>
            <Photo file="build/shell-closeup.jpg" alt="A white enclosure showing the speaker grille, buttons, and USB-C port" caption="An earlier shell, November 8, 2025 · Speaker grille, buttons, and USB-C." />
          </div>
        </section>

        <section id="listening" className={s.panel} aria-label="Spring 2026: Small moments">
          <div className={s.spread}>
            <Copy label="Spring 2026 · Learning from people’s homes" title={<>Small moments.<br />Or more peace of mind?</>}>
              <p>Lora and I believed the small moments mattered most: how you woke up and thought about the day could shape your energy. A familiar character might make those moments feel different.</p>
              <p>That belief shaped our reminders. We also wanted Milu to understand someone’s day, but asking people to log their lives felt like homework. Magic Camera and Cosmic Draw made sharing context more playful.</p>
              <p className={s.aside}>Later, we questioned where help should begin. Maybe taking repetitive tasks off someone’s mind would give them more peace than adding another interaction. That challenged our focus on shaping small moments.</p>
              <span className={s.sourceNote}>An early working belief, reconsidered in our later product discussions.</span>
            </Copy>
            <Photo file="magic-camera.webp" alt="A photograph shared with Milu through Magic Camera" caption="Magic Camera · App design by Tammy Chen. Making context easier to share was one experiment, not proof of understanding." />
          </div>
        </section>

        <section id="cad" className={s.panel} aria-label="April to May 2026: The little loop">
          <div className={s.spread}>
            <Copy label="April–May 2026 · One detail, several disciplines" title={<>The little<br />carrying loop.</>}>
              <p>Pick Milu up by its hanger: the fabric lifts, but the electronic core has weight.</p>
              <p>I worked through mounting approaches with mechanical and factory collaborators. The loop had to carry the load, protect the core, and be sewn into the body while keeping the face usable.</p>
              <p className={s.aside}>The soft outside and the hard inside had to be designed together.</p>
              {archive("cad", "Turn the top cover and loop around in 3D")}
            </Copy>
            <div className={s.photoPair}>
              <Photo file="hanger-test.webp" alt="A printed carrying-loop mounting trial with screw posts" caption="April discussion · A printed mounting trial." />
              <Photo file="cad/top-cover-loop.webp" alt="CAD render of the top cover and carrying loop" caption="May 2026 · An iteration from our CAD files." />
            </div>
          </div>
        </section>

        <section id="production" className={s.panel} aria-label="June 2026: One into many">
          <div className={s.spread}>
            <Copy label="June 2026 · One becomes many" title={<>A product<br />in a box.</>}>
              <p>Eventually the parts, software, fabric, assembly, and inspection came together in a production run.</p>
              <p>The first time I saw the finished product in its box, I pretty much cried. “Our baby is ready to see the world.”</p>
              <p className={s.aside}>What looked like one little companion contained the work of a lot of people.</p>
              <div className={s.links}>{archive("production", "More photographs & films from production")}{archive("credits", "Meet the people who made it possible")}</div>
            </Copy>
            <div className={s.photoPair}>
              <Photo file="production/production-rows-wide.webp" alt="White BabyMilu plush units lined up in black trays across a long production table" caption="From the production archive · One becomes many." />
              <Photo file="box.webp" alt="A finished BabyMilu in retail packaging labeled BM-DVT-001" caption="June 28, 2026 · A finished boxed unit, not a record of that exact first-box moment." />
            </div>
          </div>
        </section>

        <section id="app-world" className={s.panel} aria-label="July 2026: The home system and Cosmic Draw">
          <div className={s.spread}>
            <Copy label="July 2026 · The app grew, too" title={<>A little home<br />on the screen.</>}>
              <p>Later in the project, we added a home system and Cosmic Draw to the app.</p>
              <p>Reminders, alarms, tasks, the camera, and Moments shared an illustrated room with the character. Cosmic Draw had its own place there, too.</p>
              <span className={s.sourceNote}>Screenshots from July 7, 2026. Open either one to look closer.</span>
            </Copy>
            <div className={s.appScreens}>
              <figure className={s.photo}>
                <a href="/babymilu/app-additions/app-home-room.webp" target="_blank" rel="noreferrer" aria-label="Open the home system screenshot at full size">
                  <img src="/babymilu/app-additions/app-home-room.webp" width={1206} height={2622} alt="BabyMilu’s pink illustrated home screen, with a character and labeled reminders, tasks, camera, alarm, Draw, and Moments" loading="lazy" />
                </a>
                <figcaption>A home for the character.</figcaption>
              </figure>
              <figure className={s.photo}>
                <a href="/babymilu/app-additions/cosmic-draw.webp" target="_blank" rel="noreferrer" aria-label="Open the Cosmic Draw screenshot at full size">
                  <img src="/babymilu/app-additions/cosmic-draw.webp" width={1206} height={2622} alt="Cosmic Draw’s purple capsule machine, shown mid-draw in the app" loading="lazy" />
                </a>
                <figcaption>Cosmic Draw, mid-draw.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="shipping" className={s.panel} aria-label="August 2026: Ten beta units at a time">
          <div className={s.spread}>
            <Copy label="August 2026 · From the attic to USPS" title={<>Ten at a time.</>}>
              <p>I used my orange duffel bag to carry the beta units to USPS. Ten devices each trip, back and forth from our little attic.</p>
              <p>Drop off a batch, then back for the next one.</p>
            </Copy>
            <div className={s.shippingPhotos}>
              <figure className={s.photo}>
                <a href="/babymilu/beta-shipping/img-7341.webp" target="_blank" rel="noreferrer" aria-label="Open the orange duffel photograph at full size">
                  <img src="/babymilu/beta-shipping/img-7341.webp" width={1350} height={1800} alt="Yan carrying a large orange duffel bag in a hallway, taking a selfie" loading="lazy" />
                </a>
                <figcaption>My orange duffel. Ten devices per trip.</figcaption>
              </figure>
              <figure className={s.photo}>
                <a href="/babymilu/beta-shipping/img-7344.webp" target="_blank" rel="noreferrer" aria-label="Open the USPS drop-off photograph at full size">
                  <img src="/babymilu/beta-shipping/img-7344.webp" width={1350} height={1800} alt="BabyMilu boxes stacked beside the USPS prepaid-package drop-off sign" loading="lazy" />
                </a>
                <figcaption>August 3, 2026 · A batch at USPS.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="community" className={`${s.panel} ${s.family}`} aria-label="Life with Milu: The community">
          <div className={s.spread}>
            <Copy label="Life with Milu · From the community" title={<>You made<br />room for Milu.</>}>
              <p>At lunch. Beside a dog. In a little sweater someone found just for him. People made a world around Milu that we could never have designed on our own.</p>
              <p>Your patience, inventions, bug reports, and excitement helped shape the next version. Being loved didn’t excuse the things that broke; it made fixing them matter more.</p>
              <p className={s.aside}>Thank you for making room for this strange little dream.</p>
              {archive("community", "Open the family album & community shrine")}
            </Copy>
            <div className={s.communityGrid}>
              <img src="/babymilu/community/lunch.jpg" alt="Milu joining lunch at a café window" loading="lazy" />
              <img src="/babymilu/community/shrine.jpg" alt="The BabyMilu shrine, with a large plush, two smaller Milus, and purple boxes" loading="lazy" />
              <img src="/babymilu/community/dog.jpg" alt="A dog with a blue Milu at its paws" loading="lazy" />
              <img src="/babymilu/community/sweater.jpg" alt="Milu wearing a small brown knitted sweater" loading="lazy" />
            </div>
          </div>
        </section>

        <section id="demand" className={s.panel} aria-label="August 2026: The harder test">
          <div className={s.spread}>
            <Copy label="August 2026 · The promise meets the market" title={<>Affection was real.<br />Demand was<br />a different question.</>}>
              <p>At Anime NYC, about 5,000 people walked past our booth. Fewer than ten seriously considered buying a plush; fewer than thirty wanted to try the app. Those are my recollections from the event, not a measured conversion funnel.</p>
              <p>When hardware couldn’t carry another funding round, we moved toward software. I still insisted on shipping every unit we had promised. People had been waiting for Milu.</p>
              <p className={s.aside}>We also had to ask whether the daily habit we wanted was a habit people wanted in their lives.</p>
            </Copy>
            <Photo file="boxes.webp" alt="A pallet of packaged BabyMilu units" caption="Packaged units, June 2026 archive · The orders represented promises to people." />
          </div>
        </section>

        <section id="ending" className={`${s.panel} ${s.ending}`} aria-label="A second question and a new reflection">
          <div className={s.spread}>
            <Copy label="November 2026 · The question I’m left with" title={<>What do we owe people who welcome our AI into their lives?</>}>
              <p>Lora and I wanted Milu to fit into the small gaps in a day. Once people welcomed it into their routines, a missed reminder or an unreliable voice became personal. Their affection made me more accountable for what we were asking them to trust.</p>
              <p>We wound down BabyMilu in November 2026 after an honest reflection on the limited market for the self-care companion we wanted to build. We didn’t want to turn it into AI entertainment or make a product that absorbed more of people’s attention.</p>
              <p>To respect our community, we shipped the hardware we had promised. We’re working toward gradually open-sourcing the project so BabyMilu can continue to serve the people who need it.</p>
            </Copy>
            <div className={s.reflection}>
              <p>I’m truly grateful to everyone who believed in us and worked with us to turn BabyMilu from an idea into a real product. I learned so much, in every direction. What stays with me is a belief I hold more firmly than ever:</p>
              <blockquote className={s.lesson}><p>Making something people want is not the same as making something that helps them become who they want to be.</p></blockquote>
              <p>As a builder and a dream maker, I see a harder responsibility: to question what we guide people to want, and to check whether what we build serves their lives beyond the product.</p>
              <Link href="/projects">Back to the collection of questions</Link>
            </div>
          </div>
        </section>
      </div>

      <nav className={s.navigation} aria-label="Story chapters">
        <div ref={chapterStrip} className={s.chapterStrip}>
          {chapters.map((chapter, index) => <button key={chapter.id} aria-current={active === index ? "step" : undefined}
            aria-controls={chapter.id} onClick={() => go(index)}>{chapter.label}</button>)}
        </div>
        <div className={s.transport}>
          <span className={s.progress} role="status" aria-live="polite" aria-atomic="true">{String(active + 1).padStart(2, "0")} / {chapters.length} <span>{chapters[active].date}</span></span>
          <span className={s.hint}>{reading ? "Swipe sideways or use Previous / Next" : "Scroll down to continue · up to go back"}</span>
          <div><button onClick={() => go(active - 1)} disabled={active === 0}>Previous</button><button onClick={() => go(active + 1)} disabled={active === chapters.length - 1}>Next</button></div>
        </div>
      </nav>
    </main>

    <dialog ref={dialog} className={`${d.page} ${s.dialog}`} aria-labelledby="evidence-title" onClose={event => { if (event.target === event.currentTarget) setEvidence(null); }}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close();
      }}>
      {evidence && <>
        <div className={s.dialogHeader}><h2 id="evidence-title">{evidenceTitles[evidence]}</h2><button autoFocus onClick={() => dialog.current?.close()}>Close</button></div>
        <div className={s.dialogBody}><StoryEvidence kind={evidence} /></div>
      </>}
    </dialog>
  </div>;
}
