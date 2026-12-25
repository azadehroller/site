# Solutions pages: component inventory and build plan

- **Purpose:** list every section of the live Solutions pages, map each to a block we have or still have to build, and give each agent its work as copy-pasteable briefs.
- **Inputs used:** live HTML of `/solutions/enterprise`, `/solutions/grow-your-business`, `/solutions/multi-venue` and `/solutions` (fetched 2026-12-24, 1.5 seconds apart, `robots.txt` read first; markup, inline CSS and `template_index.css` read; no page scripts run), the live sitemap, HEAD requests for `/solutions/business-solutions`, `/solutions/trampoline-parks` and four linked blog URLs, `docs/ia/industries-pages.md`, `crawl-inventory.csv`, `sitemap.md`, `page-types.md` (PT-12, PT-30), `sanity-documents.md`, the `solution` and `solutionsLandingPage` schemas, the solutions route and query, the block schemas, options and components, and read-only GROQ on the published dataset. **Drafts were not read.**
- **Date:** 2026-12-24
- **Status:** All recommendations (D1 to D10, DQ-1 to DQ-5) accepted 2026-12-24. S0 committed (3f6745f). S1 committed with the solution cache case 2026-12-24; designer check of DQ-1, DQ-4, DQ-5 open. Follow-ups: add the one-H1 and single-booking-form check to `solution` with E8; add a `solution` case to `api/revalidate.ts` and the webhook filter before S3. Both done. S2 committed eeea356. S3 (enterprise, multi-venue) built, reviewed, fixed (d679243) and published 2026-12-25; HubSpot form rendering not yet checked visually. S4 (grow-your-business) built, reviewed and published 2026-12-25; two corrections to this plan from live: its header is Light (white), not Dark, and it has a meta description (copied, so D10 is moot). Designer review of all three open. S5 recorded 2026-12-25: header and description corrections applied throughout; PT-12, section inventory and sitemap updated; `/solutions` stays unbuilt (DSP-05 deferred); trailing-slash rows (section 14) and SEO trim proposals (section 15) await your decision.
- **Rules applied:** like-for-like (same sections, order, copy, visuals and behaviour as live). No trailing slash, including internal links. All live slugs kept. /fr and /de not worked on. Partner directory out of scope. Old legacy blocks are not used. Numbers are text fields. Drafts only when building; nothing published or committed without your go-ahead. Header theme comes from the per-page Header Theme field, never hard-coded.

**Summary.** Three pages, one shared shape: ten sections each. Enterprise and multi-venue are the same template; grow-your-business swaps the image slider for a pricing summary. Most of the work is dark and coloured variants of blocks we already have, plus one small new pricing block. There is no hub to build (`/solutions` is 404 on live).

## 1. Answer: what we still have to build

| | Count | What |
|---|---|---|
| Pages to build as drafts | **3** | enterprise, multi-venue, grow-your-business |
| Live sections | 30 (36 block placements) | 10 per page; two sections per page are two stacked blocks |
| Existing blocks reused as they are | 3 (9 placements) | `logoCarousel`, `reviewBadges`, `featureIndustrySelectorBlock` |
| Reused without change in one use, extended in another | 1 (3 placements) | `standaloneOneColumnBlock` (hero as is; partner card needs E6) |
| Existing blocks that need an extension | **6 blocks, 8 changes** (23 placements) | `statsRowBlock` (2), `cardGridBlock` (2), `featureSliderBlock` (1), `standaloneOneColumnBlock` (1), `benefitListBlock` (1), `bookingFormBlock` (1). Section 4.2 |
| New blocks | **1** (1 placement) | `planSummaryBlock` (grow-your-business pricing) |
| New global documents | 2 | HubSpot form library entries for the two live forms |
| New `solution` documents | 2 | `multi-venue`, `grow-your-business`. `enterprise` exists, published, empty |
| Document type changes | 1 | `solution` allowed sections (section 6) |
| Route and query changes | 1 route | projections, types and branches for the added blocks (section 5) |
| Hub page | 0 | `/solutions` is 404 on live (section 7) |

## 2. Scope and URLs

The live sitemap (919 URLs) has exactly three `/solutions/` URLs.

| Crawl ID | URL (status 200) | Template | Sanity today (published) | Sitemap lastmod | What is left |
|---|---|---|---|---|---|
| URL-1253 | `/solutions/enterprise` | T-S1 | `solution` `Kkwf7dGhrCPgC5ftFaINWC`, 0 sections, no SEO title, Header Theme empty | 2026-12-22 | All sections, SEO, header theme |
| URL-1255 | `/solutions/multi-venue` | T-S1 | none | 2026-12-22 | Create |
| URL-1254 | `/solutions/grow-your-business` | T-S2 | none | 2026-05-03 | Create |
| none | `/solutions` (**404**, rechecked) | none | no `solutionsLandingPage` document | not listed | Nothing (D1) |

