# Features pages: component inventory and build plan

- **Purpose:** list every section of the live Features index and all 29 individual feature pages, map each to a block we already have or one we still need, and give the design-engineer a build order.
- **Inputs used:** live HTML of the 30 pages under https://www.roller.software/features (fetched 2026-12-15, one request each; section order, markup classes and inline page CSS read, nothing executed or played), `docs/ia/crawl-inventory.csv`, `section-inventory.md`, the current studio schemas and Astro blocks.
- **Date:** 2026-12-15
- **Status:** Published 2026-12-17 (script and backups in `~/Documents/Frontend/sanity-backups/2026-12-17-publish/`; checked 2026-12-20: 29 feature documents plus the index, both industry lists, review badges and global stats are published, `isTemplate` is `false` on all of them, no feature drafts remain except the template). Wording below that says "drafts only" or "nothing published" is the history of the build. SEO head wired 2026-12-20 (see `seo.md` section 7); SEO copy is filled on 3 pages only (ai-for-attractions, capital, guest-experience-agent). Earlier note: Draft. Decisions of 2026-12-15 applied (section 7). Two-column block extensions built, not yet checked by you. 2026-12-16 (F3): N6 `featureCategoriesBlock` built and the /features index built as a draft (section 6), uncommitted, awaiting your check in Presentation. 2026-12-16 (F4a): packages, staff-permissions, stock-and-inventory-control, printer-management, pricing-strategy and guest-tabs built as drafts (section 8), awaiting your check; ai-assistant draft checked against live, complete. 2026-12-17 (F4b): capacity-management, crm-experience, online-ticket-system, point-of-sale-reports and mobile-check-in built as drafts (section 8), awaiting your check. 2026-12-17 (like-for-like): the 12 F4a/F4b drafts compared with live at 1440 and 390; logo strip, industry selector, stats, FAQ and CTA fixed (code and draft settings); the two-column block left unchanged by decision, what it cannot match is listed in section 8. 2026-12-17 (F5a, F5b, F5c): the remaining 16 feature pages built as drafts (four of them as new draft-only documents), and the index gaps (review badges, customer story heading) filled. 28 of 29 feature pages now have a draft; cashless-wallets is waiting on a decision (legacy `columnsBlock` draft). Nothing published or committed. 2026-12-18: SEO head and `llms.txt` checked against live and written up as known issues (section 7). Nothing built for either.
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
- SEO head (checked 2026-12-18). Live `/features`, `/features/pos` and `/features/ai-assistant` each have their own `<title>` and meta description, the same description repeated on `og:description`, one shared image (`https://www.roller.software/hubfs/raw_assets/public/rolls-theme/images/og.png`), and a self canonical with no trailing slash. No robots meta (the pages are indexable). Samples, decoded: index title "ROLLER Software Features | POS, Ticketing & Venue Management Tools", description "Discover all ROLLER software features including POS, ticketing, CRM, analytics, and more. See how our tools help attractions streamline operations and grow revenue."; pos title "POS System for Attractions | Fast, Integrated Ticketing & Sales", description "ROLLER’s POS software lets attractions sell tickets, retail items, and F&B from one platform. Speed up checkouts, boost upsells, and deliver a seamless guest experience."; ai-assistant title "ROLLER iQ: Your new AI-powered assistant, built specifically for attractions.", description "Meet ROLLER IQ, the AI business assistant built for attractions. Turn venue data into instant insights and make smarter, faster decisions." The other 27 pages were not fetched; read each head at fill time, same as the section copy. The studio schemas already have the SEO group on `feature` and `featuresLandingPage` (`seoTitle`, `seoDescription`, `seoImage` with alt, `noIndex`, `canonicalUrl` in `objects/seoFields.ts`). The content `description` field is a separate blurb and is not the meta description. `getFeature` and `getFeaturesLandingPage` (`astro-app/src/sanity/queries/features.ts`) do not ask for the SEO fields. `Feature` in `types.ts` includes them; `FeaturesLandingPage` does not. Both routes pass only `title` into `Layout` (`features/index.astro`, `features/[slug].astro`). `GetStarted.astro` is the page that already passes an `seo` object (title, description, image and alt, noIndex, canonical). With no `seo` prop the layout emits no meta description, no Open Graph description, no Twitter description, and no share image. The `<title>` is the document `title`. `seoTitle` is never read, so the live SEO title is not what the page emits. A canonical tag is already emitted (the request URL, rebased to production off the production host); `canonicalUrl` is not read, so an editor override would not apply. The drafts were built without these fields filled. `faqBlock` already emits one FAQPage JSON-LD when it has questions and answers; the layout always emits the site Organization object. The three live pages also carry WebSite, SoftwareApplication, OfferCatalog and AggregateRating (the same set on the index and on pos, so this is the site-wide graph, not per-page copy). `page-types.md` asks for CollectionPage on the index (PT-03) and WebPage on a feature page (PT-04); neither is emitted. Not built. Staging still forces `noindex, nofollow, noarchive, nosnippet` on every page (`Layout.astro` robots meta, and `X-Robots-Tag` in `vercel.json`). `noIndex` is read in the layout and never used. That lock is site-wide and stays until go-live; wiring the SEO fields does not make the staging host indexable. The site-wide way to do the head (every section, not this one alone) is `docs/ia/seo.md`.
- `llms.txt` (checked 2026-12-18). `https://www.roller.software/llms.txt` and `https://www.roller.software/llms-full.txt` both answer 404 with `Content-Type: text/html` (the HubSpot empty page, title empty). There is no `llms.txt` or `llms-full.txt` in `astro-app/public`, so the rebuild has no file at that path either. That is the audit result: "Received an HTML page instead of the llms.txt file. The server may have returned a fallback page because the file is missing, or a CDN or bot protection may have served a challenge page instead." Here the body is the site's own HTML 404, so the file is missing. The recommendation ([llmstxt.org](https://llmstxt.org/)) is one markdown file at `/llms.txt`, served as text (`text/plain` or `text/markdown`), not as an HTML page. It opens with an H1 (the site name), then a blockquote summary, then H2 sections whose items are links with absolute URLs and a short note each. An H2 named "Optional" holds the secondary links. `/llms-full.txt` is the optional long file that inlines the linked pages. Not built. The rebuild `robots.txt` still answers `Disallow: /` to every crawler, including the named AI bots (GPTBot, ClaudeBot, Google-Extended, PerplexityBot and the others listed there). That is the staging lock and does not stand in for the file.

