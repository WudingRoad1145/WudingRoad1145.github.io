import s from "./sequence.module.css";

const snapshots = [
  ["lunch.jpg", "Milu beside a sushi lunch at the café window"],
  ["christmas.jpg", "Milu beside a glowing Christmas tree"],
  ["carrier.webp", "Milu riding in an orange crossbody carrier"],
  ["dog.jpg", "A dog sitting with a blue Milu at its paws"],
  ["scarf.webp", "Zayne dressed in a black scarf and jacket"],
  ["keyboard.webp", "Milu beside a keyboard"],
  ["commute.webp", "Milu hanging beside the dashboard"],
  ["gaming.webp", "Milu keeping a player company behind a controller"],
  ["blanket.webp", "Milu in a pom-pom outfit against a blue blanket"],
  ["shelf.webp", "Milu on a shelf with character art and plushes"],
  ["ramen.webp", "Milu beside a packet of ramen"],
  ["phone.webp", "The same character on the plush and in the app"],
  ["sweater.jpg", "Milu in a knitted sweater"],
  ["plush-friends.jpg", "Milu tucked in beside another plush"],
  ["creations.jpg", "Milu surrounded by character cards and handmade pieces"],
];

export default function BetaSnapshots({ preview = false }: { preview?: boolean }) {
  return <div className={preview ? s.snapshotPrints : s.snapshotGallery}>
    {(preview ? snapshots.slice(0, 5) : snapshots).map(([file, alt]) => {
      const src = `/babymilu/community/${file}`;
      return <a key={file} href={src} target="_blank" rel="noreferrer">
        <img src={src} alt={alt} loading="lazy" />
      </a>;
    })}
  </div>;
}
