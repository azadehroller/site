# General pages

The eleven pages in the **General Pages** section in Sanity (`page`). This section already shows on the site. `/pricing` is built (2026-12-25); the other ten are still to build.

| Page | Crawl ID | In Sanity today | Batch |
|---|---|---|---|
| [/pricing](https://www.roller.software/pricing) | URL-1223 | Published | CO-15 |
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
| Pricing | Heading with "Get started"; logo strip; 4 plans and comparison table; 4 stats; 5 quotes; FAQ (6); closing call to action | None (built) |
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

"None" means the plan reuses existing blocks. Some may still need to be allowed in General Pages.

## Live sections and blocks

R = reuse a block, X = extend a block, N = new block. "Bg" is the live background; blank means none found.

### /company-facts (none; dark)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: eyebrow, H1, text | one-column | R | #033180 |
| 2-8 | Prose: company overview (key/value list), Funding (3 links), Product (2 links), Key features, Partners, acquisitions + Support, Security (status link) | one-column, left aligned, one per section | R (verify list and link support, narrow width) | |

### /support (none; dark). Support route: external help centre links; no on-page form
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: H1 "ROLLER SUPPORT", H2 "We're here for you 24/7", Contact Support, Call Now, image | two-column | R | |
| 2 | 3 stats (99.99%, 95%, 60 seconds) | statsRow | R | #EBF2FE |
| 3 | "How to contact ROLLER support": 3 image tabs (request, phone, self-service) | featureSlider | X (CX-08) | #011840 |
| 4 | "We've got your back, always": quote with logo, image, Contact Support | two-column with quote | R | |
| 5 | "Built for reliability and security": 4 items + badges image | benefitList | R | #F5F8FF |
| 6 | "ROLLER Support FAQ", 7 questions | faq | R | #F5F8FF |
| 7 | "Get more from your venue management system", Get a demo | ctaBand | R | #CEDFFC |

### /professional-services (none; dark)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: eyebrow, H1, text | one-column navyGradient | R | gradient #033180 to #022765 |
| 2 | "Accelerate your success", image, Request more information | two-column | R | |
| 3 | 2 cards: Implementation; Training & Technical -> sub-pages | cardGrid 2 | R | |
| 4 | "Why ROLLER Professional Services?", list, image, button | two-column | R | gradient white to #F6F9FF |
| 5 | "Need something else?", image, Find out more -> `/partner-program` | two-column | R | #EDF4FF |
| 6 | User reviews: eyebrow, heading, text, 6 badges | reviewBadges | R | #EDF4FF |
| 7 | "Answers to all your questions": ROLLER Academy, Help center | cardGrid 2 | R | fade from #EDF4FF |
| 8 | "Grow your business with ROLLER": logo slider with 5 quote slides | testimonialCarouselReference | X (CX-11) | #033180 |

### /demo (`page`, empty; dark)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: H1 "It's showtime", text, illustration, 6/6 | two-column | R | #033180 |
| 2 | 8 video cards (hidden on live) | not built (D-05) | - | |
| 3 | Consensus demo iframe (`play.goconsensus.com/s6aa88137`) | embed: `channelEmbedBlock` (CN-04) unless an existing block can hold it | N (verify) | |

### /pricing (published; light). Buttons go to `/get-started`; no on-page form
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1-2 | Eyebrow "PRICING", H1 "Invest in your business", text, Get started | one-column, centred | R | |
| 3 | Logo strip "3,800+" | logoCarousel | R (check heading text) | |
| 4 | 4 plan cards (Lite, Pro popular, Premium, Enterprise), "Compare plan features" table. Live's currency select is hidden, so it is left out | pricingPlansBlock | R | |
| 5 | 4 stats (1.5x, 50%, 27%, -40%) | statsRow | R | #EBF2FE |
| 6 | "Trusted partner" 5-quote carousel | testimonialCarouselReference loop | R (match global content; not verified) | fade #F5F8FF to #EBF2FE |
| 7 | FAQ, 6 questions | faq | R | |
| 8 | "Run your business from a single platform", Get a demo | ctaBand | R | #CEDFFC |

### /guest-experience (none; dark)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: eyebrow, H1 "The guest experience is everything!" | one-column | X (CX-02) | #011840 |
| 2 | "Delight your guests at every interaction" | one-column | X (CX-02) | #EBF2FE |
| 3 | "The flywheel effect", wheel image | two-column | R | |
| 4 | GX show promo, image, "Watch the show" | two-column | X (CX-05) | #603FF5 |
| 5 | Industry picker, 19 icons and dropdown | featureIndustrySelector | X (CX-12) | #033180 |

### /venue-management-software (none; dark)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: eyebrow, H1, text, Request a demo, dashboard image | two-column | R | |
| 2 | Logo strip | logoCarousel | R | |
| 3 | 6 stacked rows with logo/stat images and buttons | two-column rows (split by background if needed) | R | `Feature stack section background.png` |
| 4 | Industry picker | featureIndustrySelector | X (CX-12) | #033180 + polygon image |
| 5 | "Supporting your business" stats | globalStats | R | #EBF2FE |
| 6 | FAQ, 7 questions | faq | R | #EBF2FE |
| 7 | "Ready to find out more...", Get a demo | ctaBand | R | #CEDFFC |

### /centeredge-software-alternative (none; dark)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: H1 "ROLLER vs CenterEdge", Get started, View mystery shopper report, image | two-column | R | |
| 2 | Logo strip | logoCarousel | R | |
| 3 | Elevate story: quote, 6 review badges, photo, Read the story | two-column with quote and badges | R | #F5F8FF |
| 4 | 4 stacked rows with images and links | two-column rows | R | #CEDFFD (verify option) |
| 5 | "free of hardware constraints": 4 items with links + image | benefitList | R | #F5F8FF |
| 6 | "Transform data into decisions" row | two-column | R | #EBF2FE |
| 7 | "We make the switch stress-free", Talk to us | ctaBand | R | #CEDFFC |

### /the-guest-experience-show (none; no header/footer; canonical has slash)
| # | Live section | Component | Verdict |
|---|---|---|---|
| 1 | Full-page Wistia channel (2l49v3p0cj), no H1 | channelEmbedBlock | N (CN-04, D-06) |

### /waiver-error (none; dark; noindex)
| # | Live section | Component | Verdict |
|---|---|---|---|
| 1 | "Uh-oh, something's not right!" and text (H2, no H1) | one-column | R |

### /cross-site-tracking (none; noindex)

| Order | Live section | Component | Verdict |
|---|---|---|---|
| 1 | No visible content; tag manager snippet; noindex,nofollow; title "test cross site script" | `page` with no sections, header and footer off (CX-16) | Extend |

`/cross-site-tracking` is built like any other page (your later decision; the earlier "retire" proposal is dropped). On live it is a bare document: title "test cross site script", `noindex,nofollow`, a Google Tag Manager snippet (`GTM-523D5KT`), no header, footer or visible content. It is in the sitemap.

## Where to start

`/company-facts`, `/waiver-error` and `/centeredge-software-alternative` need no new blocks, so they can be built first.

## Decisions still open

- **Demo (D-05):** 8 video cards are hidden on live. Suggestion: leave them out.
- **The Guest Experience Show (D-06):** suggestion: add the site header, footer and an H1.
- **Pricing and Demo (D-02):** two unused document types, `pricingPage` and `demoPage`, also exist. Both pages are in General Pages, so those types stay empty.

## Pricing: differences from live

- **Main heading:** live makes the small "PRICING" line the H1. Here "Invest in your business" is the H1.
- **"Implementation services" row:** links to `/professional-services/implementation`, because `/professional-services` is not built yet.
- **Comparison table:** a real table for screen readers. Ticks and help icons are navy on phones, because live's pale blue is hard to see there. On wide screens they keep live's pale blue, which is below the 3:1 contrast guideline.

## Problems on the live pages

- **Professional services:** both "Request more information" buttons lead back to the same page.
- **Waiver error and The Guest Experience Show** have no H1.
- **Links to old addresses:** venue management software and the CenterEdge page link to addresses that redirect. Point them to the final pages when building.
- **Support:** no on-page form; contact goes through external help centre links.
- **Company facts** repeats the "ROLLER partners" H2.
- **Trailing slash:** the canonical address has one on pricing, the CenterEdge page and The Guest Experience Show.
- **HQ accounts link target:** the crawl gives `/features/multi-venue-management`, a later note gives `/features/hq-add-on/`. Check in CO-23.
