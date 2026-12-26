# Sanity documents: what is absent and must be added

| | |
|---|---|
| **Purpose** | Step one of making the Sanity structure match the IA. An additive-only gap analysis: which live page types have no document type or no desk entry in Sanity today, what was added and what remains, where each goes on the desk, and the lines added to existing files. Nothing existing is changed, renamed, reordered, removed or deprecated. |
| **Inputs used** | `docs/ia/sitemap.md` and `docs/ia/page-types.md` (Approved; all live slugs unchanged), `docs/ia/section-inventory.md`, `docs/ia/sanity-sections.md` (block names ADD-nn), and the user's decisions. Studio files read for this revision, as built (all uncommitted): `studio/deskStructure.ts`, `studio/src/schemaTypes/index.ts`, `studio/src/lib/presentation/resolve.ts`, `studio/sanity.config.ts` (git shows it unmodified), and the four new files `studio/src/schemaTypes/documents/customerStory.ts`, `customerStoriesLandingPage.ts`, `solutionsLandingPage.ts`, `resourcesLandingPage.ts`, `reportPage.ts`, `eventPage.ts` and `demoPage.ts`; `git log --oneline -3` and `git status --short studio`. For revision 7, `studio/src/schemaTypes/documents/industry.ts` (slug field and preview). `deskStructure.ts` was re-read for revision 5 to confirm the final order (lines 215 to 297). Earlier reads: `landingPage`, `page`, `getStartedPage`, `feature`, `productPage`, `solution`, `partner`, `competitor`, `competitorsLandingPage`. The dataset was not queried. |
| **Date** | 2026-12-08 (revision 7) |
| **Status** | Draft, Awaiting approval |
| **Build state** | Branch `feat/sanity-ia-structure`. Batches 1, 4 and 5 (`customerStory`, the three hubs, `reportPage`, `eventPage`, four top-level desk items) are **committed** in `2062ee5` (not pushed, not merged). `demoPage` (batch 2) is built and **uncommitted** (git shows `demoPage.ts` untracked and `deskStructure.ts`, `resolve.ts`, `schemaTypes/index.ts` modified); the user said not to worry about it for now, so there is no new work on it. **No document type remains planned**: `industryProductPage` and `localizedPage` were dropped by the user in revision 7. The user said structure only: empty fields, field design is not a priority, and the open questions are deferred. |

## Changes from the previous draft

