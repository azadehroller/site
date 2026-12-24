# Industries pages: component inventory and build plan

- **Purpose:** list every section of the live Industries index, the 21 individual industry pages and the 7 industry x product pages, map each to a block we already have or one we still have to build, and give the design-engineer, designer, code-reviewer and ia-architect their work in order.
- **Inputs used:** live HTML of the 29 pages under https://www.roller.software/industries (fetched 2026-12-20, one request each at 1.5 second intervals, `robots.txt` read first; section order, markup classes and inline page CSS read, nothing executed or played), one extra fetch of https://www.roller.software/features/capacity-management to compare the industry picker, `docs/ia/crawl-inventory.csv` and `.md`, `sitemap.md` (SM-05, SM-06, Q-04, EX-05, EX-06), `page-types.md` (PT-05 to PT-07), `sanity-documents.md` (FU-10), `features-pages.md` (method and decisions), the studio schemas (`documents/industry.ts`, `industriesLandingPage.ts`, `objects/*`), the Astro blocks under `astro-app/src/components` and the routes and queries under `astro-app/src/pages/industries` and `astro-app/src/sanity/queries/industries.ts`. A read-only GROQ query of the published Sanity dataset listed the `industry`, `featureIndustryList`, `logoSetGlobal`, `reviewBadgesGlobal`, `globalStats` and `testimonialCarousel` documents. No code, no Sanity data and no git state was changed.
- **Date:** 2026-12-20
- **Status:** In build. I0 and I1 done and reviewed; I2 built as Sanity drafts (2026-12-21) and reviewed; shared-block fixes committed (a3be4c2); I3 built as Sanity drafts (2026-12-22, record in section 9) and reviewed (approve with changes, changes applied); I3 shared-block fixes and the four review items done and committed. I4 built as Sanity drafts (2026-12-23, record in section 9) with E3 (one-column image and boxed card) and two raised label limits, code committed (bd9c146); I4 reviewed (approve with changes, changes applied, validation fixes committed). I5 built as Sanity drafts (2026-12-23, record in section 9), shared-block gaps fixed and the seven drafts matched to live (2026-12-23), code uncommitted; I5 reviewed (approve with changes, changes applied). I5 and I5b committed. I6 (index) built as Sanity drafts (2026-12-24, record in section 9), code committed. I7 (FEC guides page, last batch) built as Sanity drafts (2026-12-24, record in section 9) and reviewed (approve with changes, changes applied); form option for the closing section approved, built and added to the drafts (2026-12-24); form code reviewed (approved 2026-12-24) and committed. Industry pages, form and carousel published 2026-12-24. Next: deploy the hosted Studio, check the form on the deployed page. Follow-up: light-theme form placeholders and field lines (#9dbffb on white, about 1.9:1) fail contrast, as on live. All recommendations in sections 10b and 11 accepted by the user on 2026-12-21.
- **Rules applied:** like-for-like (same sections, order, copy, visuals, as live). Match live; partners are out of scope; URLs have no trailing slash; /fr and /de are localised later; all live slugs are kept. Old blocks (`columnsBlock`, `featuresStackedContent`, `resultsList`, `quote`, `comparisonTable`, `industrySelector` and the other legacy blocks) are not used and not touched. Drafts only when building; nothing published or committed without your go-ahead.

## 1. Answer: what we still have to build

Twenty of the 21 industry pages are one template, and every one of their sections except one (the benefits section) is made of blocks we already have or can extend a little. The 7 sub-pages reuse the same sections. The index and the FEC guides page are one-offs.

| | Count | What |
|---|---|---|
| Pages to build as drafts | **29** | 1 index, 21 industry pages (20 on one template, 1 guides hub), 7 industry x product pages |
| Existing blocks reused as they are | 4 | `logoCarousel`, `globalStatsBlock`, `ctaBandBlock`, `reviewBadges` (plus `testimonialCarouselReference` on the guides page, to verify) |
| Existing blocks that need an extension | **7 blocks, 9 changes** | `standaloneTwoColumnBlock` (2, one optional), `standaloneOneColumnBlock` (1), `faqBlock` (1), `comparisonListBlock` (1), `featureSliderBlock` (1), `featureIndustrySelectorBlock` (2), `cardGridBlock` (1). Section 4.2 |
| New blocks | **2** | `benefitListBlock` (28 sections on 27 pages, and about 53 pages site-wide use the live results-list), `guideGroupsBlock` (guides page; the same live module is on 3 other pages) |
| New global documents | 3 | Two `featureIndustryList` documents (index industries, feature links) and one second Testimonial Carousel (guides page). No new document type |
| New `industry` documents | 10 | 3 pages (`laser-tag-software`, `pickleball-software`, `family-entertainment-centers`) and the 7 sub-pages. The 18 existing published documents are empty; `trampoline-parks-software` holds 11 legacy sections |
| Document type changes | 2 | `industry` and `industriesLandingPage` need new allowed sections (section 6) |
| Route and query changes | 2 | One catch-all route so `/industries/<industry>/<product>` renders; the industry query and types need a projection for each new block (section 5) |

Of the 2 new blocks, `benefitListBlock` is the only real repeat inside this scope. `guideGroupsBlock` is used by one page here and is gated on decision D4 (the FEC guides page may merge or redirect later).

Section counts across the 29 pages:

- 29 heroes: 16 with the keyword in an eyebrow-style H1 and the sales line in an H2, 11 with the sales line as the H1 and a separate eyebrow, 1 guides hero with no eyebrow, 1 index hero with no H1.
- 28 logo carousels (the same 23 logos everywhere; the guides page has none).
- 23 proof sections with review badges: 19 two-card story strips, 1 single case study (zoos), 3 sub-page customer stories. Plus the index quote (1) and the guides story slider (1).
- 28 benefit sections (20 on industry pages, 8 on sub-pages): 26 on the results-list module and 2 on legacy markup (museums, trampoline).
- 20 comparison sections.
- 54 content rows: 37 on industry pages, 4 on the index, 13 on sub-pages.
- 20 feature pickers ("Explore all of ROLLER's features") and 1 industry picker (index).
- 3 image sliders (sub-pages), 4 global stats sections (sub-pages).
- 24 FAQs with 134 questions (20 industry pages 105, 4 sub-pages 29).
- 25 closing CTA bands (20 industry pages, 4 sub-pages, index), 3 closing text blocks (sub-pages), 1 navy promo band and 1 form (guides page).
- One-offs: QubicaAMF promo (bowling), index quote plus logo wall, guides filter tabs.

## 2. Scope and URLs

**In scope here:** the index, all 21 industry pages and the 7 industry x product pages. **Decision (recommended yes): the sub-pages are in scope as the last block of work, using the same method.** They share every section type with the industry pages, and the one thing that is different (the route, section 5) has to be solved for them anyway. Per the earlier IA decision (`sanity-documents.md`, PT-07, dropped `industryProductPage`) they are `industry` documents whose slug holds two segments (`<industry>/<product>`).

**Not built (301 on live, redirect-plan items):** `/industries/amusement-parks-software`, `/industries/mini-golf%20`, `/industries/playcenter-software`, `/industries/trampoline-parks`, `/industries/wake-parks-management-software`. Their targets are the pages below.

**Sitemap points that apply** (`sitemap.md`): Q-04 keeps `/industries/family-entertainment-center-software` as the primary FEC page (parent of two sub-pages) and `/industries/family-entertainment-centers` stays live as a guides page, a later merge or redirect candidate (EX-06). EX-05: `/industries/playcenter-software/online-ticketing-system` and `/industries/wake-parks-management-software/ticketing-system` keep their URLs although their parents 301; the breadcrumb shows the surviving parent (`playground-software`, `wake-and-aqua-parks-management-software`). Breadcrumbs come from groups, not the URL path, so no parent field is needed for that.

| Crawl ID | URL (live status 200) | Template (section 3) | Sanity `industry` document today | Sitemap lastmod |
|---|---|---|---|---|
| URL-1045 | `/industries` | T-D | landing page exists, 6 legacy `columnsBlock` sections | 2026-10-13 |
| URL-1046 | `/industries/adventure-parks-software` | T-A | exists, empty | 2025-01-31 |
| URL-1047 | `/industries/amusement-and-theme-parks-software` | T-A | exists, empty | 2026-10-13 |
| URL-1049 | `/industries/axe-throwing-software` | T-A | exists, empty | 2026-02-19 |
| URL-1050 | `/industries/bowling-alley-management-software` | T-A | exists, empty | 2026-09-22 |
| URL-1051 | `/industries/climbing-gyms-software` | T-A | exists, empty | 2026-10-14 |
| URL-1052 | `/industries/escape-room-software` | T-A | exists, empty | 2026-08-20 |
| URL-1053 | `/industries/family-entertainment-center-software` | T-A | exists, empty | 2026-10-14 |
| URL-1056 | `/industries/family-entertainment-centers` | T-E | none, create | 2026-04-24 |
| URL-1057 | `/industries/go-karting` | T-A | exists, empty | 2026-05-04 |
| URL-1058 | `/industries/ice-skating` | T-A | exists, empty | 2026-03-25 |
| URL-1059 | `/industries/laser-tag-software` | T-A | none, create | 2026-09-28 |
| URL-1060 | `/industries/mini-golf` | T-A | exists, empty | 2025-08-07 |
| URL-1062 | `/industries/museums-software` | T-A | exists, empty | 2026-10-14 |
| URL-1063 | `/industries/pickleball-software` | T-A | none, create | 2025-08-07 |
| URL-1066 | `/industries/playground-software` | T-A | exists, empty | 2026-11-17 |
| URL-1068 | `/industries/skating-rink-software` | T-A | exists, empty | 2026-10-14 |
| URL-1070 | `/industries/trampoline-parks-software` | T-A | exists, 11 legacy `columnsBlock` sections | 2026-10-14 |
| URL-1073 | `/industries/visitor-attractions-software` | T-A | exists, empty | 2025-08-07 |
| URL-1074 | `/industries/wake-and-aqua-parks-management-software` | T-A | exists, empty | 2026-06-05 |
| URL-1077 | `/industries/water-parks-management-software` | T-A | exists, empty | 2026-10-14 |
| URL-1078 | `/industries/zoos-management-software` | T-A | exists, empty | 2026-10-14 |
| URL-1054 | `/industries/family-entertainment-center-software/pos-system` | T-B | none, create | 2026-06-05 |
| URL-1055 | `/industries/family-entertainment-center-software/ticketing-system` | T-B | none, create | 2026-10-14 |
| URL-1065 | `/industries/playcenter-software/online-ticketing-system` | T-B | none, create | 2026-10-14 |
| URL-1067 | `/industries/playground-software/play-center-point-of-sale-system` | T-C | none, create | 2026-05-04 |
| URL-1071 | `/industries/trampoline-parks-software/pos` | T-C | none, create | 2026-10-14 |
| URL-1072 | `/industries/trampoline-parks-software/ticketing-software` | T-C | none, create | 2026-10-14 |
| URL-1076 | `/industries/wake-parks-management-software/ticketing-system` | T-C | none, create | 2026-10-14 |

Every page answers 200, is self-canonical with no trailing slash, and has no robots meta (indexable). All 29 have a `<title>` and a unique meta description; all share one social image (`og.png`). Drafts of the Sanity documents could not be read (no token), so "empty" means the published document.

## 3. Templates and how pages group

| Template | Pages | Shape (live order) |
|---|---|---|
| **T-A** industry page | 20 | Hero, logo strip, proof (2 story cards + review badges), benefits (4 + image), comparison, 0 to 5 content rows (in one to three slots), feature picker, FAQ, closing CTA band |
| **T-B** sub-page, product tour | 3 (FEC pos-system, FEC ticketing-system, playcenter online-ticketing-system) | Hero, logo strip, benefits and/or slider and rows, customer story, closing text block. No FAQ, no stats |
| **T-C** sub-page, with stats | 4 (playground POS, trampoline pos, trampoline ticketing-software, wake ticketing-system) | Hero, logo strip, benefits, rows (and a slider on two), stats, FAQ, closing CTA band. No customer story |
| **T-D** index | 1 | Navy hero with industry picker and logos, 4 rows with quotes, quote with logo wall, CTA |
| **T-E** guides hub | 1 (`family-entertainment-centers`) | Hero, filter tabs and group cards, customer-story slider, promo band, form |

Variations inside T-A:

- Order: climbing-gyms, ice-skating and skating-rink put content rows before the benefits section; the other 17 put benefits first. Museums and trampoline use the legacy benefits markup (same content shape).
- Pickleball has no content rows. Bowling adds the QubicaAMF promo. Zoos has a single case study instead of the two-card strip. Trampoline has two empty pricing stubs and a hidden copy of the proof section (both dropped).
- Hero: 15 pages use the keyword-as-H1 pattern and 5 (amusement, museums, wake-and-aqua, water, zoos) the headline-as-H1 pattern. Splits: 8/4 on 6 pages, 7/5 on 13, 6/6 on 1 (amusement). Sub-page heroes: 5/7 on 2, 6/6 on 4, 7/5 on 1.

Section backgrounds on live (from page CSS, per section): hero and logos white; proof #F5F8FF (light blue); benefits #EBF2FE (soft blue); comparison #F5F8FF; content-row blocks alternate #F5F8FF and #EBF2FE, three pages use the decorative image `Vertical-slider-wrapper-cropped.png` (amusement, water, trampoline ticketing-software) and one `Vertical-slider-wrapper.png` (playcenter OT); feature picker #F5F8FF; FAQ #EBF2FE on 18 of 24 pages and #F5F8FF on 6; closing CTA #CEDFFC; stats on a polygon image (`Background_Polygone 99.png` or `95.png`). Off-token tints: #E5EFFF (museums benefits), #EDF4FF (FEC ticketing slider). Section padding is mostly the template default with one-off 0, 48, 64 or 80px steps.

## 4. Component inventory

### 4.1 Existing, reused as they are

| Block | Used for | Pages |
|---|---|---|
| `standaloneTwoColumnBlock` | hero, content rows (single and "More rows"), sub-page customer story (quote + review badges + photo), index rows with quotes | all 29 |
| `standaloneOneColumnBlock` | sub-page closing text block, index hero (navy gradient hero option), guides closing text | 3 + 1 + 1 |
| `logoCarousel` (global logo set; the dark set `logoSetGlobalDark` for the index) | "Trusted by over 3,500+ venues worldwide" | 28 |
| `reviewBadges` (global Review Badges document, 6 badges) | badge strip under the story cards; heading is optional ("leave empty only if the section above already introduces the badges") and `text` carries the caption "Check out our consistently high industry ratings:" | 20 (23 incl. sub-page stories that use the two-column badges) |
| `globalStatsBlock` (card with icons, feature pages design) | "Supporting your business every step of the way" | 4 |
| `ctaBandBlock` (soft blue #CEDFFC; dark blue #011840 for the guides band) | closing CTA | 25 + 1 |
| `testimonialCarouselReference` | guides page "Recent customer stories" (needs a second Testimonial Carousel document with 3 cards; verify the type allows more than one) | 1 |

### 4.2 Extensions (7 blocks, 9 changes)

| # | Block | Change | Why | Pages |
|---|---|---|---|---|
| E1 | `standaloneTwoColumnBlock` | Quote image can be a round portrait (today the quote image is a logo, shown contained) | Index quote has a portrait of Ross Anderson | index |
| E2 | `standaloneTwoColumnBlock` | **Optional, pending DQ-1:** layout "Bigger right" (today: equal or bigger left) | Two sub-page heroes are 5/7 on live | FEC pos-system, playcenter OT |
| E3 | `standaloneOneColumnBlock` | Optional image above or below the text (alt required, max width) | QubicaAMF logo lockup above the heading; index static logo wall below the quote | bowling, index |
| E4 | `faqBlock` | New background "Soft blue (#EBF2FE)" (today: white, light blue, navy, dark blue) | Soft blue is the FAQ background on 18 of 24 live FAQs. This is also the gap recorded in `features-pages.md` (F5a) | 18 |
| E5 | `comparisonListBlock` | Column heading limit 30 to 40 characters | Live column headings reach 40 ("ROLLER's Amusement & Theme Park Software"); 4 pages exceed 30 | 4 |
| E6 | `featureSliderBlock` | Background "Light blue (#F5F8FF)" (today: soft blue, white); the block must also be allowed on `industry`. Its tab fields (title, text, link) already match the live slides | 3 sub-page sliders: 3 slides each, 1248 x 520 images, tab with name, text, link | 3 |
| E7 | `featureIndustrySelectorBlock` | "Dark card" style with optional side graphic (`industry-selector-graph.svg`, 368 x 368, desktop only), and a third list for the index. Eyebrow on the dark card in light blue `--primary-20` (#9DBFFB), not red (DQ-4 b): 6.43:1 on the navy card `--primary-50` (#033180), red #FF290C is 3.18:1 (checked 2026-12-21). Corrected 2026-12-24: live's card is #011840 (`--blue-10`), its eyebrow is blue #3A80F8; built light blue is 9.35:1 | Index picker is a navy card with animated dark-variant icons; feature pages use a white card | index |
| E8 | `featureIndustrySelectorBlock` | Optional closing link ("See all features") and "list hidden on phones" | The feature picker on industry pages shows 16 icon links from 768px and only "See all features" below that | 20 |
| E9 | `cardGridBlock` | Card style "Story": small logo (148 x 80), extra-bold 18px headline (line height 1.5; live markup says `text-2xl` but `.quote-text-container` overrides it to 18px), navy arrow link, 2px left rule; 2 columns. Allowed on `industry` already | The two story cards in every proof strip | 19 |

The picker block (E7, E8) is the same module on live under two headings: the industry picker on feature pages, the feature picker on industry pages (same markup family `industry-selector-widget`, same icon-link tiles). Reusing it for the feature links avoids a new block. Decision D6 covers the name.

### 4.3 New blocks (2)

| # | Name (proposed) | Scope | Pages | Content | Notes |
|---|---|---|---|---|---|
| N1 | `benefitListBlock` | General, reusable (also `/solutions`, partners and others use the live results-list: about 53 pages in the crawl) | 27 here | Optional eyebrow, heading (H2 default, level selectable), 2 to 4 items, each: icon (SVG upload, decorative), title, text, link label and link; one image with alt; image side (right default); background; padding | Live: 2 x 2 grid of items (48px icon tile in the `primary-10` tint (#CEDFFD), 18px extra-bold title, text, navy arrow link) beside one image in the third column. One image only; items hold no media. Editors cannot break it: item count 2 to 4, one image, no colour fields. Replaces the old `resultsList` |
| N2 | `guideGroupsBlock` | Guides hubs (3 other live pages use the same module: `/blog/industries/roller-skating-rinks`, `/blog/industries/trampoline-parks`, `/resources/featured`) | 1 here, gated on D4 | Tabs ("All" plus one per group), groups: icon, eyebrow, H3 headline, text, a list of guide links (title, excerpt, link); first 3 shown on the card, "More detail" opens the rest | Native `<details>` for "More detail"; tab filter needs a small script or CSS-only radio tabs, accessible by keyboard. Name is generic (guides, not FEC). Check against the blog hub pages before building |

### 4.4 Not used here

`resultsList`, `featuresStackedContent`, `quote`, `comparisonTable`, `columnsBlock`, `industrySelector` (and `industrySelectorGlobal`), `testimonialSlider`, `trustedPartner`, `widgetStats`. They stay as they are and are retired later. The `industry` document's `initialValue` still seeds a `columnsBlock` hero; the build agent should not rely on it (section 6).

### 4.5 Section-by-section verdict

| Live section | Pages | Verdict | Block |
|---|---|---|---|
| Hero (eyebrow, H1/H2, lede, one button, image right) | 28 | Reuse | `standaloneTwoColumnBlock` (hero, "bigger left" or "equal", image on top or text first per page) |
| Hero with "Watch video" Wistia popover | 1 (visitor-attractions) | Reuse | `standaloneTwoColumnBlock` Wistia button action |
| Logo strip | 28 | Reuse | `logoCarousel` (verify "Feature page" or "Homepage" size against live at build) |
| Proof: heading + 2 story cards | 19 | Extend (E9) | `cardGridBlock` Story style |
| Proof: review badge strip with caption | 20 | Reuse | `reviewBadges`, no heading, caption in `text`, zero space between it and the cards |
| Single case study (zoos), sub-page customer stories | 1 + 3 | Reuse | `standaloneTwoColumnBlock` with quote and review badges (as feature pages F5a) |
| Benefits: 4 items + image | 28 | **New** (N1) | `benefitListBlock` |
| Comparison "HOW WE COMPARE" | 20 | Extend (E5) | `comparisonListBlock` |
| Content rows (eyebrow, H2, text, ghost button, image) | 54 | Reuse | `standaloneTwoColumnBlock` rows; images alternate per block; some blocks hold 2 rows |
| Feature picker (16 links + "See all features") | 20 | Extend (E8) | `featureIndustrySelectorBlock` with a new feature-links list |
| Industry picker, navy card | 1 | Extend (E7) | `featureIndustrySelectorBlock` dark card, third list |
| Image slider with tabs | 3 | Extend (E6) | `featureSliderBlock` |
| Stats | 4 | Reuse | `globalStatsBlock` (DQ-8 for the polygon background) |
| FAQ | 24 | Extend (E4) | `faqBlock` |
| Closing CTA band | 25 | Reuse | `ctaBandBlock` (index CTA is #EBF2FE: DQ-7) |
| Closing text + button (sub-pages) | 3 | Reuse | `standaloneOneColumnBlock`, soft blue |
| QubicaAMF promo (boxed) | 1 | Extend (E3) | `standaloneOneColumnBlock` with image above (DQ-9 for the boxed card and animation) |
| Index quote and static logo wall | 1 | Extend (E1, E3) | two-column text-only block with quote, plus one-column block with image below (DQ-10) |
| Guides: tabs and group cards | 1 | **New** (N2) | `guideGroupsBlock` |
| Guides: customer-stories slider | 1 | Reuse | `testimonialCarouselReference` (second document) |
| Guides: navy promo band | 1 | Reuse | `ctaBandBlock` dark blue |
| Guides: closing text + HubSpot form | 1 | Gap | `standaloneOneColumnBlock` plus a form. `bookingFormBlock` has one fixed hero layout; verify, else a small extension later |

## 5. What the code and Sanity have today (the gaps)

Read from the repo and from a read-only query of the published dataset on 2026-12-20.

**Sanity**
- 18 published `industry` documents: `adventure-parks-software`, `amusement-and-theme-parks-software`, `axe-throwing-software`, `bowling-alley-management-software`, `climbing-gyms-software`, `escape-room-software`, `family-entertainment-center-software`, `go-karting`, `ice-skating`, `mini-golf`, `museums-software`, `playground-software`, `skating-rink-software`, `trampoline-parks-software`, `visitor-attractions-software`, `wake-and-aqua-parks-management-software`, `water-parks-management-software`, `zoos-management-software`. All have 0 sections except trampoline (11 `columnsBlock`). `isTemplate` is missing on 17 (required by the schema, same pre-publish blocker as on features) and `false` on go-karting. Titles are short labels ("FECs", "Playcenters").
- Missing documents: `laser-tag-software`, `pickleball-software`, `family-entertainment-centers`, and all 7 sub-pages.
- `industriesLandingPage` (singleton, `_id` `industriesLandingPage`): 6 legacy `columnsBlock` sections.
- `featureIndustryList`: two documents exist ("Full list (19 industries)", "Short list (13 industries)"); both are feature-page lists. The index lists differ in 3 labels ("FECs" / "FEC", "Mini golf" / "Minigolf", "Zoos and Aquariums" / "Zoos & Wildlife parks"), so the index needs its own list. Whether the Full list's links match the index links was not read.
- `logoSetGlobal` and `logoSetGlobalDark` exist; `reviewBadgesGlobal` has 6 badges; `globalStats` exists; `testimonialCarousel` has 5 cards (one document).

**Allowed sections today**
- `industry`: `columnsBlock`, `standaloneTwoColumnBlock`, `standaloneOneColumnBlock`, `faqBlock`, `ctaBandBlock`, `cardGridBlock`, `globalStatsBlock`, `divider`.
- `industriesLandingPage`: the same eight.
- Must be added to `industry`: `logoCarousel`, `reviewBadges`, `comparisonListBlock`, `featureIndustrySelectorBlock`, `featureSliderBlock`, `benefitListBlock` (new), `guideGroupsBlock` (new), `testimonialCarouselReference`.
- Must be added to `industriesLandingPage`: `logoCarousel`, `featureIndustrySelectorBlock`.

**Route, query, types** (`astro-app/src/pages/industries/`)
- `[slug].astro` matches one segment, so `/industries/<industry>/<product>` returns 404 today (FU-10 in `sanity-documents.md`). It is server-rendered (`prerender = false`). Recommended: replace by a catch-all `[...slug].astro` that joins the segments and looks up `industry` by the full slug (`family-entertainment-center-software/pos-system`). The slug field has no `/` check, so Studio already accepts it. Decision D2.
- The route and `Industries.astro` render only `columnsBlock`, `twoColumnSection`, the standalone blocks, `faqBlock`, `ctaBandBlock`, `cardGridBlock` and `globalStatsBlock`. `getIndustry` and `getIndustriesLandingPage` have projections for the same set only. Each added block needs a projection in `queries/industries.ts` (copy the ones in `queries/features.ts`), a type in `sanity/types.ts` and a branch in the route and the index template.
- `getIndustriesLandingPage` filters out drafts (`!(_id in path("drafts.**"))`), so Presentation will not show a draft of the index until the document is published, unlike the feature route. Fix in I0.
- The `industry` document has no `headerTheme`; the index has one (live index is a dark header, the industry pages are light). The route does not pass a header theme for industries.
- The `industry` document's `initialValue` seeds a `columnsBlock` hero; new documents should start empty.
- SEO: both documents have the SEO group and `pageSeo()` is already passed; the queries include `seoFields`. Copy is filled in a later pass (section 10d).
- Forms: nothing in the industry route embeds a HubSpot form.

## 6. Document type changes

- `industry` (`documents/industry.ts`): add the allowed sections listed in section 5; change `initialValue` to no sections. No new fields.
- `industriesLandingPage`: add `logoCarousel` and `featureIndustrySelectorBlock`.
- Sub-pages: no new document type (decision in `sanity-documents.md`, `industryProductPage` dropped). Optional later: a validation that a two-segment slug's first segment is not itself a redirecting parent (not needed now: EX-05 keeps both).
- Migration: no migration of existing content (18 empty documents, 1 legacy, 1 legacy index). The 6 legacy sections of the index and the 11 of trampoline are replaced in a draft; the published documents stay untouched until you approve.

## 7. Index page (/industries)

Live title "Attraction Management Software | Solutions for Every Industry". **No H1 on live** (AN-09); the hero H2 "Our business is built for your business" becomes the H1 (decision D4, no copy change). Header theme dark (navy hero).

Corrected on 2026-12-24 (live fetched for I6): the logo strip sits on white with a navy heading and the usual logo files, not on the navy hero; the counts are "3,800+" (logos) and "3,800" (quote); the hero and the picker card are #011840; the row eyebrows and quote lines are blue, not red.

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneOneColumnBlock` (navy gradient hero, centred, dark theme, extra-large lede) | H2 "Our business is built for your business" (H1 on the build); lede "With over a decade of experience in the attractions industry, we understand the opportunities and challenges unique to your venue…"; button "Get started" → /get-started/. Background `bg-hero` navy plus the decorative image `BG_industry selector-2.png`; one live row also holds sections 2 and 3 |
| 2 | Industry picker | `featureIndustrySelectorBlock` + E7 (dark card, graphic, index list) | Eyebrow "TAILORED FOR YOUR INDUSTRY", H3 "Find the solution that works for your venue", text "Select your industry and discover how ROLLER can help your business grow."; graphic `industry-selector-graph.svg` (desktop); 19 tiles with animated dark icons (Lottie JSON on live); below 768px a select "Select your industry" and a "Discover" button. Labels differ from the feature-page list (3 labels) |
| 3 | Logo strip | `logoCarousel` (dark theme, dark logo set) | H2 "Trusted by over 3,500+ venues worldwide", left aligned, on the navy hero. Live logos mix "on-dark" and "on-light" files (same 23 logos) |
| 4 | 4 content rows (white) | `standaloneTwoColumnBlock` (rows, one block) | Eyebrow is the industry (TRAMPOLINE PARKS, FAMILY ENTERTAINMENT CENTERS, PLAYCENTERS, INDOOR CLIMBING); H3 headline; quote with name, role and customer logo (Antonio, Brian Link, Anna and Jon Standing, Yechiel Ebstein); links "Jump in" → /industries/trampoline-parks-software, "Find out more" → FEC page, "Explore now" → /industries/playground-software, "Find out more" → /industries/climbing-gyms-software; images alternate right, left, right, left |
| 5 | Quote with logo wall | two-column text-only block (heading left, quote right; E1) then `standaloneOneColumnBlock` with image below (E3) | H3 "Trusted by over 3,500+ venues worldwide"; quote card with portrait “Switching to ROLLER is 100% the best thing we've done for our business…” Ross Anderson, Managing Director, Innoflate & Pinz Bowling Group; wide static image `Customer logo wall@2.png` below. bg #F5F8FF, padding-bottom 0. DQ-10 asks whether to keep the wall |
| 6 | CTA | `ctaBandBlock` (soft blue) or `standaloneOneColumnBlock` (DQ-7) | H2 "Run your business all from one platform"; text "Purpose-built for growing attractions businesses…"; button "Get started now" → /get-started/. bg #EBF2FE (CTA band offers #CEDFFC) |

## 8. Decisions and open questions (proposed in this document)

Proposed here, to be confirmed in section 11:

- Sub-pages are in scope as the last work package, routed by a catch-all `industry` slug lookup (D1, D2).
- The headline carries the H1 on every industry hero, as in features. On the 16 pages where live puts the keyword in the H1 and the sales line in an H2 this changes the H1 text; the title tag keeps the keyword (D3).
- The feature picker reuses `featureIndustrySelectorBlock` (D6). Story links stay plain blog URLs (D7).
- Build as live, including legacy links and typos, as on features; the three breakages in section 12 are a decision (D8).
- Heading-only and promo sections use `standaloneOneColumnBlock`.

Open questions that need a human designer are in section 10b. Questions that need you are in section 11.

## 9. Proposed build order

| Batch | Work | Agent |
|---|---|---|
| I0 | Groundwork: allowed sections on `industry` and `industriesLandingPage`; catch-all route; query projections and types for every block used; drafts shown for the index; empty `initialValue`. No pages | design-engineer, then code-reviewer |
| I1 | Blocks and extensions: N1 `benefitListBlock`, E4, E5, E6, E8, E9, the feature-links list document | design-engineer, then code-reviewer, then designer review (DQ-5 to DQ-7) |
| I2 | Template pages, group A (8): adventure-parks, axe-throwing, escape-room, family-entertainment-center-software, go-karting, laser-tag (new document), mini-golf, pickleball (new document) | design-engineer, then code-reviewer |
| I3 | Template pages, group B (7): playground, visitor-attractions, wake-and-aqua, water-parks, zoos, amusement-and-theme-parks, museums | design-engineer, then code-reviewer |
| I4 | Template pages, group C (5): bowling (needs E3), climbing-gyms, ice-skating, skating-rink, trampoline-parks (legacy document replaced in a draft) | design-engineer, then code-reviewer |
| I5 | The 7 sub-pages (T-B and T-C): needs I0 route, E2 if approved | design-engineer, then code-reviewer |
| I5b | **Do before I6.** Global customer count: one number in Sanity, reused in any text on the site (brief in section 10a). Requested by the user 2026-12-23; code committed; draft replacements done 2026-12-24, not published | design-engineer, then code-reviewer, then site-editor (replace the typed numbers in drafts) |
| I6 | Index: E1, E3, E7, third list document, dark logo strip | design-engineer, then code-reviewer, then designer review (DQ-3, DQ-4, DQ-10) |
| I7 | FEC guides page: N2, second testimonial carousel, form. D4 decided 2026-12-23: goes ahead, after I6 | design-engineer, then code-reviewer, then designer review (DQ-11) |

**I2 build (2026-12-21), drafts only.** Eight drafts written from the live pages (fetched once each, 2026-12-21): adventure-parks `drafts.Kkwf7dGhrCPgC5ftFaMRua` (empty draft filled), axe-throwing `drafts.1vG1cAehNv3GJkhfG91V6W`, escape-room `drafts.1vG1cAehNv3GJkhfG91VeO`, FEC `drafts.1vG1cAehNv3GJkhfG91Vmr`, go-karting `drafts.1vG1cAehNv3GJkhfG91VvK`, laser-tag `drafts.8067f915-3ff3-494e-81c7-59e1bdbb088d` (new), mini-golf `drafts.1vG1cAehNv3GJkhfG91WJ2` (empty draft filled), pickleball `drafts.6457ebff-9fed-4553-ae6b-2b1d18729201` (new). Published documents not written (revisions checked). Decisions D3, D7, D8, DQ-1, DQ-2, DQ-5, DQ-7, DQ-12 to DQ-15 applied. Story-card title limit raised to 200 (live quotes reach 182). Measured against live at 1440 and 390: logos, benefits, comparison, picker, FAQ and CTA match at 1440 within 8px (go-karting FAQ −48, FEC CTA −46); what cannot match comes from shared blocks: the two-column block renders in Inter (live Proxima Nova), so hero H1s wrap one line more; hero image narrower with "bigger left" for 7/5 (DQ-1); go-karting and laser-tag live headlines use the larger h1-heading size; review badges sit in 144px slots on live; phone typography and padding (16px body, 48px picker padding, H1 35.6px vs live H2 28.4px). Backups, apply, verify and rollback: `~/Documents/Frontend/sanity-backups/2026-12-21-i2/`.

**I3 build (2026-12-22), drafts only.** Seven drafts written from the live pages (fetched once each, 2026-12-22, `robots.txt` read first): playground `drafts.1vG1cAehNv3GJkhfG91WTC`, visitor-attractions `drafts.Kkwf7dGhrCPgC5ftFaMiom`, wake-and-aqua `drafts.1vG1cAehNv3GJkhfG91pJk`, water-parks `drafts.1vG1cAehNv3GJkhfG920qQ`, zoos `drafts.1vG1cAehNv3GJkhfG923Y5` (all five created from the published document's fields), amusement `drafts.FWoaewO3AQZvYTIacbATIy` (old draft from 2026-05-14 with one seeded `columnsBlock`, backed up and replaced), museums `drafts.Kkwf7dGhrCPgC5ftFaMfqy` (old empty draft from 2026-01-19, backed up and filled). Published documents not written (revisions checked before and after); junk test slugs (`just-test-me`, `test-me-in-full`) not touched. One H1 per page (checked in the data and in the render at 1440 and 390); `isTemplate` false; **SEO title filled with the live `<title>` on all seven**, except visitor-attractions (see the update below).
- Decisions applied: D3 (keyword line is the red eyebrow, headline is the H1), D7, D8 (playground's empty hero button goes to `/get-started`; 301s and trailing slashes as live: `/online-ticketing-and-bookings`, `/hq-accounts` on playground, `/integration-partners/` in visitor and water FAQ answers, `/features/guest-feedback-software/` on museums), DQ-1 (7/5 and 8/4 to "bigger left", amusement 6/6 "equal"), DQ-2 (playground and visitor headlines use the live `h1-heading` look, size "Large"; the five headline-as-H1 heroes use "Normal", since live's H1 element renders 48px at 1440, not 57.6px), DQ-5, DQ-7 (museums benefits #E5EFFF to soft blue), DQ-12 (padding per page, nearest step), DQ-13 (every section heading H2: proof, benefits, comparison and picker headings that are H3 on live), DQ-14, DQ-15 (FAQ light blue on amusement, visitor and water; soft blue elsewhere). The a3be4c2 fixes are used: brand font, hero sizes Section/Large/Normal, 32px phone gutters, roller.software links rendered as site paths, SEO title required to publish.
- Group B specifics: visitor-attractions hero has the second "Watch video" button as a Wistia popover (`9qmpxwmo3g`, outlined); zoos proof is one case study (two-column block with eyebrow, H2, bold quote, red "Read the full story" button, review badges, photo); museums benefits are built from the legacy 4-bullets markup with `benefitListBlock` (same content); amusement and water first row blocks sit on `Vertical-slider-wrapper-cropped.png` (asset reused, bottom, cover); headline-as-H1 heroes (amusement, museums, wake, water, zoos) put the text first on phones, as live. Alt text that was a file name, a keyword or wrong (7 hero/benefit images, the zoos photo "Elevate Trampoline Parks-1") replaced by a description; story logos named by the customer, empty where the headline names it. Copy kept as live, including the amusement comparison text "…leading trampoline parks around the world" (wrong industry on live) and the museums FAQ eyebrow in mixed case.
- Measured against live (section heights, ours/live): at 1440 logos, picker, FAQ and CTA match exactly on all seven; single row blocks −4; the two-row blocks on the background image +8 (live gives that row 80px top and bottom); benefits within 8 except amusement +20 and museums +30 (live headings are the smaller H3 size, DQ-13). What cannot match, and why: hero −92 to −154 on 7/5 and 8/4 pages (image capped at 416px by "bigger left" against 530px on live, DQ-1; amusement 6/6 −10); proof −108 to −116 (review badges in 144px slots on live); zoos case study −157 (photo 416 vs 530 and badge slots); comparison −24 on five pages and −82 on playground (our column headings wrap to two lines where live's fit one, and the heading measure differs); picker on amusement and water is light blue instead of live's soft blue (the block offers no soft blue). At 390: proof +59 to +137 (badge grid), zoos case study +382 (live hides the photo on phones; the block cannot), hero +129/+140 on playground and visitor and −30 to +29 elsewhere (section padding stays 80px on phones, live about 48px; H1 35.6px against live's 40px), the two-row background blocks +76/+99 (same phone padding), benefits +70 (amusement) and +115 (museums), others within ±60.
- Backups, extract, apply (`--dry-run`, `--update`), verify and rollback: `~/Documents/Frontend/sanity-backups/2026-12-22-i3/` (live HTML in `live/`, settings in `i3-settings.json`, state and written documents in `i3-state.json` and `i3-written.json`).
- Shared-block follow-up (2026-12-22, code only, uncommitted, no data written): picker background "Soft blue"; two-column heading size "Title" (live industry hero H1: 48/60px, 40/50px on phones; "Normal" kept, it matches the homepage and feature-page H1); two-column row option "Hide media on phones"; comparison "Heading width: Narrow" (live playground `md:w-8/12`), 2rem column-bar line, eyebrow leading-snug, 24px table margin at every space-below step; two-column and one-column default space 48px below 768px (80px from 768px). Drafts switched in the update below.
- **Update applied (2026-12-22, drafts only, transaction `kElGX7Kcz6bzWH7azWwISe`).** Drafts backed up first (`drafts.<id>.before-update.<stamp>.json`), every patch guarded by the last written revision, published documents checked identical to their backups afterwards. Written: `seoDescription` = live meta description on all seven; heroes `i3AmuHero`, `i3MusHero`, `i3WakHero`, `i3WatHero`, `i3ZooHero` size `title`; `i3ZooStory` `hideMediaOnPhones`; `i3PlaComparison` `headerWidth: narrow`; `i3AmuFeatures`, `i3WatFeatures` background `softBlue`; zoos hero alt "Family pointing at fish in an aquarium beside a ROLLER ticket booking and 40% operation time saved per week" (live "Family at aquarium exhibit"). `verify-i3.cjs` now also checks the description, compares every section with what was written and fails if a backed-up shared global is gone; `rollback-i3.cjs` reports, without writing, a missing draft whose published document has moved off the backed-up revision (probably published).
- **Visitor-attractions SEO title decided (2026-12-22):** "Visitor Attraction Software | Online Booking, Ticketing & POS", replacing the title copied from adventure-parks (section 12). The live meta description, written as is, still says "ROLLER's adventure park software…": open for a copy decision.
- **FAQ answer links** open in the same tab; live sets `target="_blank"` on them (visitor-attractions, wake-and-aqua, water-parks: 19 links, one external, `https://docs.roller.app/` on visitor-attractions). Kept: same tab is the better default for site links; the docs link can be switched to a new tab in Studio if wanted.
- **`/hq-accounts`** now 301s to `/features/hq-add-on/` (not `/features/multi-venue-management`; section 12 corrected). Playground's HQ link is built to `/hq-accounts` as live (D8), so it follows the new target.

- **I3 code review (2026-12-22): approve with changes. Done.** Applied: `seoDescription` on all seven; visitor-attractions SEO title; zoos hero alt; the five shared-block gaps (picker "Soft blue", heading size "Title", "Hide media on phones", 48px phone padding, comparison fixes and "Heading width: Narrow") with the draft switches in the update above. The fix-diff review left four items; all closed 2026-12-23: (1) "Hide media on phones" now shows a Studio warning when the row also has an image button, a stat or a Wistia video (all are hidden below 768px); the zoos story row has none of them, so no warning there; (2) a row with the media hidden on phones always loads its image lazily, so phones no longer download it; (3) homepage draft checked from its data: only the hero's top space and the last standalone block's bottom space use the default step, so they go from 80px to 48px on phones (live's hero row has no top padding on phones and 48px under its cell, so this moves towards live); not measured in a browser; (4) the phone-padding notes in `features-pages.md` updated. The shared-block fixes are committed.
- **I3 copy:** decided 2026-12-23: all copy stays as the live site, including the visitor-attractions meta description ("adventure park software") and the amusement comparison text ("trampoline parks").
- **I3 status:** done. Built, reviewed, drafts verified, shared-block fixes committed. Copy stays as live everywhere. Next: I4.

**I4 build (2026-12-23), drafts only, code committed.** E3 built first, then five drafts written from the live pages (fetched once each, 2026-12-23, 1.5 s apart, `robots.txt` read first; plus one fetch of the live `module_centred-hero.min.css` for the boxed card): bowling `drafts.Kkwf7dGhrCPgC5ftFaMbRk`, climbing `drafts.FWoaewO3AQZvYTIacbAUGy`, ice-skating `drafts.Kkwf7dGhrCPgC5ftFaMdD2` (all three created from the published document's fields), skating-rink `drafts.Kkwf7dGhrCPgC5ftFaMh3U` (old empty draft from 2026-01-19, backed up and filled), trampoline `drafts.710c1a78-814e-4a00-9c2d-8991607580cd` (draft from 2026-12-01 holding the 11 legacy `columnsBlock` sections, backed up and replaced; the published document keeps its 11 legacy sections). Transaction `b6HQwkcNiv5viG7ox1ZAda`, tuning updates `UWBX80LRpxaQAKgu6wFU8t` and `jAPG2ZvYgYqmOU2ffO6un3` (drafts backed up before each). Published documents not written (revisions checked before and after every write, `verify-i4.cjs` OK). One H1 per page (data and render at 1440 and 390); `isTemplate` false; SEO title = live `<title>` and SEO description = live meta description on all five. 12 assets reused, 44 uploaded (images and 20 benefit icons).
- **E3 (shared block, `standaloneOneColumnBlock`).** Optional `image` (alt text required when an image is set), `imagePosition` above (default) or below (between the text and the buttons), `imageWidth` Small 544 / Medium 768 / Large 1012 / Full 1312px (the layout container tokens; never upscaled; SVGs served as-is; lazy unless the heading is the H1). For DQ-9 (a) a `boxed` option: No card (default) or a card on white, light blue or soft blue; the card (up to 1250px `--container-xlg`, `--radius-xl` 32px, `--shadown-onlight`, 56/40px padding on phones, 64px from 768px) carries the Background, background image, theme and text colour, the section takes the surround tint; in a card the heading is 24px, 40px from 480px (live 433px), 16px heading-to-text, 48px between image, text and buttons from 768px, and the button keeps its own width on phones (all as live). Studio warns when card and surround are the same colour. Without a card the markup lays out exactly as before (`.surface` is `display: contents`). Schema, GROQ fragment (shared by all 10 query files), types, component, 3 new stories (boxed promo, image below, left aligned with image), `design-system.html` row updated.
- **Bowling QubicaAMF promo**: E3 block, dark blue card (#011840) on light blue, logo lockup above (`Lockups.svg`), H2, live text with both links (the external QubicaAMF link opens in a new tab as live), blue "Learn more" button (#0960F6, `--blue-50`) to `/partners/qubicaamf`. Static: live's animated stream not built (DQ-9 a). Live body links are cyan #00B8FF without underline; ours inherit white and are underlined (no token for the cyan; underline keeps links findable). Measured: 424/424 at 1440, 417/416 at 390.
- **Two shared limits raised to fit live copy:** benefit link label 40 to 60 characters (climbing "How Rockstar Climbing personalized their service", 48), card-grid link label 30 to 40 (skating "Read more about Pigeon's Roller Rink", 36).
- Decisions applied: D3, D7, D8 (301s and trailing slashes as live: `/online-ticketing-and-bookings` on four pages, `/get-started/` buttons, `/features/pos/` on climbing, `/features/guest-experience-score` and `/features/multi-venue-management` on trampoline), DQ-1 (8/4 and 7/5 to "bigger left"), DQ-2 (live `h1-heading` headline, size "Large"), DQ-5, DQ-7 (no off-token tints on these pages), DQ-9 (a), DQ-12, DQ-13 (trampoline's eight H3 section and row headings built as H2), DQ-14, DQ-15 (FAQ soft blue on four pages, light blue on trampoline). Trampoline: the two empty pricing stubs are not built; benefits from the legacy 4-bullets markup built with `benefitListBlock` (same content); comparison "Heading width: Narrow" (live `md:w-8/12`); the guest-feedback row is a plain 6/6 section on live (red pill button), built as an equal two-column block.
- **Found on live 2026-12-23 that differs from section 13:** the logo strip heading is now "Trusted by over 3,800+ venues worldwide" on all five (built as live; the I2 and I3 drafts say "3,500+"); the bowling Bounce Inc card now has a logo (built with it, so the DQ-5 no-logo layout is not used); all five proof sections have an intro line under the heading (not only ice-skating); the trampoline "hidden duplicate of the proof copy" is not there any more (one copy, visible).
- **Alt text replaced** (file name, keyword, marketing line, heading repeat or empty on live): five hero images, climbing reporting dashboards, skating party booking, skating capacity settings, skating Amusement Connect (empty on live), trampoline membership, guest feedback and benefits images, the QubicaAMF lockup ("ROLLER and QubicaAMF logos"). Story logos named by the customer, empty where the headline names it. Copy kept as live, including: climbing row eyebrows that do not match their headings; bowling comparison "industry leading" without the hyphen; ice-skating comparison columns "ROLLER's skating software" / "Other software" in lower case; skating link label "Pigeon's" vs the customer "Pigeons Roller Rink"; the trampoline CTA text at 247 characters (Studio soft limit 240, warning only).
- **Padding.** HubSpot gives some sections without a padding rule 80px top and bottom and others 0, so the steps follow the computed live padding (probed in the browser), not the CSS rules alone: bowling and climbing hero bottom 80 (default); ice benefits 48/48 (small); ice single and two-row blocks 0 on the section but 40px inside the module (small/small); skating rows 80/80; ice and skating picker top 0; bowling promo 0 (the card is the whole section). Settings in `i4-settings.json`.
- **Measured against live (section heights, ours/live).** At 1440 logos, comparison, FAQ and CTA match exactly on all five, the promo card exactly, pickers 0 except bowling +16 (live 64px top, nearest step 80) and trampoline −24; rows within −13 to +12; benefits 0 to +16 except bowling −30 and ice −64. What cannot match, and why: hero bowling −114 and trampoline −27 on 7/5 (image capped at 416px by "bigger left", live 530 and 466px, DQ-1), 8/4 heroes −3 to −11; proof −116 to −135 (review badges in 144px slots on live); benefits on bowling and ice (live section height follows the image's own ratio, 416 x 528 and 416 x 586; the block sizes from the items, and ice's live 48px padding sits between two steps: Small −64, Default +64). At 390: proof +116 to +134 except trampoline −14 (badge grid), comparison +50 to +109 (column headings and table spacing on phones), picker −32 on all five (48px phone padding against live's), hero −34 to +47, rows −85 to +57 (48px phone padding against live's 0 to 80px per section, and 16px phone body copy), benefits −64 to +24, promo +1, FAQ 0 except trampoline −26, CTA −4 to +26.
- **Not verified:** the pages were checked in the local render with the draft perspective (the same preview cookie as Presentation), not inside the Studio Presentation tool; the deployed Studio does not know the new one-column fields until the studio is deployed (the local Studio does); Storybook stories type-check like the others but were not opened in the browser.
- Checks: `astro build` passes. `tsc --noEmit` fails on a clean HEAD worktree too (68 errors: the astrobook `Meta`/`StoryObj` imports in every story file and two story typings); `astro check` errors are all in legacy files this batch did not touch; the changed files add no new error (the new story file has the same astrobook import as every other story). Dry run validated against the local schema: only the known "feature links list must be published" reference error (published first, as planned), trailing-slash warnings (D8) and the 3:4 benefit-image warning.
- Backups, extract, apply (`--dry-run`, `--update`), verify and rollback: `~/Documents/Frontend/sanity-backups/2026-12-23-i4/` (live HTML in `live/`, settings in `i4-settings.json`, state and written documents in `i4-state.json` and `i4-written.json`).
- **I4 code review (2026-12-23): approve with changes. Done.** Applied: (1) the "card and surround are the same colour" check blocked publishing instead of warning (Sanity ignores `level` in a returned object); now a real warning. The same mistake in `trustedByBlock` (long quote) fixed too. (2) The page-specific announcement bars above the live header, missed by the page tables, added to the skating-rink draft (2025 Roller Skating Trends Report, `https://hubs.ly/Q03yH7pq0`) and the trampoline draft (content hub, `/blog/industries/trampoline-parks`, new tab). (3) Climbing `i4CliRows6` background light blue to white (no tint on live). Drafts only, transaction `cfuYIjclHT77b3fdtLxZAJ`, backed up first, `verify-i4.cjs` OK (now also checks the bar). Not checked in a render.
- **Announcement bars elsewhere:** of the 20 saved I2 to I4 live pages only playground-software also has one ("Want to know what your party parents really think? Download our 2025 Party Parent Trends Report to help your business grow." / "DOWNLOAD NOW", to `/party-parent-report`). Added to the I3 draft 2026-12-23. Check for a bar on every I5 to I7 page.
- **I4 open questions, decided 2026-12-23:** (1) logo heading: all 15 I2 and I3 live pages re-fetched, all now say "3,800+"; the 15 drafts updated, with the laser-tag story heading ("Trusted by 3,800+ attractions worldwide"). Only those fields patched, published documents unchanged; script, backup and live HTML in `~/Documents/Frontend/sanity-backups/2026-12-23-i4-review/`. Section 13 still quotes the older "3,500+"; build I5 to I7 from live. (2) QubicaAMF body links stay white and underlined, no new token. (3) The bowling (-30px) and ice-skating (-64px) benefits height gap is accepted, no block change.
- **I2 restore point:** `verify-i2.cjs` and `rollback-i2.cjs` are out of date (the I2 drafts were edited after that build, before 2026-12-23) and stop on their revision guard. Use `before.*.json` in `2026-12-23-i4-review/` for the I2 drafts; do not refresh the revisions in `i2-state.json`, rollback would then overwrite the later edits.
- **I4 fixes re-reviewed (2026-12-23):** ready to commit, all findings fixed; Studio build passes. Next: I5.

**I5 build (2026-12-23), drafts only, no code changed, reviewed with the changes below.** Seven new `industry` documents with two-segment slugs, built from the live pages (fetched once each, 1.5 s apart, `robots.txt` read first): FEC POS `drafts.0fbe48b1-a865-428e-a669-a9af9f1f2b69`, FEC ticketing `drafts.acc3f5e6-cf0d-4286-80db-18c7c06c8a56`, playcenter ticketing `drafts.9a641fff-950c-46f2-a977-eea3fd1b8097`, playground POS `drafts.102510e8-2a2e-49ea-a11c-f215eb42f533`, trampoline POS `drafts.52b5915c-0779-400f-bc23-1de77107dd75`, trampoline ticketing `drafts.e4a7b7e4-a634-4a28-be55-43c7847ebc8f`, wake ticketing `drafts.85c949cb-377f-4c21-89b2-18b29b2ed642`. 5 assets reused, 65 uploaded. Section order and count match live on all seven; one H1; `isTemplate` false; SEO title and description as live; every live section link is in the drafts. No published document, other industry draft or global changed (`verify-i5.cjs` OK).
- **Differs from the section 13 tables:** logo heading "3,800+"; announcement bar on playcenter ticketing and playground POS; eyebrows on the FEC ticketing and both playcenter benefits sections; playground POS row 1 is a real quote (Anson Li, Jago Town), not only a story link; the "ROLLLER" typo is kept.
- **Settings (first build; DQ-1, DQ-7 and DQ-8 since overridden, see "Matched to live" below):** DQ-1 (5/7 and 6/6 equal, 7/5 bigger left); DQ-7 (#EDF4FF slider to soft blue); DQ-8 (stats "Card with icons"); rows, story and closing body "Large" (live 18px); phones image first on five heroes, as live.
- **Alt text:** replaced on most images, written from the images (list: `ALT_OVERRIDES` in `apply-i5.cjs`).
- **Render (local, draft perspective, 1440 and 390, against the saved live HTML):** all 200, all sections shown, one H1. One overflow: trampoline ticketing is 23px wide at 390 (see below).
- **Needs a design-engineer:** (1) `Btn.astro` `white-space: nowrap` makes "Learn more about the online ticketing system" overflow at 390 (trampoline ticketing). (2) Story review badges: live shows G2 and Capterra only; `standaloneTwoColumnBlock.reviewBadges` can only show all six (FEC POS, FEC ticketing, playcenter ticketing). (3) Closing text button is navy on live; no navy button style, built "Blue" (same three pages). (4) `globalStatsBlock` has no padding field; live has 80px above, ours 0 (playground, both trampoline pages, wake).
- **Stats figure:** Globals, Global Stats says "3,500+" customers; live says "3,800+". Global not touched.
- **Height differences over 40px at 1440:** hero -114 FEC POS and -122 wake (image capped by the split, live product-tour image is wider), -42 playground and trampoline; benefits -64 to -74 (image ratio, as I4); story -89 to -95 (quote 16px vs 18px, badges); closing +70 to +129 (button below the text); stats -48 (padding); CTA -48 to +60 (existing band). At 390: FEC and playcenter heroes -193 to -210 (smaller image); slider +55 to +98 (three slides); stats -97; playground rows +129; story +45 to +84; CTA +54.
- **Links as live (D8):** 301s on `/online-ticketing-and-bookings`, `/features/guest-experience-score` (to guest-feedback-software), `/industries/wake-parks-management-software/` (to wake-and-aqua), and trailing-slash variants; academy `pos-basics/login-to-pos` and `posa-basics/pos-overview` both 301 to real paths, `checkout-tour` 200. No 404 among the others.
- **Not verified:** not checked inside Studio Presentation; slider autoplay, hover and keyboard behaviour not tested; FAQ answers not opened; 390 screenshots reviewed at reduced scale.
- Scripts: `~/Documents/Frontend/sanity-backups/2026-12-23-i5/` (`extract-i5.py`, `apply-i5.cjs` with `--dry-run` and `--update`, `verify-i5.cjs`, `rollback-i5.cjs`, `render.mjs`, `compare.py`, `i5-settings.json`, state and written JSON).

**Benefits intro on laser tag (2026-12-24, code committed; page published):** `benefitListBlock` has an optional **Intro text** under the heading (live laser tag has one; the draft lacked it). Set on `drafts.8067f915-3ff3-494e-81c7-59e1bdbb088d`, section `i2LasBenefits`, no other field changed. Same place and lines as live at 768, 1024 and 1440; on phones the text is 16px (live 14.2px), like the block's other text. Benefit lists without an intro are unchanged on four pages at 1440 and 390. Backup and undo: `~/Documents/Frontend/sanity-backups/2026-12-24-las-intro/` (`apply.cjs`, `-- --rollback`). Deploy the Studio with the code, or the hosted Studio shows an unknown field.

**I6 build record (2026-12-24, drafts only, nothing published, code committed):**

- **Matched to live after review (2026-12-24):** header bar #011840 (header theme "Industry Report" on this page); closing button bright blue (new CTA band button colour "Blue"). Both review minors fixed (dark-card closing-link focus ring; Presentation opens the index by id).
- **Drafts:** `drafts.industriesLandingPage` (existing draft, 7 legacy `columnsBlock` sections replaced; backup in `before.json`) and `drafts.featureIndustryListIndex` (new, 19 industries). Published `industriesLandingPage` unchanged. 25 assets uploaded, 6 reused. Publish order: the list, then the page.
- **Legacy draft content not on live and not carried over:** a seventh section "CUSTOMER STORY / Grow your business with ROLLER" (not in the published document either).
- **Sections:** hero, picker, logo strip, four rows, quote, logo wall, CTA band. DQ-10: portrait and wall both kept. The logo wall uses E3 as built in I4; no rebuild.
- **Code (all optional, unset renders as before):** E7 dark card, side graphic and Index list; E1 round portrait, quote in the other column, blue quote line, Medium heading; one-column "Section" heading size on an H1 and Wide text. The index query now reads the document by its exact id: a stray `drafts.drafts.industriesLandingPage` was being picked up in preview. That stray document is not touched; delete it by hand if nobody needs it.
- **Icons:** static SVGs drawn from frame 0 of live's Lottie files, which is live's resting state (DQ-3).
- **Differs from live:** picker eyebrow light blue (DQ-4 b; live #3A80F8); row eyebrows #0960F6 (live's #3A80F8 is under 4.5:1 on white); logo strip count without "+" (global count); CTA band #CEDFFC (DQ-7); quote logos at most 130px wide; the bold "25% increase" in the first quote is plain; picker text packed at the top (live spreads it); alt texts written from the images.
- **Logo set:** the brief asked for the Dark logo set; live shows the standard logos on white, so the page uses `logoSetGlobal`, light theme.
- **Heights ours/live:** page 6317/6130 at 1440, 6616/6950 at 390 (footer included). Largest section difference: rows +244 at 1440, +160 at 390.
- **Checked:** 390, 768, 1024 and 1440 without overflow, one H1; picker by keyboard (19 links with a white focus ring; on phones select, blocked empty submit, then Discover opens the page); contrast on the dark card 9.35:1 or more, hover 17.41:1; six existing pages at two widths, no change beyond 1px text rounding; six new stories; `astro build` passes. `check` and `typecheck` still fail on errors in other files and on the known Astrobook type imports.
- **Not verified:** Studio Presentation and the Studio fields; real devices; screen readers. Discover's white on red is 3.77:1, the site-wide red button. New stories need a dev server restart to appear.
- Scripts: `~/Documents/Frontend/sanity-backups/2026-12-24-i6/` (`apply-i6.cjs` with `--dry-run` and `--update`, `verify-i6.cjs`, `rollback-i6.cjs`, `render.mjs`, `probe.mjs`, `interact.mjs`, `compare.py`, `regress.sh`).

**I7 build record (2026-12-24, drafts only, nothing published, code uncommitted):**

- **Review (2026-12-24): approve with changes, all four applied.** (1) Guide titles on images: the dark shade now belongs to the title block and grows with it, so white text is at least 7.38:1 from the first line (was 1.86:1 at worst), measured on rendered pixels for every guide, in opened cards and every tab, at 390, 768, 1024, 1104 and 1440. (2) Tab keys ignore Alt, Ctrl, Cmd and Shift, so browser Back works. (3) Story links that open in a new tab say so to screen readers. (4) The script reveals the tabs; if it fails they stay hidden and out of the tab order, and every group shows. The reviewer could not render the page or the new stories; both were rendered here in headless Chrome (stories need a dev server restart to appear).
- **HubSpot form (approved and built in code 2026-12-24; Sanity part run 2026-12-24).** `standaloneOneColumnBlock` has an optional **HubSpot form** (reference to the forms library) and **Form layout** (one column, or two columns with the last two form rows on the right, as live). It uses the shared `HubspotForm.astro`, now with an opt-in `siteStyles`: without it this form loads in an iframe with HubSpot's own look. Unset renders as before. Live form: ID `6c317a40-231d-4117-a450-174892a5397a`, portal 3375779, region na1; the thank-you message "Thanks for submitting the form." is set in HubSpot.
- **In Sanity (2026-12-24):** `apply-i7-form.cjs` created `drafts.hubspotForm-guides-enquiry` and patched the closing section of the page draft. Undo: `rollback-i7-form.cjs`.
- **Where the form shows:** production hosts only, like every form except the Get Started one; localhost, previews and staging show a placeholder. So Presentation will show the placeholder.
- **Form checked** (story opened under the production host name in a test browser, submissions blocked, nothing submitted): field positions within a few px of live at 1440 and 390; no overflow at 390, 768, 1024 and 1440; every field and the button show a focus ring; required-field errors on leaving a field; dark theme; missing form. Existing one-column sections on /features, /industries and the bowling page are unchanged at 1440 and 390. The success message and a real submission are not tested.
- **Form differs from live:** the right column ends on the page margin (live runs 32px past it); fields have a focus ring (live has none). As live: pale placeholders, and the labels "First Name" and "Addition Message" come from HubSpot.
- **Drafts:** `drafts.5d0c7a0e-6f1b-4c52-9a7e-2b8f31c6d717` (page, `/industries/family-entertainment-centers`) and `drafts.testimonialCarousel-fec-guides` (3 cards: DIG World, Altitude, Thrillz). Both new; no existing document was written. 19 assets uploaded, 10 reused. **Publish order:** (1) the HubSpot form `hubspotForm-guides-enquiry`, (2) the carousel `testimonialCarousel-fec-guides`, (3) the page. Deploy the site code and the Studio before publishing the page.
- **Sections:** hero, guide groups, customer stories, navy promo band, closing text. Live has no announcement bar and no customer count on this page.
- **N2 `guideGroupsBlock`:** the three other live pages use the same module (4 or 5 groups, 2 to 8 guides), and the block covers their variations: a group without an icon, links in the group text, eyebrows on guides. Allowed on `industry` only for now; those pages are not built. DQ-11: tabs with arrow keys, Home and End; native `<details>` for "More detail"; without JS the tabs are hidden and every group shows.
- **Testimonial Carousel:** the type already allowed several documents, only the desk opened a single one; the desk item is now a list. The block's reference gained an optional design "Customer stories" (H2, blue cards, closing card, arrows), because the moving white cards did not match live. Unset renders as before.
- **Differs from live:** CTA band heading 48px (live 32px, no size option); "More detail" opens inside the card (live jumps to the tab); group label is an eyebrow and the headline an H2 (live H2 and H3); under 1440px the stories keep the page margin (live touches the screen edge); darker shade behind the guide titles, for contrast; quotes 16px throughout (live mixes 16 and 18); hero alt text written from the image (live's is the file name); one bullet icon drawn by hand.
- **Live link problems, kept as live:** `/blog/tag/venue-management/how-to-start-a-family-entertainment-buiness` (misspelt slug) and `/blog/tag/trampoline-parks/how-to-open-a-trampoline-park` answer 301 to their trailing-slash version.
- **Checked:** both documents validate (0 errors, 0 warnings); 390, 768, 1024 and 1440 without overflow, one H1; tabs, "More detail" and arrows with real key presses at 390 and 1024; no-JS at 390; the stories; /get-started carousel after the change; `sanity build` and `astro build` pass. `typecheck` (55, was 53) and `check` (116, was 114) still fail on errors in other files; the 2 new ones are the known Astrobook type imports.
- **Not verified:** Studio fields and Presentation in a browser; real devices; screen readers.
- Scripts: `~/Documents/Frontend/sanity-backups/2026-12-24-i7/` (`apply-i7.cjs` with `--dry-run` and `--update`, `rollback-i7.cjs`, `render.mjs`, `interact.mjs`, `review-fixes.mjs`, `apply-i7-form.cjs`, `rollback-i7-form.cjs`, `live-form.mjs`, `form-keys.mjs`, `regress-onecol.mjs`).

Pages are built as drafts only. You check them in Studio Presentation. Nothing is published or committed without your go-ahead. Publish order (later, not part of the build): the feature-links list and the index list first, then the template pages, then the sub-pages; `isTemplate` must be set on every `industry` document before publishing.

## 10. Assignments

### 10a. design-engineer work packages

Paste each package as its own message, in order. Each says what to build and how it is checked; the page tables in section 13 are the section-by-section reference.

**I0 (groundwork).** "Read `docs/ia/industries-pages.md` sections 4, 5 and 6. In `studio/` add to `industry` the sections `logoCarousel`, `reviewBadges`, `comparisonListBlock`, `featureIndustrySelectorBlock`, `featureSliderBlock` and `testimonialCarouselReference` (the new `benefitListBlock` and `guideGroupsBlock` come in I1 and I7), add `logoCarousel` and `featureIndustrySelectorBlock` to `industriesLandingPage`, and remove the seeded `columnsBlock` from the `industry` `initialValue`. In `astro-app/` replace `pages/industries/[slug].astro` with a catch-all that joins the segments and loads the `industry` by full slug (so `family-entertainment-center-software/pos-system` works), add a projection and a branch for every block above in `queries/industries.ts`, `sanity/types.ts` and both templates (copy from `queries/features.ts`), and make the landing-page query return drafts in preview as the feature route does. No Sanity data is written. Acceptance: Studio shows the new blocks in both documents; `/industries/<slug>` and a two-segment path both resolve in Presentation against a scratch draft you remove afterwards; type-check and build pass; nothing published or committed without approval."

**I1 (blocks).** "Build `benefitListBlock` (N1, section 4.3) and the extensions E4 (faq soft blue), E5 (comparison column heading max 40), E6 (slider light blue), E8 (picker closing link and hide list below 768px) and E9 (card grid Story style), with Storybook stories for each new variant and the constrained options only. Create the 'Feature links' list document (16 links with icons and the 'See all features' link; read labels, links and icons from the live picker on any industry page). No pages yet. Acceptance: each block matches live at 1440 and 390 by measurement on the adventure-parks page (benefits section, story cards, comparison, FAQ, picker); draft-only; nothing published or committed."

**I2 to I4 (template pages).** "Build the pages listed for this batch as drafts, one `industry` document each (create `laser-tag-software` and `pickleball-software` where listed; replace the legacy sections of `trampoline-parks-software` in a draft only). Follow the section table for each page in section 13 in order: copy, links, alt text and images come from the live page at build time (long labels in the doc are truncated). Hero uses the headline as the H1 and keeps the keyword line as the eyebrow (D3); exactly one H1; all section headings H2 unless inside another section. Use the live background tint and padding step per section from the table. Acceptance: like-for-like with live at 1440 and 390 (measure section heights like the features like-for-like pass; list what cannot match); draft-only; no Sanity publish; nothing committed without approval."

**I5 (sub-pages).** "Build the 7 sub-pages as drafts with two-segment slugs. Playground POS has one H1 only. The two EX-05 pages keep their live URLs. Add the slider (E6) and stats sections as per the tables. Same acceptance as I2 to I4."

**I5 matched to live (2026-12-23), drafts and optional block settings, code uncommitted, reviewed (approve with changes, changes applied).** The user asked for images, colours, buttons and structure as on the live pages. For these seven pages only, that overrides three accepted decisions:

- **DQ-1:** hero splits are live's own (5/7 on FEC POS and playcenter ticketing, so E2 is built; 7/5 on wake; 6/6 elsewhere). **DQ-7:** the FEC ticketing slider is the exact #EDF4FF (new token `--blue-96`). **DQ-8:** the stats card sits on live's polygon images with 80px above. All other pages keep the original decisions.
- **The four "Needs a design-engineer" items above are closed:** long button labels wrap on phones; the stories show live's own G2 and Capterra badges, set per page (not in the global set, which was not edited); navy button; space above the stats.
- **Also matched:** hero spacing and image size, benefits image height, slider text and gap, story quote size and photo first on phones, closing button beside the text, CTA band width and line breaks, logo strip start. New options are listed in `design-system.html`; unset, a block renders as before.
- **Kept on purpose:** headline as the H1 and H2 sections, 16px body text on phones (live drops to 14.2px in some modules), underlined text links, written alt text, slider pause button, 32px between story photo and text on phones, no stray list bullets beside the badges.
- **Review changes applied:** Roomy hero spacing no longer doubles when the text comes first on phones; buttons "Beside" is ignored with an image below the text; hero line height no longer reaches "More rows"; stats use two columns on phones under about 387px ("3,800+" broke at 375px); phones load a 1200px stats background instead of 2000px.
- **Still different, not touched:** logos in the strip; header chat button; footer (Contact Sales link added, Hardware, Modern Slavery Statements and Instagram missing, "Tech Partner Directory" for "Integration Partner Directory", collapsed columns on phones).

**I5b (global customer count, before I6).** Requested by the user on 2026-12-23. Code built and reviewed 2026-12-23 (approve with changes, changes applied), since committed; drafts updated 2026-12-24 (below). Goal: the customer count ("3,800+") is stored once and reused in any block, so a new number is one edit.

- Scope: the customer count only, no other figures. The same value serves "venues" and "customers"; the words around it stay in each block.
- Proposed approach: a global field holds the number, and editors type `{customerCount}` in any text field, plain (headings) or rich text. The site swaps in the number when it loads the content, in one shared place, not per block. First confirm in the code that one such place exists, and that visual editing in Presentation still works.
- Studio warns about a misspelled placeholder. Visitors never see a raw placeholder, SEO titles and descriptions included.
- Later, only if editors ask: an "Insert customer count" button in the rich text toolbar.
- Then replace the typed numbers, drafts only, checking each live page first. Found 2026-12-23: 29 published feature pages ("3,500+"), `drafts.homepage` ("3,500+", twice), Get Started ("3,500" in the draft, "3,000" published), the logo set globals ("3,000"), Global Stats ("3,800+" in `drafts.globalStats`, "3,500+" published), and the I2 to I5 industry drafts ("3,800+").
- Leave blog posts and customer quotes as written. Numbers inside images do not update. French and German may need their own number format.

**I5b as built (code only):**

- **Where the number lives:** one new field, `customerCount`, in the existing Global Stats document (Globals > Global Stats > "Customer count" tab). Number only, for example "3,800+"; Global Stats cannot be published while it is empty or not a number. The stats in the same document can use `{customerCount}` too.
- **Where it is swapped:** `loadQuery` (all page, header, footer, blog and search queries go through it), with the rules in `astro-app/src/utils/customerCount.ts`. The chatbot's page index is the only other Sanity read; it uses the same function. Slugs, URLs and system fields are never changed.
- **Fallback:** until a count is published, or if it cannot be read, visitors see "3,800+" (`CUSTOMER_COUNT_FALLBACK`). Near misspellings such as `{customer_count}` are swapped too. Other names, such as `{customerNumber}`, are not: the Studio warns, but they show as typed.
- **Studio warning:** one check on every document type covers all plain and rich text fields, new ones included. It also warns when the placeholder is in a link or slug. Not covered: raw HTML and code fields.
- **Character limits:** unchanged. The Studio counts the placeholder as 15 characters, 9 more than "3,800+". The longest heading that has the number today would be 58 of 90.
- **French and German:** deferred, one number for all languages. Later: add a French and a German field beside this one and pick by page language in `loadQuery`. Until then, type the number by hand in the German and French Global Stats tabs.
- **Checked:** real pages in normal and preview mode through a local read-only proxy that turned the typed numbers into placeholders: number shown, no raw placeholder, click-to-edit data still points to the right field, fallback works. Not checked inside Studio Presentation.
- **Order for the content step:** (1) deploy the site and the Studio; (2) add `globalStats` to the filter of the Sanity webhook for `/api/revalidate`, otherwise a new number waits for the page caches; (3) fill in the count and publish Global Stats (this also publishes its other draft changes, check them first); (4) only then publish a page that uses `{customerCount}`. Drafts can use it earlier, but the deployed preview needs step 1.

**I5b content step (2026-12-24, drafts only, nothing published).**

- **Changed:** typed 3,000 / 3,500 / 3,800 (with or without "+") became `{customerCount}` in 62 drafts: 29 feature, 27 industry, 2 logo sets, homepage, Get Started, Global Stats (stat value only) and `widgetStats`. 32 of these drafts are new (29 feature, `logoSetGlobalDark`, Global Stats, `widgetStats`). Live pages for the features, industries, home and Get Started showed 3,800.
- **Check before publishing:** publishing also releases earlier draft changes in the homepage, Get Started, `logoSetGlobal` (regional logos) and the 18 industry pages that already had a published version.
- **Skipped:** blog posts; the raw HTML "Home" page (`rawHtmlPage`, "3,000"); the industries index draft ("2,600", replace in I6). No German or French hits. Numbers in images not checked.
- **Display:** the published count is "3,800" with no "+", so pages show "3,800" where they had "3,800+" or "3,500+". The code fallback is still "3,800+".
- **Backup and rollback:** `~/Documents/Frontend/sanity-backups/2026-12-24-i5b/` (the `2026-12-23-i5b` folder was never applied and is superseded). These writes move draft revisions, so the I2 to I5 verify and rollback scripts will report the industry drafts as edited.

**I6 (index).** "Build E1, E3, E7 and the index list document (19 industries, labels as on the live index; icons per DQ-3), then the index draft per section 7. The hero H2 becomes an H1. Same acceptance."

**I7 (guides).** "Decision D4 is made (2026-12-23): the page stays, build after I6. Build `guideGroupsBlock` (N2; first check the three other live pages that use the module, section 4.3), a second Testimonial Carousel document with 3 cards, and the page. Check whether `bookingFormBlock` can host the closing HubSpot form; if not, report and stop. Same acceptance."

### 10b. Designer review items

Each is one concrete question with options and a recommendation. There is no Figma node for these pages; live is the reference.

| # | Question | Options | Recommendation |
|---|---|---|---|
| DQ-1 | Hero splits: 13 pages are 7/5, 6 are 8/4, 1 is 6/6; two sub-pages are 5/7 (image bigger). The two-column block offers equal or bigger left. | (a) bigger left for 7/5 and 8/4, equal for 6/6 and 5/7; (b) add "Bigger right" for the 2 sub-pages (E2) | (a), the same call as features. Add E2 only if you want the 5/7 sub-pages exact |
| DQ-2 | The keyword-as-H1 heroes (16 pages) style the H1 as a small red uppercase eyebrow and the sales line as a normal H2 headline. With the headline as H1 (D3) the sales line gets the H1 level; which size does it keep? | (a) keep the live look using the existing heading size options (headline looks like today's H2); (b) use the larger H1 look as on the 11 headline-as-H1 pages | (a), like-for-like. The levels change, the visuals do not |
| DQ-3 | Index picker icons are animated Lottie files on live. | (a) static dark-variant SVGs, no animation; (b) keep Lottie (script, performance cost); (c) static with a hover motion | (a) |
| DQ-4 | The picker card's red eyebrow on navy (#FF290C on the navy card) is about 3.2:1, under WCAG AA 4.5:1 for 18px bold (same problem as in the features doc). | (a) keep as live; (b) switch the eyebrow to light blue on this card; (c) lighten the red | (b) |
| DQ-5 | "Story" card (proof strip): logo box 148 x 80, 18px extra-bold headline, 2px left rule, navy arrow link, no card chrome. No existing pattern. Some cards have no logo or no link on live (bowling, FEC, go-karting). | (a) build as live and show for sign-off; (b) give the cards a white card chrome like the plan cards | (a). Say what happens when the logo is missing (recommend: headline moves to the top) |
| DQ-6 | `benefitListBlock`: 48px icon tile, 2 x 2 items, image in a narrow third column. About 112 icons (28 sections x 4) differ per item on live. | (a) upload one SVG per item as the feature-categories block does; (b) a fixed icon library the editor picks from | (a), and ask for the SVG set from Figma or the site |
| DQ-7 | Off-token tints: #E5EFFF (museums benefits), #EDF4FF (FEC ticketing slider), and the index CTA #EBF2FE where the CTA band offers #CEDFFC. | Snap to the nearest token (#EBF2FE / #F5F8FF; index CTA to #CEDFFC) or keep a one-off colour | Snap to tokens; index CTA to #CEDFFC |
| DQ-8 | Stats on the sub-pages sit on a polygon image (`Background_Polygone 99.png`, `95.png`); the feature-page build used the soft-blue band. | (a) soft blue band as features; (b) add a background image to the stats block | (a) |
| DQ-9 | Bowling QubicaAMF promo is a newer boxed card with an animated decorative stream. | (a) static boxed card (logo lockup, H2, text, link), no animation; (b) rebuild the animation; (c) drop the section | (a) |
| DQ-10 | Index: portrait in the quote card and a static "customer logo wall" image under it, on a page that already shows the logo strip in the hero. | (a) keep both; (b) quote only, no wall; (c) replace the wall with a second logo strip | (b) if you accept the like-for-like deviation, else (a) |
| DQ-11 | Guides page: filter tabs, "More detail" disclosure and the customer-stories slider. | (a) replicate with accessible tabs and native disclosure; (b) show all groups, no tabs | (a) |
| DQ-12 | Padding around the feature picker is 0, 48, 64 or 80px depending on the page, and row blocks use 0 to 80px steps. | (a) like-for-like with existing padding steps; (b) one value for all | (a) |
| DQ-13 | Section headings flip between H2 and H3 on 7 pages (amusement, FEC, museums, trampoline, wake-and-aqua, water, zoos). Are they the same visual size on live? | (a) H2 everywhere, same size; (b) keep the live sizes | (a); confirm |
| DQ-14 | The feature picker shows only a "See all features" link below 768px on live (the 16 icons are hidden). | (a) like live; (b) show a wrapped list on phones | (a); confirm this is intended and not a hidden bug |
| DQ-15 | FAQ background alternates between #EBF2FE (18 pages) and #F5F8FF (6) with no pattern. | (a) like live per page; (b) one tint | (a) |

### 10c. code-reviewer gates

Give the code-reviewer a documents-and-code brief after each batch. The brief: this doc, the batch, `git diff`, and the checks below.

- After I0: allowed-section lists, the catch-all route (404 for unknown, no clash with other `/industries` routes, redirect-parent slugs), query projections match schema field names, drafts in preview, no change to features routes.
- After I1: each block's constrained options (could an editor configure a broken page?), accessibility (alt on the image, decorative icons empty alt, heading level field, FAQ and tabs semantics), tokens used instead of hard-coded colours, story-card and benefit-list behaviour with missing optional fields, no regression on features pages that use `faqBlock`, `comparisonListBlock`, `featureSliderBlock`, `featureIndustrySelectorBlock`, `cardGridBlock` (check the home page, /get-started, /features/capacity-management and one industries page).
- After I2 to I5: one H1 per page, heading order, link validity (the known 301/404 targets are as live), no hard-coded copy in components, images have alt, drafts only.
- After I6 and I7: dark-theme contrast, keyboard use of picker select and tabs, form embedding.

### 10d. ia-architect follow-ups

- **SEO fields (all 29 pages):** copy the live `<title>` and meta description into `seoTitle` and `seoDescription` (not the content `description`), self canonical (no override), `noIndex` false, share image (shared `og.png` for now). Facts already read: 19 titles are over 60 characters (FEC pos-system 74, FEC ticketing-system 70, trampoline ticketing-software 73, FEC 72); 17 descriptions are over 160 characters (max 172: index, FEC ticketing-system, pickleball); `/industries/visitor-attractions-software` has the title "Adventure Park Software | Online Booking, Ticketing & POS", copied from the adventure-parks page. Decide whether to trim or correct on the rebuild. Live copy is not changed by this document.
- **Redirect plan (deliverable 7):** the 5 legacy industry URLs above to their targets; `/industries/<x>/` trailing-slash variants to no-slash; EX-05 two sub-pages keep URLs; legacy internal link targets that 301 on live and appear in these pages (section 12): `/online-ticketing-and-bookings` (21 pages) to `/features/online-ticket-system`, `/hq-accounts` (3), `/features/guest-experience-score` (2), `/integration-partners/` (2). Confirm whether links are rewritten at build or left (D8).
- **Sitemap and page types:** update `page-types.md` PT-06 section order to the real order (hero, logos, proof, benefits, comparison, rows, feature picker, FAQ, CTA) and PT-07 route (catch-all, `industry` document); `section-inventory.md` BLK-13 (results list) now maps to `benefitListBlock`, BLK-20 (industry selector) to the extended `featureIndustrySelectorBlock`; confirm Q-04/Q-06 for the FEC pair (D4).
- **JSON-LD:** PT-05 CollectionPage, PT-06 and PT-07 WebPage; `faqBlock` already emits FAQPage on the 24 FAQ pages.
- **Localisation:** /fr and /de are localised later. Slugs stay as live; the industry picker labels, the feature picker labels and the 134 FAQ answers are the strings that need translation. Not verified: whether /fr or /de versions of any of these pages exist (the crawl found 2 non-blog /fr pages, none under /industries).
- **Governance:** `industry` is owned by marketing; the feature-links list and the index list are shared globals (one edit changes 20 pages and the index).

## 11. Decisions needed from you

| # | Decision | Recommendation |
|---|---|---|
| D1 | Sub-pages in scope here, built last | Yes |
| D2 | Route shape for `/industries/<industry>/<product>`: one catch-all route reading the full slug, or nested route files | Catch-all, consistent with FU-10 and the "one `industry` type" decision |
| D3 | H1 on the headline on all industry heroes (changes the H1 text on 16 pages, since live uses the keyword phrase as H1) | Yes, as features. The title tag keeps the keyword; ia-architect checks each page |
| D4 | FEC guides page: build now (I7), or wait for Q-04/Q-06 | Build last, only after you confirm it stays as its own page. If it merges or redirects, skip N2. **Decided 2026-12-23: it stays as its own page, so I7 goes ahead, after I6** |
| D5 | Index H1: use the existing H2 "Our business is built for your business" (no new copy) | Yes |
| D6 | Reuse `featureIndustrySelectorBlock` for the feature links (retitle it "Icon link picker" in Studio, keep the schema name to avoid a migration) | Yes |
| D7 | Story card links stay plain blog URLs (not `customerStory` references, `/customers/stories` is later) | Yes |
| D8 | Breakages on live: empty hero button on playground-software, `/blog/future-survival` 404 on 3 pages, 301 links on 21 pages. Build as live (as features) or fix targets at build | Build as live for the 301s; fix the two real breakages (empty button to /get-started, 404 card to no link) and list them |

## 12. Known issues found on live (2026-12-20)

Recorded, not fixed.

- **No H1:** `/industries` (hero is an H2).
- **Two H1s:** `/industries/playground-software/play-center-point-of-sale-system` ("PLAYCENTER POINT OF SALE SYSTEM" and "Embrace a modern playcenter POS system").
- **Keyword-as-H1 heroes:** 16 pages style the H1 as an eyebrow and the sales line is an H2; 11 use the headline as H1.
- **Heading levels flip between H2 and H3** for section titles on amusement-and-theme-parks, family-entertainment-center-software, museums, trampoline-parks, wake-and-aqua-parks, water-parks and zoos; trampoline has only 3 H2s on 12 sections. FAQ headings and their question headings are both H3 on pages where the FAQ title is an H3.
- **Dead button:** playground-software hero "Get started" has an empty href.
- **404 link:** `/blog/future-survival` (proof card on axe-throwing, escape-room, laser-tag).
- **Legacy or redirecting internal links:** `/online-ticketing-and-bookings` (301 to `/features/online-ticket-system`) on 21 pages; `/hq-accounts` (301 to `/features/hq-add-on/`, rechecked 2026-12-22; it pointed to `/features/multi-venue-management` when first read) on go-karting, laser-tag, playground; `/features/guest-experience-score` (301) on trampoline and playcenter OT; `/integration-partners/` (301 to `/partners`) in FAQ answers on visitor-attractions and water-parks; `/industries/wake-parks-management-software/` (301) on its own sub-page; two blog tag URLs on the guides page (301; one slug is misspelt "buiness"); `/features/pos/` and other links with a trailing slash on bowling, climbing, wake-and-aqua and water-parks (the standing rule is no trailing slash).
- **Unverified academy links:** `https://academy.roller.software/posa-basics/pos-overview` on FEC pos-system looks like a typo for `pos-basics`; not fetched.
- **Typos and copy:** "ROLLLER" (trampoline pos); "Guest feedbacks" (picker label); row eyebrows that do not match their headings (climbing); mixed-case eyebrows (axe-throwing row, museums FAQ).
- **Alt text:** hero alt on the guides page is the file name; zoos photo alt is "Elevate Trampoline Parks-1"; FEC ticketing reuses images named for playcenters; many logo alts are file names; the skating Amusement Connect image has an empty alt.
- **Wrong `<title>`:** visitor-attractions-software (copied from the adventure-parks page).
- **Dead module:** trampoline-parks-software has two empty pricing-table stubs and a hidden duplicate of the proof copy.
- **Picker labels differ** between the index and the feature pages ("FECs"/"FEC", "Mini golf"/"Minigolf", "Zoos and Aquariums"/"Zoos & Wildlife parks").

## 13. Page by page

Note: "Content row" lists `[image side] eyebrow; heading; button → link`. Link targets are shown as paths. Truncated copy is marked "…". Background hex values are the live section backgrounds. Component names are the mapping decided in section 4.5.

### /industries

Live title: "Attraction Management Software | Solutions for Every Industry". See section 7 for the table.

### /industries/adventure-parks-software

- **Crawl ID / type:** URL-1046, Industry detail (PT-06). **Sanity `industry` document:** exists, empty.
- **Live `<title>`:** Cloud-Based Outdoor Adventure Park Management Software | ROLLER. **H1 on live:** "ADVENTURE PARK MANAGEMENT SOFTWARE". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | H1 (eyebrow-style) "ADVENTURE PARK MANAGEMENT SOFTWARE". H2 "Venue management software purpose-built for outdoor adventure parks". split 8/4. lede "Streamline operations and simplify tasks with…". button Take the leap → /get-started/. image right, alt "Adult on a zipline" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H2 "We work with the best in the business"; cards: "TreeClimb automates 90% of transactions with ROLLE…" → /blog/treeclimb | "Conifox Adventure Park saves 312 hours of party ad…" → /blog/case-study-whoazone; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Discover the benefits of modern, all-in-one adventure park management software. Items: Easy-to-use for both guests and staff; Full-swing, no matter the season; Grow direct sales and improve conversion; Utilize data to boost adventure park ret…. Links: See for yourself → /get-started/; Grow your business → /get-started/; Learn more → /online-ticketing-and-bookings; Increase return visits → /features/crm-experience. bg #EBF2FE |
| 5 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H2 "The industry-leading attractions management software"; columns "ROLLER's Adventure Park Software" / "Other Software"; items [6, 6]; bg #F5F8FF |
| 6 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "DIGITAL WAIVER SOFTWARE"; H2 "Reduce queues and manual paperwork with integrated digital w…"; Explore waivers → /features/digital-waiver-software. bg #F5F8FF |
| 7 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF, pad top: 0px ; bottom: 80px ; |
| 8 | FAQ (5) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Frequently Asked Adventure Park Software Questions"; bg #EBF2FE |
| 9 | Closing CTA | `ctaBandBlock` | H2 "Get your adventure park system to work harder for you"; Get a demo → /get-started/; bg #CEDFFC |

- Hero is the keyword-as-H1 pattern (H1 in eyebrow style, sales line in H2), split 8/4.

### /industries/amusement-and-theme-parks-software

- **Crawl ID / type:** URL-1047, Industry detail (PT-06). **Sanity `industry` document:** exists, empty.
- **Live `<title>`:** Amusement & Theme Park Software: Ticketing, POS & More | ROLLER. **H1 on live:** "Amusement and theme park software that sells more tickets and keeps guests comin". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | eyebrow "AMUSEMENT AND THEME PARK SOFTWARE"; H1 "Amusement and theme park software that sells more tickets and keeps gu…". split 6/6. lede "ROLLER’s all-in-one cloud-based software makes…". button Get started → /get-started/. image right, alt "hero-1" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H3 "We work with the best in the business"; cards: "Lost Island reduced chargebacks by 92% with ROLLER…" → /blog/case-study-lost-island | "Kryal Castle increased ticket sales by 25% with RO…" → /blog/medieval-attraction-kryal-castle-increases…; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H3 Everything you need to grow revenue and delight guests at your park. Items: Maximize revenue and minimize queues; Increase spend per visit with upsells an…; A platform that grows with you; Effortlessly target guests with a flexib…. Links: Explore online bookings → /online-ticketing-and-bookings; Find out more → /features/packages; Get started → /get-started/; Discover CRM features → /features/crm-experience. bg #EBF2FE |
| 5 | Content rows (2) | `standaloneTwoColumnBlock` (rows in one block) | [image right] eyebrow "ALVARADO INTEGRATION"; H2 "No one likes to spend their time waiting in line"; Learn more → /partners/alvarado || [image left] eyebrow "REPORTING AND ANALYTICS"; H2 "Turn insight into impact with ROLLER Analytics"; Explore Analytics → /features/point-of-sale-reports. bg image Vertical-slider-wrapper-cropped.png |
| 6 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H3 "The industry-leading platform for amusement and theme parks"; columns "ROLLER's Amusement & Theme Park Software" / "Other Software"; items [7, 7]; bg #EBF2FE |
| 7 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "DIGITAL WAIVER SOFTWARE"; H2 "Capture more guest data with digital waivers"; Explore waivers → /features/digital-waiver-software. bg #EBF2FE |
| 8 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #EBF2FE, pad top: 0px ; |
| 9 | FAQ (4) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Amusement Park Management Software FAQs"; bg #F5F8FF |
| 10 | Closing CTA | `ctaBandBlock` | H2 "Chat to us about your venue's needs"; Get a demo → /get-started/; bg #CEDFFC |

- Hero is the headline-as-H1 pattern (eyebrow is a separate line), split 6/6, with a longer lede.
- Section headings are H3 on proof, benefits, comparison and the feature picker, H2 elsewhere (heading-level problem, section 12).
- First row block sits on the decorative image `Vertical-slider-wrapper-cropped.png`; FAQ is on light blue #F5F8FF.

### /industries/axe-throwing-software

- **Crawl ID / type:** URL-1049, Industry detail (PT-06). **Sanity `industry` document:** exists, empty.
- **Live `<title>`:** Axe Throwing Software | Booking & POS System for Venues. **H1 on live:** "AXE THROWING SOFTWARE". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | H1 (eyebrow-style) "AXE THROWING SOFTWARE". H2 "Ensure your venue hits its revenue targets with all-in-one axe throwin…". split 7/5. lede "ROLLER’s axe throwing software helps venues ma…". button Get started → /get-started/. image right, alt "Guests enjoying an axe throwin…" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H2 "Supporting leading venues around the world"; cards: ""Since implementing ROLLER, we increased revenue b…" → /blog/geheimdepot | ""We’re saving approximately 20 hours per week with…" → /blog/future-survival; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Explore the benefits of modern, all-in-one axe throwing software. Items: Simplify party and group bookings; Tools to maximize guest safety; Increase average spend; Simple online tools for guests and staff…. Links: Explore party bookings → /features/party-booking-software; Get a demo → /get-started/; Grow your business → /get-started/; Talk to us → /get-started/. bg #EBF2FE |
| 5 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H2 "The industry-leading axe throwing software"; columns "ROLLER's Axe Throwing Software" / "Other Software"; items [7, 7]; bg #F5F8FF |
| 6 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "Manage Multiple Venues with a Centralize…"; H2 "Efficiency at scale for multi-location venues"; Explore HQ → /features/multi-venue-management. bg #F5F8FF |
| 7 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF, pad top: 80px ; bottom: 80px ; |
| 8 | FAQ (4) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Frequently Asked Axe Throwing Software Questions"; bg #EBF2FE |
| 9 | Closing CTA | `ctaBandBlock` | H2 "Free up your time and grow your axe throwing venue with ROLLER’s all-in-one soft…"; Get a demo → /get-started/; bg #CEDFFC |

- Proof card 2 links to `/blog/future-survival`, which answers 404 (also escape-room-software and laser-tag-software).
- Row eyebrow is mixed case ("Manage Multiple Venues with a Centralized HQ …"), not capitals like the others.
- No Sanity-side differences; document exists and is empty.

### /industries/bowling-alley-management-software

- **Crawl ID / type:** URL-1050, Industry detail (PT-06). **Sanity `industry` document:** exists, empty.
- **Live `<title>`:** Bowling Alley Software | Reservations, POS & Guest Management. **H1 on live:** "BOWLING SOFTWARE". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | H1 (eyebrow-style) "BOWLING SOFTWARE". H2 "Strike out the competition with bowling alley management software". split 7/5. lede "Increase revenue, save time, and delight playe…". button Get started → /get-started/. image right, alt "Bowling online ticketing and p…" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H2 "We work with the best in the business"; cards: "Innoflate & Pinz Bowling Group increased revenue p…" → /blog/case-study-pinz | "Bounce Inc saves $25,000 annually with ROLLER" → /blog/case-study-bounce-inc; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Boost your bowling alley's bottom line. Items: Convert more players with online booking…; Easily configure your F&B menu; Evolve your product offering over time; Simple online tools for guests and staff…. Links: Explore online bookings → /online-ticketing-and-bookings; Find out more about F&B → /features/mobile-food-and-beverage-ordering; Let's chat → /get-started/; Get started → /get-started/. bg #EBF2FE |
| 5 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "GUEST FEEDBACK SOFTWARE"; H2 "Make sure your bowlers have a ball"; Explore Guest Experience Score → /features/guest-feedback-software. bg #F5F8FF, pad top: 80px ; bottom: 64px ; |
| 6 | Centred promo (QubicaAMF) | `standaloneOneColumnBlock` (extension, image above) | logo lockup image, H2 "Unify the guest experience", text, link "Learn more" → /partners/qubicaamf; boxed card with animated decorative stream on live; bg #F5F8FF |
| 7 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H2 "The industry leading bowling alley management software"; columns "ROLLER's Bowling Software" / "Other Software"; items [7, 7]; bg #F5F8FF |
| 8 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF, pad top: 48px ; |
| 9 | FAQ (5) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Bowling Alley Management Software FAQs"; bg #EBF2FE |
| 10 | Closing CTA | `ctaBandBlock` | H2 "Make your ticketing solution work harder for your bowling alley"; Get a demo → /get-started/; bg #CEDFFC |

- Hero split 7/5 with a lede.
- The QubicaAMF promo (row 6) is a newer "boxed centred hero" with an animated decorative stream; no other industry page has it (designer question DQ-9).
- Proof card 2 (Bounce Inc) has no logo image on live. (2026-12-23: live now shows the Bounce Inc logo; I4 built with it.)

### /industries/climbing-gyms-software

- **Crawl ID / type:** URL-1051, Industry detail (PT-06). **Sanity `industry` document:** exists, empty.
- **Live `<title>`:** Climbing Gym Software | Memberships, Waivers & POS in One | ROLLER. **H1 on live:** "CLIMBING GYM SOFTWARE FOR BOOKINGS, MEMBERSHIPS AND WAIVERS". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | H1 (eyebrow-style) "CLIMBING GYM SOFTWARE FOR BOOKINGS, MEMBERSHIPS AND WAIVERS". H2 "All-in-one management platform for indoor climbing centers". split 8/4. lede "ROLLER’s climbing gym software helps operators…". button Get started → /get-started/. image right, alt "Software purpose-built for cli…" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H2 "We work with the industry’s best"; cards: "Rockstar Climbing has seen a 25% increase in onlin…" → /blog/rockstar-climbing-increases-online-sales-b… | "“Our payroll cost has decreased with ROLLER. That'…" → /blog/case-study-climbzone; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | Content rows (2) | `standaloneTwoColumnBlock` (rows in one block) | [image left] eyebrow "CONNECT WITH THE LOCAL CLIMBING COMMUNIT…"; H2 "Grow recurring revenue with memberships"; Boost revenue with memberships → /features/membership-management-software || [image right] eyebrow "REPORTING AND ANALYTICS"; H2 "Actionable visual dashboards to help you grow"; Explore Analytics → /features/point-of-sale-reports. bg #EBF2FE, pad top: 80px ; |
| 5 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "ADD-ONS AND EXPANSION"; H2 "Expand your offering, expand revenue"; Let's talk → /get-started/. bg #EBF2FE, pad top: 80px ; bottom: 80px ; |
| 6 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Watch your climbing center sales climb with ROLLER. Items: Grow online revenue; Deliver personalized guest experiences; Track the end-to-end guest journey; Reduce frustration for your guests. Links: Scale your revenue → /online-ticketing-and-bookings; How Rockstar Climbing personalized t… → /blog/guest-flags; Refine your marketing strategy → /features/crm-experience; Streamline the guest experience → /get-started/. bg #F5F8FF |
| 7 | Content rows (2) | `standaloneTwoColumnBlock` (rows in one block) | [image right] eyebrow "INTEGRATED DIGITAL WAIVER SOFTWARE FOR C…"; H2 "Reduce queues and manual paperwork with integrated digital w…"; Explore waivers → /features/digital-waiver-software || [image left] eyebrow "EQUIPMENT HIRE AT POS"; H2 "Sell and track gear hire without slowing the queue"; Explore POS → /features/pos/. bg none, pad top: 80px ; bottom: 80px ; |
| 8 | Comparison | `comparisonListBlock` | eyebrow "COMPARE CLIMBING GYM SOFTWARE PROVIDERS"; H2 "The industry-leading platform for climbing"; columns "ROLLER's Climbing Software" / "Other Software"; items [7, 7]; bg #F5F8FF |
| 9 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF, pad top: 0px ; bottom: 80px ; |
| 10 | FAQ (7) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Frequently Asked Climbing Gym Software Questions"; bg #EBF2FE |
| 11 | Closing CTA | `ctaBandBlock` | H2 "Boost your climbing gym's potential"; Get a demo → /get-started/; bg #CEDFFC |

- Longest core page (11 sections, 5 content rows in 3 blocks, 7 FAQs). Content rows come before the benefits section; every other page puts benefits first.
- Row eyebrows do not match their headings ("CONNECT WITH THE LOCAL CLIMBING COMMUNITY" above "Grow recurring revenue with memberships"); record, do not fix.
- Links `/features/pos/` with a trailing slash. Comparison eyebrow is "COMPARE CLIMBING GYM SOFTWARE PROVIDERS".

### /industries/escape-room-software

- **Crawl ID / type:** URL-1052, Industry detail (PT-06). **Sanity `industry` document:** exists, empty.
- **Live `<title>`:** Escape Room Software | Booking, Scheduling & Ticketing Solution. **H1 on live:** "ESCAPE ROOM MANAGEMENT SOFTWARE". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | H1 (eyebrow-style) "ESCAPE ROOM MANAGEMENT SOFTWARE". H2 "Escape outdated systems with a modern all-in-one platform". split 7/5. lede "There’s no need to spend time decoding complex…". button Get started → /get-started/. image right, alt "escape-room-booking-session-ti…" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H2 "We work with the best in the business"; cards: "Mining Adventure World saves 3 hours of reporting…" → /blog/geheimdepot | "Future Survival saves 20 hours of admin time per w…" → /blog/future-survival; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Unlock new levels of efficiency with ROLLER. Items: Effortless online bookings, ideal for pa…; Boost guest spend; Evolve and grow your offering; Guest data to fuel your marketing strate…. Links: Explore the checkout → /online-ticketing-and-bookings; Grow your revenue → /get-started/; Talk to us → /get-started/; Find out more → /features/crm-experience. bg #EBF2FE |
| 5 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H2 "The industry-leading escape room software"; columns "ROLLER's Escape Room Software" / "Other Software"; items [7, 7]; bg #F5F8FF |
| 6 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "REPORTING AND ANALYTICS"; H2 "Insights to help you grow"; Explore Analytics → /features/point-of-sale-reports. bg #F5F8FF |
| 7 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF, pad top: 80px ; bottom: 80px ; |
| 8 | FAQ (4) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Frequently Asked Escape Room Software Questions"; bg #EBF2FE |
| 9 | Closing CTA | `ctaBandBlock` | H2 "Set your business up for success"; Get a demo → /get-started/; bg #CEDFFC |

- Same proof cards as axe-throwing-software; second card link is the 404 `/blog/future-survival`.

### /industries/family-entertainment-center-software

- **Crawl ID / type:** URL-1053, Industry detail (PT-06). **Sanity `industry` document:** exists, empty.
- **Live `<title>`:** Family Entertainment Center Software | Booking, POS & Ticketing Solution. **H1 on live:** "FAMILY ENTERTAINMENT CENTER SOFTWARE". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | H1 (eyebrow-style) "FAMILY ENTERTAINMENT CENTER SOFTWARE". H2 "Family entertainment center software that boosts bookings and saves ti…". split 7/5. lede "Manage bookings, POS, memberships, and cashles…". button See ROLLER in action → /get-started/. image right, alt "ROLLER family entertainment ce…" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H3 "Cut operating costs with ROLLER"; cards: "“It's five time faster than if we didn't have a di…" → /blog/thrillz | "“Our payroll cost has decreased with ROLLER. That'…" → /blog/case-study-climbzone; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Increase fun and revenue with family entertainment center software. Items: The flexibility you need to fast-track g…; Simplify food & beverage with integrated…; Maximize revenue with online bookings; Save time and streamline FEC operations. Links: Evolve your offering → /get-started/; A recipe for success → /features/mobile-food-and-beverage-ordering; Explore online bookings → /industries/family-entertainment-center-software…; Discover new levels of efficiency → /get-started/. bg #EBF2FE |
| 5 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H2 "The industry-leading platform for family entertainment centers"; columns "ROLLER" / "Other Platforms"; items [5, 5]; bg #F5F8FF |
| 6 | Content rows (2) | `standaloneTwoColumnBlock` (rows in one block) | [image left] eyebrow "AMUSEMENT CONNECT INTEGRATION"; H2 "Increase arcade revenue with cashless card integrations"; Explore the integration → /partners/amusement-connect || [image right] eyebrow "Venue Management for Multi-Location Bran…"; H2 "Centralized efficiency for multi-location family entertainme…"; Discover HQ → /features/multi-venue-management. bg #F5F8FF |
| 7 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF, pad bottom: 80px ; |
| 8 | FAQ (5) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Frequently Asked Questions"; bg #EBF2FE |
| 9 | Closing CTA | `ctaBandBlock` | H2 "Get your family entertainment center software working harder for you"; Get a demo → /get-started/; bg #CEDFFC; plus text |

- Primary FEC page (sitemap Q-04, EX-06). It is the parent of two sub-pages.
- Proof heading is H3 "Cut operating costs with ROLLER"; card 1 (Thrillz) has no logo image.
- Closing CTA has an extra paragraph under the heading.
- Benefits item 3 links to the page itself (`/industries/family-entertainment-center-software`).

### /industries/family-entertainment-centers

- **Crawl ID / type:** URL-1056, Industry detail (PT-06). **Sanity `industry` document:** none yet (create).
- **Live `<title>`:** Expert Guides to Running a Family Entertainment Center | ROLLER. **H1 on live:** "Everything You Need to Know About Running a Profitable Family Entertainment Venu". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | H1 "Everything You Need to Know About Running a Profitable Family Entertainment Venue" (headline-as-H1, no eyebrow); lede "Whether you operate an arcade, go-kart track, trampoline park, or multi-attraction venue…"; no button; image right (alt is the file name); split 6/6; bg white |
| 2 | Guide groups: filter tabs + 4 group cards | `guideGroupsBlock` **NEW** | Tabs "All / BOOST REVENUE / OPEN A NEW VENUE / SMARTER PARTY OPERATIONS / GUEST EXPERIENCE". Each card: side icon (SVG), eyebrow-style H2 (blue #0960F6), H3 headline, text, 3 guide links, "More detail" button that reveals the full list (guide title H3, excerpt, "Read more" link). 5, 7, 4 and 5 guides. Hidden panels per group on live |
| 3 | Recent customer stories (slider) | `testimonialCarouselReference` (a second global Testimonial Carousel with 3 cards; verify the type allows more than one document) | H2 "Recent customer stories"; 3 cards, each logo (SVG), quote "Now what used to take hours takes five minutes to do." (DIG World), "It's quick and easy for me to access ROLLER systems from anywhere…" (Altitude), "It's five times faster than if we didn't have a digital platform…" (Thrillz), "Read the full story" link; 4th item: "Discover how businesses like yours are thriving. Visit our blog to get inspired!" → /blog/tag/trampoline-parks; previous/next arrows; bg none, padding 0 / 80 |
| 4 | Blog promo band | `ctaBandBlock` (dark blue #011840) | H2 "Looking for even more ways to streamline operations, boost revenue, and delight guests?"; button "Explore the ROLLER blog" → /blog; bg #011840; pad-bottom 48 |
| 5 | Closing text + HubSpot form | `standaloneOneColumnBlock` + a form block (gap, see section 5) | H2 "Run your business all from one platform"; text "Purpose-built for growing attractions businesses…"; embedded HubSpot form (target div, form created by script; form ID in the page script, not read further). `bookingFormBlock` has one fixed hero layout so it may not fit; build agent to check |

- One-off page, not on the industry template (EX-06). A guides hub: tabbed groups of blog guides, a customer-stories slider, a navy "explore the blog" band and a closing HubSpot form. The same `blog-group-cards` module is on 3 other live pages (two `/blog/industries/…` hubs and `/resources/featured`).
- Group card lists on live: 3 links shown per card, then "More detail" opens the full list (5, 7, 4 and 5 guides = 21).
- Two guide links are `/blog/tag/…` URLs that 301 (one slug has a typo, "buiness").
- Page is a later merge or redirect candidate (Q-04); build last and only if it stays (decision D4).

### /industries/go-karting

- **Crawl ID / type:** URL-1057, Industry detail (PT-06). **Sanity `industry` document:** exists, empty.
- **Live `<title>`:** Go-Karting Software | Online Booking, POS & Guest Management. **H1 on live:** "GO-KART SOFTWARE". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | H1 (eyebrow-style) "GO-KART SOFTWARE". H2 "Turbocharge growth with our software for go-karting tracks". split 7/5. lede "With a proven track record in the industry, RO…". button Get started → /get-started/. image right, alt "Go kart features" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H2 "Grow your go-karting business with ROLLER"; cards: "“With ROLLER we now book 75% of birthday parties o…" → /blog/case-study-amp-up-action-park | "“ROLLER genuinely made a massive improvement to ou…" → ; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Discover the benefits of modern, all-in-one go-karting track management software. Items: Accelerate your online revenue; Built for go-karting venues; The flexibility you need to fast-track g…; Simplify party and group bookings. Links: Explore online bookings → /online-ticketing-and-bookings; Contact us → /get-started/; Get started → /hq-accounts; Learn more about party bookings → /features/party-booking-software. bg #EBF2FE |
| 5 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H2 "The industry leading go-kart management software"; columns "ROLLER's go-karting software" / "Other software"; items [6, 6]; bg #F5F8FF |
| 6 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image right] eyebrow "DIGITAL WAIVER SOFTWARE"; H2 "Reduce queues and manual paperwork with integrated digital w…"; Explore waivers → /features/digital-waiver-software. bg #F5F8FF |
| 7 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF, pad bottom: 80px ; |
| 8 | FAQ (7) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Frequently Asked Go Kart Software Questions"; bg #EBF2FE |
| 9 | Closing CTA | `ctaBandBlock` | H2 "Pick up the pace with your ticketing system"; Get a demo → /get-started/; bg #CEDFFC |

- Crawl tags this page template `home`; markup is the same industry layout. Hero is eyebrow-H1 pattern, split 7/5, with a lede paragraph.
- Benefits item 3 links to `/hq-accounts` (301 to `/features/hq-add-on/`, rechecked 2026-12-22).
- Proof card 2 (Gridline Racing) has no link and no story URL on live.

### /industries/ice-skating

- **Crawl ID / type:** URL-1058, Industry detail (PT-06). **Sanity `industry` document:** exists, empty.
- **Live `<title>`:** Ice Rink Management Software: Scheduling, Ticketing & POS | ROLLER. **H1 on live:** "ICE RINK MANAGEMENT SOFTWARE". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | H1 (eyebrow-style) "ICE RINK MANAGEMENT SOFTWARE". H2 "Simplify scheduling, bookings, and POS with ice rink software". split 8/4. lede "ROLLER’s all-in-one platform helps skating rin…". button Get started → /get-started/. image right, alt "Ice-Skating-Management-Softwar…" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H2 "We work with the best in the business"; intro "ROLLER works with skating rinks all over the world…"; cards: "“You're constantly putting out fires, managing 50…" → /blog/case-study-skateworld | "“It's exceeded budgeted targets. We've gone from o…" → /blog/bh-live-exceeds-targets-with-roller; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | Content rows (2) | `standaloneTwoColumnBlock` (rows in one block) | [image left] eyebrow "ONLINE BOOKING AND SCHEDULING"; H2 "Turn your website into a 24/7 sales channel"; Explore online checkout → /online-ticketing-and-bookings || [image right] eyebrow "PARTY AND GROUP BOOKINGS"; H2 "Reduce time to complete a party booking by 30%"; Explore party booking software → /features/party-booking-software. bg #EBF2FE, pad top: 80px ; |
| 5 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Achieve speedy return on investment for your ice skating rink. Items: Effortlessly increase revenue; Streamline operations; Boost customer loyalty with memberships; Simplify transactions with POS. Links: Boost your revenue → /online-ticketing-and-bookings; Explore self-service tools → /blog/must-have-self-service-guest-experiences; Explore membership software → /features/membership-management-software; Discover POS software → /features/pos. bg #EBF2FE |
| 6 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "GROUPS, CLASSES, AND EVENTS"; H2 "Simplify group bookings and special events"; Explore group bookings → /features/party-booking-software. bg #EBF2FE |
| 7 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H2 "The industry-leading platform for ice skating rinks"; columns "ROLLER's skating software" / "Other software"; items [7, 7]; bg #F5F8FF |
| 8 | Content rows (2) | `standaloneTwoColumnBlock` (rows in one block) | [image left] eyebrow "REPORTING AND ANALYTICS SOFTWARE"; H2 "Analytics dashboards that drive smarter rink decisions"; Explore Analytics → /features/point-of-sale-reports || [image right] eyebrow "DIGITAL WAIVER SOFTWARE"; H2 "Reduce queues and manual paperwork with integrated digital w…"; Explore waivers → /features/digital-waiver-software. bg #F5F8FF |
| 9 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF, pad bottom: 80px ; |
| 10 | FAQ (7) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Frequently Asked Ice Skating Rink Software Questions"; bg #EBF2FE |
| 11 | Closing CTA | `ctaBandBlock` | H2 "Transform your ice skating rink"; Get a demo → /get-started/; bg #CEDFFC |

- Proof section has an intro paragraph under the heading. Content rows come before the benefits section (like climbing-gyms-software and skating-rink-software).
- Hero uses a `.webp` image; 7 FAQs.

### /industries/laser-tag-software

- **Crawl ID / type:** URL-1059, Industry detail (PT-06). **Sanity `industry` document:** none yet (create).
- **Live `<title>`:** Laser Tag Software for Modern Attractions | ROLLER. **H1 on live:** "LASER TAG SOFTWARE & VENUE MANAGEMENT PLATFORM". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | H1 (eyebrow-style) "LASER TAG SOFTWARE & VENUE MANAGEMENT PLATFORM". H2 "All-in-one laser tag booking, POS and venue management software". split 8/4. lede "Boost revenue, save time, and deliver memorabl…". button Get started → /get-started/. image right, alt "Laser tag session booking" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H2 "Trusted by 3,500+ attractions worldwide"; intro "The tools your venue needs to operate efficiently…"; cards: ""ROLLER’s platform has been a game-changer for us.…" → /blog/customer-story-battle-house-laser-tag-incr… | "“The time saving alone has made ROLLER worth it. W…" → /blog/future-survival; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Discover the advantages of a modern laser tag management platform. Items: Simple online party bookings; Stay competitive with the latest tech; Integrated laser tag POS for F&B and ret…; Flexible session and package management. Links: Explore party booking software → /features/party-booking-software; Get started → /get-started/; Find out more about POS → /features/pos; Book a demo → /get-started/. bg #EBF2FE |
| 5 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H2 "The industry-leading laser tag software"; columns "ROLLER's laser tag software" / "Other software"; items [6, 6]; bg #F5F8FF |
| 6 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "CENTRALIZED OPERATIONS FOR MULTI-LOCATIO…"; H2 "Scale your laser tag business without adding complexity"; Explore HQ → /hq-accounts. bg #F5F8FF |
| 7 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF, pad bottom: 80px ; |
| 8 | FAQ (6) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Frequently Asked Laser Tag Software Questions"; bg #EBF2FE |
| 9 | Closing CTA | `ctaBandBlock` | H2 "Power your laser tag venue with ROLLER’s modern software"; Get a demo → /get-started/; bg #CEDFFC |

- No Sanity document exists yet (create).
- Proof card 2 links to the 404 `/blog/future-survival`; benefits and HQ row link to `/hq-accounts` (301).
- Proof heading "Trusted by 3,500+ attractions worldwide" has an intro paragraph.

### /industries/mini-golf

- **Crawl ID / type:** URL-1060, Industry detail (PT-06). **Sanity `industry` document:** exists, empty.
- **Live `<title>`:** Mini Golf Software | POS, Bookings & Membership Management. **H1 on live:** "MINI GOLF MANAGEMENT SOFTWARE". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | H1 (eyebrow-style) "MINI GOLF MANAGEMENT SOFTWARE". H2 "Chip away at inefficiencies and streamline your mini golf course opera…". split 7/5. lede "ROLLER provides you with the key tools and sof…". button Get started → /get-started/. image right, alt "venue management software purp…" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H2 "Trusted by leisure and attractions venues around the world"; intro "Our global team of experts is here to help you gro…"; cards: "Wanneroo Botanic Gardens Mini Golf reduced party a…" → /blog/wanneroo-mini-golf | "Amaze World reduced inventory management time by 5…" → /blog/amaze-world; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Simple online tools for happy putters. Items: Keep staff and guests smiling; Level up your game with online sales; Full-swing, all year round; Change the course of your business. Links: Improve your staff and guest experie… → /features; Explore online ticketing → /online-ticketing-and-bookings; Grow your mini golf course → /get-started/; Boost revenue → /get-started/. bg #EBF2FE |
| 5 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H2 "We’re more than on par with the competition"; columns "ROLLER's mini golf software" / "Other software"; items [7, 7]; bg #F5F8FF |
| 6 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "GUEST FEEDBACK SOFTWARE"; H2 "Deliver exceptional guest experiences"; Explore Guest Experience Score → /features/guest-feedback-software/. bg #F5F8FF |
| 7 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF, pad bottom: 80px ; |
| 8 | FAQ (5) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Frequently Asked Questions"; bg #EBF2FE |
| 9 | Closing CTA | `ctaBandBlock` | H2 "Elevate your mini golf experience"; Get a demo → /get-started/; bg #CEDFFC |

- Proof has an intro paragraph. Benefits item 1 links to `/features` (the index).
- Guest-feedback row links `/features/guest-feedback-software/` with a trailing slash.
- The live URL `/industries/mini-golf%20` (trailing space) 301s here (redirect plan).

### /industries/museums-software

- **Crawl ID / type:** URL-1062, Industry detail (PT-06). **Sanity `industry` document:** exists, empty.
- **Live `<title>`:** Museum Booking, POS, and Membership Software | ROLLER. **H1 on live:** "ROLLER’s all-in-one museum software is a work of art". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | eyebrow "MUSEUM SOFTWARE FOR TICKETING, MEMBERSHIPS AND MOR…"; H1 "ROLLER’s all-in-one museum software is a work of art". split 7/5. lede "We help museums around the world sell more tic…". button Get started → /get-started/. image right, alt "Museum online booking and tick…" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H3 "Trusted by museums worldwide"; cards: "ExpERIEnce Children's Museum sold $60,000 in gift…" → /blog/erie-museum | "Museum of Play and Art expands admission offerings…" → /blog/museum-of-play-and-art-expands-admission-o…; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H3 Expertly curated to help your museum increase revenue. Legacy markup (not the results-list module), same shape: 4 items with title, text, link, image right. Links: Discover our online checkout → /online-ticketing-and-bookings; Let's chat → /get-started/; Explore packages → /features/packages; Get a demo → /get-started/. bg #E5EFFF |
| 5 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "REPORTING AND ANALYTICS"; H2 "Smarter business decisions"; Explore Analytics → /features/point-of-sale-reports. bg #F5F8FF |
| 6 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H3 "Museum management features built for the whole visitor journey"; columns "ROLLER's Museum Software" / "Other Software"; items [7, 7]; bg #F5F8FF |
| 7 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image right] eyebrow "GUEST FEEDBACK SOFTWARE"; H2 "Collect, analyze, and action your guests' feedback"; Explore Guest Experience Score → /features/guest-feedback-software/. bg #F5F8FF |
| 8 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF, pad top: 0px ; |
| 9 | FAQ (6) | `faqBlock` | eyebrow "Questions from Museum Operators, Answered"; H2 "Museum Management Software FAQs"; bg #EBF2FE |
| 10 | Closing CTA | `ctaBandBlock` | H2 "Get started with museum ticketing software today"; Get a demo → /get-started/; bg #CEDFFC |

- Hero is the headline-as-H1 pattern with a lede; split 7/5.
- Benefits section is the legacy 4-bullets markup (same content shape) on #E5EFFF, a tint that is not a token.
- FAQ eyebrow is mixed case "Questions from Museum Operators, Answered".
- Section headings mix H2 and H3.

### /industries/pickleball-software

- **Crawl ID / type:** URL-1063, Industry detail (PT-06). **Sanity `industry` document:** none yet (create).
- **Live `<title>`:** Pickleball Software | POS, Membership & Waiver Management. **H1 on live:** "PICKLEBALL MANAGEMENT SOFTWARE". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | H1 (eyebrow-style) "PICKLEBALL MANAGEMENT SOFTWARE". H2 "Serve up a seamless guest experience". split 7/5. lede "ROLLER’s all-in-one pickleball software gives…". button Get started → /get-started/. image right, alt "Pickleball management software" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H2 "A trusted partner for operators globally"; cards: "Elevate generated $2 million in membership revenue…" → /blog/case-study-elevate | "ClimbZone reduced payroll costs by $15k per year w…" → /blog/case-study-climbzone; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Ace venue management features. Items: Boost your online sales; Convert visitors into loyal members; Reduce operating costs; Streamline sports bookings. Links: Explore online bookings → /online-ticketing-and-bookings; Explore memberships → /features/membership-management-software; Get a demo → /get-started/; Explore group bookings → /features/party-booking-software. bg #EBF2FE |
| 5 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H2 "The industry-leading pickleball software"; columns "ROLLER's Pickleball Software" / "Other Software"; items [6, 6]; bg #F5F8FF |
| 6 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF, pad top: 80px ; bottom: 80px ; |
| 7 | FAQ (3) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Frequently Asked Pickleball Software Questions"; bg #EBF2FE |
| 8 | Closing CTA | `ctaBandBlock` | H2 "Elevate your game"; Get a demo → /get-started/; bg #CEDFFC |

- Shortest page: 8 sections, no content rows. No Sanity document exists yet (create).
- Features picker has 80px padding above and below (others 0 to 64).

### /industries/playground-software

- **Crawl ID / type:** URL-1066, Industry detail (PT-06). **Sanity `industry` document:** exists, empty.
- **Live `<title>`:** Indoor Playground & Soft Play Center Software | POS & Booking System. **H1 on live:** "INDOOR PLAYGROUND AND SOFT PLAY CENTER SOFTWARE". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | H1 (eyebrow-style) "INDOOR PLAYGROUND AND SOFT PLAY CENTER SOFTWARE". H2 "Manage bookings, POS, and parties in one platform for playcenters". split 7/5. lede "ROLLER’s indoor playground and soft play softw…". button Get started → (empty link). image right, alt "Playcenter software" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H2 "Grow your playcenter with ROLLER"; cards: "“We’re getting a lot of online bookings and are ma…" → /blog/lollipops-playland-increases-sales-with-ro… | "“When you’re running a huge business, you want aut…" → /blog/case-study-chipmunks; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H2 All-in-one indoor playground POS and booking software. Items: Simple online tools for guests and staff; Saves busy operators time; Boost revenue with memorable experiences; Reduce party booking time by 30%. Links: Explore online bookings → /industries/playcenter-software/online-ticketing…; Experience cloud-based simplicity → /get-started/; Improve your operations → /get-started/; Streamline your parties → /. bg #EBF2FE |
| 5 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H2 "The industry-leading platform for playcenters"; columns "ROLLER's playground software" / "Other software"; items [6, 6]; bg #F5F8FF |
| 6 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "UPGRADE TO AN HQ ACCOUNT"; H2 "Efficiency at scale for multi-location playcenters"; Explore HQ → /hq-accounts. bg #F5F8FF |
| 7 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF, pad bottom: 80px ; |
| 8 | FAQ (5) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Frequently asked playground software questions"; bg #EBF2FE |
| 9 | Closing CTA | `ctaBandBlock` | H2 "Elevate the guest experience at your indoor playground and soft play center"; Get a demo → /get-started/; bg #CEDFFC |

- Hero button "Get started" has an empty href on live (dead button).
- Benefits item 4 "Streamline your parties" links to the home page `/`; item 1 links to the sub-page `/industries/playcenter-software/online-ticketing-system`.
- HQ row links `/hq-accounts` (301).
- The live URL `/industries/playcenter-software` 301s here.

### /industries/skating-rink-software

- **Crawl ID / type:** URL-1068, Industry detail (PT-06). **Sanity `industry` document:** exists, empty.
- **Live `<title>`:** Roller Skating Rink Management Software | ROLLER. **H1 on live:** "ROLLER SKATING RINK MANAGEMENT SOFTWARE". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | H1 (eyebrow-style) "ROLLER SKATING RINK MANAGEMENT SOFTWARE". H2 "One platform to run every part of your roller skating rink". split 8/4. lede "ROLLER's skating rink management software give…". button Get started → /get-started/. image right, alt "Skate ahead of the competition…" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H2 "We work with the best in the business"; cards: "“We're drawing repeat customers in way more than w…" → /blog/case-study-skateworld | "“ROLLER’s ability to book sessions and manage waiv…" → /blog/pigeons-roller-rink-enhances-booking-exper…; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "PARTY AND GROUP BOOKINGS"; H2 "Reduce the time to complete a party booking by 30%"; Explore ROLLER’s party booking softw… → /features/party-booking-software. bg #EBF2FE |
| 5 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Four ways ROLLER helps your rink run better and earn more. Items: Sell tickets, memberships and sessions t…; Cut admin costs with self-service tools…; Build recurring revenue with automated m…; Increase spend per visit with integrated…. Links: Boost your revenue → /online-ticketing-and-bookings; Explore self-service guest experienc… → /blog/must-have-self-service-guest-experiences; Grow your community → /features/membership-management-software; Get a demo → /get-started/. bg #F5F8FF |
| 6 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "SPORT BOOKINGS AND EVENTS"; H2 "Simplify group and event management"; Explore group bookings → /features/party-booking-software. bg #EBF2FE |
| 7 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H2 "The industry-leading platform for roller skating rinks"; columns "ROLLER's Roller Skating Software" / "Other Software"; items [6, 6]; bg #F5F8FF |
| 8 | Content rows (2) | `standaloneTwoColumnBlock` (rows in one block) | [image left] eyebrow "AMUSEMENT CONNECT INTEGRATION"; H2 "Save time with integrated cashless cards"; Explore the Amusement Connect integr… → /partners/amusement-connect || [image right] eyebrow "DIGITAL WAIVER SOFTWARE"; H2 "Reduce queues and manual paperwork with integrated digital w…"; Explore digital waivers → /features/digital-waiver-software. bg #F5F8FF |
| 9 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF, pad bottom: 80px ; |
| 10 | FAQ (7) | `faqBlock` | eyebrow "ROLLER SKATING RINK QUESTIONS?"; H2 "Your Roller Skating Rink Management Questions Answered"; bg #EBF2FE |
| 11 | Closing CTA | `ctaBandBlock` | H2 "Enhance your roller skating rink's performance"; Get a demo → /get-started/; bg #CEDFFC |

- 4 content rows in 3 blocks, benefits in the middle. The Amusement Connect row image has an empty alt.
- FAQ eyebrow is "ROLLER SKATING RINK QUESTIONS?"; 7 FAQs.

### /industries/trampoline-parks-software

- **Crawl ID / type:** URL-1070, Industry detail (PT-06). **Sanity `industry` document:** published, 11 legacy `columnsBlock` sections (to be replaced).
- **Live `<title>`:** Trampoline Park Software | Bookings, Waivers & POS in One Platform. **H1 on live:** "TRAMPOLINE PARK SOFTWARE". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | H1 (eyebrow-style) "TRAMPOLINE PARK SOFTWARE". H2 "All-in-one trampoline park software that helps your revenue soar". split 7/5. lede "ROLLER’s trampoline park software is trusted b…". button Get started → /get-started/. image right, alt "Hero min" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H3 "Everything trampoline park operators need in one platform"; cards: "“It’s quick and easy to access ROLLER from anywher…" → /blog/case-study-altitude | "“We’ve seen our spend per guest on parties go up f…" → /blog/airborne-trampoline-park; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H3 Jumpstart your profits and elevate your trampoline park's guest experience. Legacy markup (not the results-list module), same shape: 4 items with title, text, link, image right. Links: Explore online ticketing → /industries/trampoline-parks-software/ticketing-…; Unlock better guest experiences → /get-started/; Book a demo → /get-started/; Discover HQ features → /features/multi-venue-management. bg #EBF2FE |
| 5 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "MEMBERSHIPS"; H3 "Automated recurring revenue"; Explore memberships → /features/membership-management-software. bg #F5F8FF, pad top: 80px ; bottom: 80px ; |
| 6 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H3 "The industry-leading platform for trampoline parks"; columns "ROLLER's trampoline park software" / "Other software"; items [5, 5]; bg #EBF2FE |
| 7 | Content row (1) | `standaloneTwoColumnBlock` (row) | eyebrow "GUEST FEEDBACK SOFTWARE"; H3 "Collect, analyze, and action your guests' feedback"; Explore the Guest Experience Score → /features/guest-experience-score; image right; bg #EBF2FE |
| 8 | (Empty pricing stub) | none | Header cells only (Starter / Growth / Accelerator / Enterprise), no rows. Not rebuilt. |
| 9 | (Empty pricing stub) | none | Header cells only (Starter / Growth / Accelerator / Enterprise), no rows. Not rebuilt. |
| 10 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF, pad top: 80px ; bottom: 0px ; |
| 11 | FAQ (6) | `faqBlock` | eyebrow "NEED SOME HELP?"; H3 "Frequently Asked Trampoline Park Software Questions"; bg #F5F8FF |
| 12 | Closing CTA | `ctaBandBlock` | H2 "Level up your trampoline park software"; Get a demo → /get-started/; bg #CEDFFC |

- The oldest page: legacy markup for the benefits section, two empty pricing-table stubs (Starter, Growth, Accelerator, Enterprise headings only) and a hidden duplicate of the proof copy. Not rebuilt.
- Most section headings are H3; only the hero, logo strip and CTA are H2.
- Guest-feedback row links `/features/guest-experience-score` (301 to `/features/guest-feedback-software`).
- The Sanity document holds 11 legacy `columnsBlock` sections.
- `/industries/trampoline-parks` 301s here.

### /industries/visitor-attractions-software

- **Crawl ID / type:** URL-1073, Industry detail (PT-06). **Sanity `industry` document:** exists, empty.
- **Live `<title>`:** Adventure Park Software | Online Booking, Ticketing & POS. **H1 on live:** "VISITOR ATTRACTION SOFTWARE". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | H1 (eyebrow-style) "VISITOR ATTRACTION SOFTWARE". H2 "Make your attraction a must-see destination with ROLLER’s modern softw…". split 7/5. lede "We help visitor attractions around the globe u…". button Get Started → /get-started/; Watch video → (empty link). image right, alt "1. Hero-3" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H2 "We work with the best in the business"; cards: "Skyline Enterprises switched to ROLLER to leverage…" → /blog/skyline-enterprises-goes-live-with-roller-… | "Kryal Castle increases ticket sales by 25% after m…" → /blog/medieval-attraction-kryal-castle-increases…; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Expertly designed to help your visitor attraction grow online sales and improve…. Items: Optimize online conversion rate; Group bookings and tours made easy; Increase spend per visitor with add-ons; Say goodbye to juggling disjointed tools. Links: Discover the online checkout → /online-ticketing-and-bookings; Learn about group bookings → /features/party-booking-software; Explore POS → /features/pos; Let's chat → /get-started/. bg #EBF2FE |
| 5 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H2 "The industry-leading visitor attraction software"; columns "ROLLER's Visitor Attraction Software" / "Other Software"; items [5, 5]; bg #F5F8FF |
| 6 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "GUEST FEEDBACK SOFTWARE"; H2 "Collect, analyze, and action your visitor's feedback"; Explore Guest Experience Score → /features/guest-feedback-software. bg #F5F8FF |
| 7 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF, pad top: 0px ; bottom: 80px ; |
| 8 | FAQ (4) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Frequently Asked Visitor Attraction Software Questions"; bg #F5F8FF |
| 9 | Closing CTA | `ctaBandBlock` | H2 "Make your ticketing solution work harder for your visitor attraction"; Get a demo → /get-started/; bg #CEDFFC |

- Hero has two buttons: "Get Started" and "Watch video" (a Wistia popover, video ID `9qmpxwmo3g`; the link has an empty href).
- Live `<title>` is "Adventure Park Software | Online Booking, Ticketing & POS", copied from the adventure-parks page (SEO follow-up).
- An FAQ answer links `/integration-partners/` (301 to `/partners`).

### /industries/wake-and-aqua-parks-management-software

- **Crawl ID / type:** URL-1074, Industry detail (PT-06). **Sanity `industry` document:** exists, empty.
- **Live `<title>`:** Aqua Park Management Software | Booking, POS & Waivers. **H1 on live:** "Make a splash with software for wake and aqua parks". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | eyebrow "WAKE AND AQUA PARK SOFTWARE"; H1 "Make a splash with software for wake and aqua parks". split 7/5. lede "Keep your sales strong all year round with ROL…". button Get started → /get-started/. image right, alt "WAKE AND AQUA PARKS" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H3 "We work with the best in the business"; cards: "GC Aqua Park grew online reviews by 567% in 12 mon…" → /blog/gc-aqua-park | "WhoaZone reduced admin time by 50% after switching…" → /blog/case-study-whoazone; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Wave goodbye to inefficiency. Items: Simple online tools for guests and staff; Grow your revenue, no matter the season; Less paperwork = fewer lines at the coun…; Save time with a tool that works every t…. Links: Check out the online checkout → /online-ticketing-and-bookings; Let's chat → /get-started/; Explore POS → /features/pos; Get a demo → /get-started/. bg #EBF2FE |
| 5 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H3 "The industry leading wake and aqua park management software"; columns "ROLLER's Wake & Aqua Park Software" / "Other Software"; items [8, 8]; bg #F5F8FF |
| 6 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "DIGITAL WAIVER SOFTWARE"; H2 "Process more guests in less time with integrated digital wai…"; Explore waivers → /features/digital-waiver-software. bg #F5F8FF |
| 7 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF, pad top: 0px ; |
| 8 | FAQ (5) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Aqua and Wake Park Management Software FAQs"; bg #EBF2FE |
| 9 | Closing CTA | `ctaBandBlock` | H2 "Maximize ROI at your wake or aqua park"; Get a demo → /get-started/; bg #CEDFFC |

- Hero is the headline-as-H1 pattern. Links `/features/pos/` with a trailing slash.
- `/industries/wake-parks-management-software` 301s here; its sub-page keeps the old parent in the URL (EX-05).

### /industries/water-parks-management-software

- **Crawl ID / type:** URL-1077, Industry detail (PT-06). **Sanity `industry` document:** exists, empty.
- **Live `<title>`:** Water Park Management Software | Ticketing, POS & Capacity Control. **H1 on live:** "Slide into success with ROLLER’s software for water parks". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | eyebrow "WATER PARK SOFTWARE"; H1 "Slide into success with ROLLER’s software for water parks". split 7/5. lede "ROLLER’s easy-to-use water park software equip…". button Get started → /get-started/. image right, alt "Water park management software" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `cardGridBlock` (extension, Story cards) then `reviewBadges` | H3 "We work with the best in the business"; cards: "Lost Island reduced chargebacks by 92% with ROLLER…" → /blog/case-study-lost-island | "Paqua Park trains new staff in 5 minutes with ROLL…" → /blog/paqua-park; badges caption "Check out our consistently high industry ratings:" + 6 badges; bg #F5F8FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Make waves in the market. Items: Increase revenue, decrease queues; Increase spend per visit; Grow with ROLLER’s flexible software; Flexible CRM makes targeting guests effo…. Links: Explore capacity management → /features/capacity-management; Find out more about POS → /features/pos; Chat with us → /get-started/; Explore CRM → /features/crm-experience. bg #EBF2FE |
| 5 | Content rows (2) | `standaloneTwoColumnBlock` (rows in one block) | [image right] eyebrow "ALVARADO INTEGRATION"; H2 "Automate access to reduce long lines and wait times"; Learn more → /partners/alvarado || [image left] eyebrow "REPORTING AND ANALYTICS"; H2 "Turn insight into impact with Analytics"; Explore Analytics → /features/point-of-sale-reports. bg image Vertical-slider-wrapper-cropped.png |
| 6 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H3 "The industry-leading water park software"; columns "ROLLER's Water Park Software" / "Other Software"; items [7, 7]; bg #EBF2FE |
| 7 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "DIGITAL WAIVER SOFTWARE"; H2 "Speed up check-in with digital waivers"; Explore waivers → /features/digital-waiver-software. bg #EBF2FE |
| 8 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #EBF2FE, pad top: 0px ; |
| 9 | FAQ (5) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Water Park Management Software FAQs"; bg #F5F8FF |
| 10 | Closing CTA | `ctaBandBlock` | H2 "Grow revenue at your water park"; Get a demo → /get-started/; bg #CEDFFC |

- Hero is the headline-as-H1 pattern. First row block on `Vertical-slider-wrapper-cropped.png`; FAQ on #F5F8FF.
- An FAQ answer links `/integration-partners/` (301); links `/features/pos/` with a trailing slash.

### /industries/zoos-management-software

- **Crawl ID / type:** URL-1078, Industry detail (PT-06). **Sanity `industry` document:** exists, empty.
- **Live `<title>`:** Zoo & Aquarium Software | Ticketing, Membership & POS Tools. **H1 on live:** "Make your park wildly successful with aquarium and zoo software". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | eyebrow "AQUARIUM AND ZOO SOFTWARE"; H1 "Make your park wildly successful with aquarium and zoo software". split 8/4. lede "In an industry where every dollar counts, ROLL…". button Get started → /get-started/. image right, alt "Family at aquarium exhibit" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Proof: stories + review badges | `standaloneTwoColumnBlock` (quote + review badges + photo) | H2 "Oakvale Wildlife Park increased animal encounter sales by 300%"; story link Read the full story → /blog/oakvale; review badges; photo right; bg #F5F8FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Robust animal park software to keep visitors coming back again and again. Items: Turn visitors into members of your pack; Group bookings and tours made easy; Animal encounters without the monkey bus…; Increase spend per visitor with add-ons. Links: Explore memberships → /features/membership-management-software; Learn more about group bookings → /features/party-booking-software; Look closer at the online checkout → /online-ticketing-and-bookings; Find out more about F&B → /features/mobile-food-and-beverage-ordering. bg #EBF2FE |
| 5 | Comparison | `comparisonListBlock` | eyebrow "HOW WE COMPARE"; H3 "The modern software solution for zoos and aquariums"; columns "ROLLER's Aquarium & Zoo Software" / "Other Platforms"; items [7, 7]; bg #F5F8FF |
| 6 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "DIGITAL WAIVER SOFTWARE"; H2 "Speed up check-in with digital waivers"; Explore waivers → /features/digital-waiver-software. bg #F5F8FF |
| 7 | Features picker | `featureIndustrySelectorBlock` (extension, features list) | eyebrow "DESIGNED TO GROW WITH YOUR BUSINESS"; H3 "Explore all of ROLLER's features"; 16 feature links + "See all features" → /features; bg #F5F8FF |
| 8 | FAQ (5) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Frequently Asked Aquarium & Zoo Software Questions"; bg #EBF2FE |
| 9 | Closing CTA | `ctaBandBlock` | H2 "Get more from your aquarium & zoo ticketing system"; Get a demo → /get-started/; bg #CEDFFC |

- Proof is a single case study, not the two-card strip: H2 headline, one link, review badges and a photo whose alt is "Elevate Trampoline Parks-1" (wrong venue).

## Industry x product pages (SM-06, 7)

### /industries/family-entertainment-center-software/pos-system

- **Crawl ID / type:** URL-1054, Industry x product sub-page (PT-07). **Sanity `industry` document:** none yet (create).
- **Live `<title>`:** FEC POS System | All-in-One Point of Sale for Family Entertainment Centers. **H1 on live:** "Transforming FEC efficiency with POS systems". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | eyebrow "FEC POINT OF SALE SYSTEM"; H1 "Transforming FEC efficiency with POS systems". split 5/7. lede "ROLLER’s point of sale software helps family e…". button Get started → /get-started/. image right, alt "POS FEC" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Family entertainment center POS system benefits. Items: Increased efficiency; Reduced wait times; Accurate reporting; Better guest data management. Links: Explore POS → /features/pos; Get a demo → /get-started/; Get started → /get-started/; Learn more about POS → /features/pos. bg #F5F8FF |
| 4 | Content rows (2) | `standaloneTwoColumnBlock` (rows in one block) | [image left] eyebrow "INCREASE REVENUE"; H2 "Boost spend per head"; Explore POS → academy.roller.software/pos-basics/login-to-pos || [image right] eyebrow "INDUSTRY-LEADING SOLUTION"; H2 "Choosing the right POS system for your family entertainment…"; 5-item list; See POS in action → academy.roller.software/posa-basics/pos-overview. bg #EBF2FE |
| 5 | Customer story | `standaloneTwoColumnBlock` (quote + review badges + photo) | eyebrow "AMP UP ACTION PARK"; H2 ""Booking birthday parties online with ROLLER is a seamless process. Th…"; link Check out the customer story → /blog/case-study-amp-up-action-park; G2 + Capterra badges (2, inline); photo; bg #F5F8FF |
| 6 | Closing text + button | `standaloneOneColumnBlock` (soft blue) | H3 "Upgrade your family entertainment center with a modern POS system"; 2 paragraphs; Get started → /get-started/; bg #EBF2FE |

- Sub-page, "product tour" hero (5/7 split, text column narrower). No FAQ, no stats. Ends with a customer story and a closing text block instead of the CTA band.
- Row links go to academy.roller.software (`/pos-basics/login-to-pos`, `/posa-basics/pos-overview`); the second looks like a typo ("posa"), not fetched.
- Not the same eyebrow pattern as the parent: eyebrow is a separate line above the H1.

### /industries/family-entertainment-center-software/ticketing-system

- **Crawl ID / type:** URL-1055, Industry x product sub-page (PT-07). **Sanity `industry` document:** none yet (create).
- **Live `<title>`:** FEC Ticketing System | Sell Tickets Online & Reduce Queues with ROLLER. **H1 on live:** "Online ticketing built for family entertainment centers". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | eyebrow "FAMILY ENTERTAINMENT CENTER ONLINE TICKETING SYSTE…"; H1 "Online ticketing built for family entertainment centers". split 6/6. lede "Whether in-person or online, ROLLER’s ticketin…". button Get started → /get-started/. image right, alt "FEC Industry Ticketing" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Image slider | `featureSliderBlock` | eyebrow "SELL ONLINE AND IN-VENUE"; H2 Types of ticketing systems in family entertainment centers; slides: "Online and mobile ticketing" (Explore online ticketing → /online-ticketing-and-bookings); "In-venue ticketing" (Explore point of sale → /features/pos); "Self-service kiosks" (Explore self-service tic… → /features/self-service-ticketing-kiosk). bg #EDF4FF |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Choosing the right ticketing system. Items: Ticketing system to suit your business; Flexible product configuration; Streamline restaurant operations; Understand your guests' behavior. Links: Get started → /get-started/; Get a demo → /get-started/; Find out more → /industries/family-entertainment-center-software; Get started → /get-started/. bg #F5F8FF |
| 5 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "ALL-IN-ONE SIMPLICITY"; H2 "Incorporating an integrated ticketing system in your family…"; Family entertainment center software → /industries/family-entertainment-center-software. bg #EBF2FE |
| 6 | Customer story | `standaloneTwoColumnBlock` (quote + review badges + photo) | eyebrow "CUSTOMER STORY"; H2 ""Our payroll cost has decreased with ROLLER. That’s $15,000 a year in…"; link Read the blog → /blog/case-study-climbzone; G2 + Capterra badges (2, inline); photo; bg #F5F8FF |
| 7 | Closing text + button | `standaloneOneColumnBlock` (soft blue) | H3 "Maximizing the benefits of your ticketing system"; 2 paragraphs; Get started → /get-started/; bg #EBF2FE |

- Sub-page, "product tour" hero 6/6. Has an image slider (3 tabs). No FAQ, no stats; ends with a customer story and a closing text block.
- Slider background is #EDF4FF (not a token).
- Row 5 reuses the "Playcenters Industry Stats" image; the benefits image is named "4 bullets playcenter" (wrong venue).

### /industries/playcenter-software/online-ticketing-system

- **Crawl ID / type:** URL-1065, Industry x product sub-page (PT-07). **Sanity `industry` document:** none yet (create).
- **Live `<title>`:** Playcenter Online Ticketing System | Drive More Bookings with ROLLER. **H1 on live:** "Online ticketing purpose-built for playcenters". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | eyebrow "PLAYCENTER ONLINE TICKETING SYSTEM"; H1 "Online ticketing purpose-built for playcenters". split 5/7. lede "Explore the power of ROLLER's online ticketing…". button Get started → /get-started/. image right, alt "Branded playcenter booking sit…" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Content rows (2) | `standaloneTwoColumnBlock` (rows in one block) | [image left] eyebrow "SEAMLESS ONLINE BOOKINGS"; H2 "Understanding playcenters' online ticketing systems"; Take a guided tour → academy.roller.software/checkout-tour || [image right] eyebrow "STREAMLINE OPERATIONAL EFFICIENCY"; H2 "ROLLER's online ticketing system solves challenges for playc…"; Explore online ticketing → /features/online-ticket-system/. bg image Vertical-slider-wrapper.png |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Boost revenue, save time, and enhance the guest experience. Items: Mobile-friendly, user-friendly interface; Simple, secure payments; E-ticket generation and delivery; CRM and marketing tools. Links: Explore online ticketing → /online-ticketing-and-bookings; Learn about ROLLER payments → /features/payment-processing-software; Get started → /get-started/; Explore CRM and marketing → /features/crm-experience. bg #EBF2FE |
| 5 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image left] eyebrow "SELF-SERVICE TICKETING"; H2 "Digitizing the in-venue experience"; Explore self-service ticketing kiosk… → /features/self-service-ticketing-kiosk. bg #F5F8FF |
| 6 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Benefits of implementing an online ticketing system for playcenters. Items: Reduce time to book a party by 30%; Intuitive online tools for staff and gue…; An all-in-one platform for busy operator…; Create unforgettable guest experiences. Links: Explore party bookings → /features/party-booking-software; Get started → /get-started/; Find out more → /industries/playground-software; Explore GX Score → /features/guest-experience-score. bg #EBF2FE |
| 7 | Customer story | `standaloneTwoColumnBlock` (quote + review badges + photo) | eyebrow "LOLLIPOPS PLAYLAND"; H2 ""We get an extra $600-$700 per day from online bookings""; link Read the story → /blog/lollipops-playland-increases-sales-with-ro…; G2 + Capterra badges (2, inline); photo; bg #F5F8FF |
| 8 | Closing text + button | `standaloneOneColumnBlock` (soft blue) | H3 "Online ticketing in modern playcenters"; 2 paragraphs; Get a demo → /get-started/; bg #EBF2FE |

- URL stays under `playcenter-software` although that parent 301s to `playground-software` (EX-05); breadcrumb parent is `playground-software`.
- Two benefits sections, two row blocks (first on `Vertical-slider-wrapper.png`), customer story, closing text. No FAQ, no stats.
- Benefits item 4 links `/features/guest-experience-score` (301).

### /industries/playground-software/play-center-point-of-sale-system

- **Crawl ID / type:** URL-1067, Industry x product sub-page (PT-07). **Sanity `industry` document:** none yet (create).
- **Live `<title>`:** Playcenter POS System | Fast, Integrated Sales for Indoor Playgrounds. **H1 on live:** "PLAYCENTER POINT OF SALE SYSTEM" | "Embrace a modern playcenter POS system". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | H1 (eyebrow-style) "PLAYCENTER POINT OF SALE SYSTEM". split 6/6. lede "The playcenter industry is growing. Adults car…". button Get started → /get-started/. image right, alt "Playcenter photo with booking…" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Discover the benefits of a modern POS. Items: Integrated ticketing and booking; Membership management; Party management, made simple; Simple, intuitive, and easy to use. Links: Consolidate systems → /industries/playcenter-software/online-ticketing…; Learn more about memberships → /features/membership-management-software; Find out more → /features/party-booking-software; Ask for a demo → /get-started/. bg #F5F8FF |
| 4 | Content rows (2) | `standaloneTwoColumnBlock` (rows in one block) | [image left] eyebrow "PICK YOUR PLAYCENTER POS TODAY"; H2 "All-in-one venue management for playcenters"; Read the full story → /blog/case-study-jago-town || [image right] eyebrow "ALL-IN-ONE SIMPLICITY"; H2 "Get started on your growth journey"; Start growing today → /get-started/. bg #F5F8FF |
| 5 | Global stats | `globalStatsBlock` | H2 "Supporting your business every step of the way"; bg image Background_Polygone 99.png |
| 6 | FAQ (6) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Frequently Asked Questions"; bg #EBF2FE |
| 7 | Closing CTA | `ctaBandBlock` | H2 "Maximizing the benefits of your POS system"; Get a demo → /get-started/; bg #CEDFFC |

- Two H1s on live: "PLAYCENTER POINT OF SALE SYSTEM" (eyebrow style) and "Embrace a modern playcenter POS system". Build with one H1.
- Stats sit on `Background_Polygone 99.png`.
- Row 1 holds a Jago Town logo image with a "Read the full story" link (a story link inside a row, not a quote).

### /industries/trampoline-parks-software/pos

- **Crawl ID / type:** URL-1071, Industry x product sub-page (PT-07). **Sanity `industry` document:** none yet (create).
- **Live `<title>`:** Trampoline Park POS Software | Fast, Integrated Sales with ROLLER. **H1 on live:** "Streamline operations at your trampoline park". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | eyebrow "TRAMPOLINE PARK POS SOFTWARE"; H1 "Streamline operations at your trampoline park". split 6/6. lede "ROLLER’s trampoline park POS software is the m…". button Get started → /get-started/. image right, alt "Booking detail UI shot" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Upgrade to an all-in-one solution. Items: Efficiency at scale; Integrated waiver handling; Sell faster at the front desk; Increase revenue with online bookings. Links: Explore HQ → /features/multi-venue-management; Explore waivers → /features/digital-waiver-software; Explore POS → /features/pos; Explore online ticketing → /features/online-ticket-system. bg #F5F8FF |
| 4 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image right] eyebrow "PURPOSE-BUILT FOR YOUR VENUE"; H2 "Partner with an industry leader"; Find out more → /industries/trampoline-parks-software. bg #EBF2FE |
| 5 | Global stats | `globalStatsBlock` | H2 "Supporting your business every step of the way"; bg image Background_Polygone 95.png |
| 6 | FAQ (5) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Frequently Asked Questions"; bg #F5F8FF |
| 7 | Closing CTA | `ctaBandBlock` | H2 "Grow your park with ROLLER's POS software"; Get a demo → /get-started/; bg #CEDFFC |

- Typo "ROLLLER" in the "Partner with an industry leader" row (record, do not fix).
- Stats sit on `Background_Polygone 95.png`.

### /industries/trampoline-parks-software/ticketing-software

- **Crawl ID / type:** URL-1072, Industry x product sub-page (PT-07). **Sanity `industry` document:** none yet (create).
- **Live `<title>`:** Trampoline Park Ticketing Software | Online Booking & Upsells with ROLLER. **H1 on live:** "Bounce to success with ROLLER’s trampoline park ticketing software". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | eyebrow "ALL-IN-ONE TRAMPOLINE PARK VENUE MANAGEMENT"; H1 "Bounce to success with ROLLER’s trampoline park ticketing software". split 6/6. lede "The right ticketing software for trampoline pa…". button Get started → /get-started/. image right, alt "Trampoline image with ticketin…" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Key features and functionalities. Items: Increase conversion rate; Better guest experience; Party bookings made easy; Optimize memberships. Links: Talk to us → /get-started/; Learn more → /get-started/; Discover more → /features/party-booking-software; Learn more about memberships → /features/membership-management-software. bg #F5F8FF |
| 4 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image right] eyebrow "STREAMLINE YOUR OPERATIONS"; H2 "Incorporating an integrated ticketing system in trampoline p…"; Learn more about the online ticketin… → /features/online-ticket-system. bg #EBF2FE |
| 5 | Image slider | `featureSliderBlock` | eyebrow "EXPLORE THE ADVANTAGES OF ROLLER"; H2 Selecting the right ticketing software; slides: "Matching the ticketing system to your bu…" (Take a tour → /get-started/); "Understanding your guests’ buying behavi…" (Get started → /get-started/); "Our business is built for your business" (Book a demo → /get-started/). bg #F5F8FF |
| 6 | Content rows (2) | `standaloneTwoColumnBlock` (rows in one block) | [image right] eyebrow "MAKE PARK ENTRY A BREEZE"; H2 "Frictionless ticketing systems in trampoline parks"; Get a demo → /get-started/ || [image left] eyebrow "CONSOLIDATE YOUR SOFTWARE"; H2 "Simple solution. Big impact."; Get started → /get-started/. bg image Vertical-slider-wrapper-cropped.png |
| 7 | Global stats | `globalStatsBlock` | H2 "Supporting your business every step of the way"; bg image Background_Polygone 99.png |
| 8 | FAQ (7) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Frequently Asked Questions"; bg #EBF2FE |
| 9 | Closing CTA | `ctaBandBlock` | H2 "Maximizing your trampoline park ticketing system"; Get a demo → /get-started/; bg #CEDFFC |

- Has the image slider (tabs on a light blue band), 7 FAQs, stats on `Background_Polygone 99.png`.
- Row text links `/industries/trampoline-parks-software/` with a trailing slash.

### /industries/wake-parks-management-software/ticketing-system

- **Crawl ID / type:** URL-1076, Industry x product sub-page (PT-07). **Sanity `industry` document:** none yet (create).
- **Live `<title>`:** Wake Park Ticketing Software | Sell Tickets Online & Manage Capacity. **H1 on live:** "Ride a wave of revenue with ROLLER’s wake park ticketing software". Canonical: self, no trailing slash. Robots: none (indexable).

| # | Section (live order) | Component | Notes |
|---|---|---|---|
| 1 | Hero | `standaloneTwoColumnBlock` (hero) | eyebrow "INDUSTRY LEADING WAKE PARK VENUE MANAGEMENT"; H1 "Ride a wave of revenue with ROLLER’s wake park ticketing software". split 7/5. lede "Improve guest experience, increase revenue, an…". button Get started → /get-started/. image right, alt "wake park Booking detail-1 (1)" |
| 2 | Logo carousel | `logoCarousel` (global set, 23 logos) | H2 "Trusted by over 3,500+ venues worldwide" |
| 3 | Image slider | `featureSliderBlock` | eyebrow "MODERN SOFTWARE FOR LEADING PARKS"; H2 Key features of our wake park ticketing software; slides: "Easy online booking system" (Learn more → /features/online-ticket-system); "Real-time availability and scheduling" (Find out more → /features/capacity-management); "Integrated payment solutions" (Explore payments → /features/payment-processing-software). bg #EBF2FE |
| 4 | 4 benefits + image | `benefitListBlock` **NEW** | H2 Make better decisions and boost productivity. Items: Work smarter not harder; Streamlined operations; Enhanced customer experience; Data-driven decisions. Links: Learn more → /industries/wake-parks-management-software/; Get started → /get-started/; Explore ROLLER → /industries/wake-parks-management-software/; Find out more → /features/point-of-sale-reports/. bg #F5F8FF |
| 5 | Content row (1) | `standaloneTwoColumnBlock` (row) | [image right] eyebrow "EASY TO IMPLEMENT. EASY TO USE."; H2 "Simple set-up, comprehensive support"; Get a demo → /get-started/. bg #EBF2FE |
| 6 | Global stats | `globalStatsBlock` | H2 "Supporting your business every step of the way"; bg image Background_Polygone 95.png |
| 7 | FAQ (11) | `faqBlock` | eyebrow "NEED SOME HELP?"; H2 "Frequently Asked Questions"; bg #F5F8FF |
| 8 | Closing CTA | `ctaBandBlock` | H2 "Start your journey towards a better guest experience"; Get a demo → /get-started/; bg #CEDFFC |

- URL stays under `wake-parks-management-software` although that parent 301s to `wake-and-aqua-parks-management-software` (EX-05).
- Largest FAQ in scope: 11 questions. Benefits items 1 and 3 link to the old parent URL `/industries/wake-parks-management-software/` (301). Has the slider and stats on `Background_Polygone 95.png`.

## Open questions

Decisions D1 to D8 (section 11) and the designer questions DQ-1 to DQ-15 (section 10b). Two more for later:

- Should the 3 other live pages that use the guides module (`/blog/industries/roller-skating-rinks`, `/blog/industries/trampoline-parks`, `/resources/featured`) be built on `guideGroupsBlock` when their turn comes? This affects whether N2 is general or industries-only.
- The industry-page benefits section and the solutions pages share the same live module. Should `/solutions/*` move to `benefitListBlock` at the same time?

## Assumptions and not verified

- Section order, headings, links, backgrounds and split ratios were read from the fetched HTML and the inline page CSS. Nothing was rendered, so heights, hover states, animations (Lottie icons, the QubicaAMF stream, scroll fades) and the 390px layouts are not verified; the build agent measures them at 1440 and 390.
- Which hero lede paragraphs, row eyebrows and row sides apply per page is read from markup; row image side comes from the `md:order-first` class (per-block alternation is a CSS rule I did not re-check).
- Sanity drafts and the Studio's unsaved state were not readable (no token); "exists, empty" means the published document. The published dataset was read through the public query API only.
- The `featureIndustryList` Full list links were not compared with the live index links; the second Testimonial Carousel needs a schema check (is the type a singleton?).
- The HubSpot form ID on the guides page is in the page script and was not read further. Academy links were not fetched.
- No Figma nodes were checked; live is the reference, as on the features pages.
- Image alt texts and exact copy are not reproduced here; the build agent reads them from the live page at build time.
- Counts of "pages using X" come from the fetched HTML of the 29 pages. Site-wide counts (53 pages for the results-list, 4 pages for the guides module) come from `crawl-inventory.csv` and `section-inventory.md`.
