import s from "./PackagingStudy.module.css";

const directory = "/babymilu/packaging/";

const designs = [
  {
    file: "first-design.webp", width: 1280, height: 1280,
    title: "The first box", designer: "Tammy Chen",
    alt: "The outlined BabyMilu wordmark over a violet and black planet",
  },
  {
    file: "nightstand-design.webp", width: 1183, height: 948,
    title: "The nightstand home", designer: "Carnia",
    alt: "Two flat box patterns showing the illustrated room and the dark purple outer panels",
  },
];

const photos = [
  {
    file: "nightstand-photo-2.webp", width: 1400, height: 1469,
    alt: "The closed purple BabyMilu box with four unfolding diagrams on its lid",
  },
  {
    file: "nightstand-photo-1.webp", width: 1600, height: 876,
    alt: "The open box with iridescent room panels surrounding a fitted base for Milu",
  },
];

function PackagingImage({ file, alt, width, height, className, fullSize = false }: {
  file: string; alt: string; width: number; height: number; className?: string; fullSize?: boolean;
}) {
  const src = directory + file;
  const image = <img className={className} src={src} alt={alt} width={width} height={height} loading="lazy" />;
  return fullSize
    ? <a href={src} target="_blank" rel="noreferrer" aria-label={`${alt}. Open full-size image in a new tab.`}>{image}</a>
    : image;
}

export default function PackagingStudy({ onOpen }: { onOpen: () => void }) {
  const [closed, unfolded] = photos;
  const [first, final] = designs;
  return <figure className={s.study}>
    <p className={s.evolution}>Our shipping box became a nightstand home. A fitted seat holds Milu steady, with a charging port at the back. Users told us they tucked Milu in before bed so they could recharge together.</p>
    <div className={s.collage}>
      <PackagingImage {...unfolded} className={s.unfolded} />
      <PackagingImage {...closed} className={s.closed} />
      <PackagingImage {...first} className={s.firstSheet} />
      <PackagingImage {...final} className={s.finalSheet} />
    </div>
    <figcaption className={s.caption}>
      <span>{first.title} · {first.designer}</span>
      <span>{final.title} · {final.designer}</span>
      <button type="button" className={s.open} onClick={onOpen} aria-haspopup="dialog">
        View packaging <span aria-hidden="true">↗</span>
      </button>
    </figcaption>
  </figure>;
}

export function PackagingDetails() {
  return <div className={s.details}>
    <p>Tammy Chen put a violet planet on our first shipping box. Carnia designed the final box to unfold into a room for Milu. The fitted base keeps Milu upright, and the port at the back lets you plug him in for the night.</p>
    <div className={s.designs}>
      {designs.map(({ title, designer, ...image }) => (
        <figure key={image.file}>
          <PackagingImage {...image} fullSize />
          <figcaption><strong>{title}</strong><span>{designer}</span></figcaption>
        </figure>
      ))}
    </div>
    <div className={s.photos} role="group" aria-label="The finished packaging">
      {photos.map(image => <PackagingImage key={image.file} {...image} fullSize />)}
    </div>
  </div>;
}
