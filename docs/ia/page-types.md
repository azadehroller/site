# Page types: roller.software rebuild

| | |
|---|---|
| **Purpose** | Define each page type that exists on the live site (plus the few new pages the approved sitemap adds): its job, audience, primary task, ordered sections, required metadata and the shared documents it references. This is the contract between the sitemap and the section inventory (deliverable 4). |
| **Inputs used** | `docs/ia/sitemap.md` (Approved; groups GRP-xx, families DSP-xx, exceptions EX-xx). `docs/ia/crawl-inventory.md` and `.csv` (PT-01 to PT-29, counts, sections, templates, indexability). `astro-app/src/pages/**` and `studio/src/schemaTypes/documents/*`, including a direct check of `competitor.ts`, `page.ts`, `post.ts` and `objects/seoFields.ts` for this document. `design-system.html` (baseline, treated as given). No re-crawl. |
| **Date** | 2026-12-07 |
| **Status** | Draft, Awaiting approval |
| **Next** | `section-inventory.md` (not started) |

## Summary

The user asked for page types "as they are". This document therefore keeps the 25 in-scope live types from the crawl (PT-01 to PT-29, minus the three out-of-scope PartnerPage types and the empty reserved PT-21), keeps every slug, and does not consolidate types. Two additions come from the approved sitemap, not from design preference: PT-30 (a section hub for the three new hub pages at `/solutions`, `/customers/stories` and `/competitor`) and PT-31 (the `/fr` and `/de` language landing pages). Each type has one specification table and one ordered section table. Sections are listed by concept (hero, logo wall, FAQ), because the deduplication into blocks is deliverable 4. Where a type has an existing route and schema, they are named; where it has none, that is stated. Findings FD-01 to FD-06 summarise the route and schema gaps. Merge and split ideas are in Open questions, not in the tables.

**Out of scope (unchanged).** PT-11 (partner directory), PT-26 (directory partner profile) and PT-27 (directory contact form): PartnerPage-served, no entries here. HubSpot `/partners/<slug>` (PT-10) and `/partner-program` with the two recruitment pages (PT-09) are in scope.

---

## 1. How to read this document

**Shared metadata sets.** To avoid repeating, the tables refer to these sets.

| ID | Set | Fields (editor-facing) | Notes |
|---|---|---|---|
| META-A | Core SEO | Page title (H1, exactly one), SEO title (tag, 50 to 60 characters), meta description (120 to 160 characters), share image with alt text, canonical (default self, no trailing slash), noindex toggle (default off) | Maps to the existing `seoFields` object (`seoTitle`, `seoDescription`, `seoImage` with `alt`, `noIndex`, `canonicalUrl`), which 22 of the 33 files in `schemaTypes/documents` already reference. |
| META-B | Structured data | A JSON-LD type chosen by the page type (see each table), generated from fields, not typed by editors | Today JSON-LD is site-wide boilerplate on 995 pages (AN-13). |
| META-C | Navigation and grouping | Sitemap group (GRP-xx), breadcrumb label, "show in menu", menu label and order | The `page` schema already has parent, `showInMenu`, `menuLabel`, `menuOrder`. Groups are logical, not URL segments (sitemap R-03). |
| META-D | Localisation | Language, translation of (reference to the English document), custom-slug override (empty by default), hreflang pair generated | Needed by every type with a wave of 1 to 4. |
| META-E | Freshness | Published date, last reviewed date | Fed to the sitemap `lastmod`. |

**Shared documents** (referenced, not copied into each page). The existing ones are named as in the repo. New ones are proposals for `content-model.md`.

| Short name | What | Exists today |
|---|---|---|
| SD-nav | Header, footer and promo slots, including the announcement bar | `footerGlobal`, `announcementBarSettings`; header content not verified |
| SD-stats | Global stats and stacked stats | `globalStats`, `statsSetStackedGlobalDoc` |
| SD-logos | Customer logo sets | `logoSet` and its reference |
| SD-industries | Industry selector | `industrySelectorGlobalDoc` |
| SD-forms | HubSpot form references | `formsGlobal`, `hubspotFormReference` |
| SD-tags | Blog tags | `blogTagsGlobal`, `blogTopic` |
| SD-author | Blog author | `blogAuthor` |
| SD-feature, SD-industry, SD-competitor, SD-partner | The page documents themselves, when referenced from other pages | `feature`, `industry`, `competitor`, `partner` |
| SD-story | Customer story | **none** (new) |
| SD-testimonial | A quote with attribution and optional logo | partly in `quote` blocks; no shared document |
| SD-event | Event with date, place, registration link | **none** (new) |
| SD-asset | Gated report or guide with form | **none** (new) |
| SD-legal-meta | Effective date and version for legal text | **none** (new) |

**Section markers.** R = required, O = optional, R* = required but its content is system-fixed (editors choose a variant, not the structure). Order is the order on the page.

**Coverage columns.** "Route" is the Astro route that serves the live URL pattern today. "Schema" is the Sanity document type. Both come from the crawl diff (8.2, 8.3) and a re-check of the schema folder. Whether content exists in Sanity for any page is not verified (LIM-09).

---

## 2. Summary matrix

