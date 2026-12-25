# Product launch pages

All four product launch pages are built (2026-12-25). They are in the **Product Launch** section in Sanity: the index first, then one document per launch.

| Page | Crawl ID | What it is | Sanity type | Status |
|---|---|---|---|---|
| [/product-launch](https://www.roller.software/product-launch) | URL-1226 | Index of launches | `productLandingPage` | Built |
| [/product-launch/november-2026](https://www.roller.software/product-launch/november-2026) | URL-1229 | "Put automation to work" | `productPage` | Built |
| [/product-launch/may-2026](https://www.roller.software/product-launch/may-2026) | URL-1227 | "Intelligence in action" | `productPage` | Built |
| [/product-launch/november-2025](https://www.roller.software/product-launch/november-2025) | URL-1228 | "Intelligence becomes part of your everyday" | `productPage` | Built |

`/blog/product-launch-november-2025` is a blog post, so it stays in Blog Posts.

## Sections on each page

| Page | Sections, in order |
|---|---|
| Index | Launch Hero; Launch Releases (November 2026, May 2026, November 2025) |
| November 2026 | Launch Hero with video, wide text; Launch Feature x4 with images (Guest Agent, Loyalty and Memberships, Workflows, Channel Management); Launch Updates, rows; Launch Reports with a picture band; CTA Band, bright blue |
| May 2026 | Launch Hero with video; Launch Feature x4 with videos (Guest Experience Agent, ROLLER iQ, Loyalty, Capital); Launch Updates, rows; Launch Reports; CTA Band, bright blue |
| November 2025 | Launch Hero with video; Launch Feature x3 with videos (ROLLER iQ with three highlights, Price Rules, Channel Management); Launch Updates, columns; Launch Reports; CTA Band, soft blue |

## Blocks

The Launch blocks are only offered on these two document types.

| Block | Used for | Options |
|---|---|---|
| Launch Hero (`launchHeroBlock`) | H1, two large light lines, text, video, moving blue background | Text under the title or wide |
| Launch Feature (`launchFeatureBlock`) | One feature: eyebrow, title with a tag, text, buttons, video or image, highlights | Blue or gradient eyebrow, text size, own line breaks on phones |
| Launch Releases (`launchReleasesBlock`) | One card per launch on the index (CN-05, D-07) | None |
| Launch Updates (`launchUpdatesBlock`) | "And there's more to explore": groups of links | Rows that open and close, or columns |
| Launch Reports (`launchReportsBlock`) | Dark blue section with the research reports | Picture band, space above |
| CTA Band (`ctaBandBlock`) | Closing call to action | Shared block; these pages give it live's smaller heading and spacing in code |

- The shared one-column, two-column, card grid, FAQ and stats blocks can also be added.
- The unused `featureIntroduction` and `launchCard` schemas are gone from the Studio and from the Columns block.

## Adding a launch

1. In Product Launch > All Product Launches, create a document. The slug is the month and year, e.g. `may-2027`.
2. On Product Launch Landing, add a card to the top of the Launch Releases block.

## Different from live on purpose

- **Phones and tablets:** live scrolls sideways on some widths because tags or link columns run past the screen. Ours wrap instead, so "Loyalty and Memberships" takes two lines at 768px, and "Guest Experience Agent" is slightly smaller on phones.
- **Phones:** small texts that live shrinks to 14px stay at 16px, as on the other pages.
- **Text links in May 2026** are blue, not light cyan, which is too pale to read on white.
- **Images** have descriptive alt text. Live uses file names.
- **Reduced motion:** the hero background is still for visitors who ask for less motion. Live hides it.
- One release-note link had ad tracking codes in its address. They are removed.
