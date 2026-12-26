# Build plan for root pages

- **Purpose:** the shared blocks, code groundwork, batches, agent briefs and decisions for every root URL. Each section document holds its own pages.
- **Inputs used:** four part analyses of live HTML fetched 2026-12-24 (A company and conversion pages, B legal, C reports and gated content, D year in review, events and webinars), the block, document, route and URL inventory, `docs/ia/crawl-inventory.csv`, `solutions-pages.md`, `industries-pages.md`, `get-started-page.md`, published Sanity data. **Sanity drafts were not read**; draft states come from project notes and repo documents. Nothing was rendered, run or submitted.
- **Date:** 2026-12-24
- **Status:** Planned. The Legals section (`legalPage`) is built in the Studio code since 2026-12-25; no pages built.
- **Rules applied:** like-for-like (same sections, order, copy, visuals and behaviour as live). Nothing is retired. No trailing slash. All live slugs kept. /fr and /de not worked on. Partner directory (/partners, /integrations) was out of scope; since 2026-12-25 it is confirmed that both stay on PartnerPage (`partner-pages.md`). Blog ignored for now. Old legacy blocks are not used. Numbers are text fields. Drafts only when building; nothing published or committed without your go-ahead. Header theme comes from the per-page Header Theme field, never hard-coded.

**Summary.** 85 single-segment URLs: 21 to build, 43 done, 18 redirects, 2 out of scope, 1 blog. They need 9 new blocks (plus 1 optional), 17 extensions, and route support for `page`, `reportPage`, `eventPage` and `landingPage`. Build the solutions batches S0 to S2 first: several extensions sit on the same blocks.

Section documents: [company](company-pages.md), [reports](report-pages.md), [legals](legal-pages.md), [general](general-pages.md), [product](product-pages.md), [partners](partner-pages.md), [webinars](webinar-pages.md), [events](event-pages.md), [landing](landing-pages.md), [competitors](competitor.md), [system](system-pages.md), [others](others.md).

## 1. Status

The groups used in the tables and batches: A company, service, conversion and topic; B legal; C reports and gated content; D year in review; E events and webinars.

| Status | URLs | Meaning |
|---|---|---|
| Done | 4 | `/`, `/get-started`, `/industries`, `/features` (published; SEO copy still open on features) |
| Done | 12 | Legal pages built 2026-12-25 |
| Done | 20 | Report pages built 2026-12-25 |
| Done | 7 | 5 webinar pages, `/partner-program`, `/product-launch` |
| To build | 21 | 11 general, 4 landing, 4 event pages, `/about-us`, `/security` |
| Redirect | 18 | Not built; listed in `others.md` |
| Out of scope | 2 | `/partners`, `/integrations` |
| Blog | 1 | `/blog`, see [blog-pages.md](blog-pages.md) |
| **Total** | **85** | All single-segment rows of `crawl-inventory.csv`, `/` included |

| Work | Count |
|---|---|
| To build, by group | A company, service, conversion, topic: 14; B legal: 13; C loyalty-matters: 1 (the 20 reports are built); D year in review: 3; E events: 4 (the 5 webinars are built) |
| New blocks | 9, plus 1 optional (section 3.3) |
| Extensions to existing blocks and settings | 17 (section 3.2) |
| Route and type groundwork | 4 (section 4) |
| HubSpot form IDs used by these pages | 26 (20 group C, 6 group E). The 20 report forms are published in Sanity |
| Hub pages | 1 (`/product-launch`) |

### Status of every single-segment URL

The batch column refers to section 7. Redirect targets are in `others.md`.