| Date | Change | Detail |
|---|---|---|
| 2026-12-08, rev 7 | Localisation dropped | The user: "Don't worry about localization at any stage." `localizedPage` (DOC-08), the Languages desk group, batch B6, the localisation section and all `/fr` and `/de` work are removed from the plan (one line each in section 8, "Dropped by the user"). |
| | `industryProductPage` dropped | The user: there is one industry section, whether the URL is `industries/<industry name>` or `industries/<product>`. DOC-05, its desk item and batch B3 are dropped. Both URL patterns are served by the existing `industry` document in the existing Industries desk item (PT-07 moves to "present, no change"). I confirmed in `industry.ts`: the slug is a plain required slug (source `title`, max length 96) with no check against `/`, and the preview subtitle is `/industries/<slug>`, so a two-segment value can be entered without any change. The two pages with redirecting parent slugs stay in this one section. |
| | `demoPage` | Kept as built (uncommitted). No new work. |
| | Counts, tables, touches, questions, assumptions | Updated. 7 new types built, 0 remaining planned. |
| | Dropped by the user | Listed in section 8. |
| 2026-12-08, rev 6 | `demoPage` built | A singleton for `/demo`: a copy of `getStartedPage` (no slug, no description; `title` required with initial value "Demo"; `sections` with the four allowed types; `headerTheme`; `announcementBar`; SEO; same groups). Registered in the Singles block of `schemaTypes/index.ts` after `getStartedPage`. **Uncommitted**; code-reviewer pass in progress. |
| | Desk | New item **Demo** (documentId `demoPage`, `PlayIcon`) inside the existing **Singles** group, directly after **Get Started**. The user explicitly approved this addition inside Singles; no existing item was edited. Singles now holds 12 singletons. |
| | Presentation | `locations` entry for `/demo` and a `mainDocuments` route for `/demo`, placed after `/get-started` and before the `/:slug` catch-all (which belongs to `page`). |
| | Commit state | Batches 1, 4 and 5 are committed in `2062ee5` on `feat/sanity-ia-structure`; not pushed, not merged. |
| | `/demo` not inspected | The user chose to build without fetching `/demo`. The page's content stays uninspected (Q-08 answered). The block list in DOC-04 is indicative only. |
| | Follow-ups | Two new known follow-ups: a `landingPage` or `page` with slug `demo` may already exist (FU-08), and no Astro route reads `demoPage` yet (FU-09). |
| | `industryProductPage` | Not built; the user was reviewing the industry pages. Superseded in revision 7: dropped. |
| | Counts, batches, touches, desk tables, assumptions | Updated. |
| 2026-12-08, rev 5 | Desk placement corrected by the user | **Reports** and **Events** are **not** nested under Resources. Resources is a separate, empty placeholder holding only **Resources Landing**. Reports and Events are their own top-level desk items, plain lists (`reportPage`, `eventPage`) with no landing item. Final top-level order after Competitors, confirmed in `deskStructure.ts`: Customer Stories, Resources, Reports, Events, then the divider above Blog Posts. Q-07 is resolved by the user. |
| 2026-12-08, rev 4 | Reports and events built | `reportPage` and `eventPage` now exist and are registered (Collections block, after `customerStory`). Both are plain copies of the `landingPage` shape with **no extra fields**: no event date, no report asset type. The draft's field tables for them are now "possible later additions" only. |
| | Slug rule | The slug stores the full live root-level path with no prefix. Validation rejects only a leading or trailing `/`. A middle slash is allowed on purpose, for multi-segment live paths such as `events/iaapaexpo2024`. Preview subtitle is `/<slug>`, or "No slug yet". |
| | Desk | **Reports** (list of `reportPage`, `BarChartIcon`) and **Events** (list of `eventPage`, `CalendarIcon`) were nested inside the Resources item in revision 4. **Superseded in revision 5**: they are top-level items. |
| | Presentation | `locations` entries for both, pointing at `/<slug>`. **No `mainDocuments` routes**: the `/:slug` catch-all belongs to `page`. The "Used on" banner and "open preview from the document" work; clicking such a page inside the preview will not open its document. |
| | Known limits | No Astro route serves these types yet (previews 404). Nothing stops a report or event page from sharing a slug with a `page` or `landingPage`; the precedence rule for root-level URLs must be decided when routes are built (FU-06). |
| | Open questions | Marked **deferred by the user** (not blocking). |
| | Field tables | De-emphasised for types not yet built (the user said field design is not a priority). |
| | Counts, batches, touches, desk positions, assumptions | Updated. |
| 2026-12-08, rev 3 | Batch 1 built | `customerStory`, `customerStoriesLandingPage`, `solutionsLandingPage` and an extra new type `resourcesLandingPage` (a placeholder hub, no slug, starting title "Resources", no URL decided) now exist and are registered. |
| | What was built differs from my draft | `customerStory` is a copy of the `landingPage` shape with **no extra fields**. The draft's extra fields (`customerName`, `industry`, `productsUsed`, `publishedAt`, the 300-character description limit and so on) are now only "possible later additions" (DOC-01). Desk item names are **Customer Stories Landing** and **All Customer Stories**, not "Hub" and "Stories"; no newest-first ordering. |
| | Desk as built | New top-level **Customer Stories** (after Competitors) with Customer Stories Landing (documentId `customerStoriesLandingPage`) and All Customer Stories. New top-level **Resources**, right after it, with only Resources Landing (documentId `resourcesLandingPage`) (at that time a code comment said Reports and Events lists would be added there later; superseded in revision 5, they are top-level items). |
| | Solutions hub | `solutionsLandingPage` is registered but has **no desk item**, by user decision ("leave as is, no decisions"). The Solutions desk item is untouched. |
| | Presentation preview | T-04 is done in `resolve.ts` for all four types. Astro routes for these URLs do not exist yet, so the preview shows 404 until they do. |
| | Create menu | `sanity.config.ts` unchanged, by user decision. |
| | Q-02 resolved | `customerStory` covers **only** `/customers/stories/<name>`. `/customer-stories/*` and `/blog/customer-stories/*` stay as blog posts for now, and may move to `customerStory` when blog posts migrate. The Customer Stories hub is a placeholder: no real hub exists yet. |
| | Slug rule for `customerStory` | Stores only the plain last segment; **any** slash is rejected. |
| | Resources | A Resources desk section exists (hub placeholder only). Reports and events lists were first planned under it; superseded in revision 5: they are separate top-level items. Slugs unchanged for now; a dedicated slug slot comes later. |
| | New section | "Known follow-ups" (section 9), from the code review. |
| | Counts, batches, touches, desk positions, questions, assumptions | Updated. |
| 2026-12-08, rev 2 | Earlier decisions | Reports and events as new types; slugs without trailing slash; customer stories not legacy; hubs out of Singles; `/demo` a Singles singleton; hard-coded pages category; localisation draft. Carried into this document. |

## Summary

Seven new document types are **built** and registered (six committed in `2062ee5`, `demoPage` uncommitted): `customerStory`, `customerStoriesLandingPage`, `solutionsLandingPage`, `resourcesLandingPage`, `reportPage`, `eventPage` and `demoPage`. All are copies of the existing `landingPage` shape (title, `sections` with the same four allowed section types, `headerTheme`, `announcementBar`, shared SEO fields), with no extra fields; the three slug-bearing types add only a slug check, and `demoPage`, like `getStartedPage`, has no slug or description (the path `/demo` is fixed). The desk has a new **Demo** item inside Singles and four new top-level items: **Customer Stories** (landing page and list), **Resources** (a placeholder with only its landing page), **Reports** and **Events** (plain lists). **No further document type is planned.** The user dropped localisation (`localizedPage`, the Languages group) and `industryProductPage`; industry pages of both URL shapes live in the existing `industry` type and the existing Industries desk item. Of the 27 in-scope page types, 14 are present with no change (PT-07 now included), 7 reuse an existing document, 1 is hard-coded, and 4 needed new documents (PT-13, 16, 18, 30 hubs; plus the `/demo` part of PT-02), all built. PT-31 is dropped. Known limits are follow-ups, not defects: no Astro routes yet, internal-link lists do not offer the new types, nothing stops a report or event page from sharing a slug with a `page` or `landingPage`, a page with slug `demo` may already exist, two-segment industry slugs may not render in the Astro app, and the dataset has not been checked. Field design is deliberately deferred.

