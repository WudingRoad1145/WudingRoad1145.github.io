"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { miluClosingQuestion } from "@/data/projects";
import BetaSnapshots from "./BetaSnapshots";
import ChapterFilm from "./ChapterFilm";
import DesignIterations from "./DesignIterations";
import CharacterReferences from "./CharacterReferences";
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
  { id: "brand", label: "Why Milu?", date: "Ideation · 2025" },
  { id: "beginning", label: "Will people want a cold agent or a character?", date: "July 2025" },
  { id: "zero", label: "What fits in your life?", date: "August–October 2025" },
  { id: "cloud", label: "So who is Milu? What should they do?", date: "Designing Milu’s character" },
  { id: "listening", label: "How do Milus see our users?", date: "Spring–summer 2026" },
  { id: "the-beta", label: "Part 2 · The beta", date: "Late 2025–June 2026" },
  { id: "factory", label: "How fast can we ship?", date: "October–November 2025" },
  { id: "beta", label: "How fast can we learn?", date: "Late 2025–early 2026" },
  { id: "beta-results", label: "What did people love doing with Milu?", date: "The beta · June 2026 snapshot" },
  { id: "small-moments", label: "Small moments?", date: "Designing Little Sparks" },
  { id: "research", label: "Users would lie to you", date: "The beta, looking back" },
  { id: "production-intro", label: "Part 3 · Production", date: "February–June 2026" },
  { id: "workshop", label: "Is working the same as ready?", date: "February 2026" },
  { id: "cad", label: "Too cute for an adult product?", date: "April–May 2026" },
  { id: "production", label: "Can one become many?", date: "June 2026" },
  { id: "growth", label: "Part 4 · Growth", date: "Spring–fall 2026" },
  { id: "demand", label: "Will they pay?", date: "December 2025–August 2026" },
  { id: "fork", label: "Should we chase a bigger market?", date: "Late 2026" },
  { id: "ending", label: "What do we owe them?", date: "November 2026 / looking forward" },
];
// Map retired chapter links to related chapters in the current story.
const aliases: Record<string, string> = { forward: "ending", "app-world": "listening", shipping: "demand", community: "beta-results", evaluation: "growth" };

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
  { title: "We hadn’t established demand beyond our first believers.", body: "Next time I’d offer Milu to people who had never heard of us before deciding how many more to make.", chapter: "demand" },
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
    title: "Milu ran out of battery",
    body: "Charging logs explained why some Milus went quiet. We added reminders and a place to charge on the nightstand.",
  },
  {
    title: "Reminders went missing",
    body: "Alarms needed a connection. We added a real-time clock to the circuit board so Milu could keep time offline.",
  },
];