| URL | Crawl ID | Status | Group | Batch | Section |
|---|---|---|---|---|---|
| `/` | URL-0001 | Done | - | CO-00 | Already placed |
| `/2023-rollup` | URL-0002 | To build | D | CO-22 | Landing Pages |
| `/2024-rollup` | URL-0003 | To build | D | CO-22 | Landing Pages |
| `/2025-benchmark-report` | URL-0004 | Built 2026-12-25 | C | CO-11 | Reports |
| `/2025-pulse-report` | URL-0005 | Built 2026-12-25 | C | CO-11 | Reports |
| `/2025-pulse-report-webinar-registration` | URL-0006 | Built 2026-12-25 | E | CO-18 | Webinars |
| `/2025-roll-up-year-in-review` | URL-0007 | To build | D | CO-22 | Landing Pages |
| `/2025-roller-skating-trends-report` | URL-0008 | Built 2026-12-25 | C | CO-09 | Reports |
| `/2025-water-park-trends-report` | URL-0009 | Built 2026-12-25 | C | CO-09 | Reports |
| `/2026-benchmark-report` | URL-0010 | Built 2026-12-25 | C | CO-11 | Reports |
| `/2026-bowling-trends` | URL-0011 | Built 2026-12-25 | C | CO-09 | Reports |
| `/2026-industry-benchmark-report-pre-register` | URL-0012 | Built 2026-12-25 | C | CO-11 | Reports |
| `/2026-pulse-report` | URL-0013 | Built 2026-12-25 | C | CO-11 | Reports |
| `/2026-wwa` | URL-0014 | To build | E | CO-20 | Events |
| `/2027-benchmark-report` | URL-0015 | Built 2026-12-25 | C | CO-12b | Reports |
| `/about-us` | URL-0016 | To build | A | CO-02 | Company |
| `/advanced-channel-management-supplemental-terms` | URL-0018 | To build | B | CO-05 | Legals |
| `/analytics-ebook` | URL-0019 | Built 2026-12-25 | C | CO-09 | Reports |
| `/api-terms-of-service` | URL-0020 | To build | B | CO-05 | Legals |
| `/blog` | URL-0021 | Blog | - | - | Already placed |
| `/business-growth-webinar` | URL-0958 | Built 2026-12-25 | E | CO-18 | Webinars |
| `/capital-terms-of-service` | URL-0959 | To build | B | CO-05 | Legals |
| `/centeredge-software-alternative` | URL-0960 | To build | A | CO-02 | General Pages |
| `/chatgpt-ebook` | URL-0961 | Built 2026-12-25 | C | CO-12b | Reports |
| `/circustrix` | URL-0962 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/company-facts` | URL-0964 | To build | A | CO-02 | General Pages |
| `/contact-us` | URL-0981 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/cross-site-tracking` | URL-0982 | To build | B | CO-05 | General Pages |
| `/customer-stories` | URL-0983 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/demo` | URL-0991 | To build | A | CO-16 | General Pages |
| `/dpa` | URL-0992 | To build | B | CO-04 | Legals |
| `/expanding-your-business-playbook` | URL-0995 | Built 2026-12-25 | C | CO-09 | Reports |
| `/features` | URL-0996 | Done | - | - | Already placed |
| `/from-airport-bowl-to-mega-city-webinar` | URL-1033 | Built 2026-12-25 | E | CO-18 | Webinars |
| `/get-started` | URL-1034 | Done | - | CO-00 | Already placed |
| `/get-started-2023` | URL-1035 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/get-started-ab` | URL-1036 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/guest-experience` | URL-1037 | To build | A | CO-14 | General Pages |
| `/guest-experience-playbook` | URL-1038 | Built 2026-12-25 | C | CO-09 | Reports |
| `/gx-score` | URL-1039 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/gx-show-ebook` | URL-1040 | Built 2026-12-25 | C | CO-09 | Reports |
| `/hq-accounts` | URL-1041 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/iaapa-europe-2026` | URL-1042 | To build | E | CO-20 | Events |
| `/iaapa-expo-orlando-2026` | URL-1043 | To build | E | CO-20 | Events |
| `/iaapaexpo2025` | URL-1044 | To build | E | CO-20 | Events |
| `/industries` | URL-1045 | Done | - | CO-00 | Already placed |
| `/instant-cashout-terms-of-service` | URL-1079 | To build | B | CO-05 | Legals |
| `/integration-partners` | URL-1080 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/integrations` | URL-1081 | Built 2026-12-26 | - | - | Partners |
| `/job-applicant-privacy-policy` | URL-1137 | To build | B | CO-05 | Legals |
| `/loyalty-matters` | URL-1138 | To build | C | CO-12b | Landing Pages |
| `/master-terms` | URL-1139 | To build | B | CO-04 | Legals |
| `/membership-ebook` | URL-1140 | Built 2026-12-25 | C | CO-09 | Reports |
| `/mystery-shopper-report` | URL-1141 | Built 2026-12-25 | C | CO-09 | Reports |
| `/online-ticketing-and-bookings` | URL-1143 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/opening-your-first-attraction-playbook` | URL-1144 | Built 2026-12-25 | C | CO-09 | Reports |
| `/partner-program` | URL-1145 | To build | A | CO-14 | Partners |
| `/partners` | URL-1146 | Out of scope | - | - | Partners |
| `/party-parent-report` | URL-1219 | Built 2026-12-25 | C | CO-09 | Reports |
| `/party-parent-webinar` | URL-1220 | Built 2026-12-25 | E | CO-18 | Webinars |
| `/paymenttos` | URL-1221 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/pricing` | URL-1223 | Built 2026-12-25 | A | CO-15 | General Pages |
| `/privacy-policy` | URL-1224 | To build | B | CO-04 | Legals |
| `/pro-service-request` | URL-1225 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/product-launch` | URL-1226 | To build | A | CO-16 | Product |
| `/professional-services` | URL-1238 | To build | A | CO-14 | General Pages |
| `/request-a-demo` | URL-1241 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/request-a-demo-roller` | URL-1242 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/reseller-terms-and-conditions` | URL-1243 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/roller-connect-salesforce-terms` | URL-1245 | To build | B | CO-05 | Legals |
| `/roller-payments` | URL-1246 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/roller-reseller-terms-of-use` | URL-1247 | To build | B | CO-05 | Legals |
| `/rpp-terms` | URL-1248 | To build | B | CO-05 | Legals |
| `/sample-privacy-policy` | URL-1249 | To build | B | CO-05 | Legals |
| `/school-vacation-optimization-guide` | URL-1250 | Built 2026-12-25 | C | CO-09 | Reports |
| `/security` | URL-1251 | To build | A | CO-02 | Company |
| `/self-service-experiences-webinar` | URL-1252 | Built 2026-12-25 | E | CO-18 | Webinars |
| `/sub-processors` | URL-1256 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/support` | URL-1257 | To build | A | CO-14 | General Pages |
| `/terms-of-service` | URL-1258 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/the-guest-experience-show` | URL-1259 | To build | A | CO-16 | General Pages |
| `/venue-launch-checklist` | URL-1260 | Built 2026-12-25 | C | CO-09 | Reports |
| `/venue-management-software` | URL-1261 | To build | A | CO-14 | General Pages |
| `/visitation-management-platform` | URL-1262 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/waiver-error` | URL-1263 | To build | A | CO-02 | General Pages |

