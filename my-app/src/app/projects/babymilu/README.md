# BabyMilu portfolio preview

Route: `/projects/babymilu`. This is a portfolio mockup for local review, built on November 22, 2026. The page combines a first-person project narrative, selected archival photographs, and interactive illustrations of the product idea.

## December 6 · The name and the closing question

“See and wonder with us” opens `#brand`, the second of 20 chapters. It opens Part 1, Ideation. The beta begins at `#the-beta` production at `#production-intro`, and growth at `#growth`. The name story sits beside the original lavender launch animation in `public/babymilu/cinema/landing.mp4`. The film loops silently while the chapter is visible. Visitors can pause it or play it from the still poster when they prefer reduced motion. The last chapter closes on the question from the projects card. Both use `miluClosingQuestion` in `src/data/projects.ts`.

Pink marginal notes describe what Yan would try today. The engineering pace in the beta chapter is Yan’s recollection. Concept Debut gives the timed sellout, and the context chapter explains what the conversation data failed to tell the team. Beta results holds the June figures and their limits. The character chapter holds the memory and voice-server drawers.

## December 5 follow-up: Milu’s industrial design and beta results

The browser tab is titled **Milu**. The opening heading asks “How could AI become a welcome part of someone’s day?” The opening invites readers into the story. The short retrospective is accessible from the ending. Chapters pair the original assumption with observations and first-person reflections.

The `#beginning` chapter traces the first character hypothesis to the friend who followed Yan’s reminders. It credits Lora for the animated face shown on Yan’s GoPro and describes the Japantown interviews and TikToks that followed.

The `#zero` playground shows Yan’s white oval (“My concept”), the plush form, the orange-rimmed DVT model, and the final assembly together. The production enclosure uses six mold-confirmation parts in their assembled positions. The `#factory` chapter pairs the October 28 first plush sample with the finished plush’s 360° film so readers can compare their proportions.

Six cosmetic packaging references from Yan’s beauty-store photos appear beside the CAD studies in the same workbench. The photo strip opens the draggable material board in place. Yan’s account of Rare Beauty’s matte dusty rose and the thumb-shaped dent in a Glossier bottle explains the color and feel she wanted for Milu.

The `#beta` chapter opens with the battery and missed-alarm failures. The assembly film sits to the left of the unfolded nightstand home. The closed box overlaps the room, with Tammy Chen’s and Carnia’s design sheets layered in front. “View packaging” opens the four images individually at a larger size.

The retired `#community` link opens `#beta-results`. Production leads directly into listening.

The `#beta-results` chapter pairs the experiences of 100 paid beta users with Yan’s original community montage. Selecting the montage opens it at a larger size alongside all 14 original source images from the seed-deck slide. Multi-photo posts retain their full panels. The chapter reflects on how the choice of exact-day retention shaped design decisions. “The numbers & their limits” gives the June figures, definitions, denominators, and caveats. The memo does not specify how it treated failed devices.

`#small-moments` follows the beta results. “Small moments?” pairs the character wake-up alarm with the original Little Sparks sketch and revisits what makes a conversation matter. The text-only research chapter follows one user’s account alongside a month without recorded interactions. Yan had already checked the log. Asking a supporter to reconcile her account with it felt like putting her on the spot. The research notes offer anonymous feedback, an interviewer outside the founding team, and a walkthrough of a morning when Milu stayed off. The battery limit in the beta chapter is Yan’s recollection of the family’s trip. The first 100-unit preorder sellout mentioned in Concept Debut took place that December.

## December 5 follow-up: a larger product opening

The opening leads with a large, uncropped photograph of the finished plush companions beside the introduction. The opening six-question list and “Six questions, one product” paragraph are removed. The concluding scorecard and optional short retrospective remain. This supersedes earlier notes about scorecards at both ends. On mobile, the product photo uses its full available width and original proportions.

Validation: TypeScript and the isolated production build pass. All sixteen chapters still fit the desktop stage at 1451×791 and 1280×800 without an inner scrollbar. The opening photo remains uncropped at 390×844 and 320×740, with no horizontal page overflow.

## December 5 follow-up: corrected evidence, evaluation, and engineering

