# Partner pages

The partner pages from [company-pages.md](company-pages.md), moved here on 2026-12-25. Only `/partner-program` is built in Sanity, in the **Partners** section; it does not exist there yet. The two directories stay on PartnerPage (your decision, 2026-12-25), and the new site links to them.

| Page | Live URL | Crawl ID | What it is | Status |
|---|---|---|---|---|
| Partner with ROLLER | [/partner-program](https://www.roller.software/partner-program) | URL-1145 | Partner sign-up page, dark header | To build (batch CO-14) |
| Integration Partner Directory | [/integrations](https://www.roller.software/integrations) | URL-1081 | Searchable directory, served by PartnerPage | Stays on PartnerPage; link only |
| Service Partner Directory | [/partners](https://www.roller.software/partners) | URL-1146 | Searchable directory, served by PartnerPage | Stays on PartnerPage; link only |

`/integration-partners` (URL-1080) is a 301 redirect to `/partners`, so there is no page to build.

## Sections on `/partner-program`

| # | Live section | Block | Work needed |
|---|---|---|---|
| 1 | Hero: "PARTNER WITH US", "Let's grow together" | `standaloneOneColumnBlock` | None |
| 2 | Two image cards (Integration, Service), each with "Become a partner" and "View directory" | `cardGridBlock` | Second link per card (CX-09) |
| 3 | "Why we're better together", three image cards | `cardsCarousel` | Check that the card link is optional |
| 4 | Partner quote with logo | `standaloneTwoColumnBlock` | None |
| 5 | "Explore the ROLLER partnerships community", two items with links | `cardGridBlock` | None |

## To settle before building

1. **URL for `/partner-program`.** The Partners section publishes at `/partners/<slug>`, so a root URL needs its own route or a General Pages document.
2. **Clash at `/partners`.** The new site already has a Partners landing page at that URL, the same one as the live directory. When the domain moves, `/partners`, `/integrations` and the 113 partner profile and contact pages beneath them must still reach PartnerPage, while the HubSpot pages under `/partners/` (below) come from the new site.

## Not from company-pages.md

The crawl also found 12 HubSpot pages under `/partners/` that answer or redirect to themselves: two sign-up pages (`/partners/integration`, `/partners/service`) and ten partner pages, such as `/partners/qubicaamf`. They already belong to Partners; see [sitemap.md](sitemap.md).
