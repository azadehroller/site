# Sanity sections: what to add and what to modify

| | |
|---|---|
| **Purpose** | Say which section (page-builder block) schemas the Sanity studio needs to **add** and which it needs to **modify**, so the live site's sections can be migrated like for like. Sanity section schemas only. Not covered: Astro, document types, the full content model, redirects. |
| **Inputs used** | `docs/ia/sitemap.md` and `docs/ia/page-types.md` (both Approved), `docs/ia/section-inventory.md` (BLK-01 to BLK-31). Studio files read for this document: `studio/src/schemaTypes/index.ts`, every file in `studio/src/schemaTypes/objects/` (field names, types, required flags, options), `objects/columnsBlock.ts` (the block lists), `documents/page.ts` and `documents/post.ts` (the page-builder arrays), and the `sections` field of the other page documents. `astro-app/src/components/blocks` was used only as evidence of what exists. Targeted live fetches on 2026-12-08 (18 pages, one request at a time, generic client, 2 s pause, no forms): see section 6. |
| **Date** | 2026-12-08 |
| **Status** | Draft, Awaiting approval |
| **Scope rule** | Like-for-like migration. Nothing is retired, removed or deprecated, including unused blocks (`rotatingTextBlock`, `blogRawHtmlBlock`) and the two pages earlier marked retire. Numbers (prices, stats) are text fields. Block text fields are not localised for now. |

## Summary

The studio already covers most of the live site's sections. Of the 31 proposed blocks, **18 need no schema change, 2 need a modification, and 11 need new schema types**. In all, that is **16 new object types** and **2 modified objects** (`featuresPricingCard`, `cardSegmentation`). A page-builder detail matters for every addition: page documents only accept four section types at the top level (`columnsBlock`, `standaloneTwoColumnBlock`, `globalStatsBlock`, `divider`, plus `twoColumnSection` on `page`), and all other blocks live **inside** the column arrays of `columnsBlock` (the `regularBlocks` and `globalBlocks` lists in `studio/src/schemaTypes/objects/columnsBlock.ts`). So each new page block is also one line in that list, and each new blog block is one line in the `body` array of `documents/post.ts`. The modifications are small: pricing needs a badge, per-currency price text and a plan comparison matrix, and the card block needs a grid or carousel choice. The biggest additions are the customer story blocks, the launch blocks, the event blocks, a generated collection block, and region-aware booking. Existing schemas also lean heavily on style fields (themes, heading types, spacing); under the like-for-like rule they stay, and new schemas follow the constrained pattern in section 4.

---

## 1. How sections are assembled today (evidence)

| Item | What exists | Source |
|---|---|---|
| Top-level `sections` array on page documents | `columnsBlock`, `standaloneTwoColumnBlock`, `globalStatsBlock`, `divider`. `page` also allows `twoColumnSection` and a post reference. `productPage` lists the first four. Same four on `homepage`, `landingPage`, `pricingPage`, `getStartedPage`, `feature`, `industry`, `solution`, `partner`, `competitor` | `documents/page.ts` and the other `documents/*.ts` files (the `sections` field) |
| Blocks available inside columns | `regularBlocks`: headingComposition, textBlock, rotatingTextBlock, advancedImage, image (simple), imageVideoModal, buttonStack, button, statsSet, quoteBlock, featuresStackedContent, featuresDetail, trustedPartner, industrySelector, resultsList, faqs, comparisonTable, featuresHorizontalSlider, featuresPricingCard, cardSegmentation, widgetUserReviewCard, hubspotFormReference, industrySelectorGlobal, testimonialSlider. `globalBlocks`: logoSetReference, widgetStatsReference, widgetUserReviewsReference, testimonialCarouselReference, featuresSelectorGlobalReference, industrySelectorGlobalReference, statsSetStackedGlobalReference | `objects/columnsBlock.ts` lines 33 to 87 |
| Blog `body` array | blogTextBlock, blogVideoBlock, blogImageBlock, blogTableBlock, blogTableData, blogFAQBlock, blogQuoteBlock, blogRawHtmlBlock | `documents/post.ts` |
| Registration | All object types are imported and listed in `schemaTypes` | `schemaTypes/index.ts` |

Consequences used below: a "hero", a "CTA banner" and a "section intro" are not separate schemas today; they are compositions of `headingComposition`, `buttonStack`, `advancedImage` and friends inside a `columnsBlock`. The inventory proposed them as blocks (BLK-01, 02, 16); for Sanity they stay as compositions, which is why most verdicts are KEEP AS IS.

---

## 2. Verdict per block

Legend: **KEEP AS IS** = existing schema covers the live section. **MODIFY** = existing schema needs a field change (section 3). **ADD** = new object type needed (section 4 of this list, in section 5 below). X-nn items are cross-cutting rules (section 4).

