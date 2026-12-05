# Original BabyMilu manga manual

Yan supplied `User Manual.zip` on December 4, 2026, containing 32 individual PDF exports from [the original Figma manual](https://www.figma.com/design/VynB6G2ImF1NvRbVNwafIG/User-Manual?node-id=8053-87).

The reader follows filenames/frame names 01–32, not canvas position. Page 02 is the original blank inside cover. Printed folios 01–28 appear on file pages 04–31. Every page is preserved, including the original instructions and compliance text; these historical claims have not been independently verified or rewritten.

- `page-01.webp` through `page-32.webp`: full 336 × 336 pt original pages rendered at 1344 × 1344 pixels, WebP quality 92. No cropping, retouching or generated artwork.
- `user-manual.pdf`: the 32 original vector PDF pages combined in numeric order; no raster substitution.
- `manifest.json`: ZIP member mappings, source checksums and conversion provenance.
- `transcript.md`: text layer names from Figma metadata, used by the optional Page text view. Repeated labels are deduplicated; layer order is not guaranteed reading order and lettering embedded in illustrations is not included. Page titles and alt text describe the original content.

`MiluManual.tsx` loads the current page image, supports Previous/Next, a page selector and Left/Right arrow keys, and opens a native dialog for larger reading. Boundaries use `aria-disabled` and a clamped index so a focused paging button remains focused at the first/last page. Page text keeps a stable disclosure element during paging. Escape/Close returns focus to the opener. Full-size page images, the combined PDF and the original Figma file are linked.
