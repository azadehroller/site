# Customer stories

Both customer story pages are built (2026-12-25). They match the live pages, including the live problems listed below.

They are in **Customer Stories > All Customer Stories** in Sanity (`customerStory`), and the site serves them at `/customers/stories/<slug>`.

| Page | Crawl ID | Status |
|---|---|---|
| [/customers/stories/area-51](https://www.roller.software/customers/stories/area-51) | URL-0989 | Built |
| [/customers/stories/we-rock-the-spectrum](https://www.roller.software/customers/stories/we-rock-the-spectrum) | URL-0990 | Built |

The live sitemap has no other pages under `/customers/stories`. The address `/customers/stories` itself gives a 404 on live, and it does here too.

## Not customer stories

These are blog content and do not belong in this section:

- `/blog/customer-stories/*` and `/blog/case-study-*`
- the old `/customer-stories/*` posts and lists

| Old address | Crawl ID | Plan |
|---|---|---|
| `/customer-stories` | URL-0983 | Redirect (301) to `/blog/tag/customer-stories`, as live does (batch CO-23). Not set up yet |

## Sections on each page

| # | Section | Area 51 | We Rock the Spectrum |
|---|---|---|---|
| 1 | Story Hero | Wistia `bzawajavd7` | Wistia `04yctnp8yf` |
| 2 | Story Summary | 3 facts, 3 jump links | 3 facts, 4 jump links |
| 3 | Story Gallery | 8 photos | 6 photos |
| 4 | Story Article | 4 chapters, 4 results | 4 chapters, 4 results |
| 5 | Story Support | Same text on both | Same text on both |
| 6 | Story Closing | 2026 Pulse Report form (`f5404897`) | "Get started now" button |

The header theme on both is **Industry report** (dark blue).

## Blocks

The five new blocks can be added only to Customer Story documents.

| Block | Used for |
|---|---|
| Story Hero (`storyHeroBlock`) | H1, text, moving background, and a button that opens the customer's video in a popup. The popup ends on "Ready to grow your business?" |
| Story Gallery (`storyGalleryBlock`) | A row of photos that moves slowly and repeats |
| Story Article (`storyArticleBlock`) | Chapters of text and quotes, with a results card that stays in view |
| Story Support (`storySupportBlock`) | Three support points and four company figures over a globe |
| Story Closing (`storyClosingBlock`) | Blue band with a button or a HubSpot form |
| Story Summary (`storySummary`) | Already existed; the QubicaAMF partner page uses it too |

- **Story Summary** gained a pin icon, facts without a label, and paragraphs (leave a blank line). The map behind it and the logo at its own size appear on customer stories only.
- **Removed:** the unused `storySection` block, and Story Summary from the Columns menu, where the site never showed it.
- Columns, two-column, stats and divider blocks can no longer be added to a customer story. No story used them.
- Forms show on the live domain, on staging and locally. They are the real HubSpot forms: anything sent lands in the CRM.

## Live problems, copied as they are

- **We Rock the Spectrum:** the first quote, under Dina Kimmel's name, is word for word Michael Affleck's quote from the Area 51 page. **Check this one with marketing first.**
- **We Rock the Spectrum:** two quotes have broken quotation marks and include "Shane says".
- **We Rock the Spectrum:** the location count differs: "200+ venues" in the facts, "nearly 200 locations" in the text.
- **Area 51:** the facts say "19 venues", but 19 is the target for 2028.
- **Area 51:** 136 party bookings came "in a single day" (search description), "before opening day" (summary) and "within 24 hours" (text).
- **Area 51:** the label above "How ROLLER helps Area 51" is "The relationship", and the last quote says "Area51".
- **Area 51 form:** the button is the same blue as the band, and the example text in the fields is almost invisible.
- **Both:** links in the text are light blue on white, which is hard to read (contrast 2.2:1; the minimum is 4.5:1).
- **Both, on tablets (about 768px):** "$5B transactions" is too wide, so the page scrolls sideways by 23px.
- **Both:** the company figures are typed into each page, not taken from Global Stats.

## Different from live on purpose

- Photos have accurate alt text.
- The moving hero background has a pause button. The gallery has one too, but it shows only when reached with the keyboard.
- With reduced motion switched on, the background and gallery stand still.
- The summary text starts in a brighter blue, so it can be read before it lights up. This is how the block already worked.
- All quotes have the same line spacing; live mixes two.
- Lines in headings and paragraphs break in slightly different places, because of the site-wide text rules.

## Still to do

- **Studio:** deploy it from the code with these blocks before anyone edits the two stories. The Studio online now does not know the new blocks.
- **Cache clearing:** add `customerStory` to the Sanity webhook filter, so published edits show straight away.
- **Before go-live:** send one test through the Area 51 form on staging or the live domain, and check the thank-you message. The form was checked without sending anything.
- **Landing page:** `customerStoriesLandingPage` exists in the Studio with no document and no page on the site. Decide whether `/customers/stories` should become a page.
