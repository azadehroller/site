# Features pages: component inventory and build plan

- **Purpose:** list every section of the live Features index and all 29 individual feature pages, map each to a block we already have or one we still need, and give the design-engineer a build order.
- **Inputs used:** live HTML of the 30 pages under https://www.roller.software/features (fetched 2026-12-15, one request each; section order, markup classes and inline page CSS read, nothing executed or played), `docs/ia/crawl-inventory.csv`, `section-inventory.md`, the current studio schemas and Astro blocks.
- **Date:** 2026-12-15
- **Status:** Draft. Decisions of 2026-12-15 applied (section 7). Two-column block extensions built, not yet checked by you. 2026-12-16 (F3): N6 `featureCategoriesBlock` built and the /features index built as a draft (section 6), uncommitted, awaiting your check in Presentation. 2026-12-16 (F4a): packages, staff-permissions, stock-and-inventory-control, printer-management, pricing-strategy and guest-tabs built as drafts (section 8), awaiting your check; ai-assistant draft checked against live, complete.
- **Rules applied:** like-for-like (same sections, order, copy, visuals). Every row and hero uses the standalone two-column block. `FeaturesStackedContent`, `columnsBlock` and the other old blocks are not used and not touched. Drafts only.

## 1. Answer: what we still have to build

The 29 feature pages are one template. About 95% of each page is made of blocks we already have.

| | Count | What |
|---|---|---|
| Existing blocks reused as they are | 5 | `standaloneTwoColumnBlock`, `logoCarousel`, `globalStatsBlock`, `faqBlock`, `ctaBandBlock` (plus `testimonialCarousel` global on the index) |
| Existing blocks that need an extension | 1 block, 3 changes (built) | `standaloneTwoColumnBlock`: video-popover button, optional review-badge strip, soft-blue and background-image options (section 4.2) |
| New blocks | **6** | `featureIndustrySelectorBlock`, `featureSliderBlock`, `cardGridBlock`, `comparisonListBlock`, `legalNoticeBlock`, `featureCategoriesBlock` |
| New global document | 1 | Feature industries list (two lists: 19 and 13 industries) |
| Document type changes | 2 | `feature` and `featuresLandingPage` need new allowed sections |
| Pages to build as drafts | 30 | 1 index + 29 feature pages |

Of the 6 new blocks, 2 are used by exactly one page (`comparisonListBlock`, `legalNoticeBlock`), one by the index (`featureCategoriesBlock`) and one by two pages (`cardGridBlock`). Only `featureIndustrySelectorBlock` (24 pages) is a real repeat. The slider is used on 4 pages.

Section counts across the 29 feature pages: 29 heroes, 125 content rows, 12 extra two-column sections, 7 customer-story sections, 29 logo carousels, 24 industry selectors, 24 stats, 28 FAQs (155 questions), 21 closing CTAs, 4 sliders, 2 card grids, 1 comparison, 1 legal notice. That is about 173 uses of `standaloneTwoColumnBlock`.

## 2. The shared page template

Order on a typical page (section 5 lists every page):

1. Hero: eyebrow, headline, text, 1 or 2 buttons, image (or video thumbnail, or quote card).
2. Logo carousel, heading "Trusted by over 3,500+ venues worldwide".
3. 2 to 10 content rows, image alternating left and right, each with eyebrow, H2, text, one ghost-arrow button.
4. Optional extras: extra two-column section, image slider, pricing, comparison, customer story.
5. Industry selector, then global stats (24 pages).
6. FAQ.
7. Closing CTA band (21 pages).

Deviations: the 5 newest pages (ai-for-attractions, capital, guest-experience-agent, loyalty-programs, guest-feedback-software) stop at the FAQ with no industry selector or stats. mobile-food-and-beverage-ordering has no FAQ and no CTA, and puts the slider before the rows.

Hero variants (29 pages): 21 image, 4 video thumbnail with play, 3 image plus quote card, 1 video thumbnail plus quote card.

Section backgrounds on live (from page CSS): hero and logos white; the first row section uses a decorative image (`Vertical-slider-wrapper`); later rows, slider and customer story `#EBF2FE`; industry selector and stats sit on a decorative polygon image; FAQ `#F5F8FF`; closing CTA `#CEDFFC`. Mapping is read from two pages in detail (pos, party-booking-software) and the rest follows the same template; the build agent re-checks each page.

## 3. Index page and individual pages share one rule set

- One block per row (single mode), as on the homepage. Column loop mode has no eyebrow or button per item, so it does not fit.
- Copy, links and alt text are read from the live page at build time. Long labels in the tables below are truncated with "…".
- Hidden desktop-only or mobile-only copies on live become one block with a mobile image.

## 4. Component inventory

### 4.1 Existing, reused as they are

| Block | Used for | Pages |
|---|---|---|
| `standaloneTwoColumnBlock` | hero, rows, extra two-column sections, customer story, index "Need something else?" | all 30 |
| `logoCarousel` (global logo set) | "Trusted by" | 29 |
| `globalStatsBlock` | "Supporting your business every step of the way" (verify the live design maps to `map` or `card`) | 24 + index |
| `faqBlock` | FAQ, native details/summary | 28 + index |
| `ctaBandBlock` | closing CTA, soft blue `#CEDFFC` already an option | 21 |
| `testimonialCarousel` global (via reference) | index "Grow your business with ROLLER" (10 quote cards) | index |

### 4.2 `standaloneTwoColumnBlock` changes (built 2026-12-15, awaiting your check)

The block is always two columns. None of these changes allow a one-column layout; a centred one-column block is a separate block for later.

| # | Change | How it works | Pages |
|---|---|---|---|
| X1 | Video button | Button field "Action": "Open a link" (default, so existing buttons are unchanged) or "Play a Wistia video" with a video ID. Opens the same popover as the video thumbnail. Plain click-to-edit target while in Studio Presentation. Shared click script extracted to `ui/WistiaTrigger.astro` (also used by `MediaVideo`, bound once per trigger). | 8 feature pages + index |
| X2 | Review badges | Optional "Review badges" object: reference to the global Review Badges document plus a caption line. Shown under the buttons, 80px badge slot, same links and alt rules as the Review Badges block. Empty means hidden. | 7 |
| X3 | Backgrounds | New background colour "Soft blue (#EBF2FE)". New optional "Background image" (decorative, no alt) with position (center, top, bottom) and size (cover, contain). Added to this block's own list so other blocks are not affected. | all feature pages |
| X4 | Button on the image | Optional "Button on the image" (label + link) centred on the image, red pill, as on the live POS hero ("Take a tour of POS"). Only for image media. | pos |

Dropped: "eyebrow is the H1". The eyebrow is already a `<strong>` in this block and never a heading. The H1 is the heading field (level H1). On the 17 pages where live puts the keyword in the eyebrow as the H1, the build puts the H1 on the headline.

### 4.3 New blocks (6)

