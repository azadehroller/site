# Landing pages

The four pages from [company-pages.md](company-pages.md) that go to the **Landing Pages** section in Sanity (`landingPage`). This section already shows on the site. All four pages are still to build.

| Page | Crawl ID | What it is | In Sanity today | Batch |
|---|---|---|---|---|
| [/2023-rollup](https://www.roller.software/2023-rollup) | URL-0002 | 2023 year in review | Empty document | CO-22 |
| [/2024-rollup](https://www.roller.software/2024-rollup) | URL-0003 | 2024 year in review | Empty document | CO-22 |
| [/2025-roll-up-year-in-review](https://www.roller.software/2025-roll-up-year-in-review) | URL-0007 | 2025 year in review | Empty document | CO-22 |
| [/loyalty-matters](https://www.roller.software/loyalty-matters) | URL-1138 | Book a loyalty demo; hidden from search engines | None | CO-12b |

## Sections on each page

| Page | Sections, in live order |
|---|---|
| 2023 | Hero image; H1 with 15 monthly features; business numbers (image); global team (image); community with 4 stats and 5 quotes; awards; ChatGPT ebook button |
| 2024 | Hero image with confetti; thank-you video; 16 monthly features; numbers (image); team milestones; 4 stats and 5 quotes; awards; BigQuery partnership; benchmark promo; 10 event photos |
| 2025 | H1; 18 monthly features; 7 stat cards (images); team milestones with 3 image cards; 4 stats; 5 quotes; awards; ROLLER iQ; 2026 benchmark promo; events with 9 photos |
| Loyalty | H1 and text with a Calendly booking calendar; "Trusted by" with quote and logos; 4 stats; 5 quotes; FAQ (4); closing call to action |

Block mapping is in [company-pages.md](company-pages.md) section 13.

## What has to be built first

- **Year in review:** `monthlyFeaturesBlock` (CN-07), `photoStripBlock` (CN-08), image-only bands (CX-04), wide image cards (CX-09), stats with a brand name and link (CX-15), and optional confetti (CX-17).
- **Loyalty:** a calendar-only version of the booking block (CX-13) and a setting to hide the header menu (CX-16).
- More blocks allowed in Landing Pages, such as stats, quotes and "Trusted by".

## Problems on the live pages

- **Loyalty:** "Get started now" points to a part of the page that does not exist, and the FAQ is about demos.
- **2024 and 2025** share the same H1, "Features we launched this year".
- **Year-in-review figures are inside images.** The plan is to keep the images and write the figures out in the alt text (D-23).
