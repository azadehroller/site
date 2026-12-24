# Partner pages

The partner pages from [company-pages.md](company-pages.md), moved here on 2026-12-25. `/partner-program` and the 12 live HubSpot pages under `/partners/` were built in Sanity, in the **Partners** section, on 2026-12-25. The two directories stay on PartnerPage (your decision, 2026-12-25), and the new site links to them.

| Page | Live URL | Crawl ID | What it is | Status |
|---|---|---|---|---|
| Partner with ROLLER | [/partner-program](https://www.roller.software/partner-program) | URL-1145 | Partner sign-up page, dark header | Built 2026-12-25 (batch CO-14) |
| Integration Partner Directory | [/integrations](https://www.roller.software/integrations) | URL-1081 | Searchable directory, served by PartnerPage | Stays on PartnerPage; link only |
| Service Partner Directory | [/partners](https://www.roller.software/partners) | URL-1146 | Searchable directory, served by PartnerPage | Stays on PartnerPage; link only |

`/integration-partners` (URL-1080) is a 301 redirect to `/partners`, so there is no page to build.

## Sections on `/partner-program`

| # | Live section | Block |
|---|---|---|
| 1 | Hero: "PARTNER WITH US", "Let's grow together" | `standaloneOneColumnBlock` |
| 2 | Two image cards (Integration, Service), each with "Become a partner" and "View directory" | `pictureCardsBlock` (new) |
| 3 | "Why we're better together", three image cards | `cardGridBlock` |
| 4 | Partner quote with logo | `standaloneTwoColumnBlock` |
| 5 | "Explore the ROLLER partnerships community", two items with links | `itemListBlock` (new) |

## Pages under `/partners/`

| Pages | Sections |
|---|---|
| `alvarado`, `amusement-connect`, `fresh-kds`, `groupon`, `intercard`, `tanda`, `workforce.com`, `yellow-dog` | Hero, customer logos, picture and text rows, stats, FAQs. Alvarado and Groupon add the industry selector; Groupon adds a closing banner |
| `campaign-monitor` | Six picture and text sections, stats, FAQs |
| `integration`, `service` | Hero, image cards, partner logos, `itemListBlock` (perks, tiers), banner, HubSpot form, FAQs. Integration adds "API documentation" |
| `qubicaamf` | `videoHero`, `storySummary`, `pictureCardsBlock`, `metricCardsBlock`, `eventsListBlock`, FAQs, banner |

## Settled

1. **URL for `/partner-program`.** The document lives in Partners and has its own route at the root. `/partners/partner-program` redirects to it.
2. **Directory links.** Links to `/partners` and `/integrations` keep the full live URL, so they reach PartnerPage from staging too.

## Still open

1. **Clash at `/partners`.** The new site already has a Partners landing page at that URL, the same one as the live directory. When the domain moves, `/partners`, `/integrations` and the 113 partner profile and contact pages beneath them must still reach PartnerPage, while the 12 HubSpot pages under `/partners/` come from the new site.
2. **Campaign Monitor meta description.** The live text describes Groupon. It was copied as is.
3. **QubicaAMF events.** Copied from live on 2026-12-25; the two dated events (Sep 22, Nov 16) are in the past.
4. **Publishing refresh.** The Sanity webhook filter must include `partner` for edits to show straight away (see `astro-app/src/pages/api/revalidate.ts`).