| # | Name (proposed) | Scope | Pages | Content | Notes |
|---|---|---|---|---|---|
| N1 | `featureIndustrySelectorBlock` | Feature pages only | 24 | Eyebrow, H2, text, industry cards from a global list | Rounded card on a polygon image background. Two lists: 19 industries (20 pages) and 13 industries (cashless-wallets, guest-tabs, packages, pricing-strategy; slightly different labels, e.g. "Museum & Cultural centers"). Needs a new global list document. Old `industrySelector` and its global stay untouched. |
| N2 | `featureSliderBlock` | Feature pages only (decided 2026-12-17; industries may use it later). Allowed only on `feature` (checked 2026-12-17) | 4 (pos, guest-feedback-software, mobile-food-and-beverage-ordering, multi-venue-management) | Eyebrow, H2, text, 3 image-only slides with alt | Slides carry no text. |
| N3 | `cardGridBlock` (name for now) | General, reusable | 2 | Optional eyebrow, H2, text, then a grid of up to 4 cards per row. Each card: optional icon or logo, optional small label, title, text, optional link or button | Page 1: api-integrations, 4 plan cards (name, "5,000 API calls per month", button). Page 2: channel-management, 4 OTA partner cards (logo, bold name plus description, "Learn more" link). Replaces the old `addOnPricingBlock` and `iconGridBlock` ideas. Not named after APIs. |
| N4 | `comparisonListBlock` | Feature only | 1 (payment-processing-software) | Eyebrow, H2, text, two columns ("ROLLER" with checks, "Other Platforms" with crosses), 8 items each | |
| N5 | `legalNoticeBlock` | Feature only | 1 (capital) | Title, intro line, regional paragraphs with a bold label | |
| N6 | `featureCategoriesBlock` | Features index only | index | 5 groups (AI 2, Increase revenue 11, Serve your guests 4, Attract new guests 4, Save time 8 = 29 cards), each group: eyebrow, H2, text, cards (icon, title, text, "Read more" link) with a mobile "Show more" toggle | Could be a variant of N3 later; kept separate for now because of the groups and the mobile toggle. **Built 2026-12-16 (F3), uncommitted.** One block for the whole live section: optional eyebrow + H2 "Explore all ROLLER features" (missed in the first inventory), then groups as white cards with an H3 each (live uses H3), cards with an H4 title. Group options: layout (heading above / beside), "Collapse on phones", anchor ID. "Show more" is a native `<details>`/`<summary>` (no JS). |
| N7 | `standaloneOneColumnBlock` | General, reusable (allowed wherever `cardGridBlock` is) | index (2 sections), later any page | Optional eyebrow, heading (H1 to H4), rich text, up to 2 buttons (same button object as the two-column block, incl. Wistia popover) | **Built 2026-12-17, uncommitted, not yet used on any draft.** One column, no media. Alignment centred (default) or left; centred also centres the buttons. Heading up to the 1012px container, text capped at 768px. Same theme, backgrounds (incl. soft blue), background image, text/eyebrow colours, sizes and spacing as the two-column block (shared options and resolvers). Eyebrow is a `<strong>`, never a heading. Counts towards the homepage and get-started H1 checks. **Hero options added 2026-12-17** (one-column block only; two-column block unchanged): background "Navy gradient (hero)" (dark theme; token `--gradient-hero-navy` in `colors.css`, live `linear-gradient(180deg, #033180 29.5%, #022765 100%)`, also used by the `.bg-hero` utility), paragraph size "Extra large (hero intro)" (24px, 21.3px on phones, 1.2 line height; heading and text widen to 1312px as on live), and as an H1 the live heading-composition size (40px, 48px from 768px, 1.25). Story `FeaturesHeroNavyGradient` reproduces the live /features hero. After review (2026-12-17): no heading size field (the level sets the look: H1 hero size, H2 to H4 the 32 to 48px section size), body text is Normal only (no H3/H4 styles), eyebrow capped at 60 characters, background image has no hotspot. H1 guard: exactly one H1 on `featuresLandingPage` (error) and on `feature` (warning, so legacy pages can still publish). |

Decided 2026-12-16, no new block: the "Subscription plans" sections on digital-waiver-software and mobile-check-in use `standaloneTwoColumnBlock` with the bigger-left layout (heading, "Key features include" list in the body, button, image on the right).

Heading-only sections (eyebrow, H2, text, no media) use N7 `standaloneOneColumnBlock` (built 2026-12-17).

### 4.4 Not used here

`featuresStackedContent`, `columnsBlock`, `featuresDetail`, `featuresHorizontalSlider`, `featuresPricingCard`, `comparisonTable`, `industrySelector`, `industrySelectorGlobal`, old `faqs`, `trustedPartner`, `widgetStats`. They stay as they are and are retired later.

## 5. Document type changes

- `feature` (studio `documents/feature.ts`): allowed sections today are `columnsBlock`, `standaloneTwoColumnBlock`, `faqBlock`, `ctaBandBlock`, `globalStatsBlock`, `divider`. Add `logoCarousel`, `featureIndustrySelectorBlock`, `featureSliderBlock`, `cardGridBlock`, `comparisonListBlock`, `legalNoticeBlock`.
- `featuresLandingPage`: same current list. Add `testimonialCarouselReference`, `featureCategoriesBlock`, and the one-column block. **Done 2026-12-16 (F3)** for `featureCategoriesBlock` and `testimonialCarouselReference`; **2026-12-17** for `standaloneOneColumnBlock` (also added to `feature`). Checked the same day: `feature` already allows all six new sections listed above.
- New global document for the industry lists.
- Old slugs `/features/discount-codes`, `/features/guest-experience-score`, `/features/hq-add-on` and `/features/pos-system` now redirect to the current pages (checked live). They are redirect-plan items, not pages to build.

## 6. Features index page (/features)

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneOneColumnBlock` (N7: centred, navy gradient, H1, extra large text). On the draft since 2026-12-17 (see below) | H1 "Maximize Efficiency and Growth with an All-in-One Attraction Business Software", text, buttons "Get started" and "Watch demo" (Wistia popover, X1). No image on live. |
| 2 to 6 | Five feature groups | `featureCategoriesBlock` **NEW** (N6) | AI for attractions, Increase revenue, Serve your guests, Attract new guests, Save time. Each has an eyebrow, H2, text and feature cards with icon. |
| 7 | "Need something else?" | `standaloneTwoColumnBlock` | H2, text, button "Find out more" → /partner-program, image on the right. |
| 8 | "USER REVIEWS / See what other operators have to say" | `standaloneOneColumnBlock` (N7) then `globalStatsBlock` | Heading and text, then the six global stats. Block built 2026-12-17; not yet added to the draft. |
| 9 | FAQ | `faqBlock` | 8 questions. |
| 10 | "Grow your business with ROLLER" | `standaloneOneColumnBlock` (N7) + `testimonialCarousel` global | Eyebrow CUSTOMER STORY, text, 10 quote cards each with a "Learn more" link. |

Hero is not verified as no-image beyond markup; confirm when building.

**Built 2026-12-16 (F3), draft only** (`drafts.ef787caa-3213-4f6e-b383-b73d560699db`; published document untouched; header theme set to dark as on live). Draft sections in order:

| Key | Block | Content |
|---|---|---|
| `f3Hero` | `standaloneTwoColumnBlock` | Dark theme, navy, white text, H1 and live text (large), "Get started" (red, live URL) and "Watch demo" (white pill, Wistia `fw30aqal7w` popover). No image (confirmed in the live markup). |
| `f3Categories` | `featureCategoriesBlock` | Eyebrow "DESIGNED TO SCALE WITH YOUR BUSINESS", H2 "Explore all ROLLER features", 5 groups, 29 cards, live copy and links, the 29 live icons uploaded as SVG assets. AI group: heading beside, not collapsed on phones. Anchors: `ai-for-attractions`, `sell-online-and-in-venue`, `serve-your-guests`, `market-your-venues`, `manage-business-operations`. |
| `f3NeedSomethingElse` | `standaloneTwoColumnBlock` | Soft blue, H2, text, "Find out more" (red arrow) to the live /partner-program URL, live image on the right (alt "ROLLER integration partners"). |
| `f3GlobalStats` | `globalStatsBlock` | English, card design (live is the white card with icons). |
| `f3Faq` | `faqBlock` | "Frequently Asked Questions", 8 live questions and answers, light blue. |
| `f3Testimonials` | `testimonialCarouselReference` | The global Testimonial Carousel. |

Gaps on the draft (not built, see the F3 report; the block for the two heading-only sections now exists as N7, still to be added to the draft): the heading-only sections "USER REVIEWS / See what other operators have to say" (on live this is a review-badge card: heading, text and 6 award badges, which looks like the existing `reviewBadges` block) and "CUSTOMER STORY / Grow your business with ROLLER"; the FAQ eyebrow "NEED SOME HELP?" (`faqBlock` eyebrow field added 2026-12-16 and filled on the index, ai-assistant and the six F4a drafts; live has it on all of them); the hero (fixed 2026-12-17: now a centred navy-gradient one-column hero, see below); the global testimonial carousel has 5 cards on a light background (live: 10 cards on navy). Backups and rollback: `~/Documents/Frontend/sanity-backups/2026-12-16-f3/`.

**Hero swap (2026-12-17), draft only.** Section `f3Hero` in `drafts.ef787caa-3213-4f6e-b383-b73d560699db` replaced (same `_key`) with a `standaloneOneColumnBlock`: centred, dark theme, navy gradient, H1 (live text), live paragraph at extra large, "Get started" (red, live URL) and "Watch demo" (white, Wistia `fw30aqal7w`), both buttons carried over unchanged. Every other section and field identical (checked), published document untouched (revision unchanged). Draft revision `7JKmOQDs5c6ukWuLW7jVdL` → `7JKmOQDs5c6ukWuLWLnXx5`. Validates against the studio schema (exactly one H1). Backup, apply, verify and rollback (restores only `f3Hero`): `~/Documents/Frontend/sanity-backups/2026-12-17-hero/`.

## 7. Decisions and open questions

Decided 2026-12-15:
- Two-column block stays two columns always. Backgrounds and background image: add. Review badges: add as optional. Video button: add. All built (section 4.2).
- Eyebrow is never an H1 (always a `<strong>`). The H1 goes on the headline.
- Heading-only sections wait for the separate one-column block. **Built 2026-12-17** as N7 `standaloneOneColumnBlock` (uncommitted, not on any draft yet).
- Pricing: api-integrations uses a new general card grid block (N3, not named after APIs); the waiver and mobile check-in subscription plans use the two-column block, bigger-left layout. No pricing block.
- Typos and legacy links are fixed on your side; build the pages as live is for now.
- New blocks N1 to N6: nothing started.

Decided 2026-12-17:
- Slider (N2) is feature-only for now; industries may use it later. Checked: `featureSliderBlock` is allowed only on the `feature` document type.
- Two-column block: no further changes (no centred hero, no 7/5 split). Its "bigger left" layout stays the hero option for split heroes. The one-column block (N7) is the hero for text-only heroes (e.g. the /features index) and stays a general block.

Still open: none.

Known issues:
- Studio `tsc --noEmit` reports 30 type errors in 9 committed files that the features work does not touch (`logoSet.ts` 6, `statsSet.ts` 4, `comparisonTable.ts` 6, `cardSegmentation.ts` 4, `faqs.ts` 3, `featuresDetail.ts` 3, `globalStats.ts` 1, `button.ts` 1, `lib/presentation/resolve.ts` 2). Most are untyped `preview.prepare` arguments under the stricter Sanity 6 types. Studio `npm run build` does not type-check and passes, so they block neither build nor deploy. Unrelated to the features work and left alone. The two in `resolve.ts` (`locations`, `mainDocuments` not on `DocumentResolver`) belong to the dependency upgrade and are worth a look there.
- Dark-theme eyebrow contrast: the "Red" eyebrow (#FF290C) on navy or the navy gradient is about 3.2:1, and the red start of the "Gradient" eyebrow is similar; both are below WCAG AA 4.5:1 for the 18px bold eyebrow (on dark blue #011840 red is about 4.6:1). Shared by the one-column and two-column blocks (same eyebrow options); left as is, to review with design.
- Resolved 2026-12-17: the live hero end colour `#022765` now lives in one named token, `--gradient-hero-navy` (`colors.css`), used by the `.bg-hero` utility and the one-column "Navy gradient (hero)" background. It still has no primitive colour token (nearest `--primary-60` `#032663`).
- Resolved 2026-12-17: `@types/node` (^24.19.5) added as an astro-app devDependency (lock: 18 added lines, nothing else changed), which removes the 13 "Buffer / process / node:crypto" check errors that appeared after the package reinstall.