| ID | Page type | Live pattern | Live count | Indexable | Route at the live URL | Schema | Loc. wave |
|---|---|---|---|---|---|---|---|
| PT-01 | Home | `/` | 1 | yes | `index.astro` | `homepage` | 1 |
| PT-02 | Conversion | `/pricing`, `/get-started`, `/demo` | 3 (+`/fr/commencer`, see PT-31) | yes | get-started only | `pricingPage` (no route), `getStartedPage`; demo none | 1 |
| PT-03 | Features index | `/features` | 1 | yes | yes | `featuresLandingPage` | 2 |
| PT-04 | Feature detail | `/features/<slug>` | 30 | yes (1 noindex duplicate) | yes | `feature` | 2 |
| PT-05 | Industries index | `/industries` | 1 | yes | yes | `industriesLandingPage` | 2 |
| PT-06 | Industry detail | `/industries/<slug>` | 21 | yes | yes | `industry` | 2 |
| PT-07 | Industry x product | `/industries/<industry>/<product>` | 7 | yes | none | none | 2 (inferred) |
| PT-08 | Competitor comparison | `/competitor/<slug>`, `/centeredge-software-alternative` | 17 | yes | route at `/competitors/[slug]` (wrong path) | `competitor` | 3 |
| PT-09 | Partner programme | `/partner-program`, `/partners/integration`, `/partners/service` | 3 | yes | `[slug]`; the two `/partners/*` hit `partners/[slug]` (not verified) | `page` or `partner` (not verified) | not planned (inferred) |
| PT-10 | Partner detail (HubSpot) | `/partners/<slug>` | 10 | yes | `partners/[slug]` | `partner` | not planned (inferred) |
| PT-12 | Solution | `/solutions/<slug>` | 3 | yes | yes | `solution` | 2 |
| PT-13 | Customer story | `/customers/stories/<slug>` (+ legacy, see below) | 2 current (+3 legacy, +5 legacy listings) | yes | none | none | 3 |
| PT-14 | Product launch | `/product-launch/<slug>` | 3 | yes | route at `/product/[slug]` (wrong path) | `productPage` | not planned |
| PT-15 | Product launch index | `/product-launch` | 1 | yes | route at `/product` (wrong path) | `productLandingPage` | not planned |
| PT-16 | Report or gated content | root level | 21 | yes (one noindex, `/loyalty-matters` is counted in PT-29 below) | `[slug]` | `landingPage` (generic) | not planned |
| PT-17 | Year in review | root level | 3 | yes | `[slug]` | `landingPage` (generic) | not planned |
| PT-18 | Event or webinar | root level, `/events/<slug>` | 12 | yes (2 `/fr` ones noindex, counted in PT-31) | `[slug]`; `/events/*` none | `landingPage` (generic) | 4 |
| PT-19 | Legal or policy | root level | 13 live, 12 kept | yes (1 noindex test page retired) | `[slug]` | `page` | 1 for privacy and master terms only; others not planned |
| PT-20 | Blog post | `/blog/<slug>` | 750 | yes | `blog/[slug]` (744); 5 tag-path posts none | `post` | not planned |
| PT-22 | Blog listing | `/blog`, `/blog/tag/<tag>`, `/blog/author/<name>`, pagination, legacy listings | 81 fetched (+92 pagination) | yes (page 2 canonicalises to `/blog`) | index, `blog/author`, `blog/page`; tags at `blog/topic` (wrong path) | `blogLandingPage`, `blogTopic`, `blogAuthor` | not planned |
| PT-23 | Company | `/about-us`, `/about-us/values`, `/company-facts`, `/security`, `/people-and-culture/careers-jobs` | 5 | yes | `[slug]` (single segment only) | `page` | not planned (inferred) |
| PT-24 | Services and support | `/support`, `/professional-services`, `/professional-services/<slug>` | 4 | yes | `[slug]`; nested none | `page` | not planned (inferred) |
| PT-25 | Utility | `/waiver-error` | 1 | noindex by decision (see assumption A-05) | none | none | not planned |
| PT-28 | Content hub | `/blog/industries/<slug>`, `/resources/featured`, `/the-guest-experience-show` | 4 | yes | none | none | not planned |
| PT-29 | Topic or product page | `/venue-management-software`, `/guest-experience`, `/products/rfid`, `/loyalty-matters` (noindex) | 4 | 3 yes, 1 noindex | `[slug]` | `page` | not planned |
| PT-30 | Section hub (new) | `/solutions`, `/customers/stories`, `/competitor` | 0 | yes | none (`competitors/index` at the wrong path) | `competitorsLandingPage` for one; others none | with the section they list |
| PT-31 | Language landing (new) | `/fr`, `/de` | 0 (+2 rebuilt pages) | yes, once translated | none | none | 1 |

Counts: PT-16 here is 21 per the crawl. `/loyalty-matters` is in PT-16 or PT-29 depending on view: the crawl counted it as a report (PT-16); the sitemap groups it under "Pages" (GRP-15). This document follows the sitemap and puts it in PT-29, so PT-16 is 20 effective pages. The crawl's PT-16 figure of 21 is kept in the table for traceability.

**Correction to the crawl inventory.** Crawl section 8.3 listed only `competitorsLandingPage` for competitors. The `competitor` document type also exists in `studio/src/schemaTypes/documents/competitor.ts` (with `seoFields`, `sections` and `announcementBar`), so PT-08 has a schema; only the route path is wrong.

---

## 3. Page types

### PT-01 Home

| | |
|---|---|
| Purpose | State what ROLLER is and route each visitor to the right path. |
| Audience | First-time visitors from search, ads and referral: venue owners and operators of attractions. |
| Primary task | Orient, then choose a path (explore features, find my industry, get started). |
| URL, example | `/` |
| Live count | 1. Template `home`. 3 further sections are present in markup but hidden on all devices (AN-10): not migrated. |
| Route, schema | `index.astro`, `homepage` |
| Localisation, indexability | Wave 1. Indexable. |
| JSON-LD (META-B) | Organization, WebSite, SoftwareApplication (with rating only if the rating source is kept; see A-06) |
| Required metadata | META-A, META-C (none, it is the root), META-D, META-E not needed |
| Shared documents | SD-nav, SD-logos, SD-stats, SD-industries, SD-testimonial (review band) |

| Order | Section | R/O |
|---|---|---|
| 1 | Hero (heading, buttons, image) | R |
| 2 | Logo wall | R |
| 3 | "What brings you here" path cards | R |
| 4 | Two feature stacked-content blocks | O |
| 5 | CTA banner | R |
| 6 | Review and stats band | O |

### PT-02 Conversion (pricing, get started, demo)

