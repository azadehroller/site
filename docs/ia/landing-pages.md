# Landing pages

The ten pages in the **Landing Pages** section in Sanity (`landingPage`). All ten are built. Six are published; the three yearly round-ups and `/loyalty-matters` are drafts, waiting for review.

| Page | Crawl ID | What it is | In Sanity today | Batch |
|---|---|---|---|---|
| [/2023-rollup](https://www.roller.software/2023-rollup) | URL-0002 | 2023 year in review | Draft 2026-12-26 | Built, in review |
| [/2024-rollup](https://www.roller.software/2024-rollup) | URL-0003 | 2024 year in review | Draft 2026-12-26 | Built, in review |
| [/2025-roll-up-year-in-review](https://www.roller.software/2025-roll-up-year-in-review) | URL-0007 | 2025 year in review | Draft 2026-12-26 | Built, in review |
| [/loyalty-matters](https://www.roller.software/loyalty-matters) | URL-1138 | Book a loyalty demo; hidden from search engines | Draft 2026-12-26 | Built, in review |
| [/professional-services/implementation](https://www.roller.software/professional-services/implementation) | URL-1239 | Implementation services | Published 2026-12-25 | Built |
| [/professional-services/training-and-technical](https://www.roller.software/professional-services/training-and-technical) | URL-1240 | Training and technical services | Published 2026-12-25 | Built |
| [/products/rfid](https://www.roller.software/products/rfid) | URL-1235 | RFID wristbands, lanyards and passes | Published 2026-12-25 | Built |
| [/resources/featured](https://www.roller.software/resources/featured) | URL-1244 | Top resources from 2025 | Published 2026-12-25 | Built |
| [/support](https://www.roller.software/support) | URL-1257 | Support contacts, stats and FAQ | Published 2026-12-26 | Built |
| [/integrations](https://www.roller.software/integrations) | URL-1081 | Integration partner directory | Published 2026-12-26 | Built; 30 of 68 partners |

## Sections on each page

| Page | Sections, in live order |
|---|---|
| 2023 | Hero image; H1 with 15 monthly features; business numbers (image); global team (image); community with 4 stats and 5 quotes; awards; ChatGPT ebook button |
| 2024 | Hero image with confetti; thank-you video; 16 monthly features; numbers (image); team milestones; 4 stats and 5 quotes; awards; BigQuery partnership; benchmark promo; 10 event photos |
| 2025 | H1; 18 monthly features; 7 stat cards (images); team milestones with 3 image cards; 4 stats; 5 quotes; awards; ROLLER iQ; 2026 benchmark promo; events with 9 photos |
| Loyalty | H1 and text with a Calendly booking calendar; "Trusted by" with quote and logos; 4 stats; 5 quotes; FAQ (4); closing call to action |
| Implementation | Hero with button; packages (Standard, Premium, Enterprise, full account builds, onsite training); "Why ROLLER Professional Services?" |
| Training and technical | Hero with button; 6 services; "Why ROLLER Professional Services?"; "Need something else?" |
| RFID | Hero; customer logos; 3 feature rows; Intelliplay row; FAQ |
| Featured resources | Hero; resources with filter buttons; "Looking for even more ways..."; customer story slider; closing section with form |

## Live sections and blocks

Background "-" means none found. Grey = #F5F8FF, navy = #011840.

### /2023-rollup (YR-A)

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | Hero key-visual image | one-column image | extend CX-04 | hero header image |
| 2 | H1 "You led the conversation...", text, 15 monthly features | one-column + CN-07 | new | blue-to-orange gradient |
| 3 | "You grew your business..." + numbers image | one-column image | reuse or CX-04 | grey |
| 4 | "Our global team..." + image | one-column image | reuse or CX-04 | grey |
| 5 | "The ROLLER community...", 4 stats (Elevate $2m etc.), 5 quotes | one-column + statsRow + testimonial | extend CX-15 | grey |
| 6 | Awards text + 2 badge images | two-column | reuse | Award_Section image |
| 7 | "2023: The Year of ChatGPT", button to /chatgpt-ebook | one-column | reuse | #CEDFFC (check option) |

### /2024-rollup (YR-A)

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1-2 | Hero image, desktop and mobile variants, confetti | one-column image | extend CX-04 + CX-17 | - |
| 3 | "Thank you..." + Wistia video (fw30aqal7w, modal) | two-column video | reuse | - |
| 4 | H1 "Features we launched this year" + 16 features | one-column + CN-07 | new | blue-to-orange |
| 5 | "2024 by the numbers" + one tall stats image | one-column image | reuse or CX-04 | grey |
| 6 | Team milestones + image | one-column image | reuse | grey |
| 7 | Customer heading, 4 stats, 5 quotes | statsRow + testimonial | extend CX-15 | grey |
| 8 | Awards + image | two-column | reuse | Award_Section image |
| 9 | BigQuery partnership, image (desktop/mobile), Learn more | two-column | reuse (mobileImage exists) | - |
| 10-11 | Benchmark promo, mobile and desktop copies | one-column (one section) | reuse | grey / "Benchmark report BG" image |
| 12 | "An eventful year" + 10 photos | one-column + CN-08 | new | white |

### /2025-roll-up-year-in-review (YR-B)

Live has 29 row sections; spacers/dividers omitted. Rows 17-18, 20-21, 26-27 are desktop/mobile copies: build once.

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 2 | H1 "Features we launched this year", link to What's new | one-column | reuse | - |
| 3 | 18 monthly features | CN-07 | new | - |
| 4 | "2025 by the numbers" intro | one-column | reuse | - |
| 5, 9 | Confetti | CX-17 | extension | - |
| 6-7 | 7 stat cards as images (desktop set, mobile set) | cardGrid | extend CX-09 | - |
| 10-11 | Team milestones + 3 image cards | one-column + cardGrid | extend CX-09 | - |
| 13-14 | Customer heading + 4 stats (Land of Illusion, Playgrounds Cafe, Activeon, Whitmore) | one-column + statsRow | extend CX-15 | - |
| 15 | 5 quotes | testimonial | reuse | - |
| 17-18 | Awards text + image | two-column | reuse | navy |
| 20-21 | ROLLER iQ, Learn more to /features/ai-assistant | two-column | reuse | navy |
| 24 | 2026 Benchmark promo to /2026-benchmark-report | two-column | reuse | navy |
| 26-27 | "An eventful year" text + image | two-column | reuse | navy |
| 28 | 9 photos | CN-08 | new | navy |

### /loyalty-matters

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | H1 "Turn one-time visitors into repeat guests", intro, two short subsections with link to the 2026 Pulse PDF, Calendly picker right | `bookingFormBlock` | Extend CX-13 | white |
| 2 | "Trusted by over 3,800+ venues worldwide", Urban Planet quote, logo wall | `trustedByBlock` | Reuse | #F5F8FF |
| 3 | 4 stats: 1.5x larger basket, 50% less admin time, 27% higher guest experience, -40% admin labour | `statsRowBlock` | Reuse | #EBF2FE |
| 4 | Testimonial carousel, 5 quotes linking to case studies | `testimonialCarouselReference` | Reuse (needs a global set; match not verified) | gradient #F5F8FF to #EBF2FE |
| 5 | FAQ, 4 questions | `faqBlock` | Reuse | #F5F8FF |
| 6 | "Run your business all from one platform", button | `ctaBandBlock` | Reuse | #CEDFFC |

## The four built pages

- **Two-part addresses** such as `/products/rfid` now work for Landing Pages. Set the slug to both parts, for example `products/rfid`.
- **New for these pages:** Service Tables (`serviceTableBlock`), icon columns in Item List, a small heading in CTA Band, and space above the customer stories.
- **Request more information** goes to `/pro-service-request`, as on live. That address redirects to `/professional-services`, which is not built yet, so the button ends on the 404 page until it is.
- **The form on `/resources/featured`** only loads on the live domain, so it still needs a test at go-live.

## The round-ups and /loyalty-matters

Built on 2026-12-26 to match live, including its mistakes.

New blocks, only available in Landing Pages:

| Block | Type | Used on |
|---|---|---|
| Roll-up Hero | `rollupHeroBlock` | 2023, 2024, 2025 |
| Monthly Features | `monthlyFeaturesBlock` | 2023, 2024, 2025 |
| Image Cards, with optional confetti | `imageCardsBlock` | 2025 |
| Story Stats | `storyStatsBlock` | 2023, 2024, 2025 |
| Roll-up Band | `rollupBandBlock` | 2023, 2024, 2025 |
| Booking Calendar | `bookingCalendarBlock` | Loyalty |

- **Other sections** use the common blocks. The Photo Strip gained a dark blue background, and the testimonial carousel gained background options.
- **Hide the header menu** is a new setting on Landing Pages, used by `/loyalty-matters`.
- **Small differences from live:** the 2023 numbers picture is 1312px wide instead of 1161px, and body text on phones is 16px, as on the rest of the site.

## Problems on the live pages

- **Loyalty:** "Get started now" points to a part of the page that does not exist, and the FAQ is about demos.
- **2024 and 2025** share the same H1, "Features we launched this year".
- **Year-in-review figures are inside images.** The images are kept and the figures are written out in the alt text (D-23).

## /support and /integrations

Built on 2026-12-26.

- **`/support`:** two-column hero, stats row, card grid for the three contact routes, quote row, reliability list, FAQ (7) and closing band.
- **`/integrations`:** title, then the Partner Directory block (`partnerDirectoryBlock`). Partners are `integrationPartner` documents; their cards link to the profiles on PartnerPage.

Still open:

1. **Partners.** 30 of 68 are entered, without filter values. An export from PartnerPage is needed.
2. **Domain move.** `/integrations/partner/*` must still reach PartnerPage.