## 8. Proposed build order

| Batch | Work | Agent |
|---|---|---|
| F0 | Document type changes, N1 industry selector with global lists | design-engineer, then code-reviewer |
| F1 | Review of X1 to X3 (built) | code-reviewer |
| F2 | N2 slider, N3 card grid, N4 comparison list, N5 legal notice | design-engineer, then code-reviewer |
| F3 | N6 categories block and the index page | design-engineer. **Built 2026-12-16, draft only, uncommitted; awaiting your check.** |
| F4 | Pages with only existing blocks plus N1 (about 17 pages) | design-engineer, in groups of 5 to 6 pages |
| F4a | packages, staff-permissions, stock-and-inventory-control, printer-management, pricing-strategy, guest-tabs (cashless-wallets left out: legacy `columnsBlock` content, separate decision). ai-assistant draft re-checked. | design-engineer. **Built 2026-12-16, drafts only, nothing published; awaiting your check.** |
| F5 | Pages using the slider, pricing, comparison, partner grid, legal notice, customer story, video hero | design-engineer, in groups |

Pages are built as drafts only, you check them in Studio Presentation, and nothing is published or committed without your go-ahead.

**F4a build (2026-12-16), drafts only.** Each draft was created from its published (empty) document; the published documents were not written. Same seven sections on every page: hero (`standaloneTwoColumnBlock`, bigger-left, red eyebrow, H1 on the headline, red "Get started", live image, eager), logo carousel (global set), one `standaloneTwoColumnBlock` holding all rows (first row plus "More rows", as live groups them in one section; white with the live `Vertical-slider-wrapper-cropped.png` background, image on top on phones), `featureIndustrySelectorBlock` (live `Polygon_99+95.png` background), `globalStatsBlock` (card), `faqBlock` (live heading and answers, light blue), `ctaBandBlock` (soft blue, navy "Get a demo"). 40 live images uploaded as assets. Backups, apply and rollback: `~/Documents/Frontend/sanity-backups/2026-12-16-f4a/`.

| Page | Draft id | Rows | Industries | FAQ |
|---|---|---|---|---|
| /features/packages | `drafts.FWoaewO3AQZvYTIacb7BKy` | 4 (row 4 with Skateworld quote) | 13 | 4 |
| /features/staff-permissions | `drafts.Kkwf7dGhrCPgC5ftFaHwuu` | 4 | 19 | 4 |
| /features/stock-and-inventory-control | `drafts.1vG1cAehNv3GJkhfG8wLb5` | 5 (row 2 with Amaze World quote) | 19 | 3 |
| /features/printer-management | `drafts.FWoaewO3AQZvYTIacb7Bey` | 5 | 19 | 6 |
| /features/pricing-strategy | `drafts.FWoaewO3AQZvYTIacb7BUy` | 5 (rows 1 and 5 with quotes) | 13 | 6 |
| /features/guest-tabs | `drafts.1vG1cAehNv3GJkhfG8wILY` | 5 | 13 | 4 |

Known gaps, same as the earlier drafts: the FAQ eyebrow "NEED SOME HELP?" (`faqBlock` eyebrow field added 2026-12-16 and filled on the index, ai-assistant and the six F4a drafts; live has it on all of them); live hero is a 7/5 split (packages 8/4), "bigger left" is the closest option. Before publishing: the two feature industry lists must be published first, and `isTemplate` (required, missing on all feature documents incl. ai-assistant) must be set.

## 9. Page by page

Note: the "Section" column for rows lists eyebrow / H2 · button → link.

### /features/ai-assistant

**iQ (AI assistant).** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | AI that works like part of your team. Media: Wistia popover (thumbnail + play); quote card. Buttons: Request early access Watch a demo |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image right | `standaloneTwoColumnBlock` | UPDATE BOOKINGS INSTANTLY / Take action in moments · Get started → /get-started/ |
| 4 | 2-col row, image left | `standaloneTwoColumnBlock` | SEE HOW YOU COMPARE TO THE INDUSTRY / Benchmarks powered by real attraction data · Request a demo → /get-started/ |
| 5 | 2-col row, image right | `standaloneTwoColumnBlock` | UNDERSTAND WHAT’S DRIVING YOUR PERFORMANCE / From data to recommendations in moments · Request a demo → /get-started/ |
| 6 | 2-col row, image left | `standaloneTwoColumnBlock` | YOUR ALWAYS-ON, MOBILE FIRST ASSISTANT / Intelligence in your pocket · Get started → /get-started/ |
| 7 | 2-col section (2 images: desktop/mobile variants) | `standaloneTwoColumnBlock` | Instant answers today, smarter decisions for tomorrow / btn: Request a demo → /get-started/ |
| 8 | 2-col section | `standaloneTwoColumnBlock` | Understand how your guests feel, in the moment · btn: Learn about guest surveys→/features/guest-feedba… |
| 9 | 2-col section | `standaloneTwoColumnBlock` | Help at your fingertips,right when you need it / btn: Request a demo → /get-started/ |
| 10 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 11 | Global stats | `globalStatsBlock` |  |
| 12 | FAQ (5 questions) | `faqBlock` |  |
| 13 | Closing CTA (heading + text + button) | `ctaBandBlock` | Make intelligence your competitive edge · btn: Get started now → /get-started/ |

Page notes:
- Hero has a quote card in the text column, a thumbnail with play button (Wistia popover) and a second button "Watch a demo" that opens another Wistia popover.
- First 2-col section after the rows ("Instant answers...") has two images (desktop and mobile versions).

