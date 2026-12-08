import s from "./sequence.module.css";

const references = [
  {
    name: "Tolan",
    image: "tolan",
    width: 560,
    height: 313,
    alt: "Tolan expression studies showing the same blue alien laughing, frowning, and looking surprised",
    note: "Testers heard a peer when the alien spoke, so the team aged up its look and voice. Each reply pairs that character’s personality with memories that fit the moment.",
    sources: [
      { label: "Character study", url: "https://www.tolans.com/relay/designing-tolan-part-1-characters" },
      { label: "Memory design", url: "https://openai.com/index/tolan/" },
    ],
  },
  {
    name: "Duolingo’s Lily",
    image: "lily",
    width: 254,
    height: 208,
    alt: "Purple-haired Lily looking out from a video call",
    note: "Lily prepares a topic for each call. When a learner has news of their own, she can drop her opener and follow their lead.",
    sources: [{ label: "Inside a call with Lily", url: "https://blog.duolingo.com/ai-and-video-call/" }],
  },
  {
    name: "Finch",
    image: "finch",
    width: 360,
    height: 314,
    alt: "Two Finch birds high-fiving in the Goal Buddies invitation",
    note: "You invite a friend to work on a daily goal. Once they accept, you can see each other’s progress and cheer each other on.",
    sources: [{ label: "Goal Buddies", url: "https://help.finchcare.com/hc/en-us/articles/37936388919693-Goal-Buddies" }],
  },
];

export default function CharacterReferences() {
  return (
    <aside className={s.characterReferences} aria-labelledby="character-references">
      <span id="character-references" className={s.label}>Design references</span>
      <ul>
        {references.map(ref => (
          <li key={ref.image}>
            <img src={`/babymilu/design-references/${ref.image}.webp`} width={ref.width} height={ref.height} alt={ref.alt} loading="lazy" />
            <div>
              <h3>{ref.name}</h3>
              <p>{ref.note}</p>
              <div className={s.referenceSources}>
                {ref.sources.map(source => (
                  <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} <span aria-hidden="true">↗</span></a>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