## 8. Proposed build order

| Batch | Work | Agent |
|---|---|---|
| F0 | Document type changes, N1 industry selector with global lists | design-engineer, then code-reviewer |
| F1 | Review of X1 to X3 (built) | code-reviewer |
| F2 | N2 slider, N3 card grid, N4 comparison list, N5 legal notice | design-engineer, then code-reviewer |
| F3 | N6 categories block and the index page | design-engineer. **Built 2026-12-16, draft only, uncommitted; awaiting your check.** |
| F4 | Pages with only existing blocks plus N1 (about 17 pages) | design-engineer, in groups of 5 to 6 pages. F4a (6 pages) and F4b (5 pages) built as drafts. |
| F4a | packages, staff-permissions, stock-and-inventory-control, printer-management, pricing-strategy, guest-tabs (cashless-wallets left out here: legacy `columnsBlock` content; built later as F6, below). ai-assistant draft re-checked. | design-engineer. **Built 2026-12-16, drafts only, nothing published; awaiting your check.** |
| F4b | capacity-management, crm-experience, online-ticket-system, point-of-sale-reports, mobile-check-in | design-engineer. **Built 2026-12-17, drafts only, nothing published; awaiting your check.** |
| F5 | Pages using the slider, pricing, comparison, partner grid, legal notice, customer story, video hero | design-engineer, in groups. **Built 2026-12-17 as F5a (5 pages + index gaps), F5b (7 pages) and F5c (4 new documents), drafts only; awaiting your check.** |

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

**F4b build (2026-12-17), drafts only.** Same approach as F4a. Each draft was created from its published (empty) document in one transaction; the published documents were not written (revisions checked before and after). Sections: hero (`standaloneTwoColumnBlock`, red eyebrow, H1 on the headline, live image, eager), logo carousel (global set), one `standaloneTwoColumnBlock` holding the rows ("More rows", `Vertical-slider-wrapper-cropped.png` background, image on top on phones), any extra two-column sections, `featureIndustrySelectorBlock` (19-industry list, `Polygon_99+95.png` background), `globalStatsBlock` (card), `faqBlock` (live eyebrow, heading and answers, light blue), `ctaBandBlock` (soft blue, navy "Get a demo"). Exactly one H1 per page. 40 live images: 36 uploaded, 4 reused (already in Sanity); both backgrounds reused from F4a. Validates against the studio schema apart from the two known pre-publish items below. Backups, apply, verify and rollback: `~/Documents/Frontend/sanity-backups/2026-12-17-f4b/`.

