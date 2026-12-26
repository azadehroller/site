# Blog inline styles

Styles that editors put on single tags in HubSpot blog posts, and how each post compares with the live site (2026-12-26).

**Result:** all 760 posts are checked, in 76 batches of 10. 676 posts have inline styles in HubSpot, and in 595 of them those styles change how the post looks. At desktop width those styles look the same on the new site; the three posts with a note are explained in the table.

## How a post was checked

1. Every `style` attribute in the live post was read, and the ones that take effect were saved with the post in Sanity.
2. The live post and the new post were opened in a browser at 1440px.
3. Wherever an inline style changes the live post, the text (size, weight, colour, alignment, line height, font, spacing, background), images, tables, table cells and videos were compared with the new post.
4. The next batch started only when all 10 posts matched.

Every post was then compared again at 390px (phone).

## How styles are kept

| Style on | Kept in Sanity as |
|---|---|
| Some words | "Text style" on those words |
| A whole paragraph, heading or list item | "Paragraph style" on its text |
| A table, a cell, an image, a caption, a video or a button | "Kept style" field on that block or cell |

Clear the style in the Studio to give that text the normal blog look.

## Not kept

These have no effect on the live site, or belong to HubSpot and not to the post.

| Style in HubSpot | Why |
|---|---|
| Values such as `var(--p)` or `var(--blue)` | The live site does not define them, so they do nothing |
| `border`, `display`, `height` and `overflow` on a whole table | The live theme overrides them |
| `min-width`, `max-height`, `position` and similar on video and slider wrappers | Parts of HubSpot's player and slider; the new site has its own |
| Styles on HubSpot button pictures | They are real buttons on the new site |

## Differences on phones

| Difference | Where | Why |
|---|---|---|
| Wide tables scroll sideways | 17 posts | The live site squeezes the columns |
| Lines in some large headings (H1 on live) are about 5px closer | 29 posts | From the live theme, not from an editor's style |
| One heading is 32px, live shows 28px | `2026-attractions-industry-benchmark-report-key-stats-roller`, `what-is-an-ai-business-assistant-a-guide-for-attractions-roller` | The live theme shrinks its base text size on phones |

## Posts

"Inline styles in HubSpot" lists each property with the number of tags that have it.

