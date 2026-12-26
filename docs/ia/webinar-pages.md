# Webinar pages

The eight main webinar pages are built (2026-12-25): five sign-up pages, and three watch pages their forms lead to. They match the live pages, including the live problems listed below.

They are in the **Webinars** section in Sanity (`webinarPage`).

| Page | Crawl ID | Type | Status |
|---|---|---|---|
| [/2025-pulse-report-webinar-registration](https://www.roller.software/2025-pulse-report-webinar-registration) | URL-0006 | Sign-up | Built |
| [/party-parent-webinar](https://www.roller.software/party-parent-webinar) | URL-1220 | Sign-up | Built |
| [/party-parent](https://www.roller.software/party-parent) | Not in the crawl | Watch | Built |
| [/business-growth-webinar](https://www.roller.software/business-growth-webinar) | URL-0958 | Sign-up | Built |
| [/business-growth-webinar-watch](https://www.roller.software/business-growth-webinar-watch) | Not in the crawl | Watch | Built |
| [/self-service-experiences-webinar](https://www.roller.software/self-service-experiences-webinar) | URL-1252 | Sign-up | Built |
| [/self-service-webinar](https://www.roller.software/self-service-webinar) | Not in the crawl | Watch | Built |
| [/from-airport-bowl-to-mega-city-webinar](https://www.roller.software/from-airport-bowl-to-mega-city-webinar) | URL-1033 | Sign-up and watch | Built |

## Other webinars

Built and published on 2026-12-26 from existing blocks.

| Page | Webinar | Hidden from search |
|---|---|---|
| [/2025-benchmark-report-webinar](https://www.roller.software/2025-benchmark-report-webinar) | 2025 Benchmark Report Webinar | No |
| [/2025-pulse-report-webinar](https://www.roller.software/2025-pulse-report-webinar) | 2025 Pulse Report Webinar | No |
| [/building-a-world-class-attraction-venue](https://www.roller.software/building-a-world-class-attraction-venue) | American Dream webinar sign-up | No |
| [/building-a-world-class-attraction-venue-webinar](https://www.roller.software/building-a-world-class-attraction-venue-webinar) | Scaling Success: Building a World-Class Attraction Venue | No |
| [/franchising-the-future-of-family-entertainment](https://www.roller.software/franchising-the-future-of-family-entertainment) | Slick City webinar sign-up | No |
| [/franchising-the-future-of-family-entertainment-webinar](https://www.roller.software/franchising-the-future-of-family-entertainment-webinar) | Scaling Success: Franchising the Future of Family Entertainment | No |
| [/how-bingemans-transformed-their-venue-operations](https://www.roller.software/how-bingemans-transformed-their-venue-operations) | How Bingemans Transformed Their Venue Operations and Accelerated Growth | No |
| [/mastering-multi-venue-management](https://www.roller.software/mastering-multi-venue-management) | XP Factory webinar sign-up | No |
| [/mastering-multi-venue-management-webinar](https://www.roller.software/mastering-multi-venue-management-webinar) | Scaling Success: Mastering Multi-Brand Venue Management | No |
| [/may-2025-product-spotlight](https://www.roller.software/may-2025-product-spotlight) | May 2025 Product Spotlight | No |
| [/october-office-hours](https://www.roller.software/october-office-hours) | October Office Hours | No |
| [/office-hours-reporting](https://www.roller.software/office-hours-reporting) | ROLLER: Reporting Office Hours | No |
| [/pricing-office-hours](https://www.roller.software/pricing-office-hours) | ROLLER: Pricing Strategy Office Hours | No |

## Sections on each page

| Page | Sections, in order | Form | After the form |
|---|---|---|---|
| Pulse report | Webinar Hero with a button; People (1 moderator, 3 operators); Form Section | `700cbf19` | Same page |
| Party parent, sign-up | Webinar Hero with a button that jumps to the form; People (1 moderator, 2 operators); Form Section | `d2bbf276` | `/party-parent` |
| Party parent, watch | Webinar Hero with a video that opens in a popup; People | None | |
| Business growth, sign-up | Webinar Hero with a form popup and image; People (2 hosts) with a second form popup | `93275b7f` | `/business-growth-webinar-watch` |
| Business growth, watch | Webinar Hero with a video; People | None | |
| Self-service, sign-up | Webinar Hero with a form popup and image | `4778c44a` | `/self-service-webinar` |
| Self-service, watch | Webinar Hero with a video | None | |
| Airport bowl | Webinar Hero with moving light trails and a form popup; People (4 speakers) | `7e77c6c9` | Video in a popup (Wistia `exx4m2hvh4`) |

Form IDs are shortened. The full IDs are in Sanity, in the five HubSpot form documents whose names start with "Webinar /".

## Blocks

| Block | Used for | Designs |
|---|---|---|
| Webinar Hero (`webinarHeroBlock`) | Intro with a button, image or Wistia video | Standard, large title, light stream |
| People (`peopleBlock`, CN-10) | Moderators, hosts, speakers | Glowing photos, soft cards, outlined cards |
| Form Section (`formSectionBlock`) | HubSpot form across the page on dark blue | One |

- The button in Webinar Hero and People opens a HubSpot form in a popup, or links to a page or a place on the page. After the form, it can open a page or play a video (CX-01, CX-03).
- Forms show on the live domain, on staging and locally. They are the real HubSpot forms: anything sent lands in the CRM.
- The Webinars section also accepts the one-column and two-column blocks.

## Live problems, copied as they are

- **Pulse report:** the hero button jumps to a place that does not exist, so nothing happens. The form returns visitors to the same page, and there is no link to the video.
- **Pulse report on phones:** the three operators run past the edge of the screen, so the page scrolls sideways.
- **Airport bowl:** the page has no H1.
- **Self-service, both pages:** the H1 is "WATCH THE WEBINAR"; the real title is an H2.
- **Party parent, both pages:** the text says "Gudapatias they" (missing space and comma) and "Hyper Kids", while the speaker's company is "Hyper Kidz".
- **Party parent, watch page:** the people section sits 32px too far right.
- **Form popups on desktop:** they sit 35px right of centre.

## Different from live on purpose

- Images have descriptive alt text. Live uses file names such as "1x".

## Decided

- **D-24:** the airport bowl form does not send visitors to another webinar. That redirect is a leftover setting; live plays the video in a popup, and so does the new page.

- **Cache clearing:** `webinarPage` was added to the Sanity webhook filter on 2026-12-25, so published edits show straight away.
- **Old document:** the empty Landing Pages document "Guest Experience Trends 2025", at the same address as the pulse report page, was deleted on 2026-12-25.

## Still to do

- **Before go-live:** send one test through each form, on staging or the live domain. The forms were checked without sending anything.