| Page | Draft id | Rows | Industries | FAQ |
|---|---|---|---|---|
| /features/capacity-management | `drafts.Kkwf7dGhrCPgC5ftFaHp44` | 5 (row 5 with Elevate quote) | 19 | 3 |
| /features/crm-experience | `drafts.FWoaewO3AQZvYTIacb79Cy` | 7 (6 in the rows block, row 3 with Flying Squirrel quote; row 7 its own block on soft blue, as live) | 19 | 4 |
| /features/online-ticket-system | `drafts.FWoaewO3AQZvYTIacb7BAy` | 3 (rows 1 and 2 with a stat, row 3 with Innoflate quote), then 3 extra sections | 19 | 5 |
| /features/point-of-sale-reports | `drafts.Kkwf7dGhrCPgC5ftFaHviO` | 6 (rows 1, 2 and 5 with quotes). No closing CTA, as live | 19 | 3 |
| /features/mobile-check-in | `drafts.FWoaewO3AQZvYTIacb7Aqy` | 3, then "Subscription plans" (bigger left, soft blue) | 19 | 5 |

Choices on the F4b drafts:
- Hero layout follows the live split: capacity-management is 7/5, so "bigger left" (as F4a); the other four are 6/6 on live, so "equal".
- online-ticket-system hero: quote card (bold, Lollipops logo) and no buttons. The live "Read more" link inside the quote card is an arrow button under the quote (the quote has no link field).
- online-ticket-system extras: "Sell food and beverage online" (soft blue, red button), "No more manual paperwork" (light blue, red button), "All the tools you need to sell online" (light blue, image left, bullet list with the live links, no button).
- mobile-check-in "Subscription plans": eyebrow PRICING, H2, the live intro line, then "MOBILE CHECK-IN APP", "Key features include:" and the 4 features as a bullet list (bold name, description), red "Get started", image on the right.
- Inline body links use the full roller.software URL (the field needs an absolute URL).

Live differs from section 9 (checked 2026-12-17; the drafts follow live):
- online-ticket-system rows have eyebrows (ONLINE ATTRACTIONS TICKET SALES, FLEXIBLE ADD-ONS, CAPACITY MANAGEMENT) and rows 1 and 2 have a stat ("30% increase in average online revenue with ROLLER", "2x average transaction value, when selling online vs. in-person").
- online-ticket-system row 2 now links to /features/pos, not /old/products/pos/.
- online-ticket-system "No more manual paperwork" has one image on live, not a desktop and mobile pair, so no mobile image is set.
- online-ticket-system FAQ eyebrow is "Need help?" on live (stored as "NEED HELP?"), not "NEED SOME HELP?".
- mobile-check-in closing CTA heading is an H3 on live; the CTA band renders its own heading level.

Gaps on the F4b drafts (no code changed):
- online-ticket-system "Sell food and beverage online" is one centred column with a wide image below on live. The two-column block has no one-column media layout and the one-column block has no image; built as two columns, image on the right.
- mobile-check-in "Subscription plans": live has the image under the heading on the left and a white pricing card on the right (feature names with hover tooltips). The block has no card or tooltip; the card content sits in the body.
- Row backgrounds: online-ticket-system (`Feature stack section background.png`) and mobile-check-in (`image-Nov-28-2023-…png`) use different decorative images on live; the drafts use the F4a rows background. crm-experience and mobile-check-in use `Background_Polygone 99/95.png` behind the industry selector on live; the drafts use the F4a polygon.
- Same known gaps as F4a: live hero 7/5 split on capacity-management ("bigger left" is the closest). Before publishing: publish the feature industry lists first and set `isTemplate` (required, missing on all feature documents).
- point-of-sale-reports row 3 links to a support article with a stale `_gl` tracking parameter, kept as live.