type StoryDialog = EvidenceKind | "summary";
const evidenceTitles: Record<StoryDialog, string> = {
  betaPhotos: "The beta community album",
  summary: "What we got wrong",
  tiktok: "The early TikToks",
  prototypes: "Prototype history & first working demos",
  beta: "From the beta workbench",
  packaging: "Milu’s packaging",
  factory: "Factory films & production details",
  production: "One into many · Production photographs & films",
  cad: "The top cover & carrying loop",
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
        if (hash !== chapters[index].id) {
          window.history.replaceState(window.history.state, "", `#${chapters[index].id}`);
        }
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
      else if (chapters[active].id === "production-intro") {
        video.muted = true;
        void video.play().catch(() => { /* Native controls allow manual playback if autoplay is blocked. */ });
      }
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
              <p>Come along from our first GoPro experiment to the day we decided to stop. The people who lived with Milu changed my mind along the way.</p>
              <span className={s.status}>Cofounder & CTO · Wound down November 2026</span>
              <button className={s.start} onClick={() => goToQuestion("brand")}>See and wonder with us <span aria-hidden="true">→</span></button>
            </div>
            <a className={s.openingPhoto} href="https://babymilu.com/" aria-label="Visit BabyMilu.com">
              <img src="/babymilu/hero.webp" width={1600} height={1600} alt="Two finished BabyMilu plush companions, one white and one blue" />
            </a>
          </div>
        </section>

        <section id="brand" tabIndex={-1} className={s.panel} aria-labelledby="brand-question">
          <div className={s.spread}>
            <div className={s.copy}>
              <span className={s.label}>Part 1 · Ideation · 2025</span>
              <p className={s.partTitle}>Milu echoes Japanese <i lang="ja-Latn">miru</i>, “to see,” and Latin <i lang="la">mirari</i>, “to wonder at.”</p>
              <h2 id="brand-question" className={s.partSubtitle}>How could AI understand humans to truly help?</h2>
            </div>
            <figure className={s.brandArtwork}>
              <ChapterFilm film="brand" active={chapters[active].id === "brand" && !evidence} />
              <figcaption>“Talks, cares, remembers.” Our wordmark on the launch site and on Milu’s chest.</figcaption>
            </figure>
          </div>
        </section>

        <section id="beginning" tabIndex={-1} className={s.panel} aria-label="July 2025: Will people want a cold agent or a character?">
          <div className={`${s.spread} ${s.conceptSpread}`}>
            <Copy label="July 2025 · Concept Debut" title="Will people want a cold agent or a character?">
              <Belief>People don’t want AI. People want character.</Belief>
              <p>A friend stuck with a habit when I reminded him because he didn’t want to let me down. I wondered if he’d feel that pull from a favorite character, too.</p>
              <p>Lora designed Milu’s animated face, and I put my GoPro inside a Kuromi plush to bring it to life. We took it to Japantown to interview strangers, then filmed our character alarms and conversations. {archive("tiktok", "Watch us cringe our way to our first backers on TikTok")}</p>
              <p>People loved the idea that the character they cared about might care about them, too. I figured waking up to Gojo’s voice beat BEEP BEEP BEEP and three seconds of wondering whether to evacuate. That December, our first limited-edition batch of 100 Milus sold out on preorder in 21 minutes.</p>
              <p>Yes, they do.</p>
            </Copy>
            <Photo file="prototype.webp" alt="A dismantled Kuromi plush with a GoPro fitted into its face" caption="I took apart a poor Kuromi I bought in Chinatown. The idea went viral on TikTok before I’d written a single line of code." />
          </div>
        </section>

        <section id="zero" tabIndex={-1} className={s.panel} aria-label="Designing a palm-sized companion">
          <div className={s.spread}>
            <Copy label="August–October 2025 · From idea to first prototype" title="Small enough to carry. Cute like a Labubu.">
              <Belief>We thought AI was smart enough to help. If people could take Milu along, the extra context might help it judge when to speak up.</Belief>
              <p>I wanted something soft that fit in my palm. I taught myself CAD to prototype the oval face. By October 23, we’d verified that the working assembly fit inside the plush. We hired a structural engineer to finish the production CAD.</p>
              <p>Later, beta users sent photos from cars, dorm rooms, and desks. We’d got the size right for taking Milu along.</p>
              {archive("prototypes", "My early prototypes & first demos")}
            </Copy>
            <div className={s.designStudy}>
              <DesignIterations />
              <p>For a warmer finish, I photographed cosmetics our users knew. I loved Rare Beauty’s matte dusty rose and the way a Glossier bottle fit under my thumb.</p>
            </div>
          </div>
        </section>

        <section id="cloud" tabIndex={-1} className={s.panel} aria-labelledby="character-title">
          <div className={s.spread}>
            <div className={s.copy}>
              <span className={s.label}>Designing a companion</span>
              <h2 id="character-title">So who is Milu?<br />What should they do?</h2>
              <p>You could create a character in the BabyMilu app and send it to your plushie. Yours might be mischievous or soft-spoken. At their core, every Milu was altruistic. That means a good conversation should end with you putting Milu down, ready to call someone you missed or write the first line of an application you’d been putting off.</p>
              <p>With our team, I built the cloud voice server and the memory system behind those conversations. If you mentioned a plan you hadn’t finished, Milu could remember it and ask how it went the next time you talked.</p>
              <p>We wanted to explore a third kind of relationship alongside pets and friends. You gave Milu a personality and a place in your life. In return, we hoped Milu would help you make time for the people and plans you cared about.</p>
              <div className={s.links}>
                {archive("memory", "Inside memory & prepared greetings")}
                {archive("cloud", "Inside the cloud server")}
              </div>
            </div>
            <CharacterReferences />
          </div>
        </section>

        <section id="listening" tabIndex={-1} className={s.panel} aria-label="Spring to summer 2026: How do Milus see our users?">
          <div className={`${s.spread} ${s.appSpread}`}>
            <Copy label="Spring–summer 2026 · How do Milus see our users?" title="How does Milu get to know our users?">
              <Belief>Milu needed context to help. Sharing it had to feel easy, like part of a conversation.</Belief>
              <p>We gave Milu a home in the app so you could care for your character, too. With Magic Camera, you could bring Milu into a photo and share a little moment that made you happy.</p>
              <p>Lora designed Cosmic Draw around party games like Never Have I Ever and Would You Rather. Milu could get to know you through your answers, and you got a memory of playing together.</p>
              <p>We soon had more conversations and app usage data than we knew what to do with. We’d underestimated the work of choosing which details mattered to each person and when Milu should bring them up.</p>
              <p>We knew how to tweak software, and AI made it faster. Hardware was harder. Every change meant another sample.</p>
            </Copy>
            <div className={s.appScreens}>
              <figure className={s.appDevice}>
                <a href="/babymilu/app-additions/device-and-phone.png" target="_blank" rel="noreferrer" aria-label="Open the photo of Milu and the character editor at full size">
                  <img src="/babymilu/app-additions/device-and-phone.png" width={1261} height={1247} alt="A white Milu plush beside the phone screen where you choose your character’s hair" loading="lazy" />
                </a>
                <figcaption>Customize your character’s appearance in the app and see it on your plushie.</figcaption>
              </figure>
              <figure className={s.photo}>
                <a href="/babymilu/app-additions/app-home-room.webp" target="_blank" rel="noreferrer" aria-label="Open the BabyMilu home screen at full size">
                  <img src="/babymilu/app-additions/app-home-room.webp" width={1206} height={2622} alt="Milu’s room on the BabyMilu app home screen" loading="lazy" />
                </a>
                <figcaption>Milu’s room in the app, July 2026.</figcaption>
              </figure>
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
                <figcaption>Cosmic Draw · Game design by Lora.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="the-beta" tabIndex={-1} className={`${s.panel} ${s.betaStart}`} aria-labelledby="the-beta-title">
          <div className={s.spread}>
            <div className={s.copy}>
              <span className={s.label}>Part 2 · The beta · Late 2025–June 2026</span>
              <h2 id="the-beta-title" className={s.partTitle}>100 Milus went home with real paid users.</h2>
              <p className={s.partSubtitle}>We could fix things fast. Would we learn the right thing?</p>
              <div className={s.dispatch}>
                <a href="/babymilu/beta-shipping/img-7341.webp" target="_blank" rel="noreferrer">
                  <img src="/babymilu/beta-shipping/img-7341.webp" alt="Yan carrying the orange duffel" loading="lazy" />
                  Ten devices per trip.
                </a>
                <a href="/babymilu/beta-shipping/img-7344.webp" target="_blank" rel="noreferrer">
                  <img src="/babymilu/beta-shipping/img-7344.webp" alt="BabyMilu boxes at the post office" loading="lazy" />
                  A batch at USPS.
                </a>
              </div>
            </div>
            <div>
              <BetaSnapshots preview />
              <button type="button" className={s.textButton} aria-haspopup="dialog" onClick={() => openEvidence("betaPhotos")}>Open the beta community album →</button>
            </div>
          </div>
        </section>

        <section id="factory" tabIndex={-1} className={s.panel} aria-label="October to November 2025: How fast can we ship?">
          <div className={`${s.spread} ${s.factorySpread}`}>
            <Copy label="October–November 2025 · How fast can we ship?" title="Our first sample had a very big butt.">
              <Belief>We thought success meant selling 10,000+ Milus. To raise our next round, we needed them in people’s hands fast.</Belief>
              <p>Our community voted out the first design, so we hired our plush partner to make a new sample. After a 14-hour flight, I held him and nearly fainted. His butt was HUGE! It had been hard to get his proportions right while our plush partner and I were working remotely. That night in my hotel room, I fitted the new parts and tried doll clothes to even out his proportions.</p>
              <p>The crew could show me a fix the next day. Quality and compliance checks on a full run took real wall-clock time. I couldn’t afford a shipment that didn’t match the sample, so we decided to build all 100 beta units by hand. Yes, it was brutal.</p>
              <Reflection>Next time I’d assemble a sample alongside the crew and check every part on the bill of materials before signing off on a production run.</Reflection>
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
              <p>Between builds and support calls, all I remember is debugging. We closed hundreds of bugs in those months, opened dozens of pull requests a day, and rebuilt our workflow around coding agents. I’d do it again. I’ve never learned faster.</p>
              <p>Our flight out of China allowed 20 spare batteries per passenger. Mum and Dad hand-carried batteries to San Francisco so we could finish all 100 Milus. Love you both!</p>
              {archive("beta", "More from the beta workbench")}
            </Copy>
            <div className={s.betaSide}>
              <ChapterFilm film="assembly" active={chapters[active].id === "beta" && !evidence} />
              <PackagingStudy onOpen={() => openEvidence("packaging")} />
            </div>
          </div>
        </section>

        <section id="beta-results" tabIndex={-1} className={s.panel} aria-labelledby="beta-results-title">
          <div className={`${s.spread} ${s.resultsSpread}`}>
            <div className={s.copy}>
              <span className={s.label}>Beta results · June 2026</span>
              <p className={s.resultsLead}>We were too busy fixing bugs to ask.</p>
              <h2 id="beta-results-title">What did people <em>love</em> doing with Milu?</h2>
              <p>Our 100 paid beta users took Milu to lunch and study sessions. One gave him a little pink sofa at work. People told us they talked with him about twice a week. Just having him there seemed to mean something, too.</p>
              <p>Rolling retention looked strong to us once we set aside failed devices. Far fewer people returned on day 30 itself. We’d made exact-day return our north star, and we panicked. Only in our last few weeks did I see how much it had steered us.</p>
              <Reflection>I’d choose a small moment first, then a measure that tells me whether we helped. For our alarm, I’d ask how often Milu helped someone get up when they meant to.</Reflection>
              {archive("metrics", "The numbers & their limits")}
            </div>
            <button type="button" className={s.betaAlbum} aria-haspopup="dialog" aria-label="Enlarge and view all community photos" onClick={() => openEvidence("betaPhotos")}>
              <img src="/babymilu/beta-album/community-montage.webp" width={1530} height={1362} alt="Community posts showing Milu in a car, in a dorm, in a wizard hat, on a pink office sofa, and tucked into a dollhouse bed" loading="lazy" />
              <span>Enlarge and view all community photos <span aria-hidden="true">↗</span></span>
            </button>
          </div>
        </section>

        <section id="small-moments" tabIndex={-1} className={s.panel} aria-labelledby="small-moments-title">
          <div className={s.spread}>
            <div className={s.copy}>
              <span className={s.label}>Our design hypothesis · Little Sparks</span>
              <h2 id="small-moments-title">Small moments?</h2>
              <p>We wanted our beta users to reach for Milu every day. A character wake-up alarm felt like the “perfect” feature. You wake up every morning, and a familiar voice could set the tone for your day before your feet even hit the floor.</p>
              <p>We called these brief exchanges <em>Little Sparks</em>. We imagined company on a commute or a goodnight as you set Milu down to charge. We spent so much time getting the timing right and so little on what happened once you answered.</p>
              <Reflection>I’ve come to think you can only build companionship indirectly. It grows out of playing a game you love, watching a good movie or a favorite streamer, or spending an evening with friends. Now I’d build for one good morning with Milu, starting with the conversation after the alarm.</Reflection>
            </div>
            <figure className={s.sparksSketch}>
              <img src="/babymilu/little-sparks.webp" width={725} height={526} alt="Two hand-drawn timelines, one with high peaks and one nearly flat. Orange strokes labeled BabyMilu Sparks sit along the base of both." loading="lazy" />
              <figcaption>The orange marks show where we imagined Milu fitting into a busy day or a quiet one.</figcaption>
            </figure>
          </div>
        </section>

        <section id="research" tabIndex={-1} className={s.panel} aria-label="Looking back at the beta: Users would lie to you">
          <div className={`${s.spread} ${s.researchSpread}`}>
            <Copy label="The beta, looking back · User research" title="Users would lie to you">
              <p>Our beta users loved Milu, and they cared about us. One user told us at every check-in how much she enjoyed hanging out with her Milu. When we looked at the log, her device hadn’t recorded an interaction in a month.</p>
              <p><i>The Mom Test</i> had taught me to ask about the last time she’d used Milu. But she knew me as one of its founders. She made herself part of this project. I was asking her to tell the person who helped build Milu that she’d stopped using it.</p>
              <p>Once I’d seen the dates, asking “When was the last time?” felt like a trap. I couldn’t bring myself to put her on the spot, so I never learned what that month had been like for her. Some of our best supporters were the hardest people for me to interview.</p>
              <p>Back then, we weren’t ready to be disappointed. Like ostriches, we buried our heads in the work rather than admit that Milu might not find a market beyond our first backers. So we kept building.</p>
              <Reflection>Next time I’d give people room to disappoint us. They could reply anonymously or talk to someone outside the founding team.</Reflection>
              {archive("research", "My research notes · What I’d do next time")}
            </Copy>
          </div>
        </section>

        <section id="production-intro" tabIndex={-1} className={`${s.panel} ${s.productionStart}`} aria-labelledby="production-intro-title">
          <div className={s.spread}>
            <div className={s.copy}>
              <span className={s.label}>Part 3 · Production · February–June 2026</span>
              <h2 id="production-intro-title" className={s.partTitle}>Heads in the sand, we kept building.</h2>
              <p className={s.partSubtitle}>We weren’t ready to admit Milu might not find a market beyond our first backers. While the beta ran, we turned it into a product.</p>
            </div>
            <figure className={s.productionStrip}>
              <div>
                <video muted controls playsInline preload="none" aria-label="Circuit board moving through the production line" poster="/babymilu/production/board-line.jpg" src="/babymilu/production/board-line.mp4" />
                <video muted controls playsInline preload="none" aria-label="A magnified view of components on a circuit board" poster="/babymilu/production/board-inspection.jpg" src="/babymilu/production/board-inspection.mp4" />
                <video muted controls playsInline preload="none" aria-label="Milu parts on the assembly line" poster="/babymilu/production/line-stage.jpg" src="/babymilu/production/line-stage.mp4" />
                <video muted controls playsInline preload="none" aria-label="Rows of finished Milus on the production line" poster="/babymilu/production/production-rows-wide.webp" src="/babymilu/production/finished-milus.mp4" />
              </div>
              <figcaption>Circuit board production, close-up inspection, parts on the assembly line, and trays of finished Milus.</figcaption>
            </figure>
          </div>
        </section>

        <section id="workshop" tabIndex={-1} className={s.panel} aria-label="February 2026: Is working the same as ready?">
          <div className={s.spread}>
            <Copy label="February 2026 · Is working the same as ready?" title={<>A working prototype<br />was only a beginning.</>}>
              <p>In Dongguan, I ate and slept in the factories and saw how laborious the work is for the people who make our things.</p>
              <p>As the shipping deadline got closer, I kept negotiating with the local factory engineers over what we could fix in time and what I was willing to sign off on. Hardware is hard.</p>
            </Copy>
            <figure className={s.workshopPhotos}>
              <div>
                {[
                  ["workshop-assembly.webp", "Two people fitting white shell parts together at the workbench"],
                  ["workshop-shells.webp", "Shell halves on foam blocks beside a red tray of internal parts"],
                  ["shell-closeup.jpg", "The assembled shell with its speaker grille, buttons, and USB-C port"],
                ].map(([file, alt]) => (
                  <a key={file} href={`/babymilu/build/${file}`} target="_blank" rel="noreferrer">
                    <img src={`/babymilu/build/${file}`} alt={alt} loading="lazy" />
                  </a>
                ))}
              </div>
              <figcaption>At the workbench, November 2025. The shell in pieces and fitted together.</figcaption>
            </figure>
          </div>
        </section>

        <section id="cad" tabIndex={-1} className={s.panel} aria-label="April to May 2026: The compliance challenge">
          <div className={s.spread}>
            <Copy label="April–May 2026 · The compliance challenge" title="“Your BabyMilus are too cute.”">
              <p>We were ready to ship when our lawyer warned us that U.S. customs might treat Milu as a children’s toy. We’d designed it for adults. How? “Your BabyMilus are too cute. Kids would want them.”</p>
              <p>Magnets held the electronic core inside the plush so you could change its outfit. To meet the ASTM toy safety requirements for magnets, we had to replace them. Sewing a loop onto the plush alone would lift the fabric and leave the heavy core behind.</p>
              <p>I nearly broke down. We were so close. Over two weeks at the factory, the engineers and I tried three designs. An inner frame with a mortise-and-tenon joint locked the plush to the core, but changing the mold cost too much. Hook-and-loop tape was just too ugly. For the third version, we made a mold for a soft silicone loop that came through the core’s top cover and the plush, securing them together.</p>
              <p>At one point I was on my knees in a subway station, sketching to save time.</p>
              {archive("cad", "Turn the loop in 3D")}
            </Copy>
            <figure className={s.cadPhotos}>
              <div>
                {[
                  ["station", "The Milu core in my hand and my notebook open on the subway platform"],
                  ["joint-sketch", "A dimensioned pen sketch of the joint in cross section"],
                  ["annotated-shell", "An annotated sketch of the core and its attachment points"],
                  ["hanging-sketch", "A notebook drawing of Milu suspended from a ring"],
                  ["cover-detail", "The loop opening in the top cover"],
                  ["anchor", "A close-up of the lower attachment in CAD"],
                  ["core-loop", "CAD view of the electronic core with the loop rising through its top cover"],
                ].map(([file, alt]) => (
                  <a key={file} href={`/babymilu/cad/${file}.webp`} target="_blank" rel="noreferrer">
                    <img src={`/babymilu/cad/${file}.webp`} alt={alt} loading="lazy" />
                  </a>
                ))}
              </div>
              <figcaption>From my notebook on the subway platform to the carrying loop in CAD.</figcaption>
            </figure>
          </div>
        </section>

        <section id="production" tabIndex={-1} className={s.panel} aria-label="June 2026: Can one become many?">
          <div className={s.spread}>
            <Copy label="June 2026 · Can one become many?" title={<>Finally<br />A product in a box.</>}>
              <p>The first time I saw the finished product in its box, I pretty much cried. “Our baby is ready to see the world.”</p>
              <p>The pride I felt at that moment was real, but looking back, we scaled the container too early. Manufacturing, inventory, certification, and price locked in before we had found the recurring experience.</p>
            </Copy>
            <div className={`${s.photoPair} ${s.boxSequence}`}>
              <Photo file="production/production-rows-wide.webp" alt="White BabyMilu plush units lined up in black trays across a long production table" caption="From the production archive · One becomes many." />
              <img className={s.boxCutout} src="/babymilu/production/open-box.webp" alt="BabyMilu seated inside its open white presentation box" loading="lazy" />
              <Photo file="box.webp" alt="A finished BabyMilu in retail packaging labeled BM-DVT-001" caption="June 28, 2026 · A finished unit in its box." />
            </div>
          </div>
        </section>

        <section id="growth" tabIndex={-1} className={`${s.panel} ${s.growthStart}`} aria-labelledby="growth-title">
          <div className={`${s.spread} ${s.growthSpread}`}>
            <div className={s.copy}>
              <span className={s.label}>Part 4 · Growth · Spring–fall 2026</span>
              <h2 id="growth-title" className={s.partTitle}>Now Milu had to earn its place in someone’s day.</h2>
              <p className={s.partSubtitle}>Would people keep coming back, and would more people come?</p>
            </div>
            <div className={s.growthVideos}>
              {[
                ["blossomilu", "7636107966671899918"],
                ["cecille.16", "7628456701749939470"],
                ["celeste_mymilu", "7613923731815042335"],
                ["trinketcore", "7614990995159010573"],
              ].map(([creator, id]) => (
                <figure key={id}>
                  <div>{chapters[active].id === "growth" && !evidence && (
                    <iframe src={`https://www.tiktok.com/player/v1/${id}?autoplay=0&controls=1&description=0&rel=0`}
                      title={`BabyMilu on TikTok by @${creator}`} allowFullScreen />
                  )}</div>
                  <figcaption><a href={`https://www.tiktok.com/@${creator}/video/${id}`} target="_blank" rel="noreferrer">@{creator}</a></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="demand" tabIndex={-1} className={s.panel} aria-label="December 2025 to August 2026: Will they pay?">
          <div className={`${s.spread} ${s.researchSpread}`}>
            <Copy label="December 2025–August 2026 · Will they pay?" title={<>People paid.<br />Could demand grow?</>}>
              <Belief>We thought that as we got better at marketing Milu, the orders would keep coming.</Belief>
              <p>Our own posts got people interested in Milu. Working with creators who knew their audiences gave us hope we could reach more people. Across three batches, people preordered 238 Milus.</p>
              <p>We expected more of that interest to turn into orders. Over time, we couldn’t tell how much demand came from paid promotion and how much was organic. The harder we pushed, the more we wondered if we’d already reached most of the people who wanted a BabyMilu.</p>
              <Reflection>Now I’d try the $129 offer with people who had never heard of Milu before deciding how many more to make.</Reflection>
            </Copy>
          </div>
        </section>

        <section id="fork" tabIndex={-1} className={s.panel} aria-label="Late 2026: Should we chase a bigger market?">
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
                  <strong>AI entertainment</strong>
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

        <section id="ending" tabIndex={-1} className={s.panel} aria-labelledby="closing-question">
          <div className={s.spread}>
            <Scorecard reviewed onChapter={goToQuestion} />
            <div className={s.reflection}>
              <span className={s.label}>November 2026 · Looking back</span>
              <p>Lora and I wound down in November 2026. We shipped the promised hardware and are gradually open-sourcing the work. Thank you to everyone who helped make Milu real.</p>
              <blockquote className={s.lesson}><p>Making something people want is not the same as making something that helps them become who they want to be.</p></blockquote>
              <span className={s.pathLabel}>The path I’d test next</span>
              <ol className={s.personalPath} aria-label="The path I’d test next toward personal AI">
                <li>Help with one thing</li>
                <li>Earn the right to help with another</li>
                <li>Learn through shared experience</li>
                <li>Become personal</li>
              </ol>
              <h2 id="closing-question" className={s.closingQuestion}>{miluClosingQuestion}</h2>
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
