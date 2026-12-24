# Section inventory: roller.software rebuild

| | |
|---|---|
| **Purpose** | List every distinct section found on the live site, deduplicate them into a proposed set of reusable blocks (BLK-xx), and map each block to the blocks that already exist in `astro-app/src/components/blocks` and `studio/src/schemaTypes/objects`. This is the input for `content-model.md` (deliverable 5). |
| **Inputs used** | `docs/ia/crawl-inventory.csv` and `.md` (columns `modules` and `sections`, crawl of 2026-12-07; the 1,047 fetched pages with a final 200 that are not PartnerPage directory pages). `docs/ia/page-types.md` (Approved; PT-xx and ordered section lists). `docs/ia/sitemap.md` (Approved). `astro-app/src/components/blocks/*.astro` and `studio/src/schemaTypes/objects/*.ts` (file names and titles; field-level detail was not read, so field lists below are proposals). `design-system.html` (baseline, treated as given). No re-crawl. |
| **Date** | 2026-12-08 |
| **Status** | Draft, Awaiting approval |
| **Next** | `content-model.md` (not started) |
| **Side correction** | `docs/ia/crawl-inventory.md` section 8.3 was corrected (a `competitor` document type exists). The correction is noted at the top of that file. |

## Summary

The live pages contain **108 distinct section variants**: 93 module names found in the crawl's `modules` column, plus 15 markup-only section roots found in the `sections` column (for example `global-4-stats`, `hs:linked_image`, `o-faq`). Counting each unique ordered section signature instead gives 1,018, which shows how much the live pages vary in arrangement even where the modules are the same. Ten of the 108 are page chrome, atoms or retired-page leftovers, and are deliberately **not** blocks (section 5). The other 98 deduplicate into **31 proposed blocks**, a reduction of 68% (98 to 31), or 71% against all 108. Seven families account for most pages: hero and section heading (heading-composition, 179 pages), stacked feature content (107), logo wall (106 as `logo-set-global` plus 7 custom), FAQ (about 100 on landing pages, 790 with the blog variants), quote (63), results list (53), review badges (48). 22 of the 31 blocks reuse or extend a block that already exists in the repo (14 reuse, 8 extend), and 9 are new. The three legacy-theme pages (`/get-started`, `/loyalty-matters`, `/fr/commencer`) add 10 modules (`hero`, `standard`, `items-list-a/b`, `3-panels`, `logos`, `testimonial`, `social-links`, `get-started`, `form-modal`) that all collapse into existing proposed blocks. Editors get variants and ordered lists, not styling fields.

Counts in this document are pages containing the module, from the CSV. They are not counts of individual sections, so a page using a module twice counts once. Section meaning for the modules without a named asset is **inferred** from markup and headings (limit LIM-04 in the crawl inventory).

---

## 1. Method and rules

1. **Raw section variant** = one module name (HubSpot module asset or root CSS class) found in `modules`, or one markup-only section root from `sections`. Responsive duplicates (`(desktop-only)` and `(mobile-only)` pairs, AN-10) and sections hidden on all devices are not counted as variants.
2. **A block is a unit an editor can add to a page**, with a purpose an editor can name. Things editors never place (header, footer, generated lists) are not blocks.
3. **Variants over fields.** A visual difference becomes a named variant (a choice from a short list), never a colour, spacing or CSS field. Ordered lists (items, cards, logos) are modelled as arrays with a maximum length.
4. **Generated content stays generated.** Grids of features, stories and posts read from the shared documents; editors choose the source and optionally pin items.
5. **Reuse first.** A block is marked reuse (existing component and schema fit), extend (exists, needs fields or variants) or new.
6. **Not too generic.** For example, "Card grid" has four named variants, not a free "layout" field. Quotes, stats and testimonials stay separate because editors look for them by those names.

---

## 2. Proposed blocks (summary)

| ID | Block | Variants | Existing Astro component | Existing Sanity object | Status |
|---|---|---|---|---|---|
| BLK-01 | Hero | split-media, centred, with-form, video, launch | `HeadingComposition` + `ButtonStack` + `AdvancedImage` | `headingComposition`, `buttonStack`, `advancedImage` | Extend |
| BLK-02 | Section intro | left, centred | `HeadingComposition` | `headingComposition` | Reuse |
| BLK-03 | Rich text | prose, legal | `ColumnContent` (text) | `richTextBlock`, `textBlock` | Reuse |
| BLK-04 | Feature content | image-left, image-right, list, unfold | `FeaturesStackedContent` | `featuresStackedContent` | Reuse |
| BLK-05 | Feature slider | one | `FeaturesHorizontalSlider` | `featuresHorizontalSlider` | Reuse |
| BLK-06 | Feature detail | one | `FeaturesDetail` | `featuresDetail` | Reuse |
| BLK-07 | Card grid | icon, link, image, carousel | `CardSegmentation` | `cardSegmentation` | Extend |
| BLK-08 | Logo wall | global, custom | `LogoSet` | `logoSet`, `logoSetReference` | Reuse |
| BLK-09 | Social proof | review-badges, review-widget, partner-badge | `WidgetUserReviewCard`, `TrustedPartner` | `widgetUserReviewCard`, `widgetUserReviewsReference`, `trustedPartner` | Extend |
| BLK-10 | Stats | row, stacked, global, metric-cards | `StatsSet` | `statsSet`, `globalStatsBlock`, `statsSetStackedGlobalReference`, `stats` | Extend |
| BLK-11 | Quote | single, with-logos | `Quote` | `quote`, `quoteBlock` | Reuse |
| BLK-12 | Testimonial slider | one | `TestimonialSlider` | `testimonialSlider`, `testimonialCarouselReference` | Reuse |
| BLK-13 | Results list | one | `ResultsList` | `resultsList` | Reuse |
| BLK-14 | Comparison table | one | `ComparisonTable` | `comparisonTable` | Reuse |
| BLK-15 | FAQ | page, post | `FAQs` | `faqs`, `blogFAQBlock` | Reuse |
| BLK-16 | CTA banner | standard, full-width, promo | `HeadingComposition` + `ButtonStack` | `headingComposition`, `buttonStack` | Extend |
| BLK-17 | Form | inline, modal, booking | `HubspotForm` | `hubspotFormReference` | Extend |
| BLK-18 | Media | image, video, modal | `AdvancedImage`, `ImageVideoModal` | `advancedImage`, `media`, `imageVideoModal` | Reuse |
| BLK-19 | Carousel or gallery | image-carousel, showcase | none | `blogImageBlock` (partial) | New |
| BLK-20 | Industry selector | one | `IndustrySelector` | `industrySelector`, `industrySelectorGlobal`, `industrySelectorGlobalReference` | Reuse |
| BLK-21 | Pricing plans | one | `FeaturesPricingCard` | `featuresPricingCard` | Extend |
| BLK-22 | Collection | features, stories, competitors, launches, posts, curated-groups | none | `featuresSelectorGlobalReference` (partial) | New |
| BLK-23 | Customer story content | summary, case-study | none | none | New |
| BLK-24 | Launch showcase | one | none | none | New |
| BLK-25 | Event details | one | none | none | New |
| BLK-26 | Period timeline | standard, celebration | none | none | New |
| BLK-27 | Tabs | one | none | none | New |
| BLK-28 | Jobs | one | none | none | New |
| BLK-29 | Key takeaways | one | none | none | New |
| BLK-30 | Post body | assembled from existing post blocks | none (post template) | `blogTextBlock`, `blogImageBlock`, `blogQuoteBlock`, `blogRawHtmlBlock`, `blogTableBlock`, `blogVideoBlock` | Extend |
| BLK-31 | Divider | one | `Divider` | `divider` | Reuse |