| BLK | Block | Verdict | Existing Sanity object | One-line reason |
|---|---|---|---|---|
| BLK-01 | Hero | ADD (two companions) | `headingComposition` + `buttonStack` + `advancedImage` inside `columnsBlock`; no hero object | Base composition stays. Two live hero types have no counterpart: `video-hero` (ADD-01) and the region phone button in `interactive-hero` (ADD-02). |
| BLK-02 | Section intro | KEEP AS IS | `headingComposition` | Fields cover eyebrow, title, text, alignment and level. |
| BLK-03 | Rich text | KEEP AS IS | `textBlock`, `richTextBlock` | Both exist; `richTextBlock` only inside `twoColumnSection`. |
| BLK-04 | Feature content | KEEP AS IS | `featuresStackedContent` | Items have title, text, image, position, stats, quote, CTA. Values list (`feature-block-list`) fits an item. `features-unfold` not verified (Q-04). |
| BLK-05 | Feature slider | KEEP AS IS | `featuresHorizontalSlider` | Slides with title, content, image, link exist. |
| BLK-06 | Feature detail | KEEP AS IS | `featuresDetail` | Eyebrow, title, text, feature list exist. |
| BLK-07 | Card grid | MODIFY | `cardSegmentation` | Add a `layout` choice (grid or carousel) for the `carousel-cards` sections. See M-01. |
| BLK-08 | Logo wall | KEEP AS IS | `logoSet` (inline), `logoSetReference` (global) | Region logo arrays (AMER, APAC, EMEA, UK) and a global reference exist. |
| BLK-09 | Social proof | KEEP AS IS | `widgetUserReviewCard`, `widgetUserReviewsReference`, `trustedPartner` | Badges with image, alt, link exist; trusted partner exists. |
| BLK-10 | Stats | KEEP AS IS | `statsSet`, `globalStatsBlock`, `widgetStatsReference`, `statsSetStackedGlobalReference` | Items hold tag, number (text) and text. Text accepts basic HTML including links, which covers the `metric-cards` "Learn more" links (verified on `/partners/qubicaamf`). |
| BLK-11 | Quote | KEEP AS IS | `quoteBlock` | Quote, author, title, story link, avatar or logo, theme exist. |
| BLK-12 | Testimonial slider | KEEP AS IS | `testimonialSlider`, `testimonialCarouselReference` | Slides with content, logo, link, button text exist. No author field: see Q-05. |
| BLK-13 | Results list | KEEP AS IS | `resultsList` | Items with icon, title, content, link exist. Also fits `icons-list` (verified on `/features/channel-management`: title, description, "Learn more" link). |
| BLK-14 | Comparison table | KEEP AS IS | `comparisonTable` | Columns with a competitor flag and items exist. |
| BLK-15 | FAQ | KEEP AS IS | `faqs`, `blogFAQBlock` | Page and post variants both exist. |
| BLK-16 | CTA banner | KEEP AS IS | `headingComposition` + `buttonStack` | Composition inside a column. |
| BLK-17 | Form | ADD | `hubspotFormReference`; modal trigger in `buttonStack` (`modalTrigger`, `formId`) | Inline form and modal exist. Region-based booking (`region-based-calenldy`) has no schema: ADD-03. |
| BLK-18 | Media | KEEP AS IS | `advancedImage`, `imageVideoModal`, `media` | `media-frame` (verified: play button with a Wistia video ID and a modal) matches `imageVideoModal`. |
| BLK-19 | Carousel or gallery | ADD | none for pages; `blogImageBlock` is a single image | ADD-04 for the page carousel. The blog gallery is Q-06. |
| BLK-20 | Industry selector | KEEP AS IS | `industrySelector`, `industrySelectorGlobal`, `industrySelectorGlobalReference` | Exists in inline and global forms. |
| BLK-21 | Pricing plans | MODIFY (+ one new object) | `featuresPricingCard` | Missing badge, price text per currency and plan comparison matrix. M-02 and ADD-05. |
| BLK-22 | Collection | ADD | `featuresSelectorGlobalReference` (features only) | No generic generated list: ADD-06. |
| BLK-23 | Customer story content | ADD (two objects) | none | ADD-07 and ADD-08. |
| BLK-24 | Launch showcase | ADD (two objects) | none | ADD-09 and ADD-10. |
| BLK-25 | Event details | ADD (two objects) | none | ADD-11 and ADD-12. |
| BLK-26 | Period timeline | ADD | none | ADD-13. |
| BLK-27 | Tabs | ADD | none | ADD-14. |
| BLK-28 | Jobs | ADD | none | ADD-15. |
| BLK-29 | Key takeaways | ADD | none | ADD-16 (blog body). |
| BLK-30 | Post body | KEEP AS IS | the eight post block types | Text, video, image, table, table data, FAQ, quote, raw HTML all exist. |
| BLK-31 | Divider | KEEP AS IS | `divider` | Exists. |

**Counts.** KEEP AS IS 18 (BLK-02, 03, 04, 05, 06, 08, 09, 10, 11, 12, 13, 14, 15, 16, 18, 20, 30, 31), MODIFY 2 (BLK-07, 21), ADD 11 (BLK-01, 17, 19, 22 to 29). Schema changes: **16 new object types** (ADD-01 to ADD-16), **2 modified objects** (`cardSegmentation`, `featuresPricingCard`), and **registration edits** (R-01 to R-03, section 3).

