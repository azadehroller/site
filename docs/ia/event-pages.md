# Event pages

The four trade show pages from [company-pages.md](company-pages.md). They go to the **Events** section in Sanity (`eventPage`). It has no pages yet, and all four are still to build (batch CO-20).

| Page | Crawl ID | Event | Dates and place | In Sanity today |
|---|---|---|---|---|
| [/iaapa-expo-orlando-2026](https://www.roller.software/iaapa-expo-orlando-2026) | URL-1043 | IAAPA Expo 2026 | 17-20 Nov 2026, booth W2201 | None |
| [/iaapa-europe-2026](https://www.roller.software/iaapa-europe-2026) | URL-1042 | IAAPA Expo Europe 2026 | 21-24 Sep 2026, Excel London, booth S#3103 | None |
| [/2026-wwa](https://www.roller.software/2026-wwa) | URL-0014 | WWA 2026 | 7-8 Oct 2026, Paris Resort Las Vegas, booth #218 | None |
| [/iaapaexpo2025](https://www.roller.software/iaapaexpo2025) | URL-1044 | IAAPA Expo 2025 | 18-21 Nov 2025, booth #3047 | None |

All four events are over.

## Sections on each page

| Page | Sections, in live order |
|---|---|
| Orlando 2026 | 6-photo strip; H1; intro with dates and "Book your demo onsite"; 5 partner cards; 4-day agenda; 4 customer quotes; "Reserve your spot" with form |
| Europe 2026 | Same, with 15 partner logos in place of the cards, and its own agenda and quotes |
| WWA 2026 | Same as Europe, with 6 partner logos and a 2-day agenda |
| IAAPA 2025 | Hero with "Book your demo" to `/get-started`; 4-day key events slider; "Modern tech..." with a second button; 2026 benchmark promo; about IAAPA; 3 customer quotes. No form |

The three 2026 pages use the same HubSpot form (`20a46e0f`) with a thank-you message on the page. Block mapping is in [company-pages.md](company-pages.md) section 13.

## What has to be built first

- A site route, query and cache clearing for `eventPage`. Until then, pages in the Events section do not show on the site.
- `photoStripBlock` (CN-08) and `eventAgendaBlock` (CN-09), the agenda as an accordion or a slider.
- Partner logo cards (CX-10), the customer quote slider (CX-11), and a button that jumps to the form (CX-03).
- More blocks allowed in Events. It now accepts only the Columns, two-column and Global Stats blocks and a divider.

## Problems on the live pages

- **Past events still take bookings.** Ask Marketing whether to show an "ended" message, and whether `/iaapaexpo2025` can redirect instead (D-20). The plan is to build all four as they are.
- **"Read the full story" links are empty** on the Orlando and Europe pages, and one of four on WWA.
- **Europe dates disagree:** the page shows both "21-24" and "22-24 September".

## Related, not listed above

- `/events/iaapaexpo2024` and `/events/iaapafecsummit2025` are also event pages, but they have two-part addresses and are not analysed yet.
- Webinars have their own section: see [webinar-pages.md](webinar-pages.md).