| | |
|---|---|
| Purpose | Move a ready visitor to a purchase decision or contact. |
| Audience | Evaluators close to a decision; buyers. |
| Primary task | Pick a plan (`/pricing`), book time or sign up (`/get-started`, `/demo`). |
| URL, example | `/pricing`, `/get-started`, `/demo` |
| Live count | 3 (plus the French get-started seed, counted under PT-31). Templates: pricing, get-started, demo, simple-header. Three further aliases redirect (`/request-a-demo*`, `/get-started-2023`, `/get-started-ab`). |
| Route, schema | `/get-started`: `get-started.astro`, `getStartedPage`. `/pricing`: `pricingPage` exists but no route loads it. `/demo`: none (would fall to `[slug]`). |
| Localisation, indexability | Wave 1. Indexable. Canonical of `/pricing` and `/get-started` has a trailing slash today and must lose it (sitemap section 6). |
| JSON-LD | `/pricing`: Offer markup only if prices come from fields (not verified on the live page); all: WebPage, plus FAQPage when an FAQ is present |
| Required metadata | META-A, META-B, META-C, META-D, META-E (last reviewed, especially pricing) |
| Shared documents | SD-nav (a "focused conversion" header variant), SD-forms (HubSpot form or region-based booking), SD-logos, SD-stats, SD-testimonial |

The three pages differ. The table gives the union. Pricing needs plan cards. Get started and demo need the form or booking section. Both are variants of one type on the live site; see Open question Q-02.

| Order | Section | R/O | Variant |
|---|---|---|---|
| 1 | Hero | R | all |
| 2 | Logo wall | O | pricing |
| 3 | Plan cards (card-pricing) | R | pricing only |
| 4 | Form or region-based booking | R | get-started, demo |
| 5 | Quotes | O | get-started |
| 6 | Stats | O | all |
| 7 | FAQ | R | pricing, get-started |
| 8 | CTA banner | O | pricing |

### PT-03 Features index

| | |
|---|---|
| Purpose | Show the whole platform and send visitors to the right feature. |
| Audience | Evaluators comparing capabilities. |
| Primary task | Find the feature that solves my problem. |
| URL, example | `/features` |
| Live count | 1. Template `features-list`. |
| Route, schema | `features/index.astro`, `featuresLandingPage` |
| Localisation, indexability | Wave 2. Indexable. |
| JSON-LD | CollectionPage |
| Required metadata | META-A, META-B, META-C, META-D |
| Shared documents | SD-feature (the grid reads from all features; grouped by the five navigation groups), SD-stats, SD-testimonial, SD-nav |

| Order | Section | R/O |
|---|---|---|
| 1 | Hero | R |
| 2 | Feature card grid (system-generated from SD-feature, grouped) | R* |
| 3 | Review and stats | O |
| 4 | FAQ | O |
| 5 | Testimonial slider | O |

### PT-04 Feature detail

| | |
|---|---|
| Purpose | Explain one capability, its proof, and how it connects to other features and industries. |
| Audience | Evaluators and existing customers researching a capability. |
| Primary task | Decide whether this feature meets my need, then take the next step (demo or get started). |
| URL, example | `/features/pos`, `/features/online-ticket-system`, `/features/multi-venue-management` |
| Live count | 30 (4 different live templates, median 7 sections). `/features/pos-system/` is a noindex duplicate, kept for now (EX-04). |
| Route, schema | `features/[slug]`, `feature` |
| Localisation, indexability | Wave 2. Indexable. |
| JSON-LD | WebPage plus FAQPage when an FAQ is present; SoftwareApplication feature reference (not verified) |
| Required metadata | META-A, META-B, META-C (group: one of the five feature groups), META-D, META-E |
| Shared documents | SD-logos, SD-industries, SD-testimonial, SD-stats, SD-forms (CTA), SD-industry and SD-feature (related), SD-competitor (optional) |

| Order | Section | R/O |
|---|---|---|
| 1 | Hero | R |
| 2 | Logo wall | O |
| 3 | Stacked content (feature explanations, one or more) | R |
| 4 | Horizontal slider (sub-features) | O |
| 5 | Industry selector and stats | O |
| 6 | Quote | O |
| 7 | FAQ | O |
| 8 | CTA banner | R |

### PT-05 Industries index

| | |
|---|---|
| Purpose | Let a visitor find their venue type. |
| Audience | Operators who think in terms of their venue (trampoline park, bowling, FEC). |
| Primary task | Pick my industry. |
| URL, example | `/industries` |
| Live count | 1. No H1 today (AN-09); an H1 is required. |
| Route, schema | `industries/index.astro`, `industriesLandingPage` |
| Localisation, indexability | Wave 2. Indexable. |
| JSON-LD | CollectionPage |
| Required metadata | META-A, META-B, META-C, META-D |
| Shared documents | SD-industries, SD-logos, SD-testimonial, SD-nav |

| Order | Section | R/O |
|---|---|---|
| 1 | Hero with H1 | R |
| 2 | Industry selector (generated) | R* |
| 3 | Logo wall | O |
| 4 | Stacked content | O |
| 5 | Quote | O |
| 6 | CTA banner | R |

### PT-06 Industry detail

| | |
|---|---|
| Purpose | Show that ROLLER fits a specific venue type, with proof from that industry. |
| Audience | Owners and managers of that venue type. |
| Primary task | Confirm that ROLLER works for my kind of venue and see results. |
| URL, example | `/industries/trampoline-parks-software`, `/industries/family-entertainment-center-software` |
| Live count | 21 (median 9 sections; template `industry-individual`, one on `home`). |
| Route, schema | `industries/[slug]`, `industry` |
| Localisation, indexability | Wave 2. Indexable. |
| JSON-LD | WebPage plus FAQPage when present |
| Required metadata | META-A, META-B, META-C, META-D, META-E |
| Shared documents | SD-logos, SD-testimonial, SD-story (results; once it exists), SD-feature (related), SD-stats, SD-industries, SD-forms, SD-competitor (comparison table) |

| Order | Section | R/O |
|---|---|---|
| 1 | Hero | R |
| 2 | Logo wall | O |
| 3 | Quote with logos | O |
| 4 | Results list | R |
| 5 | Stacked content (features for this industry) | R |
| 6 | Centred hero (secondary message) | O |
| 7 | Comparison table | O |
| 8 | Industry selector | O |
| 9 | FAQ | O |
| 10 | CTA banner | R |

### PT-07 Industry x product sub-page

