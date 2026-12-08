import s from "./TikTokVideos.module.css";

// Public posts linked in the team's creative and community archives.
// Source records and verified post dates are documented in README.md.
const posts = [
  {
    id: "7530824153234951454",
    url: "https://www.tiktok.com/@lucie_luv_/video/7530824153234951454",
    title: "A character in a scrappy prototype",
    credit: "@lucie_luv_ · July 24, 2025",
  },
  {
    id: "7525470826750135566",
    url: "https://www.tiktok.com/@marissapena00/video/7525470826750135566",
    title: "A morning-call reaction",
    credit: "Marissa Peña · July 10, 2025",
  },
];

/** Mounted only while the story's TikTok archive is open. */
export default function TikTokVideos() {
  return <div className={s.archive}>
    <p className={s.intro}>An early character prototype, and a morning-call reaction from the community.</p>
    <div className={s.videos}>
      {posts.map((post) => <figure key={post.id}>
        <iframe
          src={`https://www.tiktok.com/player/v1/${post.id}?autoplay=0&controls=1&description=0&rel=0`}
          title={post.title}
          allow="fullscreen"
          allowFullScreen
          loading="lazy"
        />
        <figcaption>
          <h3>{post.title}</h3>
          <span>{post.credit}</span>
          <a href={post.url} target="_blank" rel="noreferrer">Watch on TikTok <span aria-hidden="true">↗</span></a>
        </figcaption>
      </figure>)}
    </div>
    <p className={s.footnote}>You can also <a href="#website-versions">explore the launch websites</a>.</p>
  </div>;
}
