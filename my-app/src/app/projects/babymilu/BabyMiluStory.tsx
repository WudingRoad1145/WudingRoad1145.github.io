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
  { id: "overview", label: "How could AI be welcome?", date: "2025–2026" },
  { id: "beginning", label: "Will people want a character?", date: "July 2025" },
  { id: "zero", label: "Can it go everywhere?", date: "August–October 2025" },
  { id: "factory", label: "Can we rush the factory?", date: "October–November 2025" },
  { id: "beta", label: "How fast can we learn?", date: "Late 2025–early 2026" },
  { id: "research", label: "What is it actually for?", date: "The beta, looking back" },
  { id: "workshop", label: "Is working the same as ready?", date: "February 2026" },
  { id: "cad", label: "Can soft and hard be designed apart?", date: "April–May 2026" },
  { id: "production", label: "Can one become many?", date: "June 2026" },
  { id: "community", label: "Will they make it theirs?", date: "Life with Milu" },
  { id: "listening", label: "How much can we ask of people?", date: "Spring–summer 2026" },
  { id: "demand", label: "Will they pay?", date: "August 2026" },
  { id: "fork", label: "Should we chase a bigger market?", date: "Late 2026" },
  { id: "ending", label: "What do we owe them?", date: "November 2026 / looking forward" },
];
// Chapters that were merged keep their old links working.
const aliases: Record<string, string> = { forward: "ending", "app-world": "listening", shipping: "demand" };

/** What the beta broke first (Yan's account). */
const failures = [
  {
    title: "Milu ran out of battery.",
    body: "A dead battery turned out to be the No. 1 reason people stop using most devices. We added battery and charging reports with reminders in the app, and redesigned the packaging into a nightstand home where Milu charges while it rests.",
  },
  {
    title: "Reminders went missing.",
    body: "Most missed reminders came from devices that had accidentally gone offline. We added a real-time clock to the board so alarms could run offline, which opened a distributed-systems problem full of edge cases.",
  },
];