### /features/ai-for-attractions

**AI for attractions.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | Intelligence, built into your workflow. Media: Wistia popover (thumbnail + play). Buttons: Get started Play video |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image left | `standaloneTwoColumnBlock` | CAPTURE EVERY GUEST OPPORTUNITY / Always-on service that turns inquiries into bookings · Learn more about Guest Experie→/features/guest-experience-… |
| 4 | 2-col row, image right | `standaloneTwoColumnBlock` | UNDERSTAND WHAT’S DRIVING YOUR PERFORMANCE / Take action in the moment · Learn more about iQ → /features/ai-assistant |
| 5 | FAQ (6 questions) | `faqBlock` |  |

Page notes:
- Hero is video thumbnail + play (Wistia popover); second button "Play video" opens the same kind of popover.
- Short page: 2 rows and an FAQ. No industry selector, stats or closing CTA.

### /features/api-integrations

**API and integrations.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | API AND INTEGRATIONS — Integrate your systems with ROLLER’s cloud-b…. Media: image. Buttons: Get started |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image right | `standaloneTwoColumnBlock` | INTEGRATIONS / Streamline operations with plug-and-play integrations · See our integration partners → /partner-program |
| 4 | 2-col row, image left | `standaloneTwoColumnBlock` | OPEN API / Flexible API to customize your workflows · Explore the API → https://docs.roller.app/ |
| 5 | Plan cards (4) | `cardGridBlock` **NEW** | API Subscription Plans |
| 6 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 7 | Global stats | `globalStatsBlock` |  |
| 8 | FAQ (3 questions) | `faqBlock` |  |
| 9 | Closing CTA (heading + text + button) | `ctaBandBlock` | Leverage and extend ROLLER by connecting with other tools · btn: Get a demo → /get-started/ |

Page notes:
- Pricing section is 4 tier cards (Lite, Pro, Premium, Enterprise: name, calls per month, button).

### /features/capacity-management

**Capacity management.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | CAPACITY MANAGEMENT — Get time back with automated capacity managem…. Media: image. Buttons: Get started |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image right | `standaloneTwoColumnBlock` | CAPACITY CONTROL / Control crowds with capacity limits · Get a demo → /get-started/ |
| 4 | 2-col row, image left | `standaloneTwoColumnBlock` | DAILY CAPACITY VIEW / Track capacity at a glance · Talk to us → /get-started/ |
| 5 | 2-col row, image right | `standaloneTwoColumnBlock` | TIME-BASED PRODUCTS / Ensure every minute is accounted for · Learn more → /get-started/ |
| 6 | 2-col row, image left | `standaloneTwoColumnBlock` | PRODUCT SCHEDULES AND OPERATING HOURS / Stay on schedule · Chat with us → /get-started/ |
| 7 | 2-col row, image right | `standaloneTwoColumnBlock` | WRISTBAND MANAGEMENT / Allocate wristbands to streamline operations · Find out more → /blog/wristbands |
| 8 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 9 | Global stats | `globalStatsBlock` |  |
| 10 | FAQ (3 questions) | `faqBlock` |  |
| 11 | Closing CTA (heading + text + button) | `ctaBandBlock` | Streamline your operations with automated capacity management · btn: Get a demo → /get-started/ |

### /features/capital

**Capital.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | Capital, fast and flexible funding built for attractions. Media: Wistia popover (thumbnail + play). Buttons: Get started Watch a demo |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image left | `standaloneTwoColumnBlock` | (no eyebrow) / Act when the moment is right · Request a demo → /get-started/ |
| 4 | 2-col row, image right | `standaloneTwoColumnBlock` | (no eyebrow) / Move quickly when it matters · Read more about Elena's experi→/blog/art-play-caf%C3%A9-us… |
| 5 | 2-col row, image left | `standaloneTwoColumnBlock` | (no eyebrow) / Aligned to how your venue performs · Request a demo → /get-started/ |
| 6 | 2-col section | `standaloneTwoColumnBlock` | Funding from a trusted partner · btn: Get started → /get-started/ |
| 7 | Legal notice card | `legalNoticeBlock` **NEW** | Important information / regional lenders |
| 8 | FAQ (15 questions) | `faqBlock` |  |

Page notes:
- Rows have no eyebrow.
- Legal notice card lists lenders per region (US, UK, Canada, Australia, EU). Needs a bold region label plus paragraph pattern.
- FAQ has 15 questions (largest on the site).

### /features/cashless-wallets

**Cashless wallets.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | Improve the guest experience with scannable cards, fobs, and wristban…. Media: image. Buttons: Get started |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image right | `standaloneTwoColumnBlock` | SIMPLIFY SPENDING FOR FAMILIES / Simplify kids’ spending with preloaded cashless wallets · Find out more → /get-started/ |
| 4 | 2-col row, image left | `standaloneTwoColumnBlock` | PRELOADED CONVENIENCE / Let guests carry less with preloaded cashless wristbands · See it in action → /get-started/ |
| 5 | Feature industry selector (13 industries (short list)) | `featureIndustrySelectorBlock` **NEW** |  |
| 6 | Global stats | `globalStatsBlock` |  |
| 7 | FAQ (3 questions) | `faqBlock` |  |
| 8 | Closing CTA (heading + text + button) | `ctaBandBlock` | Ready to upgrade your ticketing experience? · btn: Get a demo → /get-started/ |

Page notes:
- Uses the short (13) industry list.

### /features/channel-management

**Channel management.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | Get discovered where guests are searching. Media: image. Buttons: Get started |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image left | `standaloneTwoColumnBlock` | ONLINE TRAVEL AGENTS / Reach out-of-town visitors where they like to book · Get a demo → /get-started/ |
| 4 | 2-col row, image right | `standaloneTwoColumnBlock` | RESELLER PORTAL / Open a new B2B distribution channel · Request early access→https://mysupport.roller.software/doc… |
| 5 | 2-col row, image left | `standaloneTwoColumnBlock` | GOOGLE THINGS TO DO / Turn Google searches into bookings · Get a demo → /get-started/ |
| 6 | 2-col row, image right | `standaloneTwoColumnBlock` | GROUPON INTEGRATION / Reach value-seeking guests with Groupon · Learn more → /partners/groupon/ |
| 7 | 2-col row, image left | `standaloneTwoColumnBlock` | (no eyebrow) / One place to manage them all · Get a demo → /get-started/ (H1 on live, use H2) |
| 8 | Partner cards (4) | `cardGridBlock` **NEW** | Meet our OTA partners |
| 9 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 10 | Global stats | `globalStatsBlock` |  |
| 11 | FAQ (10 questions) | `faqBlock` |  |
| 12 | Closing CTA (heading + text + button) | `ctaBandBlock` | Grow revenue with ROLLER · btn: Get a demo → /get-started/ |

Page notes:
- Live has a second H1 ("One place to manage them all") in the 5th row. Use H2 here.
- Partner icon grid has 4 partners (Viator, GetYourGuide and two more): inline SVG logo, bold name plus description, "Learn more" link.
- Row 2 button goes to an external early-access doc.

### /features/crm-experience

**CRM.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | CRM SOFTWARE FOR LEISURE AND ATTRACTIONS — Boost revenue with perso…. Media: image. Buttons: Get started |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image right | `standaloneTwoColumnBlock` | GUEST PROFILE / Increase team efficiency through visibility into guest inte… · Request a demo → /get-started/ |
| 4 | 2-col row, image left | `standaloneTwoColumnBlock` | ONLINE ACCOUNTS / Understand your guests’ online purchase behavior · Learn more about online accoun → /get-started/ |
| 5 | 2-col row, image right | `standaloneTwoColumnBlock` | CUSTOMER DATA SEGMENTATION / Easily deliver a personalized guest experience · Read more about Flying Squirre→/blog/flying-squirrel-saves… |
| 6 | 2-col row, image left | `standaloneTwoColumnBlock` | ONLINE CHECKOUT TRACKING / Maximize online revenue by tracking checkout interactions · Learn more → /get-started/ |
| 7 | 2-col row, image right | `standaloneTwoColumnBlock` | SALESFORCE INTEGRATION / Grow group booking revenue with connected CRM and venue man… · Explore Salesforce integration → /partner-program |
| 8 | 2-col row, image left | `standaloneTwoColumnBlock` | MARKETING INTEGRATION / Save time with integrated marketing solutions · See our integration partners → /partner-program |
| 9 | 2-col row, image left | `standaloneTwoColumnBlock` | CUSTOM FORM BUILDER / Improve operational efficiency by capturing additional data · Get started with ROLLER → /get-started/ |
| 10 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 11 | Global stats | `globalStatsBlock` |  |
| 12 | FAQ (4 questions) | `faqBlock` |  |
| 13 | Closing CTA (heading + text + button) | `ctaBandBlock` | Maximize your ticketing system with integrated CRM Software · btn: Get a demo → /get-started/ |

