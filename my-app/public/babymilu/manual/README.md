# Original BabyMilu manga manual

Yan supplied `User Manual.zip` on December 4, 2026, containing 32 individual PDF exports from [the original Figma manual](https://www.figma.com/design/VynB6G2ImF1NvRbVNwafIG/User-Manual?node-id=8053-87).

The reader follows filenames/frame names 01–32, not canvas position. Page 02 is the original blank inside cover. Printed folios 01–28 appear on file pages 04–31. Every page is preserved, including the original instructions and compliance text; these historical claims have not been independently verified or rewritten.

- `page-01.webp` through `page-32.webp`: full 336 × 336 pt original pages rendered at 1344 × 1344 pixels, WebP quality 92. No cropping, retouching or generated artwork.
- `user-manual.pdf`: the 32 original vector PDF pages combined in numeric order; no raster substitution.
- `manifest.json`: ZIP member mappings, source checksums and conversion provenance.
- `transcript.md`: text layer names from Figma metadata, used by the optional Page text view. Repeated labels are deduplicated; layer order is not guaranteed reading order and lettering embedded in illustrations is not included. Page titles and alt text describe the original content.

`MiluManual.tsx` shows a single page in the inline preview, with Previous/Next, a page selector, and Left/Right arrow keys. Opening it shows the original facing spread containing that page: 01–02, 03–04, through 31–32, odd page left and even page right. The original blank inside cover is restored in the reader and PDF. Pages 07–08 have artwork that joins across the center; a solo-cover offset would break that pairing. Dialog buttons and arrow keys advance two pages at a time; the inline controls still advance one page. Boundaries use `aria-disabled` and a clamped index so a focused paging button remains focused at the first/last page. Both displayed pages link to their full-size images, and Page text includes both transcripts. The two-column spread remains intact on mobile; full-size image links support closer reading. Page text and left/right image links keep stable DOM slots during paging. Escape/Close returns focus to the opener. Full-size page images, the combined PDF and the original Figma file are linked.

Validation (December 4, 2026): TypeScript and the production build pass. Browser checks covered the restored blank page; opening either side of 07–08; 15–16 together; whole-spread buttons/arrows; stable focus on image links and Page text; Escape/Close focus return; and no-op boundaries while pages 02 and 32 are selected. The spread remains two columns without horizontal overflow at 390px and 320px. The combined PDF and manifest are restored byte-for-byte from the original 32-page import.
