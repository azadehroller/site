# General pages

The eleven pages from [company-pages.md](company-pages.md) that go to the **General Pages** section in Sanity (`page`). This section already shows on the site. All eleven pages are still to build.

| Page | Crawl ID | In Sanity today | Batch |
|---|---|---|---|
| [/pricing](https://www.roller.software/pricing) | URL-1223 | None | CO-15 |
| [/demo](https://www.roller.software/demo) | URL-0991 | Empty document | CO-16 |
| [/support](https://www.roller.software/support) | URL-1257 | None | CO-14 |
| [/professional-services](https://www.roller.software/professional-services) | URL-1238 | None | CO-14 |
| [/guest-experience](https://www.roller.software/guest-experience) | URL-1037 | None | CO-14 |
| [/venue-management-software](https://www.roller.software/venue-management-software) | URL-1261 | None | CO-14 |
| [/centeredge-software-alternative](https://www.roller.software/centeredge-software-alternative) | URL-0960 | None | CO-02 |
| [/the-guest-experience-show](https://www.roller.software/the-guest-experience-show) | URL-1259 | None | CO-16 |
| [/company-facts](https://www.roller.software/company-facts) | URL-0964 | None | CO-02 |
| [/waiver-error](https://www.roller.software/waiver-error) | URL-1263 | None | CO-02 |
| [/cross-site-tracking](https://www.roller.software/cross-site-tracking) | URL-0982 | None | CO-05 |

## Sections on each page

| Page | Sections, in live order | New work needed |
|---|---|---|
| Pricing | Heading with "Get started"; logo strip; currency picker, 4 plans and comparison table; 4 stats; 5 quotes; FAQ (6); closing call to action | `pricingPlansBlock` (CN-03) |
| Demo | Hero "It's showtime"; interactive demo | Embed block (CN-04) |
| Support | Hero with contact buttons; 3 stats; 3 contact tabs; quote; reliability list; FAQ (7); closing call to action | Navy tabs (CX-08) |
| Professional services | Hero; "Accelerate your success"; 2 service cards; why ROLLER; partner link; review badges; 2 help cards; quote slider | Quote slider (CX-11) |
| Guest experience | Hero; "Delight your guests"; flywheel; GX show promo; industry picker | Backgrounds (CX-02, CX-05), picker style (CX-12) |
| Venue management software | Hero; logo strip; 6 image and text rows; industry picker; stats; FAQ (7); closing call to action | Picker style (CX-12) |
| CenterEdge alternative | Hero; logo strip; customer story; 4 image and text rows; hardware list; data row; closing call to action | None |
| The Guest Experience Show | Full-page Wistia channel, with no header, footer or H1 | Embed block (CN-04) |
| Company facts | Hero; 7 text sections | None |
| Waiver error | One message; hidden from search engines | None |
| Cross-site tracking | Blank page with a Google Tag Manager snippet; hidden from search engines | Page without header and footer (CX-16), tag snippet |

"None" means the plan reuses existing blocks. Some may still need to be allowed in General Pages. Block mapping is in [company-pages.md](company-pages.md) section 13.

## Where to start

`/company-facts`, `/waiver-error` and `/centeredge-software-alternative` need no new blocks, so they can be built first.

## Decisions still open

- **Demo (D-05):** 8 video cards are hidden on live. Suggestion: leave them out.
- **The Guest Experience Show (D-06):** suggestion: add the site header, footer and an H1.
- **Pricing (D-04):** no price figures were found on live. Confirm the plans show none.
- **Pricing and Demo (D-02):** two unused document types, `pricingPage` and `demoPage`, also exist. You placed both pages in General Pages, so those types stay empty.

## Problems on the live pages

- **Professional services:** both "Request more information" buttons lead back to the same page.
- **Waiver error and The Guest Experience Show** have no H1.
- **Links to old addresses:** venue management software and the CenterEdge page link to addresses that redirect. Point them to the final pages when building.