**Like-for-like pass (2026-12-17), drafts only.** The 12 F4a/F4b drafts compared with live at 1440 and 390 (measured in the browser; no Figma node exists for these pages, live is the reference). Two-column block: no changes (decision of 2026-12-17: no 7/5 split, no new heading size or layout options); only the two earlier fixes stay (child-combinator selectors, rows inherit `mediaOnTopMobile`). Backups, apply, verify and rollback: `~/Documents/Frontend/sanity-backups/2026-12-17-likeforlike/`. Published documents not written (revisions checked).

Code changes (other blocks):
- `logoCarousel`: new "Size" option, Homepage (default) or Feature page: heading 600, 48px down to the logos, 16px between logos, 150 × 106 logo slot on phones, full-width heading, 80px below (48 on phones). Shared fix for every logo strip: phone side padding 32px (was 48) and heading line box 28px (24.9 on phones), as live (homepage too).
- `globalStatsBlock`: new design "Card with icons (feature pages)": soft blue band, no space above, 80px below (48 on phones), card edge to edge on phones with 21.3px panel padding and 14.2px captions, 24px between the copy items. The homepage card design is unchanged.
- `featureIndustrySelectorBlock`: padding step Medium (48px); new "Card style" Compact (live H3 module on packages, pricing-strategy, guest-tabs: 25.6px heading on phones, no gap above the industries). Fixed: the global HubSpot form rule added 32px above the phone picker. Eyebrow 16px (14.2 on phones), 1.375; text 28px line box; 24px under the card from 768px; tiles left-aligned with 32px padding.
- `faqBlock`: eyebrow 1.375 line height and 24px (21.3 on phones) to the heading, as live (was 8px). Affects every FAQ with an eyebrow.
- `ctaBandBlock`: copy takes 9 of 12 columns from 768px and the button starts at column 10, left-aligned, as live (was pushed to the right edge); 24px between heading and text (21.3 on phones); 28.4px row gap on phones.
- Tokens: `--line-height-snug` (1.375) and `--line-height-text-lg` (1.75rem) in `typography.css`.

Draft settings (existing options only): every page except ai-assistant: hero image on top on phones, logo strip "Feature page", 48px under the industry card, stats "Card with icons (feature pages)"; packages, pricing-strategy, guest-tabs also industry card Compact. ai-assistant: logo strip "Feature page" with no space below.

Result on capacity-management at 1440 (ours / live): logo strip 262 / 262, industry 924 / 924, stats 464 / 465, FAQ 624 / 624, CTA 328 / 328. At 390: logo strip 225 / 226, industry 601 / 591, stats 621 / 615, FAQ 585 / 585. guest-tabs at 1440: industry 764 / 764, CTA 268 / 268; at 390 industry 508 / 498.

Still does not match live (not changed, by decision or for a reason):
- Two-column hero: live is a 7/5 split on most pages (packages 8/4, some 6/6) with a 57.6px headline (64px max, 1.25) and 24px between items; ours is "bigger left" or "equal" with the 48px H1. capacity-management hero 576 / 722px at 1440 (live image cell also has 32px top padding).
- Two-column rows: live images 644px with a 24px gap and 64px between rows; ours 640px, 32px gap, 80px between rows (capacity-management rows 3682 / 3636px at 1440). Row body copy: live 18px with a 28px line box where it has no paragraph tag; ours 18/25.2 (no line-height option on the block).
- Two-column on phones: live 32px side padding and 48.65px top/bottom; ours 32px sides and 48px top/bottom since 2026-12-22 (the default space is 48px below 768px and 80px from 768px, shared with the homepage; Small and None keep their size on phones). The figures in this section were measured before that change. Eyebrow line height 24.75 on live, 27 on ours.
- Row images fade up on scroll on live; ours are static. Phone row buttons are full width on live.
- Phone body copy stays 16px (live 14.2px at its 14.224px root), so some phone sections run a line longer.
- Phone industry picker: select and button 40px tall (live 34 and 36) for the touch target; 10px taller card.
- ai-assistant: industry and stats share one image band with 80px padding on live; ours keeps the industry block (small space below) and the homepage stats card.
- Index (/features): not changed in this pass; its known gaps (section 6) stand. Live has a review-badge card where the draft has Global Stats, and a navy 10-card customer story.
- New F5 drafts not started in this pass.