### Batch 1

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [area-51-expands-with-roller](https://www.roller.software/blog/area-51-expands-with-roller) | color (15), border (15), width (14), font-weight (11), margin (9), line-height (9), border-width (9), height (5), text-align (4), vertical-align (3), font-size (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), background-color (1) | font-weight, text-align, line-height, font-size, table size and position | Same as live |
| [10-free-ways-to-improve-your-guest-experience](https://www.roller.software/blog/10-free-ways-to-improve-your-guest-experience) | color (6), font-size (5), font-weight (2) | color | Same as live |
| [10-package-ideas-that-will-increase-spend-per-head](https://www.roller.software/blog/10-package-ideas-that-will-increase-spend-per-head) | font-weight (27), color (1), font-family (1), font-size (1), background-color (1) | font-weight | Same as live |
| [10-ways-to-build-a-guest-service-culture](https://www.roller.software/blog/10-ways-to-build-a-guest-service-culture) | font-size (19) | None | Same as live |
| [10-ways-to-drive-more-visitors-to-your-water-park](https://www.roller.software/blog/10-ways-to-drive-more-visitors-to-your-water-park) | font-weight (5), color (1), font-family (1), font-size (1), background-color (1) | font-weight, font-family | Same as live |
| [10-ways-to-run-a-more-profitable-fec](https://www.roller.software/blog/10-ways-to-run-a-more-profitable-fec) | font-size (16), font-weight (2) | None | Same as live |
| [2022-covid-lessons-for-venues-learned-from-previous-waves](https://www.roller.software/blog/2022-covid-lessons-for-venues-learned-from-previous-waves) | None | None | Same as live |
| [2023-funding-round](https://www.roller.software/blog/2023-funding-round) | height (1), max-width (1), width (1) | None | Same as live |
| [2023-tourism-trends](https://www.roller.software/blog/2023-tourism-trends) | font-weight (1) | font-weight | Same as live |
| [2025-funding-round](https://www.roller.software/blog/2025-funding-round) | height (1), max-width (1), width (1) | None | Same as live |

### Batch 2

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [2025-pulse-report-guest-experience](https://www.roller.software/blog/2025-pulse-report-guest-experience) | font-weight (8) | font-weight | Same as live |
| [2025-pulse-report-operators-webinar](https://www.roller.software/blog/2025-pulse-report-operators-webinar) | position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1), color (1), text-decoration (1) | None | Same as live |
| [2025-skating-rink-trends](https://www.roller.software/blog/2025-skating-rink-trends) | font-weight (3), font-size (2) | font-weight | Same as live |
| [2026-attractions-industry-benchmark-report-key-stats-roller](https://www.roller.software/blog/2026-attractions-industry-benchmark-report-key-stats-roller) | font-weight (14), font-size (2), letter-spacing (2) | font-weight, font-size, letter-spacing | Same as live |
| [2026-benchmark-report](https://www.roller.software/blog/2026-benchmark-report) | font-weight (1), font-size (1), color (1) | font-weight | Same as live |
| [2026-best-places-to-work-awards](https://www.roller.software/blog/2026-best-places-to-work-awards) | font-weight (1) | font-weight | Same as live |
| [2026-pulse-report-ai-insights](https://www.roller.software/blog/2026-pulse-report-ai-insights) | color (3), white-space-collapse (1), font-weight (1) | color | Same as live |
| [2026-pulse-report-guest-pain-points](https://www.roller.software/blog/2026-pulse-report-guest-pain-points) | color (2), white-space-collapse (1), font-weight (1) | color | Same as live |
| [2026-pulse-report-key-takeaways](https://www.roller.software/blog/2026-pulse-report-key-takeaways) | font-weight (1), color (1) | color | Same as live |
| [2026-pulse-report-loyalty-insights](https://www.roller.software/blog/2026-pulse-report-loyalty-insights) | color (3), white-space-collapse (1), font-weight (1) | color | Same as live |

### Batch 3

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [4-marketing-mustdos](https://www.roller.software/blog/4-marketing-mustdos) | font-weight (14), font-size (14), color (7), text-align (1) | color, text-align | Same as live |
| [4-reasons-online-registrations](https://www.roller.software/blog/4-reasons-online-registrations) | font-size (14), color (7), text-align (1) | color, text-align | Same as live |
| [4-ways-to-transform-your-trampoline-park-with-all-in-one-software](https://www.roller.software/blog/4-ways-to-transform-your-trampoline-park-with-all-in-one-software) | font-size (23), line-height (21), color (8), background-color (4), text-align (3), font-weight (1) | font-size, color, line-height, font-weight, text-align, background-color | Same as live |
| [4-ways-you-can-improve-your-guests-online-checkout-experience](https://www.roller.software/blog/4-ways-you-can-improve-your-guests-online-checkout-experience) | font-size (32), font-family (31), line-height (11), background-color (7), color (6) | font-family, font-size, line-height | Same as live |
| [5-attractions-trends-staying-put-in-2022](https://www.roller.software/blog/5-attractions-trends-staying-put-in-2022) | None | None | Same as live |
| [5-dos-and-donts-for-growing-awareness-of-your-brand-with-seo](https://www.roller.software/blog/5-dos-and-donts-for-growing-awareness-of-your-brand-with-seo) | font-size (11) | None | Same as live |
| [5-features-to-maximize-using-gift-voucher-management-systems](https://www.roller.software/blog/5-features-to-maximize-using-gift-voucher-management-systems) | font-weight (1) | font-weight | Same as live |
| [5-friction-points-amusement-park-guests-experience-when-buying-tickets-online](https://www.roller.software/blog/5-friction-points-amusement-park-guests-experience-when-buying-tickets-online) | font-size (5), background-color (4) | None | Same as live |
| [5-halloween-event-ideas-to-generate-revenue](https://www.roller.software/blog/5-halloween-event-ideas-to-generate-revenue) | font-weight (5), font-size (2), background-color (2), color (2), font-family (1) | font-weight, font-family | Same as live |
| [5-key-online-checkout-insights-2026-benchmark-report](https://www.roller.software/blog/5-key-online-checkout-insights-2026-benchmark-report) | None | None | Same as live |

### Batch 4

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [5-refer-a-friend-campaign-ideas-that-will-help-you-increase-revenue](https://www.roller.software/blog/5-refer-a-friend-campaign-ideas-that-will-help-you-increase-revenue) | font-weight (14), width (2), border-width (2), border (2), color (1), font-family (1), font-size (1), background-color (1) | font-weight, font-family | Same as live |
| [5-signs-your-business-is-in-need-of-a-software-upgrade](https://www.roller.software/blog/5-signs-your-business-is-in-need-of-a-software-upgrade) | font-size (16), font-weight (2) | font-size, line-height, font-weight | Same as live |
| [5-steps-effectively-roll-new-tech-business](https://www.roller.software/blog/5-steps-effectively-roll-new-tech-business) | font-size (16), color (8), text-align (1) | color, text-align | Same as live |
| [5-steps-to-innovating-new-wow-moments](https://www.roller.software/blog/5-steps-to-innovating-new-wow-moments) | font-size (22), font-weight (1) | None | Same as live |
| [5-tips-for-successful-software-implementation-in-leisure-venues](https://www.roller.software/blog/5-tips-for-successful-software-implementation-in-leisure-venues) | font-size (29), line-height (27), color (11), background-color (3), text-align (2) | None | Same as live |
| [5-tips-improve-web-presence-2](https://www.roller.software/blog/5-tips-improve-web-presence-2) | font-size (14), color (7), background-color (3), text-align (1) | color, text-align | Same as live |
| [5-ways-improve-online-ticketing-process](https://www.roller.software/blog/5-ways-improve-online-ticketing-process) | font-size (26), font-style (1), font-weight (1) | font-size, line-height, letter-spacing, font-style, font-weight | Same as live |
| [5-ways-to-build-trust-with-automated-campaigns](https://www.roller.software/blog/5-ways-to-build-trust-with-automated-campaigns) | font-weight (14), position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | font-weight | Same as live |
| [6-key-insights-from-the-2025-attractions-industry-benchmark-report](https://www.roller.software/blog/6-key-insights-from-the-2025-attractions-industry-benchmark-report) | font-weight (9), text-align (6), position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | font-weight, text-align | Same as live |
| [6-key-takeaways-from-the-2027-attractions-industry-benchmark-report](https://www.roller.software/blog/6-key-takeaways-from-the-2027-attractions-industry-benchmark-report) | font-weight (28) | font-weight | Same as live |

### Batch 5

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [6-ways-to-improve-the-trampoline-park-guest-experience-with-technology](https://www.roller.software/blog/6-ways-to-improve-the-trampoline-park-guest-experience-with-technology) | font-weight (2), color (1), text-decoration (1), width (1), border-width (1), border (1), font-size (1) | color, font-weight | Same as live |
| [7-mistakes-to-avoid-when-responding-to-social-media-complaints](https://www.roller.software/blog/7-mistakes-to-avoid-when-responding-to-social-media-complaints) | font-size (4), color (1) | color | Same as live |
| [7-mistakes-you-might-be-making-when-measuring-guest-experience](https://www.roller.software/blog/7-mistakes-you-might-be-making-when-measuring-guest-experience) | background-color (7), font-size (7) | None | Same as live |
| [9-tips-for-using-social-media-for-customer-acquisition](https://www.roller.software/blog/9-tips-for-using-social-media-for-customer-acquisition) | None | None | Same as live |
| [a-beginners-guide-to-amusement-park-management-solutions](https://www.roller.software/blog/a-beginners-guide-to-amusement-park-management-solutions) | width (1), border-width (1), border (1) | None | Same as live |
| [a-guide-to-pre-booking-for-attraction-venues](https://www.roller.software/blog/a-guide-to-pre-booking-for-attraction-venues) | font-weight (21) | font-weight | Same as live |
| [a-guide-to-resource-management-for-attraction-venues](https://www.roller.software/blog/a-guide-to-resource-management-for-attraction-venues) | background-color (2), color (2), font-size (2), font-weight (1) | font-weight | Same as live |
| [a-special-announcement-celebrating-2000-customers](https://www.roller.software/blog/a-special-announcement-celebrating-2000-customers) | font-weight (2), position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | font-weight | Same as live |
| [aalara-2025-recap](https://www.roller.software/blog/aalara-2025-recap) | font-weight (1) | font-weight | Same as live |
| [aalara-2026-recap](https://www.roller.software/blog/aalara-2026-recap) | white-space-collapse (3), width (3), height (3) | None | Same as live |

### Batch 6

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [aalara23](https://www.roller.software/blog/aalara23) | font-weight (10), height (2), max-width (2), width (2) | font-weight | Same as live |
| [acute-cost-of-no-shows](https://www.roller.software/blog/acute-cost-of-no-shows) | None | None | Same as live |
| [adapting-to-trends-for-long-term-success](https://www.roller.software/blog/adapting-to-trends-for-long-term-success) | font-weight (10), color (1), font-family (1), font-size (1), background-color (1) | font-weight, font-family | Same as live |
| [add-attractions](https://www.roller.software/blog/add-attractions) | font-weight (5) | font-weight | Same as live |
| [adventure-world-oberhausen](https://www.roller.software/blog/adventure-world-oberhausen) | line-height (22), color (15), border (12), width (11), margin (9), border-width (6), height (5), text-align (4), vertical-align (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), background-color (1) | text-align, line-height, table size and position | Same as live |
| [adyen-online-payment-enhancements](https://www.roller.software/blog/adyen-online-payment-enhancements) | background-color (7), font-family (6), font-size (5), font-weight (4), color (3), margin (3), width (3), line-height (1), text-align (1), height (1), max-width (1), display (1), float (1) | font-family, text-align, background-color, margin, font-size, font-weight, line-height, image size and position | Same as live |
| [afr-finalist-with-mandy-gooch-smith](https://www.roller.software/blog/afr-finalist-with-mandy-gooch-smith) | None | None | Same as live |
| [aip-2026-recap](https://www.roller.software/blog/aip-2026-recap) | white-space-collapse (3), width (3), height (3) | None | Same as live |
| [aip-awards-2025-recap](https://www.roller.software/blog/aip-awards-2025-recap) | font-weight (1) | font-weight | Same as live |
| [airborne-trampoline-park](https://www.roller.software/blog/airborne-trampoline-park) | width (5), text-align (4), padding (3), font-weight (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), table-layout (1), border (1) | font-weight, text-align, cell padding | Same as live |

### Batch 7

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [airhop-selects-roller-to-deliver-on-guest-experience-vision](https://www.roller.software/blog/airhop-selects-roller-to-deliver-on-guest-experience-vision) | font-size (29), color (4), background-color (1) | font-size | Same as live |
| [amaze-world](https://www.roller.software/blog/amaze-world) | width (3), border-width (3), border (3), font-size (2), font-weight (1) | font-size, line-height, letter-spacing, font-weight | Same as live |
| [american-dream-scales-roller-api](https://www.roller.software/blog/american-dream-scales-roller-api) | width (8), font-weight (5), border (4), text-align (4), padding (3), border-width (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), table-layout (1), background-color (1), color (1), font-family (1), font-size (1) | font-weight, text-align, font-family, cell padding | Same as live |
| [amusement-360-2024-recap](https://www.roller.software/blog/amusement-360-2024-recap) | width (2), height (2), max-width (2), text-align (2), font-weight (2), font-size (1), color (1) | text-align, font-weight | Same as live |
| [amusement-360-2025-recap](https://www.roller.software/blog/amusement-360-2025-recap) | font-weight (2), font-size (1) | font-weight | Same as live |
| [amusement-360-april-2026-recap](https://www.roller.software/blog/amusement-360-april-2026-recap) | white-space-collapse (2), width (2), height (2), text-align (2) | text-align | Same as live |
| [amusement-360-september-2025-recap](https://www.roller.software/blog/amusement-360-september-2025-recap) | letter-spacing (4) | None | Same as live |
| [amusement-expo-2025-cheers-connections-and-a-whole-lot-of-industry-love](https://www.roller.software/blog/amusement-expo-2025-cheers-connections-and-a-whole-lot-of-industry-love) | font-weight (1) | font-weight | Same as live |
| [amusement-expo-2026-recap](https://www.roller.software/blog/amusement-expo-2026-recap) | None | None | Same as live |
| [amusement-expo-international](https://www.roller.software/blog/amusement-expo-international) | font-weight (4), height (2), max-width (2), width (2) | font-weight | Same as live |

### Batch 8

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [amusement-park-management-software](https://www.roller.software/blog/amusement-park-management-software) | font-weight (18), width (6), margin-left (5), margin-right (5), display (5) | font-weight | Same as live |
| [amusement-park-safety-checklist-for-operators](https://www.roller.software/blog/amusement-park-safety-checklist-for-operators) | font-size (2), background-color (1), color (1), font-weight (1) | None | Same as live |
| [analytics](https://www.roller.software/blog/analytics) | font-weight (4), font-size (3), color (3), width (3), height (3), max-width (3), margin-left (2), margin-right (2), display (2) | font-weight | Same as live |
| [april-2021-product-updates](https://www.roller.software/blog/april-2021-product-updates) | font-size (2), font-weight (2), position (1), overflow (1), width (1), height (1), padding (1), min-width (1), display (1), margin (1), max-width (1) | font-size, font-weight, line-height | Same as live |
| [april-2022-product-updates](https://www.roller.software/blog/april-2022-product-updates) | font-weight (10), font-size (7), position (1), overflow (1), width (1), height (1), padding (1), min-width (1), display (1), margin (1), max-width (1), max-height (1) | font-weight | Same as live |
| [aquarium-software-guide](https://www.roller.software/blog/aquarium-software-guide) | color (22), vertical-align (12), border (12), height (6), width (3), text-align (2), border-style (1), border-collapse (1), font-weight (1) | color, text-align, font-weight, cell border | Same as live |
| [are-you-addressing-these-friction-points-in-your-guest-experience](https://www.roller.software/blog/are-you-addressing-these-friction-points-in-your-guest-experience) | font-size (26), color (18), font-weight (1) | color | Same as live |
| [are-you-getting-better-all-the-time](https://www.roller.software/blog/are-you-getting-better-all-the-time) | text-align (9), color (5), text-decoration (4), font-size (2) | text-align, color, text-decoration | Same as live |
| [are-you-leveraging-technology-to-increase-season-pass-sales](https://www.roller.software/blog/are-you-leveraging-technology-to-increase-season-pass-sales) | color (3), text-decoration (3) | color | Same as live |
| [are-your-water-parks-staff-limitations-holding-you-back](https://www.roller.software/blog/are-your-water-parks-staff-limitations-holding-you-back) | None | None | Same as live |

### Batch 9

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [area-51-partners](https://www.roller.software/blog/area-51-partners) | color (4), width (2), border-width (2), border (2), font-weight (1), font-size (1) | font-size, font-weight, color | Same as live |
| [art-play-café-used-roller-capital](https://www.roller.software/blog/art-play-café-used-roller-capital) | width (4), border-width (4), border (4) | None | Same as live |
| [atp-florida](https://www.roller.software/blog/atp-florida) | font-size (7), color (1), text-align (1) | font-size, line-height, letter-spacing | Same as live |
| [attract-tourists](https://www.roller.software/blog/attract-tourists) | font-weight (3) | font-weight | Same as live |
| [attractions-toolkit-how-otas-can-grow-your-bookings](https://www.roller.software/blog/attractions-toolkit-how-otas-can-grow-your-bookings) | font-weight (3), position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1), color (1) | color, font-weight | Same as live |
| [attractions-toolkit-how-to-build-a-smarter-stronger-team](https://www.roller.software/blog/attractions-toolkit-how-to-build-a-smarter-stronger-team) | width (15), border-width (14), border (14), font-weight (4), position (1), overflow (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | font-weight | Same as live |
| [attractions-toolkit-how-to-grow-your-revenue-with-smart-access-control](https://www.roller.software/blog/attractions-toolkit-how-to-grow-your-revenue-with-smart-access-control) | font-weight (3), position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | font-weight | Same as live |
| [attractions-toolkit-magic-metrics-every-attraction-venue-should-know](https://www.roller.software/blog/attractions-toolkit-magic-metrics-every-attraction-venue-should-know) | position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | None | Same as live |
| [attractions-toolkit-marketing-campaigns-to-maximize-holiday-traffic](https://www.roller.software/blog/attractions-toolkit-marketing-campaigns-to-maximize-holiday-traffic) | font-weight (4), position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | font-weight | Same as live |
| [augmented-reality-at-your-venue](https://www.roller.software/blog/augmented-reality-at-your-venue) | font-weight (18), font-size (4), background-color (2), color (2) | font-size, font-weight | Same as live |

### Batch 10

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [august-2021-product-updates](https://www.roller.software/blog/august-2021-product-updates) | font-size (4), background-color (3), font-family (3), font-weight (3), position (1), overflow (1), width (1), height (1), padding (1), min-width (1), display (1), margin (1), max-width (1), max-height (1) | font-weight, font-family | Same as live |
| [august-2023-hackathon](https://www.roller.software/blog/august-2023-hackathon) | height (3), max-width (3), width (3) | None | Same as live |
| [august-2023-product-updates](https://www.roller.software/blog/august-2023-product-updates) | width (9), height (9), max-width (9), display (5), margin-left (4), margin-right (4), font-weight (2), position (1), overflow (1), padding (1), min-width (1), margin (1) | font-weight, image size and position | Same as live |
| [august-product-update-video](https://www.roller.software/blog/august-product-update-video) | font-family (2), font-size (1), line-height (1), color (1), position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1), max-height (1) | color, font-family | Same as live |
| [australian-software-company-expands-offices-usa](https://www.roller.software/blog/australian-software-company-expands-offices-usa) | font-size (9), color (4) | color | Same as live |
| [avoid-these-3-pre-opening-mistakes](https://www.roller.software/blog/avoid-these-3-pre-opening-mistakes) | font-weight (18) | font-weight | Same as live |
| [aws-partner-network](https://www.roller.software/blog/aws-partner-network) | None | None | Same as live |
| [aws-upgrades-may-2020](https://www.roller.software/blog/aws-upgrades-may-2020) | width (5), font-size (4), height (4), background-color (3), line-height (2), color (2), font-family (2), display (2), border-width (2), border-style (2), padding (2), border-collapse (1), table-layout (1), margin-left (1), margin-right (1), border (1), vertical-align (1), margin (1), font-weight (1) | font-family, font-size, line-height, background-color, font-weight, color, cell border, cell padding, cell background, cell vertical-align, table size and position | Same as live |
| [axe-throwing-business](https://www.roller.software/blog/axe-throwing-business) | border (15), color (3), font-size (2), border-collapse (1), table-layout (1), margin-left (1), margin-right (1), font-weight (1) | color, font-size, cell border | Same as live |
| [axe-throwing-customer-experience-tips](https://www.roller.software/blog/axe-throwing-customer-experience-tips) | color (2), font-weight (1) | color, font-weight | Same as live |

### Batch 11

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [axe-throwing-franchise](https://www.roller.software/blog/axe-throwing-franchise) | font-size (84), border (39), text-align (3), color (3), border-collapse (2), table-layout (2), margin-left (2), margin-right (2), letter-spacing (2), font-weight (1) | font-size, text-align, color, line-height, cell border | Same as live |
| [axe-throwing-software-buyers-guide](https://www.roller.software/blog/axe-throwing-software-buyers-guide) | vertical-align (24), border (24), color (20), height (6), text-align (4), border-style (1), border-collapse (1), font-weight (1) | color, text-align, font-weight, cell border | Same as live |
| [be-where-your-guests-are-on-the-go](https://www.roller.software/blog/be-where-your-guests-are-on-the-go) | width (3), float (2), margin-left (1), margin-right (1), display (1) | image size and position | Same as live |
| [behind-the-scenes-with-becky-gavranich-iteration-manager](https://www.roller.software/blog/behind-the-scenes-with-becky-gavranich-iteration-manager) | font-weight (1) | None | Same as live |
| [behind-the-scenes-with-chris-leeden-product-manager](https://www.roller.software/blog/behind-the-scenes-with-chris-leeden-product-manager) | font-weight (21) | font-weight | Same as live |
| [behind-the-scenes-with-luke-flahive-software-engineer](https://www.roller.software/blog/behind-the-scenes-with-luke-flahive-software-engineer) | font-size (6), font-weight (2) | font-weight | Same as live |
| [behind-the-scenes-with-minh-ton-nu-junior-ux-designer](https://www.roller.software/blog/behind-the-scenes-with-minh-ton-nu-junior-ux-designer) | None | None | Same as live |
| [behind-the-scenes-with-sean-fernadez-chief-information-officer-engineering](https://www.roller.software/blog/behind-the-scenes-with-sean-fernadez-chief-information-officer-engineering) | font-weight (1), font-size (1), background-color (1) | font-size, font-weight, line-height, background-color | Same as live |
| [best-customer-service-survey-questions](https://www.roller.software/blog/best-customer-service-survey-questions) | font-weight (1) | font-weight | Same as live |
| [best-management-books](https://www.roller.software/blog/best-management-books) | font-weight (3) | font-weight | Same as live |

### Batch 12

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [best-revenue-models](https://www.roller.software/blog/best-revenue-models) | background-color (1), font-weight (1), font-size (1), color (1) | None | Same as live |
| [bh-live-exceeds-targets-with-roller](https://www.roller.software/blog/bh-live-exceeds-targets-with-roller) | font-weight (4), position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1), max-height (1) | font-weight | Same as live |
| [black-friday-marketing](https://www.roller.software/blog/black-friday-marketing) | font-weight (18), height (1), max-width (1), width (1) | font-weight | Same as live |
| [boardwalk-entertainment](https://www.roller.software/blog/boardwalk-entertainment) | color (15), border (9), margin (9), line-height (9), width (8), height (5), text-align (4), vertical-align (3), border-width (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), background-color (1), font-size (1) | text-align, line-height, font-size, table size and position | Same as live |
| [boost-indoor-playground-income](https://www.roller.software/blog/boost-indoor-playground-income) | font-weight (7) | font-weight | Same as live |
| [boost-water-park-revenue-with-technology](https://www.roller.software/blog/boost-water-park-revenue-with-technology) | font-weight (6), width (3), border-width (3), border (3), color (2), font-family (2), font-size (2), background-color (2) | font-weight, font-family | Same as live |
| [boost-your-brand-with-template-studio](https://www.roller.software/blog/boost-your-brand-with-template-studio) | color (14), font-size (7), line-height (6), background-color (1) | color, text-align, margin | Same as live |
| [boost-your-conversions-key-online-checkout-insights-from-the-2025-benchmark-report](https://www.roller.software/blog/boost-your-conversions-key-online-checkout-insights-from-the-2025-benchmark-report) | font-weight (11), margin (1), padding (1) | font-weight | Same as live |
| [boosting-corporate-events-at-competitive-social-entertainment-venues](https://www.roller.software/blog/boosting-corporate-events-at-competitive-social-entertainment-venues) | font-weight (7) | font-weight | Same as live |
| [bowl-expo-2026-recap](https://www.roller.software/blog/bowl-expo-2026-recap) | None | None | Same as live |

### Batch 13

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [bowling-alley-food-and-beverage-guide](https://www.roller.software/blog/bowling-alley-food-and-beverage-guide) | color (17), font-weight (5), white-space-collapse (1) | color, font-weight | Same as live |
| [bowling-alley-franchise](https://www.roller.software/blog/bowling-alley-franchise) | font-size (31), border (22), color (3), font-weight (2), letter-spacing (2), border-collapse (1), table-layout (1), margin-left (1), margin-right (1) | font-size, color, line-height, cell border | Same as live |
| [bowling-alley-marketing](https://www.roller.software/blog/bowling-alley-marketing) | color (19), vertical-align (16), border (16), height (8), width (3), text-align (2), font-weight (2), border-style (1), border-collapse (1) | color, text-align, font-weight, cell border | Same as live |
| [bowling-alley-memberships](https://www.roller.software/blog/bowling-alley-memberships) | color (7), font-weight (2) | color, font-weight | Same as live |
| [bowling-alley-parties](https://www.roller.software/blog/bowling-alley-parties) | color (13), white-space-collapse (1), font-weight (1) | color, font-weight | Same as live |
| [bowling-alley-software-buyers-guide](https://www.roller.software/blog/bowling-alley-software-buyers-guide) | color (19), font-weight (2), letter-spacing (1) | color, font-weight | Same as live |
| [brand-strategy-impacts-guest-experience](https://www.roller.software/blog/brand-strategy-impacts-guest-experience) | None | None | Same as live |
| [bring-your-revenue-forward-why-online-bookings-should-be-your-go-to-strategy](https://www.roller.software/blog/bring-your-revenue-forward-why-online-bookings-should-be-your-go-to-strategy) | font-weight (5), text-align (1), color (1), background-color (1) | font-weight, text-align, background-color | Same as live |
| [building-a-world-class-venue](https://www.roller.software/blog/building-a-world-class-venue) | width (7), font-size (7), border-width (6), border (6), position (1), overflow (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1), color (1) | font-size, line-height, letter-spacing | Same as live |
| [business-ideas-for-attractions](https://www.roller.software/blog/business-ideas-for-attractions) | color (22), font-size (21), font-weight (3), text-decoration (1) | color, font-weight | Same as live |

### Batch 14

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [business-innovation-in-the-attraction-venue-industry](https://www.roller.software/blog/business-innovation-in-the-attraction-venue-industry) | font-weight (42) | font-weight | Same as live |
| [capacity-planning](https://www.roller.software/blog/capacity-planning) | None | None | Same as live |
| [case-study-altitude](https://www.roller.software/blog/case-study-altitude) | color (20), width (1), border-width (1), border (1) | color | Same as live |
| [case-study-amp-up-action-park](https://www.roller.software/blog/case-study-amp-up-action-park) | width (8), border (5), height (5), border-width (4), padding (3), font-weight (3), text-align (3), border-collapse (1), table-layout (1), margin-left (1), margin-right (1) | font-weight, text-align, cell padding | Same as live |
| [case-study-bounce-inc](https://www.roller.software/blog/case-study-bounce-inc) | font-size (5), width (3), border-width (3), border (3) | font-size, line-height, letter-spacing | Same as live |
| [case-study-chipmunks](https://www.roller.software/blog/case-study-chipmunks) | width (2), border-width (2), border (2), color (1) | color | Same as live |
| [case-study-climbzone](https://www.roller.software/blog/case-study-climbzone) | width (2), border-width (2), border (2) | None | Same as live |
| [case-study-elevate](https://www.roller.software/blog/case-study-elevate) | width (1), border-width (1), border (1) | None | Same as live |
| [case-study-funtopia](https://www.roller.software/blog/case-study-funtopia) | None | None | Same as live |
| [case-study-jago-town](https://www.roller.software/blog/case-study-jago-town) | color (6), width (2), border-width (2), border (2) | color | Same as live |

### Batch 15

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [case-study-lost-island](https://www.roller.software/blog/case-study-lost-island) | width (2), border-width (2), border (2), font-size (1) | font-size, line-height, letter-spacing | Same as live |
| [case-study-ninja-warrior](https://www.roller.software/blog/case-study-ninja-warrior) | color (8), font-weight (3), font-size (3), width (1), border-width (1), border (1) | color, font-size, font-weight | Same as live |
| [case-study-pinz](https://www.roller.software/blog/case-study-pinz) | color (6), width (1), border-width (1), border (1) | color | Same as live |
| [case-study-skateworld](https://www.roller.software/blog/case-study-skateworld) | width (3), color (2), border-width (2), border (2), font-weight (1), height (1), max-width (1), margin-left (1), margin-right (1), display (1) | color, font-weight, image size and position | Same as live |
| [case-study-whoazone](https://www.roller.software/blog/case-study-whoazone) | color (6), width (1), border-width (1), border (1) | color | Same as live |
| [cashless-economy](https://www.roller.software/blog/cashless-economy) | font-weight (13) | font-weight | Same as live |
| [cashless-payments](https://www.roller.software/blog/cashless-payments) | border (19), text-align (3), font-weight (2), font-size (1), color (1), border-collapse (1), table-layout (1), margin-left (1), margin-right (1) | text-align, font-weight, cell border | Same as live |
| [chargebacks](https://www.roller.software/blog/chargebacks) | font-weight (8), width (3), border-width (3), border (3), line-height (3), color (2), font-size (2) | color, font-size, line-height, letter-spacing, font-weight | Same as live |
| [checkout-best-practices](https://www.roller.software/blog/checkout-best-practices) | font-weight (6) | font-weight | Same as live |
| [checkout-optimization](https://www.roller.software/blog/checkout-optimization) | height (2), max-width (2), width (2), font-style (1), font-weight (1) | font-style, font-weight | Same as live |

### Batch 16

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [chipmunks-soars-to-great-heights-with-roller](https://www.roller.software/blog/chipmunks-soars-to-great-heights-with-roller) | font-size (34), line-height (33), font-weight (26), color (11) | color, line-height, font-size | Same as live |
| [cloud-pos](https://www.roller.software/blog/cloud-pos) | font-weight (15), width (4) | font-weight | Same as live |
| [cloudbased-pos-software](https://www.roller.software/blog/cloudbased-pos-software) | font-size (13), color (6), text-align (1) | color, text-align | Same as live |
| [collect-feedback](https://www.roller.software/blog/collect-feedback) | font-weight (10) | font-weight | Same as live |
| [common-business-challenges-and-solutions](https://www.roller.software/blog/common-business-challenges-and-solutions) | font-size (1) | font-size, line-height, letter-spacing | Same as live |
| [company-culture-101-good-company-culture-key-success-innovation](https://www.roller.software/blog/company-culture-101-good-company-culture-key-success-innovation) | font-size (10), position (3), margin (2), width (2), height (2), overflow (2), max-width (2), color (1), display (1), padding (1), max-height (1), min-width (1), padding-bottom (1), top (1), left (1), border (1), text-align (1) | text-align | Same as live |
| [competitive-socialising-2025-recap](https://www.roller.software/blog/competitive-socialising-2025-recap) | font-weight (1) | font-weight | Same as live |
| [concession-stand-foods](https://www.roller.software/blog/concession-stand-foods) | color (21), font-size (10), width (10), height (10), max-width (10), font-weight (4), line-height (1) | line-height, font-weight | Same as live |
| [conference-wrap](https://www.roller.software/blog/conference-wrap) | font-weight (29), font-size (25), color (4) | color, font-size, font-weight, line-height | Same as live |
| [confidence-in-safety-protocols-can-help-keep-your-water-park-afloat](https://www.roller.software/blog/confidence-in-safety-protocols-can-help-keep-your-water-park-afloat) | None | None | Same as live |

### Batch 17

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [conifox-adventure-park](https://www.roller.software/blog/conifox-adventure-park) | font-size (2), width (2), border-width (2), border (2), font-weight (1) | font-size, line-height, letter-spacing, font-weight | Same as live |
| [contactless-payments-the-future-of-guest-spending-at-attractions](https://www.roller.software/blog/contactless-payments-the-future-of-guest-spending-at-attractions) | font-weight (29), background-color (8), text-align (3), border-collapse (1), table-layout (1), margin-left (1), margin-right (1), border (1) | font-weight, text-align, background-color, cell background | Same as live |
| [cost-guide-play-center-attraction-ideas](https://www.roller.software/blog/cost-guide-play-center-attraction-ideas) | font-weight (26) | font-weight | Same as live |
| [cost-guide-your-next-climbing-venue-attraction](https://www.roller.software/blog/cost-guide-your-next-climbing-venue-attraction) | font-weight (18) | font-weight | Same as live |
| [cost-to-build-a-miniature-golf-course](https://www.roller.software/blog/cost-to-build-a-miniature-golf-course) | border (27), font-size (8), color (6), font-weight (4), border-collapse (1), table-layout (1), margin-left (1), margin-right (1) | font-size, font-weight, color, cell border | Same as live |
| [covid-operating-tips](https://www.roller.software/blog/covid-operating-tips) | background-color (1) | None | Same as live |
| [covid-resource-list](https://www.roller.software/blog/covid-resource-list) | color (2), background-color (2), font-size (1) | font-size, color | Same as live |
| [crafting-a-comprehensive-lost-child-protocol-for-attraction-venues](https://www.roller.software/blog/crafting-a-comprehensive-lost-child-protocol-for-attraction-venues) | font-size (13) | font-size, line-height | Same as live |
| [crafting-a-successful-indoor-playground-business-plan](https://www.roller.software/blog/crafting-a-successful-indoor-playground-business-plan) | font-weight (42), font-style (5) | font-weight, font-style | Same as live |
| [create-culture-innovation-workplace](https://www.roller.software/blog/create-culture-innovation-workplace) | font-size (12), color (5) | font-size, color, line-height | Same as live |

### Batch 18

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [creating-superior-guest-experiences](https://www.roller.software/blog/creating-superior-guest-experiences) | None | None | Same as live |
| [crm-ticketing-system-guide](https://www.roller.software/blog/crm-ticketing-system-guide) | border (39), font-size (7), color (7), text-align (5), border-collapse (2), table-layout (2), margin-left (2), margin-right (2), font-weight (1) | text-align, cell border | Same as live |
| [custom-menu-ideas-to-delight-guests-and-boost-revenue](https://www.roller.software/blog/custom-menu-ideas-to-delight-guests-and-boost-revenue) | font-size (2), color (2), width (2), height (2), max-width (2), font-weight (2), text-align (1) | font-weight | Same as live |
| [customer-effort-score](https://www.roller.software/blog/customer-effort-score) | font-weight (4), text-decoration (1) | font-weight, text-decoration | Same as live |
| [customer-experience-analytics](https://www.roller.software/blog/customer-experience-analytics) | font-weight (11), height (5), max-width (5), width (5), margin-left (2), margin-right (2), display (2) | font-weight, image size and position | Same as live |
| [customer-experience-statistics](https://www.roller.software/blog/customer-experience-statistics) | font-weight (7) | font-weight | Same as live |
| [customer-segmentation-guide](https://www.roller.software/blog/customer-segmentation-guide) | None | None | Same as live |
| [customer-service-metrics](https://www.roller.software/blog/customer-service-metrics) | height (5), max-width (5), width (5) | None | Same as live |
| [customer-service-qualities](https://www.roller.software/blog/customer-service-qualities) | None | None | Same as live |
| [customer-stories-strikes-bowling](https://www.roller.software/blog/customer-stories-strikes-bowling) | color (15), border (10), width (9), margin (9), line-height (9), font-weight (8), height (5), text-align (4), border-width (4), vertical-align (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), background-color (1) | font-weight, text-align, line-height, table size and position | Same as live |

### Batch 19

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [customer-stories/prison-island](https://www.roller.software/blog/customer-stories/prison-island) | color (15), border (13), width (12), margin (9), line-height (9), border-width (7), height (5), text-align (4), vertical-align (3), font-weight (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), background-color (1) | font-weight, text-align, line-height, table size and position | Same as live |
| [customer-story-activeon-streamlined-operations-roller-hq](https://www.roller.software/blog/customer-story-activeon-streamlined-operations-roller-hq) | width (12), border (8), border-width (7), text-align (4), padding (3), font-weight (3), font-size (3), color (2), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), table-layout (1) | font-weight, text-align, cell padding | Same as live |
| [customer-story-adventure-park-reduce-refunds-process](https://www.roller.software/blog/customer-story-adventure-park-reduce-refunds-process) | width (11), border (7), border-width (6), text-align (5), padding (3), font-weight (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), table-layout (1) | font-weight, text-align, cell padding | Same as live |
| [customer-story-aquatarium](https://www.roller.software/blog/customer-story-aquatarium) | width (8), border (4), text-align (4), padding (3), font-weight (3), border-width (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), table-layout (1) | font-weight, text-align, cell padding | Same as live |
| [customer-story-arthurs-seat-eagle-2000-daily-guests-ticketing](https://www.roller.software/blog/customer-story-arthurs-seat-eagle-2000-daily-guests-ticketing) | width (9), border (4), padding (4), text-align (4), font-weight (3), border-width (3), max-width (2), overflow-x (1), margin-left (1), margin-right (1), border-collapse (1), table-layout (1), position (1), overflow (1), height (1), min-width (1), display (1), margin (1) | font-weight, text-align, cell padding | Same as live |
| [customer-story-australian-sports-museum](https://www.roller.software/blog/customer-story-australian-sports-museum) | width (11), border (7), border-width (6), text-align (5), padding (3), font-weight (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), table-layout (1), color (1) | font-weight, text-align, color, cell padding | Same as live |
| [customer-story-battle-house-laser-tag-increased-average-cart-size-upsells-online-checkout](https://www.roller.software/blog/customer-story-battle-house-laser-tag-increased-average-cart-size-upsells-online-checkout) | width (7), text-align (4), border (3), padding (3), font-weight (3), border-width (2), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), table-layout (1) | font-weight, text-align, cell padding | Same as live |
| [customer-story-bingemans](https://www.roller.software/blog/customer-story-bingemans) | width (10), border (6), text-align (5), border-width (5), font-weight (4), padding (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), table-layout (1), font-size (1) | font-weight, text-align, font-size, line-height, cell padding | Same as live |
| [customer-story-elev8-play](https://www.roller.software/blog/customer-story-elev8-play) | width (11), border (7), border-width (6), height (5), padding (3), font-weight (3), text-align (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), table-layout (1) | font-weight, text-align, cell padding | Same as live |
| [customer-story-gridline-racing](https://www.roller.software/blog/customer-story-gridline-racing) | width (8), height (5), border (4), text-align (4), padding (3), font-weight (3), border-width (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), table-layout (1) | font-weight, text-align, cell padding | Same as live |

### Batch 20

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [customer-story-kiltorcan](https://www.roller.software/blog/customer-story-kiltorcan) | width (8), text-align (5), border (4), padding (3), font-weight (3), border-width (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), table-layout (1) | font-weight, text-align, cell padding | Same as live |
| [customer-story-land-of-illusion](https://www.roller.software/blog/customer-story-land-of-illusion) | width (6), text-align (5), padding (3), font-weight (3), border (2), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), table-layout (1), border-width (1) | font-weight, text-align, cell padding | Same as live |
| [customer-story-playground-cafe](https://www.roller.software/blog/customer-story-playground-cafe) | width (11), height (7), border (5), border-width (4), max-width (3), margin-left (3), margin-right (3), padding (3), font-weight (3), text-align (3), float (2), overflow-x (1), border-collapse (1), table-layout (1) | font-weight, text-align, image size and position, cell padding | Same as live |
| [customer-story-sky-wheel-increases-online-sales-progressive-checkout](https://www.roller.software/blog/customer-story-sky-wheel-increases-online-sales-progressive-checkout) | width (10), color (9), border (6), border-width (5), text-align (4), padding (3), font-weight (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), table-layout (1) | font-weight, text-align, color, cell padding | Same as live |
| [cyber-security-tips](https://www.roller.software/blog/cyber-security-tips) | font-weight (9) | font-weight | Same as live |
| [data-api](https://www.roller.software/blog/data-api) | text-align (15) | text-align | Same as live |
| [database-encryption-updates](https://www.roller.software/blog/database-encryption-updates) | color (7), font-size (1), line-height (1) | font-size, color, line-height, text-align, margin | Same as live |
| [death-by-a-thousand-paper-cuts](https://www.roller.software/blog/death-by-a-thousand-paper-cuts) | color (3), font-size (1) | color | Same as live |
| [december-2021-product-updates](https://www.roller.software/blog/december-2021-product-updates) | color (16), font-size (12), background-color (7), font-weight (4), font-family (2), position (1), overflow (1), width (1), height (1), padding (1), min-width (1), display (1), margin (1), max-width (1), max-height (1) | color, font-weight, font-family | Same as live |
| [designing-your-packages-for-optimal-revenue](https://www.roller.software/blog/designing-your-packages-for-optimal-revenue) | font-size (4), color (3), background-color (1) | color, font-size | Same as live |

### Batch 21

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [dig-world-increased-operations-efficiency-roller](https://www.roller.software/blog/dig-world-increased-operations-efficiency-roller) | width (14), border (9), border-width (8), text-align (5), padding (3), font-weight (3), max-width (2), margin-left (2), margin-right (2), overflow-x (1), border-collapse (1), table-layout (1), height (1), display (1) | font-weight, text-align, image size and position, cell padding | Same as live |
| [digital-concierge-software](https://www.roller.software/blog/digital-concierge-software) | font-weight (35) | font-weight | Same as live |
| [digital-gift-cards](https://www.roller.software/blog/digital-gift-cards) | font-size (11), font-weight (11), color (6), font-family (4), max-width (1), background-color (1) | color, font-family | Same as live |
| [digital-ticketing-solutions](https://www.roller.software/blog/digital-ticketing-solutions) | border (34), text-align (3), border-collapse (1), table-layout (1), margin-left (1), margin-right (1), font-weight (1) | text-align, font-weight, cell border | Same as live |
| [discount-by-day-of-week](https://www.roller.software/blog/discount-by-day-of-week) | font-size (2), color (2), line-height (1), width (1), background-color (1), font-family (1), font-weight (1) | color, font-size, font-weight, font-family | Same as live |
| [disruptive-innovation](https://www.roller.software/blog/disruptive-innovation) | font-size (11), color (2), text-align (1) | color, text-align | Same as live |
| [does-your-online-checkout-really-impact-conversion-rates](https://www.roller.software/blog/does-your-online-checkout-really-impact-conversion-rates) | None | None | Same as live |
| [dont-forget-the-basics-guest-service-101](https://www.roller.software/blog/dont-forget-the-basics-guest-service-101) | font-size (13), color (4), font-weight (1) | color | Same as live |
| [downtime-guide-essential-marketing-initiatives](https://www.roller.software/blog/downtime-guide-essential-marketing-initiatives) | None | None | Same as live |
| [downtime-guide-selling-gift-cards](https://www.roller.software/blog/downtime-guide-selling-gift-cards) | None | None | Same as live |

### Batch 22

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [downtime-guide-working-on-your-business](https://www.roller.software/blog/downtime-guide-working-on-your-business) | width (5) | None | Same as live |
| [driving-brand-awareness-of-your-fec](https://www.roller.software/blog/driving-brand-awareness-of-your-fec) | None | None | Same as live |
| [drone-rush](https://www.roller.software/blog/drone-rush) | color (15), line-height (12), border (10), width (9), margin (9), height (5), text-align (4), border-width (4), vertical-align (3), letter-spacing (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), background-color (1) | text-align, line-height, table size and position | Same as live |
| [dynamic-ticket-pricing](https://www.roller.software/blog/dynamic-ticket-pricing) | font-weight (9) | font-weight | Same as live |
| [dynamic-variable-and-static-pricing](https://www.roller.software/blog/dynamic-variable-and-static-pricing) | font-weight (8), color (3), font-family (3), font-size (3), background-color (3) | font-weight, font-family | Same as live |
| [eatertainment](https://www.roller.software/blog/eatertainment) | font-weight (13) | font-weight | Same as live |
| [edit-pos-till-sessions](https://www.roller.software/blog/edit-pos-till-sessions) | font-family (5), font-size (4), color (4), background-color (4), font-weight (3), width (3), line-height (1), text-align (1), margin (1) | font-family, text-align, background-color, margin, font-size, font-weight, color, line-height | Same as live |
| [electronic-ticketing-for-attractions](https://www.roller.software/blog/electronic-ticketing-for-attractions) | background-color (7), font-size (4), color (4), font-weight (2), width (1), border-width (1), border (1) | None | Same as live |
| [elevating-outdoor-cinema](https://www.roller.software/blog/elevating-outdoor-cinema) | font-size (15), color (7), line-height (6), text-align (1) | color, line-height, text-align | Same as live |
| [email-marketing-best-practices](https://www.roller.software/blog/email-marketing-best-practices) | font-size (4), color (2), width (1), border-width (1), border (1), font-weight (1) | color, font-weight | Same as live |

### Batch 23

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [emailing-invoice-enhancements](https://www.roller.software/blog/emailing-invoice-enhancements) | color (2), width (2), font-size (1), line-height (1) | color | Same as live |
| [employee-appreciation-ideas](https://www.roller.software/blog/employee-appreciation-ideas) | None | None | Same as live |
| [employee-empowerment-faq](https://www.roller.software/blog/employee-empowerment-faq) | font-size (1) | None | Same as live |
| [employee-onboarding-checklist](https://www.roller.software/blog/employee-onboarding-checklist) | font-weight (30), font-size (7), background-color (2), color (2) | font-size, line-height, font-weight | Same as live |
| [employee-retention-strategies](https://www.roller.software/blog/employee-retention-strategies) | font-weight (19), font-size (1) | font-size, line-height, letter-spacing, font-weight | Same as live |
| [employee-spotlight-meet-filipe](https://www.roller.software/blog/employee-spotlight-meet-filipe) | font-weight (8) | font-weight | Same as live |
| [encourage-self-service-online-accounts](https://www.roller.software/blog/encourage-self-service-online-accounts) | line-height (17), font-weight (1) | font-weight | Same as live |
| [engaging-guests-online](https://www.roller.software/blog/engaging-guests-online) | None | None | Same as live |
| [entrepreneur-burnout](https://www.roller.software/blog/entrepreneur-burnout) | font-weight (23) | font-weight | Same as live |
| [erie-museum](https://www.roller.software/blog/erie-museum) | width (3), border-width (3), border (3), font-weight (2), font-size (2) | font-size, line-height, letter-spacing, font-weight | Same as live |

### Batch 24

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [err-on-the-side-of-the-guest-efficient-feedback-management](https://www.roller.software/blog/err-on-the-side-of-the-guest-efficient-feedback-management) | font-size (20) | None | Same as live |
| [escape-room-advertisement](https://www.roller.software/blog/escape-room-advertisement) | font-weight (11), width (1), border-width (1), border (1), font-style (1) | font-weight, font-style | Same as live |
| [escape-room-software-guide](https://www.roller.software/blog/escape-room-software-guide) | color (26), vertical-align (16), border (16), height (8), width (3), text-align (2), border-style (1), border-collapse (1), font-weight (1) | color, text-align, font-weight, cell border | Same as live |
| [event-marketing-strategies-for-attractions](https://www.roller.software/blog/event-marketing-strategies-for-attractions) | font-size (2), color (1) | None | Same as live |
| [expanding-your-venue-when-and-how-to-add-a-new-location](https://www.roller.software/blog/expanding-your-venue-when-and-how-to-add-a-new-location) | text-align (1) | text-align | Same as live |
| [face-to-face-marketing](https://www.roller.software/blog/face-to-face-marketing) | font-weight (20) | font-weight | Same as live |
| [family-entertainment-business-ideas](https://www.roller.software/blog/family-entertainment-business-ideas) | font-weight (11) | font-weight | Same as live |
| [family-entertainment-center-attractions](https://www.roller.software/blog/family-entertainment-center-attractions) | font-weight (7), background-color (1) | font-weight | Same as live |
| [family-entertainment-center-franchise](https://www.roller.software/blog/family-entertainment-center-franchise) | border (53), font-size (10), font-weight (4), letter-spacing (4), text-align (3), color (3), border-collapse (2), table-layout (2), margin-left (2), margin-right (2), line-height (1) | text-align, font-weight, font-size, line-height, color, cell border | Same as live |
| [family-entertainment-center-marketing](https://www.roller.software/blog/family-entertainment-center-marketing) | line-height (27), letter-spacing (21), vertical-align (18), border (18), margin-top (18), margin-bottom (18), color (14), font-weight (8), white-space-collapse (7), height (6), text-align (3), border-style (1), border-collapse (1) | color, line-height, text-align, font-weight, cell border | Same as live |

### Batch 25

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [family-entertainment-center-software-buyers-guide](https://www.roller.software/blog/family-entertainment-center-software-buyers-guide) | color (20), vertical-align (12), border (12), height (6), text-align (2), border-style (1), border-collapse (1) | color, text-align, cell border | Same as live |
| [farewell-paper-ticket-hello-digital](https://www.roller.software/blog/farewell-paper-ticket-hello-digital) | font-size (9), font-weight (5), color (3), font-family (1) | color, font-family | Same as live |
| [features-or-benefits-focus-your-products-on-enhancing-the-experience](https://www.roller.software/blog/features-or-benefits-focus-your-products-on-enhancing-the-experience) | font-size (3) | None | Same as live |
| [feb-2021-product-updates](https://www.roller.software/blog/feb-2021-product-updates) | font-size (2), position (1), overflow (1), width (1), height (1), padding (1), min-width (1), display (1), margin (1), max-width (1), max-height (1) | None | Same as live |
| [february-2022-product-updates](https://www.roller.software/blog/february-2022-product-updates) | font-size (44), font-weight (15), position (1), overflow (1), width (1), height (1), padding (1), min-width (1), display (1), margin (1), max-width (1), max-height (1) | font-weight, font-size, line-height | Same as live |
| [fec-business-plan-checklist](https://www.roller.software/blog/fec-business-plan-checklist) | font-weight (2), text-decoration (1) | font-weight | Same as live |
| [feedback-culture](https://www.roller.software/blog/feedback-culture) | font-weight (13), margin-left (1), margin-right (1), display (1) | font-weight | Same as live |
| [find-new-guests-without-lifting-a-finger-using-our-automated-gx-score-tool](https://www.roller.software/blog/find-new-guests-without-lifting-a-finger-using-our-automated-gx-score-tool) | font-size (17), color (16), font-weight (12), text-align (2), width (2), background-color (2), height (1), max-width (1), margin-left (1), margin-right (1), display (1), font-family (1) | font-size, color, line-height, font-weight, letter-spacing, font-family, image size and position | Same as live |
| [five-questions-i-wish-id-asked-before-we-built-our-own-platform](https://www.roller.software/blog/five-questions-i-wish-id-asked-before-we-built-our-own-platform) | line-height (72), white-space-collapse (6) | line-height | Same as live |
| [flattening-the-visitation-curve](https://www.roller.software/blog/flattening-the-visitation-curve) | width (1), display (1), margin-left (1), margin-right (1) | image size and position | Same as live |

### Batch 26

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [flying-squirrel-saves-time-and-resources-collecting-guest-feedback-with-the-guest-experience-score](https://www.roller.software/blog/flying-squirrel-saves-time-and-resources-collecting-guest-feedback-with-the-guest-experience-score) | None | None | Same as live |
| [food-and-beverage-cost-control](https://www.roller.software/blog/food-and-beverage-cost-control) | None | None | Same as live |
| [food-and-beverage-trends](https://www.roller.software/blog/food-and-beverage-trends) | width (1) | None | Same as live |
| [forget-upselling-your-guest-experience-can-drive-up-per-cap](https://www.roller.software/blog/forget-upselling-your-guest-experience-can-drive-up-per-cap) | padding-left (15), color (3), font-size (1) | padding-left, color | Same as live |
| [forms-best-practice-guide](https://www.roller.software/blog/forms-best-practice-guide) | font-weight (34), font-size (20), color (11), background-color (1) | font-size, color, line-height | Same as live |
| [four-phases-covid-19](https://www.roller.software/blog/four-phases-covid-19) | text-align (2), line-height (2), font-size (2), width (1), display (1), margin-left (1), margin-right (1), background-color (1) | text-align, font-size, line-height, image size and position | Same as live |
| [four-reasons-move-business-cloud](https://www.roller.software/blog/four-reasons-move-business-cloud) | font-size (12), color (5), text-align (1) | color, text-align | Same as live |
| [four-ways-attractions-can-better-serve-digital-natives](https://www.roller.software/blog/four-ways-attractions-can-better-serve-digital-natives) | None | None | Same as live |
| [ftc-click-to-cancel-rule](https://www.roller.software/blog/ftc-click-to-cancel-rule) | background-color (7), font-weight (2), font-size (1) | None | Same as live |
| [game-on-entertainment](https://www.roller.software/blog/game-on-entertainment) | color (15), border (9), margin (9), line-height (9), width (8), height (5), text-align (4), vertical-align (3), border-width (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), background-color (1), font-size (1) | text-align, line-height, font-size, table size and position | Same as live |

### Batch 27

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [gc-aqua-park](https://www.roller.software/blog/gc-aqua-park) | font-size (2) | font-size, line-height, letter-spacing | Same as live |
| [gdpr-coming-roller-help](https://www.roller.software/blog/gdpr-coming-roller-help) | font-size (70), font-weight (51), color (22), font-family (1), background-color (1) | font-size, color, font-weight, font-family, line-height, letter-spacing | Same as live |
| [geheimdepot](https://www.roller.software/blog/geheimdepot) | width (3), border-width (3), border (3), font-size (2) | font-size, line-height, letter-spacing | Same as live |
| [gen-z-travel-trends-and-statistics](https://www.roller.software/blog/gen-z-travel-trends-and-statistics) | font-weight (22), width (4), margin-left (4), margin-right (4), display (4) | font-weight, image size and position | Same as live |
| [generational-loyalty](https://www.roller.software/blog/generational-loyalty) | None | None | Same as live |
| [get-em-back-3-ways-to-influence-repeat-visitation](https://www.roller.software/blog/get-em-back-3-ways-to-influence-repeat-visitation) | font-size (19), color (3) | color | Same as live |
| [get-more-bookings](https://www.roller.software/blog/get-more-bookings) | font-weight (10) | font-weight | Same as live |
| [get-ready-for-iaapa-expo-2024](https://www.roller.software/blog/get-ready-for-iaapa-expo-2024) | font-weight (2), text-align (1) | text-align, font-weight | Same as live |
| [get-ready-for-iaapa-expo-2025](https://www.roller.software/blog/get-ready-for-iaapa-expo-2025) | width (49), padding (3), font-weight (1), border-collapse (1), table-layout (1), margin-left (1), margin-right (1), border (1) | cell padding | Same as live |
| [go-kart-business-management-guide](https://www.roller.software/blog/go-kart-business-management-guide) | font-size (8), color (8), font-weight (3), font-style (1) | font-weight | Same as live |

### Batch 28

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [go-kart-franchise-guide](https://www.roller.software/blog/go-kart-franchise-guide) | width (19), text-align (3), font-weight (2), font-size (2), color (2), border-collapse (1), table-layout (1), margin-left (1), margin-right (1), border (1) | text-align, font-weight | Same as live |
| [go-kart-safety-guide](https://www.roller.software/blog/go-kart-safety-guide) | font-size (5), color (5), font-weight (2) | color | Same as live |
| [go-kart-software-guide](https://www.roller.software/blog/go-kart-software-guide) | color (5), font-size (4), background-color (2), text-decoration (1), width (1), border-width (1), border (1), font-weight (1) | color | Same as live |
| [google-enhanced-ecommerce](https://www.roller.software/blog/google-enhanced-ecommerce) | font-weight (6), font-size (2), color (2), line-height (1), width (1), background-color (1), font-family (1) | color, font-size, font-weight, font-family | Same as live |
| [great-online-customer-experience](https://www.roller.software/blog/great-online-customer-experience) | font-size (17), color (4), background-color (1), text-align (1) | color, text-align | Same as live |
| [group-offerings-you-may-not-have-thought-of](https://www.roller.software/blog/group-offerings-you-may-not-have-thought-of) | None | None | Same as live |
| [growing-your-family-entertainment-center-through-strategic-corporate-bookings](https://www.roller.software/blog/growing-your-family-entertainment-center-through-strategic-corporate-bookings) | font-weight (3), color (1), font-family (1), font-size (1), background-color (1) | font-weight, font-family | Same as live |
| [growing-your-roller-skating-rink-business](https://www.roller.software/blog/growing-your-roller-skating-rink-business) | width (6), border-width (6), border (6), font-weight (2) | font-weight | Same as live |
| [guest-complaints-are-the-goldmine-to-your-success](https://www.roller.software/blog/guest-complaints-are-the-goldmine-to-your-success) | font-size (3), color (3) | color | Same as live |
| [guest-experience-flywheel](https://www.roller.software/blog/guest-experience-flywheel) | font-size (18), text-align (2), text-decoration (1), font-weight (1), width (1), margin-left (1), margin-right (1), display (1) | font-weight, text-decoration, font-size, text-align, image size and position | Same as live |

### Batch 29

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [guest-experience-reviews-guide](https://www.roller.software/blog/guest-experience-reviews-guide) | font-size (4), color (4), font-weight (1) | None | Same as live |
| [guest-experiences-for-attractions-2025-pulse-report](https://www.roller.software/blog/guest-experiences-for-attractions-2025-pulse-report) | font-weight (1) | font-weight | Same as live |
| [guest-flags](https://www.roller.software/blog/guest-flags) | color (43), font-weight (8), font-size (2), width (1), border-width (1), border (1), background-color (1) | color, font-weight | Same as live |
| [guide-to-business-analytics-software-for-attractions](https://www.roller.software/blog/guide-to-business-analytics-software-for-attractions) | text-align (2), border-collapse (1), table-layout (1), margin-left (1), margin-right (1), border (1), font-size (1), color (1) | text-align | Same as live |
| [guide-to-hosting-memorable-themed-parties-at-playcenters](https://www.roller.software/blog/guide-to-hosting-memorable-themed-parties-at-playcenters) | color (55), font-size (6), background-color (5), font-weight (2) | font-size, color, line-height, font-weight | Same as live |
| [guide-to-local-partnerships-for-small-entertainment-businesses](https://www.roller.software/blog/guide-to-local-partnerships-for-small-entertainment-businesses) | font-size (14), background-color (11), color (11), font-weight (9) | font-size, font-weight | Same as live |
| [guide-to-location-based-entertainment](https://www.roller.software/blog/guide-to-location-based-entertainment) | font-weight (3) | font-weight | Same as live |
| [guide-to-virtual-tourism](https://www.roller.software/blog/guide-to-virtual-tourism) | font-size (3), font-style (3) | font-size, line-height, font-style | Same as live |
| [hacking-the-marketing-budget-amplify-your-reach-without-breaking-the-bank](https://www.roller.software/blog/hacking-the-marketing-budget-amplify-your-reach-without-breaking-the-bank) | font-weight (17), position (3), overflow (3), width (3), height (3), padding (3), max-width (3), min-width (3), display (3), margin (3), text-align (2) | font-weight, text-align, image size and position | Same as live |
| [halloween-themed-attractions-a-scarily-good-growth-opportunity](https://www.roller.software/blog/halloween-themed-attractions-a-scarily-good-growth-opportunity) | font-weight (7), color (1), font-family (1), font-size (1), background-color (1) | font-weight, font-family | Same as live |

### Batch 30

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [hardware-harmony](https://www.roller.software/blog/hardware-harmony) | font-size (18), font-weight (7), color (5), background-color (3), text-align (1) | font-size, color, line-height, text-align | Same as live |
| [highlights-from-action-sports-forum-2024](https://www.roller.software/blog/highlights-from-action-sports-forum-2024) | font-weight (18) | font-weight | Same as live |
| [highlights-from-the-roller-skating-association-convention](https://www.roller.software/blog/highlights-from-the-roller-skating-association-convention) | color (12), font-size (12), background-color (12), font-weight (3), font-family (1) | font-weight, font-size, line-height | Same as live |
| [hire-seasonal-workers](https://www.roller.software/blog/hire-seasonal-workers) | font-weight (10) | font-weight | Same as live |
| [how-ai-is-reshaping-the-way-guests-find-and-choose-attractions](https://www.roller.software/blog/how-ai-is-reshaping-the-way-guests-find-and-choose-attractions) | white-space-collapse (1) | None | Same as live |
| [how-all-in-one-software-can-benefit-your-attractions-leisure-venues-ebook](https://www.roller.software/blog/how-all-in-one-software-can-benefit-your-attractions-leisure-venues-ebook) | font-size (18), color (3), background-color (3) | background-color | Same as live |
| [how-attractions-can-use-guest-feedback-surveys-to-improve-experiences](https://www.roller.software/blog/how-attractions-can-use-guest-feedback-surveys-to-improve-experiences) | font-weight (9) | font-weight | Same as live |
| [how-can-trampoline-parks-drive-revenue-and-improve-the-customer-experience](https://www.roller.software/blog/how-can-trampoline-parks-drive-revenue-and-improve-the-customer-experience) | font-size (29), line-height (29), color (8), background-color (2) | color | Same as live |
| [how-cashless-technology-improves-the-guest-experience](https://www.roller.software/blog/how-cashless-technology-improves-the-guest-experience) | None | None | Same as live |
| [how-data-can-help-mini-golf-operators-drive-growth](https://www.roller.software/blog/how-data-can-help-mini-golf-operators-drive-growth) | font-weight (2) | font-weight | Same as live |

### Batch 31

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [how-does-a-pos-system-work-5-common-point-of-sale-questions](https://www.roller.software/blog/how-does-a-pos-system-work-5-common-point-of-sale-questions) | font-size (11), font-weight (10), letter-spacing (6), color (2), font-family (2), background-color (2) | font-family, font-weight | Same as live |
| [how-does-booking-data-help-give-context-to-guest-feedback](https://www.roller.software/blog/how-does-booking-data-help-give-context-to-guest-feedback) | None | None | Same as live |
| [how-does-your-venues-hardware-impact-gx](https://www.roller.software/blog/how-does-your-venues-hardware-impact-gx) | font-size (11), background-color (5), width (4), float (4) | font-size, line-height, image size and position | Same as live |
| [how-guests-think-about-vr](https://www.roller.software/blog/how-guests-think-about-vr) | None | None | Same as live |
| [how-lifetime-value-fits-in-with-your-guest-experience-strategy](https://www.roller.software/blog/how-lifetime-value-fits-in-with-your-guest-experience-strategy) | font-size (27), color (5), font-weight (2) | color | Same as live |
| [how-much-does-a-negative-review-cost](https://www.roller.software/blog/how-much-does-a-negative-review-cost) | font-size (19) | None | Same as live |
| [how-much-does-it-cost-to-build-a-roller-skating-rink](https://www.roller.software/blog/how-much-does-it-cost-to-build-a-roller-skating-rink) | height (40), border (27), width (27), color (5), font-size (4), font-weight (3), border-collapse (1), table-layout (1), margin-left (1), margin-right (1) | font-size, line-height, font-weight, color, cell border | Same as live |
| [how-much-does-it-cost-to-open-a-bowling-alley](https://www.roller.software/blog/how-much-does-it-cost-to-open-a-bowling-alley) | vertical-align (36), border (36), margin-top (36), color (12), font-size (7), line-height (5), height (4), margin-bottom (4), width (3), white-space-collapse (3), border-style (2), border-collapse (2), letter-spacing (1), font-weight (1) | color, line-height, font-size, cell border | Same as live |
| [how-payment-technology-improves-the-user-experience](https://www.roller.software/blog/how-payment-technology-improves-the-user-experience) | width (4), float (4) | image size and position | Same as live |
| [how-payments-create-a-more-seamless-guest-experience](https://www.roller.software/blog/how-payments-create-a-more-seamless-guest-experience) | font-size (4), color (2) | font-size, color | Same as live |

### Batch 32

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [how-predictable-is-your-guest-experience](https://www.roller.software/blog/how-predictable-is-your-guest-experience) | font-size (6), background-color (4), color (3), width (1) | color | Same as live |
| [how-promoting-the-gift-of-experiences-grows-your-business](https://www.roller.software/blog/how-promoting-the-gift-of-experiences-grows-your-business) | font-size (4), color (1), text-decoration (1) | color | Same as live |
| [how-roller-analytics-helps-venues-grow-memberships](https://www.roller.software/blog/how-roller-analytics-helps-venues-grow-memberships) | color (1), font-family (1), font-size (1), font-weight (1), background-color (1), width (1), border-width (1), border (1), text-align (1) | font-weight, font-family, text-align | Same as live |
| [how-roller-iq-makes-business-intelligence-simpler](https://www.roller.software/blog/how-roller-iq-makes-business-intelligence-simpler) | width (2), height (2), max-width (2), font-size (2), color (2) | None | Same as live |
| [how-the-future-of-payments-will-affect-your-venue](https://www.roller.software/blog/how-the-future-of-payments-will-affect-your-venue) | font-weight (2), width (2), margin-left (1), margin-right (1), display (1), float (1) | font-weight, image size and position | Same as live |
| [how-the-gx-score-is-different-from-typical-survey-tools](https://www.roller.software/blog/how-the-gx-score-is-different-from-typical-survey-tools) | None | None | Same as live |
| [how-the-metaverse-will-impact-attractions-venues](https://www.roller.software/blog/how-the-metaverse-will-impact-attractions-venues) | None | None | Same as live |
| [how-the-peak-end-rule-impacts-your-guest-experience](https://www.roller.software/blog/how-the-peak-end-rule-impacts-your-guest-experience) | font-size (2) | None | Same as live |
| [how-the-return-to-in-person-events-impacts-attraction-venues](https://www.roller.software/blog/how-the-return-to-in-person-events-impacts-attraction-venues) | None | None | Same as live |
| [how-ticketing-software-has-revolutionized-the-customer-experience-in-the-leisure-industry](https://www.roller.software/blog/how-ticketing-software-has-revolutionized-the-customer-experience-in-the-leisure-industry) | font-size (19), font-weight (14), color (8), text-align (1) | color, text-align | Same as live |

### Batch 33

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [how-to-attract-more-guests-with-google-reviews](https://www.roller.software/blog/how-to-attract-more-guests-with-google-reviews) | color (156), line-height (95), width (41), border (36), vertical-align (32), margin-top (18), height (13), font-weight (10), text-align (5), white-space-collapse (4), border-collapse (2), padding-left (2), border-width (2) | line-height, font-weight, text-align, padding-left, cell border | Same as live |
| [how-to-attract-talent-when-theres-not-much-around](https://www.roller.software/blog/how-to-attract-talent-when-theres-not-much-around) | font-size (5), color (1), background-color (1) | color, background-color | Same as live |
| [how-to-beat-inflation](https://www.roller.software/blog/how-to-beat-inflation) | font-weight (5) | font-weight | Same as live |
| [how-to-build-a-great-business-by-prioritizing-guest-experience-from-those-who-have-done-it](https://www.roller.software/blog/how-to-build-a-great-business-by-prioritizing-guest-experience-from-those-who-have-done-it) | None | None | Same as live |
| [how-to-choose-a-payment-processing-solution](https://www.roller.software/blog/how-to-choose-a-payment-processing-solution) | font-weight (22), width (4) | font-weight | Same as live |
| [how-to-choose-a-pos-system-for-attractions](https://www.roller.software/blog/how-to-choose-a-pos-system-for-attractions) | border (17), vertical-align (16), margin-top (16), margin-bottom (16), height (8), width (3), text-align (2), border-collapse (1), border-image (1), white-space-collapse (1), font-weight (1) | text-align, cell border | Same as live |
| [how-to-choose-roller-skating-rink-software](https://www.roller.software/blog/how-to-choose-roller-skating-rink-software) | font-weight (1), font-size (1), color (1) | None | Same as live |
| [how-to-choose-the-best-pos-system-for-your-venue](https://www.roller.software/blog/how-to-choose-the-best-pos-system-for-your-venue) | font-size (3), color (3), font-weight (1) | font-weight | Same as live |
| [how-to-choose-trampoline-park-management-software](https://www.roller.software/blog/how-to-choose-trampoline-park-management-software) | font-weight (1) | None | Same as live |
| [how-to-create-a-great-end-to-end-guest-experience](https://www.roller.software/blog/how-to-create-a-great-end-to-end-guest-experience) | font-size (35), line-height (34), font-weight (10), color (6), background-color (4), font-style (4) | font-size, line-height, font-style | Same as live |

### Batch 34

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [how-to-create-a-great-guest-experience-with-technology](https://www.roller.software/blog/how-to-create-a-great-guest-experience-with-technology) | font-size (50), color (9) | font-size, color, line-height | Same as live |
| [how-to-create-operational-efficiencies-to-solve-staff-shortages](https://www.roller.software/blog/how-to-create-operational-efficiencies-to-solve-staff-shortages) | None | None | Same as live |
| [how-to-drive-more-customers-through-your-door-with-paid-search](https://www.roller.software/blog/how-to-drive-more-customers-through-your-door-with-paid-search) | None | None | Same as live |
| [how-to-drive-more-local-visitation-to-theme-park](https://www.roller.software/blog/how-to-drive-more-local-visitation-to-theme-park) | font-weight (3) | font-weight | Same as live |
| [how-to-enhance-in-venue-birthday-experiences](https://www.roller.software/blog/how-to-enhance-in-venue-birthday-experiences) | font-weight (1) | font-weight | Same as live |
| [how-to-extract-more-revenue-from-every-mini-golf-visit](https://www.roller.software/blog/how-to-extract-more-revenue-from-every-mini-golf-visit) | font-weight (1) | font-weight | Same as live |
| [how-to-get-your-guests-to-talk-eight-feedback-collection-strategies](https://www.roller.software/blog/how-to-get-your-guests-to-talk-eight-feedback-collection-strategies) | font-size (13), color (3), font-weight (1) | font-size, color | Same as live |
| [how-to-get-your-team-and-guests-behind-your-loyalty-program](https://www.roller.software/blog/how-to-get-your-team-and-guests-behind-your-loyalty-program) | font-weight (53), letter-spacing (2) | font-weight, letter-spacing | Same as live |
| [how-to-implement-guest-feedback-into-your-operations-and-culture](https://www.roller.software/blog/how-to-implement-guest-feedback-into-your-operations-and-culture) | None | None | Same as live |
| [how-to-increase-average-order-value](https://www.roller.software/blog/how-to-increase-average-order-value) | border (32), vertical-align (30), line-height (30), margin-top (30), margin-bottom (30), width (8), white-space-collapse (8), border-collapse (2), font-weight (2) | line-height, cell border, table size and position | Same as live |

### Batch 35

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [how-to-increase-online-sales](https://www.roller.software/blog/how-to-increase-online-sales) | font-weight (4) | font-weight | Same as live |
| [how-to-increase-party-bookings-at-your-venue-roller](https://www.roller.software/blog/how-to-increase-party-bookings-at-your-venue-roller) | font-weight (1) | None | Same as live |
| [how-to-manage-peak-periods-venue](https://www.roller.software/blog/how-to-manage-peak-periods-venue) | border (53), vertical-align (51), height (15), width (9), text-align (7), font-weight (3), border-collapse (2), border-image (2) | text-align, font-weight, cell border | Same as live |
| [how-to-master-party-planning-operations](https://www.roller.software/blog/how-to-master-party-planning-operations) | font-size (4), background-color (3), color (3), font-weight (1) | None | Same as live |
| [how-to-open-a-childrens-museum](https://www.roller.software/blog/how-to-open-a-childrens-museum) | font-weight (3) | font-weight | Same as live |
| [how-to-open-a-go-kart-track](https://www.roller.software/blog/how-to-open-a-go-kart-track) | color (6), font-size (5), letter-spacing (1), font-weight (1) | color | Same as live |
| [how-to-open-a-ninja-warrior-gym](https://www.roller.software/blog/how-to-open-a-ninja-warrior-gym) | font-weight (3) | font-weight | Same as live |
| [how-to-prevent-and-manage-refunds](https://www.roller.software/blog/how-to-prevent-and-manage-refunds) | font-weight (5), margin-left (1) | font-weight | Same as live |
| [how-to-price-your-recurring-memberships](https://www.roller.software/blog/how-to-price-your-recurring-memberships) | width (1), float (1), font-weight (1) | image size and position | Same as live |
| [how-to-reduce-no-shows-venue](https://www.roller.software/blog/how-to-reduce-no-shows-venue) | border (13), vertical-align (12), margin-top (12), font-size (10), height (6), width (3), font-weight (3), border-collapse (1), border-image (1), white-space-collapse (1), color (1) | font-size, line-height, font-weight, cell border, table size and position | Same as live |

### Batch 36

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [how-to-respond-to-bad-reviews](https://www.roller.software/blog/how-to-respond-to-bad-reviews) | font-weight (12) | font-weight | Same as live |
| [how-to-respond-to-negative-feedback](https://www.roller.software/blog/how-to-respond-to-negative-feedback) | font-weight (19), height (2), max-width (2), width (2) | font-weight | Same as live |
| [how-to-save-time-and-money-through-data](https://www.roller.software/blog/how-to-save-time-and-money-through-data) | font-weight (6), width (2), border-width (2), border (2), font-size (2), color (1) | font-size, line-height, font-weight, color | Same as live |
| [how-to-sell-tickets-online](https://www.roller.software/blog/how-to-sell-tickets-online) | font-weight (2), font-size (1), color (1) | font-weight | Same as live |
| [how-to-start-a-mini-golf-business](https://www.roller.software/blog/how-to-start-a-mini-golf-business) | font-weight (5), font-size (2), padding (1), background-color (1), color (1) | font-weight | Same as live |
| [how-to-start-a-virtual-reality-business](https://www.roller.software/blog/how-to-start-a-virtual-reality-business) | font-weight (2) | font-weight | Same as live |
| [how-to-start-an-axe-throwing-business](https://www.roller.software/blog/how-to-start-an-axe-throwing-business) | color (7), font-size (1), font-weight (1) | font-weight | Same as live |
| [how-to-turn-interest-into-party-bookings](https://www.roller.software/blog/how-to-turn-interest-into-party-bookings) | color (4), font-size (3), background-color (3), font-weight (2) | font-weight | Same as live |
| [how-to-use-qr-codes-to-streamline-your-venue](https://www.roller.software/blog/how-to-use-qr-codes-to-streamline-your-venue) | font-weight (13) | font-weight | Same as live |
| [how-to-welcome-your-guests](https://www.roller.software/blog/how-to-welcome-your-guests) | font-weight (2), width (2), border-width (2), border (2) | font-weight | Same as live |

### Batch 37

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [how-waivers-help-protect-and-grow](https://www.roller.software/blog/how-waivers-help-protect-and-grow) | font-weight (1) | font-weight | Same as live |
| [how-weather-affects-attractions-industry](https://www.roller.software/blog/how-weather-affects-attractions-industry) | None | None | Same as live |
| [how-your-venue-can-increase-sales-and-reduce-costs](https://www.roller.software/blog/how-your-venue-can-increase-sales-and-reduce-costs) | background-color (26), font-size (21), color (6), text-align (2) | color | Same as live |
| [human-machine-learning-data](https://www.roller.software/blog/human-machine-learning-data) | font-size (13), font-weight (11), color (2), text-decoration (1), text-align (1) | color, text-align | Same as live |
| [iaapa-2023-highlights](https://www.roller.software/blog/iaapa-2023-highlights) | font-weight (5), height (4), max-width (4), width (4) | font-weight | Same as live |
| [iaapa-europe-2025-recap](https://www.roller.software/blog/iaapa-europe-2025-recap) | None | None | Same as live |
| [iaapa-expo-2022-highlights](https://www.roller.software/blog/iaapa-expo-2022-highlights) | font-weight (13), height (3), max-width (3), width (3) | font-weight | Same as live |
| [iaapa-expo-2024-recap](https://www.roller.software/blog/iaapa-expo-2024-recap) | width (9), height (9), max-width (9), text-align (8), font-size (7), color (7), position (1), overflow (1), padding (1), min-width (1), display (1), margin (1), font-weight (1) | text-align | Same as live |
| [iaapa-expo-2025-recap](https://www.roller.software/blog/iaapa-expo-2025-recap) | font-weight (4), font-size (1) | font-weight | Same as live |
| [iaapa-expo-2026-recap](https://www.roller.software/blog/iaapa-expo-2026-recap) | white-space-collapse (9), width (1), height (1), max-width (1) | None | Same as live |

### Batch 38

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [iaapa-expo-asia](https://www.roller.software/blog/iaapa-expo-asia) | height (4), max-width (4), width (4) | None | Same as live |
| [iaapa-expo-asia-2025-recap](https://www.roller.software/blog/iaapa-expo-asia-2025-recap) | None | None | Same as live |
| [iaapa-expo-europe-2024-recap](https://www.roller.software/blog/iaapa-expo-europe-2024-recap) | font-size (6), color (6), font-weight (4), background-color (4), width (2), height (2), max-width (2), text-align (2) | text-align, font-size, line-height, font-weight | Same as live |
| [iaapa-expo-europe-2026-recap](https://www.roller.software/blog/iaapa-expo-europe-2026-recap) | font-weight (3), white-space-collapse (1) | font-weight | Same as live |
| [iaapa-expo-europe-all-the-roller-highlights](https://www.roller.software/blog/iaapa-expo-europe-all-the-roller-highlights) | height (3), max-width (3), width (3) | None | Same as live |
| [iaapa-fec-summit](https://www.roller.software/blog/iaapa-fec-summit) | font-weight (9), height (2), max-width (2), width (2) | font-weight | Same as live |
| [iaapa-fec-summit-2024](https://www.roller.software/blog/iaapa-fec-summit-2024) | font-weight (5), font-style (2) | font-weight, font-style | Same as live |
| [iaapa-fec-summit-2025-recap](https://www.roller.software/blog/iaapa-fec-summit-2025-recap) | text-align (5), font-size (3), color (3), width (3), height (3), max-width (3), font-weight (1) | text-align | Same as live |
| [iaapa-fec-summit-2026-recap](https://www.roller.software/blog/iaapa-fec-summit-2026-recap) | font-weight (4) | font-weight | Same as live |
| [iatp-2023-top-learnings](https://www.roller.software/blog/iatp-2023-top-learnings) | height (3), max-width (3), width (3), margin-left (3), margin-right (3), display (3), font-weight (2), font-style (1), font-size (1) | font-size, font-style, font-weight, image size and position | Same as live |

### Batch 39

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [iatp-2024-recap](https://www.roller.software/blog/iatp-2024-recap) | font-weight (12), text-align (3), font-size (1), color (1), width (1), height (1), max-width (1) | text-align, font-weight | Same as live |
| [iatp-2025-recap](https://www.roller.software/blog/iatp-2025-recap) | letter-spacing (3), height (2), max-width (2), width (2) | None | Same as live |
| [iatp-2026-recap](https://www.roller.software/blog/iatp-2026-recap) | white-space-collapse (2), font-weight (1) | None | Same as live |
| [ice-rink-business-guide](https://www.roller.software/blog/ice-rink-business-guide) | border (41), color (5), line-height (5), font-size (3), border-collapse (2), table-layout (2), margin-left (2), margin-right (2), font-weight (1) | line-height, color, font-size, cell border | Same as live |
| [ice-skating-rink-franchise](https://www.roller.software/blog/ice-skating-rink-franchise) | vertical-align (35), border (35), color (24), text-align (10), height (7), font-size (3), border-style (2), border-collapse (2), letter-spacing (2), white-space-collapse (1), font-weight (1) | color, text-align, font-size, line-height, cell border | Same as live |
| [identifying-key-performance-metrics-of-successful-membership-programs](https://www.roller.software/blog/identifying-key-performance-metrics-of-successful-membership-programs) | None | None | Same as live |
| [immersive-experience](https://www.roller.software/blog/immersive-experience) | None | None | Same as live |
| [improve-your-guest-experience-by-migrating-to-an-all-in-one-software](https://www.roller.software/blog/improve-your-guest-experience-by-migrating-to-an-all-in-one-software) | font-weight (2), text-decoration (1) | font-weight, text-decoration | Same as live |
| [in-app-help](https://www.roller.software/blog/in-app-help) | background-color (10), font-size (5), color (5), font-family (4), font-weight (4), width (2), line-height (1) | color, font-size, font-weight, font-family | Same as live |
| [in-app-help-resources](https://www.roller.software/blog/in-app-help-resources) | background-color (18), font-size (5), font-family (5), color (4), font-weight (4), width (2), line-height (1), text-align (1), margin (1) | color, text-align, font-family, background-color, margin, font-size, font-weight | Same as live |

### Batch 40

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [increase-conversions-decrease-fraud-roller-payments](https://www.roller.software/blog/increase-conversions-decrease-fraud-roller-payments) | font-weight (16), background-color (1), font-size (1) | font-weight | Same as live |
| [increase-party-bookings-roller-analytics](https://www.roller.software/blog/increase-party-bookings-roller-analytics) | font-size (5), background-color (4), color (4), width (2), border-width (2), border (2), font-weight (2) | font-weight, font-size | Same as live |
| [indoor-playground-franchise](https://www.roller.software/blog/indoor-playground-franchise) | font-weight (2), background-color (2), border-collapse (1), table-layout (1), margin-left (1), margin-right (1), border (1) | font-weight | Same as live |
| [indoor-playground-software-buyers-guide](https://www.roller.software/blog/indoor-playground-software-buyers-guide) | font-weight (2) | font-weight | Same as live |
| [industry-benchmarks-with-roller-iq](https://www.roller.software/blog/industry-benchmarks-with-roller-iq) | font-weight (4) | font-weight | Same as live |
| [industry-influencers](https://www.roller.software/blog/industry-influencers) | font-weight (23) | font-weight | Same as live |
| [industry-podcasts](https://www.roller.software/blog/industry-podcasts) | font-weight (16) | font-weight | Same as live |
| [inga-latham-joins-roller-as-chief-product-officer](https://www.roller.software/blog/inga-latham-joins-roller-as-chief-product-officer) | color (1) | color | Same as live |
| [insights-from-aalara-leveraging-data-driven-strategies-for-growth](https://www.roller.software/blog/insights-from-aalara-leveraging-data-driven-strategies-for-growth) | color (15), font-size (12), height (1), max-width (1), width (1) | font-size, color, line-height, letter-spacing | Same as live |
| [insights-from-sk8-expo-2024](https://www.roller.software/blog/insights-from-sk8-expo-2024) | font-weight (4) | font-weight | Same as live |

### Batch 41

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [insights-from-the-aip-awards-elevating-indoor-play-centers-in-the-uk](https://www.roller.software/blog/insights-from-the-aip-awards-elevating-indoor-play-centers-in-the-uk) | font-size (6), text-align (5), font-weight (5), background-color (3), color (3) | text-align, font-weight | Same as live |
| [integrated-vs-non-integrated-payments](https://www.roller.software/blog/integrated-vs-non-integrated-payments) | font-weight (19) | font-weight | Same as live |
| [international-bowl-expo-2023](https://www.roller.software/blog/international-bowl-expo-2023) | height (3), max-width (3), width (3) | None | Same as live |
| [introducing-roller-academy](https://www.roller.software/blog/introducing-roller-academy) | color (10), text-align (7), font-weight (2), font-size (1) | font-weight, text-align | Same as live |
| [is-fraud-getting-the-best-of-your-venue](https://www.roller.software/blog/is-fraud-getting-the-best-of-your-venue) | font-size (4), font-weight (1) | font-weight, font-size, line-height | Same as live |
| [is-your-attractions-ticketing-software-doing-everything-you-need-it-to](https://www.roller.software/blog/is-your-attractions-ticketing-software-doing-everything-you-need-it-to) | font-weight (1) | None | Same as live |
| [is-your-software-helping-or-holding-back-your-attractions-or-entertainment-venue](https://www.roller.software/blog/is-your-software-helping-or-holding-back-your-attractions-or-entertainment-venue) | font-size (20), color (7), font-family (1), text-align (1) | color, font-family | Same as live |
| [is-your-venues-hardware-sabotaging-your-guest-experience](https://www.roller.software/blog/is-your-venues-hardware-sabotaging-your-guest-experience) | None | None | Same as live |
| [its-all-different-now-how-your-guests-expectations-have-changed](https://www.roller.software/blog/its-all-different-now-how-your-guests-expectations-have-changed) | font-size (5), color (4), text-decoration (4), margin-left (1), margin-right (1), display (1) | color, text-decoration | Same as live; one picture no longer loads on live either, so it is left out |
| [jan-2021-product-updates](https://www.roller.software/blog/jan-2021-product-updates) | font-size (4), position (1), overflow (1), width (1), height (1), padding (1), min-width (1), display (1), margin (1), max-width (1) | None | Same as live |

### Batch 42

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [july-2022-product-updates](https://www.roller.software/blog/july-2022-product-updates) | font-size (13), position (1), overflow (1), width (1), height (1), padding (1), min-width (1), display (1), margin (1), max-width (1), font-weight (1) | None | Same as live |
| [july-product-update-video](https://www.roller.software/blog/july-product-update-video) | position (3), width (2), height (2), overflow (2), max-width (2), margin (2), padding (1), max-height (1), min-width (1), display (1), padding-bottom (1), top (1), left (1), border (1) | None | Same as live |
| [jump-in-sales-bounces-through-self-serve-kiosks](https://www.roller.software/blog/jump-in-sales-bounces-through-self-serve-kiosks) | font-weight (23), font-size (21), line-height (18), color (4), width (1) | line-height, font-size, color | Same as live |
| [jump-inc-jumps-to-success-with-roller](https://www.roller.software/blog/jump-inc-jumps-to-success-with-roller) | font-size (32), line-height (30), color (5) | font-size, line-height, color | Same as live |
| [jumping-rolling-gravity-zone](https://www.roller.software/blog/jumping-rolling-gravity-zone) | font-size (8), line-height (6), color (3), font-weight (1), text-align (1) | color, text-align | Same as live |
| [june-2021-product-updates](https://www.roller.software/blog/june-2021-product-updates) | font-size (3), background-color (2), position (1), overflow (1), width (1), height (1), padding (1), min-width (1), display (1), margin (1), max-width (1), max-height (1), font-weight (1) | None | Same as live |
| [kart-expo-2025-recap](https://www.roller.software/blog/kart-expo-2025-recap) | width (4), height (4), max-width (4), text-align (1) | text-align | Same as live |
| [kart-expo-2026-recap](https://www.roller.software/blog/kart-expo-2026-recap) | letter-spacing (2), color (1) | color | Same as live |
| [keep-the-energy-high-7-ways-to-create-a-culture-of-enthusiasm](https://www.roller.software/blog/keep-the-energy-high-7-ways-to-create-a-culture-of-enthusiasm) | color (3), font-weight (2) | color | Same as live |
| [key-takeaways-and-insights-from-iaapa-expo-asia](https://www.roller.software/blog/key-takeaways-and-insights-from-iaapa-expo-asia) | font-weight (3), font-size (1), background-color (1), color (1), text-align (1) | font-size, line-height, text-align, font-weight | Same as live |

### Batch 43

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [key-theme-park-management-software-you-should-be-investing-in](https://www.roller.software/blog/key-theme-park-management-software-you-should-be-investing-in) | None | None | Same as live |
| [know-your-guests](https://www.roller.software/blog/know-your-guests) | font-weight (3), font-size (1) | font-size, line-height, letter-spacing, font-weight | Same as live |
| [land-leisure-and-tourism-show-2024-recap](https://www.roller.software/blog/land-leisure-and-tourism-show-2024-recap) | font-size (4), color (4), width (4), height (4), max-width (4), text-align (4), font-weight (3) | text-align | Same as live |
| [land-leisure-and-tourism-show-2025-recap](https://www.roller.software/blog/land-leisure-and-tourism-show-2025-recap) | letter-spacing (1), font-weight (1) | font-weight | Same as live |
| [laser-tag-business](https://www.roller.software/blog/laser-tag-business) | border (33), font-size (14), color (4), border-collapse (3), table-layout (3), margin-left (3), margin-right (3), text-decoration (1), font-weight (1) | font-size, line-height, color, cell border | Same as live |
| [laser-tag-software-buyers-guide](https://www.roller.software/blog/laser-tag-software-buyers-guide) | vertical-align (15), border (15), color (11), height (5), text-align (3), font-weight (3), border-style (1), border-collapse (1) | color, text-align, font-weight, cell border | Same as live |
| [latest-innovations-in-entertainment-tech](https://www.roller.software/blog/latest-innovations-in-entertainment-tech) | font-weight (8), font-size (2), width (1), border-width (1), border (1), background-color (1), color (1) | font-weight | Same as live |
| [laughing-ducks](https://www.roller.software/blog/laughing-ducks) | None | None | Same as live |
| [lazer-blaze](https://www.roller.software/blog/lazer-blaze) | width (6), border-width (6), border (6), color (4), font-weight (3), font-size (3) | font-size, font-weight, color | Same as live |
| [learn-from-vacation-rentals](https://www.roller.software/blog/learn-from-vacation-rentals) | None | None | Same as live |

### Batch 44

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [leveraging-data-technology](https://www.roller.software/blog/leveraging-data-technology) | None | None | Same as live |
| [lollipops-playland-increases-sales-with-roller](https://www.roller.software/blog/lollipops-playland-increases-sales-with-roller) | font-weight (4) | font-weight | Same as live |
| [look-whos-talking-leveraging-the-power-of-word-of-mouth](https://www.roller.software/blog/look-whos-talking-leveraging-the-power-of-word-of-mouth) | font-size (2) | None | Same as live |
| [loyalty-is-the-growth-strategy-you-cant-ignore](https://www.roller.software/blog/loyalty-is-the-growth-strategy-you-cant-ignore) | font-weight (5) | font-weight | Same as live |
| [loyalty-playbook-webinar-how-to-turn-one-time-visitors-into-regulars](https://www.roller.software/blog/loyalty-playbook-webinar-how-to-turn-one-time-visitors-into-regulars) | white-space-collapse (2), font-size (1), font-weight (1), letter-spacing (1), position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | font-size, font-weight, letter-spacing | Same as live |
| [loyalty-programs](https://www.roller.software/blog/loyalty-programs) | font-size (3), color (3), font-weight (2) | font-weight | Same as live |
| [lumos-creates-a-seamless-guest-experience](https://www.roller.software/blog/lumos-creates-a-seamless-guest-experience) | color (15), border (12), width (11), margin (9), line-height (9), border-width (6), height (5), text-align (4), vertical-align (3), font-weight (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), background-color (1) | font-weight, text-align, line-height, table size and position | Same as live |
| [magic-metrics-the-data-points-you-need-to-know](https://www.roller.software/blog/magic-metrics-the-data-points-you-need-to-know) | font-weight (6), font-size (3) | font-weight, font-size, line-height, letter-spacing | Same as live |
| [make-the-best-first-impression](https://www.roller.software/blog/make-the-best-first-impression) | font-size (1), font-weight (1) | font-size, line-height, font-weight | Same as live |
| [managing-multiple-venues](https://www.roller.software/blog/managing-multiple-venues) | width (7), font-weight (4), letter-spacing (2) | font-weight | Same as live |

### Batch 45

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [managing-risk](https://www.roller.software/blog/managing-risk) | font-weight (4), height (1), max-width (1), width (1), margin-left (1), margin-right (1), display (1) | font-weight, image size and position | Same as live |
| [mandy-gooch-smith-joins-roller-as-chief-performance-officer](https://www.roller.software/blog/mandy-gooch-smith-joins-roller-as-chief-performance-officer) | color (1) | color | Same as live |
| [march-2021-product-updates](https://www.roller.software/blog/march-2021-product-updates) | font-weight (5), font-size (4), position (1), overflow (1), width (1), height (1), padding (1), min-width (1), display (1), margin (1), max-width (1), max-height (1) | font-size, font-weight, line-height | Same as live |
| [march-2023-product-updates](https://www.roller.software/blog/march-2023-product-updates) | width (7), height (7), max-width (7), display (6), margin-left (5), margin-right (5), font-weight (2), position (1), overflow (1), padding (1), min-width (1), margin (1) | font-weight, image size and position | Same as live |
| [marketing-strategies-for-escape-room-growth](https://www.roller.software/blog/marketing-strategies-for-escape-room-growth) | font-weight (5) | font-weight | Same as live |
| [marketing-to-gen-z](https://www.roller.software/blog/marketing-to-gen-z) | font-weight (14), width (6) | font-weight | Same as live |
| [mastering-branding-basics](https://www.roller.software/blog/mastering-branding-basics) | font-weight (16) | font-weight | Same as live |
| [mastering-capacity-planning](https://www.roller.software/blog/mastering-capacity-planning) | font-weight (10), font-size (3) | font-weight, font-size, line-height | Same as live |
| [mastering-resource-availability-in-attractions](https://www.roller.software/blog/mastering-resource-availability-in-attractions) | font-size (5), background-color (3), color (3), font-weight (1) | font-size | Same as live |
| [mastering-shift-scheduling-strategies-for-attraction-venues](https://www.roller.software/blog/mastering-shift-scheduling-strategies-for-attraction-venues) | font-weight (4) | font-weight | Same as live |

### Batch 46

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [maximize-revenue-with-smart-upselling](https://www.roller.software/blog/maximize-revenue-with-smart-upselling) | font-weight (2), width (2), border-width (2), border (2), font-size (1), color (1), font-family (1), background-color (1) | font-size, line-height, font-family, font-weight | Same as live |
| [maximizing-birthday-party-bookings-at-fecs](https://www.roller.software/blog/maximizing-birthday-party-bookings-at-fecs) | color (14) | color | Same as live |
| [may-2021-product-updates](https://www.roller.software/blog/may-2021-product-updates) | background-color (5), font-size (2), font-weight (2), position (1), overflow (1), width (1), height (1), padding (1), min-width (1), display (1), margin (1), max-width (1), max-height (1), font-family (1) | None | Same as live |
| [may-2024-product-updates](https://www.roller.software/blog/may-2024-product-updates) | width (9), height (5), max-width (5), border-width (4), border (4), display (3), margin-left (2), margin-right (2), font-weight (2), position (1), overflow (1), padding (1), min-width (1), margin (1) | font-weight, image size and position | Same as live |
| [may-2025-product-updates](https://www.roller.software/blog/may-2025-product-updates) | color (4), font-size (2), position (1), overflow (1), width (1), height (1), padding (1), min-width (1), display (1), margin (1), max-width (1), background-color (1) | color | Same as live |
| [medieval-attraction-kryal-castle-increases-sales-with-roller](https://www.roller.software/blog/medieval-attraction-kryal-castle-increases-sales-with-roller) | font-weight (9), position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | font-weight | Same as live |
| [melbourne-cable-park](https://www.roller.software/blog/melbourne-cable-park) | text-align (27), width (17), font-weight (11), padding (10), border (5), max-width (3), border-width (3), overflow-x (2), margin-left (2), margin-right (2), border-collapse (2), table-layout (2), position (1), overflow (1), height (1), min-width (1), display (1), margin (1), font-size (1), color (1) | font-weight, text-align, font-size, color, cell padding | Same as live, except that the table columns use the widths the editor set and are a little wider |
| [member-experience](https://www.roller.software/blog/member-experience) | font-weight (1), font-size (1) | font-weight | Same as live |
| [member-journey-map](https://www.roller.software/blog/member-journey-map) | font-weight (2), width (1) | font-weight | Same as live |
| [membership-benefits-ideas](https://www.roller.software/blog/membership-benefits-ideas) | font-weight (34), width (2) | font-weight | Same as live |

### Batch 47

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [membership-insights-2026-benchmark-report](https://www.roller.software/blog/membership-insights-2026-benchmark-report) | None | None | Same as live |
| [membership-insights-from-the-2027-attractions-industry-benchmark-report](https://www.roller.software/blog/membership-insights-from-the-2027-attractions-industry-benchmark-report) | font-weight (3), width (1), border-width (1), border (1), white-space-collapse (1) | font-weight | Same as live |
| [membership-program-mistakes-attraction-venues](https://www.roller.software/blog/membership-program-mistakes-attraction-venues) | border (9), vertical-align (8), white-space-collapse (7), height (4), width (3), text-align (2), border-collapse (1), border-image (1), font-weight (1) | text-align, cell border | Same as live |
| [membership-survey-questions](https://www.roller.software/blog/membership-survey-questions) | font-weight (13) | font-weight | Same as live |
| [memberships-and-loyalty-programs-why-the-best-run-both](https://www.roller.software/blog/memberships-and-loyalty-programs-why-the-best-run-both) | font-weight (2) | font-weight | Same as live |
| [memberships-drive-ideas](https://www.roller.software/blog/memberships-drive-ideas) | font-weight (12), width (3), margin-left (3), margin-right (3), display (3) | font-weight, image size and position | Same as live |
| [message-from-our-ceo](https://www.roller.software/blog/message-from-our-ceo) | background-color (1), font-size (1) | font-size | Same as live |
| [millennials-travel-trends-and-statistics](https://www.roller.software/blog/millennials-travel-trends-and-statistics) | font-weight (14), width (3), margin-left (3), margin-right (3), display (3) | font-weight, image size and position | Same as live |
| [miniature-golf-business-guide](https://www.roller.software/blog/miniature-golf-business-guide) | border (19), width (19), font-weight (16), padding (6), color (5), border-collapse (1), table-layout (1), margin-left (1), margin-right (1) | font-weight, cell border, cell padding | Same as live |
| [miniature-golf-franchise-guide](https://www.roller.software/blog/miniature-golf-franchise-guide) | border (22), font-size (9), color (4), font-weight (2), border-collapse (1), table-layout (1), margin-left (1), margin-right (1) | font-weight, color, font-size, cell border | Same as live |

### Batch 48

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [mobile-food-and-beverage-ordering](https://www.roller.software/blog/mobile-food-and-beverage-ordering) | width (3), height (2), max-width (2), margin-left (2), margin-right (2), display (2), font-weight (2), font-size (1), border-width (1), border (1) | font-size, line-height, letter-spacing, font-weight, image size and position | Same as live |
| [mopa-drives-advocacy](https://www.roller.software/blog/mopa-drives-advocacy) | font-weight (1) | font-weight | Same as live |
| [museum-of-play-and-art-expands-admission-offerings-with-roller](https://www.roller.software/blog/museum-of-play-and-art-expands-admission-offerings-with-roller) | font-weight (2) | font-weight | Same as live |
| [museum-software-guide](https://www.roller.software/blog/museum-software-guide) | vertical-align (18), border (18), color (16), height (6), width (4), text-align (3), font-weight (2), border-style (1), border-collapse (1) | color, text-align, font-weight, cell border | Same as live |
| [must-have-self-service-guest-experiences](https://www.roller.software/blog/must-have-self-service-guest-experiences) | font-size (31), background-color (30), color (30), font-weight (6), width (3), border-width (3), border (3), text-align (1), background-image (1) | font-weight, font-size, line-height, text-align | Same as live |
| [native-language-support](https://www.roller.software/blog/native-language-support) | height (1), max-width (1), width (1), font-weight (1) | font-weight | Same as live |
| [navigating-wage-increases-in-the-attractions-industry](https://www.roller.software/blog/navigating-wage-increases-in-the-attractions-industry) | font-weight (2), font-size (2), color (1), font-family (1), background-color (1) | font-weight, font-size, font-family | Same as live |
| [new-log-app-launchpad-sept2019](https://www.roller.software/blog/new-log-app-launchpad-sept2019) | background-color (26), width (2), line-height (1), color (1) | color | Same as live |
| [new-pos-customer-search-sept2019](https://www.roller.software/blog/new-pos-customer-search-sept2019) | background-color (3), width (2), line-height (1), color (1), height (1), max-width (1) | color | Same as live |
| [nikito-returns-to-roller](https://www.roller.software/blog/nikito-returns-to-roller) | color (15), border (10), width (9), margin (9), line-height (9), height (5), text-align (4), border-width (4), vertical-align (3), font-size (2), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), background-color (1), font-weight (1) | text-align, line-height, font-size, font-weight, table size and position | Same as live |

### Batch 49

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [ninja-warrior-franchise-guide](https://www.roller.software/blog/ninja-warrior-franchise-guide) | border (22), font-size (4), font-weight (4), color (4), text-align (3), letter-spacing (2), border-collapse (1), table-layout (1), margin-left (1), margin-right (1), text-decoration (1) | text-align, font-weight, color, font-size, line-height, cell border | Same as live |
| [nka-highlights](https://www.roller.software/blog/nka-highlights) | font-weight (5) | font-weight | Same as live |
| [november-2022-product-updates](https://www.roller.software/blog/november-2022-product-updates) | font-weight (35), position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | font-weight | Same as live |
| [november-2024-product-updates](https://www.roller.software/blog/november-2024-product-updates) | font-weight (2), position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | font-weight | Same as live |
| [november-product-updates](https://www.roller.software/blog/november-product-updates) | font-weight (2), font-family (2), font-size (1), line-height (1), color (1), position (1), overflow (1), width (1), height (1), padding (1), min-width (1), display (1), margin (1), max-width (1) | font-size, color, line-height, font-weight, font-family | Same as live |
| [nurturing-growth-in-your-play-center-business](https://www.roller.software/blog/nurturing-growth-in-your-play-center-business) | font-weight (5), width (3), border-width (3), border (3), color (2), font-size (2), background-color (1) | font-weight, color | Same as live |
| [oakvale](https://www.roller.software/blog/oakvale) | width (3), border-width (3), border (3), font-size (1) | font-size, line-height, letter-spacing | Same as live |
| [oakvale-wildlife-park-saves-time-resources-and-labor-by-switching-to-roller](https://www.roller.software/blog/oakvale-wildlife-park-saves-time-resources-and-labor-by-switching-to-roller) | font-size (2) | font-size | Same as live |
| [obstacle-course-franchise](https://www.roller.software/blog/obstacle-course-franchise) | border (10), font-size (5), color (5), letter-spacing (3), text-align (3), font-weight (3), border-collapse (1), table-layout (1), margin-left (1), margin-right (1) | text-align, font-weight, font-size, color, line-height, cell border | Same as live |
| [october-product-updates](https://www.roller.software/blog/october-product-updates) | font-family (4), font-weight (2), font-size (1), line-height (1), color (1), position (1), overflow (1), width (1), height (1), padding (1), min-width (1), display (1), margin (1), max-width (1) | font-size, color, line-height, font-weight, font-family | Same as live |

### Batch 50

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [one-time-passwords](https://www.roller.software/blog/one-time-passwords) | font-weight (1) | font-weight | Same as live |
| [online-accounts](https://www.roller.software/blog/online-accounts) | width (5), border-width (4), border (4), font-weight (4), height (1), max-width (1) | font-weight | Same as live |
| [online-booking-insights-from-the-2025-pulse-report](https://www.roller.software/blog/online-booking-insights-from-the-2025-pulse-report) | font-weight (3) | font-weight | Same as live |
| [online-booking-insights-from-the-2027-attractions-industry-benchmark-report](https://www.roller.software/blog/online-booking-insights-from-the-2027-attractions-industry-benchmark-report) | font-weight (3), width (1), border-width (1), border (1), white-space-collapse (1) | font-weight | Same as live |
| [online-checkout-addons](https://www.roller.software/blog/online-checkout-addons) | font-size (3), width (2), height (1), max-width (1), text-align (1), border-width (1), border (1) | font-size, line-height, letter-spacing, text-align | Same as live |
| [online-waiver-systems](https://www.roller.software/blog/online-waiver-systems) | font-weight (18) | font-weight | Same as live |
| [online-waivers](https://www.roller.software/blog/online-waivers) | font-size (1), line-height (1), color (1) | color | Same as live |
| [open-a-roller-skating-rink](https://www.roller.software/blog/open-a-roller-skating-rink) | background-color (12), line-height (7), font-weight (5), color (2), font-size (1) | line-height, font-weight, color | Same as live |
| [open-an-escape-room](https://www.roller.software/blog/open-an-escape-room) | font-weight (2) | font-weight | Same as live |
| [open-indoor-playground](https://www.roller.software/blog/open-indoor-playground) | font-weight (7), background-color (6), font-family (1), font-size (1), line-height (1), color (1) | line-height, color, font-weight | Same as live |

### Batch 51

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [our-commitment-to-the-karting-industry](https://www.roller.software/blog/our-commitment-to-the-karting-industry) | font-weight (4), width (2), border-width (2), border (2) | font-weight | Same as live |
| [over-delivering-your-guest-experience-going-above-and-beyond](https://www.roller.software/blog/over-delivering-your-guest-experience-going-above-and-beyond) | color (4), text-decoration (4), font-size (4) | color, text-decoration | Same as live |
| [overtime-hockey-lanes](https://www.roller.software/blog/overtime-hockey-lanes) | color (15), line-height (13), border (11), width (10), margin (9), height (5), border-width (5), text-align (4), vertical-align (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), background-color (1) | text-align, line-height, table size and position | Same as live |
| [own-the-cost-of-service-recovery](https://www.roller.software/blog/own-the-cost-of-service-recovery) | font-size (21), color (5), background-color (1) | color | Same as live |
| [paqua-park](https://www.roller.software/blog/paqua-park) | width (3), border-width (3), border (3), line-height (3), color (2), font-size (2) | color, font-size, line-height, letter-spacing | Same as live |
| [party-bag-mastery-what-to-include-for-happy-guests-and-repeat-bookings](https://www.roller.software/blog/party-bag-mastery-what-to-include-for-happy-guests-and-repeat-bookings) | font-size (63), background-color (56), color (56), font-weight (26), width (1), border-width (1), border (1) | font-weight, font-size, line-height | Same as live |
| [party-booking-insights-from-the-2025-attractions-industry-benchmark-report](https://www.roller.software/blog/party-booking-insights-from-the-2025-attractions-industry-benchmark-report) | color (4), font-family (4), font-size (4), background-color (4), letter-spacing (4) | font-size, line-height, font-family, letter-spacing | Same as live |
| [party-booking-insights-from-the-2027-attractions-industry-benchmark-report](https://www.roller.software/blog/party-booking-insights-from-the-2027-attractions-industry-benchmark-report) | font-weight (3), width (2), border-width (2), border (2), white-space-collapse (1) | font-weight | Same as live |
| [party-guest-list](https://www.roller.software/blog/party-guest-list) | font-weight (2) | font-weight | Same as live |
| [party-insights-2026-benchmark-report](https://www.roller.software/blog/party-insights-2026-benchmark-report) | None | None | Same as live |

### Batch 52

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [party-packages-that-pop](https://www.roller.software/blog/party-packages-that-pop) | font-weight (3), font-size (1), background-color (1), color (1) | font-weight | Same as live |
| [payment-insights-2026-benchmark-report](https://www.roller.software/blog/payment-insights-2026-benchmark-report) | None | None | Same as live |
| [payment-insights-from-the-2025-attractions-industry-benchmark-report](https://www.roller.software/blog/payment-insights-from-the-2025-attractions-industry-benchmark-report) | font-weight (14), margin (4), padding (4) | font-weight | Same as live |
| [payment-tokenization](https://www.roller.software/blog/payment-tokenization) | font-weight (5), height (2), max-width (2), width (2) | font-weight | Same as live |
| [peak-end-rule](https://www.roller.software/blog/peak-end-rule) | font-size (4), color (2), font-weight (1) | color, font-size, line-height, font-weight | Same as live |
| [pickleball-trend](https://www.roller.software/blog/pickleball-trend) | None | None | Same as live |
| [pigeons-roller-rink-enhances-booking-experience](https://www.roller.software/blog/pigeons-roller-rink-enhances-booking-experience) | font-weight (4), width (2), border-width (2), border (2) | font-weight | Same as live |
| [playcenter-software-guide](https://www.roller.software/blog/playcenter-software-guide) | vertical-align (16), border (16), color (12), height (8), width (3), text-align (2), border-style (1), border-collapse (1), font-weight (1) | color, text-align, font-weight, cell border | Same as live |
| [playground-design-ideas](https://www.roller.software/blog/playground-design-ideas) | None | None | Same as live |
| [playground-surfacing-options](https://www.roller.software/blog/playground-surfacing-options) | None | None | Same as live |

### Batch 53

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [point-of-sale-analytics](https://www.roller.software/blog/point-of-sale-analytics) | border (25), text-align (4), font-size (2), color (2), font-weight (2), border-collapse (1), table-layout (1), margin-left (1), margin-right (1), position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | text-align, font-weight, cell border | Same as live |
| [point-of-sale-marketing](https://www.roller.software/blog/point-of-sale-marketing) | font-weight (11) | font-weight | Same as live |
| [point-of-sale-reports](https://www.roller.software/blog/point-of-sale-reports) | font-weight (21), width (5), text-align (3), color (2), margin-left (1), margin-right (1), display (1) | font-weight, color, image size and position | Same as live |
| [point-of-sale-vs-point-of-purchase](https://www.roller.software/blog/point-of-sale-vs-point-of-purchase) | font-weight (1) | font-weight | Same as live |
| [pos-features](https://www.roller.software/blog/pos-features) | width (2), display (2), position (1), overflow (1), height (1), padding (1), max-width (1), min-width (1), margin (1), margin-left (1), margin-right (1) | image size and position | Same as live |
| [pos-fees](https://www.roller.software/blog/pos-fees) | font-size (1), background-color (1), color (1), width (1), border-width (1), border (1), font-weight (1) | font-weight | Same as live |
| [pos-smart-menu-release](https://www.roller.software/blog/pos-smart-menu-release) | font-size (5), color (5), background-color (4), font-family (4), font-weight (4), width (2), line-height (1) | color, font-size, font-weight, font-family | Same as live |
| [pos-terminal-vs-cloud-based-pos](https://www.roller.software/blog/pos-terminal-vs-cloud-based-pos) | text-align (21), background-color (12), font-size (2), color (2), border-collapse (1), table-layout (1), margin-left (1), margin-right (1), border (1) | text-align, background-color, cell background | Same as live |
| [pre-launch-tech-checklist](https://www.roller.software/blog/pre-launch-tech-checklist) | font-weight (19), font-size (2), color (2) | font-weight | Same as live |
| [pricing-software-buyers-guide](https://www.roller.software/blog/pricing-software-buyers-guide) | vertical-align (15), border (15), color (10), height (5), width (4), text-align (3), border-style (1), border-collapse (1), font-weight (1) | color, text-align, font-weight, cell border | Same as live |

### Batch 54

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [pricing-strategy-guide](https://www.roller.software/blog/pricing-strategy-guide) | line-height (18), font-weight (8), background-color (1) | font-weight | Same as live |
| [pricing-strategy-software-guide](https://www.roller.software/blog/pricing-strategy-software-guide) | vertical-align (43), border (43), height (16), color (15), margin-top (12), margin-bottom (12), width (11), text-align (11), border-style (3), border-collapse (3), font-weight (1), letter-spacing (1) | color, text-align, font-weight, cell border | Same as live |
| [prize-redemption](https://www.roller.software/blog/prize-redemption) | None | None | Same as live |
| [product-launch-november-2025](https://www.roller.software/blog/product-launch-november-2025) | font-weight (1), letter-spacing (1) | font-weight | Same as live |
| [profit-boosting-strategies](https://www.roller.software/blog/profit-boosting-strategies) | font-weight (1) | None | Same as live |
| [progressive-checkout-workshop](https://www.roller.software/blog/progressive-checkout-workshop) | position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | None | Same as live |
| [proven-attractions-marketing-ideas](https://www.roller.software/blog/proven-attractions-marketing-ideas) | font-weight (7) | font-weight | Same as live |
| [proven-strategies-to-elevate-visitor-experience](https://www.roller.software/blog/proven-strategies-to-elevate-visitor-experience) | font-weight (12), width (5), border-width (5), border (5) | font-weight | Same as live |
| [queens-london](https://www.roller.software/blog/queens-london) | color (15), border (10), width (9), margin (9), line-height (9), font-weight (6), height (5), text-align (4), border-width (4), vertical-align (3), font-size (2), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), background-color (1) | font-weight, text-align, line-height, font-size, table size and position | Same as live |
| [queue-management-systems](https://www.roller.software/blog/queue-management-systems) | font-weight (1) | font-weight | Same as live |

### Batch 55

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [rage-room-franchise](https://www.roller.software/blog/rage-room-franchise) | font-size (91), border (22), color (4), font-weight (3), text-align (3), letter-spacing (2), border-collapse (1), table-layout (1), margin-left (1), margin-right (1) | text-align, font-size, color, line-height, cell border | Same as live |
| [reduce-shopping-cart-abandonment](https://www.roller.software/blog/reduce-shopping-cart-abandonment) | font-weight (4) | font-weight | Same as live |
| [reduce-wait-times](https://www.roller.software/blog/reduce-wait-times) | font-weight (6) | font-weight | Same as live |
| [repeat-guest-insights-from-the-2027-attractions-industry-benchmark-report](https://www.roller.software/blog/repeat-guest-insights-from-the-2027-attractions-industry-benchmark-report) | width (15), border (13), vertical-align (10), height (4), font-weight (3), border-width (2), text-align (2), border-collapse (1), white-space-collapse (1) | text-align, font-weight, cell border | Same as live |
| [repeat-visitors](https://www.roller.software/blog/repeat-visitors) | font-weight (24), font-size (1), font-family (1) | font-weight, font-size, line-height, font-family | Same as live |
| [reporting-upgrade](https://www.roller.software/blog/reporting-upgrade) | color (6), font-family (6), background-color (5), font-size (4), font-weight (4), text-align (2), margin (2), line-height (1) | color, text-align, font-family, background-color, margin, font-size, font-weight | Same as live |
| [resource-planning](https://www.roller.software/blog/resource-planning) | font-weight (3) | font-weight | Same as live |
| [rest-api](https://www.roller.software/blog/rest-api) | font-size (25), text-align (13), width (1) | font-size, text-align | Same as live |
| [retailtainment](https://www.roller.software/blog/retailtainment) | font-weight (7) | font-weight | Same as live |
| [revenue-boosting-ideas-for-bowling-alleys](https://www.roller.software/blog/revenue-boosting-ideas-for-bowling-alleys) | color (19), white-space-collapse (1) | color | Same as live |

### Batch 56

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [revenue-boosting-ideas-for-trampoline-parks](https://www.roller.software/blog/revenue-boosting-ideas-for-trampoline-parks) | font-weight (5) | font-weight | Same as live |
| [revenue-diversity-how-to-avoid-the-single-stream-trap](https://www.roller.software/blog/revenue-diversity-how-to-avoid-the-single-stream-trap) | font-weight (5) | font-weight | Same as live |
| [revenue-management-for-attractions](https://www.roller.software/blog/revenue-management-for-attractions) | font-weight (1), font-size (1), color (1) | None | Same as live |
| [revenue-streams](https://www.roller.software/blog/revenue-streams) | font-weight (2), font-size (1), color (1) | None | Same as live |
| [revenue-vs-profit-for-attractions-venues](https://www.roller.software/blog/revenue-vs-profit-for-attractions-venues) | color (10), font-weight (6), font-size (5), text-decoration (5) | font-weight, color | Same as live |
| [revolution-payment-methods](https://www.roller.software/blog/revolution-payment-methods) | font-size (20), font-weight (11), color (5), text-align (1) | color, text-align | Same as live |
| [rfid-technology](https://www.roller.software/blog/rfid-technology) | font-size (22), font-weight (1) | font-size, line-height, letter-spacing, font-weight | Same as live |
| [rfid-wristband](https://www.roller.software/blog/rfid-wristband) | font-weight (4), height (1), max-width (1), width (1) | font-weight | Same as live |
| [ride-the-wave-of-wake-park-memberships](https://www.roller.software/blog/ride-the-wave-of-wake-park-memberships) | None | None | Same as live |
| [rink-management-software-guide](https://www.roller.software/blog/rink-management-software-guide) | height (30), vertical-align (28), border (28), color (8), width (7), text-align (4), border-style (2), border-collapse (2), font-weight (1) | color, text-align, font-weight, cell border | Same as live |

### Batch 57

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [rise-of-online-bookings](https://www.roller.software/blog/rise-of-online-bookings) | text-align (22), color (12), font-size (1) | text-align | Same as live |
| [riversport-saved-thousands-annual-operating-costs](https://www.roller.software/blog/riversport-saved-thousands-annual-operating-costs) | width (5), font-weight (4), text-align (4), padding (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), table-layout (1), border (1) | font-weight, text-align, cell padding | Same as live |
| [rock-climbing-gym-franchise](https://www.roller.software/blog/rock-climbing-gym-franchise) | border (22), border-collapse (1), table-layout (1), margin-left (1), margin-right (1), font-weight (1), font-size (1), color (1) | cell border | Same as live |
| [rock-climbing-software-buyers-guide](https://www.roller.software/blog/rock-climbing-software-buyers-guide) | color (21), vertical-align (14), border (14), height (7), width (3), text-align (2), border-style (1), border-collapse (1) | color, text-align, cell border | Same as live |
| [rockstar-climbing-increases-online-sales-by-over-25-after-switching-to-roller](https://www.roller.software/blog/rockstar-climbing-increases-online-sales-by-over-25-after-switching-to-roller) | width (1), border-width (1), border (1) | None | Same as live |
| [roller-acquires-booknow-software](https://www.roller.software/blog/roller-acquires-booknow-software) | font-weight (1), font-size (1), color (1) | font-weight | Same as live |
| [roller-appoints-charlie-marriott-as-president](https://www.roller.software/blog/roller-appoints-charlie-marriott-as-president) | line-height (1) | None | Same as live |
| [roller-completes-soc-1-soc-2-iso-27001-and-pci-dss-audits](https://www.roller.software/blog/roller-completes-soc-1-soc-2-iso-27001-and-pci-dss-audits) | width (13), border (11), vertical-align (10), font-weight (2), border-collapse (1), white-space-collapse (1) | font-weight, cell border | Same as live |
| [roller-features-on-the-2025-capterra-shortlist](https://www.roller.software/blog/roller-features-on-the-2025-capterra-shortlist) | width (1), border-width (1), border (1) | None | Same as live |
| [roller-hq-time-savers](https://www.roller.software/blog/roller-hq-time-savers) | width (3), border-width (3), border (3) | None | Same as live |

### Batch 58

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [roller-introduces-guest-experience-agent](https://www.roller.software/blog/roller-introduces-guest-experience-agent) | letter-spacing (7), font-weight (3) | font-weight | Same as live |
| [roller-investment-luke-finn](https://www.roller.software/blog/roller-investment-luke-finn) | font-size (9), background-color (4), color (1) | color | Same as live |
| [roller-joins-the-deloitte-fast-50-a-true-team-effort](https://www.roller.software/blog/roller-joins-the-deloitte-fast-50-a-true-team-effort) | font-size (3), color (3), line-height (2) | font-size, color | Same as live |
| [roller-karting-safety-features](https://www.roller.software/blog/roller-karting-safety-features) | color (5), font-size (4), letter-spacing (3), font-weight (1) | font-size, color, line-height | Same as live |
| [roller-makes-fec-management-easy-with-integration-to-intercard](https://www.roller.software/blog/roller-makes-fec-management-easy-with-integration-to-intercard) | None | None | Same as live |
| [roller-partner-impact-awards-2026](https://www.roller.software/blog/roller-partner-impact-awards-2026) | width (10), white-space-collapse (6), height (5), max-width (5), border-width (5), border (5) | None | Same as live |
| [roller-partner-program](https://www.roller.software/blog/roller-partner-program) | font-weight (18), font-size (7), color (1) | color | Same as live |
| [roller-partners-with-sprout-to-enhance-the-customer-experience](https://www.roller.software/blog/roller-partners-with-sprout-to-enhance-the-customer-experience) | font-size (1) | None | Same as live |
| [roller-payments-reports](https://www.roller.software/blog/roller-payments-reports) | font-family (6), font-size (5), background-color (5), color (4), font-weight (4), width (2), line-height (1), text-align (1), margin (1) | font-family, color, text-align, background-color, margin, font-size, font-weight | Same as live |
| [roller-ranks-in-the-top-30-of-great-places-to-work](https://www.roller.software/blog/roller-ranks-in-the-top-30-of-great-places-to-work) | None | None | Same as live |

### Batch 59

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [roller-reinforces-customer-first-strategy-with-major-global-support-investments](https://www.roller.software/blog/roller-reinforces-customer-first-strategy-with-major-global-support-investments) | font-weight (1), font-size (1), color (1) | font-weight | Same as live |
| [roller-rink-safety-guide](https://www.roller.software/blog/roller-rink-safety-guide) | font-weight (1), font-size (1), color (1) | font-weight | Same as live |
| [roller-skating-franchise-guide](https://www.roller.software/blog/roller-skating-franchise-guide) | font-size (67), border (22), color (6), text-align (3), letter-spacing (2), border-collapse (1), table-layout (1), margin-left (1), margin-right (1), font-weight (1) | text-align, font-size, color, line-height, cell border | Same as live |
| [roller-wins-brass-ring-award-iaapa-2025](https://www.roller.software/blog/roller-wins-brass-ring-award-iaapa-2025) | font-weight (1) | font-weight | Same as live |
| [rollers-2025-pulse-report-reveals-guest-sentiment](https://www.roller.software/blog/rollers-2025-pulse-report-reveals-guest-sentiment) | font-weight (1), font-size (1), color (1) | font-weight | Same as live |
| [rollers-new-groupon-integration-helps-clients-drive-customer-demand-and-manage-capacity](https://www.roller.software/blog/rollers-new-groupon-integration-helps-clients-drive-customer-demand-and-manage-capacity) | font-weight (4) | None | Same as live |
| [rollerthon-2024](https://www.roller.software/blog/rollerthon-2024) | width (3), border-width (3), border (3), font-size (1) | font-size, line-height, letter-spacing | Same as live |
| [rsa-2025-recap](https://www.roller.software/blog/rsa-2025-recap) | font-weight (1) | font-weight | Same as live |
| [rsa-2026-recap](https://www.roller.software/blog/rsa-2026-recap) | white-space-collapse (1), width (1), height (1) | None | Same as live |
| [rsa-convention](https://www.roller.software/blog/rsa-convention) | font-weight (11), height (3), max-width (3), width (3) | font-weight | Same as live |

### Batch 60

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [safety-first-balancing-crowds-and-fun-during-halloween-events](https://www.roller.software/blog/safety-first-balancing-crowds-and-fun-during-halloween-events) | font-weight (9), color (1), font-family (1), font-size (1), background-color (1) | font-weight, font-family | Same as live |
| [salesforce-reporting](https://www.roller.software/blog/salesforce-reporting) | font-weight (13), width (6) | font-weight | Same as live |
| [scaling-success-how-xp-factory-is-mastering-multi-brand-venue-management](https://www.roller.software/blog/scaling-success-how-xp-factory-is-mastering-multi-brand-venue-management) | width (2), font-weight (1), border-width (1), border (1), position (1), overflow (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | font-weight | Same as live |
| [scaling-success-slick-city-webinar](https://www.roller.software/blog/scaling-success-slick-city-webinar) | width (13), border-width (12), border (12), position (1), overflow (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1), font-size (1), color (1) | None | Same as live |
| [scaling-success-webinar](https://www.roller.software/blog/scaling-success-webinar) | font-size (5), font-weight (4), width (3), color (2), border-width (2), border (2), position (1), overflow (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | font-size, line-height, letter-spacing, font-weight | Same as live |
| [scenic-world-processes-million-annual-guests-roller-payments](https://www.roller.software/blog/scenic-world-processes-million-annual-guests-roller-payments) | width (10), border (5), text-align (5), padding (4), font-weight (4), border-width (4), max-width (2), overflow-x (1), margin-left (1), margin-right (1), border-collapse (1), table-layout (1), color (1), font-family (1), font-size (1), background-color (1), position (1), overflow (1), height (1), min-width (1), display (1), margin (1) | font-weight, text-align, font-family, cell padding | Same as live |
| [schedules-update](https://www.roller.software/blog/schedules-update) | width (4), color (2), background-color (2), font-size (1), line-height (1), position (1), overflow (1), height (1), padding (1), min-width (1), display (1), margin (1), max-width (1), max-height (1) | font-size, color, line-height | Same as live |
| [self-serve-kiosks-benefits](https://www.roller.software/blog/self-serve-kiosks-benefits) | None | None | Same as live |
| [self-service-doesnt-mean-you-have-to-sacrifice-guest-experience](https://www.roller.software/blog/self-service-doesnt-mean-you-have-to-sacrifice-guest-experience) | font-weight (4), font-size (2), background-color (1), color (1) | font-weight | Same as live |
| [self-service-party-management](https://www.roller.software/blog/self-service-party-management) | line-height (19), font-weight (7), background-color (2) | font-weight | Same as live |

### Batch 61

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [seli-2026-recap](https://www.roller.software/blog/seli-2026-recap) | None | None | Same as live |
| [sell-more-tickets-to-your-attractions](https://www.roller.software/blog/sell-more-tickets-to-your-attractions) | width (5), font-weight (2), margin-left (1), margin-right (1), display (1) | font-weight, image size and position | Same as live |
| [selling-on-groupon](https://www.roller.software/blog/selling-on-groupon) | font-weight (4) | font-weight | Same as live |
| [september-2021-product-updates](https://www.roller.software/blog/september-2021-product-updates) | font-size (27), font-weight (18), background-color (16), font-family (15), color (7), position (1), overflow (1), width (1), height (1), padding (1), min-width (1), display (1), margin (1), max-width (1), max-height (1) | font-weight, font-family, color, font-size, line-height | Same as live |
| [september-product-update-video](https://www.roller.software/blog/september-product-update-video) | font-family (9), font-size (1), line-height (1), color (1), position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | color, font-family | Same as live |
| [service-recovery-isnt-about-giving-things-away](https://www.roller.software/blog/service-recovery-isnt-about-giving-things-away) | None | None | Same as live |
| [service-recovery-should-make-you-money-not-cost-you](https://www.roller.software/blog/service-recovery-should-make-you-money-not-cost-you) | font-weight (1) | font-weight | Same as live |
| [seven-new-theme-park-industry-trends-and-statistics](https://www.roller.software/blog/seven-new-theme-park-industry-trends-and-statistics) | font-size (77), background-color (71), color (71), font-weight (3) | font-size, line-height, font-weight | Same as live |
| [should-you-be-texting-your-guests](https://www.roller.software/blog/should-you-be-texting-your-guests) | font-size (33), padding-left (1) | padding-left | Same as live |
| [should-you-charge-guests-to-skip-the-line](https://www.roller.software/blog/should-you-charge-guests-to-skip-the-line) | None | None | Same as live |

### Batch 62

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [simplify-operations-with-self-service](https://www.roller.software/blog/simplify-operations-with-self-service) | font-size (38), background-color (35), color (35), font-weight (3) | font-weight, font-size, line-height | Same as live |
| [six-benefits-of-rfid-wristbands-for-your-water-park](https://www.roller.software/blog/six-benefits-of-rfid-wristbands-for-your-water-park) | None | None | Same as live |
| [sk8-expo-2025-recap](https://www.roller.software/blog/sk8-expo-2025-recap) | font-size (1), color (1), width (1), height (1), max-width (1) | image size and position | Same as live |
| [sk8-expo-2026-recap](https://www.roller.software/blog/sk8-expo-2026-recap) | None | None | Same as live |
| [skating-rink-attraction-ideas-with-strong-roi-potential](https://www.roller.software/blog/skating-rink-attraction-ideas-with-strong-roi-potential) | font-weight (22) | font-weight | Same as live |
| [skating-rink-membership-program-ideas](https://www.roller.software/blog/skating-rink-membership-program-ideas) | letter-spacing (2), font-weight (2) | None | Same as live |
| [skating-rink-party-packages](https://www.roller.software/blog/skating-rink-party-packages) | font-weight (2) | font-weight | Same as live |
| [skyline-enterprises-goes-live-with-roller-to-drive-customer-experience](https://www.roller.software/blog/skyline-enterprises-goes-live-with-roller-to-drive-customer-experience) | font-size (19), line-height (14), color (3) | font-size | Same as live |
| [smart-strategies-to-protect-your-revenue](https://www.roller.software/blog/smart-strategies-to-protect-your-revenue) | font-weight (5), font-size (1), color (1), width (1), border-width (1), border (1) | font-weight | Same as live |
| [smarter-support-with-roller-iq](https://www.roller.software/blog/smarter-support-with-roller-iq) | font-weight (3) | font-weight | Same as live |

### Batch 63

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [smooth-operator-workshop-melbourne-recap](https://www.roller.software/blog/smooth-operator-workshop-melbourne-recap) | font-weight (1) | font-weight | Same as live |
| [sms-marketing](https://www.roller.software/blog/sms-marketing) | font-weight (15), width (4), height (3), max-width (3), background-color (1), color (1), font-size (1) | font-weight | Same as live |
| [social-distancing-platform](https://www.roller.software/blog/social-distancing-platform) | width (2), display (1), margin-left (1), margin-right (1), font-family (1) | font-family, image size and position | Same as live |
| [speed-up-checkin-with-streamlined-online-waivers](https://www.roller.software/blog/speed-up-checkin-with-streamlined-online-waivers) | width (3), height (2), max-width (2), margin-left (2), margin-right (2), display (2), border-width (1), border (1) | image size and position | Same as live |
| [sporting-events-evolved](https://www.roller.software/blog/sporting-events-evolved) | None | None | Same as live |
| [staffing-issues](https://www.roller.software/blog/staffing-issues) | font-weight (5) | font-weight | Same as live |
| [start-a-bowling-alley](https://www.roller.software/blog/start-a-bowling-alley) | color (22), font-weight (4), letter-spacing (1) | color, font-weight | Same as live |
| [start-laser-tag-business](https://www.roller.software/blog/start-laser-tag-business) | letter-spacing (29), font-weight (10), color (2), background-color (1) | font-weight, background-color, color | Same as live |
| [start-rock-climbing-business](https://www.roller.software/blog/start-rock-climbing-business) | color (12), font-weight (3), text-decoration (2), font-size (1) | color, text-decoration, font-weight | Same as live |
| [start-soft-play-business](https://www.roller.software/blog/start-soft-play-business) | font-weight (2) | font-weight | Same as live |

### Batch 64

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [start-water-park-business](https://www.roller.software/blog/start-water-park-business) | color (17), white-space-collapse (2), font-weight (1) | color, font-weight | Same as live |
| [staying-agile-and-using-real-time-feedback-to-improve-the-guest-experience](https://www.roller.software/blog/staying-agile-and-using-real-time-feedback-to-improve-the-guest-experience) | None | None | Same as live |
| [stoke-factory-used-roller-capital](https://www.roller.software/blog/stoke-factory-used-roller-capital) | width (7), border-width (7), border (7), color (6), font-weight (2), font-size (2) | font-size, font-weight, color | Same as live |
| [strategic-cost-management-strategies](https://www.roller.software/blog/strategic-cost-management-strategies) | None | None | Same as live |
| [strategies-for-mini-golf-course-business-growth](https://www.roller.software/blog/strategies-for-mini-golf-course-business-growth) | font-weight (6), font-size (3), background-color (2), color (2), width (2), border-width (2), border (2) | font-weight | Same as live |
| [strategies-to-increase-online-revenue](https://www.roller.software/blog/strategies-to-increase-online-revenue) | height (6), max-width (6), width (6), font-weight (2) | font-weight | Same as live |
| [stripe-vs-square](https://www.roller.software/blog/stripe-vs-square) | height (66), width (53), font-weight (4) | font-weight, table size and position | Same as live |
| [stuntwerk-and-aifinity](https://www.roller.software/blog/stuntwerk-and-aifinity) | color (15), border (9), margin (9), line-height (9), width (8), height (5), text-align (4), vertical-align (3), border-width (3), font-size (2), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), background-color (1), letter-spacing (1) | text-align, line-height, letter-spacing, font-size, table size and position | Same as live |
| [sustainability-insights-from-the-2025-pulse-report](https://www.roller.software/blog/sustainability-insights-from-the-2025-pulse-report) | text-align (4), border-collapse (1), table-layout (1), margin-left (1), margin-right (1), border (1), font-weight (1) | text-align, font-weight | Same as live |
| [tag/company-updates/customer-experience-quotes](https://www.roller.software/blog/tag/company-updates/customer-experience-quotes) | font-weight (2), font-size (1) | font-size, line-height, font-weight | Same as live |

### Batch 65

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [tag/company-updates/iaapa-2023](https://www.roller.software/blog/tag/company-updates/iaapa-2023) | None | None | Same as live |
| [tag/trampoline-parks/how-to-open-a-trampoline-park](https://www.roller.software/blog/tag/trampoline-parks/how-to-open-a-trampoline-park) | color (22), line-height (20), border (19), vertical-align (18), margin-top (18), height (9), font-weight (6), width (3), text-align (2), border-collapse (1), border-image (1), font-size (1) | text-align, line-height, font-weight, color, cell border | Same as live |
| [tag/venue-management/capacity-management](https://www.roller.software/blog/tag/venue-management/capacity-management) | font-weight (4), height (2), max-width (2), width (2), margin-left (1), margin-right (1), display (1) | font-weight, image size and position | Same as live |
| [tag/venue-management/how-to-start-a-family-entertainment-buiness](https://www.roller.software/blog/tag/venue-management/how-to-start-a-family-entertainment-buiness) | font-weight (3) | font-weight | Same as live |
| [taking-our-relationship-with-aws-to-new-heights](https://www.roller.software/blog/taking-our-relationship-with-aws-to-new-heights) | font-size (3), background-color (3), font-weight (1) | font-weight | Same as live |
| [the-block-finds-early-success-with-roller](https://www.roller.software/blog/the-block-finds-early-success-with-roller) | font-weight (5) | font-weight | Same as live |
| [the-business-of-fun-is-getting-serious-in-southeast-asia](https://www.roller.software/blog/the-business-of-fun-is-getting-serious-in-southeast-asia) | font-size (20), color (9), background-color (6) | color | Same as live |
| [the-case-for-wooing-your-neighbors](https://www.roller.software/blog/the-case-for-wooing-your-neighbors) | None | None | Same as live |
| [the-correlation-between-guest-feedback-and-employee-performance](https://www.roller.software/blog/the-correlation-between-guest-feedback-and-employee-performance) | color (5), font-weight (2), font-size (1) | color | Same as live |
| [the-cost-of-negative-online-reviews-and-how-to-prevent-them](https://www.roller.software/blog/the-cost-of-negative-online-reviews-and-how-to-prevent-them) | font-size (5), width (2), color (1) | None | Same as live |

### Batch 66

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [the-essential-guide-to-selling-convenience-products-in-attraction-venues](https://www.roller.software/blog/the-essential-guide-to-selling-convenience-products-in-attraction-venues) | font-weight (1) | font-weight | Same as live |
| [the-future-of-convenience-in-the-attractions-industry](https://www.roller.software/blog/the-future-of-convenience-in-the-attractions-industry) | font-size (39), background-color (37), color (36), font-weight (2), text-align (1), width (1), border-width (1), border (1) | font-size, text-align, font-weight | Same as live |
| [the-future-of-virtual-experiences](https://www.roller.software/blog/the-future-of-virtual-experiences) | None | None | Same as live |
| [the-lume](https://www.roller.software/blog/the-lume) | font-size (7), width (5), border-width (3), border (3), height (2), max-width (2), text-align (2), font-weight (1) | font-size, font-weight, line-height, letter-spacing, text-align | Same as live |
| [the-power-of-visual-merchandising-in-attractions](https://www.roller.software/blog/the-power-of-visual-merchandising-in-attractions) | None | None | Same as live |
| [the-recovery-is-more-memorable-than-the-complaint](https://www.roller.software/blog/the-recovery-is-more-memorable-than-the-complaint) | None | None | Same as live |
| [the-rise-of-digital-waivers-insights-from-the-2025-attractions-industry-benchmark-report](https://www.roller.software/blog/the-rise-of-digital-waivers-insights-from-the-2025-attractions-industry-benchmark-report) | font-weight (12), margin (1), padding (1) | font-weight | Same as live |
| [the-silent-killer-of-recurring-memberships](https://www.roller.software/blog/the-silent-killer-of-recurring-memberships) | font-weight (1) | None | Same as live |
| [the-state-of-ticketing-in-the-attractions-sector](https://www.roller.software/blog/the-state-of-ticketing-in-the-attractions-sector) | font-weight (16), background-color (10), font-size (8) | None | Same as live |
| [the-surprising-truth-about-value-perception](https://www.roller.software/blog/the-surprising-truth-about-value-perception) | color (41), font-size (31), padding-left (6), font-weight (1) | color, padding-left | Same as live |

### Batch 67

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [the-top-4-reasons-your-venue-needs-online-checkouts](https://www.roller.software/blog/the-top-4-reasons-your-venue-needs-online-checkouts) | font-weight (52), font-size (13), color (8) | font-size, color | Same as live |
| [theme-park-ideas](https://www.roller.software/blog/theme-park-ideas) | font-weight (9) | font-weight | Same as live |
| [thrillz](https://www.roller.software/blog/thrillz) | width (4), border-width (4), border (4), font-size (2), font-weight (1) | font-size, line-height, letter-spacing, font-weight | Same as live |
| [ticket-pricing-strategies](https://www.roller.software/blog/ticket-pricing-strategies) | font-weight (1), font-size (1), color (1) | font-weight | Same as live |
| [top-5-ways-to-protect-your-venue](https://www.roller.software/blog/top-5-ways-to-protect-your-venue) | None | None | Same as live |
| [top-6-features-covid19](https://www.roller.software/blog/top-6-features-covid19) | color (18), text-decoration (16) | text-decoration, color | Same as live |
| [top-benefits-cloud-vs-premise-software](https://www.roller.software/blog/top-benefits-cloud-vs-premise-software) | font-size (16), color (9), text-align (1) | color, text-align | Same as live |
| [top-insights-from-amusement-360-2024](https://www.roller.software/blog/top-insights-from-amusement-360-2024) | font-weight (5), color (1), font-family (1), font-size (1), background-color (1) | font-weight, font-family | Same as live |
| [top-marketing-tips-for-amusement-parks](https://www.roller.software/blog/top-marketing-tips-for-amusement-parks) | width (7), height (7), max-width (7), font-weight (3), font-size (2), color (2), text-align (1) | text-align, font-weight | Same as live |
| [top-rink-insights-from-skateworld-webinar](https://www.roller.software/blog/top-rink-insights-from-skateworld-webinar) | font-weight (2), position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | font-weight | Same as live |

### Batch 68

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [top-trampoline-park-trends-2025](https://www.roller.software/blog/top-trampoline-park-trends-2025) | font-weight (20) | font-weight | Same as live |
| [top-waterpark-trends-2025](https://www.roller.software/blog/top-waterpark-trends-2025) | font-weight (25) | font-weight | Same as live |
| [touchless-technology](https://www.roller.software/blog/touchless-technology) | font-weight (2) | font-weight | Same as live |
| [trampoline-park-case-studies](https://www.roller.software/blog/trampoline-park-case-studies) | font-weight (8) | None | Same as live |
| [trampoline-park-demographics-and-data-the-latest-insights-august-2019](https://www.roller.software/blog/trampoline-park-demographics-and-data-the-latest-insights-august-2019) | font-size (27), line-height (22), font-weight (6), color (5), width (1), display (1), margin-left (1), margin-right (1), background-color (1), text-align (1) | font-weight, font-size, line-height, image size and position | Same as live |
| [trampoline-park-franchise](https://www.roller.software/blog/trampoline-park-franchise) | border (22), font-size (2), color (2), border-collapse (1), table-layout (1), margin-left (1), margin-right (1), font-weight (1) | cell border | Same as live |
| [trampoline-park-insights-from-the-2025-attractions-industry-benchmark-report](https://www.roller.software/blog/trampoline-park-insights-from-the-2025-attractions-industry-benchmark-report) | font-weight (1) | font-weight | Same as live |
| [trampoline-park-liability-waivers](https://www.roller.software/blog/trampoline-park-liability-waivers) | color (4), font-size (4), letter-spacing (4), background-color (3), width (1), border-width (1), border (1) | color, letter-spacing | Same as live |
| [trampoline-park-marketing](https://www.roller.software/blog/trampoline-park-marketing) | vertical-align (32), border (32), margin-top (32), margin-bottom (32), height (8), color (8), width (5), text-align (4), white-space-collapse (2), border-style (1), border-collapse (1) | text-align, color, cell border | Same as live |
| [trampoline-park-safety-tips](https://www.roller.software/blog/trampoline-park-safety-tips) | font-weight (5), font-size (2), background-color (2), color (2) | font-weight | Same as live |

### Batch 69

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [trampoline-park-success](https://www.roller.software/blog/trampoline-park-success) | text-align (22), font-size (20), color (10) | color, text-align | Same as live |
| [travel-marketing](https://www.roller.software/blog/travel-marketing) | font-weight (2) | font-weight | Same as live |
| [treeclimb](https://www.roller.software/blog/treeclimb) | font-weight (3), font-size (2), width (2), border-width (2), border (2) | font-size, line-height, letter-spacing, font-weight | Same as live |
| [turn-that-frown-upside-down-the-4-step-process-to-complaint-resolution](https://www.roller.software/blog/turn-that-frown-upside-down-the-4-step-process-to-complaint-resolution) | color (8), font-size (7) | color | Same as live |
| [turning-guest-feedback-into-action-with-roller-iq](https://www.roller.software/blog/turning-guest-feedback-into-action-with-roller-iq) | None | None | Same as live |
| [ultimate-guide-to-growing-an-indoor-rock-climbing-gym-business](https://www.roller.software/blog/ultimate-guide-to-growing-an-indoor-rock-climbing-gym-business) | color (1), font-family (1), font-size (1), font-weight (1), background-color (1) | font-weight, font-family | Same as live |
| [understaffing-challenges](https://www.roller.software/blog/understaffing-challenges) | font-weight (21), font-size (1) | font-weight | Same as live |
| [underutilization-why-its-bad-and-how-to-fix-it](https://www.roller.software/blog/underutilization-why-its-bad-and-how-to-fix-it) | font-size (6), background-color (4), color (4), font-weight (1) | font-size | Same as live |
| [unlock-revenue-growth-through-guest-satisfaction](https://www.roller.software/blog/unlock-revenue-growth-through-guest-satisfaction) | height (2), max-width (2), width (2), font-weight (2) | font-weight | Same as live |
| [unlocking-the-power-of-analytics-how-to-leverage-data-for-marketing](https://www.roller.software/blog/unlocking-the-power-of-analytics-how-to-leverage-data-for-marketing) | font-weight (5), font-size (2), text-align (1), color (1) | font-size, line-height, letter-spacing, font-weight, color, text-align | Same as live |

### Batch 70

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [unmissable-mini-golf-attraction-ideas](https://www.roller.software/blog/unmissable-mini-golf-attraction-ideas) | font-weight (18) | font-weight | Same as live |
| [unpacking-our-analytics-partnership-with-google-bigquery](https://www.roller.software/blog/unpacking-our-analytics-partnership-with-google-bigquery) | background-color (4), color (4), width (4), border-width (4), border (4), font-size (3), text-align (2) | font-size, line-height, text-align | Same as live |
| [uptown-jungle-collects-more-feedback-with-the-guest-experience-score](https://www.roller.software/blog/uptown-jungle-collects-more-feedback-with-the-guest-experience-score) | None | None | Same as live |
| [urban-planet-jump-sees-sales-increase-25-after-switching-to-roller](https://www.roller.software/blog/urban-planet-jump-sees-sales-increase-25-after-switching-to-roller) | font-weight (4) | None | Same as live |
| [urban-xtreme-drives-roi-through-roller-software](https://www.roller.software/blog/urban-xtreme-drives-roi-through-roller-software) | width (10), border (7), border-width (6), padding (3), font-weight (3), text-align (3), font-size (2), border-collapse (1), table-layout (1), margin-left (1), margin-right (1) | font-weight, text-align, cell padding | Same as live |
| [use-feedback](https://www.roller.software/blog/use-feedback) | font-weight (10) | font-weight | Same as live |
| [use-sms-with-your-guests](https://www.roller.software/blog/use-sms-with-your-guests) | font-weight (5), height (1), max-width (1), width (1) | font-weight | Same as live |
| [user-interface-experience](https://www.roller.software/blog/user-interface-experience) | font-size (21), font-weight (19), color (8), text-align (1) | color, text-align | Same as live |
| [using-data-to-evolve](https://www.roller.software/blog/using-data-to-evolve) | font-weight (1) | font-weight | Same as live |
| [variable-pricing-explained](https://www.roller.software/blog/variable-pricing-explained) | color (4) | color | Same as live |

### Batch 71

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [velocity-re-signs-with-roller-to-streamline-its-guest-experience](https://www.roller.software/blog/velocity-re-signs-with-roller-to-streamline-its-guest-experience) | font-weight (2) | font-weight | Same as live |
| [venue-management-software-attractions-buyers-guide](https://www.roller.software/blog/venue-management-software-attractions-buyers-guide) | white-space-collapse (20), font-weight (17) | font-weight | Same as live |
| [venue-new-year-resolutions](https://www.roller.software/blog/venue-new-year-resolutions) | font-weight (11), text-align (1), height (1), max-width (1), width (1) | font-weight | Same as live |
| [virtual-queuing](https://www.roller.software/blog/virtual-queuing) | font-weight (11) | font-weight | Same as live |
| [visitor-management-for-attraction-operators](https://www.roller.software/blog/visitor-management-for-attraction-operators) | font-weight (1) | font-weight | Same as live |
| [visitor-management-systems](https://www.roller.software/blog/visitor-management-systems) | None | None | Same as live |
| [vr-and-immersive-experiences](https://www.roller.software/blog/vr-and-immersive-experiences) | font-weight (1) | font-weight | Same as live |
| [wanneroo-mini-golf](https://www.roller.software/blog/wanneroo-mini-golf) | width (3), border-width (2), border (2), font-size (2), font-weight (1), height (1), max-width (1), margin-left (1), margin-right (1), display (1) | font-size, line-height, letter-spacing, font-weight | Same as live |
| [want-better-feedback-ask-your-harshest-critics](https://www.roller.software/blog/want-better-feedback-ask-your-harshest-critics) | font-size (1), color (1) | color | Same as live |
| [want-to-provide-better-service-treat-your-guests-like-aliens](https://www.roller.software/blog/want-to-provide-better-service-treat-your-guests-like-aliens) | color (2), width (1) | color | Same as live |

### Batch 72

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [water-park-design-ideas-2024](https://www.roller.software/blog/water-park-design-ideas-2024) | font-weight (5) | font-weight | Same as live |
| [water-park-franchise-guide](https://www.roller.software/blog/water-park-franchise-guide) | None | None | Same as live |
| [water-park-safety-checklist](https://www.roller.software/blog/water-park-safety-checklist) | font-weight (1) | font-weight | Same as live |
| [water-slide-types](https://www.roller.software/blog/water-slide-types) | None | None | Same as live |
| [we-rock-the-spectrum](https://www.roller.software/blog/we-rock-the-spectrum) | line-height (24), color (15), border (14), width (13), margin (9), border-width (8), height (5), text-align (4), font-weight (4), vertical-align (3), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), background-color (1), font-size (1) | font-weight, text-align, line-height, font-size, table size and position | Same as live |
| [what-are-digital-waivers-why-does-your-venue-need-them](https://www.roller.software/blog/what-are-digital-waivers-why-does-your-venue-need-them) | font-size (16), color (6), background-color (3), text-align (1) | text-align, font-size, color, margin | Same as live; the HubSpot button picture is a real button here |
| [what-can-existing-venues-learn-from-yet-to-open-attractions](https://www.roller.software/blog/what-can-existing-venues-learn-from-yet-to-open-attractions) | None | None | Same as live |
| [what-do-you-do-when-you-get-hit-in-the-face](https://www.roller.software/blog/what-do-you-do-when-you-get-hit-in-the-face) | color (5), font-size (1) | color | Same as live |
| [what-does-loyalty-mean-to-you](https://www.roller.software/blog/what-does-loyalty-mean-to-you) | font-size (1) | None | Same as live |
| [what-every-venue-needs-to-know-about-birthday-parties](https://www.roller.software/blog/what-every-venue-needs-to-know-about-birthday-parties) | color (5), text-decoration (5), font-weight (2) | color, font-weight | Same as live |

### Batch 73

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [what-gx-management-systems-are-most-important-to-amusement-parks](https://www.roller.software/blog/what-gx-management-systems-are-most-important-to-amusement-parks) | None | None | Same as live |
| [what-is-a-pos-transaction](https://www.roller.software/blog/what-is-a-pos-transaction) | font-weight (1) | font-weight | Same as live |
| [what-is-an-ai-business-assistant-a-guide-for-attractions-roller](https://www.roller.software/blog/what-is-an-ai-business-assistant-a-guide-for-attractions-roller) | font-weight (16), text-align (3), font-size (2), letter-spacing (2), padding (1), border-collapse (1), table-layout (1), margin-left (1), margin-right (1), border (1) | font-size, font-weight, letter-spacing, text-align | Same as live |
| [what-is-an-interchange-rate](https://www.roller.software/blog/what-is-an-interchange-rate) | font-weight (4), font-size (1), width (1), float (1) | font-weight, image size and position | Same as live |
| [what-is-customer-care](https://www.roller.software/blog/what-is-customer-care) | font-size (9), background-color (7), color (7), font-weight (1) | font-size | Same as live |
| [what-really-drives-guests-to-visit-return-and-recommend](https://www.roller.software/blog/what-really-drives-guests-to-visit-return-and-recommend) | white-space-collapse (1) | None | Same as live |
| [what-software-tools-does-it-take-to-manage-a-zoo-well](https://www.roller.software/blog/what-software-tools-does-it-take-to-manage-a-zoo-well) | None | None | Same as live |
| [what-the-1-october-2026-surcharge-ban-means-for-your-venue](https://www.roller.software/blog/what-the-1-october-2026-surcharge-ban-means-for-your-venue) | border (10), vertical-align (9), margin-top (9), margin-bottom (9), width (4), border-collapse (1) | cell border, table size and position | Same as live |
| [what-to-do-with-guest-feedback-part-1](https://www.roller.software/blog/what-to-do-with-guest-feedback-part-1) | font-size (3) | None | Same as live |
| [what-to-do-with-guest-feedback-part-2](https://www.roller.software/blog/what-to-do-with-guest-feedback-part-2) | font-size (4), text-decoration (1), color (1) | font-size, text-decoration, color | Same as live |

### Batch 74

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [what-to-do-with-guest-feedback-part-3](https://www.roller.software/blog/what-to-do-with-guest-feedback-part-3) | font-size (2) | None | Same as live |
| [what-you-must-do-before-you-exceed-guests-expectations](https://www.roller.software/blog/what-you-must-do-before-you-exceed-guests-expectations) | color (2), text-decoration (2), font-size (2) | color, text-decoration | Same as live |
| [whats-possible-with-rollers-open-api](https://www.roller.software/blog/whats-possible-with-rollers-open-api) | None | None | Same as live |
| [whats-working-and-whats-next-in-ai-powered-guest-retention](https://www.roller.software/blog/whats-working-and-whats-next-in-ai-powered-guest-retention) | font-weight (4), font-size (1), letter-spacing (1), position (1), overflow (1), width (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | font-size, font-weight, letter-spacing | Same as live |
| [whats-your-return-on-experience](https://www.roller.software/blog/whats-your-return-on-experience) | font-size (11), color (2) | color | Same as live |
| [whatsapp-marketing](https://www.roller.software/blog/whatsapp-marketing) | font-weight (11), height (2), max-width (2), width (2) | font-weight | Same as live |
| [when-to-decorate-your-venue-for-halloween](https://www.roller.software/blog/when-to-decorate-your-venue-for-halloween) | font-weight (8), color (2), font-family (2), font-size (2), background-color (2) | font-weight, font-family | Same as live |
| [where-do-you-rank-on-the-worth-it-meter](https://www.roller.software/blog/where-do-you-rank-on-the-worth-it-meter) | font-size (1) | None | Same as live |
| [whitmore-lakes-gains-control](https://www.roller.software/blog/whitmore-lakes-gains-control) | width (10), border (6), border-width (5), text-align (4), padding (3), font-weight (3), font-size (2), overflow-x (1), max-width (1), margin-left (1), margin-right (1), border-collapse (1), table-layout (1), list-style-type (1) | font-weight, text-align, cell padding | Same as live |
| [why-attractions-need-an-integrated-pos](https://www.roller.software/blog/why-attractions-need-an-integrated-pos) | border (19), vertical-align (18), margin-top (18), margin-bottom (18), height (9), width (3), font-weight (3), text-align (2), border-collapse (1), border-image (1) | text-align, font-weight, cell border | Same as live |

### Batch 75

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [why-collecting-guest-feedback-is-critical-to-creating-advocates-and-driving-word-of-mouth](https://www.roller.software/blog/why-collecting-guest-feedback-is-critical-to-creating-advocates-and-driving-word-of-mouth) | font-weight (2), font-size (1) | None | Same as live |
| [why-you-cant-afford-not-to-collect-guest-feedback](https://www.roller.software/blog/why-you-cant-afford-not-to-collect-guest-feedback) | font-size (9) | None | Same as live |
| [workforce-integration](https://www.roller.software/blog/workforce-integration) | width (3), border-width (2), border (2), font-size (1), color (1), margin-left (1), margin-right (1), display (1), height (1), max-width (1) | image size and position | Same as live |
| [workplace-issues](https://www.roller.software/blog/workplace-issues) | font-weight (1) | font-weight | Same as live |
| [wristbands](https://www.roller.software/blog/wristbands) | color (34), width (2), height (1), max-width (1), border-width (1), border (1) | color | Same as live |
| [writing-a-booking-confirmation](https://www.roller.software/blog/writing-a-booking-confirmation) | font-weight (1) | font-weight | Same as live |
| [wrts-and-patch-retention](https://www.roller.software/blog/wrts-and-patch-retention) | width (7), border-width (6), border (6), font-weight (3), position (1), overflow (1), height (1), padding (1), max-width (1), min-width (1), display (1), margin (1) | font-weight | Same as live |
| [wwa-2025-recap](https://www.roller.software/blog/wwa-2025-recap) | font-weight (1) | font-weight | Same as live |
| [wwa-show-2024-recap](https://www.roller.software/blog/wwa-show-2024-recap) | text-align (4), width (3), height (3), max-width (3), font-weight (1) | text-align | Same as live |
| [wwa-show-2026-recap](https://www.roller.software/blog/wwa-show-2026-recap) | None | None | Same as live |

### Batch 76

| Post | Inline styles in HubSpot | Change the look, carried over | Check |
| --- | --- | --- | --- |
| [you-have-10-minutes-to-make-it-count](https://www.roller.software/blog/you-have-10-minutes-to-make-it-count) | color (4), font-weight (2) | color, font-weight | Same as live |
| [your-army-of-defenders-the-pinnacle-of-loyalty](https://www.roller.software/blog/your-army-of-defenders-the-pinnacle-of-loyalty) | font-weight (4) | font-weight | Same as live |
| [your-guests-arent-complaining-enough](https://www.roller.software/blog/your-guests-arent-complaining-enough) | color (4), font-size (2) | color | Same as live |
| [your-guide-to-attractions-customer-self-service](https://www.roller.software/blog/your-guide-to-attractions-customer-self-service) | font-weight (16), width (1), border-width (1), border (1) | font-weight | Same as live |
| [your-guide-to-boosting-revenue-through-data-driven-decisions](https://www.roller.software/blog/your-guide-to-boosting-revenue-through-data-driven-decisions) | font-weight (13), color (1), font-family (1), font-size (1), background-color (1), width (1), border-width (1), border (1) | font-weight, font-family | Same as live |
| [your-guide-to-psd2-upcoming-compliance-requirements](https://www.roller.software/blog/your-guide-to-psd2-upcoming-compliance-requirements) | font-size (31), color (7), line-height (1) | font-size, color, line-height | Same as live |
| [your-past-guest-service-failures-are-now-part-of-your-success](https://www.roller.software/blog/your-past-guest-service-failures-are-now-part-of-your-success) | font-size (12), color (2), width (1) | color | Same as live |
| [zero-emission-eu-data-center](https://www.roller.software/blog/zero-emission-eu-data-center) | font-weight (2) | font-weight | Same as live |
| [zero-latency](https://www.roller.software/blog/zero-latency) | width (2), border-width (2), border (2), font-size (2), line-height (1) | font-size, line-height, letter-spacing | Same as live |
| [zoo-management-software-guide](https://www.roller.software/blog/zoo-management-software-guide) | vertical-align (21), border (21), color (13), line-height (12), margin-top (12), margin-bottom (12), width (4), text-align (3), border-style (1), border-collapse (1), white-space-collapse (1) | color, text-align, line-height, cell border, table size and position | Same as live |