### Existing section schemas with no block of their own

All are **kept**. They are listed so nothing is dropped.

| Schema | Where it sits today | Note |
|---|---|---|
| `rotatingTextBlock` | `regularBlocks` | No live module found in the crawl (inventory 8.3). Kept. |
| `image` (built-in, "Image (Simple)") | `regularBlocks` | Kept. |
| `button` | `regularBlocks` | Single button. Kept. |
| `columnsBlock`, `twoColumnSection`, `standaloneTwoColumnBlock` | page `sections` | Layout containers. Kept. Their future role is the inventory's open Q-02 (later). |
| `richTextBlock`, `media`, `quote`, `stats`, `btn` | inside `twoColumnSection` | Shared two-column parts. Kept. |
| `widgetStatsReference` | `globalBlocks` | Global stats widget. Kept. |
| `blogRawHtmlBlock`, `blogTableBlock` | post `body` | Kept. |
| `announcementBarSettings`, `footerGlobal` and its parts, `seoFields` | not sections | Out of scope here. |

---

## 3. Modifications (MODIFY)

### M-01 `cardSegmentation` (BLK-07)

File: `studio/src/schemaTypes/objects/cardSegmentation.ts`. Existing fields read: `cards` (array of `cardSegmentationItem`: `image` with `alt`, `title`, `content`, `linkLabel`, `link` {`href`, `openInNewTab`, `noFollow`}), `theme` (OnLight, OnDark, GxScore, SMB, Enterprise). `cards` has `Rule.min(3)`.

| Field | Change | Type | Required | Validation | Editor guidance |
|---|---|---|---|---|---|
| `layout` | **Add** | string, radio: `grid` (default), `carousel` | no (initial value `grid`) | `Rule.required()` with `initialValue: 'grid'` so existing documents resolve to grid | "Grid shows all cards at once. Carousel scrolls them sideways. Use the carousel for card sets that are longer than one row." |

Reason: live `carousel-cards` sections (3 pages, including `/`) are a scrolling card row; the schema has no choice. Mark: the sections on `/` have not been fetched, so their card content is **inferred**; the module name is evidence for the layout only.

No change to the minimum of three cards in this document; it may block live two-card sets (Q-05).

### M-02 `featuresPricingCard` (BLK-21)

File: `studio/src/schemaTypes/objects/featuresPricingCard.ts`. Existing fields read, on each card (`pricingCardItem`): `title` (required), `subtitle`, `showDivider`, `featuresHeading`, `features` (items with `text`, `tooltip`), `buttonLabel`, `buttonLink` {`href`, `openInNewTab`, `noFollow`}. On the block: `cards` (min 1), `alignment`, `buttonStyle`.

Live evidence (verified on `/pricing`, 2026-12-08): a currency switcher with five options (USD, AUD, GBP, EUR, CAD); four plans named lite, pro, premium and enterprise, each with a one-line description, an "Includes" list, and a "Get started" button; a "Most Popular" label on pro; then a "Compare plan features" table, with grouped rows (for example "Sales devices", "Booking & capacity management"), a label, a short description and one text value per plan ("2 Devices", "Unlimited Devices", "Single", "Multiple"). The price figures were not present in the fetched HTML (probably rendered by script), so the live price format is **not verified**.

| Field (on `pricingCardItem`) | Change | Type | Required | Validation | Editor guidance |
|---|---|---|---|---|---|
| `badge` | **Add** | string | no | max length 24 | "Short label above the plan name, for example Most Popular. Leave empty for none." |
| `prices` | **Add** | array of objects `pricingCardPrice` | no | at most one entry per currency | "One entry per currency this plan shows. Leave empty for plans priced on request." |
| `prices[].currency` | Add | string, dropdown: `USD`, `AUD`, `GBP`, `EUR`, `CAD` | yes | required | Matches the live currency switcher. |
| `prices[].amount` | Add | **string (text)** | yes | required; no numeric type (user rule) | "Type the price exactly as shown, for example 699 or From 699. Text, not a number." |
| `prices[].period` | Add | string | no | max length 24 | "For example per month. Leave empty if not needed." |
| `prices[].note` | Add | string | no | max length 80 | "Short note under the price, for example billed annually." |

| Field (on `featuresPricingCard`) | Change | Type | Required | Validation | Editor guidance |
|---|---|---|---|---|---|
| `defaultCurrency` | **Add** | string, dropdown with the same five values | no | must exist in at least one card's `prices` | "The currency shown first. Region logic is not part of this schema." |
| `featureMatrix` | **Add** | object of the new type `planFeatureMatrix` (ADD-05) | no | none | "Optional comparison table under the plans." |

Nothing is removed: `alignment`, `buttonStyle` and all existing card fields stay.

### Registration edits (not field changes)

