# Report pages

The twenty main reports, ebooks, playbooks and guides are built and published in Sanity (2026-12-25). Each offers a PDF in return for a form. They match the live pages, including the live problems listed below. They were tested and approved on 2026-12-25.

They are in the **Reports** section in Sanity (`reportPage`).

| Page | Crawl ID | Type |
|---|---|---|
| [/2025-benchmark-report](https://www.roller.software/2025-benchmark-report) | URL-0004 | Long |
| [/2025-pulse-report](https://www.roller.software/2025-pulse-report) | URL-0005 | Long |
| [/2025-roller-skating-trends-report](https://www.roller.software/2025-roller-skating-trends-report) | URL-0008 | Short |
| [/2025-water-park-trends-report](https://www.roller.software/2025-water-park-trends-report) | URL-0009 | Short |
| [/2026-benchmark-report](https://www.roller.software/2026-benchmark-report) | URL-0010 | Long |
| [/2026-bowling-trends](https://www.roller.software/2026-bowling-trends) | URL-0011 | Short |
| [/2026-industry-benchmark-report-pre-register](https://www.roller.software/2026-industry-benchmark-report-pre-register) | URL-0012 | Long |
| [/2026-pulse-report](https://www.roller.software/2026-pulse-report) | URL-0013 | Long |
| [/2027-benchmark-report](https://www.roller.software/2027-benchmark-report) | URL-0015 | Long |
| [/analytics-ebook](https://www.roller.software/analytics-ebook) | URL-0019 | Short |
| [/chatgpt-ebook](https://www.roller.software/chatgpt-ebook) | URL-0961 | Popup |
| [/expanding-your-business-playbook](https://www.roller.software/expanding-your-business-playbook) | URL-0995 | Short |
| [/guest-experience-playbook](https://www.roller.software/guest-experience-playbook) | URL-1038 | Short, heading on top |
| [/gx-show-ebook](https://www.roller.software/gx-show-ebook) | URL-1040 | Short, heading on top |
| [/membership-ebook](https://www.roller.software/membership-ebook) | URL-1140 | Short |
| [/mystery-shopper-report](https://www.roller.software/mystery-shopper-report) | URL-1141 | Short |
| [/opening-your-first-attraction-playbook](https://www.roller.software/opening-your-first-attraction-playbook) | URL-1144 | Short |
| [/party-parent-report](https://www.roller.software/party-parent-report) | URL-1219 | Short |
| [/school-vacation-optimization-guide](https://www.roller.software/school-vacation-optimization-guide) | URL-1250 | Short |
| [/venue-launch-checklist](https://www.roller.software/venue-launch-checklist) | URL-1260 | Short |

## Other ebooks

Built and published on 2026-12-26 from existing blocks.

| Page | Ebook | Hidden from search |
|---|---|---|
| [/buyers-guide-ebook](https://www.roller.software/buyers-guide-ebook) | Venue Operators Buyer’s Guide | No |
| [/getmobilefriendly](https://www.roller.software/getmobilefriendly) | Get Mobile Friendly guide | No |

## Sections on each page

| Page | Sections, in order |
|---|---|
| Short pages (13) | One Gated Content block: copy and cover beside the form; on the two "heading on top" pages the heading sits above |
| ChatGPT ebook | One Report Hero; its button opens the form in a popup |
| 2025 benchmark | Report Hero; what you'll learn and three findings (static figures); Gated Content; Image Band |
| 2026 pre-register | Report Hero; what you'll learn; Gated Content; Image Band |
| 2025 pulse | Report Hero; what you'll learn and four findings; Image Band; Gated Content |
| 2026 benchmark | Report Hero; what you'll learn; five rows (two with figure pairs, F&B, ROLLER iQ, IAAPA webinar) separated by dividers; Gated Content; Image Band |
| 2026 pulse | Report Hero; what you'll learn and four findings; Image Band; Gated Content |
| 2027 benchmark | Report Hero with seven moving cards; Gated Content; divider; Benefit List (centred) |

The 2025 memberships figure reads 261% and 51%. The short pages have a white background with no tint.

## Blocks

| Block | Used for |
|---|---|
| Report Hero (`reportHeroBlock`) | Hero with a jump or form-popup button, picture or moving cards |
| Gated Content (`gatedContentBlock`) | Copy, image and HubSpot form |
| Image Band (`imageBandBlock`) | Wide image, with an optional phone version |
| Two-column (`standaloneTwoColumnBlock`) | What you'll learn and findings rows |
| Benefit List (`benefitListBlock`) | "What you'll learn" on the 2027 report |
| Divider | Lines between rows |

- The Reports section also accepts the one-column block. It does not accept the Columns block.
- Forms show on the live domain, on staging and locally. They are the real HubSpot forms: anything sent lands in the CRM.
- PDFs are uploaded in the Studio, in the "PDF" field under "After the form is sent". Uploading a new file there replaces the old one.

## Forms

Portal 3375779, region na1. The form documents are named "Report / …" in Sanity. Every page also shows the footer newsletter form. PDF paths are under `https://3375779.fs1.hubspotusercontent-na1.net/hubfs/3375779/` unless a full URL is shown.

| Page | Form ID | After submit |
|---|---|---|
| `/2025-benchmark-report` | `2051941f-0411-4b31-a088-87377ae46bf0` | redirect `eBook/ROLLER Industry Benchmark Report 2025.pdf` |
| `/2025-pulse-report` | `9c450f61-4ae6-4290-b9bc-fe69f4833239` | redirect `eBook/ROLLER Pulse Report 2025.pdf` |
| `/2025-roller-skating-trends-report` | `ca21fd8b-7a08-49c4-8b90-ef1f11dc1d75` | redirect `eBook/2025 Roller Skating Consumer Trends.pdf` |
| `/2025-water-park-trends-report` | `28a500f2-3d72-45f2-9b6d-10d3f87270b4` | redirect `eBook/2025 Water Park Consumer Trends.pdf` |
| `/2026-benchmark-report` | `5cbf1aa8-f1de-4df8-8695-20efc5de8a6f` | redirect `eBook/ROLLER_2026 Attractions Industry Benchmark Report.pdf` |
| `/2026-bowling-trends` | `b20c7fde-0d9a-4280-95e9-3fe07b43c036` | redirect `eBook/2026 Bowling Trends Report.pdf` |
| `/2026-industry-benchmark-report-pre-register` | `6f4f74a8-5978-4bf5-8e6c-13f10844cd57` | redirect to the **2025** benchmark PDF |
| `/2026-pulse-report` | `f5404897-7beb-420e-a376-70e70a462c23` | redirect `Marketing/ROLLER Pulse Report 2026.pdf` |
| `/2027-benchmark-report` | `4115a5ea-9c27-4f3b-9d12-23399b3a2094` | redirect `https://www.roller.software/hubfs/Attractions Industry Benchmark Report 2027.pdf` |
| `/analytics-ebook` | `066f2fff-c86e-4714-ba4a-6e68ee1e84b0` | redirect `eBook/ROLLER_Operators Guide to Venue Management Analytics.pdf` |
| `/chatgpt-ebook` | `78c04260-9fd0-44a6-b637-509dbfa82bc4` | inline thank-you text with link to `eBook/ChatGPT eBook-compressed.pdf` |
| `/expanding-your-business-playbook` | `12076001-c57f-422d-946b-f1c31ae825e0` | redirect `eBook/ROLLER_Expansion guide_Is it time to expand?.pdf` |
| `/guest-experience-playbook` | `7b17abe9-b7fd-4801-a8f5-b89f24c6aa5c` | redirect to the **Analytics guide** PDF |
| `/gx-show-ebook` | `ae7b5552-c0d4-436c-886a-d5304df5100d` | redirect to the **Analytics guide** PDF |
| `/membership-ebook` | `a8a3d5e4-f7a7-4b8f-a107-1d7490013bd5` | redirect `eBook/Membership Program Guide 2025.pdf` |
| `/mystery-shopper-report` | `b7ecbc08-e849-4747-b378-fcab4ff449d0` | redirect `eBook/ROLLER_Mystery shopper report.pdf` |
| `/opening-your-first-attraction-playbook` | `0d57dd22-84f2-4496-b66e-0dc93bf59442` | redirect `eBook/ROLLER_An entrepreneurs guide to opening an attractions business.pdf` |
| `/party-parent-report` | `b71c75b1-1df3-4e44-be20-2ab671290978` | redirect `eBook/2025 ROLLER Party parent consumer report.pdf` |
| `/school-vacation-optimization-guide` | `faee02b8-dbc3-493d-b042-e85ee5a7a02f` | redirect `eBook/ROLLER_Navigating school breaks.pdf` |
| `/venue-launch-checklist` | `70a64b65-2b35-4448-a94c-b8f59890ee66` | redirect `Venue Launch Checklist _ One-pager.pdf` |

## Live problems, copied as they are

- **Wrong PDFs (D-19):** the pre-register page opens the 2025 benchmark report; the guest experience playbook and GX show ebook open the Analytics guide.
- **No H1:** `/2025-pulse-report` and `/venue-launch-checklist`. On most short pages the H1 is the small eyebrow.
- **Guest experience playbook and GX show ebook** share one search title and have no description. The mystery shopper report has none either.
- **Pre-register page:** still says the 2026 report is "nearly here", and has the typo "experience. and guest satisfaction.".
- **2026 benchmark:** promotes a webinar on December 9, now past.
- **2026 pulse:** the submit button is blue on blue and the placeholder text is hard to read. Two findings show different figures on phones and desktop (73.9% and 75.5%; 84.7% and 84.5%).

## Different from live on purpose

- Images have descriptive alt text. Phone versions share the desktop alt text, so on the two pulse findings above it quotes the desktop figure.
- The 2025 benchmark findings are static images, not animations (D-17).
- 2027 cards have a Pause button that shows on keyboard focus, and no hover raise.
- The empty gradient strip on the ChatGPT ebook page is dropped.

## Decided

- **PDFs (D-16):** moved from HubSpot to Sanity on 2026-12-26. Backup and list of old and new addresses: `~/Documents/Frontend/sanity-backups/2026-12-26-pdfs/`.
- **Cache clearing:** `reportPage` was added to the Sanity webhook filter on 2026-12-25, so published edits show straight away.
- **Old documents (D-26):** nine empty Landing Pages and General Pages documents at the same addresses were deleted on 2026-12-25. Backup: `~/Documents/Frontend/sanity-backups/2026-12-25-report-empty-documents/`.

## Still to do

- **Before go-live:** send one test through each form, on staging or the live domain. No form has been submitted.
- **Marketing:** supply the right PDFs for the three wrong ones.
- **Sitemap:** not wired for this section.