---

## 1. The desk

Source: `studio/deskStructure.ts`, wired by `studio/sanity.config.ts` (`structureTool({structure: deskStructure})`). Existing items are exactly as before; two items were added (marked NEW).

| # | Desk item (in order) | What it opens | Status |
|---|---|---|---|
| 1 | Singles | 12 singletons: Homepage, Get Started, **Demo (NEW, built)**, Blog Landing, Pricing, Features, Industries, Product, Partners, Competitors, Test Page (Not Found Page became the System Pages section, 2026-12-25) | unchanged |
| 2 | Landing Pages | All `landingPage` documents | removed 2026-12-26: merged into General Pages (`page`) |
| 3 | General Pages | All `page` documents | unchanged |
| | divider | | unchanged |
| 4 | Features | `feature` list | unchanged |
| 5 | Industries | `industry` list | unchanged |
| 6 | Product | `productPage` list | unchanged |
| 7 | Solutions | `solution` list | unchanged |
| 8 | Partners | `partner` list | unchanged |
| 9 | Competitors | `competitor` list | unchanged |
| 10 | **Customer Stories** | **Customer Stories Landing** (singleton, documentId `customerStoriesLandingPage`) and **All Customer Stories** (`customerStory` list) | **NEW, built** |
| 11 | **Resources** | **Resources Landing** only (singleton, documentId `resourcesLandingPage`); an otherwise empty placeholder | **NEW, built** |
| 12 | **Reports** | Plain list of `reportPage` (no landing item) | **NEW, built** |
| 13 | **Events** | Plain list of `eventPage` (no landing item) | **NEW, built** |
| 13a | **Webinars** | Plain list of `webinarPage` (no landing item) | **NEW, built 2026-12-25** |
| 13b | **Legals** | Plain list of `legalPage` (no landing item) | **NEW, built 2026-12-25** |
| | divider | | unchanged |
| 14 | Blog Posts | `post` list | unchanged |
| | divider | | unchanged |
| 15 | Globals | Header, Footer, Global Stats, Forms, Widget Stats, Widget User Reviews, Testimonial Carousel, two Logo Sets, Features Selector, Industry Selector, Stats Set Stacked, Chatbot Configuration, Blog Post Metadata | unchanged |

Not on the desk: `solutionsLandingPage` (registered, no item; user decision), `roller` and `rawHtmlPage` (registered earlier, no item, unchanged).

Existing document conventions, reused for the new types:

| Convention | Evidence |
|---|---|
| Page-like document fields: `title` (required), `slug` (required, source `title`, max 96), `description` (text, 3 rows), `sections` (array of `columnsBlock`, `standaloneTwoColumnBlock`, `globalStatsBlock`, `divider`), `headerTheme` (radio dark, light, industry_report; initial light), `announcementBar`, then `...seoFields` | `documents/landingPage.ts` |
| Singleton: the same without `slug`; fixed `documentId` on the desk; initial title | `documents/competitorsLandingPage.ts` |
| Naming: collection types are nouns; page-like types end in `Page` or `LandingPage` | `schemaTypes/index.ts` |

**COMMON field set** (used by every new document unless stated): `title`, `slug` (not on singletons), `description`, `sections` (the four allowed types), `headerTheme`, `announcementBar`, `...seoFields`.

---

## 2. Present, no change

| PT | Page type | Document type | Desk item | URL pattern (live) |
|---|---|---|---|---|
| PT-01 | Home | `homepage` | Singles, Homepage | `/` |
| PT-02 | Conversion: get started, pricing | `getStartedPage`, `pricingPage` | Singles | `/get-started`, `/pricing`; `/demo` is `demoPage` (DOC-04, built, uncommitted) |
| PT-03 | Features index | `featuresLandingPage` | Singles, Features | `/features` |
| PT-04 | Feature detail | `feature` | Features | `/features/<slug>` |
| PT-05 | Industries index | `industriesLandingPage` | Singles, Industries | `/industries` |
| PT-06 | Industry detail | `industry` | Industries | `/industries/<slug>` |
| PT-07 | Industry x product sub-pages (7 live: `/industries/<industry>/<product>`) | `industry` (existing; slug accepts a two-segment value, preview shows `/industries/<slug>`) | Industries | `/industries/<industry>/<product>`. Both URL shapes live in this one section. The two pages whose parent slugs redirect also stay here. |
| PT-08 | Competitor comparison and its hub | `competitor`, `competitorsLandingPage` | Competitors; Singles, Competitors | `/competitor/<slug>`, `/centeredge-software-alternative`, hub `/competitor` |
| PT-10 | Partner detail (HubSpot) | `partner` | Partners | `/partners/<slug>` |
| PT-12 | Solution | `solution` | Solutions | `/solutions/<slug>` |
| PT-14 | Product launch | `productPage` | Product | `/product-launch/<slug>` |
| PT-15 | Product launch index | `productLandingPage` | Singles, Product | `/product-launch` |
| PT-20 | Blog post | `post` | Blog Posts | `/blog/<slug>` |
| PT-22 | Blog listing: index, tags, authors | `blogLandingPage`, `blogTopic`, `blogAuthor` | Singles, Blog Landing; Globals, Blog Post Metadata | `/blog`, `/blog/tag/<tag>`, `/blog/author/<name>` |