**F5a build (2026-12-17), drafts only.** Five pages (digital-waiver-software, giftcard, membership-management-software, party-booking-software, self-service-ticketing-kiosk), each draft created from its published (empty) document in one transaction; the published documents were not written (revisions checked before and after). Same blocks and settings as the like-for-like capacity-management draft (logo strip "Feature page", 48px under the industry card, stats "Card with icons (feature pages)", FAQ eyebrow, soft blue CTA band with navy button), plus the live customer story: `standaloneTwoColumnBlock` (bigger left, light blue, red eyebrow, H2, quote, button or "Read more", review badges from the global set with the live caption, image right). Phone column order set per page from live at 390: hero image first on membership and kiosk only; story image first on waiver and membership. Extra sections: waiver "Subscription plans" (as mobile-check-in), giftcard row 5 (soft blue, no padding), membership three soft blue sections (80/80, 0/80, 80/80), party rows 7–9 (soft blue, no bottom padding). Kiosk "Watch video" is a Wistia button, style outlined. 42 live images: 39 uploaded, 3 reused; row and industry backgrounds reused from F4a. Exactly one H1 per page. Validates apart from the known pre-publish items (`isTemplate`, industry lists and review badges not published). Backups, apply, verify and rollback: `~/Documents/Frontend/sanity-backups/2026-12-17-f5a/`.

Index: review-badge card added after "Need something else?" (`reviewBadges` block, soft blue, card, centred, live copy); stats changed to "Card with icons"; "CUSTOMER STORY / Grow your business with ROLLER" (`standaloneOneColumnBlock`, navy, left) added before the testimonial carousel. Code: `featuresLandingPage` allows `reviewBadges` (schema, query, type, page); `reviewBadges` gains the soft blue background. The global Testimonial Carousel was not changed.

| Page | Draft | Sections | Images | 1440 ours / live |
|---|---|---|---|---|
| digital-waiver-software | `drafts.1vG1cAehNv3GJkhfG8wHgu` | 9 | 9 | logos 262/262, rows 2960/2928, FAQ 915/912, story 732/891 |
| giftcard | `drafts.Kkwf7dGhrCPgC5ftFaHrT6` | 9 | 9 | rows 2961/2928, row 5 640/644, FAQ 624/624, CTA 268/268 |
| membership-management-software | `drafts.1vG1cAehNv3GJkhfG8wIwo` | 11 | 13 | extras 800/802, 720/722, 800/802, industry 924/924, CTA 352/352 |
| party-booking-software | `drafts.Kkwf7dGhrCPgC5ftFaHvJY` | 9 | 14 | rows 4429/4344, rows 7–9 2160/1941, FAQ 818/818 |
| self-service-ticketing-kiosk | `drafts.1vG1cAehNv3GJkhfG8wLGl` | 7 | 6 | rows 1520/1512, FAQ 624/624, story 732/844 |

F5a still does not match live:
- Live hides the giftcard hero image and the giftcard, party and kiosk story images on phones; no option, so ours shows them after the text.
- Story: live 7/5 (kiosk 8/4) with an 18px quote and a 468px image; ours bigger left, 16px, 416px (no change to the two-column block). Kiosk story H3 on live, H2 here.
- Row backgrounds: waiver, membership and kiosk use other images on live; the F4a image is reused. FAQ soft blue on live for waiver and membership; light blue here (`faqBlock` has no soft blue).
- Membership stats on their own light blue band on live. Party logo strip has 64px more space above on live.
- Index: review card padding 24 (live 48) and 40px to the stats card (live 24); badges wrap to three rows on phones (live one row). Customer story heading and carousel are one navy section on live; the Testimonial Carousel document has 5 cards on light (live 10 on navy).

**F5c build (2026-12-17), drafts only.** Four live pages that had no Sanity document were built as new draft-only `feature` documents. No published document was created or written. Sections: video hero (`standaloneTwoColumnBlock`, equal split, red eyebrow, H1 on the headline, Wistia video with the live poster, red link plus outlined Wistia button), logo carousel (global set), one `standaloneTwoColumnBlock` holding the rows ("More rows", `Feature stack section background.png`, image on top on phones), any extra sections, and `faqBlock` (live eyebrow, heading and answers, light blue). Exactly one H1 per page. 25 images: 24 uploaded, 1 reused (the rows background, from F4a). Validates against the studio schema. Backups, apply, verify and rollback: `~/Documents/Frontend/sanity-backups/2026-12-17-f5c/`. `legalNoticeBlock` spacing was matched to live capital (eyebrow 700, rule spacing).

