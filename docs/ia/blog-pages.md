# Blog pages

Plan for the blog index, the tag pages, the author pages and every published post, so they match the live site (2026-12-25).

They are in the **Blog** section in Sanity (`blogLandingPage`, `post`, `blogTopic`, `blogAuthor`).

| Page | Live example | Crawl ID | Count |
|---|---|---|---|
| Blog index, 9 posts per page | [/blog](https://www.roller.software/blog), `/blog/page/2` | SM-21 to SM-27 | 85 pages |
| Tag page | [/blog/tag/loyalty](https://www.roller.software/blog/tag/loyalty), `/blog/tag/loyalty/page/2` | SM-21 to SM-27 | 48 tags |
| Author page | [/blog/author/sarah-brandon](https://www.roller.software/blog/author/sarah-brandon) | SM-21 to SM-27 | 27 authors |
| Post | [/blog/open-indoor-playground](https://www.roller.software/blog/open-indoor-playground) | SM-21 to SM-27 | 760 posts |

- Addresses stay as they are on live. The first build used `/blog/topic/`; it becomes `/blog/tag/`, with a redirect.
- Six posts have a longer address. Their slug holds the whole path after `/blog/`:
  - `/blog/tag/company-updates/customer-experience-quotes`
  - `/blog/tag/company-updates/iaapa-2023`
  - `/blog/tag/trampoline-parks/how-to-open-a-trampoline-park`
  - `/blog/tag/venue-management/capacity-management`
  - `/blog/tag/venue-management/how-to-start-a-family-entertainment-buiness` (the spelling is live's)
  - `/blog/customer-stories/prison-island`
- Not in this set: `/blog/industries/roller-skating-rinks` and `/blog/industries/trampoline-parks`. They are hand-picked guide pages, not posts. Both are built and published (2026-12-26), listed under Resources, Guide Pages in the Studio, and the code is deployed.

## Sections on each page

| Page | Sections, in order |
|---|---|
| Index | Blue hero with search; Editor Picks (first page only); Latest Articles with tabs and "Browse categories"; cards; page links; newsletter band |
| Tag | Blue hero with a link back to the blog; cards; page links; newsletter band |
| Author | Blue hero with "Posts by" and the bio; Latest Articles with tabs and "Browse categories"; cards; page links; newsletter band |
| Post | Reading progress bar; breadcrumbs, title, reading time, last updated date and image; body beside the author and share links; Related articles; Most popular; newsletter band |

Rules taken from live:

- **Tabs** are the first tags of the posts on the page. They filter that page only, and are hidden on small screens.
- **Browse categories** lists every tag with its number of posts, except Editor Picks.
- **Editor Picks** are the four newest posts tagged Editor Picks.
- **Related articles** are the three newest other posts that carry the post's first tag. A post with no tag has none.
- **Most popular** is the same three posts everywhere, set on the Blog Landing document.
- **Reading time** is the word count divided by 300.

## Blocks

A post is a plain list of these blocks. It does not accept the Columns block, raw HTML or HTML tables.

| Block | Used for |
|---|---|
| Text (`blogTextBlock`) | Headings, paragraphs, lists and small images inside the text; an image can have a link |
| Key Takeaways (`blogKeyTakeawaysBlock`), new | Short list with a blue line, at the top of a post |
| Quote (`blogQuoteBlock`) | Customer quote with logo, name and role |
| Image (`blogImageBlock`) | Picture with an optional caption |
| Video (`blogVideoBlock`) | Wistia, YouTube, Vimeo or HubSpot video |
| Table (`blogTableData`) | Table with an optional heading row; cells can hold links and lists |
| FAQ (`blogFAQBlock`) | Questions that open and close; answers can hold links and lists |
| Button (`blogButtonBlock`), new | One link shown as a button; replaces HubSpot's button images |

Styles that editors put on single tags in HubSpot are kept: see [blog-inline-styles.md](blog-inline-styles.md).

## ROLLER figures

ROLLER's own number of customers is written as `{customerCount}` in posts. The site replaces it with the figure in Global Stats. Figures about other companies, surveys or past events stay as text.

## Forms

| Form | Where | HubSpot form |
|---|---|---|
| Newsletter band | Every blog page | `efa7bd0a-929a-4ea4-8480-1c6f77843cf2` |

Forms show on the live domain, on staging and locally. They are the real HubSpot forms: anything sent lands in the CRM.

## Live problems

| Problem on live | On the new site |
|---|---|
| The blog index is wider than a phone screen | Fixed |
| "Browse categories" is hard to use on small screens | Fixed: full width, scrolls inside, closes with Escape or a click outside |
| Related articles all show the current post's reading time | Each card shows its own |
| Short card images leave a blank strip | All card images share one shape |
| 36 posts have a second H1 inside the body | Changed to H2 |
| HubSpot buttons are pictures of text | Real buttons with the same label and link |
| Old ebook buttons lead to `/blog` | They lead to the ebook post, `/blog/how-all-in-one-software-can-benefit-your-attractions-leisure-venues-ebook` |
| 19 pictures in 17 posts no longer load | Left out |
