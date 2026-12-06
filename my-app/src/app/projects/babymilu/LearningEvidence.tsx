import type { ReactNode } from "react";
import s from "./LearningEvidence.module.css";

export type LearningEvidenceKind = "metrics" | "evaluation" | "cloud" | "memory";

function Flow({ label, steps }: { label: string; steps: { title: string; detail: string }[] }) {
  return <figure className={s.flow}>
    <figcaption>{label}</figcaption>
    <ol>
      {steps.map(step => <li key={step.title}><strong>{step.title}</strong><span>{step.detail}</span></li>)}
    </ol>
  </figure>;
}

function Note({ title, children }: { title: string; children: ReactNode }) {
  return <section className={s.note}><h3>{title}</h3>{children}</section>;
}

function Metrics() {
  return <div className={s.notes}>
    <p className={s.eyebrow}>June 2026 snapshot · Selected beta users</p>
    <p className={s.intro}>Coming back ≠ becoming a daily habit.</p>
    <table className={s.retention}>
      <caption>Retention reported in our June memo</caption>
      <thead><tr><th scope="col">Measure</th><th scope="col">D7</th><th scope="col">D30</th></tr></thead>
      <tbody>
        <tr><th scope="row">Plush · exact-day</th><td><strong>25%</strong><span>25 / 100</span></td><td><strong>22.7%</strong><span>22 / 97</span></td></tr>
        <tr><th scope="row">Plush · rolling</th><td><strong>86%</strong><span>86 / 100</span></td><td><strong>79.4%</strong><span>77 / 97</span></td></tr>
        <tr><th scope="row">App · exact-day</th><td><strong>51%</strong><span>51 / 100</span></td><td><strong>37.1%</strong><span>36 / 97</span></td></tr>
        <tr><th scope="row">App · rolling</th><td><strong>98%</strong><span>98 / 100</span></td><td><strong>94.8%</strong><span>92 / 97</span></td></tr>
      </tbody>
    </table>
    <p className={s.caveat}>Exact-day retention counts people who returned on the specified day. Rolling retention also includes people who returned later. Both the app and plush figures cover beta users. The memo leaves the return event, day-zero rule, cutoff, and treatment of failed devices unspecified, so these figures alone can’t tell us how often people talked to Milu or how much the hardware mattered.</p>
    <div className={s.columns}>
      <Note title="People paid">
        <p>A 100-unit preorder batch at $129 sold out in 21 minutes on December 20, 2025. Tipping wasn’t offered in that batch.</p>
        <p>Three batches totaled 238 units preordered; another 13 payments were $29 deposits. These figures do not count shipments.</p>
        <p>In April’s batch, 32 of 79 buyers tipped (40.5%; median $25). The vending experiment recorded 40 orders at $32.11 average order value—not necessarily 40 different buyers.</p>
      </Note>
      <Note title="Activity wasn’t the outcome">
        <p>June 3–9: median session length was 3 minutes; active users averaged 8.25 sessions that week. An average does not establish daily use.</p>
        <p>Users had a median of four reminders and alarms configured.</p>
      </Note>
    </div>
  </div>;
}

function Evaluation() {
  return <div className={s.notes}>
    <p className={s.eyebrow}>Lora (Lanruo Xie) led much of the evaluation design.</p>
    <p className={s.intro}>A better average can hide the behavior we wanted to fix.</p>
    <Flow label="Evaluation workflow · Reconstructed from the project" steps={[
      { title: "Judge first", detail: "Annotate a conversation before seeing the model or peer verdict." },
      { title: "Compare", detail: "Run prompt candidates against the same conversation turns." },
      { title: "Inspect the parts", detail: "Look at specific failures alongside the combined score." },
    ]} />
    <div className={s.columns}>
      <Note title="What the comparison exposed">
        <p>The evaluation log compared 351 conversation turns over seven rounds. One candidate improved the combined score while its assistant-like-behavior score got worse.</p>
        <p>The active automated judge had not been calibrated against human labels. Its scores were a tool for investigation, not proof of better user experiences.</p>
      </Note>
      <Note title="Remembering ≠ using memory well">
        <p>The memory project separated recalling grounded facts from deciding when to use them. Usage scenarios distinguished facts the reply must use, could use, or must not bring up.</p>
        <p>That usage suite was designed but had not yet been run. A fact being correct did not make mentioning it helpful.</p>
      </Note>
    </div>
    <p className={s.takeaway}>Next time: define the behavior that must improve, then check that an overall score isn’t hiding its regression.</p>
  </div>;
}