| Page | Draft id | Rows | Extras | FAQ |
|---|---|---|---|---|
| /features/ai-for-attractions | `drafts.GoMjkGjO6b1aySdiyeimKI` | 2 | none | 6 |
| /features/capital | `drafts.BlURsARicxzKji1uEiJTsP` | 3 (row 2 with Art Play Café quote) | "Funding from a trusted partner", legal notice (5 regions) | 15 |
| /features/guest-experience-agent | `drafts.1AiwJtaqYNx7LYaDO55aLk` | 4 | one "Turn every conversation…" section (live repeats it for phones; same image, so no mobile image) | 10 |
| /features/loyalty-programs | `drafts.efxNzGXpFNDGwTp0hKnQm7` | 7 (rows 5 to 7 in a second block on white, as live) | none | 10 |

F5c known gaps: two-column headings are 48px vs live's 40px; phone padding is 48 vs 64; hero body line height is 25.2 vs 27; the FAQ background is #F5F8FF vs #EBF2FE; the hero poster is lazy-loaded; the feature route doesn't output SEO fields; and the blog post `post-loyalty-programs` shares the slug `loyalty-programs` on a different route. guest-experience-agent uses the desktop label "Request a demo"; the "Reaquest a demo" typo is only in live's phone copy.

**F5b build (2026-12-17), drafts only.** Seven pages (pos, guest-feedback-software, mobile-food-and-beverage-ordering, multi-venue-management, api-integrations, channel-management, payment-processing-software), like-for-like with live at 1440 and 390 (no Figma node; live is the reference). Same blocks and settings as F4b. Each draft was created from its published document; the published documents were not written. The pos draft held only a test slider; it was replaced in place (revision-guarded, rollback restores it). New here: `featureSliderBlock` for the sliders; customer story as a two-column block with quote, "Read more" arrow button and review badges; `cardGridBlock` for the API plans (card style) and OTA partners (plain style); `comparisonListBlock` for the payments table; "Powered by Adyen" as a dark two-column block. 59 images uploaded, 5 reused. One H1 per page. Validates apart from `isTemplate`. Backups, apply, verify and rollback: `~/Documents/Frontend/sanity-backups/2026-12-17-f5b/`. Code (CSS only, used only by these drafts): slider, card grid and comparison blocks get live phone padding (48px, 80px from 768px) and live spacing.

| Page | Draft id | Blocks beyond F4b | Notes |
|---|---|---|---|
| pos | `drafts.1vG1cAehNv3GJkhfG8wL1W` | slider, customer story with badges, hero image button | test draft replaced; hero text first on phones (as live) |
| guest-feedback-software | `drafts.Kkwf7dGhrCPgC5ftFaHsLk` | slider, customer story with badges | ends at the FAQ; Wistia button |
| mobile-food-and-beverage-ordering | `drafts.1vG1cAehNv3GJkhfG8wJ5H` | slider (before the rows) | no FAQ, no CTA |
| multi-venue-management | `drafts.FWoaewO3AQZvYTIacb7B0y` | slider (after the rows) | one logo set (global) |
| api-integrations | `drafts.1vG1cAehNv3GJkhfG8wFfa` | card grid, 4 plan cards | hero text first on phones (as live) |
| channel-management | `drafts.Kkwf7dGhrCPgC5ftFaHpSu` | card grid, 4 OTA partner cards; "One place" row | live second H1 built as H2 |
| payment-processing-software | `drafts.1vG1cAehNv3GJkhfG8wKt3` | comparison, dark "Powered by Adyen" row | rows have eyebrows on live (section 9 said none) |

F5b still does not match live:
- pos hero "Get started" is navy on live; the two-column button has no navy option, so it is blue.
- pos customer-story image is hidden on phones on live (about 550px taller here). "Read more" sits inside the quote card on live; here an arrow button under the quote.
- Hero and story splits 7/5 and 8/4 are "bigger left" (decision). payment-processing-software hero at 1440 is 587 vs live 731.
- guest-feedback-software row headings are H3 on live, H2 here.
- Adyen logo links to adyen.com on live; no image-link field.
- payment-processing-software industries section is a plain soft-blue band on live; the block has no background option, so white.
- Phone body copy stays 16px (live 14.2px): most of the remaining phone height differences.
- Card grid intro text 18px from 768px (live api-integrations 16px). OTA partner links keep a 40px minimum height (live 21px text link).
- Industries + stats at 1440 1388 vs live 1333; FAQ on guest-feedback and payments 46–48px shorter than live.
- Kept as live: stale `_gl` tracking links (pos slide 1 and hero image button), pos row 3 repeating row 2's heading, pos slide 3's truncated text.

