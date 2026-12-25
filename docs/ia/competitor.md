# Competitor pages

The 16 comparison pages, for the **Competitors** section in Sanity (`competitor`). All 16 are built and published in Sanity since 2026-12-25, at the same addresses as live. Text, links, images and layout were compared with live on that day, at desktop and phone widths.

| Page | Crawl ID | Layout |
|---|---|---|
| [/competitor/aluvii](https://www.roller.software/competitor/aluvii) | URL-0965 | Base |
| [/competitor/bookeo](https://www.roller.software/competitor/bookeo) | URL-0966 | FAQ |
| [/competitor/centaman](https://www.roller.software/competitor/centaman) | URL-0967 | Extra row |
| [/competitor/checkfront](https://www.roller.software/competitor/checkfront) | URL-0968 | FAQ |
| [/competitor/clubspeed](https://www.roller.software/competitor/clubspeed) | URL-0969 | Base |
| [/competitor/fareharbor](https://www.roller.software/competitor/fareharbor) | URL-0970 | Story and extra row |
| [/competitor/fusemetrix](https://www.roller.software/competitor/fusemetrix) | URL-0971 | Base |
| [/competitor/lightspeed](https://www.roller.software/competitor/lightspeed) | URL-0972 | FAQ |
| [/competitor/lilypad-pos](https://www.roller.software/competitor/lilypad-pos) | URL-0973 | Story and extra row |
| [/competitor/party-center-software](https://www.roller.software/competitor/party-center-software) | URL-0974 | Extra row |
| [/competitor/racefacer](https://www.roller.software/competitor/racefacer) | URL-0975 | FAQ |
| [/competitor/rock-gym-pro](https://www.roller.software/competitor/rock-gym-pro) | URL-0976 | Story |
| [/competitor/rocketrez](https://www.roller.software/competitor/rocketrez) | URL-0977 | Base |
| [/competitor/square](https://www.roller.software/competitor/square) | URL-0978 | FAQ |
| [/competitor/tickettailor](https://www.roller.software/competitor/tickettailor) | URL-0979 | FAQ |
| [/competitor/venue-sumo](https://www.roller.software/competitor/venue-sumo) | URL-0980 | Base |

## Sections, in live order

| # | Section | Pages | Block |
|---|---|---|---|
| 1 | Hero: small keyword line, large heading, text, button, image | All 16 | `standaloneTwoColumnBlock` |
| 2 | "Trusted by over 3,800+ venues worldwide" with logos | All 16 | `logoCarousel` |
| 3 | Customer story with review badges | fareharbor, lilypad-pos, rock-gym-pro | `standaloneTwoColumnBlock` with review badges; fareharbor's two quotes use `cardGridBlock` above it |
| 4 | Feature rows: small label, heading, text, link, image | All 16 (1 to 3 rows) | `standaloneTwoColumnBlock` |
| 5 | "What's right for me?": 4 points with links, and an image | All 16 | `benefitListBlock` |
| 6 | One more feature row | centaman, fareharbor, lilypad-pos, party-center-software | `standaloneTwoColumnBlock` |
| 7 | FAQ | bookeo, checkfront, lightspeed, racefacer, square, tickettailor | `faqBlock` |
| 8 | Closing call to action | All 16 | `ctaBandBlock` |

No new block was needed. `standaloneTwoColumnBlock` gained optional settings for the hero layout and spacing, phone images, square images and closer rows.

## What differs per page

| Page | Feature rows | Other |
|---|---|---|
| aluvii | 3 | - |
| bookeo | 1 | 5 questions |
| centaman | 1 | Extra row: open API |
| checkfront | 3 | 3 questions |
| clubspeed | 1 | - |
| fareharbor | 2 | WhoaZone and GC Aqua Park quotes in one section; extra row: analytics |
| fusemetrix | 2 | - |
| lightspeed | 2 | 3 questions |
| lilypad-pos | 3 | Thrillz quote; the first row shows a large "24%"; extra row: reporting |
| party-center-software | 2 | Extra row: 24/7 support |
| racefacer | 1 | 3 questions |
| rock-gym-pro | 2 | Rockstar Climbing quote |
| rocketrez | 2 | - |
| square | 2 | 3 questions |
| tickettailor | 1 | 4 questions |
| venue-sumo | 3 | The first row has an Elev8 Play quote with logo |

## Links corrected

| Live link | Use instead |
|---|---|
| `/online-ticketing-and-bookings` | `/features/online-ticket-system` |
| `/blog/tag/customer-stories` (party-center-software) | `/blog/topic/customer-stories` |
| Links ending in `/`, such as `/get-started/`, `/pricing/`, `/partners/groupon/` | The same link without the last `/` |

## Kept from live

- **aluvii:** "Make the switch" opens a PDF, "Six questions to ask".
- **rock-gym-pro:** one feature row is labelled "BOOKNOW SOFTWARE COMPETITOR", the wrong competitor.

## Different from live on purpose

- **Main heading:** live makes the small keyword line the H1. Here the large heading is the H1.
- **venue-sumo:** links inside the text are navy and underlined, because live's light blue is hard to read.

## Still open

- **`/pricing` is not built.** 12 of the 16 pages link to it (all except bookeo, racefacer, square and venue-sumo).
- **aluvii PDF:** still hosted on HubSpot; it needs a new home before go-live.
- **Main page at `/competitors`:** skipped. Live has no such page.