The `#cloud` chapter now sits between the palm-sized prototype and the factory visit. “So who is Milu? What should they do?” uses an imagined exam to show how a character might respond, what memory could carry forward, and when Milu should ask before arranging a check-in. The two engineering links document the voice server and background memory worker. The chapter shows three illustrated references inline and links directly to all four sources. The local WebP thumbnails come from the expression study in [Tolan’s character essay](https://www.tolans.com/relay/designing-tolan-part-1-characters), the video-call illustration in [Duolingo’s Lily article](https://blog.duolingo.com/ai-and-video-call/), and the two-bird detail from [Finch’s Goal Buddies invitation](https://help.finchcare.com/hc/en-us/articles/37936388919693-Goal-Buddies). “How much can we ask of people?” revisits memory from the product side, and the evaluation chapter credits Lora’s work.

- The June 2026 memo supersedes the pitch deck’s unlabeled retention figures. Plush D30 is 79.4% rolling (77/97) versus 22.7% exact-day (22/97); D7 is 86% rolling versus 25% exact-day (both out of 100). The main chapter dates and labels its beta snapshot. The optional table preserves app and plush definitions and denominators. App data also covers beta users only. The memo does not specify the qualifying event, day-zero rule, or query cutoff; these are not presented as a controlled test of the body or proof of daily use.
- Demand is acknowledged: the December 20, 2025 preorder batch of 100 at $129 sold out in 21 minutes. The payment scorecard supports early buyers at $129 while leaving broader demand and $200+ unresolved. Three batches total 238 preordered units; 13 subsequent payments were separate $29 deposits. Tipping was unavailable in the sellout batch. April’s tipping figure is 32/79 buyers (40.5%, median $25). The vending experiment records 40 orders at $32.11 average order value, not 40 unique repeat buyers. No preorder totals are described as shipments.
- June 3–9 engagement is confined to that window. Four is the median count of configured reminders and alarms, not successful interventions. Offline timing motivated the RTC change; delivery and usefulness remained separate questions. The unsupported two-month duration for all 100 beta shipments is removed because the memo shows staggered cohorts.
- Lora (Lanruo Xie) receives explicit evaluation-design credit in the chapter, detail view, and credits. Human annotations were made before revealing model or peer judgments. A documented comparison across 351 turns and seven rounds improved its combined score while the assistant-like-behavior score worsened. The active judge was not calibrated against human labels. This is a score-level finding, not a demonstrated change in user experience. The memory usage scenarios were designed but had not yet been run.
- Yan’s cloud and memory contributions are described with team credit: connection-specific decoding, leased/reset speech-detection state, bounded blocking provider work, selective background memory, source references, and prepared greetings with runtime checks/fallback. Diagrams are simplified reconstructions of implementation. They do not assert latency gains, unlimited capacity, or validated user benefit.

Evidence comes from Yan’s supplied June memo and the historical evaluation, voice-server, and backend implementation reviewed locally. Private document/repository URLs and participant conversations are not published. The current summary replaces “affection as demand” with the unresolved reach beyond early buyers. The ending retains the four-step path toward personal AI.

Validation: TypeScript and the isolated production build pass. All sixteen natural chapter heights fit the desktop stage at 1451×791, 1280×800, and 1440×900, with no inner vertical scrollbar. At 390×844 and 320×740, the main content, metrics table, and technical views have no horizontal overflow. All four new evidence views load; Close/Escape restore opener focus. Wheel navigation crosses the new cloud chapter in both directions. The scorecards, summary, credits, and new chapter links are checked in the browser. No browser errors are reported.

## December 5 follow-up: the original ambition and a short version

The opening now uses Yan’s description of the aim: bring AI to everyday consumers and explore how it could help people become who they want to be. It identifies her scope as interaction, full-stack engineering including hardware, and manufacturing with the team.

“What we got wrong · the short version” opens an optional four-point retrospective from the introduction. It covers bundled hypotheses, affection versus demand, context before intent, and premature manufacturing commitments. Each point includes a next-time practice and a link into the existing story. The six-question scorecard still records what remains known or unresolved; the summary describes mistakes in how the team learned and committed. The chronological sequence remains fourteen chapters.

The summary replaces the opening’s standalone lesson rather than adding another mandatory chapter. It reuses the archive dialog: Escape and Close return focus to the opener, while a chapter link closes the dialog and transfers focus to the destination chapter. Summary points use two columns on desktop and one on phones. The opening’s heading and spacing adapt on 801–900px-tall laptops without shrinking body text or reintroducing an inner scrollbar.

Validation: TypeScript and the isolated production build pass. All fourteen chapters fit at 1451×791, 1280×800, 1440×900, and 1536×864. All four summary links reach and focus their chapters; Tab continues within the destination. Escape restores the opener. At 390×844 and 320×740 the summary has no horizontal overflow, and the last chapter link remains accessible.

## December 5 follow-up: six questions, including what stayed unresolved

Yan approved a second editorial pass grounded in her BabyMilu learning notes. This section supersedes the editorial descriptions below; earlier notes remain as revision history.

- The opening introduces six questions bundled into one product: AI companionship, physical embodiment, character affinity, proactivity, daily habit, and willingness to pay $100–200+. The final scorecard revisits them with mixed evidence and unresolved questions. It does not imply a controlled experiment, a verdict per chapter, or that all six questions were conclusively answered.
- Fourteen chronological chapters retain the existing horizontal format, archival media, and navigation. Copy is replaced and shortened to make room for the learnings. Broken equivalences use `≠` instead of crossing out whole beliefs.
- The character chapter distinguishes preference and attraction from recurring need. Daily frequency must fit a use case; the daily-companion examples are reflections rather than a population statistic. Community devotion remains meaningful without serving as proof of a route to broader demand.
- Research puts responsibility on our questions and interpretation. The full notes distinguish observed beta problems and changes from what Yan would do next: reserve time to interpret data, begin with a clear intent, and retain memory that changes how the product helps. The unsupported universal “No. 1 reason people stop using most devices” battery claim is removed.
- The hardware and production story connects manufacturing commitments to the cost of unresolved product questions. Inference cost is a lesson to account for earlier, not a newly asserted cause of the wind-down.
- The ending retains the distinction between making something people want and helping them become who they want to be. “The path I’d test next” follows: help with one thing → earn the right to help with another → learn through shared experience → become personal. This is a revised working hypothesis, not a proven formula.

Both scorecards link to the relevant chapter. A jump transfers focus to that chapter so keyboard reading continues there; the beta-to-research link uses the same behavior. Existing fragment aliases and fourteen-chapter navigation are preserved.

Validation: TypeScript and the isolated production build pass. All fourteen natural chapter heights fit the desktop stage at 1280×800, 1440×900, and 1536×864. Upward wheel navigation works without an inner scrollbar. The opening and closing scorecard links reach their chapters; Enter followed by Tab stays in the destination. At 390×844 and 320×740, the ending and scorecard remain readable with no horizontal overflow; the four-step path stacks vertically. The research archive fits a 320px viewport, and Escape restores opener focus. The finished page reports no browser errors. Shorter windows retain the existing document-scrolling fallback rather than clipping content.

## December 5: what we believed, and what happened

Yan asked for a work log that shows growth and leaves readers lessons, with every chapter revisiting a hypothesis. Branch `claude/babymilu-hypotheses`, based on `main` at e8f0b02.

- **Chapter tabs are questions** ("Will people want a cold agent or a character?", "How fast can we ship?", "Will they pay?"...). Old links still work: `#app-world` opens "How much can we ask of people?", `#shipping` opens "Will they pay?", and `#forward` opens the ending.
- **Each chapter tests a belief.** `Belief` shows what we believed, with a status (Held up / Partly right / Proved wrong; wrong beliefs are struck through), and `Lesson` closes the chapter with "What I learned". "One into many" is a milestone and has a lesson but no belief.
- **Beliefs from Yan (December 5):** characters over bland agents held to the end; Labubu-sized, carry-everywhere bonding through frequency (陪伴经济); manufacturing runs on wall-clock time, so the beta was hand-made; iteration speed was the beta's one bet, and it crowded out the question of what people use Milu for; asking people to log their day was too taxing, so Magic Camera and Cosmic Draw made it a game, and the daily draw drove very high app DAU; the bigger market pointed toward gamification and AI entertainment, so BabyMilu stopped and stays a physical companion.
- **Beliefs drafted for chapters Yan has not reviewed yet:** "a working prototype is most of the way to a product", "soft and hard could be designed separately", "affection and attention would turn into demand", "growing the business and helping people would point the same way", and the nightstand note on the carry-everywhere belief (from Yan's "nightstand discovery").
- **New chapter, "Your users would lie to you"** (after the beta): the four beta observations from the December 1 version, plus charging data, and five research rules. "Read my full notes on user research" opens a longer reflection (`StoryEvidence` kind `research`).
- **New chapter, "Should we chase a bigger market?"**: where wanting and helping pulled apart (the app-only version, AI entertainment, and the decision to stop), with a fork diagram.
- **Beta failures** (Yan): devices running out of battery (battery and charging reports, app reminders, packaging redesigned as a nightstand home that charges Milu) and missed reminders from devices that had gone offline (a real-time clock on the board, then a distributed-systems problem).
- **Merged:** "Ten at a time" into "Will they pay?" (the orange duffel now illustrates shipping every promised unit; the old copy called these beta units) and "A little home" into "How much can we ask of people?" (the home-room screenshot is no longer on the page).
- **Removed hedges:** "not a record of that exact first-box moment", "one experiment, not proof of understanding", "not a measured conversion funnel" (now "by my count"), and "an early working belief, reconsidered…".
- **Credit:** the opening says "my cofounder and I" (Yan's wording, December 5); Lora is named in the wind-down ("Lora and I") and in the credits as Lanruo Xie, cofounder and CEO. Shared beliefs say "we", Yan's own calls say "I".
- **Opening copy (Yan, December 5):** "My cofounder and I set out to bring AI to everyday consumers and wonder how that could help people become who they want to become…" and "I led interaction, full-stack engineering including hardware, and manufacturing with our team…".
- **Fit:** every chapter fits one screen at 1440×900, 1536×864, and 1280×800 (the page previously switched to scrolling at 1536×864).

## December 4: production and the later app

The production chapter now leads with Yan’s full-frame photograph of Milus across the workshop table. An on-demand production archive contains both original photographs and three full-length, click-to-play films. Four supplied MP4s contain three distinct clips: the two 7277 files have identical video and audio payloads. Photos lack capture metadata and video day tags conflict, so captions do not assert a precise capture date or invent assembly/testing steps. See [production provenance](../../../../public/babymilu/production/README.md).

The new `#app-world` chapter, “A little home,” places the home system and Cosmic Draw after production and before August shipping. Both screenshots were captured July 7, 2026; this dates the screenshots, not feature launches. Full-resolution lossless images fit the desktop stage, stack at their original proportions on mobile, and link to full-size copies. Navigation handling is unchanged. See [app screenshot provenance](../../../../public/babymilu/app-additions/README.md).

Validation: TypeScript and the isolated production build pass (image-optimization and Browserslist freshness warnings only). Browser review at 1510 × 744 confirms fourteen chapters fit without nested scrolling, with upward wheel navigation to production and downward navigation from the app chapter to shipping. At 390 × 844 and 320 × 740, the screenshots retain full proportions and the document has no horizontal overflow. The production archive has no video sources before Play; all three clips decode and play at 608 × 1080. Closing the archive removes its players and restores focus to its opener. The mobile gallery fits its dialog width.

## December 4: ten at a time

The `#shipping` chapter adds Yan’s two original USPS delivery photographs and her recollection of carrying ten beta devices per trip in an orange duffel, back and forth from the attic. It follows June production: both photographs were captured August 3, 2026, so they are not presented as evidence of the late-2025/early-2026 beta assembly period. Six cartons are visible at USPS; ten devices per trip is Yan’s account, not a count inferred from the photograph.

The two full-frame WebP images sit side by side on desktop and stack at their original portrait ratio on mobile. Desktop media heights retain the chronology’s viewport cap. Each photo links to its larger version. Desktop and mobile checks cover loaded images, full framing, no horizontal overflow, and chapter navigation in both directions. The new chapter participates in the existing buttons, keyboard and scroll navigation; the chapter count is derived from the chapter list. See [source details](../../../../public/babymilu/beta-shipping/README.md).

## December 3: a collection of questions

The current page opens with a short synopsis, then moves left to right through fourteen chapters: the story, the invitation, a working body, the first factory visit, one hundred beta units, learning onsite, small moments, the carrying loop, production, the later app additions, ten at a time, life with Milu, the demand test, and a second question. Thomas Thwaites’s [The Toaster Project](https://www.thomasthwaites.com/the-toaster-project/) supplied the horizontal reading reference. Earlier revision notes below are historical provenance, not the current layout specification.

Yan’s December 3 follow-up adds two remembered product beliefs. The invitation explains why Lora and Yan thought people would welcome characters, drawing on Yan’s observation that reminders from a friend could carry personal weight. It presents the extension to AI as a question, not a demonstrated result. “Small moments” connects the original focus on waking up and the tone of a day to a later challenge: perhaps taking repetitive tasks off someone’s mind would offer more peace than adding another interaction. This remains a reconsidered hypothesis, not a claim that the alternative was built or validated. Yan’s unfinished third point is left open.

The opening retains “How could AI become a welcome part of someone’s day?” The ending asks only the project’s closing question, “What do we owe people who welcome our AI into their lives?” Yan’s follow-up supplies the reason for winding down in November 2026: the limited market for the self-care companion they wanted to build, and a deliberate choice not to pivot into attention-consuming AI entertainment. It retains the fulfilled hardware promises and describes gradual open-sourcing as work in progress. Her gratitude and distinction between making what people want and helping them become who they want to be form the closing reflection. The broader abundance question appears only on the projects index. Lora and Yan’s shared product work remains credited throughout.

The opening invitation returns to Milu’s name: an echo of Japanese *miru* (見る, “to see”) and Latin *mirari* (“to wonder at”), rather than a literal translation of Milu. “See and wonder with us” opens the first chronological chapter. Dictionary references remain in the name-story provenance below.

`BabyMiluStory.tsx` and `sequence.module.css` provide native horizontal scroll snapping, previous/next and chapter buttons, arrow/Home/End keyboard navigation, chapter fragments, and reduced-motion support. When the chapters fit the window, downward wheel scrolling advances right and upward scrolling goes back immediately, anywhere over the story stage. Chapters have no internal vertical scrollbar. A gesture lock prevents momentum from skipping multiple chapters; dominant-axis detection accumulates normalized pixel, line, or page deltas so a small diagonal trackpad wobble does not disable vertical navigation. Horizontal and Shift-wheel gestures, browser zoom, and archive scrolling retain their normal behavior. There is no timed advancement. Main-story films load after explicit Play and pause when the reader changes chapters or opens an archive.

A ResizeObserver measures all chapter spreads at their natural size, including late-loading fonts and media. At narrow widths (760px or less), short windows, or zoom levels where any chapter does not fit, the current chapter expands the document to its natural height. Vertical scrolling then belongs to the page, with horizontal swiping, chapter buttons, and keyboard navigation still available. Changing chapters returns to the top; chapter jumps are immediate in this reading layout. Height-only changes do not trigger horizontal realignment. Text is not clipped or scaled down to force it into a slide. The enclosure SVG has the same media-height cap as ordinary photographs. Print renders every chapter in document order.

Scrolling-fix validation: TypeScript and the isolated production build pass. Browser checks at 1280×720, 1510×744, and 970×791 confirm all twelve chapters fit without internal overflow. Down/up gestures move exactly one chapter, including a long flick; native horizontal scrolling and End-key navigation work, and downward scrolling at the final chapter leaves it in place. Archive scrolling leaves the story and document stationary and closing restores focus. At 390×844, the complete ending scrolls in the document while the panel's scrollTop stays zero; a multi-chapter jump reaches its destination and returns to the top. The 900×600 short-window layout also uses document scrolling with no inner scrollbar or horizontal body overflow.

`StoryEvidence.tsx` preserves the prototype films, material board, beta workbench, factory details, CAD viewer, launch-website history, full community album (including the shrine), and credits in on-demand dialogs. Closing an archive restores its opener’s focus and keeps the reader’s chapter. The community’s photo viewer remains nested inside the album; closing a photo leaves the album open. Website-film skip navigation stays inside its archive, while the legacy `#website-versions` link opens that archive.

The invitation’s “Watch the early TikToks” link opens `TikTokVideos.tsx`, with two public July posts: [the Sylus prototype](https://www.tiktok.com/@lucie_luv_/video/7530824153234951454) by @lucie_luv_ (July 24, 2025), and [Marissa Peña’s morning-call reaction](https://www.tiktok.com/@marissapena00/video/7525470826750135566) (July 10, 2025). The first is archived as a scrappy prototype in the team’s winning-creatives record; the second is explicitly an organic community reaction in the UGC tracker, not a founder-made launch clip. Both post dates and the reaction’s current creator handle were confirmed on TikTok. The later real-device Gojo alarm is excluded from this July selection. The original launch websites remain reachable from a link beneath the videos.

The archive uses the [official TikTok iframe player](https://developers.tiktok.com/docs/en/embed-player), with controls enabled and autoplay disabled. Iframes mount only when the archive opens and unmount on closing it, so playback cannot continue behind the story. Each video includes a permanent “Watch on TikTok” link because playback and sign-in requirements are controlled by TikTok. No source videos were downloaded or republished.

TikTok follow-up validation: the production build and TypeScript check pass. Browser checks at 1280×720 and 390×844 confirm both players load, user-initiated playback works, closing removes the iframes and restores focus to the invitation link, and the website-archive link still opens the original archive. The mobile dialog has no horizontal overflow.

Chronology separates event dates from illustrations: the February factory chapter labels its shell photograph as November 2025; the loop belongs to April–May; production footage and the boxed unit are in June. Previously excluded cofounder/factory photographs remain excluded. Anime NYC numbers remain explicitly founder estimates. No new measured result or certification claim is introduced.

The three-enclosure photograph now displays 90° counterclockwise in both the main story and prototype archive. `EnclosurePhoto.tsx` rotates the original image through an inline SVG transform without regenerating or changing the photograph. The June production-batch image is removed from the prototype lineage; it remains in its production chapter.

Reflection follow-up validation: TypeScript and the production build pass. Browser review at 970×791 confirms the ending fits within one spread, the enclosure photograph is horizontal, and the prototype archive contains eight entries with no production-batch photograph. At 390×844, the ending scrolls through the complete reflection and return link, and the projects introduction stacks without horizontal overflow.

The projects index groups “A collection of questions” with Yan’s childhood “question baby” story in one column, balanced against the abundance reflection in a second column labeled exactly “Question lingering in my head somewhere.” Both columns use consistent body-text sizing, and stack below 820px. The introduction still ends with `:)`; the approved prose is unchanged. The latest question remains distinct from the origin of the earlier work. Seven visible projects use the approved question titles, including their detail-page headings and metadata (BabyMilu’s approved title appears in metadata and its closing question). Rabbit r1 and Because it is there remain hidden; Big Woman and 无用之用 retain their names.

Working branch: `codex/seamless-babymilu-scrolling` (follow-up to merged PR #10). Local review: `http://127.0.0.1:3014/projects` and `/projects/babymilu`.

Earlier gesture validation (superseded by the no-nested-scroll behavior above): the isolated Next.js production build passes with Node 20.19.4, including lint and type checking (image-optimization and Browserslist freshness warnings only). Follow-up browser review at 1280×720 and 390×844 checks the compact projects opening, name invitation, down/up wheel navigation, archive isolation, and End-key navigation. A large downward gesture on the overflowing mobile synopsis reaches its bottom without changing chapters; the next gesture advances exactly one chapter. The desktop invitation fits within its panel, and neither route has horizontal body overflow. Handler assertions also cover momentum, native horizontal gestures, modifiers, reduced motion, and endpoints. Earlier review covered archive opener-focus restoration, nested photo Escape, lazy video playback and archive-triggered pause, CAD loading/unmounting, website skip focus, and legacy archive links. No browser errors were observed.

## December 1: manufacturing-led portfolio edit

### Community thank-you (archived version)

The closing `#community` section thanks the BabyMilu family with four everyday-life photographs, three verbatim excerpts attributed to the display names in Yan’s supplied Discord screenshots, and an optional 16-item photo/message album. The thank-you preserves Yan’s “lucid dream” wording. The selection includes outfits, shared meals, gaming, and community-made accessories; duplicate screenshots and standalone bug reports are omitted from this thank-you.

`Community.tsx` mounts album thumbnails only while its disclosure is open. Full-size images load only when a photo is selected. Its native modal dialog offers previous/next, Close, Escape, restored opener focus, and a full-size link for reading screenshots. No animation or automatic slideshow is used.

All assets below were supplied by Yan from Downloads. JPEG browser copies live under `public/babymilu/community/`, with separate `-thumb.jpg` files. Photos are limited to 1600px; tall PNG screenshots to 2000px. Images were oriented/resized with `sips`, then re-encoded with FFmpeg without original metadata. Originals remain untouched. Total image weight including thumbnails: 2,963,332 bytes; the four featured thumbnails together are about 190KB.

The shrine photograph `IMG_1944.HEIC` was added on December 1: a large Milu and two smaller units displayed among BabyMilu boxes. It appears as “The BabyMilu shrine” in the album, with the same click-to-enlarge behavior.

| Supplied file | Browser copy |
| --- | --- |
| `20251219_113446.JPG` | `christmas.jpg` |
| `IMG_1861.jpg` | `lunch.jpg` |
| `20260124_124106.JPG` | `dog.jpg` |
| `IMG_0187.JPG` | `app.jpg` |
| `IMG_1944.HEIC` | `shrine.jpg` |
| `IMG_1881.jpg` | `sweater.jpg` |
| `IMG_5691.JPG` | `daycare.jpg` |
| `IMG_1006.JPG` | `plush-friends.jpg` |
| `rn_image_picker_lib_temp_2b3e9e02-cbaa-409f-9692-5406653b0c4c.JPG` | `creations.jpg` |
| `IMG_1879.PNG` | `gaming-message.jpg` |
| `IMG_1866.jpg` | `outfit-message.jpg` |
| `IMG_1868.PNG` | `holder-message.jpg` |
| `IMG_1876.jpg` | `carrier-message.jpg` |
| `IMG_1872.PNG` | `morning-message.jpg` |
| `IMG_1877.PNG` | `accessories-message.jpg` |
| `IMG_1864.PNG` | `christmas-message.jpg` |

Validation: TypeScript and isolated production build pass (image optimization warnings only). Browser checks cover image opening, next-image navigation, Escape/Close, focus restoration, and disclosure unmounting. At 390px the gallery and dialog remain within the viewport. The full-size screenshot loads successfully.

Yan also supplied `IMG_1642.MOV` for a possible beta background: 84m14s, portrait 1080×1920 after rotation, 5.5GB HEVC/HDR. A frame inspection supports using a short compressed portrait time-lapse; a wide background would crop much of the worktable. This original is not published and the existing beta films remain in place.

### Beta assembly videos

Added Yan’s three supplied films beside the hand-built beta story. The 17-second sped-up session is on the main reading path; the 8-second electronic-core close-up and 6-second worktable clip are in “More from the beta workbench,” alongside the existing chaptered build film. The 100-minute original is not included.

- `4e03c9943a51bb36a483afa733626c9e.MOV` → `public/babymilu/build/beta-assembly-timelapse.mp4` (about 2.2 MB).
- `IMG_1435.MOV` → `beta-assembly-closeup.mp4` (about 1.2 MB).
- `IMG_1436.MOV` → `beta-workbench.mp4` (about 1.2 MB).
- Browser copies use portrait 720×1280 H.264/AAC MP4, with fast-start metadata and JPEG posters. The two iPhone HDR clips were converted to SDR BT.709 with AVFoundation before compression. Original files remain untouched.
- On the main chapter, the assembly film loops silently while visible. A play/pause button gives the reader control, and reduced-motion or data-saving preferences start it paused. Opening an archive pauses the inline film.
- In the workbench archive, `PlayOnDemandClip` mounts each video on request. Native controls support pause, seeking, and fullscreen. Closing the archive unmounts its players.

Validation: TypeScript and the isolated production build pass (image-optimization warnings only). Browser checks confirmed each new film decodes and plays, no beta video sources exist before activation, and closing the gallery removes its players. Mobile layout has no horizontal overflow.

Current branch: `codex/babymilu-manufacturing-story`. Local preview: `http://127.0.0.1:3014/projects/babymilu`.

The original “How could AI become a welcome part of someone’s day?” title and full introduction were restored at Yan’s request, including the shipping paragraph, handwritten wish, and name note. The tighter chapters below remain unchanged. The length measurements below were recorded before restoring that longer introduction.

This revision snapshots the concurrent `claude/babymilu-case-study` mockup from the checkout serving port 3013, then tightens it in a separate checkout so that ongoing work is not overwritten. The earlier revision notes below remain as asset provenance and history, rather than the current page specification.

The main reading path is now four chapters: **The bet → Designing for production → Learning to make many → What stays with me**. Manufacturing is the largest chapter. The enclosure/mold decision and cramped first structure lead into hand-building the beta, the overnight factory revision, screw/drop/button/safety questions, the carrying-loop CAD model, production, and the first boxed unit. Test questions describe the work; they make no certification claim or invented quantitative test result.

- Removed the ordinary-day sequence entirely from the rendered page.
- Condensed eight personal moments into a continuous story, with one ending instead of several separate conclusions.
- Kept Magic Camera/Cosmic Draw and the quiet-at-work lesson. Did not restore the removed delivery-choice illustration or factory selfie.
- Kept the privacy edits to the footage and deleted cofounder images.
- Kept selected design decisions, manufacturing footage, and CAD on the main path. Extra prototypes, factory footage, the material board, and marketing-site history open on demand. Closed disclosures unmount their contents, including videos.
- `edit.module.css` scopes the compact editorial layout to this page. Mobile uses stacked evidence, contained media, and a four-link chapter navigation.
- Reference: [Panic’s The Story of Playdate](https://panic.com/blog/the-story-of-playdate/) for explaining physical constraints, iteration, and factory collaboration. [Fuseproject’s SNOO case study](https://fuseproject.com/case-studies/snoo-smart-bassinet/) is a visual-hierarchy reference only; manufacturing, rather than polished product imagery, drives this story.

Validation: TypeScript and the Next.js production build pass. Lint reports image-optimization warnings, with no errors. Browser review covers desktop (1280 px) and mobile (390 px), chapter navigation, build-video seeking, disclosure expansion, and lazy CAD loading. At 1280 px, the default page measures about 7,861 px and 1,225 visible words, versus 25,170 px and 2,755 words in the initial mockup (69% less scrolling, 56% fewer words). The manufacturing/beta chapter takes about 4,000 px of that reading path. Optional expanded material is excluded from those default-page measurements.

## November 29 case-study revision (branch `claude/babymilu-case-study`)

The page was restructured from a chronological record into a case study for the Stanford MS Design application. Two layers run through it:

- **Eight numbered moments (01–08)** in Yan's order: GoPro inside Kuromi; posting despite the cringe; learning everything from zero; hand-building 100 beta units; living in the Dongguan factory; the first finished unit in its box; shipping through the pivot; open-sourcing the journey.
- **Unnumbered reflections** around them: the opening question and at-a-glance card, "Every version asked one question" (prototype lineage), "One continuous interaction" (system map), the weekly beta loop, "What the beta taught us" (finding → change), "What the market told us", "What I chose not to build", and "If I did it again".

Chapters in the sticky nav: The bet · From zero · The beta, by hand · The factory · What I chose not to build · Carrying it forward.

What changed in the code:

- `BabyMiluStory.tsx` was rewritten around the structure above. The page now opens with the question and an at-a-glance card; the name story moved to a one-line footnote there.
- `CinemaOpening.tsx` is kept as a preserved artifact of the V3 marketing website, inside "The bet" right after moment 02, under the label "The invitation we pitched, preserved". Its scene text now describes the website (landing, take it along, everyday company) instead of opening the case study, and it uses `h2` (the page's only `h1` is the opening question). Its sticky stage sits below the chapter nav through `--cinema-top` (set on the `.preserved` wrapper).
- "Four versions of our website" follows the preserved film, with the V1–V4 history below.
- `BuildFilms.tsx` holds the handmade-build film slots. A slot without `src` renders as a labelled placeholder. To fill one, add a compressed `.mp4` under `public/babymilu/build/` plus a poster `.jpg`, and set `src`/`poster`; link uncut footage with `fullLength` instead of committing it.
- `case.module.css` styles the new sections and inherits the `--milu-*` tokens from `story.module.css`.
- Fixed: missing periods in the margin note and delivery study; removed "a place for the original film" and "The exact first-box photograph is still to identify" from public copy.

### December 1 revision: real footage, prototypes, and privacy

- **People.** At Yan's request, photos of her cofounder are not used. `day-morning.webp` and `day-night.webp` (staged website photos showing her) were deleted from `public/`, so they are no longer served. The morning scene now shows `alarm-app.webp` (app design: Tammy Chen); the evening scene shows `day-evening-prototype.webp`, a real prototype on standby. The behind-the-scenes video was cut to remove the line "I'm yanffyy, Lucy's friend" (0:06–0:08.8 of the original) and the closing TikTok profile screen (from 0:53.1). The app-setup video leaves out the account form and the Wi-Fi entry screens, so no names, codes, network names, or passwords appear.
- **The website, together.** The everyday scenes (`DailyLife`) now sit inside the preserved-website block, directly after the V3 opening films, framed as "Website V3 · everyday scenes".
- **Footage** (`public/babymilu/build/`, H.264 720×1280, posters alongside):

| File | Source | Date and place (file metadata) | Edit |
| --- | --- | --- | --- |
| `huaqiangbei-batteries.mp4` | IMG_6222 + IMG_6234 | August 27, 2025 · Huaqiangbei, Shenzhen | Joined, silent loop |
| `first-voice.mp4` | IMG_6833 | September 18, 2025 · San Francisco | Uncut, with sound |
| `behind-the-scenes.mp4` | Behind-the-scenes post (60.7 s) | October 9, 2025 | Cut as above, with sound; chapter times in `BuildFilms.tsx` |
| `app-online.mp4` | IMG_6850 (82.6 s) | October 21, 2025 · San Francisco | 0:32.7–0:38.7 and 0:52.3–end, rotated upright, 1.5× speed, silent |
| `first-sample.mp4` | "huge butt first plush prototype" (10.3 s) | October 28, 2025, 12:31 (UTC+8) · first factory visit | Uncut, silent |
| `hotel-assembly.mp4` | "assembling in a hotel room" (16.5 s) | October 28, 2025, 19:26 (UTC+8) · hotel room | Uncut, silent |

- **The first factory visit** (in "The factory", before the Dongguan photo): the oversized first plush sample, the community vote that retired the original design, assembling the updated components in a hotel room that evening, and Yan's lesson that turnaround can take less than a day if you get your hands dirty, define requirements cleanly, and give feedback onsite. `factory-hotel-plush.webp` is IMG_8366, the updated components running inside a plush; its number sits right after the October 28 hotel videos (IMG_8362–8365), so the page calls it "later that night". Other factory-visit clips were left out because they show people on the factory floor.
- **Round, not oval.** `proto-three-dvts.webp` is Yan's photo `first_3_DVTs.jpg` (the first three DVTs side by side). It is the "The decision" step in the lineage, with her reason: the mold for an irregular shape would be too hard, so the face became a circle.
- **CMF mood board** (`MoodBoard.tsx`, after the lineage in "From zero"). Yan said this section was optional; it is included and easy to remove (delete the `c.cmf` block and the import). The stickers in `public/babymilu/cmf/` are cut out of Yan's own photos from beauty stores (backgrounds removed with rembg: isnet-general-use, and SAM point prompts for the Rare Beauty and Glossier photos, where a hand and a display stand were in the way), with a white die-cut edge. Official product renders were not used because they belong to the brands. `cmf-milu.webp` is cut from `original-plush.png`. The copy and the words on the board are Yan's: Target and Nintendo-store alarm clocks felt over-simplified and flattening; BabyMilu should be an act of self-expression; "a little dreamcore but warm, familiar, matte, with a touch of softness, caring, but also energetic". The photos carry no capture dates, so the page gives none. Drag with a pointer or touch, or focus a sticker and use the arrow keys (Shift for bigger steps); "Tidy up" restores the layout.

- **Prototype photos** (`proto-*.webp`, `archive-*.webp`, `day-evening-prototype.webp`) came from Yan's photos with metadata removed. Dates are approximate and come from the photo numbering relative to the dated videos above (IMG_5904–5905 before August 27; IMG_6240–6834 between August 27 and late September; IMG_7339–7345 after October 21). The CAD photo (DE1898D2) has no number; the calendar in its screen's dock shows September 12, so the page gives it no date.
- **Yan's own words**, used in the copy: the first structural design "made the interior too small and heating was so bad"; several attempts at putting the device into the plush ended in a round shape instead of an oval, because the mold for an irregular shape would be too hard; the long app video is "the first time our app works", sending Wi-Fi credentials so the device could get online; the behind-the-scenes video shows "a fully working assembly method to reproduce".
- **Removed:** the research-notes image placeholder and the four build-film placeholder slots. The build film now has chapter buttons instead.

### December 1 evening: two parts, tightened

Yan asked for a tighter page with a design part and a manufacturing part. Reference for the tightness: Fuseproject's SNOO case study (https://fuseproject.com/case-studies/snoo-smart-bassinet/), which keeps a short overview, a scope list, and outcomes up front and lets images carry the rest.

- **Structure.** `PartTitle` cards: *Part one · Design* ("made with our community") before moment 01; *Part two · Manufacturing* ("making it real") at the top of the dark factory section; *Epilogue · Shipping, and stopping* at the top of `#ending`. The chapter nav shows the part names above the first chapter of each part.
- **Removed:** the everyday-scenes section (`DailyLife`, no longer imported; files left in place), the "Company should be a choice" card (`DeliveryStudy`, which Yan found odd), the artifact archive (`ArtifactArchive` and its data), the "when to speak / when to stay quiet" row of the system map, the April 2026 factory selfie (`factory-people.webp`, in case it shows Yan's cofounder), and the last three lineage steps (April–June 2026), which Part two now covers. Section padding went from 110px to 88px.
- **Added to Part one:** finding 4, Magic Camera and Cosmic Draw (Yan's words: logging every little part of the day was too taxing, so it became a game that feels like getting to know a good friend). `magic-camera.webp` is Yan's screenshot IMG_9331 of a Magic Camera post (dated November 23 in the app).
- **Added to Part two** (Yan's words: the design worked, but at the factory it wasn't manufacturable; meetings, safety tests, component sourcing, and design iterations made it robust, cost-effective, and safe):

| File | Source | Date and place (file metadata) | Edit |
| --- | --- | --- | --- |
| `first-assembled.mp4` | "first babymilu fully assembled" (20.2 s) | November 1, 2025 · Shanghai | First 8 s, silent loop |
| `subway.mp4` | "me and 20 babymilus on a subway" (10.3 s) | November 7, 2025 · Shenzhen | From 5.0 s, silent loop; the first seconds show other passengers and are left out |
| `first-shells.mp4` | "first batch of ____" (5.4 s; the end of the file name was lost in upload) | November 8, 2025, 22:16 (UTC+8) · factory | First 2.9 s, silent loop; people walk in after that |
| `shell-closeup.mp4` | IMG_8799 (6.3 s) | November 8, 2025, 23:55 (UTC+8) · same place | Uncut, silent loop |
| `face-awake.mp4` | IMG_0743 (17.5 s; sent twice) | December 30, 2025, 17:55 (UTC−8) | 3–13 s, silent loop |

  Photos: `backpack-sourcing.webp` ("me and my huge backpack around factories sourcing") and `plush-gen2.webp` ("this is the second generation of the plush"), neither with a capture date. Not used: IMG_8791 (a factory worker's face), IMG_8796 (the same scene as `first-shells.mp4`), IMG_8813 (1.4 s), IMG_9158 (the same plush as the Magic Camera post). The four "unexpected things we had to tune" (screws, drop height, button life, child safety tests) are Yan's list; the page gives no test values because none were supplied.
- Yan wrote "bringing DVTs to EVTs". EVT usually comes before DVT, so the page says "from DVT to mass production" to avoid confusing hardware readers.

### Website versions (supplied by Yan)

| Version | Design / period | Repository and preserved branch | Related PR |
| --- | --- | --- | --- |
| V1 | Original landing and preorder site, July 2025 | `Good-Humans-Inc/BabyMilu` → [preorder](https://github.com/Good-Humans-Inc/BabyMilu/tree/preorder) | [PR #1 — Preorder](https://github.com/Good-Humans-Inc/BabyMilu/pull/1), merged |
| V2 | Feature sections, character voices, videos, and preorder flow, October–November 2025 | `babymilu-marketing-website` → [dev-video](https://github.com/Good-Humans-Inc/babymilu-marketing-website/tree/dev-video); later snapshot [staging-v0](https://github.com/Good-Humans-Inc/babymilu-marketing-website/tree/staging-v0) | [#1](https://github.com/Good-Humans-Inc/babymilu-marketing-website/pull/1), [#2](https://github.com/Good-Humans-Inc/babymilu-marketing-website/pull/2), [#3](https://github.com/Good-Humans-Inc/babymilu-marketing-website/pull/3), merged |
| V3 | Scroll-driven films, character/plush overlays, outfit reveal, December 2025 onward | [dev-v3](https://github.com/Good-Humans-Inc/babymilu-marketing-website/tree/dev-v3) → [dev-v3-2](https://github.com/Good-Humans-Inc/babymilu-marketing-website/tree/dev-v3-2) | [PR #8 — reveal babymilu & hoodie](https://github.com/Good-Humans-Inc/babymilu-marketing-website/pull/8), merged |
| V4 | Later collage-style homepage, April 29, 2026 onward | [dev/v4-main](https://github.com/Good-Humans-Inc/babymilu-marketing-website/tree/dev/v4-main) | No associated PR found; [redesign commit](https://github.com/Good-Humans-Inc/babymilu-marketing-website/commit/dca09484c699) |

V3 design: [Website Figma canvas, node 764-532](https://www.figma.com/design/zpqkQTMVaesnnxu3RD8pKc/Website?node-id=764-532).

On November 29, 2026 both repositories asked for sign-in over HTTPS, so they are private and these links would 404 for portfolio visitors. The page therefore shows the version history without links. `SHOW_SOURCE_LINKS` in `BabyMiluStory.tsx` turns the code and design links on once the repositories (and the Figma file's sharing) are public. The page makes no authorship claim for the marketing site's visual design.

### Claims added in this revision, and where they come from

Supplied by Yan in conversation (verify wording before publishing): Anime NYC booth, about 5,000 passersby, fewer than 10 seriously interested in buying, fewer than 30 interested in the app; shipped across 40 states to a few hundred users; moved toward software once the hardware could not support another round; wound down in November 2026 and chose not to pivot into a purely parasocial companion; open-sourcing; beta program with a new hardware batch each week and support through calls and Discord; Dongguan as the first time working with so many people on a hands-on project, and seeing how laborious the work is for factory workers.

Drafted in Yan's voice, for her to accept or rewrite: the opening "wish" line; the cause-and-effect wording in finding 2 (gave each interaction a purpose); "A companion designed to need you isn't company."; the three "If I did it again" lessons; and the closing question about AI and robots in a home.

### Placeholders still on the page

None as of December 1.

## Local preview

From the repository root, using Node.js 20:

```sh
cd my-app
npm ci
npm run dev -- --port 3012
```

Open `http://localhost:3012/projects/babymilu`. The page uses local assets and does not require BabyMilu service credentials.

For validation:

```sh
npx tsc --noEmit --incremental false
npm run build
```

Stop the development server before building: both commands use the same `.next` output directory. A successful local build is not a deployment.

## Asset provenance

Selected web assets live in `public/babymilu/`. Images were resized and encoded as WebP for the preview. Original image content is preserved; composition, cropping, and layering are performed by the page layout.

| Preview assets | Original source | Interpretation |
| --- | --- | --- |
| `logo.svg`, `sneakers-pro-medium.ttf` | BabyMilu website wordmark and Sneakers Pro Medium font | Existing brand assets. |
| `hero.webp` | Website `companion-plushies.webp` | Studio photograph of two plush designs; shoot date is unrecorded. |
| `plush-body.webp`, `day-plush-body.webp` | Archived marketing site `v3/No_Face.png` | Original transparent white/gray plush body with an open face aperture. Used in the daily-life sequence with original character artwork. The former custom illustrated hero face has been removed. |
| `day-morning.webp`, `day-night.webp` | Website `morning-alarm.webp`, `late-night-companion.webp` | Staged use-case photographs. These illustrate early explorations, rather than documenting participant tests. |
| `day-outside.webp` | Website `companion-bag.webp` | Product photograph of the plush with a backpack. |
| `day-face-morning.webp`, `day-face-morning-still.webp` | Website character library `gojo.webp` | Original smiling character animation and its first frame. |
| `day-face-day.webp`, `day-face-day-still.webp` | Archived site `v3/faces/character-5-sylus.webp` | Original speaking character animation and its first frame. |
| `day-face-night-still.webp` | Website character library `xavier.gif` | First frame of the original character animation. |
| `face-smile.webp`, `face-heart.webp` | Website `normal-5-dragged.png`, `heart-start-f01.png` | Original expression artwork retained in the asset collection. |
| `prototype.webp` | Archival `IMG_5385 4.HEIC` | Improvised screen-and-plush prototype; EXIF date July 24, 2025. The GoPro and interview context comes from the creator's recollection. |
| `sketch.webp` | Archival `IMG_5453 4.HEIC` | Dimensioned concept sketch; EXIF date July 27, 2025. |
| `core.webp` | Archival `IMG_6828.jpeg` | Orange plush and separate printed electronic enclosure; EXIF date September 18, 2025. |
| `hanger-sketch.webp`, `hanger-test.webp` | April mounting-trial photographs, `IMG_5156` and `IMG_5158` | April 28, 2026 is the associated discussion date, not a verified photo capture time. These show iteration, not formal durability validation. |
| `factory-people.webp` | Archival `IMG_4718.HEIC` | EXIF April 16, 2026, at 15:57:20 +08:00. A later factory-visit photograph; it does not document the February stay described in the narrative. |
| `factory-batch.webp` | `7279_raw.MP4`, frame at 6.135 seconds | Rows of assembled units. Video creation metadata is June 22, 2026 UTC and may represent export time. The image does not establish an exact batch quantity. |
| `boxes.webp` | Archival `7282.JPG` | Pallet of packaged units. June 21, 2026 is the file modification date; capture date is unavailable. |
| `box.webp` | Archival `IMG_6513.jpeg` | EXIF June 28, 2026. The visible label is BM-DVT-001; this has not been identified as the exact first-box moment recalled in the story. |
| `alarm-app.webp` | Alarm-add screen exported from the BabyMilu Figma app design | App design credit: Tammy Chen. |

The provenance table records source filenames and evidence qualifications. Detailed research notes and source messages remain part of the private research workflow.

## Interaction direction

The original animated BabyMilu homepage is preserved in marketing-site history at commit `78234eb4a2c74b04bec82d39aec507a95c5fef64` (April 27, 2026). It used full-screen scroll snapping, a fixed plush overlay, changing character faces, sticky background video, and an outfit carousel. The homepage was replaced by the later collage design on April 29.

This portfolio adapts the persistent plush and changing expressions into a natural-scroll reading sequence. The stage caption, **Early use-case explorations**, distinguishes the visual scenarios from documented product outcomes. Morning, daytime, and evening have direct button controls; desktop scrolling follows the paragraph being read. Arrow keys, Home, and End operate the controls. On mobile, the controls select one scene and its associated paragraph.

With reduced motion enabled, the daily-life scene loads static first frames, removes crossfades, and navigates without smooth scrolling. The evening face is static for all visitors. The custom illustrated hero face has been removed; the opening now uses the original marketing film and original plush artwork.

Original franchise-character artwork appears as part of the historical BabyMilu marketing asset library. The portfolio's authorship claims concern product, interaction, hardware, and system design.

## Design system reference

The published [BabyMilu Design System](https://www.figma.com/design/ZRg0xeGk0mnDXyi4F40V5n/Design-System?node-id=1-7), including [Color System, node 8011:1058](https://www.figma.com/design/ZRg0xeGk0mnDXyi4F40V5n/Design-System?node-id=8011-1058), was inspected in Figma. Its indigo, slate, cream, white and pale lavender surfaces guide the delivery interaction. The exact inspected `container/default` token is `#FFFFFF`.

Exact implementation values come from the app's `constants/Colors.ts` and bundled fonts: primary `#555992`, input text `#5C5D72`, cream `#FFF1E1`, Poltawski Nowy and Open Sans. Figma's structured API was quota-limited, so these are not represented as an exported token set. The portfolio's editorial shell retains the older web wordmark, Sneakers Pro lettering, and pink `#DA659D`.

The daily-life stage offers a Pause/Play control for repeating faces. Reduced-motion preferences always select still frames and omit animation controls. The archive dialog supports Escape and restores focus to the opening artifact.

## V3 film opening and original artwork

The November 23 revision removes the custom illustrated Milu face entirely. The opening now adapts the historical section-based film sequence from `Good-Humans-Inc/babymilu-marketing-website`, pinned to February 27, 2026 commit `3dbc38dd3056`. The source files inspected were `src/routes/index.tsx`, `src/components/types/types.ts`, and the `public/v3/` tree. `dev-v3` was also inspected, but the February main revision is the media source for this adaptation.

| Local asset | Original source | Use |
| --- | --- | --- |
| `cinema/landing.mp4` | `public/v3/videos/00_1.mp4` at `3dbc38dd3056` | Original lavender title film, including its original animated character. |
| `cinema/train.mp4` | `public/v3/videos/02.mp4` at the same revision | Original moving train-window background. |
| `cinema/garden.mp4` | `public/v3/videos/03.mp4` at the same revision | Original garden background. |
| `cinema/*.jpg` | One-second frames extracted from the corresponding clips | Posters and reduced-motion stills. |
| `original-plush.png` | Existing marketing library `plushie/og-babymilu.png` | Unmodified original character/plush artwork, used on the homepage and in the train/garden scenes. |
| `/personal/ReenieBeanie.ttf` | Marketing repo `public/fonts/ReenieBeanie-Regular.ttf` | Existing annotation font. |

The [requested Website v3 canvas](https://www.figma.com/design/zpqkQTMVaesnnxu3RD8pKc/Website?node-id=764-532) was inspected in the browser, including the landing, bag charm, character switch, speaking scenes, outfit, and preorder frames. The Figma connector remained quota-limited; this is a source-based portfolio adaptation, not a claimed pixel-exact Figma export.

The three scenes are tied to ordinary document scrolling, with direct scene buttons and a skip-to-story link. Only the selected video plays, films pause offscreen, and the pause preference persists across scenes. Reduced motion renders still images and disables animated scrolling. Films are silent; no soundtrack starts automatically. The train and garden scenes illustrate the historical product invitation and are not documentary footage or claimed user research.

The original daily-life sequence and documentary chapters remain. The factory chapter uses the same warm beige background as the surrounding chapters. Existing dates, evidence qualifications, and Tammy Chen’s app-design credit are preserved.

## Team and supporter credits

“Made together” lists Lanruo Xie first as Cofounder & CEO, then Yán Fēng as Cofounder & CTO, Tammy Chen for app and first packaging design, Carnia for the final nightstand packaging, Jackson Xie for engineering, and Blossom Okonkwo for marketing.
The supporter thank-you names Gopal, Evan, Lizz, Joy, Miffy, Jiayue, Aaron, Anwei, Charlotte, David, and Elaina as supplied by Yan
The display name follows the homepage’s family-name-first order consistently

## Name story sources

The opening introduces “Milu — To see, to wonder”, followed by the question of how AI could understand everyday consumers and help in everyday life. It describes an echo between Japanese *miru* (to see) and Latin *mirari* (to wonder at), not a claim that Milu literally means “to see” in both languages. References: [Japanese dictionary](https://www.romajidesu.com/dictionary/meaning-of-%E8%A6%8B%E3%82%8B.html) and [Lewis & Short via Logeion](https://logeion.org/miror).

The opening stacks below 900px and uses content-sized rows so the longer introduction and controls remain accessible. Compact desktop spacing applies to short viewports.


## Interactive top cover and carrying loop

The `#cad` section sits immediately after “The little loop” in the factory chapter. Yan selected the top cover/carrying-loop file rather than the January enclosure assembly. The source is `20260506BabyMilu顶盖硅胶挂绳.stp` from Downloads. Its filename says May 6, while its STEP header records export on May 7, 2026 at 13:55:38 +08:00; the public label therefore says May 2026. This documents an iteration, not a claim about a final shipping design or production material.

The preview preserves the source’s three mesh parts and their relative placement. `public/babymilu/cad/top-cover-loop.glb` contains triangulated geometry, centered and converted from millimetres/Z-up to metres/Y-up, with a neutral preview finish. The raw STEP file and its engineering metadata are not published. The GLB is 1,550,224 bytes (54,919 triangles). `top-cover-loop.webp` is a static render of the same model and initial camera angle, exported with model-viewer’s `toBlob` method.

Reproduce the geometry locally (Node 20; input file remains outside the repository):

```sh
node scripts/convert-cad.cjs /path/to/source.stp public/babymilu/cad/top-cover-loop.glb
```

The pinned `occt-import-js` converter is a development-only dependency. The source SHA-256 is `2e5947fb0f85d298f6ad6b15fe8c137f261f6721d867b87b45588864eece9044`. Tessellation uses 0.03mm linear and 0.18 radian angular deflection. No dimensions, bodies, or attachment geometry are invented.

`CadViewer` dynamically imports `@google/model-viewer` only after the visitor chooses “Turn it around in 3D.” Until then the page shows a lazy-loaded static poster and requests no GLB. There is no autoplay, automatic rotation, AR prompt, or animated camera easing. The viewer supports mouse/keyboard rotation and explicit turn, zoom, and reset controls. Wheel/pinch zoom is disabled to retain native page scrolling; the labelled zoom buttons remain available. On mobile, horizontal drags turn the part and vertical swipes scroll the page. Failed loads return to the poster with a visible explanation and retry; retries use a fresh model URL to avoid the viewer’s rejected-promise cache.

Validation: production build and production-browser model loading; TypeScript and new-component lint; desktop turn/drag/zoom/reset; no model request before activation; loaded static poster; 390px/320px layouts; dispatched mobile touch gestures (vertical scroll and horizontal orbit); static reduced-motion behavior; failed model request followed by successful retry. The viewer uses local geometry and its built-in lighting, with no external model host or runtime CAD conversion.
