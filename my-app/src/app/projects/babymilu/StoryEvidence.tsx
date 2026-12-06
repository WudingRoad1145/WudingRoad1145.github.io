"use client";

import { useRef } from "react";
import BetaUserPhotos from "./BetaUserPhotos";
import CadViewer from "./CadViewer";
import CinemaOpening from "./CinemaOpening";
import BuildFilms, { Clip } from "./BuildFilms";
import PlayOnDemandClip from "./PlayOnDemandClip";
import { PackagingDetails } from "./PackagingStudy";
import Community from "./Community";
import TikTokVideos from "./TikTokVideos";
import EnclosurePhoto from "./EnclosurePhoto";
import LearningEvidence, { type LearningEvidenceKind } from "./LearningEvidence";
import s from "./story.module.css";
import d from "./edit.module.css";

export type EvidenceKind =
  | LearningEvidenceKind
  | "designReferences"
  | "tiktok"
  | "prototypes"
  | "beta"
  | "betaPhotos"
  | "packaging"
  | "factory"
  | "production"
  | "cad"
  | "community"
  | "website"
  | "credits"
  | "research";

const asset = (name: string) => `/babymilu/${name}`;

// Keep private repository and design links hidden until their release is ready.
const SHOW_SOURCE_LINKS = false;
const marketingRepo = "https://github.com/Good-Humans-Inc/babymilu-marketing-website";
const websiteVersions = [
  {
    name: "V1",
    period: "July 2025",
    title: "Landing and preorder",
    summary: "Our original landing page and preorder site.",
    links: [
      { label: "Code", href: "https://github.com/Good-Humans-Inc/BabyMilu/tree/preorder" },
      { label: "PR #1", href: "https://github.com/Good-Humans-Inc/BabyMilu/pull/1" },
    ],
  },
  {
    name: "V2",
    period: "October–November 2025",
    title: "Features, voices, videos",
    summary: "Feature sections, character voices, videos, and a preorder flow.",
    links: [
      { label: "Code", href: `${marketingRepo}/tree/dev-video` },
      { label: "Snapshot", href: `${marketingRepo}/tree/staging-v0` },
    ],
  },
  {
    name: "V3",
    period: "December 2025 onward",
    title: "Scroll-driven films",
    summary: "Films, character and plush overlays, and an outfit reveal. Its opening film is preserved here.",
    links: [
      { label: "Code", href: `${marketingRepo}/tree/dev-v3-2` },
      { label: "PR #8", href: `${marketingRepo}/pull/8` },
      { label: "Design", href: "https://www.figma.com/design/zpqkQTMVaesnnxu3RD8pKc/Website?node-id=764-532" },
    ],
  },
  {
    name: "V4",
    period: "April 29, 2026 onward",
    title: "Collage homepage",
    summary: "A later, collage-style homepage.",
    links: [
      { label: "Code", href: `${marketingRepo}/tree/dev/v4-main` },
      { label: "Redesign", href: `${marketingRepo}/commit/dca09484c699` },
    ],
  },
];

const lineage = [
  {
    image: "prototype.webp", w: 750, h: 1000,
    date: "July 2025",
    question: "Would anyone want this character in their life?",
    note: "A GoPro inside a Kuromi. The animation was simulated.",
    alt: "A dismantled Kuromi plushie with a GoPro screen fitted into its face",
  },
  {
    image: "proto-smartwatch.webp", w: 1050, h: 1400,
    date: "Summer 2025",
    question: "Could a ready-made screen be its face?",
    note: "A smartwatch, held up to a fox plush.",
    alt: "A hand holding a smartwatch in a clear case in front of an orange fox plush",
  },
  {
    image: "proto-device-in-plush.webp", w: 787, h: 1400,
    date: "Late summer 2025",
    question: "Could a whole device sit inside the head?",
    note: "A round-screen device with a camera, tried in a plush body.",
    alt: "A round-screen device with a camera and lights, fitted into the head of a white plush",
  },
  {
    image: "proto-oval-shell.webp", w: 1050, h: 1400,
    date: "September 2025",
    question: "What shape fits the body?",
    note: "An oval shell, printed in pink, beside the fox body it had to fit.",
    alt: "An empty orange fox plush body beside a pink 3D-printed oval shell holding a round screen, with a ruler",
  },
  {
    image: "proto-three-dvts.webp", w: 1050, h: 1400,
    date: "The decision",
    question: "Round, not oval",
    note: "Three early enclosures side by side, including my oval prototype.",
    alt: "Three enclosures side by side on a desk: a white dev-kit device, a lavender printed oval shell, and a white printed round shell",
  },
  {
    image: "proto-first-structure.webp", w: 1050, h: 1400,
    date: "Late 2025",
    question: "Does everything fit, and stay cool?",
    note: "Our first structural design. The inside was too small, and it ran hot.",
    alt: "A white printed round enclosure, opened to show a circuit board, battery, and speaker packed tightly, with the screen folded out",
  },
  {
    image: "hanger-test.webp", w: 1200, h: 1600,
    date: "April 2026",
    question: "What happens when someone picks it up?",
    note: "Mounting trials for the carrying loop.",
    alt: "Underside of a printed mount showing screw posts, held over notes",
  },
  {
    image: "cad/top-cover-loop.webp", w: 758, h: 418,
    date: "May 2026",
    question: "Can a factory make it the same way every time?",
    note: "Top cover and loop, from our CAD files.",
    alt: "A render of the top cover and carrying loop in a neutral finish",
  },
];

