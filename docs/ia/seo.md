# SEO

How titles, descriptions, share images, structured data, the sitemap and crawler files work, and what to change at go-live.

## Fields in Sanity

Every page type has an SEO group (`objects/seoFields.ts`). All fields are optional.

| Field | If empty |
|---|---|
| SEO title | The document title |
| SEO description | The excerpt or summary on blog posts, tags and authors. Other pages print no description |
| Featured Image | The post's own featured image on blog posts, otherwise the default image `public/images/og-default.png` (1200 x 630) |
| Hide from search engines (`noIndex`) | The page can be indexed after go-live |
| Canonical URL | The page's own address on `https://www.roller.software` |

Set a canonical only when the page repeats another one. A page with `noIndex` or its own canonical is left out of the sitemap and `llms.txt`.

## In the head of every page

`layouts/Layout.astro` prints all of it. A route passes `seo={pageSeo(doc)}`; no template prints its own tags.

- Title, description, canonical and robots.
- Open Graph and Twitter tags, with the image size and alt text. Blog posts add the dates, author and tags.
- Structured data (`utils/structuredData.ts`): Organization, WebSite, WebPage and breadcrumbs on every page, and SoftwareApplication on the homepage and features. Blog posts and FAQ sections add their own.
- A link to the blog feed.

Ratings are not in the structured data, because the live site shows two different scores.

## Site files

All are built from published Sanity content.

| File | Content |
|---|---|
| `/sitemap.xml` | Every page that may be indexed, with its last change and image |
| `/blog/rss.xml` | The 20 newest posts |
| `/llms.txt` | A plain-text guide to the site for AI assistants |
| `/robots.txt` | Closed before go-live. After it, open to all, with AI crawlers named and a link to the sitemap |

A new document type must be added to `utils/documentPath.ts` to appear in these files.

## Keeping staging out of Google

| Lock | Where |
|---|---|
| Robots tag on every page, and a closed `/robots.txt` | `utils/indexing.ts`, open only when `PUBLIC_ALLOW_INDEXING=true` |
| `X-Robots-Tag` header | `astro-app/vercel.json` |
| Sign-in page | `middleware.ts`, on when `SITE_ACCESS_*` is set |

## Link previews on staging

A link shared in Slack, Facebook, X, LinkedIn, Teams, WhatsApp or Telegram shows the page's image, title and description, although the site is behind the sign-in page. The bots of these apps cannot sign in, so `utils/linkPreview.ts` answers them with the preview tags only, never the page. `/robots.txt` lets the same bots in.

Bots are recognised by the name they send, which can be faked. While staging is locked, treat the title, description and share image of every published page as public.

Apps keep a preview for hours or days. After a change, refresh it with the Facebook Sharing Debugger or LinkedIn Post Inspector, or add `?v=2` to the link.

## Go-live

1. Set `PUBLIC_ALLOW_INDEXING=true` for Production in Vercel.
2. Remove the `X-Robots-Tag` header from `astro-app/vercel.json`.
3. Remove the `SITE_ACCESS_*` variables in Vercel, so the sign-in page is off.
4. Deploy, then check that `/robots.txt` is open and a page's robots tag no longer says `noindex`.
5. Send `https://www.roller.software/sitemap.xml` to Google Search Console and Bing Webmaster Tools.

## Known gaps

- About 80 posts have titles over 70 characters and about 170 have descriptions over 160. They are the live texts; search engines may cut them.
- `/partners` and the partner profiles stay on PartnerPage. They must stay reachable when the domain moves, because the footer links to them.
