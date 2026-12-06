# Original BabyMilu manga manual

Yan supplied `User Manual.zip` on December 4, 2026, containing 32 individual PDF exports from [the original Figma manual](https://www.figma.com/design/VynB6G2ImF1NvRbVNwafIG/User-Manual?node-id=8053-87).

The reader follows filenames/frame names 01–32, not canvas position. Page 02 is the original blank inside cover. Printed folios 01–28 appear on file pages 04–31. Every page is preserved, including the original instructions and compliance text; these historical claims have not been independently verified or rewritten.

- `page-01.webp` through `page-32.webp`: full 336 × 336 pt original pages rendered at 1344 × 1344 pixels, WebP quality 92. No cropping, retouching or generated artwork.
- `user-manual.pdf`: the 32 original vector PDF pages combined in numeric order; no raster substitution.
- `manifest.json`: ZIP member mappings, source checksums and conversion provenance.
- `transcript.md`: text layer names from Figma metadata, used by the optional Page text view. Repeated labels are deduplicated; layer order is not guaranteed reading order and lettering embedded in illustrations is not included. Page titles and alt text describe the original content.

`MiluManual.tsx` presents a fixed cover preview and an “Open to read” button. Clicking either opens the native dialog at pages 01–02; the inline preview has no page navigation, count, selector, or keyboard paging. Inside the reader, Previous/Next and Left/Right arrow keys move through the original facing spreads: 01–02, 03–04, through 31–32, odd page left and even page right. Pages 07–08 have artwork that joins across the center; a solo-cover offset would break that pairing. The original blank inside cover remains in the reader and PDF.

Boundaries use `aria-disabled` and a clamped spread index so a focused paging button remains focused at the first/last spread. Both displayed pages link to their full-size images, and Page text includes both transcripts. The two-column spread remains intact on mobile; full-size image links support closer reading. Page text and left/right image links keep stable DOM slots during paging. Escape/Close returns focus to the button that opened the dialog. Reopening starts at the cover pair and the top of the dialog. The combined PDF and original Figma file remain linked.

Validation (December 4, 2026): TypeScript and the production build pass. Browser checks covered the fixed cover, absence of inline page navigation/count/selector, both openers, opening at 01–02, button and arrow spread paging, Escape/Close focus return to each opener, reopening at the cover, and no hidden paging from arrow keys outside the dialog. The mobile preview and dialog fit the viewport without horizontal overflow.