| | |
|---|---|
| Purpose | Capture product-specific search in one industry (for example "FEC POS system"). |
| Audience | Operators searching a product plus their venue type. |
| Primary task | Check ROLLER's product for my venue type. |
| URL, example | `/industries/trampoline-parks-software/pos`, `/industries/family-entertainment-center-software/ticketing-system` |
| Live count | 7. Two sit under parents that are not live pages (EX-05); breadcrumb uses the surviving parent. |
| Route, schema | none (`industries/[slug]` is one level). No schema; closest is `industry` (no parent field). |
| Localisation, indexability | Wave 2 (inferred, it follows industries). Indexable. |
| JSON-LD | WebPage plus FAQPage |
| Required metadata | META-A, META-B, META-C (parent industry and product are required fields, because the URL is not enough), META-D |
| Shared documents | SD-industry (parent), SD-feature (the product), SD-logos, SD-stats, SD-forms |

| Order | Section | R/O |
|---|---|---|
| 1 | Hero | R |
| 2 | Logo wall | O |
| 3 | Results list | O |
| 4 | Stacked content | R |
| 5 | Stats | O |
| 6 | FAQ | O |
| 7 | CTA banner | R |

### PT-08 Competitor comparison

| | |
|---|---|
| Purpose | Capture evaluators who search "ROLLER vs X" or "X alternative". |
| Audience | Buyers shortlisting vendors, often with a competitor already installed. |
| Primary task | Compare ROLLER with a named competitor. |
| URL, example | `/competitor/<slug>`, `/centeredge-software-alternative` |
| Live count | 17 (16 under the pattern, 1 outside; median 6 sections; 7 are orphans today). |
| Route, schema | Route at `/competitors/[slug]` (needs to follow live path, sitemap RP-01). Schema `competitor` exists. |
| Localisation, indexability | Wave 3. Indexable. The CenterEdge page has a slash-canonical today. |
| JSON-LD | WebPage plus FAQPage when present |
| Required metadata | META-A, META-B, META-C (group: Compare), META-D, META-E (last reviewed, since claims age) |
| Shared documents | SD-logos, SD-feature, SD-testimonial, SD-story, SD-forms |

| Order | Section | R/O |
|---|---|---|
| 1 | Hero | R |
| 2 | Logo wall | O |
| 3 | Stacked content (why switch) | R |
| 4 | Comparison ("ROLLER vs X", results list) | R |
| 5 | Quote | O |
| 6 | CTA banner | R |

### PT-09 Partner programme (recruitment)

| | |
|---|---|
| Purpose | Recruit integration and service partners. |
| Audience | Software vendors and service companies that want to partner. |
| Primary task | Apply to the partner programme. |
| URL, example | `/partner-program`, `/partners/integration`, `/partners/service` |
| Live count | 3. Templates `features-list` and `industry-individual`. |
| Route, schema | `/partner-program` falls to `[slug]` (`landingPage` or `page`). The two `/partners/*` pages would hit `partners/[slug]` (`partner`), not verified. `partnersLandingPage` exists and is intended for `/partners`, which is the out-of-scope directory (sitemap EX-07). |
| Localisation, indexability | Not planned (inferred). Indexable. |
| JSON-LD | WebPage plus FAQPage |
| Required metadata | META-A, META-B, META-C (group: Partners), META-D optional |
| Shared documents | SD-partner (featured partners), SD-stats, SD-forms (application form), SD-nav |

| Order | Section | R/O |
|---|---|---|
| 1 | Hero | R |
| 2 | Partner cards | O |
| 3 | Stats | O |
| 4 | Application form | R |
| 5 | FAQ | O |

### PT-10 Partner detail (HubSpot)

| | |
|---|---|
| Purpose | Describe one named partner and how it works with ROLLER. |
| Audience | Customers considering that partner's integration or service. |
| Primary task | Understand the partnership and take the next step. |
| URL, example | `/partners/alvarado`, `/partners/qubicaamf`, `/partners/groupon` |
| Live count | 10 (two canonical with a slash, `/partners/alvarado` has 4 H1s). Three also exist in the directory (AN-06). |
| Route, schema | `partners/[slug]`, `partner` |
| Localisation, indexability | Not planned (inferred). Indexable. |
| JSON-LD | WebPage |
| Required metadata | META-A, META-B, META-C (group: Partners), partner name and type (integration or service) |
| Shared documents | SD-partner (itself), SD-logos, SD-stats, SD-forms |

| Order | Section | R/O |
|---|---|---|
| 1 | Hero | R |
| 2 | Logo wall | O |
| 3 | Stacked content | R |
| 4 | Stats | O |
| 5 | FAQ | O |
| 6 | CTA banner | R |

### PT-12 Solution

| | |
|---|---|
| Purpose | Present ROLLER for a business stage or segment (enterprise, growth, multi-venue). |
| Audience | Operators or executives planning growth. |
| Primary task | See how ROLLER supports my situation. |
| URL, example | `/solutions/enterprise`, `/solutions/grow-your-business`, `/solutions/multi-venue` |
| Live count | 3. `/solutions/enterprise` and `/solutions/multi-venue` share an H1 (AN-07). |
| Route, schema | `solutions/[slug]`, `solution`. All three built and published 2026-12-25. |
| Localisation, indexability | Wave 2. Indexable. |
| JSON-LD | WebPage |
| Required metadata | META-A, META-B, META-C (group: Solutions), META-D, META-E |
| Shared documents | SD-forms, logo set, review badge set, industry list, customer count (global stats). Quotes are typed on the page, not referenced. |

Live order, updated 2026-12-25 (`solutions-pages.md` sections 3 and 13). Two templates: **T-S1** (enterprise, multi-venue) and **T-S2** (grow-your-business). "-" means the template does not have the section. R/O is editor guidance; all listed sections are on the live page. Exactly one H1, in the hero. Header Theme: Dark on T-S1, Light on T-S2.