| ID | File | Change |
|---|---|---|
| R-01 | `studio/src/schemaTypes/index.ts` | Import and register the 16 new object types. |
| R-02 | `studio/src/schemaTypes/objects/columnsBlock.ts` | Add the new **page** block types to the `regularBlocks` list (ADD-01 to ADD-15, but not ADD-16 and not ADD-05, which is a field type). Each entry needs a `title` and an `icon`, following the file's convention (emoji-prefixed titles). |
| R-03 | `studio/src/schemaTypes/documents/post.ts` | Add `blogKeyTakeaways` (ADD-16) to the `body` array. Touching a document file is the minimum needed to make a section usable and is flagged for approval (Q-07). |

Page types will later restrict which blocks each document allows (user answer Q-01). That per-page-type matrix is **not** built here.

---

## 4. Cross-cutting rules (defined once)

| ID | Rule | Applies to | Detail |
|---|---|---|---|
| X-01 | **Shared heading.** New blocks that need a heading use a field `heading` of type `headingComposition`, exactly as `faqs` and `industrySelector` already do. | All ADDs with a heading | Gives eyebrow, title, text, alignment, theme and heading level in one place, without new heading fields. |
| X-02 | **Alt text.** Every new image field has a sibling `alt` string, **required** (as an error) unless the image is decorative, in which case the editor ticks `decorative` and `alt` is hidden. Existing schemas with an optional alt (`cardSegmentation`, `featuresHorizontalSlider`, `featuresStackedContent`, `quoteBlock`, `resultsList`, `testimonialSlider`, `widgetUserReviewCard`, `quote`, `blogImageBlock`, `blogQuoteBlock`) are **not changed now**; the like-for-like migration would otherwise fail validation on existing content. A later pass can raise them to a warning. | New image fields | Evidence: `advancedImage.ts`, `imageVideoModal.ts`, `logoSet.ts` and `media.ts` already require alt (`Rule.required()`; advancedImage uses a warning). |
| X-03 | **Buttons.** New blocks use the existing `btn` object (label, link with `urlType`, `href`, `contentReference`, `openInNewTab`, `noFollow`, optional icon) for CTAs, not new link shapes. Link label is required. | All ADDs with a CTA | `btn.ts`. |
| X-04 | **Variants.** A variant is a string field named `variant`, with `options.list` of titled values, `layout: 'radio'` (or `dropdown` over four options), and an `initialValue`. Never free text, colours or pixel values. | All ADDs with variants | Matches the existing pattern (for example `quoteBlock.imageType`, `cardSegmentation.theme`). |
| X-05 | **Theme.** If a block has a background-dependent look, it uses the existing `theme` values: `dark` (shown as "OnLight") and `light` (shown as "OnDark"). No new theme values. | ADDs with a theme | `statsSet.ts`, `faqs.ts`, `logoSet.ts`. |
| X-06 | **Numbers and prices are text.** Figures, prices, dates and times are `string` fields. | All ADDs and M-02 | User rule. |
| X-07 | **Regions.** Region choices use the codes already in the studio: `AMER`, `EMEA`, `APAC`, `UK`. | ADD-02, ADD-03 | `logoSet.ts` (regional logo arrays) and `headingComposition.ts` (`targetRegions`, which also lists country codes). |
| X-08 | **Lists have limits.** Arrays have `min` and `max` set; empty required lists are errors. | All ADDs | Prevents empty or oversized sections. |
| X-09 | **No localisation fields.** No per-language fields on block text (user rule). | All | The existing `globalStats` en/de fields stay. |
| X-10 | **Previews.** Each new object has a `preview` with a title and a subtitle (as the existing ones do) and an icon in `columnsBlock.ts`. | All ADDs | Editors need to tell blocks apart in long pages. |
| X-11 | **Optional internal label.** Blocks that editors repeat on a page may carry an optional `label` string used only for the preview (as `blogTextBlock` and `rotatingTextBlock` do). | Optional | Not a styling field. |

---

## 5. New object types (ADD)

Type names are lowerCamel, like the existing ones. All fields follow X-01 to X-11; "Req" means required.

### ADD-01 `videoHero` (BLK-01)

Used by: PT-13 (customer stories), PT-10 (`/partners/qubicaamf`). Live: `video-hero` (3 pages). Verified on `/partners/qubicaamf`: heading, supporting text, "Get started" button, "Watch the video" control, a replay control, a video, and a focal point (CSS custom properties for x and y).

| Field | Type | Req | Validation | Editor guidance |
|---|---|---|---|---|
| `heading` | `headingComposition` | yes | | The hero heading. The page title belongs here (one H1 per page). |
| `buttons` | array of `btn` | no | max 2 | Primary and secondary action. |
| `videoId` | string | yes | | The video ID from the video platform (same format as `imageVideoModal.videoId`). |
| `posterImage` | image | yes | | Shown before playback and on slow connections. |
| `posterAlt` | string | yes | | Describe the image (X-02). |
| `focalPoint` | object {`x`, `y` as string percentages} | no | 0 to 100 | Which part of the video stays in view on small screens. |
| `showWatchButton` | boolean | no | initial true | Shows a "Watch the video" button that opens the full video in a modal. |
| `theme` | string, X-05 | yes | | Text colour on the video. |

### ADD-02 `regionalPhoneButton` (BLK-01)