### /features/digital-waiver-software

**Digital waivers.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | DIGITAL WAIVER SOFTWARE FOR ATTRACTION OPERATORS — Fully integrated…. Media: image. Buttons: Get Started |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image left | `standaloneTwoColumnBlock` | WAIVER CHECK-IN / Save time at check-in and keep the line flowing · Learn more about point of sale → /features/pos |
| 4 | 2-col row, image right | `standaloneTwoColumnBlock` | CUSTOMER DATA / Waivers provide a valuable source of guest data · Learn more about our CRM → /features/crm-experience |
| 5 | 2-col row, image left | `standaloneTwoColumnBlock` | WAIVER TRANSLATION / Improve the guest experience by speaking their language · Request a demo → /get-started/ |
| 6 | 2-col row, image right | `standaloneTwoColumnBlock` | WAIVERS FOR PARTIES / Improve the party experience with quick group check-ins · Learn more about party booking→/features/party-booking-sof… |
| 7 | Subscription plans | `standaloneTwoColumnBlock` (bigger left, no new block) | Subscription plans |
| 8 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 9 | Global stats | `globalStatsBlock` |  |
| 10 | Customer-story section (7/5): heading, quote text, button, review badges, customer photo | `standaloneTwoColumnBlock` (7/5 + quote + review badges) | “Waivers used to be a huge friction point for us before moving to ROL… |
| 11 | FAQ (6 questions) | `faqBlock` |  |
| 12 | Closing CTA (heading + text + button) | `ctaBandBlock` | Get started with ROLLER's digital waiver software · btn: Get a demo → /get-started/ |

Page notes:
- Pricing section is a single add-on card ("Key features include": 4 feature + description pairs, one button) beside an image.
- Customer-story section has no quote card: the quote is the heading, then a button and review badges.

### /features/giftcard

**Gift cards.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | GIFT CARD SOFTWARE — Boost sales with digital gift cards. Media: image. Buttons: Get started |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image right | `standaloneTwoColumnBlock` | ONLINE GIFT CARD SALES / Deliver a superior experience with flexible options · Learn more about gift cards → /get-started/ |
| 4 | 2-col row, image left | `standaloneTwoColumnBlock` | VIDEO MESSAGES / Delight your guests with a personal touch · Request a demo → /get-started/ |
| 5 | 2-col row, image right | `standaloneTwoColumnBlock` | GIFT CARD REDEMPTION / Give guests a seamless redemption experience · Book a time to chat → /get-started/ |
| 6 | 2-col row, image left | `standaloneTwoColumnBlock` | ACCRUAL ACCOUNTING FOR GIFT CARDS / Save time reporting on your gift card revenue · Learn more about reporting→/features/point-of-sale-reports… |
| 7 | 2-col row, image right | `standaloneTwoColumnBlock` | CONNECTED DATA / Make data-driven business decisions · Learn more about CRM → /features/crm-experience |
| 8 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 9 | Global stats | `globalStatsBlock` |  |
| 10 | Customer-story section (7/5): heading, quote card, review badges, customer photo | `standaloneTwoColumnBlock` (7/5 + quote + review badges) | expERIEnce Children's Museum sells more gift cards than ever before! |
| 11 | FAQ (3 questions) | `faqBlock` |  |
| 12 | Closing CTA (heading + text + button) | `ctaBandBlock` | Get the most out of your gift card offering · btn: Get a demo → /get-started/ |

### /features/guest-experience-agent

**Guest Agent.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | Never miss a guest inquiry or booking opportunity. Media: Wistia popover (thumbnail + play). Buttons: Request early access Watch a demo |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image left | `standaloneTwoColumnBlock` | (no eyebrow) / Turn conversations into bookings · Request a demo → /get-started/ |
| 4 | 2-col row, image right | `standaloneTwoColumnBlock` | (no eyebrow) / Accurate answers, every time · Get started → /get-started/ |
| 5 | 2-col row, image left | `standaloneTwoColumnBlock` | (no eyebrow) / Configure once, rollout everywhere · Learn more about HQ → /features/multi-venue-management |
| 6 | 2-col row, image right | `standaloneTwoColumnBlock` | (no eyebrow) / A consistent experience from start to finish · Get started → /get-started/ |
| 7 | 2-col section (2 images: desktop/mobile variants) | `standaloneTwoColumnBlock` | Understand guest demand and improve your experience · btn: Reaquest a demo → /get-started/ |
| 8 | 2-col section | `standaloneTwoColumnBlock` | Understand guest demand and improve your experience · btn: Reaquest a demo → /get-started/ |
| 9 | FAQ (10 questions) | `faqBlock` |  |

Page notes:
- Hero is video thumbnail + play (Wistia popover); second button opens a second Wistia popover.
- The two 2-col sections at the end are the same content twice, one shown on desktop and one on mobile (different image). Build one block using the mobile image field.
- Live typo: "Reaquest a demo" on that button.
- No industry selector, stats or closing CTA.

### /features/guest-feedback-software

**Guest surveys and feedback.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | GUEST EXPERIENCE SURVEY & FEEDBACK SOFTWARE — Grow your business wi…. Media: image. Buttons: Get started Watch Video |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image left | `standaloneTwoColumnBlock` | GUEST SURVEYS / GUEST SURVEYS · Get a demo → /get-started/ |
| 4 | 2-col row, image right | `standaloneTwoColumnBlock` | COMPLAINT RESOLUTION / COMPLAINT RESOLUTION · Get started → /get-started/ |
| 5 | 2-col row, image left | `standaloneTwoColumnBlock` | INDUSTRY BENCHMARKS / INDUSTRY BENCHMARKS · Find out more → /get-started/ |
| 6 | Image slider | `featureSliderBlock` **NEW** | Powerful insights that you can action, fast |
| 7 | Customer-story section (7/5): heading, quote card, review badges, customer photo | `standaloneTwoColumnBlock` (7/5 + quote + review badges) | “After implementing guest surveys, we've had an 80% increase in feedb… |
| 8 | FAQ (4 questions) | `faqBlock` |  |

Page notes:
- Hero button 2 "Watch Video" opens a Wistia popover.
- Row headings repeat the eyebrow ("GUEST SURVEYS / GUEST SURVEYS").
- Ends at the FAQ: no industry selector, stats or closing CTA.

### /features/guest-tabs

**Guest tabs.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | GUEST TABS — Allow guests a more convenient way to pay. Media: image. Buttons: Get started |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image right | `standaloneTwoColumnBlock` | BOOST REVENUE / Increase guest spend and time spent at your venue · Learn more about tabs → /get-started/ |
| 4 | 2-col row, image left | `standaloneTwoColumnBlock` | EASY GROUP ORDERING / Simplify group orders with one easy tab · See it in action → /get-started/ |
| 5 | 2-col row, image right | `standaloneTwoColumnBlock` | TIPPING / Encourage tipping on bigger bills · Chat with us to learn more → /get-started/ |
| 6 | 2-col row, image left | `standaloneTwoColumnBlock` | SIMPLIFY TRANSACTIONS / Streamline service with efficient tab management · Get a demo → /get-started/ |
| 7 | 2-col row, image right | `standaloneTwoColumnBlock` | GUEST TAB REPORTING / Tabs provide insight into each booking’s orders · Learn more about reporting→/features/point-of-sale-reports… |
| 8 | Feature industry selector (13 industries (short list)) | `featureIndustrySelectorBlock` **NEW** |  |
| 9 | Global stats | `globalStatsBlock` |  |
| 10 | FAQ (4 questions) | `faqBlock` |  |
| 11 | Closing CTA (heading + text + button) | `ctaBandBlock` | Looking to maximize your online sales? · btn: Get a demo → /get-started/ |

Page notes:
- Uses the short (13) industry list.

### /features/loyalty-programs