## 2. Templates

| Template | Group | Pages | Shape |
|---|---|---|---|
| T-S company/service | A | about-us, security, support, professional-services, partner-program, guest-experience | Hero, rows or cards, optional proof and FAQ, closing CTA on security and support |
| T-L long landing | A | venue-management-software, centeredge-software-alternative | Hero, logos, stacked rows, extra module, CTA |
| T-P pricing | A | pricing | Hero, logos, plans and comparison, stats, stories, FAQ, CTA |
| T-R release index | A | product-launch | Hero, one entry per release |
| T-DOC fact sheet | A | company-facts | Hero, prose sections |
| T-U utility/embed | A | demo, the-guest-experience-show, waiver-error | Hero and/or third-party embed, or a short message |
| T-LEG legal | B | 11 of 13 | Centred H1, one rich-text body |
| T-LEG sidebar | B | master-terms | Same plus a "Legal Information" sidebar |
| T-BLANK | B | cross-site-tracking | No header, footer or content; tag snippet; noindex |
| C-T1 ebook split | C | 11 | Text and cover image on a tinted half, form on the right |
| C-T2 playbook | C | 2 | Full-width heading, image and text left, form right |
| C-T3 popup ebook | C | chatgpt-ebook | Centred hero; button opens the form |
| C-T4 long report | C | 3 | Navy hero, alternating rows, form, image band |
| C-T5 / C-T6 | C | 2026 benchmark / 2026 pulse | Hero, rows, form, image band |
| C-T7 | C | 2027-benchmark-report | Card hero, intro, form, "What you'll learn" |
| C-T8 campaign | C | loyalty-matters | Calendly hero, proof, stats, stories, FAQ, CTA; no header menu |
| YR-A / YR-B | D | 2023, 2024 / 2025 | Image hero, monthly features, stats, team, customer quotes, awards, promos, photos |
| EV-A trade show | E | 3 (2026) | Photo strip, intro, partners, agenda, quotes, form |
| EV-B | E | iaapaexpo2025 | Split hero, day slider, promos, quotes |
| WB-A / WB-B / WB-C | E | 2 / 2 / 1 | Speakers with inline form / form popup / form popup then video |

## 3. Component inventory

One name per block across the section documents and `solutions-pages.md`. "S0 to S2" are the solutions batches; "CO-" batches are in section 7.

### 3.1 Existing, reused as they are

| Block | Used by |
|---|---|
| `standaloneOneColumnBlock` | A, B (H1), C, D, E: heroes, intros, inline forms |
| `standaloneTwoColumnBlock` | A, C, D, E: hero and text-plus-media rows |
| `logoCarousel` | A, E (Europe and WWA partner sets need their own `logoSetGlobal`) |
| `testimonialCarouselReference` | A, C, D, E (loop design; each new set is a global document; matches not verified) |
| `statsRowBlock`, `faqBlock`, `ctaBandBlock` | A, C |
| `globalStatsBlock`, `reviewBadges`, `benefitListBlock` | A |
| `featureIndustrySelectorBlock` (with a `featureIndustryList`) | A (also see CX-12) |
| `trustedByBlock` | C (loyalty) |
| `cardsCarousel`, `cardGridBlock` | A |
| `divider` | C |

### 3.2 Extensions (deduplicated)

| ID | Block or setting | Change | Pages | Batch |
|---|---|---|---|---|
| CX-01 | HubSpot form (one-column, gated block, buttons) | After submit: redirect to file or URL, message, or open a video. Form can open in a dialog from a button | C (20), E (WB, events) | CO-07 |
| CX-02 | `standaloneOneColumnBlock` | Backgrounds #011840, soft blue, #0960F6, if not already covered (verify) | guest-experience, EV-A, 2026-pulse | CO-07 |
| CX-03 | `standaloneOneColumnBlock` | Anchor ID for jump buttons | C long reports, EV-A, WB-A | CO-07 |
| CX-04 | `standaloneOneColumnBlock` | Image-only band: separate mobile image, heading optional | C-T5, C-T6, year in review | CO-07 |
| CX-05 | `standaloneTwoColumnBlock` | Purple #603FF5 background (off-token) | guest-experience | CO-13 |
| CX-06 | `standaloneTwoColumnBlock` | Two figures in the column stat | 2026-benchmark | CO-10 |
| CX-07 | `standaloneTwoColumnBlock` | Icon list in a row, aurora background (only if CN-05 is rejected) | product-launch | CO-16 |
| CX-08 | `featureSliderBlock` | Navy #011840 background, added beside solutions E5 dark #032663 | support | CO-13 |
| CX-09 | `cardGridBlock` | On top of solutions E3 image card: second link; image-only cards with wide span | partner-program, 2025 roll-up | CO-13, CO-21 |
| CX-10 | `cardsCarousel` | Logo card (logo, text, external link), sliding row | Orlando 2026 | CO-19 |
| CX-11 | `testimonialCarousel` global | Quote slider design with logo, quote, highlight and story link; check existing designs first | professional-services, 3 EV-A | CO-13 |
| CX-12 | `featureIndustrySelectorBlock` | Full-width navy with industry dropdown; verify the built dark style covers it | guest-experience, venue-management-software | CO-13 |
| CX-13 | `bookingFormBlock` | Scheduler-only mode, links by AMER, APAC, EMEA (separate from solutions E8 "Section" layout) | loyalty-matters | CO-12 |
| CX-14 | `benefitListBlock` | Optional section button (on top of solutions E7) | 2027-benchmark | CO-12 |
| CX-15 | `statsRowBlock` | Brand name and link per figure (on top of solutions E1, E2) | 3 roll-ups | CO-21 |
| CX-16 | Page setting | Hide the header menu; or no header and footer | loyalty-matters, cross-site-tracking | CO-01 |
| CX-17 | Page or section option | Confetti, respects reduced motion | 2024, 2025 roll-ups | CO-21 |