14 page types. Whether the Astro app can render two-segment industry slugs is out of scope (FU-10). Which of `blogTopic` or `blogTagsGlobal` backs the 49 live tag pages is not verified.

---

## 3. Served by an existing document unchanged (reuse)

| PT | Page type | Existing document | Desk item | What would be lost | Decision |
|---|---|---|---|---|---|
| PT-09 | `/partner-program`; `/partners/integration`, `/partners/service` | `landingPage`; `partner` | Landing Pages; Partners | They mix with other landing pages. | Reuse |
| PT-17 | Year in review (3) | `landingPage` | Landing Pages | Year as a field. | Reuse |
| PT-19 | Legal and policy (12) | `page` | General Pages | Effective date and version fields (deferred). | Reuse |
| PT-23 | Company pages | `page` | General Pages | Nothing structural. Multi-segment slugs are stored as typed; how the Astro app resolves them is not verified and out of scope. | Reuse |
| PT-24 | Services and support (4) | `page` | General Pages | Nothing. | Reuse |
| PT-28 | Content hubs: `/blog/industries/<slug>` (2), `/resources/featured`, `/the-guest-experience-show` | `page` | General Pages | Nothing structural. | Reuse |
| PT-29 | Topic pages and `/loyalty-matters` (noindex) | `page`; `/loyalty-matters` on `landingPage` | General Pages; Landing Pages | Nothing. | Reuse |

7 page types. Customer stories at `/customer-stories/*` and `/blog/customer-stories/*` stay as blog posts (`post`, `blogLandingPage` for listings) for now.

---

## 4. New documents

Numbers are text fields. Block text is not localised. Allowed section types are the four in COMMON; other blocks go inside columns (`sanity-sections.md`, section 1).

### DOC-01 `customerStory`  (PT-13)  [BUILT]

| | |
|---|---|
| File | `studio/src/schemaTypes/documents/customerStory.ts` |
| Serves | `/customers/stories/<slug>` only (live: `area-51`, `we-rock-the-spectrum`). |
| Desk | **Customer Stories > All Customer Stories**, an `S.documentTypeList('customerStory')`. Icon in the desk: `DocumentsIcon`; the document's own icon is an emoji, as `landingPage`'s. No custom ordering. |
| Slug | Plain last segment, as `solution` does; the route adds `/customers/stories`. **Any slash is rejected** (custom validation after `required()`). The slug field's default uniqueness check is Sanity's. |

Fields as built (verified in the file):

| Field | Type | Req | Validation | Editor guidance as built |
|---|---|---|---|---|
| `title` | string | yes | required | none |
| `slug` | slug | yes | required; custom: rejects any `/` | "The last part of the URL (e.g., "my-story" will be accessible at /customers/stories/my-story)"; source `title`, max 96 |
| `description` | text (3 rows) | no | none | none |
| `sections` | array | no | none | "Add and arrange sections for this customer story"; `columnsBlock`, `standaloneTwoColumnBlock`, `globalStatsBlock`, `divider` |
| `headerTheme` | string, radio dark, light, industry_report | no | none | initial `light`; group settings |
| `announcementBar` | `announcementBarSettings` | no | none | group settings |
| SEO | `...seoFields` | | | group `seo` |

Preview: title or "Untitled Customer Story"; subtitle `/customers/stories/<slug>`, or "No slug yet" when the slug is empty.

Blocks: today the story is built with the existing blocks. The new `storySummary` (ADD-07) and `storySection` (ADD-08) from `sanity-sections.md` are not built and are not needed for the document to exist.

**Possible later additions (not built, not decided):** `customerName`, `customerLogo` with alt, `industry` (reference to `industry`), `venueType`, `location`, `productsUsed` (references to `feature`), `headlineResult`, `publishedAt`, `cardImage` with alt, a description length limit, newest-first ordering on the desk list. Add them only when the hub or related-content design needs them.

### DOC-02 `customerStoriesLandingPage`  (PT-30)  [BUILT, placeholder hub]

| | |
|---|---|
| File | `studio/src/schemaTypes/documents/customerStoriesLandingPage.ts` |
| Serves | The planned hub at `/customers/stories`. There is **no real hub yet**: the live URL is 404 and this document is a placeholder for it. |
| Desk | **Customer Stories > Customer Stories Landing**, fixed `documentId` `customerStoriesLandingPage`. Not in Singles. |
| Fields (verified) | `title` (required, initial "Customer Stories"), `description` (3 rows), `sections` (four types), `headerTheme` (initial light), `announcementBar`, SEO. No slug. Same shape as `competitorsLandingPage`. |

### DOC-03 `solutionsLandingPage`  (PT-30)  [BUILT as a type, no desk item]

| | |
|---|---|
| File | `studio/src/schemaTypes/documents/solutionsLandingPage.ts` |
| Serves | The planned hub at `/solutions` (404 today). |
| Desk | **None**, by user decision ("leave as is, no decisions"). The Solutions desk item is untouched. |
| Fields (verified) | As DOC-02, initial title "Solutions". |

Caveat from the review: until a desk item with a fixed `documentId` exists, a document created from the Create menu gets a random ID and is not the one a later desk item would open. Create the document only after the desk item exists, or accept that the later item will need to adopt the existing ID (Q-03).

### DOC-09 `resourcesLandingPage`  (new, not in the earlier drafts)  [BUILT, placeholder hub]