**Loyalty programs.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | Turn visits into lasting guest relationships. Media: Wistia popover (thumbnail + play). Buttons: Request a demo Watch a demo |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image left | `standaloneTwoColumnBlock` | (no eyebrow) / Turn first-time visitors into repeat guests · Request a demo → /get-started/ |
| 4 | 2-col row, image right | `standaloneTwoColumnBlock` | (no eyebrow) / Simple to run. Easy for guests to use. · Get started → /get-started/ |
| 5 | 2-col row, image left | `standaloneTwoColumnBlock` | (no eyebrow) / A seamless experience for guests and your team · Request a demo → /get-started/ |
| 6 | 2-col row, image right | `standaloneTwoColumnBlock` | (no eyebrow) / Create incentives that encourage repeat visits · Get started → /get-started/ |
| 7 | 2-col row, image left | `standaloneTwoColumnBlock` | (no eyebrow) / Keep guests engaged between visits · Request a demo → /get-started/ |
| 8 | 2-col row, image right | `standaloneTwoColumnBlock` | (no eyebrow) / Manage loyalty centrally · Learn more about HQ → /features/multi-venue-management |
| 9 | 2-col row, image left | `standaloneTwoColumnBlock` | (no eyebrow) / See what’s working and optimize your program · Get started → /get-started/ |
| 10 | FAQ (10 questions) | `faqBlock` |  |

Page notes:
- Hero is video thumbnail + play (Wistia popover); second button "Watch a demo" opens a popover.
- 7 rows without eyebrows (largest row count among the video pages). Ends at the FAQ.

### /features/membership-management-software

**Memberships.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | A membership program that keeps guests coming back. Media: image; quote card. Buttons: none (quote card instead) |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image left | `standaloneTwoColumnBlock` | (no eyebrow) / Turn memberships into predictable, recurring revenue · Learn more about ROLLER Paymen→/features/payment-processin… |
| 4 | 2-col row, image right | `standaloneTwoColumnBlock` | (no eyebrow) / Increase guest commitment with member rewards · Request a demo → /get-started/ |
| 5 | 2-col row, image left | `standaloneTwoColumnBlock` | (no eyebrow) / Reduce cancellations and protect your recurring revenue · Request a demo → /get-started/ |
| 6 | 2-col row, image right | `standaloneTwoColumnBlock` | (no eyebrow) / Deliver better online and in-venue guest experiences · Request a demo → /get-started/ |
| 7 | 2-col section (2 images: desktop/mobile variants) | `standaloneTwoColumnBlock` | Actionable insights to grow your membership program · btn: Explore Analytics→/features/point-of-sale-report… |
| 8 | 2-col section | `standaloneTwoColumnBlock` | Segment guests for membership upgrade · btn: Learn more about our CRM→/features/crm-experienc… |
| 9 | 2-col section | `standaloneTwoColumnBlock` | Boost revenue through member referrals / btn: Request a demo → /get-started/  |
| 10 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 11 | Global stats | `globalStatsBlock` |  |
| 12 | Customer-story section (7/5): heading, quote card, review badges, customer photo | `standaloneTwoColumnBlock` (7/5 + quote + review badges) | “...we have 12,000 active members, generating $2 million in revenue.” |
| 13 | FAQ (6 questions) | `faqBlock` |  |
| 14 | Closing CTA (heading + text + button) | `ctaBandBlock` | Elevate your membership experience with ROLLER software · btn: Get started now → /get-started/ |

Page notes:
- Hero has a quote card and no buttons.
- Three 2-col sections follow the rows; the first has desktop and mobile images.
- Customer-story section here has a quote card and 12,000 members headline.

### /features/mobile-check-in

**Mobile check-in.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | MOBILE CHECK-IN APP — Seamless check-ins, right from your mobile de…. Media: image. Buttons: Get started→/get-started/ |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image left | `standaloneTwoColumnBlock` | REDUCE QUEUES / Speed up entry for large crowds · Get a demo → /get-started/ |
| 4 | 2-col row, image right | `standaloneTwoColumnBlock` | ACCESSIBLE TECHNOLOGY / Portable and convenient for any space · Explore the app → /get-started/ |
| 5 | 2-col row, image left | `standaloneTwoColumnBlock` | PROCESS WAIVERS / Manage waivers on the go · Explore waivers → /features/digital-waiver-software |
| 6 | Subscription plans | `standaloneTwoColumnBlock` (bigger left, no new block) | Subscription plans |
| 7 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 8 | Global stats | `globalStatsBlock` |  |
| 9 | FAQ (5 questions) | `faqBlock` |  |
| 10 | Closing CTA (heading + text + button) | `ctaBandBlock` | Streamline your check-in process · btn: Get a demo → /get-started/ |

Page notes:
- Pricing section is a single add-on card ("Key features include": 4 pairs, one button) beside an image.

### /features/mobile-food-and-beverage-ordering

**Mobile food and beverage ordering.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | MOBILE FOOD AND BEVERAGE ORDERING — Profit is on the menu. Media: image. Buttons: Get cooking |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | Image slider | `featureSliderBlock` **NEW** | A recipe for success |
| 4 | 2-col row, image right | `standaloneTwoColumnBlock` | BOOST PROFITS / Guests spend more. You spend less. · Get started → /get-started/ (body has a bullet list) |
| 5 | 2-col row, image left | `standaloneTwoColumnBlock` | STREAMLINE THE DINING EXPERIENCE / No more queues at the counter · Get a demo → /get-started/ |
| 6 | 2-col row, image right | `standaloneTwoColumnBlock` | REDUCE OPERATING COSTS / Alleviate staffing pressure · Learn more → /get-started/ |
| 7 | 2-col row, image left | `standaloneTwoColumnBlock` | PRODUCTION DOCKETS AND KITCHEN DISPLAY SCREENS / Speed up service · Learn more → /partners/fresh-kds |
| 8 | 2-col row, image right | `standaloneTwoColumnBlock` | INCREASE REPEAT VISITATION / Capture more guest data with online accounts · Book a demo → /get-started/ |
| 9 | 2-col row, image left | `standaloneTwoColumnBlock` | CONSOLIDATE YOUR TOOLS / All the tech you need to run your kitchen. All in one place · Streamline your F&B operations → /get-started/ |
| 10 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 11 | Global stats | `globalStatsBlock` |  |

Page notes:
- Order differs: hero, logos, slider, then rows.
- First row body has a 4-item bullet list.
- No FAQ, no closing CTA.

### /features/multi-venue-management

**Multi-venue (HQ).** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | MULTI-VENUE ACCOUNTS — Save time managing multiple venues. Media: image. Buttons: Get started |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | Logo carousel | `logoCarousel` (global) |  |
| 4 | 2-col row, image right | `standaloneTwoColumnBlock` | PRODUCT CATALOG / Easily share your products and schedules across locations · Talk to us about HQ → /get-started/ |
| 5 | 2-col row, image left | `standaloneTwoColumnBlock` | PERMISSIONS & SETTINGS / Brand consistency at scale · Contact us to see more → /get-started/ |
| 6 | 2-col row, image right | `standaloneTwoColumnBlock` | MULTI-VENUE REPORTING AND ANALYTICS / Gain a complete view of your business performance · Contact us → /features/point-of-sale-reports |
| 7 | 2-col row, image left | `standaloneTwoColumnBlock` | STAFF PERMISSIONS / Effortlessly manage your team · Learn more about staff permiss→/features/staff-permissions… |
| 8 | Image slider | `featureSliderBlock` **NEW** | One connected experience across your venues |
| 9 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 10 | Global stats | `globalStatsBlock` |  |
| 11 | FAQ (3 questions) | `faqBlock` |  |
| 12 | Closing CTA (heading + text + button) | `ctaBandBlock` | Streamline your ticketing system across all your locations · btn: Get a demo → /get-started/ |

Page notes:
- The crawl found two logo sets on this page; treat as one logo carousel and check at build time.
- Slider sits between rows and the industry selector.

### /features/online-ticket-system

