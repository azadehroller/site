# SEO: one head for every page

- **Purpose:** say how every page gets an SEO title, meta description, share image and canonical, using the layout that already exists, and how this host stays out of Google while that happens.
- **Inputs used:** `astro-app/src/layouts/Layout.astro`, `objects/seoFields.ts`, the page queries under `astro-app/src/sanity/queries/`, the routes under `astro-app/src/pages/`, `GetStarted.astro`, `BlogPost.astro`, `vercel.json`, `public/robots.txt`, `page-types.md` (META-A, META-B), the features check of 2026-12-18 in `features-pages.md`.
- **Date:** 2026-12-18
- **Status:** Steps 1 to 3 built 2026-12-20 (uncommitted); step 4 (filling copy) not started. Checked in the dev server: `/features/capital` (SEO group filled) emits its title, description (meta, Open Graph, Twitter); `/features/pos`, `/features`, `/get-started` and `/` (empty SEO group) emit no description and the default share image; the robots meta is unchanged on all of them.
- **Rules applied:** one place prints the tags (the layout). Editors fill the copy in the SEO group that the schemas already have. This host stays `noindex`. `llms.txt` is a separate site file (section 6).

## 1. Answer

Do this once, for the whole site. Do not add a meta description inside each page template.

`Layout.astro` already prints the head when a page hands it an `seo` object: `<title>`, meta description, canonical, Open Graph (title, description, url, image, image alt) and Twitter (card, title, description, image). Two pages already do that hand-off: Get Started and a blog post. Every other route passes only a title, so the description and the image never appear, even on the pages whose query already fetched them.

The studio side is already global. `seoFields` (`seoTitle`, `seoDescription`, `seoImage` with alt, `noIndex`, `canonicalUrl`) is on the page documents. Blog posts use the same fields under their own names, plus a hidden legacy `metaDescription` and a featured-image fallback.

Three layers already keep this host out of Google. Leave all three. Filling descriptions does not make the site indexable.

| Layer | Where | What it does |
|---|---|---|
| Meta robots | `Layout.astro` | Every page that uses the layout gets `noindex, nofollow, noarchive, nosnippet`. Hardcoded. The `noIndex` value is read and never used. |
| Response header | `vercel.json` `X-Robots-Tag` on `/(.*)` | Same four directives, including pages that do not use the layout. |
| Crawlers | `public/robots.txt` | `Disallow: /` for `*`, and the same for the named AI bots (GPTBot, ClaudeBot, Google-Extended, PerplexityBot and the rest of that file). |

`/access` prints the same robots meta in its own HTML. Debug routes (`/_debug/*`, `/debug/global-stats`) and `/404` use the layout, so they are covered. They do not need Sanity SEO fields.

The document `noIndex` toggle is the later, per-page switch (a page that should stay hidden after go-live). It is not the switch for this host. Keep it stored. Do not let it replace the three layers above.

## 2. What already reaches the head

| Page | Query fetches | Route passes to `Layout` |
|---|---|---|
| `/get-started` | all five fields, image resolved | `seo` object in `GetStarted.astro`. This is the pattern to copy. |
| `/blog/<slug>` | all five, plus `metaDescription`, excerpt, featured image | `seo` object in `BlogPost.astro`. Description falls back to the legacy meta description, then the excerpt. Image falls back to the featured image. |
| `/industries` | `seoTitle`, `seoDescription` only | `seoTitle` is used as the title prop. The description is fetched and dropped. No image, no `noIndex`, no `canonicalUrl`. |
| `/<slug>` landing page | `seoTitle`, `seoDescription` only (`getLandingPage`) | Neither. The route uses the document `title`. |
| Home, features index, feature, industry, solution, product index, product, partners index, partner, competitors index, competitor, blog index, blog topic, blog author, blog pagination | none of the five | Document `title` only (blog index is the literal `"Blog"`). |

`getPage` (the non-landing half of `/<slug>`) does not fetch the fields. `FeaturesLandingPage` and `ProductLandingPage` in `types.ts` do not include `SEOFields`; the other page interfaces that were checked do (`Homepage`, `Feature`, `Industry`, `LandingPage`, `Solution`, and the partner and competitor types).

## 3. What to build

One fragment, one helper, then every page query and every route. The layout stays the only template that prints tags.

**GROQ fragment**, same projection Get Started already uses:

```groq
seoTitle,
seoDescription,
seoImage{ asset->{ _id, url }, alt },
noIndex,
canonicalUrl
```

Add it to every page query in section 2 that does not already return all five. Get Started and `getPost` already do. Industries landing and `getLandingPage` need the image, `noIndex` and `canonicalUrl` added to what they fetch.

**Helper** `pageSeo(doc)` next to the other small utils, matching the object `GetStarted.astro` builds: `cleanStega` on the strings, image only when `asset.url` is set, `noIndex` only when it is exactly `true`. Optional fallbacks, used the way the blog post uses them: a description (excerpt) and an image (featured image). The content `description` field on a feature or a landing page is a blurb, not the meta description, so it is not a fallback.