/** Beta observations: what people showed us, and what it meant. */
const heard: [string, string][] = [
  ["One participant walked us through her whole morning routine.", "The morning was the real moment, so we designed around waking up."],
  ["Another kept Milu beside her bed, but didn’t know what to say to it.", "An open invitation to chat was a burden. Each interaction got a purpose: an alarm, a reminder, a goodnight."],
  ["Someone needed Milu to stay quiet at work.", "Quiet became a setting."],
  ["Some beta users simply went quiet.", "Charging data showed when Milu had run out of battery."],
  ["Again and again, feeling accompanied didn’t mean keeping a conversation going.", "We stopped treating daily engagement as the goal."],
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
  research: "Notes on user research, from the beta",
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

type Verdict = "held" | "partly" | "wrong";
const verdictWords: Record<Verdict, string> = { held: "Held up", partly: "Partly right", wrong: "Proved wrong" };

/** The belief a chapter tested, with what became of it. */
function Belief({ verdict, note, children }: { verdict: Verdict; note?: string; children: ReactNode }) {
  return <div className={s.belief} data-verdict={verdict}>
    <span className={s.verdict} data-verdict={verdict}>{verdictWords[verdict]}</span>
    <span className={s.beliefLabel}>We believed</span>{" "}
    <span className={s.beliefText}>{children}</span>
    {note && <span className={s.beliefNote}>{note}</span>}
  </div>;
}

function Lesson({ children }: { children: ReactNode }) {
  return <p className={s.aside}><span className={s.lessonLabel}>What I learned</span>{children}</p>;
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
      const index = chapters.findIndex(({ id }) => id === (aliases[hash] ?? hash));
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
        <section id="overview" className={`${s.panel} ${s.overview}`} aria-label="The question we started with">
          <div className={s.spread}>
            <div className={s.copy}>
              <span className={s.label}>The question we started with</span>
              <h1>How could AI become a <em>welcome</em> part of someone’s day?</h1>
              <p>My cofounder and I set out to bring AI to everyday consumers and wonder how that could help people become who they want to become. We started with bringing a character into ordinary life: a talking plush with a screen for a face, and an app.</p>
              <p>I led interaction, full-stack engineering including hardware, and manufacturing with our team: from a GoPro inside a Kuromi to 100 hand-built beta units and shipments across 40 states.</p>
              <p>What we believed, and what each belief ran into. One held; most didn’t.</p>
              <span className={s.status}>Cofounder & CTO · Wound down November 2026</span>
              <div className={s.invitation}>
                <button className={s.start} onClick={() => go(1)}>See and wonder with us <span aria-hidden="true">→</span></button>
                <span>Milu echoes Japanese <i lang="ja-Latn">miru</i> (見る), “to see,” and Latin <i lang="la">mirari</i>, “to wonder at.”</span>
              </div>
            </div>
            <Photo file="hero.webp" alt="Two finished BabyMilu plush companions, one white and one blue" caption="The finished Milus. This story begins with something much less polished." eager />
          </div>
        </section>

        <section id="beginning" className={s.panel} aria-label="July 2025: Will people want a character?">
          <div className={s.spread}>
            <Copy label="July 2025 · Will people want a character?" title={<>A GoPro. A Kuromi.<br />A question.</>}>
              <Belief verdict="held" note="It held to the end: people preferred an assistant with a character.">People want a character, not a bland agent. A familiar one gives a reminder weight.</Belief>
              <p>I’d seen friends follow a reminder from me because they didn’t want to let me down. So we put my GoPro inside a Kuromi, simulated the face, and interviewed strangers in Japantown. Our character-alarm TikToks, posted despite the cringe, brought our first backers.</p>
              <Lesson>Fake it before you build it. A GoPro in a Kuromi tested the invitation before I wrote any firmware.</Lesson>
              {archive("tiktok", "Watch the early TikToks")}
            </Copy>
            <Photo file="prototype.webp" alt="A dismantled Kuromi plush with a GoPro fitted into its face" caption="July 2025 · The animation was simulated. The GoPro was mine." />
          </div>
        </section>

        <section id="zero" className={s.panel} aria-label="August to October 2025: Can it go everywhere?">
          <div className={s.spread}>
            <Copy label="August–October 2025 · Can it go everywhere with you?" title={<>The shape changed<br />when making got real.</>}>
              <Belief verdict="partly" note="Seeing it often mattered, but its real home turned out to be the nightstand.">Bonding comes from frequency (陪伴经济). A Labubu-sized Milu you carry everywhere gets seen all day.</Belief>
              <p>I had never developed production hardware. I carried a huge backpack through Shenzhen, learning from vendors and mechanical collaborators.</p>
              <p>That size squeezed everything. The oval face became round for the mold, and the first interior was too small and ran hot. For the finish, I looked to cosmetics, not alarm clocks.</p>
              <Lesson>Design for where people will actually keep it.</Lesson>
              <div className={s.links}>{archive("prototypes", "The prototypes & the first time it spoke")}{archive("materials", "My material and color references")}</div>
            </Copy>
            <Photo file="proto-three-dvts.webp" alt="Three design-validation prototypes with a rectangular, oval, and circular enclosure" caption="Three early enclosures, side by side. The mold decided the shape." />
          </div>
        </section>

        <section id="factory" className={`${s.panel} ${s.dark}`} aria-label="October to November 2025: Can we rush the factory?">
          <div className={s.spread}>
            <Copy label="October–November 2025 · Can we rush the factory?" title={<>Our first sample<br />had a very big butt.</>}>
              <Belief verdict="wrong">The factory could make our first units fast enough for a beta.</Belief>
              <p>The community had voted out the original design, and our first sample had a long way to go. That night I assembled updated components in a hotel room.</p>
              <p>Onsite, a fix could take a day. But the manufacturing cycle ran on wall-clock time, and no hustle could rush it. So we got hacky: we would hand-make all our beta units.</p>
              <Lesson>Standing next to a feedback loop shortens it. Nothing shortens wall-clock time, so plan your learning around the factory’s clock.</Lesson>
              {archive("factory", "Open the factory films & production details")}
            </Copy>
            <div className={s.filmPair}>
              <PlayOnDemandClip name="first-sample" title="The first plush sample" caption="October 28 · The first sample." alt="The first white plush sample turned around to show its oversized back" />
              <PlayOnDemandClip name="hotel-assembly" title="Assembly in the hotel" caption="That evening · Back to the components." alt="Hands assembling the electronic components on a hotel table" />
            </div>
          </div>
        </section>

        <section id="beta" className={s.panel} aria-label="Late 2025 to early 2026: How fast can we learn?">
          <div className={s.spread}>
            <Copy label="Late 2025–early 2026 · How fast can we learn?" title={<>Through my<br />own hands.</>}>
              <Belief verdict="partly" note="Speed found our failures fast. It never asked what Milu was for.">Iteration speed is everything: build, ship, listen, and change, every week.</Belief>
              <p>Print the parts, assemble the boards, connect the sensors, then test each device with our voice server and app. We shipped a hundred beta units in about two months, while I supported people through calls and Discord.</p>
              <Lesson>Speed only helps when it’s pointed at the right question. We were too busy delivering to ask the most important one: what do people actually use Milu for?</Lesson>
              <div className={s.links}>
                {archive("beta", "More from the beta workbench")}
                <button className={s.textButton} onClick={() => go(chapters.findIndex(({ id }) => id === "research"))}>Next: your users would lie to you →</button>
              </div>
            </Copy>
            <div className={s.betaSide}>
              <div className={s.singleFilm}><PlayOnDemandClip name="beta-assembly-timelapse" title="A weekend making beta Milus" caption="One long assembly session, sped up · 17 seconds." alt="Assembling beta units with blue plushes and components spread across a worktable" /></div>
              <ol className={s.failures} aria-label="What the beta broke first">
                {failures.map((failure, index) => <li key={failure.title}>
                  <span>Failure {index + 1}</span>
                  <h3>{failure.title}</h3>
                  <p>{failure.body}</p>
                </li>)}
              </ol>
            </div>
          </div>
        </section>

        <section id="research" className={s.panel} aria-label="Looking back at the beta: What is it actually for?">
          <div className={s.spread}>
            <Copy label="The beta, looking back · What is Milu actually for?" title={<>Your users<br />would lie to you.</>}>
              <Belief verdict="wrong">If we asked people what they wanted, they would tell us.</Belief>
              <p>Not on purpose. Our Discord was loud, loving, and full of requests, but what people did kept telling a different story. This is how I’d run research now:</p>
              <ol className={s.rules}>
                <li><strong>Ask about yesterday, not someday.</strong> One person’s real morning showed us where Milu belonged.</li>
                <li><strong>Watch what people do,</strong> not what they say they’ll do.</li>
                <li><strong>Instrument the product.</strong> Charging data told us why some people stopped.</li>
                <li><strong>Affection isn’t usage.</strong> People can love Milu and still not need it every day.</li>
                <li><strong>Keep one question above the roadmap:</strong> what do people actually use it for?</li>
              </ol>
              {archive("research", "Read my full notes on user research")}
            </Copy>
            <div className={s.heard}>
              <span className={s.heardTitle}>What we saw, and what it meant</span>
              <ol>
                {heard.map(([saw, meant]) => <li key={saw}>
                  <p className={s.said}>{saw}</p>
                  <p className={s.meant}>{meant}</p>
                </li>)}
              </ol>
            </div>
          </div>
        </section>

        <section id="workshop" className={`${s.panel} ${s.dark}`} aria-label="February 2026: Is working the same as ready?">
          <div className={s.spread}>
            <Copy label="February 2026 · Is working the same as ready?" title={<>A working prototype<br />was only a beginning.</>}>
              <Belief verdict="wrong">A working prototype is most of the way to a product.</Belief>
              <p>In Dongguan, I ate and slept in the workshop, and saw how laborious the work is for the people who make our things.</p>
              <p>How tight should each screw be? How far could Milu fall? How many presses could a button take and still feel crisp? And though we never sold to children, Milu was too cute for kids to ignore, so it had to pass children’s safety tests.</p>
              <Lesson>Design for whoever will pick it up, not only for whoever you sell to.</Lesson>
              {archive("factory", "The details we still had to tune")}
            </Copy>
            <Photo file="build/shell-closeup.jpg" alt="A white enclosure showing the speaker grille, buttons, and USB-C port" caption="An earlier shell, November 8, 2025 · Speaker grille, buttons, and USB-C." />
          </div>
        </section>

        <section id="cad" className={s.panel} aria-label="April to May 2026: Can soft and hard be designed apart?">
          <div className={s.spread}>
            <Copy label="April–May 2026 · Can soft and hard be designed apart?" title={<>The little<br />carrying loop.</>}>
              <Belief verdict="wrong">The soft body and the hard core could be designed separately.</Belief>
              <p>Pick Milu up by its hanger: the fabric lifts, but the electronic core has weight.</p>
              <p>I worked through mounting approaches with mechanical and factory collaborators. The loop had to carry the load, protect the core, and be sewn into the body while keeping the face usable.</p>
              <Lesson>Products fail at the joints, between materials and between disciplines. Design the joint early.</Lesson>
              {archive("cad", "Turn the top cover and loop around in 3D")}
            </Copy>
            <div className={s.photoPair}>
              <Photo file="hanger-test.webp" alt="A printed carrying-loop mounting trial with screw posts" caption="April discussion · A printed mounting trial." />
              <Photo file="cad/top-cover-loop.webp" alt="CAD render of the top cover and carrying loop" caption="May 2026 · An iteration from our CAD files." />
            </div>
          </div>
        </section>

        <section id="production" className={s.panel} aria-label="June 2026: Can one become many?">
          <div className={s.spread}>
            <Copy label="June 2026 · Can one become many?" title={<>A product<br />in a box.</>}>
              <p>Eventually the parts, software, fabric, assembly, and inspection came together in a production run.</p>
              <p>The first time I saw the finished product in its box, I pretty much cried. “Our baby is ready to see the world.”</p>
              <Lesson>What looked like one little companion contained the work of a lot of people.</Lesson>
              <div className={s.links}>{archive("production", "More photographs & films from production")}{archive("credits", "Meet the people who made it possible")}</div>
            </Copy>
            <div className={s.photoPair}>
              <Photo file="production/production-rows-wide.webp" alt="White BabyMilu plush units lined up in black trays across a long production table" caption="From the production archive · One becomes many." />
              <Photo file="box.webp" alt="A finished BabyMilu in retail packaging labeled BM-DVT-001" caption="June 28, 2026 · A finished unit in its box." />
            </div>
          </div>
        </section>

        <section id="community" className={`${s.panel} ${s.family}`} aria-label="Life with Milu: Will they make it theirs?">
          <div className={s.spread}>
            <Copy label="Life with Milu · Will they make it theirs?" title={<>You made<br />room for Milu.</>}>
              <Belief verdict="held">Milu should be an act of self-expression, something people make their own.</Belief>
              <p>At lunch. Beside a dog. In a little sweater someone found just for him. People made a world around Milu that we could never have designed on our own.</p>
              <p>Your patience, inventions, bug reports, and excitement shaped the next version. Being loved didn’t excuse the things that broke; it made fixing them matter more.</p>
              <Lesson>Leave room for people to make it theirs. They’ll design the parts you can’t.</Lesson>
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

        <section id="listening" className={s.panel} aria-label="Spring to summer 2026: How much can we ask of people?">
          <div className={s.spread}>
            <Copy label="Spring–summer 2026 · How much can we ask of people?" title={<>Getting to know you<br />shouldn’t be homework.</>}>
              <Belief verdict="wrong">To really help, Milu should ask people to log the little details of their day.</Belief>
              <p>The small moments mattered: how you wake up can shape your whole day. But logging your life so Milu had enough context was too taxing.</p>
              <p>So we made it a game. Magic Camera brought your character into your photos. Cosmic Draw gave Milu a daily draw, a new chance to get to know you, the way you get to know a good friend. Our app’s daily active users soared.</p>
              <Lesson>Every question you ask costs people something; make sharing feel like play. It worked almost too well, and that led to our hardest question.</Lesson>
            </Copy>
            <div className={s.appScreens}>
              <figure className={s.photo}>
                <a href="/babymilu/magic-camera.webp" target="_blank" rel="noreferrer" aria-label="Open the Magic Camera screenshot at full size">
                  <img src="/babymilu/magic-camera.webp" alt="A Magic Camera post: a character steps into a photo beside a BabyMilu plush in a knitted sweater" loading="lazy" />
                </a>
                <figcaption>Magic Camera · App design by Tammy Chen.</figcaption>
              </figure>
              <figure className={s.photo}>
                <a href="/babymilu/app-additions/cosmic-draw.webp" target="_blank" rel="noreferrer" aria-label="Open the Cosmic Draw screenshot at full size">
                  <img src="/babymilu/app-additions/cosmic-draw.webp" width={1206} height={2622} alt="Cosmic Draw’s purple capsule machine, shown mid-draw in the app" loading="lazy" />
                </a>
                <figcaption>Cosmic Draw, July 2026 · The daily draw.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="demand" className={s.panel} aria-label="August 2026: Will they pay?">
          <div className={s.spread}>
            <Copy label="August 2026 · Will they pay?" title={<>Affection was real.<br />Demand was<br />a different question.</>}>
              <Belief verdict="wrong">Affection and attention would turn into demand.</Belief>
              <p>At Anime NYC, by my count, about 5,000 people walked past our booth. Fewer than ten seriously considered buying; fewer than thirty wanted to try the app. The self-care companion we set out to build had too small a market.</p>
              <p>When the hardware couldn’t carry another funding round, I still insisted we ship every unit we had promised: ten at a time, in my orange duffel, from our attic to USPS.</p>
              <Lesson>Test whether people will pay early, with money, not likes.</Lesson>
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

        <section id="fork" className={`${s.panel} ${s.dark}`} aria-label="Late 2026: Should we chase a bigger market?">
          <div className={s.spread}>
            <Copy label="Late 2026 · Should we chase a bigger market?" title={<>Where wanting and<br />helping pulled apart.</>}>
              <Belief verdict="wrong">Growing the business and helping people would point the same way.</Belief>
              <p>Our original design had too small a market. To succeed as a business, we’d have to gamify further, and we tried with an app-only version. The daily draw had shown how well a game brings people back.</p>
              <p>Followed to the end, the bigger market led to AI entertainment: one more product built to absorb people’s attention. We didn’t believe in building that.</p>
              <p>So we stopped here, and kept BabyMilu where it started: a physical companion that grounds you in your day and nudges you toward a better self.</p>
              <Lesson>Decide what you won’t build before the numbers ask you to.</Lesson>
            </Copy>
            <div className={s.fork}>
              <p className={s.forkStart}><span>Where we stood</span>The original design: loved, with a small market.</p>
              <span className={s.forkSplit} aria-hidden="true" />
              <div className={s.forkPaths}>
                <div className={s.forkAway}>
                  <span>The bigger market</span>
                  <strong>Gamify further</strong>
                  <em>We tried: an app-only version.</em>
                  <strong className={s.notTaken}>AI entertainment</strong>
                  <em>Another attention absorber. We stopped before this.</em>
                </div>
                <div className={s.forkHome}>
                  <span>Where we started</span>
                  <strong>A physical companion that grounds you in your day</strong>
                  <em>We chose this, and stopped the company here.</em>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="ending" className={`${s.panel} ${s.ending}`} aria-label="November 2026: What do we owe them?">
          <div className={s.spread}>
            <Copy label="November 2026 · What do we owe them?" title={<>What do we owe people who welcome our AI into their lives?</>}>
              <p>Once people welcomed Milu into their routines, a missed reminder or an unreliable voice became personal. Their affection made me more accountable for what we were asking them to trust.</p>
              <p>Lora and I wound BabyMilu down in November 2026. We shipped the hardware we had promised, and we’re gradually open-sourcing the project so BabyMilu can keep serving the people who need it. Thank you to everyone who believed in us.</p>
            </Copy>
            <div className={s.reflection}>
              <p>One belief held from start to finish: people want a character, not a bland agent. Most of our other beliefs broke, and each break taught me something. What stays with me is a belief I hold more firmly than ever:</p>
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