| T-S1 | T-S2 | Section | Block | R/O |
|---|---|---|---|---|
| 1 | 1 | Hero | `standaloneOneColumnBlock` | R |
| 2 | 2 | Stats row | `statsRowBlock` (side by side) | O |
| 3 | 3 | Value cards, then logo strip | `cardGridBlock` (image card), `logoCarousel` | R |
| 4 | - | Feature slider | `featureSliderBlock` | O |
| 5 | 4 | Two quotes, then review badges | `cardGridBlock` (story), `reviewBadges` | O |
| 6 | 5 | Partner card | `standaloneOneColumnBlock` (boxed card, image beside) | O |
| 7 | 6 | Support grid | `benefitListBlock` | O |
| 8 | 7 | Big stats | `statsRowBlock` (stacked, right half) | O |
| - | 8 | Pricing summary | `planSummaryBlock` | O |
| 9 | 9 | Lead form | `bookingFormBlock` (Section layout) | R |
| 10 | 10 | Industry picker | `featureIndustrySelectorBlock` | O |

### PT-13 Customer story

| | |
|---|---|
| Purpose | Prove outcomes with a real customer. |
| Audience | Evaluators who want peer evidence. |
| Primary task | See whether a customer like me succeeded. |
| URL, example | `/customers/stories/area-51`, `/customers/stories/we-rock-the-spectrum` |
| Live count | 2 current. Legacy: `/customer-stories/<slug>` (2) and `/blog/customer-stories/prison-island` (1) stay live as later merge candidates (DSP-09); 5 legacy listings (DSP-10). Legacy pages are on a different theme and are not a second type. |
| Route, schema | `/customers/stories/[slug]`, `customerStory`. Built 2026-12-25, see [customer-stories.md](customer-stories.md) |
| Localisation, indexability | Wave 3. Indexable. Legacy pages should not compete with the canonical URLs once the stories are rebuilt. |
| JSON-LD | Article (not verified live; none today, AN-13) |
| Required metadata | META-A, META-B, META-C (group: Customers), META-D, META-E; customer name, industry, location, venue type, product used (structured fields), summary result |
| Shared documents | SD-story (itself), SD-industry, SD-feature (products used), SD-testimonial, SD-stats, SD-logos |

| Order | Section | R/O |
|---|---|---|
| 1 | Summary (customer, industry, headline result) | R |
| 2 | Case study body (challenge, solution, result) | R |
| 3 | Stats | O |
| 4 | Image carousel | O |
| 5 | Results list | O |
| 6 | CTA banner | R |

### PT-14 Product launch

| | |
|---|---|
| Purpose | Announce a release as a themed showcase. |
| Audience | Existing customers and prospects following product news. |
| Primary task | Learn what is new. |
| URL, example | `/product-launch/november-2026`, `/product-launch/may-2026`, `/product-launch/november-2025` |
| Live count | 3. All four launch pages share the H1 "Product launch" (AN-07): each needs its own H1. Template `special-bg`. |
| Route, schema | Route at `/product/[slug]` (needs to follow, RP-02). `productPage`. |
| Localisation, indexability | Not planned. Indexable. |
| JSON-LD | Article or WebPage (not verified) |
| Required metadata | META-A, META-B, META-C (group: Launches), META-E |
| Shared documents | SD-feature (each introduced feature links to its page), SD-asset (reports banner), SD-nav (header promo) |

| Order | Section | R/O |
|---|---|---|
| 1 | Special heading | R |
| 2 | Feature introductions (repeated, 4 on the live pages) | R |
| 3 | Image or video modals | O |
| 4 | Reports banner | O |

### PT-15 Product launch index

| | |
|---|---|
| Purpose | List all launches. |
| Audience | Existing customers. |
| Primary task | Find the latest or an older launch. |
| URL, example | `/product-launch` |
| Live count | 1. Template `product-listing`. |
| Route, schema | Route at `/product`, `productLandingPage` |
| Localisation, indexability | Not planned. Indexable. |
| JSON-LD | CollectionPage |
| Required metadata | META-A, META-B, META-C |
| Shared documents | The launch pages (SD-launch, a new reference list), SD-nav |

| Order | Section | R/O |
|---|---|---|
| 1 | Hero | R |
| 2 | Launch cards (generated, newest first) | R* |

### PT-16 Report or gated content

| | |
|---|---|
| Purpose | Offer a research report, ebook, playbook, checklist or guide in exchange for contact details. |
| Audience | Prospects in research mode; also existing customers. |
| Primary task | Download or register for the asset. |
| URL, example | `/2027-benchmark-report`, `/analytics-ebook`, `/venue-launch-checklist`, `/mystery-shopper-report` |
| Live count | 21 per the crawl (about 20 after `/loyalty-matters` moves to PT-29). Templates: 5 different (home 15, attractions-report 2, default 2, pulse-report 1, no-header 1). Median 1 section; benchmark pages 7 to 23. Grouped under GRP-10 "Reports and guides". |
| Route, schema | `[slug]`, `landingPage` (generic). No gated-asset fields. |
| Localisation, indexability | Not planned. Indexable, including pre-register pages. `/mystery-shopper-report` has a slash canonical. |
| JSON-LD | WebPage (Report or Dataset for benchmark pages: not verified) |
| Required metadata | META-A, META-B, META-C (group: Reports and guides), META-E; asset type (report, ebook, playbook, checklist, guide), form reference |
| Shared documents | SD-asset (itself), SD-forms, SD-stats (benchmark pages), SD-logos |

Two shapes exist: a short gate (one section) and a long benchmark page (up to 23 sections). They share the first two rows.

| Order | Section | R/O | Shape |
|---|---|---|---|
| 1 | Hero or heading with image | R | both |
| 2 | Form (HubSpot) | R | both |
| 3 | Stats, charts, findings sections | O | long |
| 4 | Quotes or logos | O | long |
| 5 | CTA banner | O | long |

### PT-17 Year in review

| | |
|---|---|
| Purpose | Mark the year with a celebratory recap. |
| Audience | Customers and the wider industry. |
| Primary task | Browse the year's highlights. |
| URL, example | `/2023-rollup`, `/2024-rollup`, `/2025-roll-up-year-in-review` |
| Live count | 3. Templates `home` and `rollup`. Some desktop and mobile sections are duplicated (AN-10), to be rebuilt as one responsive section. `/2024-rollup` and `/2025-roll-up-year-in-review` share an H1. |
| Route, schema | `[slug]`, `landingPage` (generic) |
| Localisation, indexability | Not planned. Indexable. |
| JSON-LD | WebPage |
| Required metadata | META-A, META-B, META-C (group: Year in review), year |
| Shared documents | SD-stats, SD-logos (awards), SD-feature (monthly releases) |

