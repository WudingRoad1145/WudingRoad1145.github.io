"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import RepairVideo from "./RepairVideo";
import MiluManual from "./MiluManual";
import styles from "./BigWomanPlay.module.css";

export default function BigWomanPlay() {
  const [room, setRoom] = useState(40);
  const [maxFont, setMaxFont] = useState<number | null>(null);
  const [turned, setTurned] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const measure = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let mounted = true;
    const resize = () => {
      if (!mounted || !stage.current || !measure.current) return;
      const wordWidth = measure.current.getBoundingClientRect().width;
      if (wordWidth) setMaxFont((stage.current.clientWidth / wordWidth) * 100);
    };
    const observer = new ResizeObserver(resize);
    if (stage.current) observer.observe(stage.current);
    document.fonts.ready.then(resize);
    resize();
    return () => {
      mounted = false;
      observer.disconnect();
    };
  }, []);

  return (
    <main className="big-woman-play">
      <header className={`big-opening ${styles.opening}`}>
        <Link href="/projects" className="text-link">
          A personal pursuit
        </Link>
        <p className="handwritten">a lifelong work in progress.</p>
        <span ref={measure} className={styles.measure} aria-hidden="true">
          WOMAN
        </span>
        <div
          ref={stage}
          className={styles.titleStage}
          style={maxFont ? { height: maxFont * 1.7 } : undefined}
        >
          <h1
            className={styles.title}
            style={
              maxFont
                ? { fontSize: maxFont * (0.36 + (0.64 * room) / 100) }
                : undefined
            }
          >
            BIG
            <br />
            <span>WOMAN</span>
          </h1>
        </div>
        <div className={styles.openingBottom}>
          <div className="room-control">
            <label htmlFor="make-room">Make a little room for yourself</label>
            <input
              id="make-room"
              type="range"
              min="0"
              max="100"
              value={room}
              aria-valuetext={
                room === 100
                  ? "A lot — filling the page"
                  : `${room} percent — ${room < 40 ? "a little" : "getting bigger"}`
              }
              onChange={(event) => setRoom(Number(event.target.value))}
            />
            <span aria-hidden="true">a little / a lot</span>
          </div>
          <p className="big-dek">
            Aesthetics are learned.
            <br />
            I’m still unlearning a few things.
          </p>
        </div>
      </header>

      <section
        className={`strength-desk ${styles.essayDesk}`}
        aria-labelledby="strong-title"
      >
        <button
          type="button"
          className={`strength-photo ${turned ? "is-turned" : ""}`}
          onClick={() => setTurned(!turned)}
          aria-pressed={turned}
          aria-label="Turn over my strength photograph"
        >
          <span className={styles.photoFace}>
            {turned ? (
              <span className="photo-back">
                <span>“Your biceps scared me.”</span>
                <span>I spent years wanting to change how my body looked.</span>
                <em>Fortunately, I never succeeded.</em>
              </span>
            ) : (
              <img
                src="/images/flex.jpg"
                width={766}
                height={1112}
                alt="Yan flexing in front of Duke Chapel"
              />
            )}
          </span>
          <small>
            {turned ? "turn it back over." : "there’s a story on the back."}
          </small>
        </button>
        <div className={`strength-copy ${styles.essay}`}>
          <span className="handwritten">
            a little appreciation for this body.
          </span>
          <h2 id="strong-title">
            Strong, capable,
            <br />
            and free
          </h2>
          <p className={styles.appreciation}>
            For every shot, every swim, every mountain, and my first IRONMAN
            70.3 — thank you.
          </p>
          <p>
            Growing up in China as a naturally athletic girl who loved movement,
            I was often called “boyish” or “壮” (big/muscular). Remarks that were meant
            as harmless jokes became things I wanted to change about myself.
          </p>
          <p>
            Luckily, I just love movement too much, and got fitter and bigger as
            I lifted heavier and sprinted faster. Over time, I came to appreciate
            my body for what it could do. During
            my gap year, I began introducing strength training to my mother’s
            life. Together, we discovered the freedom and confidence that comes
            with building strength.
          </p>
          <p>
            Adults can start losing muscle around age 30—roughly 3–5% per
            decade—and hormonal changes during menopause can contribute too.{" "}
            <a className={styles.source} href="https://newsinhealth.nih.gov/2025/04/slowing-sarcopenia" aria-label="Source: NIH on muscle loss with age">[NIH]</a>{" "}
            I want us to build and keep our strength, and to show up with our
            muscles. We can help shape aesthetic choices that make strong women
            easier to imagine, admire, and become.
          </p>
          <p>
            To me, strength is beauty. I want to redefine femininity for myself,
            and share the joy of being strong with others.
          </p>
        </div>
      </section>

      <section className={styles.fixing} aria-labelledby="girls-fixing-title">
        <header className={styles.fixingHeading}>
          <span className="handwritten">
            and these hands can do more than lift.
          </span>
          <h2 id="girls-fixing-title">
            Girls fixing
            <br />
            <span>it all!</span>
          </h2>
        </header>
        <div className={styles.origin}>
          <div>
            <p>
              Years later, while building BabyMilu, an AI companion plush, I
              worked with beta users who were intimidated by technology. Some
              had been told that girls were not good at technical things. As we
              worked through problems together, I watched their confidence grow.
            </p>
            <p>
              They began helping one another in our Discord community, sharing
              what they had learned. Seeing people who had been intimidated
              become sources of help for others made me deeply proud.
            </p>
            <p>
              We later decided to make our user manual a manga, using a format
              familiar to our users to make technical instructions more
              approachable. That decision helped me see explanation as part of
              design: how we present information can influence whether someone
              feels able to engage with it.
            </p>
            <p className="handwritten">
              What if seeing another girl take it apart made it easier to try?
            </p>
          </div>
          <MiluManual />
        </div>
        <div className={styles.repairDesk}>
          <figure className={styles.repairFilm}>
            <RepairVideo
              src="/roborock/rescue.mp4"
              poster="/roborock/poster.jpg"
              label="Taking apart my Roborock Qrevo Pro to replace its broken radar"
            />
            <figcaption>one broken radar, a whole robot in pieces.</figcaption>
          </figure>
          <div className={styles.repairCopy}>
            <span className="handwritten">
              starting at home, one thing at a time.
            </span>
            <h3>We can do it all!</h3>
            <p>
              I’ve been setting up a TikTok account to share videos of fixing
              everyday electronics at home. Taking things apart, figuring them
              out, and showing the process.
            </p>
            <p>
              Here’s my Roborock Qrevo Pro. The radar servo broke, so I took the
              whole device apart and replaced the radar.
            </p>
            <p className="handwritten">
              It is not that hard at all.
              <br />
              We can learn how!
            </p>
            <div
              className={styles.repairList}
              aria-label="Things to figure out together"
            >
              <a href="#dryer-repair">a dryer</a>
              <span>a sink</span>
              <span>a dripping fountain head</span>
              <span>a robot cleaner</span>
            </div>
            <p>For anyone wondering where to start — this is for you.</p>
          </div>
        </div>
        <section className={styles.repairArchive} aria-labelledby="repair-archive-title">
          <header className={styles.archiveHeading}>
            <h3 id="repair-archive-title">Archival Rescues</h3>
            <p className="handwritten">Dryer, Toilet, Bike, Dish Washer... an ongoing list!</p>
          </header>
          <section
            id="dryer-repair"
            className={styles.dryerStory}
            aria-labelledby="dryer-title"
          >
            <header className={styles.dryerHeading}>
              <div>
                <span className="handwritten">a household effort.</span>
                <h4 id="dryer-title">A dryer, a few roommates</h4>
                <p>
                  My roommates and I took apart a dryer and fixed it together.
                </p>
              </div>
              <span className={styles.repairDate}>November 2025</span>
            </header>
            <div
              className={styles.dryerAlbum}
              aria-label="Our dryer repair photographs and films, in order"
            >
              <figure>
                <a href="/big-woman/dryer/img-8934.webp" target="_blank" rel="noreferrer" aria-label="Open full-size photograph of the dryer with its top removed">
                  <img src="/big-woman/dryer/img-8934.webp" alt="The dryer with its top removed, exposing the drum and wiring" width={1350} height={1800} loading="lazy" />
                </a>
                <figcaption>First, a look inside.</figcaption>
              </figure>
              <figure>
                <a href="/big-woman/dryer/img-8938.webp" target="_blank" rel="noreferrer" aria-label="Open full-size photograph of the disassembled dryer">
                  <img src="/big-woman/dryer/img-8938.webp" alt="The opened dryer with its drum removed and parts laid out nearby" width={1350} height={1800} loading="lazy" />
                </a>
                <figcaption>A few more pieces than we started with.</figcaption>
              </figure>
              <figure>
                <RepairVideo src="/big-woman/dryer/img-8964.mp4" poster="/big-woman/dryer/poster-8964.jpg" label="Roommates handling the detached dryer front panel" />
                <figcaption>Working on the front panel together.</figcaption>
              </figure>
              <figure>
                <a href="/big-woman/dryer/img-8965.webp" target="_blank" rel="noreferrer" aria-label="Open full-size photograph of hands working around the dryer drum">
                  <img src="/big-woman/dryer/img-8965.webp" alt="Hands working around the dryer drum and front frame" width={1350} height={1800} loading="lazy" />
                </a>
                <figcaption>Many hands, one dryer.</figcaption>
              </figure>
              <figure>
                <RepairVideo src="/big-woman/dryer/img-8968.mp4" poster="/big-woman/dryer/poster-8968.jpg" label="Roommates beside the reassembled stacked washer and dryer" />
                <figcaption>Back together, with company.</figcaption>
              </figure>
            </div>
          </section>
        </section>
        <p className={styles.signoff}>
          Strong enough to try.
          <br />
          Curious enough to figure it out.
        </p>
      </section>
    </main>
  );
}
