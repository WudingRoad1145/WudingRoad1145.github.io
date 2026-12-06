"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import BetaAssemblyFilm from "./BetaAssemblyFilm";
import DesignIterations from "./DesignIterations";
import PackagingStudy from "./PackagingStudy";
import type { EvidenceKind } from "./StoryEvidence";
import base from "./story.module.css";
import d from "./edit.module.css";
import s from "./sequence.module.css";

const StoryEvidence = dynamic(() => import("./StoryEvidence"), {
  loading: () => <p role="status">Opening the archive…</p>,
});

const chapters = [
  { id: "overview", label: "How could AI be welcome?", date: "2025–2026" },
  { id: "beginning", label: "Will people want a cold agent or a character?", date: "July 2025" },
  { id: "zero", label: "What fits in your palm?", date: "August–October 2025" },
  { id: "factory", label: "Can we rush the factory?", date: "October–November 2025" },
  { id: "beta", label: "How fast can we learn?", date: "Late 2025–early 2026" },
  { id: "beta-results", label: "What did people love doing with Milu?", date: "The beta · June 2026 snapshot" },
  { id: "small-moments", label: "Small moments", date: "Designing Little Sparks" },
  { id: "research", label: "Users could lie to you", date: "The beta, looking back" },
  { id: "cloud", label: "What should Milu remember?", date: "Building voice and memory" },
  { id: "workshop", label: "Is working the same as ready?", date: "February 2026" },
  { id: "cad", label: "Can soft and hard be designed apart?", date: "April–May 2026" },
  { id: "production", label: "Can one become many?", date: "June 2026" },
  { id: "community", label: "Will they make it theirs?", date: "Life with Milu" },
  { id: "listening", label: "How much can we ask of people?", date: "Spring–summer 2026" },
  { id: "evaluation", label: "How did we judge better?", date: "The evaluation project" },
  { id: "demand", label: "Will they pay?", date: "December 2025–August 2026" },
  { id: "fork", label: "Should we chase a bigger market?", date: "Late 2026" },
  { id: "ending", label: "What do we owe them?", date: "November 2026 / looking forward" },
];
// Chapters that were merged keep their old links working.
const aliases: Record<string, string> = { forward: "ending", "app-world": "listening", shipping: "demand" };

// Retrospective questions, not six independently controlled experiments.
const hypotheses = [
  { question: "Do people want an AI companion?", chapter: "research", status: "Mixed", note: "Attachment was real; a recurring need remained unclear." },
  { question: "Does a physical body matter?", chapter: "zero", status: "Not isolated", note: "We never separated the body’s value from the rest." },
  { question: "Do anime characters make people want AI more?", chapter: "beginning", status: "Partly supported", note: "Character preference ≠ a need for ongoing companionship." },
  { question: "Does proactivity matter?", chapter: "beta", status: "Not isolated", note: "Useful reminders didn’t settle the broader question." },
  { question: "Can it become a daily habit?", chapter: "beta-results", status: "Mixed", note: "Milu joined daily routines. Conversations seemed to happen about twice a week." },
  { question: "Will people pay $100–200+?", chapter: "demand", status: "Early buyers: yes", note: "$129 had buyers. Wider demand and $200+ remained unresolved." },
];

const mistakes = [
  { title: "We bundled too many bets.", body: "Six questions, one product. We couldn’t always tell what made it work. Next time: isolate the riskiest assumption and decide what evidence would change our mind.", chapter: "beta" },
  { title: "We hadn’t established demand beyond our first believers.", body: "People paid: a $129 preorder batch sold out in 21 minutes. That didn’t establish repeatable growth. Next time: test demand beyond the first audience before scaling.", chapter: "demand" },
  { title: "We collected context before intent.", body: "More conversation data didn’t tell us how to help. Next time: start with one thing someone wants to do; keep memory that changes the help.", chapter: "listening" },
  { title: "We scaled the container too early.", body: "Manufacturing commitments narrowed our choices before we found the recurring value. Next time: establish that value before making it expensive to change.", chapter: "production" },
];

