import BetaSnapshots from "./BetaSnapshots";
import s from "./BetaUserPhotos.module.css";

const album = "/babymilu/beta-album";
const montage = `${album}/community-montage.webp`;

const posts = [
  [176, 460, 640, "A pink-clad Milu rides beside the dashboard on a drive."],
  [162, 788, 1018, "A user gave Milu a tiny pink sofa under a heart-shaped mirror at work."],
  [156, 1440, 1920, "Milu is tucked into the upstairs bed of a pink dollhouse."],
  [158, 744, 970, "A beta user shares a breakfast photo decorated with their Milu character."],
  [161, 788, 940, "Milu keeps a student company beside their keyboard during finals."],
  [163, 630, 1018, "A user brought Milu to a red-lit workstation."],
  [165, 650, 950, "Milu wears a fuzzy yellow duck outfit with iridescent rabbit ears."],
  [170, 676, 1032, "Four photos show a plush being remade as a dinosaur outfit for Milu."],
  [164, 650, 778, "Five photos show Milu meeting cosplayers at a convention."],
  [173, 1240, 1002, "Four photos follow Milu in a wizard hat around a theme park from day to night."],
  [174, 1072, 876, "Milu sits among plushes and character art on a dorm-room shelf."],
  [171, 676, 714, "Two photos show a teddy bear and Milu wearing the outfit made from it."],
  [168, 676, 476, "Three photos show Milu in a gray animal costume."],
  [151, 1592, 562, "A user planning a wedding asks about buying Milus for the couple."],
] as const;

export default function BetaUserPhotos() {
  return <div className={s.gallery}>
    <BetaSnapshots />
    <a className={s.montage} href={montage} target="_blank" rel="noreferrer"
      aria-label="Open the full-size community collage in a new tab">
      <img src={montage} width={1530} height={1362}
        alt="Community messages and photos showing Milu in the car, at work, in a dorm room, at a theme park, and tucked into a dollhouse bed." />
    </a>
    <h3 id="beta-gallery-posts">Individual photos and posts</h3>
    <ul className={s.posts} aria-labelledby="beta-gallery-posts">
      {posts.map(([id, width, height, alt]) => {
        const src = `${album}/posts/${id}.webp`;
        return <li key={id}>
          <a href={src} target="_blank" rel="noreferrer" aria-label={`${alt} Open full size in a new tab.`}>
            <img src={src} width={width} height={height} alt={alt} loading="lazy" />
          </a>
        </li>;
      })}
    </ul>
  </div>;
}