| | |
|---|---|
| File | `studio/src/schemaTypes/documents/resourcesLandingPage.ts` |
| Serves | A placeholder Resources hub. **No URL is decided**: `/resources` is a placeholder used in the preview mapping, and no Astro page exists. |
| Desk | **Resources > Resources Landing**, fixed `documentId` `resourcesLandingPage`. The item holds only this document; Reports and Events are separate top-level items (DOC-06, DOC-07). |
| Fields (verified) | As DOC-02, initial title "Resources". No slug. |

Note: the approved `sitemap.md` did not create a `/resources` URL (rule R-02, no new prefixes). This type is a studio-side grouping only until a URL is decided (Q-06); the sitemap was not edited.

### DOC-04 `demoPage`  (PT-02, the `/demo` part)  [BUILT, uncommitted, review in progress]

| | |
|---|---|
| File | `studio/src/schemaTypes/documents/demoPage.ts` |
| Serves | `/demo` (a unique template). Singleton: the path is fixed, so there is no slug. |
| Reuse instead? | Rejected by the user: `/demo` is a unique template, so a singleton, not `landingPage`. |
| Desk | **Singles > Demo**, directly after **Get Started**; fixed `documentId` `demoPage`; icon `PlayIcon` (new import). Explicitly approved by the user; nothing existing edited. |

Fields as built (verified): `title` (string, required, initial value "Demo", titled "Page Title"), `sections` (array of `columnsBlock`, `standaloneTwoColumnBlock`, `globalStatsBlock`, `divider`; description "Add and arrange sections for the Demo page"), `headerTheme` (radio dark, light, industry_report; initial light), `announcementBar`, SEO. Groups `content`, `settings`, `seo`. Preview: "▶️ Demo". No slug and no description (same as `getStartedPage`).

Presentation: `locations` entry for `/demo`; `mainDocuments` route `/demo` (filter `_type == "demoPage"`), placed after `/get-started` and before the `/:slug` catch-all.

**Possible later additions (not built, not decided; the user chose to build without fetching `/demo`):** blocks for the "showtime" heading and the video reel noted in the crawl (`headingComposition`, `advancedImage`, `imageVideoModal`, `buttonStack`, `hubspotFormReference`, `logoSetReference`). The page's current content was not inspected.

### DOC-06 `reportPage`  (PT-16)  [BUILT]

| | |
|---|---|
| File | `studio/src/schemaTypes/documents/reportPage.ts` |
| Serves | About 20 report, ebook, playbook, checklist and benchmark pages at root-level slugs. Excludes `/loyalty-matters`, which stays a `landingPage`. |
| Desk | A top-level **Reports** item, directly after **Resources** (not nested): an `S.documentTypeList('reportPage')` titled Reports (`BarChartIcon`), no landing item. |
| Slug | The full live root-level path, no prefix added. Validation: required; rejects a leading or trailing `/` only. A middle slash is allowed. A dedicated slug slot (a `/reports` prefix) is a future item. |

Fields as built (verified): `title` (required), `slug`, `description` (3 rows), `sections` (the four allowed types; description "Add and arrange sections for this report page"), `headerTheme` (radio dark, light, industry_report; initial light), `announcementBar`, SEO. Preview: title or "Untitled Report Page"; subtitle `/<slug>` or "No slug yet". Document icon: an emoji. No report-specific fields.

**Possible later additions (not built, not decided; field design deferred):** `assetType` (report, ebook, playbook, checklist, guide, benchmark), `reportYear` (text), `gateForm` (reference to `hubspotForm`), cover image with alt. Blocks: existing ones, plus `regionalPhoneButton` (ADD-02) for the two interactive pages.

### DOC-07 `eventPage`  (PT-18)  [BUILT]

| | |
|---|---|
| File | `studio/src/schemaTypes/documents/eventPage.ts` |
| Serves | About 12 trade-show and webinar pages: root-level slugs and `events/<slug>` (2 pages). |
| Desk | A top-level **Events** item, directly after **Reports** (not nested): an `S.documentTypeList('eventPage')` titled Events (`CalendarIcon`), no landing item. |
| Slug | The full live path, no prefix added: `iaapa-europe-2026` or `events/iaapaexpo2024`. Same validation as `reportPage`; the middle slash is what allows the second form. A dedicated slug slot is a future item. |

Fields as built (verified): identical to `reportPage` apart from its names and descriptions ("Add and arrange sections for this event page", document icon an emoji, preview "Untitled Event Page"). No event date, location or registration field.

**Possible later additions (not built, not decided; field design deferred):** `eventKind`, `startDate`, `endDate`, `dateText`, `location`, `isOnline`, `registrationForm` (needed if Event structured data is wanted, since no live page has it). Blocks: existing ones, plus `eventProgramme` (ADD-11) and `speakerList` (ADD-12) when built.

### DOC-10 `legalPage`  (PT-19)  [BUILT 2026-12-25]

| | |
|---|---|
| File | `studio/src/schemaTypes/documents/legalPage.ts` |
| Serves | Terms and legal pages at root-level slugs; list in `legal-pages.md`. |
| Desk | A top-level **Legals** item, directly after **Webinars**: an `S.documentTypeList('legalPage')` (`DocumentTextIcon`), no landing item. |
| Slug | The full live path, no prefix added. Same validation as `reportPage`. |

Same fields as `reportPage`. Sections allow `standaloneOneColumnBlock` (the title) and `legalTextBlock` (CN-01, the text). The `/[slug]` route reads this type first, before `landingPage` and `page`. All 12 pages are published; see `legal-pages.md`.