Used by: PT-16 (`/2026-pulse-report`, `/2027-benchmark-report`). Live: `interactive-hero` (2 pages). Verified: the module's script contains a phone number per region (UK, Australia, US), detects the visitor's region, and writes the number into a floating call button and inline links. Phone numbers are hard-coded in the script. The rest of the `interactive-hero` markup (heading, form, image) was not inspected; heading, buttons, image and form use the existing blocks in the same column or section.

| Field | Type | Req | Validation | Editor guidance |
|---|---|---|---|---|
| `label` | string | yes | | Button text, for example "Call us". |
| `numbers` | array of objects | yes | min 1, one per region | One entry per region. |
| `numbers[].region` | string, dropdown `AMER`, `EMEA`, `APAC`, `UK` | yes | unique | X-07. The live script uses UK, AU and US; mapping to these codes is **inferred** (Q-03). |
| `numbers[].phone` | string | yes | | The number as shown, with country code. |
| `numbers[].callHref` | string | no | | Call link value; derived from the phone number if empty. |
| `defaultRegion` | string, same values | yes | initial `AMER` | Used when the region is unknown. The live script defaults to the US. |
| `floating` | boolean | no | initial true | Pins the button to the screen corner. |

### ADD-03 `regionBookingEmbed` (BLK-17)

Used by: PT-02 (`/get-started`, `/get-started-2023`, `/get-started-ab`, `/fr/commencer`), PT-16 (`/loyalty-matters`). Live: `region-based-calenldy` (5 pages) and `calendly-by-region` (1). Verified: `/get-started` contains a hidden `calendly-wrapper` block holding a testimonial and a logo wall, shown when a scheduling slot applies. Not verified: the scheduling embed itself (the crawl found cal.com and Calendly links). Fields are **inferred**.

| Field | Type | Req | Validation | Editor guidance |
|---|---|---|---|---|
| `heading` | `headingComposition` | no | | Text above the scheduler. |
| `schedulers` | array of objects | yes | min 1, one per region | One booking link per region. |
| `schedulers[].region` | string, dropdown `AMER`, `EMEA`, `APAC`, `UK` | yes | unique | X-07. |
| `schedulers[].bookingUrl` | url | yes | https only | The scheduling page for that region. |
| `schedulers[].label` | string | no | | Shown if a visitor can switch region. |
| `defaultRegion` | string | yes | | Fallback region. |

### ADD-04 `imageCarousel` (BLK-19)

Used by: PT-13, PT-17, PT-18, PT-23. Live: `image-carousel` (8 pages), `showcase-carousel` (1).

| Field | Type | Req | Validation | Editor guidance |
|---|---|---|---|---|
| `heading` | `headingComposition` | no | | Optional heading. |
| `variant` | string, radio: `standard` (default), `showcase` | yes | | Showcase shows larger images with captions. |
| `slides` | array of objects | yes | min 2, max 12 | |
| `slides[].image` | image | yes | | |
| `slides[].alt` | string | yes | X-02 | |
| `slides[].caption` | string | no | max 140 | Shown on the showcase variant. |
| `autoplay` | boolean | no | initial false | Autoplay is off by default for accessibility. |

### ADD-05 `planFeatureMatrix` (BLK-21; used as the `featureMatrix` field in M-02)

Used by: PT-02 (`/pricing`). Live evidence in M-02.

| Field | Type | Req | Validation | Editor guidance |
|---|---|---|---|---|
| `heading` | string | no | | For example "Compare plan features". |
| `groups` | array of objects | yes | min 1 | Row groups, for example "Booking & capacity management". |
| `groups[].title` | string | yes | | |
| `groups[].rows` | array of objects | yes | min 1 | |
| `groups[].rows[].label` | string | yes | | Feature name. |
| `groups[].rows[].description` | text | no | max 240 | One-line explanation. |
| `groups[].rows[].values` | array of strings | yes | length equals the number of plan cards | One text value per plan, in plan order, for example "2 Devices", "Unlimited". Empty string means not included. Text, not numbers. |
| `groups[].rows[].link` | `btn` | no | | Optional "Learn more" link. |

### ADD-06 `collectionSection` (BLK-22)

Used by: PT-03, 05, 15, 22, 28, 30, 31 (generated grids and lists). Live: `blog-group-cards` (4), `product-launch-card` lists, feature and launch index grids.

| Field | Type | Req | Validation | Editor guidance |
|---|---|---|---|---|
| `heading` | `headingComposition` | no | | |
| `source` | string, radio: `features`, `industries`, `solutions`, `competitors`, `partners`, `launches`, `posts` | yes | | What the list shows. Customer stories are added when that document type exists (Q-08). |
| `maxItems` | number | no | 1 to 24, initial 12 | |
| `pinned` | array of references | no | allowed types limited to the chosen source (`feature`, `industry`, `solution`, `competitor`, `partner`, `productPage`, `post`) | Shown first, in this order. |
| `filterTag` | reference to `blogTopic` | no | only when source is `posts` | Limits posts to one topic. |
| `layout` | string, radio: `grid` (default), `list` | yes | | |
| `showFilter` | boolean | no | only for `posts` | Shows the topic filter. |