function Cloud() {
  return <div className={s.notes}>
    <p className={s.eyebrow}>My contribution · Cloud infrastructure with our engineering team</p>
    <p className={s.intro}>A conversation needs its own state—and a way to fail.</p>
    <p>Concurrent voice sessions needed independent audio state. Slow provider calls also had to stay out of the live audio loop.</p>
    <Flow label="Voice path · Simplified from the implementation" steps={[
      { title: "One connection", detail: "Its own Opus decoder, so incoming audio state stays separate." },
      { title: "One utterance", detail: "Lease a voice-activity detector; reset its state before reuse." },
      { title: "Bounded work", detail: "Run blocking provider work outside the event loop, with timeouts." },
    ]} />
    <div className={s.columns}>
      <Note title="What I worked on">
        <p>I led the cloud infrastructure work with our team: isolating conversation state, managing the lifetime of audio resources, and containing slow external work.</p>
        <p>The server also checked a character-specific, precomputed greeting and audio before use, with a fallback when it was missing, stale, or mismatched.</p>
      </Note>
      <Note title="The tradeoff stayed visible">
        <p>Bounded capacity meant choosing what happened under load. When no detector was available, the implementation could treat a frame as silence.</p>
        <p>Isolation and timeouts gave us clearer failure boundaries. They did not establish a measured latency improvement or unlimited capacity.</p>
      </Note>
    </div>
    <p className={s.takeaway}>Reliability belongs in the interaction design: decide what someone experiences when a dependency is late or unavailable.</p>
  </div>;
}

function Memory() {
  return <div className={s.notes}>
    <p className={s.eyebrow}>My contribution · Memory infrastructure with our engineering team</p>
    <p className={s.intro}>Remember less. Make it change the help.</p>
    <p>I worked on the system that turned past interactions into compact context for the next conversation, without making every conversation wait for memory processing.</p>
    <Flow label="Memory path · Simplified from the implementation" steps={[
      { title: "Collect", detail: "Completed conversations, reminders, and Magic Camera context." },
      { title: "Select", detail: "A background worker keeps facts, open loops, and highlights—or writes nothing." },
      { title: "Use selectively", detail: "Compact memory enters the next conversation; source references remain attached." },
    ]} />
    <div className={s.columns}>
      <Note title="Prepare the next hello">
        <p>The worker could prepare an opener and its audio for a specific character. The live server checked character match and recency, and fell back when it couldn’t use them.</p>
        <p>That separated preparation from the moment someone wanted to speak.</p>
      </Note>
      <Note title="The harder part was deciding why">
        <p>Compact, grounded memory still doesn’t tell the product what help someone wants. Correct recall and a personal-sounding greeting are not evidence of a useful outcome.</p>
        <p>I’d start with one intent, then ask which remembered fact should change the response—and which should stay out.</p>
      </Note>
    </div>
    <p className={s.takeaway}>The engineering can make memory available. The product still has to earn a reason to use it.</p>
  </div>;
}

export default function LearningEvidence({ kind }: { kind: LearningEvidenceKind }) {
  switch (kind) {
    case "metrics": return <Metrics />;
    case "evaluation": return <Evaluation />;
    case "cloud": return <Cloud />;
    case "memory": return <Memory />;
  }
}