### DOC-11 `webinarPage`  (PT-18, webinars only)  [BUILT 2026-12-25]

| | |
|---|---|
| File | `studio/src/schemaTypes/documents/webinarPage.ts` |
| Serves | The five root-level webinar pages in `webinar-pages.md`. Trade shows stay in `eventPage`. |
| Desk | A top-level **Webinars** item, directly after **Events**: an `S.documentTypeList('webinarPage')` (`DocumentVideoIcon`), no landing item. |
| Slug | The full live path, no prefix added. Same validation as `reportPage`. |

Same fields as `reportPage`. Sections allow `standaloneOneColumnBlock`, `standaloneTwoColumnBlock` and `divider` until `peopleBlock` (CN-10) is built. No Astro route reads this type yet.

## 5. Hard-coded pages (new category, name proposed)

**Name: "Hard-coded pages".** Pages whose content a developer maintains in the Astro code. They are not editor-facing, have no Sanity document, and do not appear anywhere on the desk. The name says who edits them and why they are absent. Rejected names: "System pages" (vague, and could include things editors do edit) and "Utility pages" (the crawl already used that label for one page type, PT-25, which is a subset).

| Question | Answer |
|---|---|
| Where in the studio | Nowhere. No document type, no desk item, no Singles entry. |
| Where it is recorded | This document and the sitemap (a register, section below). Developers own the content in code. |
| Test for membership | The page has no marketing content, needs no SEO or section editing by editors, and changes only with code or product behaviour. |
| New candidates | `/404` (the error page) and `/waiver-error` (a message shown after a product flow; page-types PT-25). `/waiver-error` was earlier proposed as a `page` document; it is now a hard-coded candidate. |
| Existing items | `testPage`, `roller` and `rawHtmlPage` stay where they are (the first in Singles, the others without a desk item). `notFoundPage` was replaced by `systemPage` on 2026-12-25. Moving or hiding them is a later decision (Q-04). |
| Later option | If editors ever need to change the text of a hard-coded page, add a small document for that text only. Not now. |

Register (initial):

| Path | Why hard-coded | Status |
|---|---|---|
| `/404` | Error page, now a `systemPage` document (`system-pages.md`) | done |
| `/waiver-error` | Product-flow message; noindex | proposed, confirm (Q-05) |

---

## 6. Additive touches to existing files

| ID | File (existing) | Additive line only | Status |
|---|---|---|---|
| T-01 | `studio/src/schemaTypes/index.ts` | Six imports and six registrations: `customerStoriesLandingPage`, `solutionsLandingPage`, `resourcesLandingPage` (after `testPage`, in the singles block of the array) and `customerStory`, `reportPage`, `eventPage` (in the Collections block, in that order, after `page`). Nothing existing changes. | **Done** for the six built types. Nothing further is planned. `demoPage` is registered (uncommitted), in the Singles block after `getStartedPage`. |
| T-02 | `studio/deskStructure.ts` | Four new top-level items after Competitors and before the divider, in this order: Customer Stories (Landing and All Customer Stories), Resources (Resources Landing only), Reports (plain list), Events (plain list). Four icon imports added (`CommentIcon`, `BookIcon`, `BarChartIcon`, `CalendarIcon`). No existing item changed. | **Done** for batches 1, 4 and 5 (committed), and for the Demo singleton (uncommitted): one new item inside the existing Singles group, after Get Started, plus a `PlayIcon` import. Nothing further is planned, apart from an optional Solutions hub item. |
| T-03 | `studio/src/schemaTypes/objects/columnsBlock.ts` | New block types added to the `regularBlocks` list. | **Not needed so far** (no new block was built). |
| T-04 | `studio/src/lib/presentation/resolve.ts` | `locations` entries and `mainDocuments` routes for `customerStory`, `customerStoriesLandingPage`, `solutionsLandingPage`, `resourcesLandingPage` (routes placed before the `/:slug` catch-all; `/resources` marked a placeholder). `demoPage` (uncommitted): a `locations` entry and a `/demo` route before the `/:slug` catch-all. `locations` entries only, **no routes**, for `reportPage` and `eventPage` (they share root-level paths with `page`, which owns `/:slug`). | **Done** for the seven built types. Astro routes do not exist yet, so previews show 404 until they do. |
| T-05 | `studio/src/schemaTypes/objects/button.ts`, `btn.ts`, `standaloneTwoColumnBlock.ts` | Add the new types to the internal-link target lists (each list already includes `competitorsLandingPage`; none includes a new type). | **Not done.** Planned for when Astro routes are added (section 9). |

Not touched: `sanity.config.ts` (the Create menu is unchanged by user decision), every existing document and object, every existing desk item, the Astro app.

Desk positions (insertions only):

| Desk item | Where | Status |
|---|---|---|
| Customer Stories (Customer Stories Landing, All Customer Stories) | top level, after Competitors | built |
| Resources (Resources Landing only) | top level, after Customer Stories | built |
| Reports (plain list) | top level, after Resources | built |
| Events (plain list) | top level, after Reports, before the divider above Blog Posts | built |
| Webinars (plain list) | top level, after Events | built 2026-12-25 |
| Legals (plain list) | top level, after Webinars | built 2026-12-25 |
| Demo | inside Singles, directly after Get Started | built (uncommitted) |
| Solutions Landing | none by decision; if added later, the fixed `documentId` is `solutionsLandingPage` | not built (decision pending) |