**Online ticketing.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | ONLINE TICKET BOOKING SYSTEM — The modern attractions checkout gues…. Media: image; quote card. Buttons: none (quote card instead) |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image left | `standaloneTwoColumnBlock` | (no eyebrow) / Reduce cart abandonment & increase conversion rates · Try the online checkout → /get-started/ |
| 4 | 2-col row, image right | `standaloneTwoColumnBlock` | (no eyebrow) / Upsell guests to boost online revenue · Learn more about POS → /old/products/pos/ |
| 5 | 2-col row, image left | `standaloneTwoColumnBlock` | (no eyebrow) / Improve your efficiency & streamline your operations · Request a demo → /get-started/ |
| 6 | 2-col section | `standaloneTwoColumnBlock` | Sell food and beverage online, at your venue · btn: Explore mobile F&B ordering |
| 7 | 2-col section (2 images: desktop/mobile variants) | `standaloneTwoColumnBlock` | No more manual paperwork. Deliver a seamless digital guest experience… · btn: Capture your guest data→/features/crm-experience… |
| 8 | 2-col section | `standaloneTwoColumnBlock` | All the tools you need to sell online · btn:  |
| 9 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 10 | Global stats | `globalStatsBlock` |  |
| 11 | FAQ (5 questions) | `faqBlock` |  |
| 12 | Closing CTA (heading + text + button) | `ctaBandBlock` | Ready to elevate your ticketing experience? Dive in now! · btn: Get a demo → /get-started/ |

Page notes:
- Hero has a quote card and no buttons.
- One row links to `/old/products/pos/` (legacy path). Keep like-for-like, flag for the redirect plan.
- Three 2-col sections follow the rows; the second has desktop and mobile images.

### /features/packages

**Packages.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | BUNDLE PRODUCTS INTO PACKAGES — Increase spend per guest by bundlin…. Media: image. Buttons: Get started |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image right | `standaloneTwoColumnBlock` | ENHANCE GUEST EXPERIENCE / Packages allow guests to experience more · Find out more → /get-started/ |
| 4 | 2-col row, image left | `standaloneTwoColumnBlock` | BROADEN YOUR DEMOGRAPHIC / A package for every group · Chat to us to learn more → /get-started/ |
| 5 | 2-col row, image right | `standaloneTwoColumnBlock` | COMPETITIVE ADVANTAGE / Outshine the competition with all-in-one packages · Chat with us to learn more → /get-started/ |
| 6 | 2-col row, image left | `standaloneTwoColumnBlock` | PARTY PACKAGES / Save time with dynamic party packages · Learn more about parties → /features/party-booking-software |
| 7 | Feature industry selector (13 industries (short list)) | `featureIndustrySelectorBlock` **NEW** |  |
| 8 | Global stats | `globalStatsBlock` |  |
| 9 | FAQ (4 questions) | `faqBlock` |  |
| 10 | Closing CTA (heading + text + button) | `ctaBandBlock` | Ready to elevate your product offering? Let us help! · btn: Get a demo → /get-started/ |

Page notes:
- Uses the short (13) industry list.

### /features/party-booking-software

**Party and group booking.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | GROUP & PARTY BOOKING SOFTWARE — Party booking software made easy. Media: image; quote card. Buttons: none (quote card instead) |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image right | `standaloneTwoColumnBlock` | ONLINE PARTY BOOKING SOFTWARE FOR ATTRACTIONS / Reduce time spent booking a party by 30% · Explore the online checkout→/features/online-ticket-system… |
| 4 | 2-col row, image left | `standaloneTwoColumnBlock` | PARTY PACKAGES / Save time confirming party details & put guests’ minds at e… · Request a demo → /get-started/ |
| 5 | 2-col row, image right | `standaloneTwoColumnBlock` | PARTY AND GROUP BOOKING CHECK-IN / Improve the party experience with quick group check-ins · Learn more about waivers→/features/digital-waiver-software… |
| 6 | 2-col row, image left | `standaloneTwoColumnBlock` | SAVE TIME WITH SELF-SERVICE / Offer guests a seamless self-service experience for booking… · Find out more → /blog/self-service-party-management |
| 7 | 2-col row, image right | `standaloneTwoColumnBlock` | CAPACITY MANAGEMENT / Streamline your operations & improve efficiency · Get started → /get-started-2023 |
| 8 | 2-col row, image left | `standaloneTwoColumnBlock` | PARTY AND GROUP BOOKING ANALYTICS / Actionable insights to grow your party program · Explore Analytics→/blog/guide-to-business-analytics-softwa… |
| 9 | 2-col row, image left | `standaloneTwoColumnBlock` | ROLLER PAYMENTS / Increase conversion and protect party revenue · Learn more about ROLLER Paymen→/features/payment-processin… |
| 10 | 2-col row, image right | `standaloneTwoColumnBlock` | PAYMENT LINKS / Seamlessly secure bookings to maximize profits · Learn more → /get-started/ |
| 11 | 2-col row, image left | `standaloneTwoColumnBlock` | SALESFORCE INTEGRATION / Your events pipeline, connected to your venue operations · Explore Salesforce integration→/integrations/partner/sales… |
| 12 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 13 | Global stats | `globalStatsBlock` |  |
| 14 | Customer-story section (7/5): heading, quote card, button, review badges, customer photo | `standaloneTwoColumnBlock` (7/5 + quote + review badges) | “ROLLER reduces around 40% of the burden of managing party bookings |
| 15 | FAQ (5 questions) | `faqBlock` |  |
| 16 | Closing CTA (heading + text + button) | `ctaBandBlock` | Ready to elevate parties at your venue? · btn: Get a demo → /get-started/ |

Page notes:
- Hero has a quote card and no buttons.
- 10 rows (most on any page). One row links to `/get-started-2023` (legacy). Keep, flag for redirects.

### /features/payment-processing-software

**Payments.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | PAYMENT PROCESSING SOFTWARE FOR ATTRACTION VENUES — One platform fo…. Media: image. Buttons: Get Started Watch video |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image right | `standaloneTwoColumnBlock` | (no eyebrow) / Increase conversion by letting guests choose how they pay · Get a demo → /get-started/ |
| 4 | 2-col row, image left | `standaloneTwoColumnBlock` | (no eyebrow) / Spot fraud before it becomes a chargeback · Get started → /get-started/ |
| 5 | 2-col row, image right | `standaloneTwoColumnBlock` | (no eyebrow) / Automate membership revenue · Learn more about memberships→/features/membership-manageme… |
| 6 | 2-col row, image left | `standaloneTwoColumnBlock` | (no eyebrow) / Simplify reconciliation and refunds · Learn more about reporting→/features/point-of-sale-reports… |
| 7 | Comparison (ROLLER vs Other Platforms) | `comparisonListBlock` **NEW** | Industry-leading payments functionality |
| 8 | 2-col section | `standaloneTwoColumnBlock` | Powered by Adyen, a global leader in payments infrastructure · btn:  |
| 9 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 10 | Global stats | `globalStatsBlock` |  |
| 11 | FAQ (8 questions) | `faqBlock` |  |
| 12 | Closing CTA (heading + text + button) | `ctaBandBlock` | The complete payment toolkit for attractions venues · btn: Get started → /get-started/ |

Page notes:
- Hero button 2 "Watch video" opens a Wistia popover.
- Comparison list: "ROLLER" column (8 check items) and "Other Platforms" column (8 cross items).
- "Powered by Adyen" section is a 2-col with image and button.

### /features/point-of-sale-reports

**Reporting and analytics.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | VENUE MANAGEMENT REPORTING SOFTWARE — Powerful reporting software f…. Media: image. Buttons: Get Started |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image left | `standaloneTwoColumnBlock` | CLOUD-BASED REPORTING / Access your data anytime from anywhere · Read the full story → /blog/case-study-altitude |
| 4 | 2-col row, image right | `standaloneTwoColumnBlock` | VISUAL DASHBOARDS / Stay ahead of the curve with Analytics · Learn more about Analytics → /blog/analytics |
| 5 | 2-col row, image left | `standaloneTwoColumnBlock` | ACCRUAL ACCOUNTING REPORTING / Improve revenue reporting efficiency · Learn more about accounting re→https://support.roller.soft… |
| 6 | 2-col row, image right | `standaloneTwoColumnBlock` | MOBILE END-OF-DAY REPORTS / Send out reports automatically · Request a demo → /get-started/ |
| 7 | 2-col row, image left | `standaloneTwoColumnBlock` | MEMBERSHIP REPORTING / Grow recurring revenue with membership analytics · Talk to us → /get-started/ |
| 8 | 2-col row, image right | `standaloneTwoColumnBlock` | GUEST ANALYTICS / Guest data drives your business forward · Get started → /get-started/ |
| 9 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 10 | Global stats | `globalStatsBlock` |  |
| 11 | FAQ (3 questions) | `faqBlock` |  |