**Each route** then does `<Layout title={doc.title} seo={pageSeo(doc)} ...>`. `seoTitle` wins inside the layout (`seo.seoTitle || title`), which is what Get Started and the blog post already rely on. Pages with no document (404, debug, access) keep passing nothing.

**Types.** Add `SEOFields` to `FeaturesLandingPage` and `ProductLandingPage` when those queries start returning the fields. Check the same on any page interface whose query is wired in that pass.

**Default share image.** Live `/features`, `/features/pos` and `/features/ai-assistant` all use one image, `https://www.roller.software/hubfs/raw_assets/public/rolls-theme/images/og.png`. Most drafts have no `seoImage` yet. Give the layout one site fallback (a file in `public/`, used when neither `seoImage` nor `fallbackImage` is set) so every page emits `og:image` and `twitter:image`. A page that sets `seoImage` still wins. There is no site-settings document for this today; a file is enough.

**Copy is a later pass.** The helper does not write titles or descriptions. An empty `seoDescription` means the layout emits no description tag, which is what it does today. Fill the SEO group in Sanity per section, from the live head, the same way feature copy was read page by page. Features is the first section with samples already written down (`features-pages.md`, the 2026-12-18 SEO note). The other 27 feature heads were not fetched.

Blog index, topic, author and pagination have no SEO document of their own in the route today. `/blog` can use `blogLandingPage` (the schema already has `seoFields`; the landing query does not fetch them). A topic or author page can use the topic or author name as the title until those types grow the same fields. Pagination keeps the listing title.

## 4. What the head contains once a route passes `seo`

Already printed by the layout, so this pass does not add tags:

| Tag | Source |
|---|---|
| `<title>` | `seoTitle`, otherwise the document title |
| `meta name="description"` | `seoDescription`, otherwise the fallback description. Omitted when both are empty. |
| `link rel="canonical"` | `canonicalUrl`, otherwise this request's path on the production host (`Layout.astro` already rebases non-production hosts). |
| `og:title`, `og:description`, `og:url`, `og:image`, `og:image:alt` | Same values. `og:type` is `website`. |
| `twitter:card` (`summary_large_image`), `twitter:title`, `twitter:description`, `twitter:image` | Same values. |
| `meta name="robots"` | The staging lock in section 1. Unchanged. |

Still out of this pass, and not required for the description and the image to show: `og:site_name`, WebPage and CollectionPage JSON-LD (`page-types.md` META-B). `faqBlock` already emits one FAQPage object when it has questions. The layout already emits the site Organization object.

## 5. Order

| Step | Work | Done when |
|---|---|---|
| 1 | **Done.** Fragment + `pageSeo`. No route changes yet. | Get Started and the blog post can call the helper and the head is unchanged. |
| 2 | **Done** for home, features index and feature, industries index and industry, solution, product index and product page, partners and competitors (index and detail), `/<slug>` page and landing page. Not done: blog index, topic, author (section 3 note). Add the fragment to every page query in section 2, and pass `seo={pageSeo(doc)}` from every route that has a document. | A feature page, the homepage, an industry page and a `/<slug>` landing page each emit description and image when the fields are filled, and emit neither when they are empty. |
| 3 | **Done** (`public/images/og-default.png`, the 1200 x 630 image live uses; `Layout.astro`, host origin). Default share image in the layout. | A page with an empty `seoImage` still has `og:image`. |
| 4 | Fill the SEO group, section by section, drafts only. Features first. | View source on a filled draft shows the live title and description. The robots meta is still `noindex`. |

Check after step 2 that Get Started and a blog post still match their current head (title, description, image, canonical). The three locks in section 1 stay. Do not remove the robots meta, the `X-Robots-Tag` header, or `Disallow: /` as part of this work.

## 6. Not this work

- **`llms.txt`.** A missing markdown file at `/llms.txt` (live returns an HTML 404). Written up in `features-pages.md`. It is a site file, not a field on each page.
- **Turning indexing on.** A go-live decision. The per-page `noIndex` toggle starts to matter only after the three locks come off.
- **Inventing descriptions in code** for pages whose SEO group is empty.

## 7. Built 2026-12-20

- `astro-app/src/sanity/queries/seo.ts`: the `seoFields` GROQ fragment, added to the top-level projection of the 14 page queries listed in step 2 (the two that had only title and description now return all five fields).
- `astro-app/src/utils/seo.ts`: `pageSeo(doc, fallbacks?)`, same output as the object Get Started builds; optional description and image fallbacks.
- Every route above passes `seo={pageSeo(doc)}` to `Layout`; the Industries template does the same. Get Started and the blog post keep their own objects (unchanged).
- `Layout.astro`: last-resort `og:image` / `twitter:image` is `/images/og-default.png` on the request origin. `SEOFields` added to `FeaturesLandingPage` and `ProductLandingPage`.
- Not touched: the three staging locks, `noIndex` (still read and unused), blog index, topic, author and pagination routes, JSON-LD.
- Check: `astro check` 113 errors before and after (all existing); no new ones.
