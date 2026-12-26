# Event pages

The four trade show pages. They go to the **Events** section in Sanity (`eventPage`). It has no pages yet, and all four are still to build (batch CO-20).

| Page | Crawl ID | Event | Dates and place | In Sanity today |
|---|---|---|---|---|
| [/iaapa-expo-orlando-2026](https://www.roller.software/iaapa-expo-orlando-2026) | URL-1043 | IAAPA Expo 2026 | 17-20 Nov 2026, booth W2201 | None |
| [/iaapa-europe-2026](https://www.roller.software/iaapa-europe-2026) | URL-1042 | IAAPA Expo Europe 2026 | 21-24 Sep 2026, Excel London, booth S#3103 | None |
| [/2026-wwa](https://www.roller.software/2026-wwa) | URL-0014 | WWA 2026 | 7-8 Oct 2026, Paris Resort Las Vegas, booth #218 | None |
| [/iaapaexpo2025](https://www.roller.software/iaapaexpo2025) | URL-1044 | IAAPA Expo 2025 | 18-21 Nov 2025, booth #3047 | None |

All four events are over.

Checked on 2026-12-26: all four pages are still live and none is built. `/iaapaexpo2025` is not in the live sitemap.

**To decide:** rebuild, redirect or drop these four pages.

## Sections on each page

| Page | Sections, in live order |
|---|---|
| Orlando 2026 | 6-photo strip; H1; intro with dates and "Book your demo onsite"; 5 partner cards; 4-day agenda; 4 customer quotes; "Reserve your spot" with form |
| Europe 2026 | Same, with 15 partner logos in place of the cards, and its own agenda and quotes |
| WWA 2026 | Same as Europe, with 6 partner logos and a 2-day agenda |
| IAAPA 2025 | Hero with "Book your demo" to `/get-started`; 4-day key events slider; "Modern tech..." with a second button; 2026 benchmark promo; about IAAPA; 3 customer quotes. No form |

The three 2026 pages use the same HubSpot form (`20a46e0f`) with a thank-you message on the page.

## Live sections and blocks

Background "-" means none found. Grey = #F5F8FF, navy = #011840.

### EV-A: /iaapa-expo-orlando-2026

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | 6-photo strip | CN-08 | new | navy |
| 2 | H1 "ROLLER at IAAPA Expo 2026" | one-column | reuse | navy |
| 3 | Intro, dates, venue, booth W2201, "Book your demo onsite" (jumps to 7) | one-column | reuse | navy |
| 4 | "Come meet our partners": 5 logo cards with text and links | cardsCarousel | extend CX-10 | - |
| 5 | Agenda "Schedule Highlights", 4 days accordion, "Reserve My Seat" | CN-09 | new | - |
| 6 | "Customer highlight" 4 quotes | testimonial | extend CX-11 | white |
| 7 | H2 "Reserve your spot..." | one-column | extend CX-03 | #0960F6 |
| 8 | HubSpot form 20a46e0f, inline thank-you | one-column form (merge with 7) | reuse + CX-02 | #0960F6 |

### EV-A differences

| Page | Differences from Orlando |
|---|---|
| /iaapa-europe-2026 | H1 "ROLLER at IAAPA Expo Europe 2026"; dates 21-24 Sep, Exel London, booth S#3103; section 4 is "MEET ROLLER'S PARTNERS AT THE EVENT" 15-logo set (`logoCarousel`), navy; agenda 4 days; own 4 quotes |
| /2026-wwa | H1 "ROLLER at WWA 2026"; 7-8 Oct, Paris Resort Las Vegas, booth #218; 6-logo partner set, navy; agenda 2 days; own 4 quotes |

### /iaapaexpo2025 (EV-B)

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | H1 "Meet your future platform...", text, "Book your demo" to /get-started/, image | two-column hero | reuse | #033180 |
| 2 | "IAAPA Expo Key Events", booth #3047, 4-day slider | CN-09 slider variant | new | grey |
| 3-4 | "Modern tech..." + second demo button | one-column | reuse | - |
| 5 | 2026 Benchmark announcement | one-column | reuse | #EBF2FE |
| 6 | "About IAAPA Expo" + logo | one-column image | reuse | - |
| 7 | Testimonial carousel, 3 quotes | testimonial | reuse | #EBF2FE to grey gradient |

## What has to be built first

- A site route, query and cache clearing for `eventPage`. Until then, pages in the Events section do not show on the site.
- `photoStripBlock` (CN-08) and `eventAgendaBlock` (CN-09), the agenda as an accordion or a slider.
- Partner logo cards (CX-10), the customer quote slider (CX-11), and a button that jumps to the form (CX-03).
- More blocks allowed in Events. It now accepts only the Columns, two-column and Global Stats blocks and a divider.

## Problems on the live pages

- **Past events still take bookings.** Ask Marketing whether to show an "ended" message, and whether `/iaapaexpo2025` can redirect instead (D-20). The plan is to build all four as they are.
- **"Read the full story" links are empty** on the Orlando and Europe pages, and one of four on WWA.
- **Europe dates disagree:** the page shows both "21-24" and "22-24 September".

- **Missing headings:** three event pages have empty headings.

## Two more event pages

`/events/iaapaexpo2024` and `/events/iaapafecsummit2025` have two-part addresses. Their sections are still to be analysed. Both were live on 2026-12-26 and neither is built.