function Photo({ file, alt, caption, width, height }: {
  file: string; alt: string; caption: string; width?: number; height?: number;
}) {
  return (
    <figure className={d.photo}>
      {file === "proto-three-dvts.webp" ? <EnclosurePhoto alt={alt} /> : <img src={asset(file)} alt={alt} width={width} height={height} loading="lazy" />}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function EvidenceContent({ kind }: { kind: EvidenceKind }) {
  const versions = useRef<HTMLDivElement>(null);
  const skipWebsite = () => {
    const target = versions.current;
    const dialog = target?.closest("dialog");
    if (!target || !dialog) return;
    const margin = parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
    dialog.scrollTo({
      top: dialog.scrollTop + target.getBoundingClientRect().top - dialog.getBoundingClientRect().top - dialog.clientTop - margin,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
    target.focus({ preventScroll: true });
  };

  switch (kind) {
    case "betaPhotos":
      return <BetaUserPhotos />;
    case "metrics":
    case "evaluation":
    case "cloud":
    case "memory":
      return <LearningEvidence kind={kind} />;
    case "tiktok":
      return <TikTokVideos />;
    case "prototypes":
      return <>
        <div className={d.history}>
          {lineage.map((step) => <div key={step.question}>
            <Photo file={step.image} alt={step.alt} caption={step.date} width={step.w} height={step.h} />
            <h3>{step.question}</h3>
            <p>{step.note}</p>
          </div>)}
        </div>
        <div className={d.factoryFilms}>
          <Clip src="/babymilu/build/huaqiangbei-batteries.mp4" poster="/babymilu/build/huaqiangbei-batteries.jpg" label="Sourcing and comparing batteries in Huaqiangbei" title="Sourcing in Huaqiangbei" meta="August 27, 2025" />
          <Clip src="/babymilu/build/first-voice.mp4" poster="/babymilu/build/first-voice.jpg" label="The first working prototype in a fox plush blinking and speaking" title="The first time it spoke" meta="September 18, 2025 · Sound on" />
          <Clip src="/babymilu/build/app-online.mp4" poster="/babymilu/build/app-online.jpg" label="The BabyMilu app connecting to the device and choosing a character" title="The first app connection" meta="October 21, 2025 · Sped up 1.5×" />
        </div>
      </>;
    case "packaging":
      return <PackagingDetails />;
    case "beta":
      return <>
        <p>We were juggling hardware, firmware, cloud, AI, the app, branding, manufacturing, and logistics all at once.</p>
        <div className={d.betaClips}>
          <PlayOnDemandClip name="beta-assembly-timelapse" title="A weekend making beta Milus" alt="Assembling BabyMilu beta units at a worktable, with blue plushes waiting beside the parts" />
          <PlayOnDemandClip name="beta-assembly-closeup" title="Working on the electronic core" caption="Working on the electronic core · 8 seconds." alt="Hands working on the electronics inside a BabyMilu enclosure" />
          <PlayOnDemandClip name="beta-workbench" title="Parts, plushes, and a very full table" caption="Parts, plushes, and a very full table · 6 seconds." alt="Blue plushes, printed enclosures, tools, and partly assembled BabyMilus on the worktable" />
        </div>
        <div className={d.build}><BuildFilms /></div>
      </>;
    case "factory":
      return <>
        <div className={d.factoryFilms}>
          <Clip src="/babymilu/build/first-sample.mp4" poster="/babymilu/build/first-sample.jpg" label="The first plush sample turned around to show its oversized back" title="The first sample" meta="October 28, 2025" />
          <Clip src="/babymilu/build/hotel-assembly.mp4" poster="/babymilu/build/hotel-assembly.jpg" label="Assembling screws, wires, and a round screen on a hotel table" title="Back to the components" meta="That evening, in the hotel" />
          <Photo file="factory-hotel-plush.webp" alt="The updated electronic components running inside a plush on a hotel bed" caption="Later that night · Ready to try again." />
          <Clip src="/babymilu/build/first-assembled.mp4" poster="/babymilu/build/first-assembled.jpg" label="The first fully assembled BabyMilu held by its carrying loop" title="The first complete Milu" meta="November 1, 2025 · Shanghai" />
          <Clip src="/babymilu/build/subway.mp4" poster="/babymilu/build/subway.jpg" label="A bag of white BabyMilu plush bodies on a subway floor" title="Twenty BabyMilus on the subway" meta="November 7, 2025 · Shenzhen" />
          <Clip src="/babymilu/build/first-shells.mp4" poster="/babymilu/build/first-shells.jpg" label="Rows of white shells on foam trays" title="The first batch of shells" meta="November 8, 2025" />
          <Clip src="/babymilu/build/face-awake.mp4" poster="/babymilu/build/face-awake.jpg" label="An assembled unit with its character face waking up" title="Screws in, face on" meta="December 30, 2025" />
          <Photo file="backpack-sourcing.webp" alt="Luggage and packages collected while sourcing components" caption="My backpack, around the factories." />
          <Photo file="plush-gen2.webp" alt="A blue and white second-generation BabyMilu plush with its face opening empty" caption="The second generation, waiting for its face." />
        </div>
        <div className={d.manufacturingStudy}>
          <div>
            <span className={d.label}>A working prototype wasn’t a production-ready product</span>
            <h3>All the things we still had to tune</h3>
            <p>Meetings, component sourcing, safety tests, and more design iterations followed. The questions got smaller and more specific:</p>
            <dl className={d.questions}>
              <div><dt>Screw tightness</dt><dd>How tight should every screw be?</dd></div>
              <div><dt>Drop testing</dt><dd>How far could Milu fall and still survive?</dd></div>
              <div><dt>Button life</dt><dd>How many presses could a button take and still feel crisp?</dd></div>
              <div><dt>Child safety</dt><dd>We never sold to children, but Milu was too cute. Kids are easily drawn to it, so it had to pass children’s safety tests.</dd></div>
            </dl>
          </div>
          <Clip src="/babymilu/build/shell-closeup.mp4" poster="/babymilu/build/shell-closeup.jpg" label="A new white shell showing the speaker grille, buttons, and USB-C port" title="A new shell, up close" meta="November 8, 2025 · At the factory" />
        </div>
      </>;
    case "production":
      return <>
        <div className={d.productionPhotos}>
          <Photo file="production/production-rows-wide.webp" width={1012} height={1800} alt="White BabyMilus in black trays across a long table, with workshop shelves and windows behind them" caption="White Milus lined up across the production table." />
          <Photo file="production/production-rows-detail.webp" width={1012} height={1800} alt="Rows of white Milus in production trays, with handwritten number labels on several units" caption="A closer look · Handwritten labels on individual Milus." />
        </div>
        <h3>Three views from production</h3>
        <div className={d.productionFilms}>
          <PlayOnDemandClip name="production-trays-overhead" title="An overhead pass across the production trays" caption="Across the trays · 9 seconds." alt="An overhead view of rows of white Milus on a green workbench" />
          <PlayOnDemandClip name="production-trays-closeup" title="A closer look at the production rows" caption="A closer look · 15 seconds." alt="White Milus with printed face graphics and carrying loops, lined up in black trays" />
          <PlayOnDemandClip name="production-trays-wide" title="A wider view of the production table" caption="Along the production table · 12 seconds." alt="Rows of white Milus extending along the production table" />
        </div>
      </>;
    case "cad":
      return <CadViewer id="cad-evidence" />;
    case "community":
      return <Community id="community-album" />;
    case "website":
      return <>
        <div className={d.marketing}><CinemaOpening onSkip={skipWebsite} /></div>
        <div ref={versions} id="website-versions" className={d.versions} tabIndex={-1}>
          {websiteVersions.map((version) => <div key={version.name}>
            <span className={d.label}>{version.name} · {version.period}</span>
            <h3>{version.title}</h3>
            <p>{version.summary}</p>
            {SHOW_SOURCE_LINKS && version.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>)}
          </div>)}
        </div>
      </>;
    case "designReferences":
      return <div className={d.notes}>
        <dl className={d.questions}>
          <div>
            <dt>Tolan · What does a character’s voice promise?</dt>
            <dd>
              When the little alien spoke, testers treated it like a peer. The team gave Tolan a more mature look and voice. For each reply, Tolan combines a consistent character description with memories that fit the conversation. I wonder what someone expects of Milu the first time the plush speaks back.
              <div className={d.referenceLinks}>
                <a href="https://www.tolans.com/relay/designing-tolan-part-1-characters" target="_blank" rel="noreferrer">Tolan’s character sketches ↗</a>
                <a href="https://openai.com/index/tolan/" target="_blank" rel="noreferrer">How Tolan uses memory ↗</a>
              </div>
            </dd>
          </div>
          <div>
            <dt>Lily · When should memory stay quiet?</dt>
            <dd>
              Duolingo illustrates the problem with a learner celebrating the end of a Spanish course. Lily steers them back to Swiss folk music. Lily can now drop her prepared topic. For Milu, that might mean letting a remembered exam go unmentioned when someone picks up the plush to set an alarm.
              <div className={d.referenceLinks}>
                <a href="https://blog.duolingo.com/ai-and-video-call/" target="_blank" rel="noreferrer">Inside a call with Duolingo’s Lily ↗</a>
              </div>
            </dd>
          </div>
          <div>
            <dt>Finch · Who takes the next step?</dt>
            <dd>
              In Finch, you can invite a friend to work on a daily goal. Once they accept, you can see each other’s progress. That reminds me of the role I wanted for Milu. If you said you missed a friend, a good outcome might be the two of you making plans.
              <div className={d.referenceLinks}>
                <a href="https://help.finchcare.com/hc/en-us/articles/37936388919693-Goal-Buddies" target="_blank" rel="noreferrer">Finch’s Goal Buddies ↗</a>
              </div>
            </dd>
          </div>
        </dl>
      </div>;
    case "research":
      return <div className={d.notes}>
        <p>For the next beta, I’d pick one question before writing a dashboard or booking calls. For our character alarm, mine would be “What happened the last morning you slept with Milu beside your bed?” Here’s how I’d follow that morning through.</p>
        <dl className={d.questions}>
          <div><dt>Give people room to disappoint us</dt><dd>I’d offer everyone in the beta an anonymous reply or a call with someone outside the founding team. I’d ask, “Was there a morning when you left Milu off? What did you do instead?” That way, someone could describe their morning without having to take back a kind thing they’d said to me.</dd></div>
          <div><dt>Follow one alarm all the way through</dt><dd>I’d give each alarm a timeline showing when someone set it, when the device received it, whether it sounded, and whether anyone responded. I’d check a few test alarms against what the dashboard said happened before trusting it with a product decision.</dd></div>
          <div><dt>Check the device before interpreting silence</dt><dd>Our charging reports once explained why some Milus went quiet. Next time I’d put the last battery reading, connection, and successful upload beside each timeline. If a device stopped reporting, I’d mark that stretch as unknown until we could check it.</dd></div>
          <div><dt>Let someone walk me through yesterday</dt><dd>One user showed us her morning routine. Another kept Milu by her bed and didn’t know what to say to it. I’d ask where it sat, what else was happening, and what she did next. A device can record that an alarm sounded. Only she can tell me whether it helped her get up.</dd></div>
          <div><dt>Make time to change a decision</dt><dd>We accumulated an insane amount of conversation data that led nowhere. Each week I’d review a few device timelines alongside interview notes, including days when they seemed to disagree. Sometimes the next step would be a hardware fix. Sometimes it would be another question before we built anything.</dd></div>
        </dl>
      </div>;
    case "credits":
      return <div className={s.footer}>
        <div>
          <img src={asset("logo.svg")} alt="BabyMilu" width="90" height="49" />
          <p>Made with a lot of people.<br />Remembered with a lot of love.</p>
        </div>
        <div>
          <p>
            <strong>Lanruo (Lora) Xie</strong> · Cofounder & CEO · Product and evaluation design<br />
            <strong>Yán Fēng</strong> · Cofounder & CTO · Interaction, cloud, memory, hardware, and manufacturing<br />
            <strong>Tammy Chen</strong> · App design and first packaging design<br />
            <strong>Carnia</strong> · Final packaging design, Milu’s nightstand home<br />
            <strong>Jackson Xie</strong> · Engineering<br />
            <strong>Blossom Okonkwo</strong> · Marketing
          </p>
          <p>And our engineering, design, mechanical, factory,<br />and community collaborators.</p>
          <p>Thanks to Gopal, Evan, Lizz, Joy, Miffy, Jiayue, Aaron, Anwei, Charlotte, David, Elaina for believing in this dream with us.</p>
        </div>
      </div>;
  }
}

/** Optional source material; the chronology owns the surrounding dialog and title. */
export default function StoryEvidence({ kind }: { kind: EvidenceKind }) {
  return <div className={d.evidenceBody} data-evidence-kind={kind}>
    <EvidenceContent kind={kind} />
  </div>;
}
