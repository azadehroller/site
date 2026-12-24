# Webinar pages

The webinar pages from [company-pages.md](company-pages.md), moved here on 2026-12-25. All five are on demand, and all are still to build (batch CO-18).

They go to the **Webinars** section in Sanity (`webinarPage`), built on 2026-12-25 at your request. It has no pages yet.

| Page | Crawl ID | Layout | In Sanity today |
|---|---|---|---|
| [/2025-pulse-report-webinar-registration](https://www.roller.software/2025-pulse-report-webinar-registration) | URL-0006 | Speakers, form on the page | Empty document in Landing Pages |
| [/party-parent-webinar](https://www.roller.software/party-parent-webinar) | URL-1220 | Speakers, form on the page | None |
| [/business-growth-webinar](https://www.roller.software/business-growth-webinar) | URL-0958 | Form in a popup, hosts | None |
| [/self-service-experiences-webinar](https://www.roller.software/self-service-experiences-webinar) | URL-1252 | Form in a popup, no hosts | None |
| [/from-airport-bowl-to-mega-city-webinar](https://www.roller.software/from-airport-bowl-to-mega-city-webinar) | URL-1033 | Form in a popup, then video; speakers | None |

## Sections on each page

| Page | Sections, in live order | Form | After the form |
|---|---|---|---|
| Pulse report | Hero with "Watch the webinar"; 1 moderator and 3 operators; form | `700cbf19` | Returns to the same page |
| Party parent | Same as pulse report, with 1 moderator and 2 operators | `d2bbf276` | `/party-parent` |
| Business growth | Hero with "Watch now" and image; "Your hosts" (2 people) with a second "Watch now" | `93275b7f` | `/business-growth-webinar-watch` |
| Self-service | One section: "WATCH THE WEBINAR" | `4778c44a` | `/self-service-webinar` |
| Airport bowl | Hero with "Watch the webinar"; "Your speakers" (4 people) | `7e77c6c9` | Video popup (Wistia `exx4m2hvh4`) |

Form IDs are shortened; take the full ID from the live page when building. Block mapping is in [company-pages.md](company-pages.md) section 13.

## Blocks needed

- `peopleBlock` (CN-10) for moderators, hosts and speakers.
- Form in a popup, plus the redirect or video after it (CX-01).
- A button that jumps to the form (CX-03).
- A site route, query and cache clearing for `webinarPage`. Until then, pages in the Webinars section do not show on the site.

The Webinars section accepts only the one-column block, the two-column block and a divider for now.

## Problems on the live pages

- **Pulse report:** the form returns visitors to the sign-up page, so they may never reach the video.
- **Airport bowl:** the form's redirect points to a different webinar (`/self-service-webinar`). Confirm the right destination (D-24). The page also has no H1.
- **Watch pages:** `/business-growth-webinar-watch`, `/self-service-webinar` and `/party-parent` are not in the crawl. Check that they exist and plan for them, or the forms will lead nowhere after the move.

## Related, not listed above

- Two empty Landing Pages documents, `2025-benchmark-report-webinar` and `2025-pulse-report-webinar`, had no live page and were deleted on 2026-12-25; see [others.md](others.md).
- Trade shows such as `/2026-wwa` are not webinars; they go to Events, listed in [company-pages.md](company-pages.md).
- Blog posts about webinars stay in Blog Posts, and `/fr` webinars are not being worked on.