---

## 7. Batches and status

| Batch | Adds | Touches | Status |
|---|---|---|---|
| B1 | Customer Stories group (`customerStoriesLandingPage`, `customerStory`), `solutionsLandingPage` (type only, no desk item), Resources hub (`resourcesLandingPage`) | T-01, T-02, T-04 | **Built and committed** (`2062ee5`). Reviewed by the code-reviewer: approve, no blockers. Awaiting the user's check in Studio and confirmation. |
| B2 | DOC-04 `demoPage` | T-01, T-02, T-04 | **Built, uncommitted.** Code-reviewer pass in progress. |
| B3 | ~~`industryProductPage`~~ | | **Dropped by the user** (revision 7): industry pages stay in the existing `industry` type. |
| B4 | DOC-06 `reportPage` (top-level Reports list, after Resources) | T-01, T-02, T-04 (locations only) | **Built and committed** (`2062ee5`). |
| B5 | DOC-07 `eventPage` (top-level Events list, after Reports) | T-01, T-02, T-04 (locations only) | **Built and committed** (`2062ee5`). |
| B6 | ~~`localizedPage` and the Languages desk group~~ | | **Dropped by the user** (revision 7). |
| B7 | Hard-coded pages register (section 5) | none | Documentation only; low priority |

---

## 8. Dropped by the user (revision 7)

Kept as history only; no further effort is spent on these.

| Item | Dropped | Note |
|---|---|---|
| Localisation: `localizedPage` (DOC-08), the Languages desk group, batch B6, hreflang pairing, `/fr` and `/de` work | Yes. "Don't worry about localization at any stage." | A one-line history entry only. Block text was never localised. |
| `industryProductPage` (DOC-05) and batch B3 | Yes. One industry section only. | Served by the existing `industry` document and desk item (section 2, PT-07). |

---

## 9. Known follow-ups (from the code review; not defects)

| ID | Follow-up | Detail | When |
|---|---|---|---|
| FU-01 | Internal-link target lists | `studio/src/schemaTypes/objects/button.ts` (line 101), `btn.ts` (line 72) and `standaloneTwoColumnBlock.ts` (line 49) list `competitorsLandingPage` but none of the new types. Editors cannot link to customer stories, the Customer Stories hub, the Solutions hub or the Resources hub from a button until these existing files get additive entries (T-05). | When Astro routes for these URLs are added. |
| FU-02 | Stray hub copies | A hub document created from the Create menu (not through the fixed-ID desk item) could match Presentation's `_type` filter in `resolve.ts`. The existing hubs have the same exposure. Switching the hub routes to an `_id` filter is a possible later change. | Later; optional. |
| FU-03 | Dataset not queried | Whether pages with the slug `solutions` or `resources` already exist as `landingPage` or `page` documents is not verified. They could clash with the hubs once routes exist. | Before the Astro routes are added. |
| FU-04 | Solutions hub without a desk item | Documents created now would get random IDs (DOC-03 caveat). | When the user decides on the Solutions hub desk item. |
| FU-05 | Preview shows 404 | The new URLs have no Astro routes yet (hubs, stories, reports, events). | When routes are built (out of scope here). |
| FU-06 | Root-level slug precedence | Nothing prevents a `reportPage` or `eventPage` from sharing a slug with a `page` or `landingPage`. The rule for which wins at a root-level URL must be decided when the Astro routes are built. | When routes are built. |
| FU-08 | Possible existing `demo` page | The dataset may already hold a `landingPage` or `page` with the slug `demo` (the earlier draft assumed `landingPage` would serve `/demo`). If so, the Astro side must decide which document wins at `/demo`. | When routes are built; check the dataset first (FU-03). |
| FU-09 | No Astro route reads `demoPage` | Nothing in the Astro app reads the new singleton yet; the preview shows 404 until it does. | When routes are built (out of scope here). |
| FU-10 | Two-segment industry slugs | The existing `industry` slug accepts a value such as `<industry>/<product>` in Studio (verified in `industry.ts`: required, source `title`, no `/` check; preview `/industries/<slug>`). Whether the Astro app renders a two-segment industry slug is out of scope and not verified. | When routes are checked. |
| FU-07 | No Presentation click-through for reports and events | `reportPage` and `eventPage` have `locations` entries but no `mainDocuments` route, because the `/:slug` catch-all belongs to `page`. The "Used on" banner and opening the preview from the document work; clicking such a page inside the preview does not open its document. | When routes are built. |

---

## Open questions

**Deferred by the user:** all open questions below are deferred (not blocking); the user said they do not need to answer them for now and that field design is not a priority.

Resolved earlier: **Q-02** (customer stories cover only `/customers/stories/<name>`; `/customer-stories/*` and `/blog/customer-stories/*` stay blog posts; the hub is a placeholder). The earlier questions about desk position, `legacyUrlPath`, Singles hubs and the demo singleton were resolved in revision 2.

