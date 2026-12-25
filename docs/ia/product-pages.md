# Product pages

Every live page with `/product-launch` in its URL goes to the **Product** section in Sanity (your decision, 2026-12-25). There are four. None exists in Sanity yet.

| Page | Crawl ID | What it is | Sanity type |
|---|---|---|---|
| [/product-launch](https://www.roller.software/product-launch) | URL-1226 | Index of launches | `productLandingPage` |
| [/product-launch/november-2026](https://www.roller.software/product-launch/november-2026) | URL-1229 | "Put automation to work" | `productPage` |
| [/product-launch/may-2026](https://www.roller.software/product-launch/may-2026) | URL-1227 | May 2026 launch | `productPage` |
| [/product-launch/november-2025](https://www.roller.software/product-launch/november-2025) | URL-1228 | November 2025 launch | `productPage` |

`/blog/product-launch-november-2025` is a blog post, so it stays in Blog Posts.

## Sections on each page

From the crawl.

| Page | Sections, in live order |
|---|---|
| Index | Hero (H1 "Product Launch"), then one card per launch: November 2026, May 2026, November 2025 |
| November 2026 | Hero with video; Guest Agent; Loyalty; Workflows; Channel Management with Reseller Portal (each with an image); "And there's more to explore"; reports banner; closing call to action |
| May 2026 | Hero with video; Guest Experience Agent; ROLLER iQ; Loyalty; Capital (each with a video); "And there's so much more to explore!"; reports banner; closing call to action |
| November 2025 | Hero with video; ROLLER iQ with icon cards; Price Rules; Channel Management (each with a video); "And there's more to explore" with link cards; reports banner; closing call to action |

## Index: live sections and blocks

R = reuse, X = extend, N = new block. The header is light.

| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: H1 "Product Launch", text | one-column | R | aurora gradient |
| 2-4 | Releases Nov 2026, May 2026, Nov 2025: desktop and mobile image, H2, text, icon list, "Explore ... Launch" | releaseBlock, or two-column | N (CN-05) or X (CX-07) | aurora |

The three launch pages still need their blocks mapped.

## What has to change before they can be built

1. **URL.** The Product section publishes at `/product` and `/product/<slug>`. Live uses `/product-launch` and `/product-launch/<slug>`. The routes, Studio preview links, internal link prefixes and cache clearing must move to `/product-launch`.
2. **Where the index sits.** `productLandingPage` is under Singles > Product today. Suggestion: move it into the Product section, above the launch pages, as Customer Stories does.
3. **Blocks.** The launch pages repeat a feature introduction block. A `featureIntroduction` schema exists in the Studio, but only inside the old Columns block, and the site has no component to render it. The index card is `releaseBlock` (CN-05), still open as D-07.