All three are self-canonical, have no trailing slash, and have no robots meta. All use the shared `og.png`. The header menu links to all three (also in our published `headerGlobal`, as site paths).

**Published documents with no live page:** `solution` `business-solutions` and `solution` `trampoline-parks` (both 404 under `/solutions/` on live), and a `page` with slug `business-solutions`. Not touched here (D9).

## 3. Templates and how pages group

| Template | Pages | Live order |
|---|---|---|
| **T-S1** | enterprise, multi-venue | Hero, stats row, value cards + logo strip, image slider, two quotes + review badges, partner band, support grid, big stats, lead form, industry picker |
| **T-S2** | grow-your-business | Hero, stats row, value cards + logo strip, two quotes + review badges, partner band, support grid, big stats, **pricing summary**, lead form, industry picker |

**No hero split on any of the three:** the hero is one centred column with a full-width image below.

**Section backgrounds (from page CSS).** Only the stats row has an explicit padding rule (80px top and bottom, 0 top on phones) and the hero sets bottom padding 0. Everything else uses the template and module defaults, so padding steps must be measured in a browser at build time.

| Section | enterprise | multi-venue | grow-your-business |
|---|---|---|---|
| Hero | navy gradient #033180 to #032663 + `Rectangle.png` (cover), white text | same | white, navy text |
| Stats row | gradient left to right #0960F6 to #FF290C | #0960F6 | #CEDFFD |
| Value cards + logos | #011840, cards #032663 | same | #EBF2FE, white cards |
| Image slider | #032663 | same | none |
| Quotes + badges | #011840 | #EBF2FE | #EBF2FE |
| Partner band (section behind the card) | `Vertical Widgets@1.5x.png` | `segmentation-bg-smb@2x.png` | `segmentation-bg-smb@2x.png` |
| Support grid | gradient #033180 to #011840 | same | same |
| Big stats | `globe-bg.png` (cover, top) | same | same |
| Pricing | none | none | #EBF2FE |
| Lead form | white | white | white |
| Industry picker | `Vertical_Widgets@2x.png`, card gradient white to #F5F8FF | same | same |

**Phone differences (from CSS and classes, not rendered):** stats row loses its top padding and stacks with horizontal dividers; the big-stats empty left column is hidden; the industry tiles are replaced by a select and button; cards, slider tabs, quotes, pricing and form stack. One logo module on enterprise and multi-venue carries a phone override class; check it at 390px.