**Code review (2026-12-17)** of all uncommitted code: approve with changes, no blockers, no type errors in changed files. Fixed the same day: the two-column image-shadow rule leaked into nested rows (now a child combinator); the industry card's 24px bottom margin no longer applies when "Space below" is Small or None; the logo strip Pause-button comment now says it shares the heading cell. Open (minor): row help text for "Media on top on mobile" still says "on by default when media is on the left" (unset rows follow the block); no stories yet for the new variants (logo strip Feature page, stats Card with icons, industry Compact, padding Medium); check the CTA band, FAQ eyebrow gap and card grid changes on the homepage, /get-started and an industries page before merging; token and breakpoint nits.

**F6 cashless-wallets (2026-12-17), draft only.** `drafts.56D4T6n1VWtEKHIBkBCKB9` rebuilt like-for-like with live at 1440 and 390 (no Figma node; live is the reference). Its legacy `columnsBlock` draft (7 sections) was replaced, as approved; only `sections` changed (one revision-guarded patch), so title, slug and description stay. The published document (2 legacy `columnsBlock` sections) was not written (revision checked before and after). Same blocks and settings as guest-tabs: hero (`standaloneTwoColumnBlock`, bigger left, red eyebrow "CASHLESS WALLETS", H1 on the headline, red "Get started", eager image), logo strip "Feature page", one rows block (2 rows, `Vertical-slider-wrapper-cropped.png` bottom/cover, image on top on phones), `featureIndustrySelectorBlock` (13-industry short list, Compact, 48px below, `Polygon_99+95.png`), stats "Card with icons (feature pages)", `faqBlock` (eyebrow "NEED SOME HELP?", 3 questions, light blue), `ctaBandBlock` (soft blue, navy "Get a demo"). One H1. 3 live images uploaded; both backgrounds reused from F4a. Hero alt text is "RFID cards, fobs and wristbands for cashless payments" (live alt "Cards. fobs & wristbands" has a typo). Validates apart from the known pre-publish items (`isTemplate`, industry list not published). Backups, apply, verify and rollback: `~/Documents/Frontend/sanity-backups/2026-12-17-cashless/`.

Measured (ours / live): at 1440 hero 569 / 571, logo strip 262 / 262, rows 1520 / 1512, industry 764 / 764, stats 464 / 465, FAQ 624 / 624, CTA 268 / 268; row images right then left, as live. At 390 hero 956 / 921, logo strip 225 / 226, rows 1720 / 1597, industry 509 / 498, stats 621 / 615, FAQ 609 / 609, CTA 329 / 332.

F6 differs from live:
- Hero on phones: text first, image after, as live (guest-tabs has the image first; this page differs on live).
- Live hero is an 8/4 split; "bigger left" is the closest (no new option, by decision). Hero image 416px wide (live 419).
- Same two-column gaps as the like-for-like list: rows 640px images, 32px gap, 80px between rows (live 644, 24, 64); phone padding was 48px sides and 80px top/bottom when measured (live 32 and 48.65; now 32px and 48px, see above); 16px phone body copy (live 14.2px). These make most of the phone height difference (hero +35, rows +123).
- Industry heading is an H3 on live; the block renders an H2.
- Row images fade up on scroll on live; static here.

**Decisions and follow-ups (2026-12-17).** cashless-wallets rebuilt (F6 above). guest-experience-agent keeps "Request a demo" (live's phone typo not copied). pos and api-integrations keep the hero text first on phones, as live. Review minors closed: the "Media on top on mobile" help text now says an unset row follows its block; stories added for logo strip Feature page, stats Card with icons (feature pages) and industry Compact. Shared-block check: outside /features only the /get-started draft uses the changed blocks (FAQ without eyebrow, CTA band); its CTA matches live at 1440 (copy 977px, button at x 1069); at 390 the gap under the text is 28px vs live 43px (left as is). Code committed in `1a04cc7` and `90dc5f8`; nothing published.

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
