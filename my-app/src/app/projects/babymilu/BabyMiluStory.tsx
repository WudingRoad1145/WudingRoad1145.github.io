"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { ReturnLink } from "@/components/HomeReturn";
import CadViewer from "./CadViewer";
import MoodBoard from "./MoodBoard";
import CinemaOpening from "./CinemaOpening";
import BuildFilms, { Clip } from "./BuildFilms";
import PlayOnDemandClip from "./PlayOnDemandClip";
import Community from "./Community";
import s from "./story.module.css";
import d from "./edit.module.css";

const asset = (name: string) => `/babymilu/${name}`;

// Four reading chapters; the full process evidence remains available on demand.
const chapters = [
  ["beginning", "The bet"],
  ["zero", "Designing for production"],
  ["beta", "Learning to make many"],
  ["ending", "What stays with me"],
];

/*
 * The marketing-site history. The repositories are private today, so links
 * stay hidden until BabyMilu is open-sourced; flip this to true then.
 * Full references (branches, PRs, Figma) are listed in README.md.
 */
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
    summary:
      "Films, character and plush overlays, and an outfit reveal. Its opening film is preserved here.",
    preserved: true,
    links: [
      { label: "Code", href: `${marketingRepo}/tree/dev-v3-2` },
      { label: "PR #8", href: `${marketingRepo}/pull/8` },
      {
        label: "Design",
        href: "https://www.figma.com/design/zpqkQTMVaesnnxu3RD8pKc/Website?node-id=764-532",
      },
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

type Step = {
  image?: string;
  w?: number;
  h?: number;
  date: string;
  question: string;
  note: string;
  alt?: string;
};

const lineage: Step[] = [
  {
    image: "prototype.webp",
    w: 750,
    h: 1000,
    date: "July 2025",
    question: "Would anyone want this character in their life?",
    note: "A GoPro inside a Kuromi. The animation was simulated.",
    alt: "A dismantled Kuromi plushie with a GoPro screen fitted into its face",
  },
  {
    image: "proto-smartwatch.webp",
    w: 1050,
    h: 1400,
    date: "Summer 2025",
    question: "Could a ready-made screen be its face?",
    note: "A smartwatch, held up to a fox plush.",
    alt: "A hand holding a smartwatch in a clear case in front of an orange fox plush",
  },
  {
    image: "proto-device-in-plush.webp",
    w: 787,
    h: 1400,
    date: "Late summer 2025",
    question: "Could a whole device sit inside the head?",
    note: "A round-screen device with a camera, tried in a plush body.",
    alt: "A round-screen device with a camera and lights, fitted into the head of a white plush",
  },
  {
    image: "proto-oval-shell.webp",
    w: 1050,
    h: 1400,
    date: "September 2025",
    question: "What shape fits the body?",
    note: "An oval shell, printed in pink, beside the fox body it had to fit.",
    alt: "An empty orange fox plush body beside a pink 3D-printed oval shell holding a round screen, with a ruler",
  },
  {
    image: "proto-three-dvts.webp",
    w: 1050,
    h: 1400,
    date: "The decision",
    question: "Round, not oval",
    note: "Our first three DVTs, side by side. I realized how hard the mold would be for an irregular shape, so the face became a circle.",
    alt: "Three enclosures side by side on a desk: a white dev-kit device, a lavender printed oval shell, and a white printed round shell",
  },
  {
    image: "proto-first-structure.webp",
    w: 1050,
    h: 1400,
    date: "Late 2025",
    question: "Does everything fit, and stay cool?",
    note: "Our first structural design. The inside was too small, and it ran hot.",
    alt: "A white printed round enclosure, opened to show a circuit board, battery, and speaker packed tightly, with the screen folded out",
  },
  {
    image: "hanger-test.webp",
    w: 1200,
    h: 1600,
    date: "April 2026",
    question: "What happens when someone picks it up?",
    note: "Mounting trials for the carrying loop.",
    alt: "Underside of a printed mount showing screw posts, held over notes",
  },
  {
    image: "cad/top-cover-loop.webp",
    w: 758,
    h: 418,
    date: "May 2026",
    question: "Can a factory make it the same way every time?",
    note: "Top cover and loop, from our CAD files.",
    alt: "A render of the top cover and carrying loop in a neutral finish",
  },
  {
    image: "factory-batch.webp",
    w: 900,
    h: 1600,
    date: "June 2026",
    question: "Can one become many?",
    note: "A still from production footage.",
    alt: "Rows of assembled white plush units on a factory table",
  },
];

function Evidence({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <details className={d.evidence} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>{title}</summary>
      {open && <div className={d.evidenceBody}>{children}</div>}
    </details>
  );
}

function Photo({ file, alt, caption, eager = false }: {
  file: string; alt: string; caption: string; eager?: boolean;
}) {
  return (
    <figure className={d.photo}>
      <img src={asset(file)} alt={alt} loading={eager ? "eager" : "lazy"} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function BabyMiluStory() {
  const [activeChapter, setActiveChapter] = useState("beginning");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let current = chapters[0][0];
        for (const [id] of chapters) {
          const top = document.getElementById(id)?.getBoundingClientRect().top;
          if (top !== undefined && top <= 180) current = id;
        }
        setActiveChapter(current);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <div className={`${s.page} ${d.page}`}>
      <a className={s.skipLink} href="#beginning">Skip to the story</a>
      <main>
        <header className={d.opening}>
          <div>
            <span className={d.label}>BabyMilu · 2025–2026</span>
            <h1>How could AI become a <em>welcome</em> part of someone’s day?</h1>
            <p>
              BabyMilu was a plush companion with a little screen for a face and
              a familiar voice, paired with an app. I cofounded it and led the
              interaction, firmware, hardware, and manufacturing: from a GoPro
              stuffed inside a Kuromi to a factory floor in Dongguan.
            </p>
            <p>
              We shipped to 40 states. Then the people living with Milu and the
              market taught us two different things, and I had to choose
              between them.
            </p>
            <p className={d.hand}>
              the wish, honestly: a little company that leaves people a little better
            </p>
            <p className={d.nameNote}>
              Milu echoes Japanese <i>miru</i>, “to see,” and Latin <i>mirari</i>, “to wonder at.”
            </p>
          </div>
          <Photo file="hero.webp" alt="Two finished BabyMilu plush designs, one white and one blue" caption="Milu’s photoshoot day! After so many awkward little prototypes." eager />
          <dl className={d.meta}>
            <div><dt>My role</dt><dd>Cofounder & CTO · Interaction, firmware, hardware, and manufacturing.</dd></div>
            <div><dt>Made together</dt><dd>With the Milu team and our factory partners.</dd></div>
            <div><dt>Made it into the world</dt><dd>100 hand-built beta units. Eventually shipped to a few hundred people across 40 states.</dd></div>
          </dl>
        </header>

        <nav className={`${s.chapterNav} ${d.nav}`} aria-label="Story chapters">
          {chapters.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={activeChapter === id ? "location" : undefined}>{name}</a>)}
        </nav>

        <section id="beginning" className={`${d.section} ${d.bet}`}>
          <Photo file="prototype.webp" alt="A dismantled Kuromi plushie with a GoPro screen fitted into its face" caption="July 2025 · Yes, that’s a GoPro." />
          <div>
            <span className={d.label}>The bet</span>
            <h2>Would you want this character in your life?</h2>
            <p>We squashed my GoPro inside a Kuromi, simulated the animation, and took it to Japantown to interview strangers. We were testing an invitation before we had a working product.</p>
            <p>Then came filming character-alarm ideas and posting despite the cringe. The TikToks took off, our Discord grew, and we found our first backers. Suddenly, people were waiting for it.</p>
            <p className={d.hand}>Now I had to figure out how to build it.</p>
          </div>
        </section>

        <section id="zero" className={d.section}>
          <div className={d.sectionHeading}>
            <div><span className={d.label}>Designing for production</span><h2>The shape changed<br />when making got real</h2></div>
            <p>I had never developed production hardware. I started from zero, carried a huge backpack through Shenzhen, and learned from vendors and mechanical collaborators. Five prototypes later, the questions were much more concrete.</p>
          </div>
          <div className={d.decisions}>
            <div>
              <Photo file="proto-three-dvts.webp" alt="Three early enclosures: a white device, a lavender oval shell, and a white round shell" caption="Our first three design-validation prototypes, side by side." />
              <h3>Round, not oval</h3>
              <p>The oval was harder to turn into a mold. I moved to a circular face as I understood what an irregular shape would ask of manufacturing.</p>
            </div>
            <div>
              <Photo file="proto-first-structure.webp" alt="An open printed enclosure with its board, battery, speaker, and screen packed tightly together" caption="The first structural design, opened up." />
              <h3>Fitting wasn’t enough</h3>
              <p>The first interior was too small and ran hot. The outside shape, component layout, and space inside had to be worked through together.</p>
            </div>
          </div>
          <div className={d.materials}>
            <div className={d.swatches} aria-label="References from my beauty-store photographs">
              <img src={asset("cmf/cmf-rarebeauty.webp")} alt="Matte dusty-rose Rare Beauty reference" loading="lazy" />
              <img src={asset("cmf/cmf-prada-triangle.webp")} alt="Soft pale-green Prada reference" loading="lazy" />
              <img src={asset("cmf/cmf-glossier.webp")} alt="Milky pink Glossier glass reference" loading="lazy" />
            </div>
            <div><h3>Still something you could make your own</h3><p>Alarm clocks at Target and Nintendo felt too simplified for what I wanted. I looked at cosmetics instead: warm, familiar, matte, a little dreamcore. The object should leave room for self-expression.</p></div>
          </div>
          <Evidence title="Open my material and color reference board"><MoodBoard /></Evidence>
        </section>

        <section id="beta" className={d.section}>
          <div className={d.betaFilm}>
            <PlayOnDemandClip name="beta-assembly-timelapse" title="A weekend making beta Milus" caption="One long assembly session, sped up · 17 seconds." alt="Assembling BabyMilu beta units at a worktable, with blue plushes waiting beside the parts" />
            <div>
              <span className={d.label}>Learning to make many</span>
              <h2>A hundred units,<br />through my own hands</h2>
              <p>Every week brought a new batch: print the parts, assemble the boards, connect sensors, then test each device with our voice server and app. We shipped a hundred beta units in about two months.</p>
              <p>I was turning screws while supporting people through calls and Discord. Building, shipping, listening, and changing the next batch became one continuous job.</p>
              <p className={d.hand}>one Milu at a time.</p>
            </div>
          </div>
          <Evidence title="More from the beta workbench">
            <div className={d.betaClips}>
              <PlayOnDemandClip name="beta-assembly-closeup" title="Working on the electronic core" caption="Working on the electronic core · 8 seconds." alt="Hands working on the electronics inside a BabyMilu enclosure" />
              <PlayOnDemandClip name="beta-workbench" title="Parts, plushes, and a very full table" caption="Parts, plushes, and a very full table · 6 seconds." alt="Blue plushes, printed enclosures, tools, and partly assembled BabyMilus on the worktable" />
            </div>
            <div className={d.build}><BuildFilms /></div>
          </Evidence>
          <div id="listening" className={d.quiet}>
            <div><span className={d.label}>What came back from people’s homes</span><h3>Getting to know someone shouldn’t be homework</h3><p>Asking people to log every little part of their day was too taxing. With Magic Camera and Cosmic Draw, sharing context became a game: talking about what you like and don’t, as you would with a friend.</p><p>Someone else needed Milu to stay quiet at work. We made reminders a choice—in the app, through the plush, or both.</p></div>
            <Photo file="magic-camera.webp" alt="A Magic Camera post showing a photograph shared with Milu" caption="Magic Camera · App design by Tammy Chen." />
          </div>

          <div id="factory" className={d.factory}>
            <div className={d.sectionHeading}>
              <div><span className={d.label}>Dongguan · October 2025</span><h2>The factory became<br />part of the design process</h2></div>
              <div><p>Our first plush sample had a very big butt. Our community had already voted out the original design, so that night I assembled updated components in a hotel room, ready for the second version the next day.</p><p className={d.lesson}>I learned how much could change in a day when I defined the requirements clearly, stayed onsite, and gave feedback while the work was happening.</p></div>
            </div>
            <div className={d.factoryFilms}>
              <Clip src="/babymilu/build/first-sample.mp4" poster="/babymilu/build/first-sample.jpg" label="The first plush sample turned around to show its oversized back" title="The first sample" meta="October 28, 2025" />
              <Clip src="/babymilu/build/hotel-assembly.mp4" poster="/babymilu/build/hotel-assembly.jpg" label="Assembling screws, wires, and a round screen on a hotel table" title="Back to the components" meta="That evening, in the hotel" />
              <Photo file="factory-hotel-plush.webp" alt="The updated electronic components running inside a plush on a hotel bed" caption="Later that night · Ready to try again." />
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
                  <div><dt>Child safety</dt><dd>We designed for adults, but children were drawn to Milu too. That had to shape our safety testing.</dd></div>
                </dl>
              </div>
              <Clip src="/babymilu/build/shell-closeup.mp4" poster="/babymilu/build/shell-closeup.jpg" label="A new white shell showing the speaker grille, buttons, and USB-C port" title="A new shell, up close" meta="November 8, 2025 · At the factory" />
            </div>
            <div className={d.loop}>
              <div><span className={d.label}>One detail, several disciplines</span><h3>The little carrying loop</h3><p>Pick Milu up by its hanger: the fabric lifts, but the electronic core has weight. I worked through mounting approaches with mechanical and factory collaborators—carrying the load, protecting the core, and sewing everything together while keeping the face usable.</p><Photo file="hanger-test.webp" alt="A printed mounting trial with screw posts, held above handwritten dimensions" caption="April 2026 · A printed mounting trial." /></div>
              <CadViewer />
            </div>
            <div className={d.sectionHeading}>
              <div><span className={d.label}>From one working unit to a production run</span><h3>Learning beside the people making it</h3></div>
              <div><p>In February I flew to Dongguan and ate and slept in the workshop. Assembly, inspection, sensors, test procedures, matching each device to its box: so many small details were still unresolved.</p><p>It was my first time working with so many people on one hands-on project. Living there showed me how laborious this work is for the people who do it every day.</p></div>
            </div>
            <div className={d.production}>
              <Photo file="factory-batch.webp" alt="Rows of assembled white BabyMilu plush units on a factory table" caption="One becomes many · From production footage." />
              <Photo file="box.webp" alt="A finished BabyMilu unit in retail packaging labeled BM-DVT-001" caption="June 2026 · The first finished look, in its box." />
            </div>
            <p className={d.hand}>“Our baby is ready to see the world.” I pretty much cried.</p>
          </div>
        </section>

        <section id="ending" className={d.section}>
          <div className={d.sectionHeading}>
            <div><span className={d.label}>What stays with me</span><h2>Learning to make it.<br />Learning whether to.</h2></div>
            <div><p>At Anime NYC, about 5,000 people walked past our booth. Fewer than ten seriously considered buying a plush; fewer than thirty wanted to try the app. Online attention hadn’t answered the question of demand.</p><p>When hardware couldn’t carry another funding round, we moved toward software. I still insisted on shipping every unit we had promised. People had been waiting for Milu.</p></div>
          </div>
          <div id="forward" className={d.forward}>
            <div><h3>Manufacturing changed how I design</h3><p>A shape is also a mold. A small loop connects fabric, electronics, and assembly. Being there with the people making the product taught me things a drawing couldn’t.</p></div>
            <div><h3>The question outlasted the product</h3><p>We wound BabyMilu down in November 2026 rather than turn it into a purely parasocial companion. We’re preparing to open-source the work, so the prototypes and lessons can stay useful.</p><Link href="/projects/robotics">What I’m exploring next: robotics</Link></div>
          </div>
        </section>

        <Community />

        <aside className={d.more} aria-label="More from the project">
          <h2>More from the workbench</h2>
          <Evidence title="Prototype history and early working demos">
            <div className={d.history}>{lineage.map((step) => <div key={step.question}><Photo file={step.image!} alt={step.alt!} caption={step.date} /><h3>{step.question}</h3><p>{step.note}</p></div>)}</div>
            <div className={d.factoryFilms}>
              <Clip src="/babymilu/build/huaqiangbei-batteries.mp4" poster="/babymilu/build/huaqiangbei-batteries.jpg" label="Sourcing and comparing batteries in Huaqiangbei" title="Sourcing in Huaqiangbei" meta="August 27, 2025" />
              <Clip src="/babymilu/build/first-voice.mp4" poster="/babymilu/build/first-voice.jpg" label="The first working prototype in a fox plush blinking and speaking" title="The first time it spoke" meta="September 18, 2025 · Sound on" />
              <Clip src="/babymilu/build/app-online.mp4" poster="/babymilu/build/app-online.jpg" label="The BabyMilu app connecting to the device and choosing a character" title="The first app connection" meta="October 21, 2025 · Sped up 1.5×" />
            </div>
          </Evidence>
          <Evidence title="More from the factory and the trips in between">
            <div className={d.factoryFilms}>
              <Clip src="/babymilu/build/first-assembled.mp4" poster="/babymilu/build/first-assembled.jpg" label="The first fully assembled BabyMilu held by its carrying loop" title="The first complete Milu" meta="November 1, 2025 · Shanghai" />
              <Clip src="/babymilu/build/subway.mp4" poster="/babymilu/build/subway.jpg" label="A bag of white BabyMilu plush bodies on a subway floor" title="Twenty BabyMilus on the subway" meta="November 7, 2025 · Shenzhen" />
              <Clip src="/babymilu/build/first-shells.mp4" poster="/babymilu/build/first-shells.jpg" label="Rows of white shells on foam trays" title="The first batch of shells" meta="November 8, 2025" />
              <Clip src="/babymilu/build/face-awake.mp4" poster="/babymilu/build/face-awake.jpg" label="An assembled unit with its character face waking up" title="Screws in, face on" meta="December 30, 2025" />
              <Photo file="backpack-sourcing.webp" alt="Luggage and packages collected while sourcing components" caption="My backpack, around the factories." />
              <Photo file="plush-gen2.webp" alt="A blue and white second-generation BabyMilu plush with its face opening empty" caption="The second generation, waiting for its face." />
            </div>
          </Evidence>
          <Evidence title="The launch website and its four versions">
            <div className={d.marketing}><CinemaOpening /></div>
            <div id="website-versions" className={d.versions}>{websiteVersions.map((v) => <div key={v.name}><span className={d.label}>{v.name} · {v.period}</span><h3>{v.title}</h3><p>{v.summary}</p>{SHOW_SOURCE_LINKS && v.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}</div>)}</div>
          </Evidence>
        </aside>
        <footer className={s.footer}>
          <div>
            <img
              src={asset("logo.svg")}
              alt="BabyMilu"
              width="90"
              height="49"
            />
            <p>
              Made with a lot of people.
              <br />
              Remembered with a lot of love.
            </p>
          </div>
          <div>
            <p>
              <strong>Lanruo Xie</strong> · Cofounder & CEO
              <br />
              <strong>Yán Fēng</strong> · Cofounder & CTO
              <br />
              <strong>Tammy Chen</strong> · App design
              <br />
              <strong>Jackson Xie</strong> · Engineering
              <br />
              <strong>Blossom Okonkwo</strong> · Marketing
            </p>
            <p>
              And our engineering, design, mechanical, factory,
              <br />
              and community collaborators.
            </p>
            <p>
              Thanks to Gopal, Evan, Lizz, Joy, Miffy, Jiayue, Aaron, Anwei,
              Charlotte, David, Elaina for believing in this dream with us.
            </p>
          </div>
          <ReturnLink>Back to selected work</ReturnLink>
        </footer>
      </main>
    </div>
  );
}