### 3.3 New blocks

| ID | Name | Content | Pages | Batch |
|---|---|---|---|---|
| CN-01 | `legalTextBlock` | Portable Text (H2 to H4, emphasis, links); bullet, decimal, lower-alpha, lower-roman and unmarked lists, at least 3 levels; line breaks and fixed indent; table member (merged cells, lists and nested tables, highlight; sanitised allow-listed HTML; scrolls on phones); left or justify choice; optional sticky sidebar, hidden under 768px | 12 legal | CO-03 |
| CN-02 | `gatedContentBlock` | Eyebrow (heading level selectable), headline, rich body, cover image with alt, `hubspotForm` reference, after-submit fields. Tinted half (#CEDFFD from 768px) or plain; optional full-width heading | 13 (C-T1, C-T2) | CO-08 |
| CN-03 | `pricingPlansBlock` | Built 2026-12-25. Up to 4 plans (name, text, included list, badge, button); accessible comparison table with sticky plan header. No currency list: live hides it | pricing | CO-15 |
| CN-04 | `channelEmbedBlock` | Allow-listed embed with title: Wistia channel (GX show), Consensus demo (demo; if no existing block can hold it, not verified) | GX show, demo | CO-16 |
| CN-05 (optional) | `releaseBlock` | Month, H2, text, icon list, button, desktop and mobile image (`launchCard` schema exists without a component) | product-launch | CO-16 |
| CN-06 | Card showcase hero (name to agree) | Eyebrow, H1, intro, button, 7 report card images in a track | 2027-benchmark | CO-12 |
| CN-07 | `monthlyFeaturesBlock` | Swiper of month, icon, label, link (15, 16, 18 items) | 3 roll-ups | CO-21 |
| CN-08 | `photoStripBlock` | Full-bleed image row | 3 EV-A, 2024, 2025 | CO-19 |
| CN-09 | `eventAgendaBlock` | Days and items; accordion (EV-A) or slider (EV-B); base on unrendered `eventProgramme` | 4 events | CO-19 |
| CN-10 | `peopleBlock` | Name, role, company, photo, group heading; base on unrendered `speakerList` | 4 webinars, 2 watch pages | Built 2026-12-25 (not based on `speakerList`) |

**Shared with solutions (built there, not counted here):** `planSummaryBlock` (S2), extensions E1 to E8 (S1, S2).

**Merged duplicates:** part D's gated video hero is CX-01, not a new block. Part B's sidebar is an option of CN-01. Parts A and D asked for the same quote slider (CX-11).

### 3.4 Not used

`columnsBlock` and every legacy block, `resultsList`, `featuresStackedContent`, `featuresHorizontalSlider`, `quote`, `comparisonTable`, `featuresPricingCard`, `widgetStats`, `trustedPartner`, `rawHtmlPage` (no route, unfiltered HTML). Rejected: a form media type on `standaloneTwoColumnBlock`; one block per legal clause; a whole-page HTML field for legal text.

## 4. What the code and Sanity have today (the gaps)

| ID | Gap | Detail | Batch |
|---|---|---|---|
| GW-1 | `page` | Allows only set B, `twoColumnSection` and a post reference; `[slug].astro` does not render divider, logoCarousel, reviewBadges or other new blocks; `getPage` does not expand them; announcement bar only from `landingPage`. Noindex field on `page` not verified | CO-01 |
| GW-2 | `reportPage` | 0 published; allows only `columnsBlock`, two-column, global stats, divider; `[slug].astro` does not query it. 9 slugs already hold empty `landingPage` or `page` documents that would shadow it | CO-07 |
| GW-3 | `eventPage` | 0 published; same narrow allow-list; no query or route; no date or location fields | CO-17 |
| GW-4 | `landingPage` | Needs bookingForm, trustedBy, statsRow, testimonialCarouselReference (loyalty) and the year-in-review blocks, plus rendering. 4 empty documents for years and pulse webinar | CO-12, CO-21 |

Other facts: `pricingPage` and `demoPage` singletons have no route and are not published. `page` documents exist for `about-us` and `demo` (empty). Published `hubspotForm` documents: get-started (`ff528f56`) and newsletter (`efa7bd0a`, on every fetched page footer, footer use inferred). HubSpot forms render on the live domain and local Get Started only, so after-submit cannot be checked on previews. `vercel.json` has only the `/admin` redirect. 

## 5. Document type changes

| Type | Change | Migration |
|---|---|---|
| `page` | Add the new and reused sections, noindex and SEO fields, header menu setting | None; existing documents are empty |
| `reportPage` | Add one-column, `gatedContentBlock`, benefit list, CN-06; add route | Empty `landingPage` and `page` documents on 9 slugs must be removed or unpublished, with your go-ahead |
| `legalPage` | Built 2026-12-25: type, Legals desk item, `legalTextBlock`, route and cache case | Empty `page` documents for `api-terms-of-service` and `dpa` deleted 2026-12-25. `legalPage` added to the Sanity webhook filter 2026-12-25 |
| `webinarPage` | Built 2026-12-25: type, desk item, blocks, route and cache case. `webinarPage` added to the Sanity webhook filter 2026-12-25 | Empty pulse webinar `landingPage` deleted 2026-12-25 |
| `eventPage` | Add blocks used in group E; add `eventStartDate`, `eventEndDate`, `eventType`; add to `[slug].astro` | None; the empty pulse webinar `landingPage` was deleted 2026-12-25 |
| `landingPage` | Add sections for loyalty and year in review | None |
| `pricingPage`, `demoPage` | Not used; retire later (D-02) | None |
| `testimonialCarousel`, `featureIndustryList`, `logoSetGlobal` | New sets where a page needs one | New documents |
| `hubspotForm` | No type change; new documents (26 form IDs, Get Started one corrected) | New documents, drafts |

No effective-date or version fields for legal pages: dates are part of the copy.

## 6. Proposed approach

- Portable Text for legal prose; sanitised HTML only for tables. Typed clause numbers stay typed; automatic numbers are compared clause by clause.
- One responsive section replaces each desktop/mobile duplicate pair.
- `page` for company pages, `legalPage` for legal pages, the Product types for `/product-launch`, `reportPage` for reports, `eventPage` for events, `webinarPage` for webinars, `landingPage` for year in review and loyalty.
- One form-behaviour change (CX-01) serves reports and webinars.

Decisions are in section 9; designer items in section 8b.

## 7. Proposed build order

Run solutions S0, S1, S2 (`solutions-pages.md` section 10a) before CO-07 and later. Each row is a new task. Each code batch is followed by a code-reviewer task (section 8c). Every final report is 150 words maximum.

| Batch | Group | Work | Agent | Review |
|---|---|---|---|---|
| CO-00 | - | Readiness check of `/`, `/get-started`, `/industries` | site-editor | you |
| CO-01 | A | `page` support (GW-1, CX-16) | design-engineer | CR |
| CO-02 | A | Reuse-only pages: security, company-facts, about-us, waiver-error, centeredge | site-editor, one task per page | code-reviewer |
| CO-03 | B | `legalTextBlock` (done 2026-12-25) | design-engineer | CR |
| CO-04 | B | Converter and 3 pilot pages (done 2026-12-25) | design-engineer | CR (text diff) |
| CO-05 | B | Other 9 legal pages (done 2026-12-25) and `/cross-site-tracking` | design-engineer | CR |
| CO-06 | B | Legal SEO, footer links, checks | site-editor | legal owner, designer |
| CO-07 | C | `reportPage` route, CX-01, CX-02, CX-03, CX-04 | design-engineer | CR |
| CO-08 | C | `gatedContentBlock` | design-engineer | CR |
| CO-09 | C | 13 gated pages, two tasks (6 and 7) | site-editor | code-reviewer |
| CO-10 | C | CX-06 | design-engineer | CR |
| CO-11 | C | 5 long reports | site-editor | code-reviewer |
| CO-12 | C | CN-06, CX-13, CX-14, loyalty types | design-engineer | CR |
| CO-12b | C | 2027 report, chatgpt-ebook, loyalty-matters drafts | site-editor | code-reviewer |
| CO-13 | A | CX-05, 08, 09 (link), 11, 12 | design-engineer | CR |
| CO-14 | A | support, professional-services, partner-program, guest-experience, venue-management-software | site-editor | code-reviewer |
| CO-15 | A | `pricingPlansBlock` and pricing page: built 2026-12-25 | design-engineer | CR |
| CO-16 | A | product-launch, demo, GX show | design-engineer | CR |
| CO-17 | E | `eventPage` support (GW-3), `peopleBlock` | design-engineer | CR |
| CO-18 | E | 5 webinar pages: built 2026-12-25, plus 3 watch pages | site-editor | code-reviewer |
| CO-19 | E | CN-08, CN-09, CX-10 | design-engineer | CR |
| CO-20 | E | 4 event pages | site-editor | code-reviewer |
| CO-21 | D | CN-07, CX-09 (wide), CX-15, CX-17 | design-engineer | CR |
| CO-22 | D | 3 year-in-review pages | site-editor | code-reviewer |
| CO-23 | - | Redirect table: done 2026-12-25, in `others.md` | ia-architect | you |
| CO-24 | - | Add redirects: in `astro-app/vercel.json` since 2026-12-25; test after the next deploy | design-engineer | CR |

## 8. Assignments

Paste each brief as its own new task, in order. Start the next only when the review of the previous one is closed.

### 8a. design-engineer work packages

> **CO-01. Agent: design-engineer. New task.** Inputs: `docs/ia/build-plan.md` sections 3 and 4 (GW-1); `general-pages.md` and `company-pages.md`; `astro-app/src/pages/[slug].astro`; the pages queries; the `page` schema. Do: allow, project, type and render on `page` the existing new blocks used by the company, general and partner pages (and divider); confirm or add noindex and SEO fields; add the CX-16 setting (hide header menu, or no header and footer). Acceptance: each block renders on a scratch draft in Presentation (then removed); existing pages unchanged; Header Theme comes only from the field; build passes; no Sanity publish, no commit. Final report: 150 words maximum.

> **CO-03. Agent: design-engineer. New task.** Inputs: `docs/ia/build-plan.md` section 3.3 (CN-01); `legal-pages.md`; `[slug].astro`; page queries; `sectionBodyText.ts`; live `/dpa`, `/privacy-policy`, `/master-terms`. Do: build `legalTextBlock` with the sidebar option and add it to `legalPage`; add `legalPage` to `[slug].astro`, its query and `api/revalidate.ts`. Acceptance: a test draft shows all list types, 3 nesting levels, a merged-cell nested table with no page-level sideways scroll on phones, and the sidebar; unsafe HTML is stripped; no publish or commit. Final report: 150 words maximum.

> **CO-04. Agent: design-engineer. New task.** Inputs: CO-03 output, live HTML of `/dpa`, `/privacy-policy`, `/master-terms` (or a HubSpot export if the user supplies one). Do: write a repeatable converter to `legalTextBlock`; create `legalPage` drafts only; write a text diff per page (only whitespace and non-breaking spaces normalised) and compare list numbering item by item, reading DPA automatic numbers from the rendered live page. Never retype or correct wording. Acceptance: zero word, number or punctuation differences; link targets identical unless decided in D-12 or D-13; differences listed. Final report: 150 words maximum.

> **CO-05. Agent: design-engineer. New task.** Inputs: the approved converter; the 9 other legal URLs in `legal-pages.md`; live `/cross-site-tracking`. Do: convert the 9 as `legalPage` drafts with the same checks; create a `/cross-site-tracking` draft as a `page` document with no header or footer, noindex, title "test cross site script", and report whether the site's existing tag manager and consent setup can load `GTM-523D5KT` there (do not add a second container without telling the user). Acceptance: as CO-04; blank page matches live. Final report: 150 words maximum.

> **CO-07. Agent: design-engineer. New task.** Inputs: `docs/ia/build-plan.md` sections 3.2 (CX-01, 02, 03, 04) and 4 (GW-2); `report-pages.md`; `utils/hubspot-loader.ts`; `[slug].astro`. Do: add `reportPage` to the route and allow-list with GROQ and form reference; CX-01 to CX-04. Acceptance: redirect, message, video and dialog behaviours are fixed options; dialog is keyboard operable and returns focus; existing forms unchanged; never submit a form; build passes; nothing published or committed. Final report: 150 words maximum.

> **CO-08. Agent: design-engineer. New task.** Inputs: section 3.3 (CN-02); `report-pages.md`; live `/2026-bowling-trends`, `/guest-experience-playbook`. Do: build `gatedContentBlock` (tinted and plain, optional full-width heading), allow on `reportPage`. Acceptance: matches live at 1440 and 390; one H1; image needs alt; no colour fields. Final report: 150 words maximum.

> **CO-10. Agent: design-engineer. New task.** Inputs: section 3.2 (CX-06); `report-pages.md` (`/2026-benchmark-report`); live page. Do: two-figure column stat; check visually whether rows 4 to 6 are dark (not verified) and report. Acceptance: matches at 1440 and 390; single-stat uses unchanged. Final report: 150 words maximum.

> **CO-12. Agent: design-engineer. New task.** Inputs: section 3; `report-pages.md` (`/2027-benchmark-report`), `landing-pages.md` (`/loyalty-matters`); live pages. Do: CN-06, CX-13, CX-14, and `landingPage` allow-list and rendering for bookingForm, trustedBy, statsRow, testimonialCarouselReference. Acceptance: matches live at 1440 and 390; reduced motion respected; Get Started and benefit lists unchanged; nothing published or committed. Final report: 150 words maximum.

> **CO-13. Agent: design-engineer. New task, after solutions S1.** Inputs: section 3.2; `general-pages.md`, `partner-pages.md`; live `/support`, `/partner-program`, `/guest-experience`, `/professional-services`. Do: check what already exists, then CX-05, 08, 09 (second link), 11, 12. Acceptance: options are fixed lists; existing content unchanged; matches live at three widths; keyboard operable. Final report: 150 words maximum.

> **CO-15. Agent: design-engineer. New task, after solutions S2 and decision D-03.** Inputs: `general-pages.md` (`/pricing`), live page, D-04. Do: build `pricingPlansBlock` (schema, component, query) reusing the plan object of `planSummaryBlock`, then write the `/pricing` `page` draft. Acceptance: currency switch, compare toggle and table match live; programmatic table headers; works at phone width; drafts only. Final report: 150 words maximum.

> **CO-16. Agent: design-engineer. New task, after D-05, D-06, D-07.** Inputs: `product-pages.md` (`/product-launch`), `general-pages.md` (`/demo`, GX show). Do: CN-05 or CX-07, CN-04, and the drafts: `page` for `/demo` and the GX show, the Product type in `product-pages.md` for `/product-launch`. Acceptance: matches live apart from agreed changes; embeds load only on their own page; images have alt; drafts only. Final report: 150 words maximum.

> **CO-17. Agent: design-engineer. New task.** Inputs: sections 4 (GW-3) and 5; `event-pages.md`, `webinar-pages.md`. Do: `eventPage` sections, date and type fields, query, `[slug].astro`; the same route, query and `api/revalidate.ts` support for `webinarPage`; `peopleBlock` from `speakerList`. Acceptance: a test draft resolves at its root slug; other routes unchanged; no deletion of the pulse `landingPage` without approval; build passes. Final report: 150 words maximum.

> **CO-19. Agent: design-engineer. New task.** Inputs: section 3; `event-pages.md`; live event pages. Do: CN-08, CN-09 (accordion and slider), CX-10. Acceptance: matches at 1440 and 390; keyboard operable; images have alt; an ended state only if D-20 asks for it. Final report: 150 words maximum.

> **CO-21. Agent: design-engineer. New task.** Inputs: section 3; `landing-pages.md`; live roll-ups. Do: CN-07, CX-09 (image-only wide cards; confirm the masonry look), CX-15, CX-17, and `landingPage` allow-list and rendering for the group D blocks (GW-4). Acceptance: matches at 1440 and 390; reduced motion stops confetti and animation; drafts only. Final report: 150 words maximum.

> **CO-24. Agent: design-engineer. New task, after CO-23 is approved.** Inputs: the approved redirect table. Do: add the redirects. Acceptance: each returns 301 to its target on a preview deploy, no chains; nothing committed without approval. Final report: 150 words maximum.

### 8b. Designer review items (human)

Pricing table on phones; purple #603FF5 and navy sections; company-facts readability; support navy slider; product-launch background; legal heading sizes (Salesforce H1), list markers, tables, sample-policy highlight and sidebar; 2025 benchmark static images; 2026 benchmark figure rows; event partner grid and agenda; year-in-review cards and confetti. The legal owner signs off each legal page before publish.

### 8c. code-reviewer gates

> **CR (after each design-engineer batch). Agent: code-reviewer. New task, read-only.** Inputs: `docs/ia/build-plan.md` (batch <batch>), its brief, `git diff`. Check: projections match schema field names; no editor setting can break a page; sanitiser and link safety; contrast, focus, keyboard; one H1; tokens not hard-coded colours; no hard-coded header theme or copy; missing optional fields; no regression on other uses of changed blocks. Verdict: approve / approve with changes / reject, with file and line. Final report: 150 words maximum.

> **CR-L (after CO-04 and CO-05). Agent: code-reviewer. New task, read-only.** Inputs: the converter and text diffs. Check that the diff cannot hide changed words, numbers or list order. Verdict: go or no-go. Final report: 150 words maximum.

> **CR-P (after each site-editor page batch). Agent: code-reviewer. New task, read-only.** Inputs: the section document rows, the drafts in local preview, the live pages. Check at 390 and 1440: section order, copy, links (no trailing slash, no 404), alt text, one H1, header theme, published documents unchanged. Final report: 150 words maximum.

### 8d. site-editor tasks

> **CO-00. Agent: site-editor. New task.** Inputs: `others.md`, project decision notes, `get-started-page.md`, drafts. Do: read-only check of `/`, `/get-started`, `/industries` drafts against live, including which form ID the get-started draft holds; list what is left to publish. Acceptance: gap list; no writes, no publishing. Final report: 150 words maximum.

> **Page brief (CO-02, CO-09, CO-11, CO-12b, CO-14, CO-18, CO-20, CO-22). Agent: site-editor. New task for the batch or page named: <batch>, <URLs>.** Inputs: the section document for those URLs, the live pages, the backup convention in `~/Documents/Frontend/sanity-backups/` (backup, dry run, apply, verify, rollback). Do: write drafts only (slug, title, SEO title and description as live, Header Theme, sections in live order) from existing blocks; create any `hubspotForm`, logo or testimonial documents as drafts, taking form IDs and file links from live; use `{customerCount}` for the venue count unless D-10 says otherwise. Do not submit forms. Where it lists a wrong PDF or redirect, stop and ask before copying it. Acceptance: order, copy, alt text and links (no trailing slash, final URLs) match; published documents unchanged. Final report: 150 words maximum.

> **CO-06. Agent: site-editor. New task.** Inputs: approved legal drafts, `legal-pages.md`. Do: set SEO title and description as live (none on Capital unless supplied), header theme, noindex per D-14; check footer legal links have no trailing slash. Do not edit body copy. Acceptance: 13 drafts preview correctly; nothing published. Final report: 150 words maximum.

> **Publish (only after your go-ahead). Agent: site-editor. New task per group.** Inputs: approved drafts. Do: confirm site and Studio are deployed; publish forms and globals first, then pages; check each URL without submitting. Stop on any error. Final report: 150 words maximum.

### 8e. ia-architect follow-ups

> **CO-23. Agent: ia-architect. New task.** Inputs: the redirect table in `others.md`, D-09, `sitemap.md`, `crawl-inventory.csv`. Do: add the 18 rows to `redirects.csv`, re-check targets, trailing-slash variants and `/customer-stories` against the `/customers/stories` decision; record the existence of `/business-growth-webinar-watch`, `/self-service-webinar`, `/party-parent`, `/waiver` targets if referenced. Acceptance: old, new, code, reason per row; no chains. Final report: 150 words maximum.

> **Split and record. Agent: ia-architect. New task, after your answers to section 9.** Inputs: this document, the section documents, `page-types.md`, `section-inventory.md`, `sitemap.md`. Do: record decisions; update PT-16 to PT-19 and the section inventory (no contents list on legal pages, as live has none). Acceptance: documents agree; no page table lost. Final report: 150 words maximum.

## 9. Decisions

| ID | Question | Recommendation |
|---|---|---|
| D-01 | Get Started form: published ID differs from the one you chose | Put `20a46e0f...` in the form document after checking the draft |
| D-02 | `page` documents for pricing and demo, or the unused singletons? | `page`: one route, one model |
| D-03 | Plan card shared between solutions `planSummaryBlock` and `pricingPlansBlock`? | Yes: one plan object; settle before S2 |
| D-04 | No price figures found in pricing HTML; confirm plans show none | Build without price fields |
| D-05 | Demo has 8 video cards hidden on live | Do not build them |
| D-06 | GX show is a bare Wistia channel with no header, footer or H1 | Keep the embed, add header, footer and H1 (small departure) |
| D-07 | Product launch: `releaseBlock` or two-column rows? | New block; editors add one about twice a year |
| D-08 | Keep purple #603FF5? | Yes, as a named token |
| D-09 | Target for `/reseller-terms-and-conditions` | Settled: live now redirects it to `/roller-reseller-terms-of-use` (checked 2026-12-25) |
| D-10 | Live says both "3,500+" and "3,800+" venues | Copy as live now; later one `{customerCount}` |
| D-11 | Legal source: live HTML or legal originals? | Live HTML; HubSpot export if available. Is there a legal approver? |
| D-12 | Redirecting or broken links inside legal text | Keep the text; fix with redirects; ask legal about the reseller terms |
| D-13 | `docs.roller.app` link on API terms carries HubSpot tracking parameters | Strip them from the target only |
| D-14 | Index `/sample-privacy-policy`? | As live (indexable); ask legal |
| D-15 | Sample policy uses H2 for sentences and has an empty H2; privacy policy has no headings | Same look, sentences as bold paragraphs; leave privacy as is |
| D-16 | PDFs sit on HubSpot hosting (one on `www.roller.software/hubfs/`) | Move to Sanity file assets; the 2027 link breaks when the domain moves |
| D-17 | Rebuild the 2025 benchmark animations? | No, static images (departs from like-for-like) |
| D-18 | Build the three old long reports? | Yes (slugs kept); confirm pre-register copy and PDF |
| D-19 | Wrong PDFs (U1, U2) | Get correct files from Marketing before building |
| D-20 | Past event pages | Build all four (like-for-like); ask Marketing about an "ended" state, and whether iaapaexpo2025 may redirect |
| D-21 | `eventPage` or `landingPage` for events and webinars? | Decided 2026-12-25: `eventPage` for events, a separate `webinarPage` for webinars |
| D-22 | Year-in-review monthly features and confetti | Build once; confetti last, as an option |
| D-23 | Year-in-review figures are baked into images | Keep images with full alt text; real figures later |
| D-24 | Airport Bowl redirect (U3) | Resolved 2026-12-25: the redirect is a leftover setting; live plays the video in a popup, and the new page does the same |
| D-25 | Merge desktop/mobile duplicate sections? | Yes |
| D-26 | Remove empty documents that would shadow new `reportPage` and `eventPage` slugs | Yes, per batch, with a backup |

## Assumptions and not verified

- Nothing was rendered: layout, spacing, hover, animation, carousels, phone layouts and some backgrounds are read from markup and CSS.
- Sanity drafts were not read. Draft states for `/`, `/get-started`, `/industries` come from project notes and repo documents.
- HubSpot form fields and HubSpot-side submit settings were not read; no form was submitted. PDFs and case-study links were not fetched.
- Redirect rows other than `/pro-service-request` come from the crawl CSV.
- Coverage of existing block options (CX-02, CX-12, list and link support in one-column, optional card links) is from the inventory, not tested.
- Legal nesting depth and the number of nested privacy tables were not measured; word counts are from the CSV.
- The two `/events/*` pages were not fetched.

## Check against live, 2026-12-26

The live sitemap (919 addresses) and the crawl list were compared with published Sanity content and the redirects. The check covers whether each page has published content, not how it looks.

**17 pages with a one-part address are still to build.**

| Group | Count | Pages | Details |
|---|---|---|---|
| General | 9 | `/demo`, `/professional-services`, `/guest-experience`, `/venue-management-software`, `/centeredge-software-alternative`, `/the-guest-experience-show`, `/company-facts`, `/waiver-error`, `/cross-site-tracking` | [general-pages.md](general-pages.md) |
| Landing | 4 | `/2023-rollup`, `/2024-rollup`, `/2025-roll-up-year-in-review`, `/loyalty-matters` | [landing-pages.md](landing-pages.md) |
| Events | 4 | `/iaapa-expo-orlando-2026`, `/iaapa-europe-2026`, `/2026-wwa`, `/iaapaexpo2025` | [event-pages.md](event-pages.md) |

Other gaps:

- **Two-part event pages:** `/events/iaapaexpo2024`, `/events/iaapafecsummit2025` ([event-pages.md](event-pages.md)).
- **Blog guide pages:** `/blog/industries/roller-skating-rinks`, `/blog/industries/trampoline-parks` ([blog-pages.md](blog-pages.md)).
- **`/partners`:** the live service directory and our Partners landing page share the address ([partner-pages.md](partner-pages.md)).
- **Company pages:** content published, code not on staging ([company-pages.md](company-pages.md)).
- **`/integrations`:** 30 of 68 partners entered ([landing-pages.md](landing-pages.md)).