| Order | Section | R/O |
|---|---|---|
| 1 | Hero | R |
| 2 | Features by month | R |
| 3 | Stats | O |
| 4 | Award logos | O |
| 5 | Image carousel | O |

### PT-18 Event or webinar

| | |
|---|---|
| Purpose | Promote an event, trade-show presence or webinar and collect registrations. |
| Audience | Attendees and prospects around the event. |
| Primary task | Register or book a meeting. |
| URL, example | `/iaapa-europe-2026`, `/business-growth-webinar`, `/events/iaapaexpo2024` |
| Live count | 12 (10 at root, 2 under `/events/`; the `/fr/webinar-*` page is under PT-31). 4 templates. Several are missing from the sitemap today (DF-02). |
| Route, schema | `[slug]` for root pages; `/events/<slug>` none. Schema `landingPage` (generic): no date, location or registration fields. |
| Localisation, indexability | Wave 4. Indexable. Past events: keep indexable with an "ended" state (assumption A-07). |
| JSON-LD | Event (none today) |
| Required metadata | META-A, META-B, META-C (group: Events), META-D, event date and end date, location or online, registration link |
| Shared documents | SD-event (itself), SD-forms, SD-testimonial |

| Order | Section | R/O |
|---|---|---|
| 1 | Hero with date and place | R |
| 2 | Booth programming or agenda | O |
| 3 | Testimonial slider | O |
| 4 | Registration form | R |

### PT-19 Legal or policy

| | |
|---|---|
| Purpose | Publish a binding or informational legal text. |
| Audience | Customers, procurement and legal teams. |
| Primary task | Read and find the exact terms. |
| URL, example | `/master-terms`, `/privacy-policy`, `/dpa`, `/api-terms-of-service` |
| Live count | 13 live; `/cross-site-tracking` retired, so 12. Legacy theme on 2. |
| Route, schema | `[slug]`, `page` (workable; no version fields) |
| Localisation, indexability | Wave 1 for `/privacy-policy` and `/master-terms` only; the rest not planned. Indexable; `/sample-privacy-policy` flagged (EX-12). |
| JSON-LD | WebPage |
| Required metadata | META-A, META-C (group: Legal), SD-legal-meta (effective date, version) |
| Shared documents | SD-nav (footer legal list), SD-legal-meta |

| Order | Section | R/O |
|---|---|---|
| 1 | Header with title and effective date | R |
| 2 | Rich text body (with a generated contents list for long documents) | R |

### PT-20 Blog post

| | |
|---|---|
| Purpose | Answer a question or teach a topic, to attract organic traffic. |
| Audience | Researchers, buyers early in the journey, and existing customers. |
| Primary task | Read and find the next step. |
| URL, example | `/blog/<slug>` (744), `/blog/tag/<tag>/<slug>` (5) |
| Live count | 750 (36 posts have 2 to 10 H1s). 233 are only in the sitemap. |
| Route, schema | `blog/[slug]`, `post` (744). The 5 tag-path posts have no route. |
| Localisation, indexability | Not planned. Indexable. Four posts have slash canonicals plus the five tag-path posts. |
| JSON-LD | BlogPosting (live), FAQPage when present |
| Required metadata | META-A, META-B, META-C (group: Blog), META-E (published, updated), author, topics and tags, featured image with alt, excerpt |
| Shared documents | SD-author, SD-tags, SD-forms (inline CTA), related posts (generated) |

| Order | Section | R/O |
|---|---|---|
| 1 | H1 with author and date | R |
| 2 | Key takeaways | O |
| 3 | Anchor sidebar (generated from headings) | R* |
| 4 | Rich-text body (text, image, table, quote, video, raw HTML) | R |
| 5 | FAQ | O |
| 6 | Related articles (generated) | R* |

### PT-22 Blog listing

| | |
|---|---|
| Purpose | Let visitors browse posts by recency, topic or author. |
| Audience | Returning readers and search visitors landing on a tag or author. |
| Primary task | Find the post I want. |
| URL, example | `/blog`, `/blog/tag/trampoline-parks`, `/blog/author/roller-software`, `/blog/page/2` |
| Live count | 81 fetched: index 1, tags 49, authors 26, `/blog/page/2` and others; 92 pagination URLs not fetched (LIM-01). Legacy `/customer-stories/tag/*`, `/customer-stories/author/*` and `/circustrix/blog` belong to this type (the last is retired, EX-01). Template `blog-index`. |
| Route, schema | Index: `blog/index`, `blogLandingPage` (only `headerTheme` today). Tags: route at `blog/topic/[slug]` (wrong path), `blogTopic`. Authors: `blog/author/[slug]`, `blogAuthor`. Pagination: `blog/page/[page]`. |
| Localisation, indexability | Not planned. Indexable; page 2 and later canonicalise to `/blog` today (review pending, assumption A-08). |
| JSON-LD | CollectionPage |
| Required metadata | META-A, META-B, META-C; for tags: description (editor text above the grid); for authors: bio, photo with alt |
| Shared documents | SD-tags, SD-author, posts (generated) |

| Order | Section | R/O |
|---|---|---|
| 1 | Heading with intro text | R |
| 2 | Tag filter | R* |
| 3 | Post grid (generated, paginated) | R* |
| 4 | Pagination | R* |

### PT-23 Company

| | |
|---|---|
| Purpose | Establish who ROLLER is and why it is trustworthy. |
| Audience | Prospects checking credibility, job seekers, procurement. |
| Primary task | Find company facts, values, security posture or open jobs. |
| URL, example | `/about-us`, `/about-us/values`, `/company-facts`, `/security`, `/people-and-culture/careers-jobs` |
| Live count | 5. Templates about, default, general. `/security` has no H1; `/people-and-culture/careers-jobs` carries 3 hidden sections. `/people-and-culture` is not a page. |
| Route, schema | `[slug]` single segment only: `/about-us` works, nested paths have none. `page`. |
| Localisation, indexability | Not planned (inferred). Indexable. |
| JSON-LD | Organization (about), JobPosting list (careers, not verified), WebPage |
| Required metadata | META-A, META-B, META-C (group: Company), META-E |
| Shared documents | SD-stats, SD-nav; open jobs come from an external source (not verified) |