Notes: items are read from the referenced document types, so the type list is limited to those that exist today. Curated groups with an anchor menu (`blog-group-menu`, `blog-group-cards`) use `cardSegmentation` for the cards, so no extra object is needed (cards have image, title, content, link).

### ADD-07 `storySummary` (BLK-23)

Used by: PT-13 (2 pages), `/2026-wwa` (event page, PT-18). Live: `interactive-summary` (6 pages). Verified on `/customers/stories/area-51`: a "Summary" label, a summary paragraph, headline figures as text ("15,000 guests in two weeks", "136 party bookings before opening day"), and a short list of facts about the customer.

| Field | Type | Req | Validation | Editor guidance |
|---|---|---|---|---|
| `label` | string | no | initial "Summary" | Small label above. |
| `summary` | text | yes | max 600 | The overview paragraph. |
| `highlights` | array of objects {`figure` string, `text` string} | no | max 6 | Headline results. Text, not numbers. |
| `facts` | array of objects {`label` string, `value` string} | no | max 8 | Customer facts, for example number of venues. |
| `logo` | image + `logoAlt` | no | alt required if logo set | Customer logo. |

### ADD-08 `storySection` (BLK-23)

> **Replaced 2026-12-25.** `storySection` was never used and has been removed. The story text is now the Story Article block (`storyArticleBlock`); see [customer-stories.md](customer-stories.md). The proposal below is kept for the record.

Used by: PT-13. Live: `case-study` (2 pages). Verified: a section label ("The problem"), a heading ("The Challenge for Area 51"), paragraphs, and a pull quote with a person's name and role.

| Field | Type | Req | Validation | Editor guidance |
|---|---|---|---|---|
| `label` | string | no | | For example "The problem", "The solution", "The result". |
| `heading` | string | yes | | |
| `body` | array of portable text | yes | headings H3, lists, links; no styling | The narrative. |
| `quote` | object {`quoteText` text, `quoterName` string, `quoterPosition` string} | no | | Pull quote. Reuses the shape of the existing `quote` object. |
| `image` | image + `alt` | no | alt required if set | |

Editors add several `storySection` blocks in order. Whether this is a block or fields on a story document is the inventory's open Q-04 (later); this schema works either way.

### ADD-09 `featureIntroduction` (BLK-24)

Used by: PT-14 (3 launch pages). Live: `feature-introduction` (3 pages, 12 instances). Verified on `/product-launch/may-2026`: an eyebrow ("Capture every guest opportunity"), a feature name ("Guest Experience Agent"), a tag ("Visitor growth"), descriptive paragraphs and images.

| Field | Type | Req | Validation | Editor guidance |
|---|---|---|---|---|
| `eyebrow` | string | no | | Theme line above the name. |
| `featureName` | string | yes | | |
| `tag` | string | no | max 24 | Short category tag. |
| `body` | array of portable text | yes | | The description. |
| `images` | array of objects {`image`, `alt`} | no | max 3 | Alt required (X-02). |
| `link` | `btn` | no | | Link to the feature page. |
| `featureRef` | reference to `feature` | no | | Optional: link the feature page by reference rather than a typed URL. |

### ADD-10 `launchCard` (BLK-24)

Used by: PT-15 (`/product-launch`), PT-04 (`/features/capital` disclaimer). Live: `plc-card` (verified on two pages): on `/product-launch` it holds an eyebrow ("November 2026"), a title, text, a short list of named features with one line each, an image and a link; on `/features/capital` the same card carries a regulatory notice ("Important information", with text per country). The card therefore doubles as a notice card.

| Field | Type | Req | Validation | Editor guidance |
|---|---|---|---|---|
| `variant` | string, radio: `launch` (default), `notice` | yes | | Notice shows no image or feature list. |
| `eyebrow` | string | no | | For example the launch month. |
| `title` | string | yes | | |
| `text` | array of portable text | no | | |
| `features` | array of objects {`title`, `text`} | no | max 6; launch variant only | |
| `image` | image + `alt` | no | alt required if set | |
| `cta` | `btn` | no | | |

### ADD-11 `eventProgramme` (BLK-25)

Used by: PT-18 (3 pages with `events-booth-programming`: `/events/iaapaexpo2024`, `/events/iaapafecsummit2025`, `/iaapaexpo2025`). Verified on `/events/iaapaexpo2024`: days with a date label ("Day 1 Monday November 18") and timed items ("5:00 PM F&B Operators Reception").

| Field | Type | Req | Validation | Editor guidance |
|---|---|---|---|---|
| `heading` | `headingComposition` | no | | |
| `days` | array of objects | yes | min 1 | |
| `days[].label` | string | yes | | For example "Day 1". |
| `days[].date` | string | yes | | Text, as displayed, for example "Monday November 18". |
| `days[].items` | array of objects {`time` string, `title` string, `description` text opt} | yes | min 1 | Time is text. |

### ADD-12 `speakerList` (BLK-25)

Used by: PT-18 (`/from-airport-bowl-to-mega-city-webinar`, `/fr/webinar-bowling-first-nikito-multi-activites`). Live: `hosts-section` (2 pages). Verified: heading "Your speakers", each with name, role and company, and a photo (4 images for 4 speakers).