Page notes:
- Ends at the FAQ: no closing CTA.

### /features/pos

**Point of sale.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | TICKETING, F&B AND RETAIL POINT OF SALE SYSTEM — Increase sales wit…. Media: image. Buttons: Get started→/get-started/ |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image left | `standaloneTwoColumnBlock` | TICKETING POS SYSTEM / Keep your attraction's lines flowing and guests smiling · Learn more about ticketing → /features/online-ticket-system |
| 4 | 2-col row, image right | `standaloneTwoColumnBlock` | RETAIL POS SYSTEM / Increase spend per guest with merchandise, food & beverage · Request a demo → /get-started/ |
| 5 | 2-col row, image left | `standaloneTwoColumnBlock` | SUPPORTED HARDWARE / Increase spend per guest with merchandise, food & beverage · Learn more → https://support.roller.software/hc/en-us |
| 6 | Image slider | `featureSliderBlock` **NEW** | POS technology that saves your venue time |
| 7 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 8 | Global stats | `globalStatsBlock` |  |
| 9 | Customer-story section (7/5): heading, quote card, review badges, customer photo | `standaloneTwoColumnBlock` (7/5 + quote + review badges) | ClimbZone saves $15k annually with ROLLER's intuitive POS system |
| 10 | FAQ (8 questions) | `faqBlock` |  |
| 11 | Closing CTA (heading + text + button) | `ctaBandBlock` | Get started with ROLLER's point of sale solution · btn: Get a demo → /get-started/ |

Page notes:
- Slider: 3 image-only slides (alt text carries the caption).

### /features/pricing-strategy

**Pricing strategy and promotions.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | PRICING STRATEGY AND PROMOTIONS SOFTWARE — Smarter pricing, stronge…. Media: image. Buttons: Get started |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image right | `standaloneTwoColumnBlock` | PRICE RULES / Make pricing your quiet achiever · Get a demo → /get-started/ |
| 4 | 2-col row, image left | `standaloneTwoColumnBlock` | MULTI-VENUE PRICE RULES / Consistency across every venue · Learn more about HQ → /features/multi-venue-management |
| 5 | 2-col row, image right | `standaloneTwoColumnBlock` | DISCOUNT CODES / Targeted offers that drive conversion · See it in action → /get-started/ |
| 6 | 2-col row, image left | `standaloneTwoColumnBlock` | SMARTER PROMOTIONS / Go beyond basic discounts · Get a demo → /get-started/ |
| 7 | 2-col row, image right | `standaloneTwoColumnBlock` | REPORTING AND TRACKING / Discover key insights with comprehensive discount reporting · Learn more about reporting→/features/point-of-sale-reports… |
| 8 | Feature industry selector (13 industries (short list)) | `featureIndustrySelectorBlock` **NEW** |  |
| 9 | Global stats | `globalStatsBlock` |  |
| 10 | FAQ (6 questions) | `faqBlock` |  |
| 11 | Closing CTA (heading + text + button) | `ctaBandBlock` | Looking to maximize your online sales? · btn: Get a demo → /get-started/ |

Page notes:
- Uses the short (13) industry list.
- Old slug `/features/discount-codes` redirects here.

### /features/printer-management

**Printer management.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | PRINTER MANAGEMENT — Streamline food and beverage operations with s…. Media: image. Buttons: Get started |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image right | `standaloneTwoColumnBlock` | PRODUCTION DOCKETS / Send orders straight to the kitchen · Explore mobile F&B ordering→/features/mobile-food-and-beve… |
| 4 | 2-col row, image left | `standaloneTwoColumnBlock` | TICKETS AND RECEIPTS / Easily print your receipts and tickets at POS · Learn more about point of sale → /features/pos |
| 5 | 2-col row, image right | `standaloneTwoColumnBlock` | TROUBLESHOOTING / Stress-free printing · Get a demo → /get-started/ |
| 6 | 2-col row, image left | `standaloneTwoColumnBlock` | RECEIPT TEMPLATES / Your receipts are valuable advertising space · Find out more about guest surv→/features/guest-feedback-so… |
| 7 | 2-col row, image right | `standaloneTwoColumnBlock` | FRESH KDS INTEGRATION / Speed up service with connected kitchen display screens · Explore the Fresh KDS integrat → /partners/fresh-kds |
| 8 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 9 | Global stats | `globalStatsBlock` |  |
| 10 | FAQ (6 questions) | `faqBlock` |  |
| 11 | Closing CTA (heading + text + button) | `ctaBandBlock` | Ready to streamline your kitchen operations? Let us help! · btn: Get a demo → /get-started/ |

### /features/self-service-ticketing-kiosk

**Self-service kiosk.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | SELF-SERVICE TICKETING KIOSK SOFTWARE — Streamline operations & del…. Media: image. Buttons: Get started Watch video |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image left | `standaloneTwoColumnBlock` | SELF-SERVICE TICKETING / Increase guest spend with intuitive self-service options · Get a demo → /get-started/ |
| 4 | 2-col row, image right | `standaloneTwoColumnBlock` | DIGITAL WAIVERS / Speed up the waiver process · Learn more about waivers→/features/digital-waiver-software… |
| 5 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 6 | Global stats | `globalStatsBlock` |  |
| 7 | Customer-story section (7/5): heading, quote card, button, review badges, customer photo | `standaloneTwoColumnBlock` (7/5 + quote + review badges) | “When guests use an SSK, the time from purchase to check-in is halved! |
| 8 | FAQ (3 questions) | `faqBlock` |  |

Page notes:
- Hero button 2 "Watch video" opens a Wistia popover.
- Ends at the FAQ: no closing CTA.

### /features/staff-permissions

**Staff permissions.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | STAFF PERMISSIONS — Save time managing your whole team. Media: image. Buttons: Get started |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image right | `standaloneTwoColumnBlock` | PERMISSION LEVELS / Customize system access · Get a demo → /get-started/ |
| 4 | 2-col row, image left | `standaloneTwoColumnBlock` | MANAGER CODES / Added controls for managers · Learn more about permissions → /get-started/ |
| 5 | 2-col row, image right | `standaloneTwoColumnBlock` | SET UP NEW STAFF / Reduce onboarding admin · Contact us to see more → /get-started/ |
| 6 | 2-col row, image left | `standaloneTwoColumnBlock` | HQ PERMISSIONS / Manage permissions across venues · Find out more about HQ → /features/multi-venue-management |
| 7 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 8 | Global stats | `globalStatsBlock` |  |
| 9 | FAQ (4 questions) | `faqBlock` |  |
| 10 | Closing CTA (heading + text + button) | `ctaBandBlock` | Want to find out more about staff permissions? Talk to us! · btn: Get a demo → /get-started/ |

### /features/stock-and-inventory-control

**Stock and inventory control.** Live sections in order:

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | STOCK AND INVENTORY CONTROL — Sell and manage stock with ease. Media: image. Buttons: Get started |
| 2 | Logo carousel | `logoCarousel` (global) |  |
| 3 | 2-col row, image right | `standaloneTwoColumnBlock` | POINT OF SALE / Sell stock in just a few clicks · Explore point of sale → /features/pos |
| 4 | 2-col row, image left | `standaloneTwoColumnBlock` | STOCK MANAGEMENT / Save time with flexible stock configuration · Discover how they reduced inve → /blog/amaze-world |
| 5 | 2-col row, image right | `standaloneTwoColumnBlock` | YELLOW DOG INTEGRATION / Automated inventory control · Explore Yellow Dog → /partners/yellow-dog |
| 6 | 2-col row, image left | `standaloneTwoColumnBlock` | ONLINE SALES / Sell food, beverage, and merchandise online · Discover mobile F&B ordering→/features/mobile-food-and-bev… |
| 7 | 2-col row, image right | `standaloneTwoColumnBlock` | STOCK TRACKING / Simple reporting and reconciliation · Learn more about reporting→/features/point-of-sale-reports… |
| 8 | Feature industry selector (19 industries) | `featureIndustrySelectorBlock` **NEW** |  |
| 9 | Global stats | `globalStatsBlock` |  |
| 10 | FAQ (3 questions) | `faqBlock` |  |
| 11 | Closing CTA (heading + text + button) | `ctaBandBlock` | Ready to streamline your stock management? · btn: Get a demo → /get-started/ |
