/** Show the original portrait photograph 90° counterclockwise, without changing its pixels. */
export default function EnclosurePhoto({ alt }: { alt: string }) {
  return <svg
    viewBox="0 0 1400 1050"
    role="img"
    aria-label={alt}
    style={{ display: "block", width: "100%", height: "auto" }}
  >
    <image
      href="/babymilu/proto-three-dvts.webp"
      width="1050"
      height="1400"
      transform="translate(0 1050) rotate(-90)"
    />
  </svg>;
}