| Field | Type | Req | Validation | Editor guidance |
|---|---|---|---|---|
| `heading` | string | yes | initial "Your speakers" | |
| `speakers` | array of objects | yes | min 1, max 12 | |
| `speakers[].name` | string | yes | | |
| `speakers[].role` | string | yes | | Role and company. |
| `speakers[].photo` | image | no | | |
| `speakers[].alt` | string | yes if photo set | X-02 | |

### ADD-13 `periodTimeline` (BLK-26)

Used by: PT-17 (3 pages). Live: `monthly-features` (1 page, verified on `/2025-roll-up-year-in-review`: month headings, each with a feature title and image), `confetti-section` and `information-card` (verified as present; their content was not inspected, so those parts are **not verified**). The 2023 and 2024 pages were not fetched.

| Field | Type | Req | Validation | Editor guidance |
|---|---|---|---|---|
| `heading` | `headingComposition` | no | | |
| `periods` | array of objects | yes | min 1 | One per month or quarter. |
| `periods[].label` | string | yes | | For example "January". |
| `periods[].items` | array of objects {`title`, `text` opt, `image`, `alt`} | yes | min 1 | Alt required. |
| `celebration` | boolean | no | initial false | Adds the confetti effect. It must respect the visitor's reduced-motion setting. |

### ADD-14 `tabsSection` (BLK-27)

Used by: PT-10 (`/partners/qubicaamf`), PT-23 (`/people-and-culture/careers-jobs`). Live: `tabs` (2 pages). Verified on the careers page: tabs labelled "Our mission", "Our values", "Work with us", each with a heading, text and images (6 images).

| Field | Type | Req | Validation | Editor guidance |
|---|---|---|---|---|
| `heading` | `headingComposition` | no | | |
| `tabs` | array of objects | yes | min 2, max 6 | |
| `tabs[].label` | string | yes | max 28 | Tab name. |
| `tabs[].title` | string | no | | Heading inside the tab. |
| `tabs[].body` | array of portable text | yes | | |
| `tabs[].image` | image | no | | |
| `tabs[].alt` | string | yes if image set | X-02 | |
| `tabs[].cta` | `btn` | no | | |

### ADD-15 `openJobs` (BLK-28)

Used by: PT-23 (careers). Live: `open-jobs` (1 page). Verified: the module is an embedded jobs widget configured by attributes: a board token ("roller"), a job limit (6), a label for the "all" filter, group labels and a group order (sales, product, gtm, engineering, corporate). The external job board vendor is not named in the page and is **not verified**. The `location` module (office list) was not inspected.

| Field | Type | Req | Validation | Editor guidance |
|---|---|---|---|---|
| `heading` | `headingComposition` | no | | "Open positions" and intro text. |
| `boardToken` | string | yes | | The job board identifier (engineering sets it; editors leave it). |
| `maxJobs` | number | no | 1 to 20, initial 6 | |
| `allFilterLabel` | string | no | initial "All" | |
| `groupOrder` | array of strings | no | | Order of job groups. |
| `groupLabels` | array of objects {`group` string, `label` string} | no | | Display names for groups. |
| `viewAllLink` | `btn` | no | | "See all open positions". |

### ADD-16 `blogKeyTakeaways` (BLK-29)

Used by: PT-20 (777 pages carry the live `key-takeaways` module). Added to the blog `body` array (R-03).

| Field | Type | Req | Validation | Editor guidance |
|---|---|---|---|---|
| `title` | string | no | initial "Key takeaways" | |
| `items` | array of strings | yes | min 2, max 6; each max 200 | One takeaway per line. |

Not verified: whether the live takeaways are plain text or contain links.

---

## 6. Evidence from targeted fetches (2026-12-08)

Method: `robots.txt` was already checked in the crawl and no disallowed path was fetched; one request at a time, 2 second pause, generic client (`Mozilla/5.0 (compatible; site-audit/1.0)`), no forms, no logins. Scratch files in the session scratchpad.

| Page | Fetched for | Result |
|---|---|---|
| `/2027-benchmark-report` | `interactive-hero` | Script with per-region phone numbers and a floating call button. Other markup not inspected. |
| `/pricing` | `card-pricing`, `sections`, empty section | Currency switcher, four plans, badge, comparison matrix. Price text not in the static HTML. The empty section sits between the stats and FAQ sections and carried no text (appears to be a spacer; not verified). |
| `/features/capital`, `/product-launch` | `plc-card` | Launch card and notice card. |
| `/demo`, `/features/pos` | unnamed sections | The empty sections carried no text; they look like spacers or media-only rows (**inferred**). The other 24 pages that carry an unnamed section (crawl CSV) were not fetched. |
| `/product-launch/may-2026` | `feature-introduction`, `features-unfold` | `feature-introduction` verified. `features-unfold` body not found. |
| `/features/channel-management` | `icons-list` | Items with title, description and "Learn more": fits `resultsList`. |
| `/customers/stories/area-51` | `interactive-summary`, `case-study` | Verified. |
| `/events/iaapaexpo2024`, `/from-airport-bowl-to-mega-city-webinar` | `events-booth-programming`, `hosts-section` | Verified. |
| `/people-and-culture/careers-jobs` | `tabs`, `open-jobs` | Verified. |
| `/about-us/values` | `feature-block-list` | Items with title, text, image: fits a `featuresStackedContent` item. |
| `/get-started` | `region-based-calenldy` | Wrapper found; scheduler not visible (**not verified**). |
| `/2025-roll-up-year-in-review` | `monthly-features`, `confetti-section`, `information-card` | `monthly-features` verified; others present only. |
| `/features/ai-assistant` | `media-frame` | Play button with video ID and modal: fits `imageVideoModal`. |
| `/partners/qubicaamf` | `metric-cards`, `stacked-cards`, `video-hero` | Verified. |