function Scorecard({ reviewed = false, onChapter }: { reviewed?: boolean; onChapter: (id: string) => void }) {
  return <section className={s.scorecard} data-reviewed={reviewed} aria-label={reviewed ? "Six questions, revisited" : "Six questions we bundled together"}>
    <span className={s.scorecardLabel}>{reviewed ? "Six questions, revisited" : "Six questions, one product"}</span>
    <ol>
      {hypotheses.map((item, index) => <li key={item.question}>
        <button className={s.scorecardQuestion} onClick={() => onChapter(item.chapter)}>
          <span className={s.questionNumber} aria-hidden="true">0{index + 1}</span>
          <span>{item.question}</span>
          {!reviewed && <span aria-hidden="true">↗</span>}
        </button>
        {reviewed && <>
          <span className={s.scorecardStatus} data-unresolved={item.status === "Not isolated" || item.status === "Unresolved"}>{item.status}</span>
          <p className={s.scorecardNote}>{item.note}</p>
        </>}
      </li>)}
    </ol>
  </section>;
}

/** What the beta broke first (Yan's account). */
const failures = [
  {
    title: "Milu ran out of battery.",
    body: "Charging logs explained why some Milus went quiet. We added reminders and gave Milu a place to charge on the nightstand.",
  },
  {
    title: "Reminders went missing.",
    body: "Alarms needed a connection. We added a real-time clock to the printed circuit board assembly (PCBA) so Milu could keep time offline.",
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
type StoryDialog = EvidenceKind | "summary";
const evidenceTitles: Record<StoryDialog, string> = {
  summary: "What we got wrong",
  tiktok: "The early TikToks",
  prototypes: "Prototype history & first working demos",
  beta: "From the beta workbench",
  packaging: "Milu’s packaging",
  factory: "Factory films & production details",
  production: "One into many · Production photographs & films",
  cad: "The top cover & carrying loop",
  community: "The BabyMilu family album",
  website: "Four versions of the launch website",
  credits: "Made together",
  research: "Notes on user research, from the beta",
  metrics: "What the June 2026 numbers measured",
  evaluation: "Inside the evaluation project · Led by Lora",
  cloud: "Inside the cloud voice server",
  memory: "Inside memory & prepared greetings",
};

function Photo({ file, alt, caption, eager = false }: {
  file: string; alt: string; caption: string; eager?: boolean;
}) {
  return <figure className={s.photo}>
    <img src={`/babymilu/${file}`} alt={alt} loading={eager ? "eager" : "lazy"} />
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

function Belief({ children }: { children: ReactNode }) {
  return <div className={s.belief}><span className={s.beliefLabel}>Our starting point</span> {children}</div>;
}

function Reflection({ children }: { children: ReactNode }) {
  return <p className={s.aside}>{children}</p>;
}

export default function BabyMiluStory() {
  const [active, setActive] = useState(0);
  const [reading, setReading] = useState(false);
  const [evidence, setEvidence] = useState<StoryDialog | null>(null);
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

  const goToQuestion = (id: string) => {
    const index = chapters.findIndex(chapter => chapter.id === id);
    if (index < 0) return;
    go(index);
    // Keep keyboard reading in the destination, not an offscreen scorecard.
    (viewport.current?.children[index] as HTMLElement | undefined)?.focus({ preventScroll: true });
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
      if (target instanceof Element && target.closest("input, select, textarea, model-viewer:not([disable-zoom]), [contenteditable]")) return;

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

  const openEvidence = (kind: StoryDialog) => {
    evidenceTrigger.current = document.activeElement as HTMLElement;
    setEvidence(kind);
  };
  const openSummaryChapter = (id: string) => {
    // Closing this dialog continues reading in the chapter, not at its opener.
    evidenceTrigger.current = document.getElementById(id);
    dialog.current?.close();
    goToQuestion(id);
  };
  const archive = (kind: StoryDialog, label: string) => <button className={s.textButton} onClick={() => openEvidence(kind)}>{label}</button>;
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
        <section id="overview" tabIndex={-1} className={`${s.panel} ${s.overview}`} aria-labelledby="opening-question">
          <div className={s.spread}>
            <div className={s.copy}>
              <span className={s.label}>The question we started with</span>
              <h1 id="opening-question">How could AI become a <em>welcome</em> part of someone’s day?</h1>
              <p>My cofounder and I set out to bring AI to everyday consumers, asking how it could help people become who they want to be. We started with a character in ordinary life: a talking plush with a screen for a face, and an app.</p>
              <p>I led interaction, full-stack engineering—from cloud and memory to hardware—and manufacturing with our team: 100 hand-built beta units and shipments across 40 states.</p>
              <p>Come along from our first GoPro experiment to the day we shipped. Looking back, I can see where the people who lived with Milu changed my mind.</p>
              <span className={s.status}>Cofounder & CTO · Wound down November 2026</span>
              <div className={s.invitation}>
                <button className={s.start} onClick={() => go(1)}>See and wonder with us <span aria-hidden="true">→</span></button>
                <span>Milu echoes Japanese <i lang="ja-Latn">miru</i>, “to see,” and Latin <i lang="la">mirari</i>, “to wonder at.”</span>
              </div>
            </div>
            <a className={s.openingPhoto} href="https://babymilu.com/" aria-label="Visit BabyMilu.com">
              <img src="/babymilu/hero.webp" width={1600} height={1600} alt="Two finished BabyMilu plush companions, one white and one blue" />
            </a>
          </div>
        </section>

        <section id="beginning" tabIndex={-1} className={s.panel} aria-label="July 2025: Will people want a cold agent or a character?">
          <div className={`${s.spread} ${s.conceptSpread}`}>
            <Copy label="July 2025 · Concept Debut" title="Will people want a cold agent or a character?">
              <Belief>People don’t want AI. People want character.</Belief>
              <p>A friend stuck with a habit when I reminded him because he didn’t want to let me down. I wondered if he’d feel that pull from a favorite character, too.</p>
              <p>Lora designed Milu’s animated face, and I put my GoPro inside a Kuromi plush to bring it to life. We took it to Japantown to interview strangers, then filmed our character alarms and conversations. {archive("tiktok", "Watch us cringe our way to our first backers on TikTok")}</p>
              <p>People loved the idea that the character they cared about might care about them, too. I figured waking up to Gojo’s voice beat BEEP BEEP BEEP and three seconds of wondering whether to evacuate. That December, our first limited-edition batch of 100 Milus sold out on preorder in 21 minutes.</p>
              <Reflection>Looking back from 2026, I’d ask a fan to walk me through yesterday. When would they have welcomed a nudge from Gojo? Their answer would tell me more than a like on TikTok.</Reflection>
            </Copy>
            <Photo file="prototype.webp" alt="A dismantled Kuromi plush with a GoPro fitted into its face" caption="I took apart a poor Kuromi I bought in Chinatown. The idea went viral on TikTok before I’d written a single line of code." />
          </div>
        </section>

        <section id="zero" tabIndex={-1} className={s.panel} aria-label="Designing a palm-sized companion">
          <div className={s.spread}>
            <Copy label="August–October 2025 · From idea to first prototype" title="Small enough to carry. Cute like a Labubu. A reason to return?">
              <Belief>We thought AI was smart enough to help. What it lacked was context. If people could take Milu anywhere and share what was happening, we thought it could learn when to offer a hand.</Belief>
              <p>Seeing people carry Labubus on their bags gave me a starting point. I wanted Milu to fit in my palm and feel fluffy, soothing, and familiar before it ever spoke.</p>
              <p>I taught myself CAD to prototype the oval face. By October 23, our first engineering verification prototype showed that the working assembly fit inside the plush. We then hired a structural engineer to finish the production CAD.</p>
              {archive("prototypes", "My early prototypes & first demos")}
            </Copy>
            <div className={s.designStudy}>
              <DesignIterations />
              <p>An all-white shell felt cold to me, so I photographed cosmetics our users already knew. I loved Rare Beauty’s matte, dusty-rose finish and the way a Glossier bottle makes room for your thumb. I wanted Milu to feel that warm and familiar in your hand.</p>
            </div>
          </div>
        </section>

        <section id="factory" tabIndex={-1} className={s.panel} aria-label="October to November 2025: Can we rush the factory?">
          <div className={`${s.spread} ${s.factorySpread}`}>
            <Copy label="October–November 2025 · Can we rush the factory?" title="Our first sample had a very big butt.">
              <Belief>We thought success meant selling 10,000+ Milus. To raise our next round, we needed them in people’s hands fast.</Belief>
              <p>Our community voted out the original design, so we hired our plush partner to make the new sample. One 14-hour flight later, I held him and nearly fainted. His butt was HUGE! I finally saw how far a drawing was from a finished product. That night in my hotel room, I fitted the new parts and tried off-the-shelf doll clothes to even out his proportions.</p>
              <p>Working alongside the factory crew, I could see a fix the next day. Quality control and compliance checks on a full run took even longer. I learned to respect that wall-clock time.</p>
              <p>As a first-time founder, I couldn’t afford a shipment that didn’t match the approved sample. To ship something I’d be proud of, I had to understand and own every part on our bill of materials.</p>
              <Reflection>We built all 100 beta units by hand to learn the assembly ourselves and save time and money on factory revisions. Yes, it was brutal.</Reflection>
            </Copy>
            <div>
              <div className={s.filmPair} role="group" aria-label="Compare the first sample and the finished plush">
                <figure>
                  <video controls playsInline preload="none" src="/babymilu/build/first-sample.mp4" poster="/babymilu/build/first-sample.jpg" aria-label="First plush sample with its oversized back" />
                  <figcaption>First plush sample · October 28, 2025</figcaption>
                </figure>
                <figure>
                  <video controls playsInline preload="none" src="/babymilu/design-iterations/turntable.mp4" poster="/babymilu/design-iterations/turntable.webp" aria-label="360-degree view of the finished Milu plush" />
                  <figcaption>What we designed</figcaption>
                </figure>
              </div>
              {archive("factory", "Open the factory films & production details")}
            </div>
          </div>
        </section>

        <section id="beta" tabIndex={-1} className={s.panel} aria-label="Late 2025 to early 2026: How fast can we learn?">
          <div className={`${s.spread} ${s.betaSpread}`}>
            <Copy label="Late 2025–early 2026 · Beta program" title={<>Through my own hands<br />How fast can we learn?</>}>
              <ol className={s.failures} aria-label="What the beta broke first">
                {failures.map((failure, index) => <li key={failure.title}>
                  <span>Failure {index + 1}</span>
                  <h3>{failure.title}</h3>
                  <p>{failure.body}</p>
                </li>)}
              </ol>
              <p>We printed, assembled, and tested all 100 Milus by hand. Between builds, I answered support calls and Discord messages.</p>
              <p>I learned the hard way that on our flight out of China, each passenger could carry only 20 spare rechargeable batteries. My parents flew to San Francisco and hand-carried the batteries we needed for beta. Love you, Mum and Dad!</p>
              {archive("beta", "More from the beta workbench")}
            </Copy>
            <div className={s.betaSide}>
              <BetaAssemblyFilm active={chapters[active].id === "beta" && !evidence} />
              <PackagingStudy onOpen={() => openEvidence("packaging")} />
            </div>
          </div>
        </section>

        <section id="beta-results" tabIndex={-1} className={s.panel} aria-labelledby="beta-results-title">
          <div className={`${s.spread} ${s.resultsSpread}`}>
            <div className={s.copy}>
              <span className={s.label}>Beta results · June 2026</span>
              <p className={s.resultsLead}>We spent every day of beta fixing bugs. With our heads down, we missed the question I most wanted us to ask:</p>
              <h2 id="beta-results-title">What was the one thing people <em>absolutely loved</em> doing with Milu?</h2>
              <p>Our 100 paid beta users showed Milu so much love. They took him to lunch, to study sessions, and along on their commutes. One user even gave him a little pink sofa on their desk. People told us they talked with him about twice a week.</p>
              <p>Our rolling retention looked great to us once we set aside the Milus that had stopped working. Far fewer people came back on day 30 itself. We’d made that exact-day return rate our north star, and we panicked.</p>
              <Reflection>Our biggest bet was on <strong>small moments</strong>. I almost laugh now at how fixated I was on daily use. Only in the project’s last few weeks did I see that we had to earn each return by fitting into someone’s life.</Reflection>
              {archive("metrics", "The numbers & their limits")}
            </div>
            <figure className={s.betaAlbum}>
              <div className={s.betaPhotos}>
                <img className={s.sofaPhoto} src="/babymilu/beta-album/office-sofa.webp" width={514} height={678} alt="Milu sitting on a miniature pink sofa beneath a heart-shaped mirror on a desk" loading="lazy" />
                <img className={s.outfitPhoto} src="/babymilu/beta-album/bunny-outfit.webp" width={383} height={677} alt="Milu wearing a yellow fuzzy outfit with iridescent rabbit ears" loading="lazy" />
                <img className={s.studyPhoto} src="/babymilu/beta-album/study-buddy.webp" width={640} height={672} alt="Milu beside a keyboard while a beta user studies" loading="lazy" />
                <img className={s.conventionPhoto} src="/babymilu/beta-album/convention.webp" width={237} height={236} alt="A red-haired cosplayer holding a blue Milu at a convention" loading="lazy" />
                <img className={s.carPhoto} src="/babymilu/beta-album/car-ride.webp" width={305} height={413} alt="Milu in a pink outfit riding beside the dashboard of a car" loading="lazy" />
              </div>
              <figcaption>Photos from the BabyMilu community during beta.</figcaption>
            </figure>
          </div>
        </section>

        <section id="small-moments" tabIndex={-1} className={s.panel} aria-labelledby="small-moments-title">
          <div className={s.spread}>
            <div className={s.copy}>
              <span className={s.label}>Our design hypothesis · Little Sparks</span>
              <h2 id="small-moments-title">Small moments</h2>
              <p>You only wake up once a day. We started with a character alarm because those first few seconds can set the tone for the whole morning. What would it feel like to hear a familiar voice just as you opened your eyes?</p>
              <p>We called these brief exchanges <em>Little Sparks</em>. We imagined a few words while you got ready, company on the commute, or a goodnight as you set Milu down to charge. Each could fit into a ritual you already had.</p>
              <Reflection>If I tested this today, I’d ask what happened after Milu spoke. Did getting out of bed feel a little easier that morning?</Reflection>
            </div>
            <figure className={s.sparksSketch}>
              <img src="/babymilu/little-sparks.webp" width={725} height={526} alt="Two hand-drawn timelines, one with high peaks and one nearly flat. Orange strokes labeled BabyMilu Sparks sit along the base of both." loading="lazy" />
              <figcaption>The orange marks show where we imagined Milu fitting into a busy day or a quiet one.</figcaption>
            </figure>
          </div>
        </section>

        <section id="research" tabIndex={-1} className={s.panel} aria-label="Looking back at the beta: Users could lie to you">
          <div className={s.spread}>
            <Copy label="The beta, looking back · What is Milu actually for?" title="Users could lie to you">
              <Belief>Asking what people wanted would tell us what to build.</Belief>
              <p>Our Discord was loving and full of requests. Making sense of what people did took far more work than collecting their words. This is how I’d run research now:</p>
              <ol className={s.rules}>
                <li><strong>Ask about yesterday.</strong> Start with a real routine.</li>
                <li><strong>Watch behavior.</strong> Affection ≠ daily use.</li>
                <li><strong>Instrument a question.</strong> Collect data that can change a decision.</li>
                <li><strong>Budget time to make sense of it.</strong> Collection is only the start.</li>
                <li><strong>Protect one question:</strong> what is Milu actually for?</li>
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

        <section id="cloud" tabIndex={-1} className={s.panel} aria-label="Voice and memory: What should Milu remember?">
          <div className={s.spread}>
            <Copy label="My engineering work · Voice and memory" title="What should Milu remember?">
              <p>Say I tell Milu I have an exam on Friday. On Saturday, “How did it go?” might be exactly what I want to hear. But if I’ve picked it up to set an alarm, the exam can wait.</p>
              <p>With our team, I built the cloud voice server and a separate memory worker. Between chats, the worker could draw on conversations, reminders, and Magic Camera posts to prepare a greeting for the next time someone picked up Milu.</p>
              <Reflection>I’d test memory by listening to the next conversation. Did bringing up the exam help me do what I came for?</Reflection>
              <div className={s.links}>
                {archive("memory", "Inside memory & prepared greetings")}
                {archive("cloud", "Inside the cloud server")}
              </div>
            </Copy>
            <figure className={s.systemSketch}>
              <span className={s.label}>From one conversation to the next</span>
              <ol>
                <li><span>While you talk</span><strong>Keep the audio moving</strong><p>Each connection has its own audio decoder. Slow provider calls have a time limit.</p></li>
                <li><span>Between chats</span><strong>Choose what to carry forward</strong><p>A background worker can keep a routine or an unfinished plan, link it to its source, or skip the update.</p></li>
                <li><span>When you return</span><strong>Check the next hello</strong><p>The server can play a greeting prepared from memory if it’s recent and matches your character. Otherwise, it uses a fallback.</p></li>
              </ol>
            </figure>
          </div>
        </section>

        <section id="workshop" tabIndex={-1} className={`${s.panel} ${s.dark}`} aria-label="February 2026: Is working the same as ready?">
          <div className={s.spread}>
            <Copy label="February 2026 · Is working the same as ready?" title={<>A working prototype<br />was only a beginning.</>}>
              <Belief>A working prototype is most of the way to a product.</Belief>
              <p>In Dongguan, I ate and slept in the workshop, and saw how laborious the work is for the people who make our things.</p>
              <p>How tight should each screw be? How far could Milu fall? How many presses could a button take and still feel crisp? And though we never sold to children, Milu was too cute for kids to ignore, so it had to pass children’s safety tests.</p>
              <Reflection>I’d put an early unit in the hands of everyone who might pick it up, including the people who never ordered one.</Reflection>
              {archive("factory", "The details we still had to tune")}
            </Copy>
            <Photo file="build/shell-closeup.jpg" alt="A white enclosure showing the speaker grille, buttons, and USB-C port" caption="An earlier shell, November 8, 2025 · Speaker grille, buttons, and USB-C." />
          </div>
        </section>

        <section id="cad" tabIndex={-1} className={s.panel} aria-label="April to May 2026: Can soft and hard be designed apart?">
          <div className={s.spread}>
            <Copy label="April–May 2026 · Can soft and hard be designed apart?" title={<>The little<br />carrying loop.</>}>
              <Belief>The soft body and the hard core could be designed separately.</Belief>
              <p>Pick Milu up by its hanger: the fabric lifts, but the electronic core has weight.</p>
              <p>I worked through mounting approaches with mechanical and factory collaborators. The loop had to carry the load, protect the core, and be sewn into the body while keeping the face usable.</p>
              <Reflection>Next time I’d bring the plush maker and the structural engineer together over the same piece much earlier.</Reflection>
              {archive("cad", "Turn the top cover and loop around in 3D")}
            </Copy>
            <div className={s.photoPair}>
              <Photo file="hanger-test.webp" alt="A printed carrying-loop mounting trial with screw posts" caption="April discussion · A printed mounting trial." />
              <Photo file="cad/top-cover-loop.webp" alt="CAD render of the top cover and carrying loop" caption="May 2026 · An iteration from our CAD files." />
            </div>
          </div>
        </section>

        <section id="production" tabIndex={-1} className={s.panel} aria-label="June 2026: Can one become many?">
          <div className={s.spread}>
            <Copy label="June 2026 · Can one become many?" title={<>A product<br />in a box.</>}>
              <Belief>We could scale the body while still discovering the value inside it.</Belief>
              <p>The first time I saw the finished product in its box, I pretty much cried. “Our baby is ready to see the world.”</p>
              <p>Looking back, we scaled the container too early. Manufacturing, inventory, certification, and price locked in before we had found the recurring experience.</p>
              <Reflection>I’d test what people came back for before ordering hundreds of bodies. Every design change cost more after that order.</Reflection>
              <div className={s.links}>{archive("production", "More photographs & films from production")}{archive("credits", "Meet the people who made it possible")}</div>
            </Copy>
            <div className={s.photoPair}>
              <Photo file="production/production-rows-wide.webp" alt="White BabyMilu plush units lined up in black trays across a long production table" caption="From the production archive · One becomes many." />
              <Photo file="box.webp" alt="A finished BabyMilu in retail packaging labeled BM-DVT-001" caption="June 28, 2026 · A finished unit in its box." />
            </div>
          </div>
        </section>

        <section id="community" tabIndex={-1} className={`${s.panel} ${s.family}`} aria-label="Life with Milu: Will they make it theirs?">
          <div className={s.spread}>
            <Copy label="Life with Milu · Will they make it theirs?" title={<>You made<br />room for Milu.</>}>
              <Belief>People would make Milu their own.</Belief>
              <p>At lunch. Beside a dog. In a little sweater someone found just for him. People made a world around Milu that we could never have designed on our own.</p>
              <p>Your patience, inventions, and bug reports shaped the next version. Thank you. These were our most devoted users; their experience wasn’t everyone’s.</p>
              <Reflection>The sweaters still mean a lot to me. They tell me what Milu meant to the people who made them. I had far less to go on when I tried to imagine our next hundred customers.</Reflection>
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

        <section id="listening" tabIndex={-1} className={s.panel} aria-label="Spring to summer 2026: How much can we ask of people?">
          <div className={s.spread}>
            <Copy label="Spring–summer 2026 · How much can we ask of people?" title={<>More context.<br />Better help?</>}>
              <Belief>If Milu knew enough about someone, it would know how to help.</Belief>
              <p>People still set reminders in the app. Magic Camera and Cosmic Draw made sharing context playful. I built background memory from conversations, reminders, and Magic Camera: compact facts, open loops, and prepared greetings.</p>
              <p>But we accumulated an insane amount of conversation data that led nowhere. Remembering more ≠ knowing when or how to help.</p>
              <Reflection>Now I’d start with one thing someone wants help doing, then ask what Milu could remember that would change how it helps.</Reflection>
              {archive("memory", "Inside memory & prepared greetings")}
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

        <section id="evaluation" tabIndex={-1} className={s.panel} aria-label="The evaluation project: How did we judge better?">
          <div className={s.spread}>
            <Copy label="The evaluation project · Design led largely by Lora" title={<>A better score.<br />A better companion?</>}>
              <p>Lora led much of our evaluation design. Reviewers annotated conversations before seeing model or peer judgments; prompt variants faced the same conversation turns.</p>
              <p>In one documented run, the combined score improved while the assistant-tone score got worse. The active judge still needed calibration against human labels.</p>
              <Reflection>I’d read the replies where the scores disagreed and ask people to judge them before trusting the average.</Reflection>
              {archive("evaluation", "Inside the evaluation work")}
            </Copy>
            <figure className={s.evalSketch}>
              <span className={s.label}>One prompt comparison · Lower scores were better</span>
              <div className={s.evalResults}>
                <div><span>Combined score</span><strong>Improved</strong><p>Style gains pulled the average down.</p></div>
                <div><span>Assistant-tone score</span><strong>Worsened</strong><p>The targeted behavior moved the other way.</p></div>
              </div>
              <p className={s.evalTakeaway}>Better average ≠ better on every behavior.</p>
              <figcaption>A result from the evaluation log, not a measured gain in user experience.</figcaption>
            </figure>
          </div>
        </section>

        <section id="demand" tabIndex={-1} className={s.panel} aria-label="December 2025 to August 2026: Will they pay?">
          <div className={s.spread}>
            <Copy label="December 2025–August 2026 · Will they pay?" title={<>People paid.<br />Could demand grow?</>}>
              <Belief>Early enthusiasm would become repeatable demand.</Belief>
              <p>A 100-unit preorder batch at $129 sold out in 21 minutes. Our vending experiment later recorded 40 orders averaging $32.11. Early demand was real.</p>
              <p>At Anime NYC, by my count, about 5,000 passed our booth; fewer than ten seriously considered buying. That didn’t isolate price, audience, or the offer. We still shipped what we’d promised—ten at a time, in my orange duffel.</p>
              <Reflection>I knew people would pay $129. I still couldn’t tell who would buy the next batch once we’d reached our first believers.</Reflection>
              {archive("metrics", "Sales, retention & what we counted")}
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

        <section id="fork" tabIndex={-1} className={`${s.panel} ${s.dark}`} aria-label="Late 2026: Should we chase a bigger market?">
          <div className={s.spread}>
            <Copy label="Late 2026 · Should we chase a bigger market?" title={<>Where wanting and<br />helping pulled apart.</>}>
              <Belief>Growing the business and helping people would point the same way.</Belief>
              <p>We hadn’t found enough demand for our original design. We tried an app-only version; the daily draw had shown how games could bring people back.</p>
              <p>The direction we saw led toward AI entertainment and more time in the product. We chose to stop rather than keep building toward that.</p>
              <p>Next time, I’d account for inference cost from day one. It shapes which behaviors we can afford to encourage.</p>
              <Reflection>If I built this again, I’d ask what I hoped someone could do more often in their own life before counting how often they opened our app.</Reflection>
            </Copy>
            <div className={s.fork}>
              <p className={s.forkStart}><span>Where we stood</span>Loved by some. Repeatable demand still unresolved.</p>
              <span className={s.forkSplit} aria-hidden="true" />
              <div className={s.forkPaths}>
                <div className={s.forkAway}>
                  <span>The direction we explored</span>
                  <strong>Gamify further</strong>
                  <em>We tried: an app-only version.</em>
                  <strong className={s.notTaken}>AI entertainment</strong>
                  <em>More time in the product. We stopped here.</em>
                </div>
                <div className={s.forkHome}>
                  <span>Where we started</span>
                  <strong>Help people in their lives beyond the product</strong>
                  <em>The aim we kept. The company we wound down.</em>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="ending" tabIndex={-1} className={`${s.panel} ${s.ending}`} aria-label="November 2026: What do we owe them?">
          <div className={s.spread}>
            <div className={`${s.copy} ${s.closingQuestions}`}>
              <span className={s.label}>November 2026 · Looking back</span>
              <h2>What we learned.<br />What’s still open.</h2>
              <Scorecard reviewed onChapter={goToQuestion} />
            </div>
            <div className={s.reflection}>
              <span className={s.label}>What do we owe the people who welcomed Milu?</span>
              <p>Lora and I wound down in November 2026. We shipped the promised hardware and are gradually open-sourcing the work. Thank you to everyone who helped make Milu real.</p>
              <blockquote className={s.lesson}><p>Making something people want is not the same as making something that helps them become who they want to be.</p></blockquote>
              <span className={s.pathLabel}>The path I’d test next</span>
              <ol className={s.personalPath} aria-label="The path I’d test next toward personal AI">
                <li>Help with one thing</li>
                <li>Earn the right to help with another</li>
                <li>Learn through shared experience</li>
                <li>Become personal</li>
              </ol>
              <div className={s.links}>{archive("summary", "What I’d do differently")}<Link href="/projects">Back to the collection of questions</Link></div>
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
        <div className={s.dialogHeader} data-summary={evidence === "summary"}><h2 id="evidence-title">{evidenceTitles[evidence]}</h2><button autoFocus onClick={() => dialog.current?.close()}>Close</button></div>
        <div className={s.dialogBody}>{evidence === "summary" ? <div className={s.summary}>
          <p className={s.summaryIntro}>Four things I’d change if I started again. The chapters show how we learned them.</p>
          <ol>
            {mistakes.map((mistake, index) => <li key={mistake.chapter}>
              <span className={s.questionNumber}>0{index + 1}</span>
              <h3>{mistake.title}</h3>
              <p>{mistake.body}</p>
              <button className={s.textButton} onClick={() => openSummaryChapter(mistake.chapter)}>{chapters.find(chapter => chapter.id === mistake.chapter)!.label} <span aria-hidden="true">→</span></button>
            </li>)}
          </ol>
        </div> : <StoryEvidence kind={evidence} />}</div>
      </>}
    </dialog>
  </div>;
}
