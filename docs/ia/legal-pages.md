# Legal pages

The twelve legal pages from [company-pages.md](company-pages.md). All twelve are built and published in the **Legals** section in Sanity (`legalPage`), copied from the live site on 2026-12-25.

| Page | Crawl ID | Words | Date shown on live | What the body holds |
|---|---|---|---|---|
| [/advanced-channel-management-supplemental-terms](https://www.roller.software/advanced-channel-management-supplemental-terms) | URL-0018 | 3,388 | Version 1.0. Effective 1st October 2026 | Nested clauses |
| [/api-terms-of-service](https://www.roller.software/api-terms-of-service) | URL-0020 | 2,185 | None | Headings and paragraphs |
| [/capital-terms-of-service](https://www.roller.software/capital-terms-of-service) | URL-0959 | 5,191 | April 29, 2026 | Paragraphs with typed numbers |
| [/dpa](https://www.roller.software/dpa) | URL-0992 | 5,434 | June 14, 2024 | Nested lists, 2 annexes, tables |
| [/instant-cashout-terms-of-service](https://www.roller.software/instant-cashout-terms-of-service) | URL-1079 | 1,684 | September 1, 2026 | Nested clauses |
| [/job-applicant-privacy-policy](https://www.roller.software/job-applicant-privacy-policy) | URL-1137 | 3,066 | June 14, 2024 | Bullets and tables |
| [/master-terms](https://www.roller.software/master-terms) | URL-1139 | 10,506 | June 14, 2024 | Nested clauses, 1 table, "Legal Information" links on the left |
| [/privacy-policy](https://www.roller.software/privacy-policy) | URL-1224 | 3,587 | June 14, 2024 | Mostly tables |
| [/roller-connect-salesforce-terms](https://www.roller.software/roller-connect-salesforce-terms) | URL-1245 | 3,319 | Version 1.0. Effective 18 August 2026 | Nested clauses |
| [/roller-reseller-terms-of-use](https://www.roller.software/roller-reseller-terms-of-use) | URL-1247 | 1,248 | Version 1.0. Effective 1st October 2026 | Nested clauses, 1 table |
| [/rpp-terms](https://www.roller.software/rpp-terms) | URL-1248 | 3,037 | June 14, 2024 | Indented paragraphs with typed numbers |
| [/sample-privacy-policy](https://www.roller.software/sample-privacy-policy) | URL-1249 | 3,626 | Blank "Last Update" line | Tables, highlighted placeholders |

`/cross-site-tracking` has no legal text. It is in General Pages: see [general-pages.md](general-pages.md).

## How each page is built

1. **Title:** the one-column block, with the page's H1.
2. **Text:** the Legal Text block (`legalTextBlock`), new on 2026-12-25. It holds headings, paragraphs, lists and tables. The left-hand links are an option used only on `/master-terms`; they are hidden on phones, as on live.

Clause numbers are typed in the text, as on live, so adding a clause does not renumber the others. The exception is `/dpa`, whose letters and roman numerals are automatic.

Tables are edited as HTML in the Studio. The site rebuilds each table from a short list of allowed tags, so scripts and styling pasted into a table are dropped.

## Checked against live

Every page was compared with the live page on 2026-12-25: the words, bold and underlined text, links, table shapes, list markers, H1, page title and description all match, apart from the changes below. No page scrolls sideways on desktop or phone.

## What differs from live, on purpose

- **Links that redirected** now go straight to the final page: `/terms-of-service` to `/master-terms`, `/paymenttos` to `/rpp-terms`, `/reseller-terms-and-conditions` to `/roller-reseller-terms-of-use`, and `/sub-processors` to the trust site.
- **API terms, "contact us":** the live link ends at a help article that returns 404, so it now opens `https://mysupport.roller.software`.
- **API terms, docs link:** tracking parameters were removed.
- **DPA, ICO link:** a stray ")" at the end of the address was removed.
- **Date lines and sentences marked as headings** are now bold paragraphs. The wording is unchanged.
- **Text size and alignment** are the same on every page; live varies.

## For the legal owner to check

- **DPA numbering:** the text refers to "Sections 3 - 7" and "Section 4(a)", but live shows bullets instead of numbers at the top level. Copied as live.
- **DPA description:** the live search description has a typo, "ywe". Copied as live.
- **Capital terms:** live has no search description, so ours has none.
- **Sample privacy policy:** search engines can index it, as on live (D-14).

## Still to do

- **Before cache clearing works:** add `legalPage` to the webhook filter in the Sanity project settings. Until then, an edit to a legal page can take a while to show.
- **`/security`:** `/master-terms` links to it, but that page is not built yet.