Not fetched and therefore **not verified**: `special-metric`, `stats-rows`, `stats-client-based`, `testimonial-carousel` and `testimonial-slider-alt` internals, `features-unfold` content, `icon-cards`, `link-cards`, `carousel-cards` content, `image_slider_gallery` in posts, `location`, `video-reel`, `special-intro`, `Product_features_module`.

---

## Open questions

1. **Q-01 Alt-text raise.** After migration, should existing optional alt fields (X-02 list) be raised to a validation warning? Recommendation: yes, as a warning, later.
2. **Q-02 Registration of new blocks (R-02) in `columnsBlock.ts`.** All new page blocks go into one flat list there, which already has 31 entries. Do you want them grouped by comment section as today? Recommendation: yes, same convention. (The per-page-type allowed list is later.)
3. **Q-03 Region codes.** The live phone script uses UK, Australia and US; the studio uses AMER, EMEA, APAC, UK (and country codes in `headingComposition`). Is mapping to the studio codes acceptable?
4. **Q-04 `features-unfold` (2 launch pages).** The module's content was not found on the fetched page. Which layout does it have? Until verified, it is covered by `featureIntroduction` only as an assumption.
5. **Q-05 `cardSegmentation` minimum of three cards** and `testimonialSlider` having no author field. The live use of two-card sets and of attributed testimonials was not checked. Should the minimum be relaxed and an author field added? Not changed here.
6. **Q-06 Blog gallery (`image_slider_gallery`, 19 posts).** It is not in the `body` array. Migrate it as a `blogRawHtmlBlock` for now, or add a gallery block? Recommendation: raw HTML first, since the content is inside post bodies.
7. **Q-07 `post.ts` edit (R-03).** It is a document file. Is it acceptable to touch it only for the body array? Alternative: put `blogKeyTakeaways` in the same file as the other blog blocks and register it there, still needing the array entry.
8. **Q-08 Customer stories in `collectionSection`.** A `stories` source needs a document type, which is out of scope now. Add the variant when that type exists?
9. **Q-09 Unfetched modules** (section 6 list). Should I fetch the missing pages before these schemas are built? Recommendation: yes, `features-unfold`, `special-metric`, `location`, `icon-cards` and `link-cards`.
10. **Q-10 Existing style fields.** The existing schemas carry many style options (themes, heading levels, spacing, `customBackgroundColor` in `columnsBlock`). The IA principle is to constrain editors. Not touched here under like-for-like. Review when pages are built?
11. Carried forward and **not answered, left open**: section-inventory Q-02 (layout containers), Q-03 (fold `featuresDetail` into feature content), Q-04 (story as block or fields). Also earlier sitemap and page-types questions.

## Assumptions

- **A-01** The scope is like-for-like migration. Nothing is retired, removed or deprecated, including `/circustrix/blog`, `/cross-site-tracking`, `rotatingTextBlock` and `blogRawHtmlBlock`. This supersedes the earlier "retire" dispositions in `sitemap.md` for the purpose of this document. `sitemap.md` was **not** edited.
- **A-02** Numbers (prices, stats, times, dates) are text fields. Block text fields are not localised.
- **A-03** Astro, document types, the full content model and redirects are out of scope. Where an addition touches a document file (`post.ts`), it is the minimum needed and is flagged (Q-07).
- **A-04** Field names for new objects are proposals. Names and types for existing schemas come from the files read; where a validation detail was not read, it is not stated.
- **A-05** Live evidence is limited to the pages listed in section 6. Fields marked inferred come from module names or partial markup.
- **A-06** Each new block's `heading` uses `headingComposition` (X-01), and CTAs use `btn` (X-03); the existing blocks that use other shapes (`buttonStack`, inline link objects) are not changed.
- **A-07** The per-page-type allowed-block matrix is later work (user answer to inventory Q-01) and is not built here.
- **A-08** `/loyalty-matters` stays noindex and absent from the XML sitemap (earlier user decision); it affects no schema here.
- **A-09** Block counts follow `section-inventory.md`, where the BLK numbering and the 31-block set were proposed and not yet approved. The numbers here (18 keep, 2 modify, 11 add) replace the inventory's reuse and extend and new split, which counted components rather than schema changes.