| Order | Section | R/O |
|---|---|---|
| 1 | Hero | R |
| 2 | Rich text | R |
| 3 | Tabs | O |
| 4 | Open jobs | O (careers only) |
| 5 | Video | O (about only) |

### PT-24 Services and support

| | |
|---|---|
| Purpose | Explain paid services and how to get help. |
| Audience | Customers needing onboarding, training or support. |
| Primary task | Request services or reach support. |
| URL, example | `/support`, `/professional-services`, `/professional-services/implementation` |
| Live count | 4. The two `/professional-services/*` sub-pages have no H1. |
| Route, schema | `[slug]`, `page`; nested paths have none |
| Localisation, indexability | Not planned (inferred). Indexable. |
| JSON-LD | WebPage, Service for services pages (not verified) |
| Required metadata | META-A, META-B, META-C (group: Services and support) |
| Shared documents | SD-testimonial, SD-forms (service request), SD-nav (links to external help centre, academy, API docs) |

| Order | Section | R/O |
|---|---|---|
| 1 | Hero | R |
| 2 | Cards | R |
| 3 | Testimonial | O |
| 4 | CTA banner | R |

### PT-25 Utility

| | |
|---|---|
| Purpose | Show a message after a system event (waiver error). |
| Audience | A guest or customer redirected by a product flow. |
| Primary task | Understand what went wrong and what to do. |
| URL, example | `/waiver-error` |
| Live count | 1 |
| Route, schema | none, none (the error pages, `systemPage`, are different pages) |
| Localisation, indexability | Not planned. Noindex, outside the sitemap and navigation (sitemap DSP-33). |
| JSON-LD | none |
| Required metadata | Page title, noindex (fixed on) |
| Shared documents | SD-nav (minimal header) |

| Order | Section | R/O |
|---|---|---|
| 1 | Message with next step | R |

### PT-28 Content hub

| | |
|---|---|
| Purpose | Curate content around one theme or brand. |
| Audience | Visitors interested in an industry's content or the Guest Experience Show. |
| Primary task | Find the best content on this theme. |
| URL, example | `/blog/industries/<slug>` (2), `/resources/featured`, `/the-guest-experience-show` |
| Live count | 4. 2 `/blog/industries/*` hubs have 2 H1s each; `/the-guest-experience-show` has no H1 and a slash canonical. |
| Route, schema | none, none |
| Localisation, indexability | Not planned. Indexable. |
| JSON-LD | CollectionPage |
| Required metadata | META-A, META-B, META-C (`/resources/featured` is the hub of GRP-10, the others belong to GRP-09 and GRP-15) |
| Shared documents | SD-tags, posts and SD-asset (curated references), SD-testimonial, SD-forms |

| Order | Section | R/O |
|---|---|---|
| 1 | Header (H1, intro) | R |
| 2 | Blog-group menu (anchors to groups) | O |
| 3 | Curated card groups (references) | R |
| 4 | Testimonial slider | O |
| 5 | Form | O |

### PT-29 Topic or product page