**Header theme (corrected in S5):** enterprise and multi-venue are **Dark** (#033180); grow-your-business is **Light** (white). All three say `header dark` in the served HTML, but a page script then applies `const theme = 'dark'` or `'light'`; on grow it adds `light` and removes `dark`. The first reading used the markup only. The published documents hold `dark`, `dark`, `light`. The field defaults to Light.

**Announcement bars:** none found in the markup of the three pages.

## 4. Component inventory

### 4.1 Existing, reused as they are

| Block | Used for | Settings |
|---|---|---|
| `standaloneOneColumnBlock` | hero (3) | centred; red eyebrow; heading H1; image below, width Full. Enterprise and multi-venue: Navy gradient + background image `Rectangle.png`, dark. Grow: white. A background image replaces the built-in gradient (navy stays under it), so compare with live (DQ-2) |
| `logoCarousel` | "Trusted by over 3,800+ venues worldwide" (3) | enterprise and multi-venue: dark theme, `logoSetGlobalDark`; grow: light, `logoSetGlobal`. Background matches the cards block above, no space between. S4 added a Soft blue (#EBF2FE) background for grow, so this block was extended after all |
| `reviewBadges` | "Check out our consistently high industry ratings:" (3) | global set (6 badges, same six as live); theme and background follow the quotes block |
| `featureIndustrySelectorBlock` | "Find the solution that works for your venue" (3) | default card; list `featureIndustryListFull` (19 labels match live exactly, no trailing slashes); background image `Vertical_Widgets@2x.png` |

The Full list stores absolute `https://www.roller.software/...` links; the component already renders them as site paths.

### 4.2 Extensions (6 blocks, 8 changes)

| # | Block | Change | Why | Placements |
|---|---|---|---|---|
| E1 | `statsRowBlock` | Three backgrounds: blue-to-red gradient (dark), blue #0960F6 (dark), pale blue #CEDFFD (light). Tokens, not free colours | Top stats row; none of the five current options match | 3 |
| E2 | `statsRowBlock` | Layout "Stacked, right half" (blue figures #0960F6, white labels, dividers) with an optional background image | Big stats over the globe: $5B, guests, bookings, countries | 3 |
| E3 | `cardGridBlock` | Card style "Image card" (full-width image 416 x 220 on top, title, text, navy or white arrow link, 32px radius); background Dark blue #011840 with #032663 cards | Value cards. Today's image box is a 64px icon; no dark backgrounds. `cardsCarousel` rejected: its text shows only on hover | 3 |
| E4 | `cardGridBlock` | Story style gains quoter name and position, an optional link, and dark theme | Two quotes side by side (logo, quote, name, role, red left rule), almost the Story style already | 3 |
| E5 | `featureSliderBlock` | Dark background #032663 (white tab text, red titles); allow on `solution` | Slider with three tabbed slides | 2 |
| E6 | `standaloneOneColumnBlock` | Boxed card option "Image beside" (text 3/4, image 1/4) with a card background image and dark text colour | "An established partner with a bold outlook" card. Today the boxed card is centred, stacked and light only | 3 |
| E7 | `benefitListBlock` | Image becomes optional (no image = 4 across); background navy gradient, dark theme, blue icon tile | Support grid: four icon items, no image, no links | 3 |
| E8 | `bookingFormBlock` | Layout "Section": H2 (not H1), eyebrow, bullet list in the text, no scheduler; allow on `solution` | Text left, HubSpot form right. Today it is a hero with an H1 and no lists | 3 |

### 4.3 New block

| # | Name | Content | Notes |
|---|---|---|---|
| N1 | `planSummaryBlock` | Eyebrow, H2, text; 2 to 3 plans (name, one-line description, "Includes:" label, 3 to 8 items); one button under the plans; background | Lite, PRO, PREMIUM with "See pricing". No prices on live, so no price field. Rejected: stretching `cardGridBlock` with lists |

### 4.4 Not used

`columnsBlock` and every legacy block (including `featuresPricingCard`, `featuresHorizontalSlider`, `widgetStats`); `globalStatsBlock` (its figures, layout and copy differ from these sections); `cardsCarousel`; `testimonialCarouselReference` (live shows two static quotes).

### 4.5 Section-by-section verdict

| # | Live section | Pages | Verdict | Block |
|---|---|---|---|---|
| 1 | Hero | 3 | Reuse | `standaloneOneColumnBlock` |
| 2 | Stats row | 3 | Extend (E1) | `statsRowBlock` |
| 3 | Value cards | 3 | Extend (E3) | `cardGridBlock` |
| 3b | Logo strip inside section 3 | 3 | Reuse | `logoCarousel` |
| 4 | Image slider | 2 | Extend (E5) | `featureSliderBlock` |
| 5 | Two quotes | 3 | Extend (E4) | `cardGridBlock` |
| 5b | Review badges inside section 5 | 3 | Reuse | `reviewBadges` |
| 6 | Partner band | 3 | Extend (E6) | `standaloneOneColumnBlock` |
| 7 | Support grid | 3 | Extend (E7) | `benefitListBlock` |
| 8 | Big stats | 3 | Extend (E2) | `statsRowBlock` |
| 9 | Pricing summary | 1 | **New** (N1) | `planSummaryBlock` |
| 10 | Lead form | 3 | Extend (E8) | `bookingFormBlock` |
| 11 | Industry picker | 3 | Reuse | `featureIndustrySelectorBlock` |

## 5. What the code and Sanity have today (the gaps)

- **`solution` allowed sections:** `columnsBlock`, `standaloneTwoColumnBlock`, `standaloneOneColumnBlock`, `faqBlock`, `ctaBandBlock`, `cardGridBlock`, `globalStatsBlock`, `divider`. Missing: `statsRowBlock`, `logoCarousel`, `reviewBadges`, `featureSliderBlock`, `benefitListBlock`, `bookingFormBlock`, `featureIndustrySelectorBlock`, `planSummaryBlock`.
- **Route** `astro-app/src/pages/solutions/[slug].astro` (server-rendered) already passes `headerTheme`, `announcementBar` and `pageSeo`. It renders only the allowed set above; `queries/solutions.ts` has projections for that set only. `featureIndustrySelectorBlock`, `logoCarousel` and others can be copied from `queries/features.ts`; `statsRowBlock` and `bookingFormBlock` from the Get Started query.
- **HubSpot forms:** the library has the newsletter and Get Started forms only. Needed: `fb0ce181-8ea3-437c-a6be-fbc6cf8daa89` (enterprise) and `08f35b46-27fe-45e2-bd33-c5519cbc5302` (multi-venue and grow), portal 3375779. Forms show on production and local dev only; previews show a placeholder. Both thank-you behaviour and fields are set in HubSpot.
- **Customer count:** published Global Stats `customerCount` is "3,800" (no "+"). Type `{customerCount}` in the logo strip heading, never the number (D3).
- **Stored links:** live uses absolute www links with trailing slashes (`/get-started/`, `/pricing/`). Store site paths without the slash.
- **Presentation:** `resolve.ts` falls back to `/solutions` when a document has no slug; that URL is 404.
- **Chatbot index** (`sanityCmsContent.ts`) lists every `solution` document, including the two with no live page (D9).
- **`solutionsLandingPage`:** type exists; no document, route or desk item.

## 6. Document type changes

| Type | Change | Migration |
|---|---|---|
| `solution` | Add the eight sections listed in section 5; keep the existing ones so nothing breaks; no new fields | None: `enterprise` is empty, the other two are new |
| `solutionsLandingPage` | None | None |
| `hubspotForm` | No type change; two new documents | None |

Exactly one H1 per page: the hero heading. `bookingFormBlock` in "Section" layout must render H2, and its H1 check must ignore that layout.

## 7. Hub page (/solutions)

**Do not build (D1). DSP-05 is deferred; recorded in `sitemap.md` and `page-types.md` PT-30 (S5).** Live returns 404 and it is not in the sitemap, so there is no copy to match. `sitemap.md` (DSP-05) proposed a new hub; that can be done later as new content. Breadcrumbs and structured data must not link to `/solutions` until it exists.

## 8. Decisions and open questions proposed here

- One `solution` template family, no new document type.
- Headline carries the H1 (live puts the H1 on the small eyebrow), as on industries.
- Keep both enterprise and multi-venue: they share structure and much copy, but have different slugs, titles and canonicals.
- Store the two live forms in the forms library and reuse them by reference.
- Header Theme is per page: Dark on enterprise and multi-venue, Light on grow-your-business (corrected in S5).

Designer questions are in section 10b; questions for you are in section 11.

## 9. Proposed build order

Each row is its own new task. Every task's final report is 150 words maximum.

| Batch | Work | Agent | Review |
|---|---|---|---|
| S0 | Groundwork: allowed sections, query, types, route | design-engineer | code-reviewer (new task) |
| S1 | E1 to E5 | design-engineer | code-reviewer, then designer (DQ-1, DQ-4, DQ-5) |
| S2 | E6, E7, E8, N1, form entries | design-engineer | code-reviewer, then designer (DQ-3) |
| S3 | Enterprise and multi-venue drafts | site-editor | code-reviewer |
| S4 | Grow-your-business draft | site-editor | code-reviewer, then designer review of all three |
| S5 | SEO, sitemap docs and redirect notes (done 2026-12-25) | ia-architect | you |

## 10. Assignments

Paste each brief as its own new task, in order. Start the next only after the review of the previous one is closed.

### 10a. design-engineer work packages

**S0: groundwork**

> Agent: design-engineer. New task. Inputs: `docs/ia/solutions-pages.md` sections 3, 5 and 6; `queries/features.ts`; the Get Started query. Do: in `studio/src/schemaTypes/documents/solution.ts` add `statsRowBlock`, `logoCarousel`, `reviewBadges`, `featureSliderBlock`, `benefitListBlock`, `bookingFormBlock`, `featureIndustrySelectorBlock` (keep the existing types). In `astro-app/` add projections to `queries/solutions.ts`, types in `sanity/types.ts` and render branches in `pages/solutions/[slug].astro`. Do not write Sanity data, do not commit. Accept when: Studio offers the blocks on a solution; a scratch draft with each renders in Presentation (then removed); Header Theme still comes only from the field; build passes; no new type errors. Final report: 150 words maximum.

**S1: stats, cards and slider**

> Agent: design-engineer. New task. Inputs: `docs/ia/solutions-pages.md` sections 3, 4.2 and 13; live `/solutions/enterprise`, `/solutions/multi-venue`, `/solutions/grow-your-business`. Do: E1 (three stats-row backgrounds), E2 (stacked right-half layout with background image), E3 (image card style and dark blue background with #032663 cards), E4 (Story style with name, position, optional link, dark theme), E5 (dark slider background). Constrained options only, tokens for colours, a Storybook story per variant, update `design-system.html` component rows if that is the repo convention. Unset options must render as before. Accept when: each variant matches live by measurement at 1440 and 390; existing feature, industry and Get Started uses are unchanged; build passes; nothing committed or published. Final report: 150 words maximum.

**S2: card band, support grid, form, pricing**

> Agent: design-engineer. New task. Inputs: `docs/ia/solutions-pages.md` sections 4.2, 4.3, 5 and 13; live pages. Do: E6 (boxed card with image beside and card background image), E7 (benefit list without image, four across, navy gradient, blue icon tile), E8 (booking form "Section" layout: H2, eyebrow, bullet list, no scheduler; H1 check ignores it; allow on `solution`), N1 `planSummaryBlock` (schema, query, component, types, route, story). Create draft `hubspotForm` entries `hubspotForm-enterprise` (formId `fb0ce181-8ea3-437c-a6be-fbc6cf8daa89`) and `hubspotForm-solutions` (formId `08f35b46-27fe-45e2-bd33-c5519cbc5302`), portal 3375779, region na1. Never submit a form. Accept when: matches live at 1440 and 390; missing optional fields do not break a layout; Get Started form and feature/industry benefit lists unchanged; drafts only; build passes; nothing committed. Final report: 150 words maximum.

### 10b. Designer review items

Human review. There is no Figma node; live is the reference.

| # | Question | Options | Recommendation |
|---|---|---|---|
| DQ-1 | Stats row on enterprise is a blue-to-red gradient; white labels sit on the red end at about 3.8:1 | (a) as live; (b) stop the gradient before full red | (a) if labels are large text; else (b) |
| DQ-2 | Hero: live layers `Rectangle.png` over a gradient; our block replaces the gradient with the image | (a) accept if it looks the same; (b) export one combined image | (a), else (b) |
| DQ-3 | Partner band: two award images in a card | (a) two images as live (E6 takes one image: combine them into one file); (b) block takes two images | (a) |
| DQ-4 | Red 14px eyebrow on navy is about 3.2:1 on #033180 (hero) and 3.8:1 on #032663 (slider), under 4.5:1 | (a) as live; (b) light blue #9DBFFB, as on the industries index | (b) |
| DQ-5 | Live slider autoplays every 5s with no pause control; ours has one | (a) keep our pause button | (a) |

### 10c. code-reviewer gates

**After S0, S1, S2** (one new task each; replace `<batch>`):

> Agent: code-reviewer. New task, read-only. Inputs: `docs/ia/solutions-pages.md` (batch <batch>) and `git diff`. Check: projections match schema field names; could an editor configure a broken page; dark-theme contrast and focus rings; one H1 and heading order; tokens not hard-coded colours; no hard-coded header theme or copy; missing optional fields; no regression on features, industries, home and Get Started uses of changed blocks. Give a verdict (approve / approve with changes / reject) with file and line. Final report: 150 words maximum.

**After S3 and S4:**

> Agent: code-reviewer. New task, read-only. Inputs: `docs/ia/solutions-pages.md` section 13, the drafts for <pages> in local preview, the live pages. Check at 390 and 1440: section count and order, copy, links (site paths, no trailing slash, no 404), alt text, one H1, Header Theme "Dark" (grow-your-business: "Light"), `{customerCount}` used, no horizontal overflow, published documents unchanged. List differences with a verdict. Final report: 150 words maximum.

### 10d. site-editor tasks

**S3: enterprise and multi-venue**

> Agent: site-editor. New task, after S2 is approved. Inputs: `docs/ia/solutions-pages.md` sections 3, 4 and 13; live `/solutions/enterprise` and `/solutions/multi-venue`; the conventions of `~/Documents/Frontend/sanity-backups/` (backup, dry run, apply, verify, rollback). Do: write drafts only. Fill a draft of `solution` `Kkwf7dGhrCPgC5ftFaINWC` and create a `multi-venue` `solution` draft, following section 13 in order. Copy, images and icons from live at build time; keep copy as live. Header Theme "Dark". SEO title and description = live. Links as site paths without trailing slash. Heading uses `{customerCount}`. Write alt text where live has file names; empty alt for decorative images. Accept when: both render at 390 and 1440 with the sections in live order, one H1 each, published revisions unchanged, nothing published. Final report: 150 words maximum.

**S4: grow-your-business**

> Agent: site-editor. New task, after S3 is reviewed. Same inputs and rules as S3, for live `/solutions/grow-your-business`: create a `grow-your-business` `solution` draft (section 13.3). The "Saves busy operators time" card has no link (live link is 404). Header Theme "Light"; copy the live SEO description (corrected in S5). Same acceptance, except the Header Theme. Final report: 150 words maximum.

**Publish (only after your go-ahead):**

> Agent: site-editor. New task. Inputs: `docs/ia/solutions-pages.md`, the approved drafts. Do: confirm the site and Studio are deployed; then publish in this order: the two form entries, then the three solution documents. Check each live URL, header theme and form presence without submitting. Stop and report on any error. Final report: 150 words maximum.

### 10e. ia-architect follow-ups

> Agent: ia-architect. New task. Inputs: `docs/ia/solutions-pages.md`, `page-types.md` PT-12, `section-inventory.md`, `sitemap.md`. Do: documents only. Update PT-12 section order to the live order; map the new and extended blocks in the section inventory; record that `/solutions` stays unbuilt (DSP-05 deferred); list redirect-plan rows for trailing-slash variants of the three URLs; propose SEO title and description trims (enterprise title and both descriptions are long; grow-your-business has a description too, see section 15) without changing live copy. Final report: 150 words maximum.

## 11. Decisions needed from you

| # | Decision | Recommendation |
|---|---|---|
| D1 | Build a `/solutions` hub? | No; 404 on live. Revisit as new content |
| D2 | H1 on the headline, not the eyebrow | Yes, as industries |
| D3 | Venue count: live "3,800+", global count "3,800" | Use `{customerCount}`; if you want the "+", change the one global value |
| D4 | Pricing summary as a new small block | Yes (N1) |
| D5 | 404 link `/blog/future-survival` on grow | Keep the card, drop the link |
| D6 | Live trailing slashes on `/get-started/` and `/pricing/` | Remove, per the standing rule |
| D7 | Live copy errors (section 12) | Keep as live; fix later with marketing |
| D8 | Reuse the two live HubSpot forms so leads route as today | Yes |
| D9 | Unpublish the `business-solutions` and `trampoline-parks` solution documents (404 on live, listed to the chatbot) | Yes, later, with your go-ahead; check the `page` `business-solutions` in the general pages work |
| D10 | Meta description for grow-your-business | Moot (S5): live has one and it is published on our page. Trim proposal in section 15 |

## 12. Known issues found on live (2026-12-24)

Recorded, not fixed.

- The H1 is the small eyebrow on all three; enterprise and multi-venue share it ("Where power meets simplicity").
- `/blog/future-survival` is 404 (grow-your-business card).
- ~~Grow-your-business has no meta description.~~ Wrong; corrected in S5. It has one (188 characters).
- Enterprise form list repeats itself: "Increase online conversion rate" and "Increase in online conversion rate".
- "Our friendly team is here for you when ever hours you keep." (multi-venue support grid).
- British "Personalise" among American spelling; "165M" on grow, "165 million" on the other two.
- Image alt texts are file names (hero, slider, awards, cards).
- Internal links carry trailing slashes; slider links all go to `/get-started/`.
- `/blog/tag/product-updates`, `/blog/case-study-lost-island` and `/blog/case-study-chipmunks` answer 200.

## 13. Page by page

Copy marked "..." is shortened; take full text from live at build time. Backgrounds are in section 3.

### 13.1 /solutions/enterprise

Title: "Enterprise Venue Management Software | Empower Your Attractions with ROLLER". Description: "Unlock the full potential of your enterprise with ROLLER's scalable platform..."

| # | Content (live order) | Component | Verdict |
|---|---|---|---|
| 1 | Eyebrow "Where power meets simplicity"; "Meet your future platform"; "Maximize every moment with a feature-rich platform..."; image `Group 633401 2` below; no button | `standaloneOneColumnBlock` | Reuse |
| 2 | 99.99% platform uptime; 35% decrease in additional location set-up time with HQ; 50% increase in basket size; 70% reduction in booking management time | `statsRowBlock` | E1 (gradient) |
| 3 | "One unified system"; "Built for your needs"; text; cards: More than a utility (/features/api-integrations), Innovation for modern enterprises (/blog/tag/product-updates), Tech that puts the user first (/blog/case-study-lost-island), each "Learn more" | `cardGridBlock` | E3 |
| 3b | "Trusted by over 3,800+ venues worldwide" | `logoCarousel` | Reuse |
| 4 | "Robust features you can trust"; "Better business growth at your fingertips"; slides: Your brand, your way / Multi-site done right / We're invested in you, each with text, image 1248 x 520 and "Learn more" to /get-started | `featureSliderBlock` | E5 |
| 5 | "See what other operators have to say"; "Happier guests = happier operators"; quotes: Elyss Larkham (Oakvale Wildlife Park), Josh Ogilvie (THE LUME) | `cardGridBlock` | E4 |
| 5b | Caption + 6 review badges | `reviewBadges` | Reuse |
| 6 | "An established partner with a bold outlook"; "since 2011..."; two award images | `standaloneOneColumnBlock` | E6 |
| 7 | "Peace of mind"; "We're invested in your success"; Dedicated customer experience team / 24/7 global support / Top-tier compliance / Feature-rich and fast | `benefitListBlock` | E7 |
| 8 | $5B transactions; 165 million guests; 8 million bookings; 30+ countries | `statsRowBlock` | E2 |
| 9 | "Power up your enterprise"; "Ready to get started?"; text; 5 bullets; "Simply complete the form..."; form `fb0ce181` | `bookingFormBlock` | E8 |
| 10 | "TAILORED FOR YOUR INDUSTRY"; "Find the solution that works for your venue"; 19 industries | `featureIndustrySelectorBlock` | Reuse |

### 13.2 /solutions/multi-venue

Title: "The Future of Multi-Venue Management | ROLLER". Description: "Streamline operations and boost guest satisfaction across sites..."

| # | Content (live order) | Component | Verdict |
|---|---|---|---|
| 1 | Eyebrow "Where power meets simplicity"; "The future of multi-venue management"; two text paragraphs; image `Group 633401` below | `standaloneOneColumnBlock` | Reuse |
| 2 | 99.99% / 35% / 50% / 70% ("reduction in booking times") | `statsRowBlock` | E1 (blue) |
| 3 | "One unified system"; "Built for your needs"; cards: Full venue visibility (/features/multi-venue-management), From venue 1 to 100 (/blog/case-study-chipmunks#chipmunks-hq), Better ROI = better growth (/features/online-ticket-system) | `cardGridBlock` | E3 |
| 3b | Logo strip | `logoCarousel` | Reuse |
| 4 | "Built for growth"; "Everything groups need to succeed"; slides: Your brand, your way / Multi-site done right / Easy onboarding, "Learn more" to /get-started | `featureSliderBlock` | E5 |
| 5 | "Don't just take our word for it"; quotes: Greg Clore (Sky Zone), Philip Shoffner (Alpha Group Altitude Parks) | `cardGridBlock` | E4 (light) |
| 5b | Review badges | `reviewBadges` | Reuse |
| 6 | Partner band, groups wording; two award images | `standaloneOneColumnBlock` | E6 |
| 7 | "Peace of mind"; Extensive onboarding / Global 24/7 support / Top-tier compliance / Feature-rich and fast | `benefitListBlock` | E7 |
| 8 | $5B; 165 million; 8 million; 30+ | `statsRowBlock` | E2 |
| 9 | "Power up your group"; "Ready to get started?"; bullet list (adds "Save time managing multiple venues"); form `08f35b46` | `bookingFormBlock` | E8 |
| 10 | Industry picker | `featureIndustrySelectorBlock` | Reuse |

### 13.3 /solutions/grow-your-business

Title: "Attractions Management Software | Streamline Operations and Maximize Revenue". Description: "Manage your attractions business efficiently with ROLLER’s all-in-one platform. Boost online bookings, reduce admin time, and enhance guest experiences with our venue management software." Header Theme: **Light** (corrected in S5).

| # | Content (live order) | Component | Verdict |
|---|---|---|---|
| 1 | Eyebrow "ALL-IN-ONE PLATFORM"; "Save time and money with / a platform built for attractions"; text; image `Group 633400-m` below | `standaloneOneColumnBlock` | Reuse |
| 2 | 30% reduction in party booking admin; 30% increase in average online revenue; 70% reduction in booking management time | `statsRowBlock` | E1 (pale blue) |
| 3 | "All the tools you need"; "Maximize efficiency with ROLLER"; cards: Easy to use for everyone (https://academy.roller.software), Saves busy operators time (live link 404), Boost revenue (/features/online-ticket-system) | `cardGridBlock` | E3 (light) |
| 3b | Logo strip (light logo set) | `logoCarousel` | Reuse |
| 4 | "See what other operators have to say"; "Why venue owners love ROLLER"; quotes: Jessica McDonald (Lollipops Playland Penrith), Jim Cran (Conifox) | `cardGridBlock` | E4 (light) |
| 4b | Review badges | `reviewBadges` | Reuse |
| 5 | Partner band; two award images | `standaloneOneColumnBlock` | E6 |
| 6 | "Peace of mind"; "We're invested in your success"; four items (take titles from live) | `benefitListBlock` | E7 |
| 7 | $5B; 165M; 8M; 30+ | `statsRowBlock` | E2 |
| 8 | "PRICING"; "Subscription plans"; Lite (5 items), PRO (5), PREMIUM (5); "See pricing" to /pricing | `planSummaryBlock` | **New** |
| 9 | "Power up your venue"; "Ready to get started?"; 4 bullets; form `08f35b46` | `bookingFormBlock` | E8 |
| 10 | Industry picker | `featureIndustrySelectorBlock` | Reuse |

## 14. Trailing-slash variants (redirect-plan rows)

**No per-URL redirect row is needed.** One site-wide rule is.

| Checked | Result |
|---|---|
| Live (HEAD requests, 2026-12-25) | All three slash variants answer 301 to the URL without a slash |
| `astro-app/vercel.json` | No `trailingSlash`, no redirect for these paths |
| `astro-app/astro.config.mjs` | `trailingSlash` unset (Astro default `ignore`) |
| Local build output (`astro-app/.vercel/output/config.json`) | `^/solutions/([^/]+?)/?$` serves both forms; no redirect |
| `Layout.astro` canonical | With no `canonicalUrl` set (all three published documents have none), the canonical is built from the request path, so a slash request would name itself as canonical |

So the rebuilt site would serve both forms as two self-canonical URLs, where live redirects one to the other. No search effect while the host is `noindex`; fix before go-live.

| ID | Old URL | New URL | Status | Reason | Handled by |
|---|---|---|---|---|---|
| SOL-R1 | `/solutions/enterprise/` | `/solutions/enterprise` | 308 | Live redirects (301); no-slash rule (R-01) | Site-wide rule |
| SOL-R2 | `/solutions/multi-venue/` | `/solutions/multi-venue` | 308 | Same | Site-wide rule |
| SOL-R3 | `/solutions/grow-your-business/` | `/solutions/grow-your-business` | 308 | Same | Site-wide rule |

**Done 2026-12-25:** `trailingSlash: 'never'` is set in `astro.config.mjs`. The table above describes the state before that. Tested on a local production build: all 815 slash URLs of published pages redirect to the no-slash URL.

**Rule as proposed:** set `trailingSlash: 'never'` in `astro.config.mjs` (sitemap RP-08); the installed Vercel adapter passes a non-default value into the Vercel routing config. Set it in one place only, since the adapter warns if `vercel.json` disagrees. It applies to every route, so check it once across the site. Rejected: three rows in `vercel.json`, which would leave every other page with the same fault.

## 15. SEO trim proposals (not applied)

Live copy and Sanity are unchanged. Targets are those of META-A: title 50 to 60 characters, description 120 to 160. Lengths counted 2026-12-25.

| Page | Field | Today | Chars | Proposed | Chars |
|---|---|---|---|---|---|
| enterprise | Title | Enterprise Venue Management Software \| Empower Your Attractions with ROLLER | 75 | Enterprise Venue Management Software \| ROLLER | 45 |
| enterprise | Description | Unlock the full potential of your enterprise with ROLLER’s scalable platform. Designed to empower attractions to succeed, discover how the right tech can offer flexibility and unforgettable guest experiences across locations. | 225 | Scale your enterprise attraction with ROLLER’s platform. See how the right tech offers flexibility and unforgettable guest experiences across locations. | 152 |
| multi-venue | Title | The Future of Multi-Venue Management \| ROLLER | 45 | Keep | 45 |
| multi-venue | Description | Streamline operations and boost guest satisfaction across sites with a platform built for attractions groups. ROLLER helps you manage multiple venues effortlessly while maximizing revenue. | 188 | Manage multiple attraction venues with ROLLER. Streamline operations, boost guest satisfaction across sites and maximize revenue from one platform. | 147 |
| grow-your-business | Title | Attractions Management Software \| Streamline Operations and Maximize Revenue | 76 | Attractions Management Software \| ROLLER | 40 |
| grow-your-business | Description | Manage your attractions business efficiently with ROLLER’s all-in-one platform. Boost online bookings, reduce admin time, and enhance guest experiences with our venue management software. | 188 | Manage your attractions business with ROLLER’s all-in-one platform. Boost online bookings, reduce admin time and enhance guest experiences. | 139 |

The two shorter titles fall under 50 characters. That is accepted here so as not to add claims that live does not make. Changing a title can move rankings, so the alternative is to keep live copy until after go-live (recommended).

## Open questions

D1 to D10 (section 11) and DQ-1 to DQ-5 (section 10b) are accepted or closed. Still open:

1. Designer review of all three pages.
2. Visual check of the HubSpot forms on the deployed site.
3. SEO trims (section 15): apply now, or after go-live? Recommendation: after go-live, so the move and the copy change are not mixed.

## Assumptions and not verified

- S5: the Light header on grow-your-business is read from the page script and confirmed against the published document; the colour was not rendered. Slash behaviour of our deployed site was not requested; section 14 rests on config and local build output.
- Nothing was rendered for this plan. Heights, exact padding, font sizes, hover states, animation, carousel behaviour and all 390px layouts are not verified.
- Backgrounds come from inline page CSS; card colours from class names. Partner-band card art (`user-review-widget.png`) and background images were not viewed.
- Contrast ratios are calculated from the hex values, not measured on pixels.
- HubSpot form fields and thank-you messages were not read; no form was submitted.
- Sanity drafts were not read, so "none" and "empty" mean published documents.
- Whether `/pricing` uses the same plan widget (which would widen N1) was not checked.
- Academy and review-site links were not fetched.