Status count: reuse 14 (BLK-02, 03, 04, 05, 06, 08, 11, 12, 13, 14, 15, 18, 20, 31), extend 8 (BLK-01, 07, 09, 10, 16, 17, 21, 30), new 9 (BLK-19, 22, 23, 24, 25, 26, 27, 28, 29). That is 22 with an existing counterpart.

---

## 3. Block specifications

Fields are proposals. "Req" = required. Every media field has alt text; every link has a visible label (no "click here"); every block has an optional anchor ID and a "hide on" setting limited to "no, desktop, mobile" (no per-device duplicate sections).

### BLK-01 Hero

| | |
|---|---|
| Purpose | Open a page: state what it is about and give the primary action. |
| Variants | `split-media` (text beside image, the common one), `centred` (text only), `with-form` (form beside text), `video` (video background or inline), `launch` (themed heading for product launches) |
| Content fields | Eyebrow (opt), Heading (Req, becomes the page's H1), Supporting text (opt), Buttons (0 to 2, label and link, Req label), Media (image with alt, or video reference), Form reference (with-form only) |
| Used by | PT-01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 12, 13, 14, 15, 16, 17, 18, 22, 23, 24, 29, 30, 31. Approx 150 pages (`heading-composition` 179, as hero or section intro; hero-type modules `centred-hero` 3, `video-hero` 3, `interactive-hero` 2, `special-heading` 4, `special-intro` 1, `hero` 7). |
| Existing mapping | Extend: `HeadingComposition` plus `ButtonStack` plus `AdvancedImage` already compose most of it; no hero object exists. |
| Notes | Fixes the 12 pages without an H1 (AN-09): H1 is required. `interactive-hero` (2 report pages) has no verified purpose; mapped here, flagged in Q-05. |

### BLK-02 Section intro

| | |
|---|---|
| Purpose | Heading and short text that introduces the next block. |
| Variants | `left`, `centred` |
| Content fields | Heading (Req, H2), Text (opt), Optional single button |
| Used by | almost all types. Approx 110 pages (`heading-composition` used below the hero; generic `header` roots). |
| Existing mapping | Reuse `HeadingComposition` / `headingComposition`. |
| Notes | The heading level is system-fixed (H2) so editors cannot skip levels. |

### BLK-03 Rich text

| | |
|---|---|
| Purpose | Prose content: legal text, company pages, descriptions. |
| Variants | `prose`, `legal` (with generated contents list and effective-date header) |
| Content fields | Body (portable text: headings H2 to H4, lists, links, tables, no colour or size controls), Effective date and version (legal only, from SD-legal-meta) |
| Used by | PT-19 (12), PT-23 (5), PT-24, PT-29 |
| Existing mapping | Reuse `richTextBlock` and `textBlock`. |
| Notes | Raw: `hs:rich_text` (14 sections), `standard` (legacy theme, 7 pages; inferred as a text section). |

### BLK-04 Feature content

| | |
|---|---|
| Purpose | Explain a capability with text, an image and a short list. |
| Variants | `image-left`, `image-right`, `list` (icon list, no image), `unfold` (expandable items, from `features-unfold`) |
| Content fields | Heading (Req), Text (opt), Bullets (0 to 6), Image (alt required) or icon, Link (opt) |
| Used by | PT-01, 04, 06, 07, 08, 10, 14, 24, 29. Approx 107 pages (`features-stacked-content` 107). |
| Existing mapping | Reuse `FeaturesStackedContent` / `featuresStackedContent`. |
| Notes | Raw also: `feature-block-list`, `icons-list` (2), `Product_features_module` (2), `features-unfold` (2). |

### BLK-05 Feature slider

| | |
|---|---|
| Purpose | Horizontal slider of sub-features. |
| Variants | one |
| Content fields | Heading (Req), Slides (3 to 8: title, text, image with alt) |
| Used by | PT-04 (`/features/pos` and a few others). 13 section instances; page count not verified. |
| Existing mapping | Reuse `FeaturesHorizontalSlider` / `featuresHorizontalSlider` (the live class `features-horizontal-slide` exists). |

### BLK-06 Feature detail

| | |
|---|---|
| Purpose | Detail panel of feature capabilities. |
| Variants | one |
| Content fields | Heading, Items (title, text, icon) |
| Used by | PT-03, PT-24 (5 pages) |
| Existing mapping | Reuse `FeaturesDetail` / `featuresDetail`. |
| Notes | Candidate to fold into BLK-04 `list` variant (Q-03). |

### BLK-07 Card grid

| | |
|---|---|
| Purpose | A set of cards that each link or explain one thing. |
| Variants | `icon` (icon, title, text), `link` (whole card links), `image` (image, title, text, link), `carousel` (same cards in a scrolling row) |
| Content fields | Heading (opt), Cards (2 to 12: title, text, image or icon with alt, link), Columns (2, 3 or 4, fixed set) |
| Used by | PT-01 (path cards, `carousel-cards`), PT-02, PT-09, PT-12, PT-14 (`icon-cards`, `link-cards`), PT-24, PT-31, legacy theme (`items-list-a/b`, `3-panels`). Approx 25 pages. |
| Existing mapping | Extend `CardSegmentation` / `cardSegmentation` (exists; the crawl found no live module of that name, but the live card patterns fit it). |
| Notes | Raw: `3-panels`, `items-list-a`, `items-list-b`, `stacked-cards`, `carousel-cards`, `icon-cards`, `link-cards`, `features-card`, `plc-card` (4 sections, meaning inferred). |

### BLK-08 Logo wall

| | |
|---|---|
| Purpose | Show customers who use ROLLER. |
| Variants | `global` (the shared logo set, default), `custom` (a hand-picked set) |
| Content fields | Heading (opt, defaults to "Trusted by..." text from the shared document), Logo set (reference to SD-logos) or Logos (custom: image with alt, optional link) |
| Used by | PT-01, 02, 04, 05, 06, 07, 08, 10, 12, 18, 29. Approx 113 pages (`logo-set-global` 106, `logo-set` 7, `logos` 7). |
| Existing mapping | Reuse `LogoSet` / `logoSet`, `logoSetReference`. |
| Notes | `global` is the default so the number stays consistent site-wide ("3,500+ venues" claim is editorial, in the shared document). |

### BLK-09 Social proof

| | |
|---|---|
| Purpose | Third-party credibility: review ratings, review quotes, partner trust badges. |
| Variants | `review-badges` (G2, Capterra and similar), `review-widget` (review cards), `partner-badge` (trusted-partner widget) |
| Content fields | Source or badge picker (from a fixed list), Heading (opt); badge and review data come from the shared review source |
| Used by | PT-04, 06, 08, 12, 18, plus `widget-trusted-partner` on PT-01, 03, 24. Approx 55 pages (`user-review-badges` 48, `widget-trusted-partner` 6, `widget-user-review` 3). |
| Existing mapping | Extend: `WidgetUserReviewCard` and `TrustedPartner` exist as separate components. |
| Notes | The rating value is data, not copy (page-types Q-11). |

### BLK-10 Stats

| | |
|---|---|
| Purpose | Numbers that prove a claim. |
| Variants | `row` (3 to 4 figures in a row), `stacked` (one per row with text), `global` (the shared global stats), `metric-cards` (figure with label and note) |
| Content fields | Heading (opt), Figures (2 to 6: value, label, note opt) or Global stats reference |
| Used by | PT-02, 04, 05, 09, 12, 13, 16, 17, 24. Approx 55 pages (`global-4-stats` 27 plus 24 with industry selector, `stats-set` 14, `stats-set-stacked` 7, `metric-cards`, `metric`, `special-metric`, `stats-rows`, `stats-client-based`, `global-stats`). |
| Existing mapping | Extend `StatsSet` / `statsSet`, `globalStatsBlock`, `statsSetStackedGlobalReference`, `stats`. |
| Notes | `global` references `globalStats`, which already holds en and de fields. |

### BLK-11 Quote

| | |
|---|---|
| Purpose | One customer quote. |
| Variants | `single`, `with-logos` (logo strip beside quote) |
| Content fields | Quote (Req), Person name and role (Req), Company (Req), Photo (alt), Logo (alt), Optional link to the customer story |
| Used by | PT-04, 06, 07, 08, 12, 02. Approx 66 pages (`quote` 63, `quote-new` 3). |
| Existing mapping | Reuse `Quote` / `quote`, `quoteBlock`. |
| Notes | Should reference a shared testimonial document (SD-testimonial) so a quote is written once. |

### BLK-12 Testimonial slider

| | |
|---|---|
| Purpose | Several short testimonials in a slider. |
| Variants | one |
| Content fields | Heading (opt), Testimonials (references to SD-testimonial, 3 to 10) |
| Used by | PT-02, 03, 17, 18, 28, 06. Approx 30 pages (`testimonial-carousel` 14, `testimonial-slider-alt` 7, `testimonial-slider` 7 sections, `testimonial` legacy 7). |
| Existing mapping | Reuse `TestimonialSlider` / `testimonialSlider`, `testimonialCarouselReference`. |

### BLK-13 Results list

| | |
|---|---|
| Purpose | A list of measurable outcomes or "ROLLER vs X" rows. |
| Variants | one |
| Content fields | Heading, Rows (2 to 8: label, result, note) |
| Used by | PT-06, 07, 08, 12, 13, 23, 24. Approx 53 pages. |
| Existing mapping | Reuse `ResultsList` / `resultsList`. |

### BLK-14 Comparison table

| | |
|---|---|
| Purpose | Side-by-side comparison of ROLLER with alternatives. |
| Variants | one |
| Content fields | Heading, Column labels (2 to 4), Rows (label, values per column; tick, cross, or short text) |
| Used by | PT-06 mostly (27 pages), PT-04 |
| Existing mapping | Reuse `ComparisonTable` / `comparisonTable`. |

### BLK-15 FAQ

| | |
|---|---|
| Purpose | Answer common questions and supply FAQPage structured data. |
| Variants | `page` (landing pages), `post` (blog posts) |
| Content fields | Heading (Req), Questions (3 to 12: question, answer rich text limited to text and links) |
| Used by | Page variant: PT-02, 03, 04, 05, 06, 07, 09, 10, 29. Approx 100 pages (`FAQs`). Post variant: approx 790 (`faq-2` 790, `faq2` 771, `o-faq`). |
| Existing mapping | Reuse `FAQs` / `faqs`; `blogFAQBlock` for posts. |
| Notes | Three different HubSpot modules (`FAQs`, `faq-2`, `faq2`) for one concept. FAQPage JSON-LD is generated from the same list. |

### BLK-16 CTA banner

| | |
|---|---|
| Purpose | Close a page with one clear next step. |
| Variants | `standard`, `full-width`, `promo` (reports and launch banners) |
| Content fields | Heading (Req), Text (opt), Button (Req label and link), Secondary button (opt) |
| Used by | PT-01, 02, 04, 05, 06, 07, 08, 10, 13, 14, 23, 24, 29, 30, 31. Approx 143 pages (`button` as a module follows most closing sections). |
| Existing mapping | Extend: built from `HeadingComposition` and `ButtonStack`; no dedicated object. |
| Notes | Raw: `cta`, `full-width-cta-banner`, `text-banner` (2), `reports` (3), generic `header+button` (11). |

### BLK-17 Form

| | |
|---|---|
| Purpose | Capture a lead or registration. |
| Variants | `inline` (form beside or below text), `modal` (opens from a button), `booking` (region-based scheduling) |
| Content fields | Form (reference to SD-forms, Req), Heading and text (opt), Region mapping (booking only, from a fixed list) |
| Used by | PT-02, 09, 12, 13, 16, 18, 24, 28. Approx 30 pages (`custom-form` 10, `form-modal` 7, `get-started` 7, `region-based-calenldy` 5, `calendly-by-region` 1; `hs:form` 79 sections). |
| Existing mapping | Extend `HubspotForm` / `hubspotFormReference`. |
| Notes | Form fields are owned by HubSpot (section 5). Booking provider and region list are system settings. |

### BLK-18 Media

| | |
|---|---|
| Purpose | A single image or video. |
| Variants | `image`, `video`, `modal` (thumbnail that opens video) |
| Content fields | Image or video (Req), Alt text (Req for image), Caption (opt), Transcript or captions link (video) |
| Used by | Most types. Approx 60 pages (`advanced-image` 44, `media-frame` 9, `image-video-modal` 1, `video` 1, `video-reel` 1; `hs:linked_image` as a section root, 9 plus). |
| Existing mapping | Reuse `AdvancedImage`, `ImageVideoModal` / `advancedImage`, `media`, `imageVideoModal`. |
| Notes | Alt text is required, not optional. |

### BLK-19 Carousel or gallery

| | |
|---|---|
| Purpose | A set of images that visitors page through. |
| Variants | `image-carousel` (page), `showcase` (large, with captions) |
| Content fields | Images (2 to 12: image with alt, caption opt) |
| Used by | PT-13, 17, 18, 23, plus blog posts (`image_slider_gallery` 19). Approx 30 pages. |
| Existing mapping | New for pages (`image-carousel` 8, `showcase-carousel` 1, `slider__container` 8 sections); posts use `blogImageBlock`. |

### BLK-20 Industry selector

| | |
|---|---|
| Purpose | Let visitors jump to their industry. |
| Variants | one |
| Content fields | Heading (opt), Industry set (reference to SD-industries, system generated) |
| Used by | PT-04, 05, 06, 29. Approx 51 pages (`industry-selector` 45 section roots, 6 named module pages). |
| Existing mapping | Reuse `IndustrySelector` / `industrySelector`, `industrySelectorGlobal`, `industrySelectorGlobalReference`. |

### BLK-21 Pricing plans

| | |
|---|---|
| Purpose | Present plans and their inclusions. |
| Variants | one |
| Content fields | Heading, Plans (2 to 4: name, price text, billing note, features list, button) |
| Used by | PT-02 (`/pricing`). 1 page. |
| Existing mapping | Extend `FeaturesPricingCard` / `featuresPricingCard` (the closest, per crawl 8.3). |
| Notes | The live module is `card-pricing`. Whether prices are numeric data or plain text is Q-06. |

### BLK-22 Collection

| | |
|---|---|
| Purpose | A generated list of related items. |
| Variants | `features` (grouped), `stories`, `competitors`, `launches`, `posts` (with tag filter and pagination), `curated-groups` (editor-picked groups with an anchor menu) |
| Content fields | Variant (Req), Heading (opt), Maximum items, Pinned items (references, opt), Filter (tag for posts) |
| Used by | PT-03, 05, 15, 22, 28, 30, 31 (generated grids). Approx 35 pages from `blog-group-cards` 4, `blog-group-menu` 4, `product-launch-card` 2, `search_input` 2, plus listing templates. |
| Existing mapping | New. `featuresSelectorGlobalReference` is a partial match. |
| Notes | Replaces what HubSpot lists automatically (blog index, tag pages, author pages). Pagination and the tag filter belong to the posts variant. |

### BLK-23 Customer story content

| | |
|---|---|
| Purpose | Present a customer story's facts and narrative. |
| Variants | `summary` (customer, industry, result at a glance), `case-study` (challenge, solution, result) |
| Content fields | Summary: customer, industry, location, venue type, products used (references), headline result. Case study: sections with heading and rich text, photos with alt |
| Used by | PT-13 (2 pages, 4 section roots: `interactive-summary` 6 pages including events, `case-study` 2) |
| Existing mapping | New. |
| Notes | Mostly fields of SD-story rather than free blocks: see Q-04. |

### BLK-24 Launch showcase

| | |
|---|---|
| Purpose | Introduce one new product capability in a launch page. |
| Variants | one |
| Content fields | Heading (Req), Text, Media (image or video), Link to the feature page |
| Used by | PT-14 (3 pages: `feature-introduction` 12 section instances, `features-unfold` 2) |
| Existing mapping | New. |

### BLK-25 Event details

| | |
|---|---|
| Purpose | Dates, place, hosts and programme for an event. |
| Variants | one |
| Content fields | Date and end date, Location or online link, Hosts or speakers (name, role, photo with alt), Programme items (time, title) |
| Used by | PT-18 (3 booth pages plus `hosts-section` 2) |
| Existing mapping | New. |
| Notes | Data should live on SD-event so Event structured data is generated. |

### BLK-26 Period timeline

| | |
|---|---|
| Purpose | Recap a year or period by month or item. |
| Variants | `standard`, `celebration` (adds the decorative confetti effect) |
| Content fields | Periods (month name, items: title, text, image with alt), Intro |
| Used by | PT-17 (3 pages: `monthly-features`, `information-card`, `confetti`, `confetti-section`) |
| Existing mapping | New. |
| Notes | The confetti effect is a variant that respects reduced-motion settings. |

### BLK-27 Tabs

| | |
|---|---|
| Purpose | Group related content under tab labels. |
| Variants | one |
| Content fields | Tabs (2 to 6: label, content as heading and rich text or card list) |
| Used by | PT-10 (1), PT-23 (1) |
| Existing mapping | New. |

### BLK-28 Jobs

| | |
|---|---|
| Purpose | Current openings and office locations. |
| Variants | one |
| Content fields | Heading, Job source (system setting), Locations (name, address) |
| Used by | PT-23 (careers page, 1) |
| Existing mapping | New. |
| Notes | Job source not verified (page-types Q-12). |

### BLK-29 Key takeaways

| | |
|---|---|
| Purpose | A short summary at the top of a post. |
| Variants | one |
| Content fields | Takeaways (2 to 6 short lines) |
| Used by | PT-20. 777 pages. |
| Existing mapping | New (no matching object in `schemaTypes`). |

### BLK-30 Post body

| | |
|---|---|
| Purpose | The article text and its embedded elements. |
| Variants | none; assembled from text, image, quote, table, video and a restricted raw HTML escape hatch |
| Content fields | Ordered content items from the six existing post block types |
| Used by | PT-20. 750 posts (`blog-post__body`). |
| Existing mapping | Extend: `blogTextBlock`, `blogImageBlock`, `blogQuoteBlock`, `blogRawHtmlBlock`, `blogTableBlock`, `blogVideoBlock` exist. |
| Notes | Raw HTML is an escape hatch that can break pages (migration plan should limit it). |

### BLK-31 Divider

| | |
|---|---|
| Purpose | Visual separation between sections. |
| Variants | one |
| Content fields | none |
| Used by | PT-16, 17 (3 pages, 17 section roots) |
| Existing mapping | Reuse `Divider` / `divider`. |

---

### 3.1 Solutions pages: what was built (added 2026-12-25)

Checked against the schema and option files in the repo and the published documents. `solution` accepts all of these. Status in section 2 is unchanged: it records the original proposal.

| Block ID | Code (schema type) | Change | Options used (stored value) | Pages |
|---|---|---|---|---|
| BLK-01 | `standaloneOneColumnBlock` (hero) | Extended: heading size "Large" | `theme`, `background` (`navyGradient` or `white`), `heading.size` `large` | all 3 |
| BLK-04 | `benefitListBlock` | Extended: image optional (items in one row), navy gradient | `background` `navyGradient` | all 3 |
| BLK-05 | `featureSliderBlock` | Extended: dark background (#032663). This, not `featuresHorizontalSlider`, is what these pages use | `background` `darkBlue` | enterprise, multi-venue |
| BLK-07 | `cardGridBlock` | Extended: image card style, dark blue background | `cardStyle` `image`; `background` `darkBlue` or `softBlue` | all 3 |
| BLK-08 | `logoCarousel` | Extended: soft blue background | `background` `softBlue` (grow-your-business), `darkBlue` (others); `theme` | all 3 |
| BLK-09 | `reviewBadges` | Extended: phone layout of the plain style | `layout` `plain` | all 3 |
| BLK-10 | `statsRowBlock` | Extended: three backgrounds, second layout with background image | `layout` `row` or `stackedRight`; `background` `paleBlue`, `brightBlue`, `blueToRed`, `darkBlue` | all 3 |
| BLK-11 | `cardGridBlock` (quotes) | Extended: Story cards take quoter name, position, optional link, dark theme | `cardStyle` `story` | all 3 |
| BLK-16 | `standaloneOneColumnBlock` (partner card) | Extended: image beside the text in a boxed card | `boxed` `softBlue`, `imagePosition` `beside`, `background` `darkBlue` | all 3 |
| BLK-17 | `bookingFormBlock` | Extended: Section layout (H2, eyebrow, bullet list, no scheduler) | `layout` `section` | all 3 |
| BLK-20 | `featureIndustrySelectorBlock` | Reused unchanged | `cardStyle` `default` | all 3 |
| BLK-21 | `planSummaryBlock` | **New** schema and component: 2 to 3 plans with included items and one button, no prices | `background` `softBlue`, `lightBlue`, `white` | grow-your-business |

`planSummaryBlock` is filed under BLK-21 (pricing) and does not replace a full pricing table. Whether `/pricing` can reuse it is not checked.

---

## 4. Traceability: raw section variants to blocks

All 108 raw variants. "Pages" = pages containing the module (CSV `modules`); for markup-only roots it is the number of section instances in the CSV `sections` column.

### 4.1 Modules (93)

| Raw module | Pages | Block |
|---|---|---|
| heading-composition | 179 | BLK-01 or BLK-02 (by position) |
| button | 143 | not a block (atom; part of BLK-01, BLK-16) |
| features-stacked-content | 107 | BLK-04 |
| logo-set-global | 106 | BLK-08 |
| FAQs | 102 | BLK-15 |
| quote | 63 | BLK-11 |
| results-list | 53 | BLK-13 |
| user-review-badges | 48 | BLK-09 |
| advanced-image | 44 | BLK-18 |
| comparison-table | 27 | BLK-14 |
| image_slider_gallery | 19 | BLK-19 |
| stats-set | 14 | BLK-10 |
| testimonial-carousel | 14 | BLK-12 |
| custom-form | 10 | BLK-17 |
| media-frame | 9 | BLK-18 |
| image-carousel | 8 | BLK-19 |
| logo-set | 7 | BLK-08 |
| testimonial-slider-alt | 7 | BLK-12 |
| stats-set-stacked | 7 | BLK-10 |
| 3-panels (legacy) | 7 | BLK-07 |
| standard (legacy, inferred) | 7 | BLK-03 |
| form-modal (legacy) | 7 | BLK-17 |
| get-started (legacy) | 7 | BLK-17 |
| logos (legacy) | 7 | BLK-08 |
| items-list-a (legacy) | 7 | BLK-07 |
| testimonial (legacy) | 7 | BLK-12 |
| items-list-b (legacy) | 7 | BLK-07 |
| hero (legacy) | 7 | BLK-01 |
| widget-trusted-partner | 6 | BLK-09 |
| interactive-summary | 6 | BLK-23 |
| industry-selector | 6 | BLK-20 |
| features-detail | 5 | BLK-06 |
| region-based-calenldy | 5 | BLK-17 |
| blog-group-cards | 4 | BLK-22 |
| special-heading | 4 | BLK-01 |
| carousel-cards | 3 | BLK-07 |
| divider | 3 | BLK-31 |
| quote-new | 3 | BLK-11 |
| video-hero | 3 | BLK-01 |
| events-booth-programming | 3 | BLK-25 |
| centred-hero | 3 | BLK-01 |
| reports | 3 | BLK-16 |
| feature-introduction | 3 | BLK-24 |
| widget-user-review | 3 | BLK-09 |
| interactive-hero | 2 | BLK-01 (Q-05) |
| search_input | 2 | BLK-22 (posts variant) |
| text-banner | 2 | BLK-16 |
| case-study | 2 | BLK-23 |
| product-launch-card | 2 | BLK-22 |
| icons-list | 2 | BLK-04 |
| stacked-cards | 2 | BLK-07 |
| hosts-section | 2 | BLK-25 |
| Product_features_module | 2 | BLK-04 |
| tabs | 2 | BLK-27 |
| features-unfold | 2 | BLK-24 |
| image-video-modal | 1 | BLK-18 |
| confetti | 1 | BLK-26 |
| confetti-section | 1 | BLK-26 |
| information-card | 1 | BLK-26 |
| monthly-features | 1 | BLK-26 |
| special-metric | 1 | BLK-10 |
| metric | 1 | BLK-10 |
| video | 1 | BLK-18 |
| feature-block-list | 1 | BLK-04 |
| features-card | 1 | BLK-07 |
| video-reel | 1 | BLK-18 |
| stats-client-based | 1 | BLK-10 |
| stats-rows | 1 | BLK-10 |
| global-stats | 1 | BLK-10 |
| showcase-carousel | 1 | BLK-19 |
| calendly-by-region | 1 | BLK-17 |
| metric-cards | 1 | BLK-10 |
| full-width-cta-banner | 1 | BLK-16 |
| special-intro | 1 | BLK-01 |
| cta | 1 | BLK-16 |
| location | 1 | BLK-28 |
| open-jobs | 1 | BLK-28 |
| sections (pricing page, meaning not verified) | 1 | BLK-02 (Q-05) |
| card-pricing | 1 | BLK-21 |
| link-cards | 1 | BLK-07 |
| icon-cards | 1 | BLK-07 |
| faq-2 | 790 | BLK-15 (post) |
| faq2 | 771 | BLK-15 (post) |
| key-takeaways | 777 | BLK-29 |
| menu-section | 852 | not a block (page chrome) |
| blog-sidebar-anchor-links | 842 | not a block (generated) |
| announcement | 1,034 | not a block (SD-nav) |
| mega-menu | 1,034 | not a block (SD-nav) |
| button-stack | 1,034 | not a block (atom, part of BLK-01, 16) |
| header-theme | 12 | not a block (page setting) |
| social-links (legacy) | 7 | not a block (footer, SD-nav) |
| Banner_-_CT | 1 | not a block (retired `/circustrix/blog`) |
| Blog_authenticator | 1 | not a block (retired `/circustrix/blog`) |

Check: 83 modules map to blocks and 10 are not blocks (`button`, `button-stack`, `announcement`, `mega-menu`, `menu-section`, `blog-sidebar-anchor-links`, `header-theme`, `social-links`, `Banner_-_CT`, `Blog_authenticator`). Total 93.

### 4.2 Markup-only section roots (15)

These appear in the `sections` column but ship no module asset.

| Raw section root | Instances | Block |
|---|---|---|
| hs:linked_image | 9+ | BLK-18 |
| hs:rich_text | 14 | BLK-03 |
| hs:form | 79 | BLK-17 |
| hubspot-form-wrapper | 5 | BLK-17 |
| global-4-stats | 27 | BLK-10 (global) |
| features-horizontal-slide | 13 | BLK-05 |
| plc-card (inferred) | 4 | BLK-07 |
| blog-group-menu | 4 | BLK-22 (curated-groups) |
| o-faq | 81+ | BLK-15 (post) |
| testimonial-slider | 7 | BLK-12 |
| global-logo-set | 5 | BLK-08 |
| header (generic) | 8+ | BLK-02 or BLK-16 by content |
| section (generic wrapper, mostly quote) | 4 | BLK-11 |
| slider__container | 8 | BLK-19 |
| blog-post__body | 535+ | BLK-30 |

This is 15 rows. `industry-selector` also appears as a section root (45 instances) but is the same variant as the module in 4.1, so it is counted once. Together with section 4.1 this is 98 mapped variants (83 + 15) and 10 excluded, 108 in total. One more root listed in the CSV, `(empty)` (31 sections with no module name), could not be classified from the crawl and is flagged in Q-05.

### 4.3 Page-type coverage (sections in `page-types.md`)

Every section named in an ordered table in `page-types.md` is covered:

| Section name in page-types.md | Block |
|---|---|
| Hero, Special heading, Header with title (legal) | BLK-01 (legal header: BLK-03 `legal`) |
| Logo wall | BLK-08 |
| "What brings you here" path cards, Cards, Partner cards, Feature card grid, Industry selector (generated), Launch cards, Member grid, Path cards to translated pages | BLK-07 or BLK-22 (generated), BLK-20 |
| Stacked content, Feature explanations | BLK-04 |
| Horizontal slider | BLK-05 |
| Plan cards | BLK-21 |
| Form, Application form, Registration form, Booking | BLK-17 |
| Quote, Quote with logos | BLK-11 |
| Testimonial, Testimonial slider | BLK-12 |
| Review and stats, Stats | BLK-09, BLK-10 |
| FAQ | BLK-15 |
| CTA banner, Reports banner | BLK-16 |
| Results list, ROLLER vs X | BLK-13 |
| Comparison table | BLK-14 |
| Industry selector | BLK-20 |
| Summary, Case study body | BLK-23 |
| Image carousel | BLK-19 |
| Feature introductions | BLK-24 |
| Image or video modals | BLK-18 |
| Booth programming or agenda | BLK-25 |
| Features by month, Award logos | BLK-26, BLK-08 |
| Tabs | BLK-27 |
| Open jobs | BLK-28 |
| Video | BLK-18 |
| Rich text | BLK-03 |
| Key takeaways | BLK-29 |
| Rich-text body | BLK-30 |
| Anchor sidebar, Related articles, Tag filter, Pagination | not blocks (generated; section 5) |
| Blog-group menu, Curated card groups | BLK-22 |
| Message with next step (`/waiver-error`) | BLK-03 |
| Divider | BLK-31 |
| Header (H1, intro) for hubs | BLK-01 |

---

## 5. Not turned into blocks

| Item | Why not a block | Where it lives instead |
|---|---|---|
| Announcement bar, mega menu, header | Global chrome on every page (1,034 pages). Editors change it once, not per page. | SD-nav (`announcementBarSettings`, header content) |
| Footer and `social-links` | Global chrome. | SD-nav (`footerGlobal`) |
| `button` and `button-stack` | Atoms used inside other blocks; a page never needs a free-floating button group. | Part of BLK-01, 16 |
| `header-theme` | A page-level setting (the page schemas already have `headerTheme`), not a section. | Page field |
| `menu-section` | Blog and listing template chrome (852 pages). | Template |
| `blog-sidebar-anchor-links` | Generated from post headings (842 pages). | Template |
| Related articles, tag filter, pagination | Generated lists. | Template, BLK-22 `posts` variant |
| HubSpot form fields | The form is built and owned in HubSpot; the site only references it (crawler cannot see the fields, LIM-03). | SD-forms; BLK-17 holds the reference |
| `Banner_-_CT`, `Blog_authenticator` | Belong to `/circustrix/blog`, retired. | None |
| Desktop-only and mobile-only duplicate sections (for example 5 pairs on `/2025-roll-up-year-in-review`) | Rebuilt as one responsive section; no per-device duplicates. | Responsive rule |
| Sections hidden on all devices (3 on `/`, 3 on careers) | Draft or old content (crawl assumption). | Not migrated |
| Breadcrumbs, JSON-LD | Generated from page fields. | Template |
| Layout containers `columnsBlock`, `twoColumnSection`, `standaloneTwoColumnBlock` | Structural wrappers, not content. Their need depends on how blocks are laid out (Q-02). | Existing schemas, unchanged for now |
| `rotatingTextBlock` | Exists in Sanity, no live module found (crawl 8.3). Kept but not part of the proposed set. | Q-07 |

---

## 6. Reduction

| Measure | Count |
|---|---|
| Distinct module names in the crawl (`modules`) | 93 |
| Markup-only section roots | 15 |
| **Raw section variants** | **108** |
| Excluded (chrome, atoms, retired) | 10 |
| Raw variants mapped to blocks | 98 |
| **Proposed blocks** | **31** |
| Reduction, mapped variants to blocks | 68% (98 to 31) |
| Reduction, all raw variants to blocks | 71% (108 to 31) |
| Distinct ordered section signatures (CSV) | 1,018 |
| Reduction against signatures | 97% (1,018 to 31) |
| Of 31 blocks: reuse / extend / new | 14 / 8 / 9 |

Blocks of the 31 that cover the majority of live pages: BLK-01/02 (heading-composition), 04, 08, 15, 16, 11, 13, 09. Four modules (`faq-2`, `faq2`, `FAQs`, `o-faq`) are one concept; six stats modules plus four more are one concept; eight legacy-theme modules disappear into existing blocks.

---

## 7. Block usage by page type

X = used (from `page-types.md` ordered sections). R = required in that type.

| Block | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 22 | 23 | 24 | 25 | 28 | 29 | 30 | 31 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BLK-01 Hero | R | R | R | R | R | R | R | R | R | R | R | R | R | R | R | R | R | | | R | R | R | | R | R | R | R |
| BLK-02 Section intro | X | X | | X | X | X | X | X | X | X | X | X | X | | X | X | X | | | | X | X | | X | X | X | X |
| BLK-03 Rich text | | | | | | | | | | | | | | | | | | R | | | R | X | R | | | | |
| BLK-04 Feature content | X | | | R | X | R | R | R | | R | | | | | | | | | | | | | | | R | | |
| BLK-05 Feature slider | | | | X | | | | | | | | | | | | | | | | | | | | | | | |
| BLK-06 Feature detail | | | X | | | | | | | | | | | | | | | | | | | X | | | | | |
| BLK-07 Card grid | X | | | | | | | | X | | R | | X | | | | | | | | | R | | | | | R |
| BLK-08 Logo wall | X | X | | X | X | X | X | X | | X | | | | | | X | | | | | | | | | X | | |
| BLK-09 Social proof | | | | X | | X | | X | | | X | | | | | | X | | | | | | | | | | |
| BLK-10 Stats | X | X | X | X | X | | X | | X | X | X | X | | | X | X | | | | | | | | | | | |
| BLK-11 Quote | | | | X | X | X | | X | | | X | | | | | | | | | | | | | | | | |
| BLK-12 Testimonial slider | | X | X | | | | | | | | | | | | | | X | | | | | X | | X | | | |
| BLK-13 Results list | | | | | | R | | | | | X | X | | | | | | | | | X | X | | | | | |
| BLK-14 Comparison table | | | | | | X | | R | | | | | | | | | | | | | | | | | | | |
| BLK-15 FAQ | | R | X | | X | X | | | X | | | | | | | | | | | | | | | | X | | |
| BLK-16 CTA banner | R | X | R | R | R | R | R | R | | R | | R | | | X | | | | | | | R | | | R | R | R |
| BLK-17 Form | | R | | | | | | | R | | X | X | | | R | | R | | | | | | | X | | | |
| BLK-18 Media | X | | | | | | | | | | | | | | | | | | | | | | | | | | |
| BLK-19 Carousel | | | | | | | | | | | | X | | | | X | | | | | | | | | | | |
| BLK-20 Industry selector | | | | X | R | X | | | | | X | | | | | | | | | | | | | | X | | |
| BLK-21 Pricing plans | | R | | | | | | | | | | | | | | | | | | | | | | | | | |
| BLK-22 Collection | | | R | | R | | | | | | | | R | | | | | | | R | | | | R | | R | R |
| BLK-23 Customer story | | | | | | | | | | | | R | | | | | | | | | | | | | | | |
| BLK-24 Launch showcase | | | | | | | | | | | | | R | | | | | | | | | | | | | | |
| BLK-25 Event details | | | | | | | | | | | | | | | | | R | | | | | | | | | | |
| BLK-26 Period timeline | | | | | | | | | | | | | | | | R | | | | | | | | | | | |
| BLK-27 Tabs | | | | | | | | | | X | | | | | | | | | | | X | | | | | | |
| BLK-28 Jobs | | | | | | | | | | | | | | | | | | | | | X | | | | | | |
| BLK-29 Key takeaways | | | | | | | | | | | | | | | | | | X | | | | | | | | | |
| BLK-30 Post body | | | | | | | | | | | | | | | | | | R | | | | | | | | | |
| BLK-31 Divider | | | | | | | | | | | | | | | X | X | | | | | | | | | | | |

This matrix is a first pass from the section lists in `page-types.md` plus the crawl for social proof (BLK-09, which `page-types.md` lists inside "Review and stats"). Columns are PT numbers in the order shown. It is regenerated when the blocks are approved.

---

## Open questions

Each carries my recommendation; none blocks this document. Questions carried forward from `sitemap.md` and `page-types.md` stay open with the assumptions stated there.

1. **Q-01 Allowed blocks per page type.** Should each page type restrict which blocks an editor can add (recommended, to stop broken pages, for example no key takeaways on a pricing page)? The matrix in section 7 is the starting point.
2. **Q-02 Layout containers.** `columnsBlock`, `twoColumnSection` and `standaloneTwoColumnBlock` currently let editors nest blocks. Recommendation: stop exposing them to editors and rely on block variants, since nesting is where editors can build broken pages. Needs a decision from engineering on existing content.
3. **Q-03 Fold BLK-06 into BLK-04?** `features-detail` (5 pages) looks like a variant of feature content. Not merged here because the schema exists and the user asked not to consolidate beyond need; recommendation: merge in `content-model.md`.
4. **Q-04 Customer story fields.** Is BLK-23 a block or fields on the story document? Recommendation: fields on SD-story with the narrative as rich text, so stories are consistent.
5. **Q-05 Unclassified sections.** `interactive-hero` (2 report pages), `sections` (pricing page), `plc-card` (4 sections) and 31 sections with no module name could not be interpreted from the crawl. Mapped provisionally. Should I inspect those pages (a small targeted fetch) before `content-model.md`?
6. **Q-06 Pricing data.** Are prices numbers (so offers markup can be generated) or text? Not verified from the live page.
7. **Q-07 Unused existing blocks.** `rotatingTextBlock` has no live use; `cardSegmentation` has no live module of that name. Keep, drop, or hold for later?
8. **Q-08 Matrix scope.** The usage matrix is derived from `page-types.md` section lists, which were themselves inferred (page-types A-02). Should I verify the required (R) cells against a sample of live pages before `content-model.md`? Recommendation: yes, a sample of one page per type.
9. **Q-09 Blog post blocks.** Is `blogRawHtmlBlock` still needed after migration, or only for legacy content? It can break pages.
10. **Q-10 Localisation of blocks.** All text fields are localisable by default (assumed from sitemap Q-01 recommendation). Image alt text and button labels must be translated, with media shared. Confirm.
11. Carried forward, unanswered: sitemap Q-01 (custom slug), Q-02 (events and legal hubs), Q-03 (new hubs), Q-04 (solutions overlap), Q-05 (thin tags and authors), Q-07, Q-08, Q-10, Q-11; page-types Q-01 (merge and split of types, not applied), Q-02, Q-03, Q-11, Q-12.

## Assumptions

- **A-01** `sitemap.md` and `page-types.md` are Approved and govern; page types are as defined, no merging or splitting of types.
- **A-02** Raw variants come from the CSV `modules` and `sections` columns of the 2026-12-07 crawl, restricted to the 1,047 fetched pages with a final 200 that are not PartnerPage directory pages. The PartnerPage directory is out of scope and has no variants here.
- **A-03** Module purposes are inferred from names, markup and headings; modules marked inferred or "not verified" were not inspected on the live page. Field lists are proposals, not read from the existing Sanity objects field by field.
- **A-04** Page counts per module are pages containing the module, not instances. Approximate block counts are the largest contributing module count and cannot be added across modules because pages overlap.
- **A-05** Existing Astro components and Sanity objects are matched by file name and title. Whether the existing implementations support the listed variants was not verified.
- **A-06** `/loyalty-matters` stays noindex and is absent from the XML sitemap (user decision); its legacy-theme sections map to the same blocks as every other page.
- **A-07** Unanswered open questions carry forward with the assumptions already stated in `sitemap.md` and `page-types.md`.
- **A-08** The reduction ratio counts raw variants as module names and markup-only roots; other counting rules (for example, per instance) give different numbers.
- **A-09** The `(empty)` section roots (31) are not counted as a raw variant because they have no name.
- **A-10** "Hide on" is limited to desktop or mobile visibility for rare cases; responsive duplicate pairs are not recreated.
- **A-11** Block variants and field limits (for example "3 to 12 items") are proposals for editors' guardrails and may change in `content-model.md`.