| | |
|---|---|
| Purpose | Capture a broad topic or niche product query that no family covers. |
| Audience | Searchers on that topic. |
| Primary task | Understand the topic and move to a feature or conversion page. |
| URL, example | `/venue-management-software`, `/guest-experience`, `/products/rfid`, `/loyalty-matters` |
| Live count | 4 per the sitemap grouping (the crawl's PT-29 had 3; `/loyalty-matters` is added because the sitemap puts it under "Pages"). |
| Route, schema | `[slug]`, `page`. `/products/rfid` is two-segment: no route. |
| Localisation, indexability | Not planned. `/loyalty-matters` is noindex and absent from the XML sitemap (user decision). The other three indexable. |
| JSON-LD | WebPage plus FAQPage when present |
| Required metadata | META-A, META-B, META-C (group: Pages) |
| Shared documents | SD-logos, SD-industries, SD-feature, SD-forms |

| Order | Section | R/O |
|---|---|---|
| 1 | Hero | R |
| 2 | Logo wall | O |
| 3 | Stacked content | R |
| 4 | Industry selector | O |
| 5 | FAQ | O |
| 6 | CTA banner | R |

`/loyalty-matters` uses the legacy get-started theme (about 0.66 text overlap with `/get-started`, AN-14). It keeps its content unchanged.

### PT-30 Section hub (new, from the sitemap)

| | |
|---|---|
| Purpose | Give a section with no index page an entry point: `/solutions`, `/customers/stories`, `/competitor`. **`/solutions` is deferred (2026-12-25, `solutions-pages.md` D1): not built, stays 404 as on live. Do not link to it.** |
| Audience | Visitors who strip the URL, and the navigation items that point at them. |
| Primary task | See everything in this section and pick one. |
| URL, example | `/solutions`, `/customers/stories`, `/competitor` |
| Live count | 0 today (all three return 404). |
| Route, schema | none. `competitorsLandingPage` exists for the competitor hub at the wrong path. |
| Localisation, indexability | With its section: solutions wave 2, customers and competitors wave 3. Indexable. |
| JSON-LD | CollectionPage |
| Required metadata | META-A, META-B, META-C, META-D |
| Shared documents | The members: SD-story or SD-competitor, or `solution` documents; SD-testimonial, SD-forms |

| Order | Section | R/O |
|---|---|---|
| 1 | Hero with H1 | R |
| 2 | Member grid (generated from the members' documents) | R* |
| 3 | Quote or stats | O |
| 4 | CTA banner | R |

### PT-31 Language landing (new)

| | |
|---|---|
| Purpose | Entry page for a language section: `/fr`, `/de`. |
| Audience | Visitors from that market. |
| Primary task | Reach the translated pages. |
| URL, example | `/fr`, `/de`. Existing rebuilt seeds: `/fr/commencer` (a PT-02 variant) and `/fr/webinar-bowling-first-nikito-multi-activites` (a PT-18 variant). |
| Live count | 0 landing pages. 2 existing French pages, both noindex, with `lang="en"` and no H1 (AN-12). |
| Route, schema | none, none (only `globalStats` has en/de fields) |
| Localisation, indexability | Wave 1. Indexable once translated; the two seeds stay out of the sitemap until fixed. |
| JSON-LD | WebSite (language-specific) |
| Required metadata | META-A, META-D (language is required) |
| Shared documents | SD-nav (localised), list of translated pages (generated) |

| Order | Section | R/O |
|---|---|---|
| 1 | Hero | R |
| 2 | Path cards to translated pages | R* |
| 3 | CTA banner | R |

---

## 4. Findings that affect page types

| ID | Finding |
|---|---|
| FD-01 | Live templates are no guide to page types: `tpl-home` backs 75 pages across 10 types (crawl section 3). The page types above are defined by purpose and section order, not template. |
| FD-02 | Types with no matching route, schema or both at the live URL: PT-07, PT-13, PT-25, PT-28, PT-30, PT-31 and PT-02's `/demo`. Four more exist at the wrong path: PT-08, PT-14, PT-15 and the PT-22 tags. |
| FD-03 | PT-16, PT-17 and PT-18 (36 pages) all sit on the generic `landingPage` schema, which lacks the fields that define them (asset and form, year, event date). PT-18 also lacks an event structure for search engines. |
| FD-04 | Missing required heading fields cause 12 pages to have no H1 (AN-09), 5 to have several, and shared H1s across PT-08, PT-12, PT-14, PT-16 and PT-17 pages. H1 is required and unique for every type. |
| FD-05 | PT-07 depends on a parent and product relation that the live URL encodes but no schema stores. |
| FD-06 | The sitemap's three new hubs and `/fr` and `/de` landings add two types but zero migrated content. |

---

## Open questions

Each carries my recommendation; none block this document. Merge and split ideas are only here, per the instruction.

1. **Q-01 Merge or split recommendations (not applied).**
   - PT-03, PT-05, PT-15 and PT-30 are all "index of a family". They could be one "Index" type with a variant. Recommendation: merge in `section-inventory.md`/`content-model.md`, since their sections are nearly identical.
   - PT-02 mixes three different pages. Recommendation: split into pricing, get-started and demo for the schema only, as `pricingPage` and `getStartedPage` are already separate.
   - PT-16 (reports) could split into short gates and long benchmark pages. Recommendation: keep as one type with an "asset type" field.
   - PT-04, PT-06, PT-07 and PT-12 share a section pattern. Recommendation: keep separate, because their parents and references differ.
   - PT-09 and PT-10 could merge. Recommendation: keep separate (recruitment vs one partner).
2. **Q-02 Conversion variants.** Confirm that pricing, get started and demo remain one type (PT-02) with variants, as the live site has it.
3. **Q-03 Customer stories.** Which fields are mandatory for a story (customer, industry, metrics)? I proposed a structured set; the live site has only two examples.
4. **Q-04 Events and legal hubs** (sitemap Q-02, unanswered). Assumed: no hub pages; navigation and footer provide the grouping.
5. **Q-05 New hubs** (sitemap Q-03, unanswered). Assumed: PT-30 hubs are allowed at `/solutions`, `/customers/stories`, `/competitor`.
6. **Q-06 Custom slug** (sitemap Q-01, unanswered). Assumed: localised pages reuse the English slug, with an override field.
7. **Q-07 Solutions overlap** (sitemap Q-04). Assumed: both `/solutions/enterprise` and `/solutions/multi-venue` stay and each gets its own H1.
8. **Q-08 Thin tags and authors** (sitemap Q-05). Assumed: all 49 tags and 26 authors stay indexable.
9. **Q-09 "Access Control", "HQ", "iQ" labels** (sitemap Q-07). Assumed: labels are relabelled by function in navigation; no effect on page types.
10. **Q-10 `_gl` parameters, localisation waves for regional variants, duplicate reports** (sitemap Q-08, Q-10, Q-11). Not needed for page types.
11. **Q-11 JSON-LD policy.** Today a SoftwareApplication with an aggregate rating is on 995 pages. Is that rating source verifiable and allowed on every page? I recommend limiting it to Home and Pricing.
12. **Q-12 Open jobs source.** Where do careers listings come from (HubSpot, a job board)? Not verified.

## Assumptions

- **A-01** `sitemap.md` is Approved and governs. All slugs are unchanged. Types follow the live crawl (PT-xx unchanged), with PT-30 and PT-31 added only because the sitemap added those pages.
- **A-02** Section lists are inferred from the crawl's most common modules and section order, not from a design review. R and O are my judgement. `section-inventory.md` will confirm the module names.
- **A-03** Counts are from the 2026-12-07 crawl and exclude the PartnerPage directory (PT-11, PT-26, PT-27).
- **A-04** Route and schema coverage is by URL pattern and schema name only. Whether Sanity content exists for any page is not verified (LIM-09).
- **A-05** `/waiver-error` is treated as noindex by design (sitemap DSP-33). The crawl did not record its robots meta, so this is an assumption.
- **A-06** The aggregate rating in the site-wide JSON-LD is not verified as legitimate for every page.
- **A-07** Past events stay indexable with an "ended" state rather than being removed. Not discussed with the user.
- **A-08** Blog pagination canonical behaviour (page 2 canonicalises to `/blog`) is flagged for review and left unchanged here.
- **A-09** `/loyalty-matters` stays noindex and, by default, is absent from the XML sitemap (user decision on sitemap Q-09). It is placed in PT-29 following the sitemap grouping, though the crawl counted it as PT-16.
- **A-10** The localisation waves for types marked "inferred" follow the sitemap's family waves; none was decided for partners, company or services.
- **A-11** Unanswered sitemap questions (Q-01, Q-02, Q-03, Q-04, Q-05, Q-07, Q-08, Q-10, Q-11) use my sitemap.md recommendation, as shown in Open questions 4 to 10.
- **A-12** The `seoFields` object's field names are used as the basis for META-A. Character limits and the 22-of-33 count come from the repo scan and are not verified beyond `grep` hits on `seoFields`.