1. **Q-01 Slug slot.** Reports and events keep today's slugs with no prefix. When the future dedicated slug slot arrives, should it be a separate field or a prefix chosen per type? Not needed now.
2. **Q-03 Solutions hub desk item.** `solutionsLandingPage` has no desk item. When you decide, should it be a sibling item after Solutions (my earlier proposal), or one Solutions group (which changes an existing item)? Until then, avoid creating the document, or expect it to need its ID adopted later.
3. **Q-04 Existing non-editor items.** `testPage` (Singles), `roller` and `rawHtmlPage` stay now. When do you want to decide whether to move or hide them?
4. **Q-05 `/waiver-error`.** Hard-coded (proposed) or a `page` document? Which pages besides `/404` belong in the hard-coded register?
5. **Q-06 Resources.** `resourcesLandingPage` is a placeholder with no decided URL, while `sitemap.md` created no `/resources` URL (and `/resources/featured` is the only live page under that prefix). When the URL is decided, should the sitemap be updated, and should `/resources/featured` become part of this section?
6. **Q-07 Reports and events desk placement.** **Resolved by the user (revision 5):** Reports and Events are separate top-level items after Resources, not nested. Resources stays an empty placeholder with only Resources Landing.
7. **Q-08 `demoPage` blocks.** **Answered by the user's choice:** `demoPage` was built without fetching `/demo`, so the video reel and the page content remain uninspected. The block list in DOC-04 is indicative only.
8. **Q-09** Dropped by the user (localisation).
9. **Q-10** Dropped by the user (`industryProductPage`).
10. **Q-11 Existing content.** The dataset was not queried (FU-03). Do you want it checked, including for report, event, demo, `solutions` and `resources` pages?
11. **Q-12 Customer story fields.** Which of the possible later additions (DOC-01) do you want first, and when?
12. Carried forward and unanswered: the layout-container questions (`columnsBlock` and related) and folding `featuresDetail` into `featuresStackedContent`.

## Assumptions

- **A-01** Additive only: no existing document, field, desk item, order, name or block is changed, renamed, reordered, removed or deprecated. `/circustrix/blog`, `/cross-site-tracking`, `rotatingTextBlock` and `blogRawHtmlBlock` stay.
- **A-02** The facts in section 1, DOC-01 to DOC-03, DOC-06, DOC-07 and DOC-09, and section 6 were read from the files on disk on 2026-12-08, not from the coordinator's summary. `reportPage.ts` and `eventPage.ts` were read in full for revision 4 and differ from each other only in names, descriptions, icon and preview text. `customerStory.ts` was re-read in revision 3 after the design-engineer's final edit.
- **A-03** Page types, URL patterns and slugs are as in the approved `sitemap.md` and `page-types.md`. The sitemap's "legacy" wording for `/customer-stories/*` and `/blog/customer-stories/*` is superseded for this document by Q-02 (those stay blog posts). `sitemap.md` was not edited. Astro, redirects and routing are out of scope; no redirect is planned.
- **A-04** Numbers are text fields. Dates use the `date` type. Block text is not localised.
- **A-05** New documents copy the existing field set exactly. Extra fields are only those listed as built or, for later batches, as planned.
- **A-06** Block names ADD-nn refer to `sanity-sections.md` and are separate work. No batch depends on them to ship.
- **A-07** Items marked inferred (icons, `CalendarIcon` availability, the `/demo` block list) are proposals for the design-engineer to confirm. Earlier inferred items about the one-locale-home validation and the `industryProductPage` header theme are dropped with those types.
- **A-08** Counts: 27 in-scope page types. 14 present with no change (PT-07 included, served by `industry`), 7 reuse (PT-09, 17, 19, 23, 24, 28, 29), 1 hard-coded (PT-25), 4 that needed new documents (PT-13, 16, 18, and the PT-30 hubs; the `/demo` part of PT-02 also got `demoPage`), and PT-31 dropped. New document types: **7 built** (`customerStory`, `customerStoriesLandingPage`, `solutionsLandingPage`, `resourcesLandingPage`, `reportPage`, `eventPage`, `demoPage`), **0 remaining planned**. `resourcesLandingPage` is not tied to a page type in `page-types.md`.
- **A-09** The PartnerPage directory stays out of scope. Hub copy for `/solutions`, `/customers/stories` and Resources is an editorial task.
- **A-10** Localisation is dropped by the user at every stage; no localisation work is planned and none of it is assumed.
- **A-11** Batch 1 was reviewed by the code-reviewer (approve, no blockers); the review of batches 4 and 5 is in progress. I did not see either review text. The user confirms the builds after checking Studio.
- **A-12** The user said structure only: empty fields, field design is not a priority. Field tables for built types show what is in the file; "possible later additions" and the field lists for unbuilt types are indicative and not decided.
- **A-13** The slug rule for `reportPage` and `eventPage` (reject only a leading or trailing slash, allow a middle slash) is as built. No trailing-slash redirect is planned.
- **A-14** The final desk order after Competitors (Customer Stories, Resources, Reports, Events, divider, Blog Posts) was read from `deskStructure.ts` after the design-engineer's change, not taken from the coordinator's message.
- **A-15** Commit state was read from git on 2026-12-08: HEAD is `2062ee5` on `feat/sanity-ia-structure` (not pushed, not merged); `git status --short studio` shows `demoPage.ts` untracked and `deskStructure.ts`, `resolve.ts`, `schemaTypes/index.ts` modified, all for `demoPage`. The commit also contains the `docs/ia` files as they were at commit time, so the committed copy of this document is an earlier revision than this one.
- **A-16** The `demoPage` desk item in Singles was explicitly approved by the user. The user's Astro upgrade changes are uncommitted separately and are out of scope.
