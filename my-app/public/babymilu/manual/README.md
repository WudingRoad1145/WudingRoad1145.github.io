# Original BabyMilu manga manual

Yan supplied `User Manual.zip` on December 4, 2026, containing 32 individual PDF exports from [the original Figma manual](https://www.figma.com/design/VynB6G2ImF1NvRbVNwafIG/User-Manual?node-id=8053-87).

The reader follows numeric filenames/frame names, not canvas position. At Yan’s request, the original blank inside cover (source page 02) is omitted from both the reader and PDF download. The 31 visible pages run from cover directly to table of contents and are numbered by reader position; filenames and JSON `page` values retain original source-frame numbers. Printed folios 01–28 remain unchanged on source pages 04–31. All nonblank pages, including their original instructions and compliance text, are preserved; these historical claims have not been independently verified or rewritten.

- `page-01.webp` through `page-32.webp`: all 32 archived 336 × 336 pt source pages rendered at 1344 × 1344 pixels, WebP quality 92. No cropping, retouching or generated artwork.
- `user-manual.pdf`: 31 original vector PDF pages combined in numeric order, omitting the blank source page 02; no raster substitution.
- `manifest.json`: ZIP member mappings, source checksums and conversion provenance.
- `transcript.md`: text layer names from Figma metadata, used by the optional Page text view. Repeated labels are deduplicated; layer order is not guaranteed reading order and lettering embedded in illustrations is not included. Page titles and alt text describe the original content.

`MiluManual.tsx` loads the current page image, supports Previous/Next, a page selector and Left/Right arrow keys, and opens a native dialog for larger reading. Boundaries use `aria-disabled` and a clamped index so a focused paging button remains focused at the first/last page. Page text keeps a stable disclosure element during paging. Escape/Close returns focus to the opener. Full-size page images, the combined PDF and the original Figma file are linked.

Blank-page removal validation: all 31 retained PDF pages have identical content/resource hashes, text, geometry, and rendered pixels to their originals. The removed page was entirely white. Browser checks confirm cover-to-contents navigation, sequential 1–31 labels, selector bounds, keyboard paging, and the enlarged view.
