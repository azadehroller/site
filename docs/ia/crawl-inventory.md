# Crawl inventory: roller.software

| | |
|---|---|
| **Purpose** | Evidence base for the IA work. Records what is live on roller.software today, page by page, and how that compares with the baseline audit in `design-system.html`, the Astro routes in `astro-app/src/pages`, and the Sanity schemas in `studio/src/schemaTypes`. |
| **Inputs used** | Live crawl of `https://www.roller.software` (robots.txt, sitemap.xml, every sitemap URL, and every internal link found in the header, footer and page bodies). `design-system.html` (sections "What's on roller.software today" and "Figma to Atomic", plus its embedded page and module data). `astro-app/src/pages/**`, `astro-app/src/utils/sanity.ts`, `astro-app/vercel.json`, `astro-app/astro.config.mjs`. `studio/src/schemaTypes/index.ts` and `documents/*`, `studio/src/lib/presentation/resolve.ts`. |
| **Crawl date** | 2026-12-07 (server clock: started 03:35 GMT, about 75 minutes) |
| **Status** | Awaiting approval |
| **Companion file** | `docs/ia/crawl-inventory.csv`: one row per URL (1,263 rows, 35 columns). Every `URL-xxxx` ID below refers to a row there. |
| **Correction note** | 2026-12-08: section 8.3 now lists the `competitor` document type, which the first version missed. Competitor pages have a schema; only the route path is wrong. No other content changed. |

## Summary

The live site is bigger than its sitemap. The sitemap lists 913 URLs, which is the same count as the 26 November baseline, and the category split matches exactly. Following links turned up another 258 fetchable URLs, plus 92 blog pagination URLs that were recorded but not fetched. Of the 1,118 live pages that return 200, 750 are blog posts. The biggest surprise is a partner and integration directory of 119 pages (`/partners`, `/integrations`, and their `/partner/<name>` profile and `/contact` pages). These pages are served by a third-party tool (PartnerPage), not HubSpot. They are linked from the footer but are not in the sitemap, and neither the baseline nor the repo accounts for them. Other gaps between the live site and the repo: competitor pages are live at `/competitor/<slug>` (singular) but the repo routes `/competitors/<slug>`. Product launches are live at `/product-launch/<slug>` but the repo routes `/product/<slug>`. Blog topics are live at `/blog/tag/<slug>` but the repo uses `/blog/topic/<slug>`. Customer stories, events, reports, content hubs and nested pages such as `/about-us/values` and `/industries/<industry>/<product>` have no route at all. In total, 214 live pages, 19% of the 1,118, have no matching Astro route. On the live site itself, the sitemap lists 17 URLs that 301 to a trailing-slash version and 4 noindex pages. 264 indexable pages, 31 of them non-blog pages, are reachable only through the sitemap. Live HubSpot templates are used inconsistently: feature pages run on 4 different templates.

---

## 1. Method and limits

**How the crawl worked**

1. Fetched `robots.txt` and `sitemap.xml`. `roller.software` 301s to `www.roller.software`. The robots file disallows only `/qa-*`, `/blog/qa-*`, `/_hcms/preview/`, `/hs/manage-preferences/`, `/hs/preferences-center/` and `hsCacheBuster`/`hs_preview` query URLs. There is no crawl-delay, and all of these rules were respected.
2. Queued all 913 sitemap URLs (non-blog first), then added every internal link found on each fetched page. Each link was tagged by where it appeared: `nav` (inside `<header id="header">`), `footer` (inside `<footer>`), or `in-body` (anywhere else).
3. Fetching was polite: one request at a time with a 0.6 s pause, a generic user agent (`Mozilla/5.0 (compatible; site-audit/1.0)`), and redirects followed manually so every hop was recorded. No forms were submitted and no authenticated areas were touched.
4. Each HTML page was parsed for: `<title>`, every H1, meta robots, the `X-Robots-Tag` header, canonical, `hreflang`, `lang`, the body template class (HubSpot `tpl-*`), the HubSpot page kind (`hs-site-page`, `hs-landing-page`, `hs-blog-post`, `hs-blog-listing`), module asset files, JSON-LD types, and the ordered list of drag-and-drop sections. For each section the parser records its module root classes and first heading.
5. Section visibility was read from HubSpot's per-row CSS, so sections shown only on desktop, shown only on mobile, or hidden everywhere are labelled rather than double-counted.
6. Near-duplicates were found by comparing the main text of all non-blog-post pages (5-word shingles, Jaccard similarity of 0.6 or more).

**Limits**

| ID | Limit | Effect |
|---|---|---|
| LIM-01 | Blog pagination (`/blog/page/N`, `/blog/tag/<tag>/page/N`, `/blog/author/<name>/page/N`) was recorded but not fetched, except `/blog/page/2` as a sample. | 92 URLs are in the CSV with status `not fetched`. |
| LIM-02 | Subdomains were not crawled. Only their root URLs were checked for status (see section 7). | Help centre, academy, API docs, app and hardware content is out of scope. |
| LIM-03 | HubSpot forms render client-side. The crawler sees the form module wrapper (`hs:form`), not the fields. | Form fields are **not verified**. |
| LIM-04 | Module names come from module asset file names and module root CSS classes. Modules that ship no asset and have unnamed root markup show up as their root tag (`header`, `div`, `section`). | Some section labels in the CSV are generic. |
| LIM-05 | PartnerPage pages (`/partners`, `/integrations`, `/…/partner/…`) have no `<main>` landmark and no HubSpot sections. The CSV records their headings instead. | Section structure for these 119 pages is shallow. |
| LIM-06 | One URL with a raw non-ASCII character in an in-body link (`/blog/art-play-café-used-roller-capital`) failed to fetch in that form. Its percent-encoded form was fetched fine. | Recorded as an error row. Not a site fault. |
| LIM-07 | `/partners/partner/good-times-tech` returned 504 (gateway timeout) once and was not retried. | **Not verified**. It may be a transient error. |
| LIM-08 | Page-type classification is my judgement, based on URL, template class and section structure. | All `page_type` values are **inferred**. |
| LIM-09 | The Sanity dataset was not queried. | Whether a Sanity document exists for any live URL is **not verified**. Repo coverage below refers to routes, not content. |

---

## 2. Summary counts

| Measure | Count |
|---|---|
| URLs in sitemap.xml | 913 (all have `lastmod`; newest 2026-12-03) |
| URLs in the inventory (CSV rows) | 1,263 |
| Fetched | 1,171 |
| Recorded but not fetched (pagination, LIM-01) | 92 |
| Live pages (final 200) | 1,118 |
| of which blog posts | 750 |
| of which non-blog pages | 368 |
| Redirects (first response 3xx) | 62. Of these, 17 only add a trailing slash and the page lives at the slash URL; 45 point to a different URL. |
| Errors | 8 (6 × 404, 1 × 504, 1 fetch error; see section 5.2) |
| Live pages **not** in the sitemap | 206 (plus the 92 unfetched pagination URLs) |
| Live pages found **only** via the sitemap (no internal link from any crawled page) | 264 (233 blog posts, 31 others) |
| Internal paths linked from the global header (on `/`) | 45 |
| Internal paths linked from the global footer (on `/`) | 40 (incl. one PDF) |
| Not indexable (noindex or canonicalised elsewhere) | 7 (section 5.3) |
| `hreflang` alternates on any page | 0 |
| HubSpot page kinds | 750 blog posts, 157 website pages, 78 blog listings, 11 landing pages, 122 with no HubSpot body class (119 PartnerPage, the legacy customer-stories blog, and one noindex test page) |

---

## 3. Page types (inferred)

IDs are stable. Later documents (`sitemap.md`, `page-types.md`) will reference them. "Pages" counts live 200 pages, including the 17 trailing-slash pages.

| ID | Page type | Pages | Live URL pattern | Live templates (`tpl-*`) | Typical sections, in order (most common modules) |
|---|---|---|---|---|---|
| PT-01 | Home | 1 | `/` | home | hero (heading-composition + button-stack + image), logo wall, "what brings you" card carousel, 2 × features-stacked-content, CTA banner, review + stats band. 3 more sections are present in the markup but hidden on all devices. |
| PT-02 | Conversion (pricing, get started, demo) | 4 | `/pricing/`, `/get-started/`, `/demo`, `/fr/commencer` | pricing, get-started, demo, simple-header | Pricing: hero, logo wall, plan cards (card-pricing), stats, FAQ, CTA. Get started: form section with region-based Calendly, quotes, stats, FAQ. |
| PT-03 | Features index | 1 | `/features` | features-list | hero, card grid, review + stats, FAQ, testimonial slider |
| PT-04 | Feature detail | 30 | `/features/<slug>` | **4 templates**: home 18, default 4, industry-individual 4, feature-individual 4 | hero, logo wall, features-stacked-content, horizontal slider, industry selector + stats, quote, FAQ, CTA (median 7 sections) |
| PT-05 | Industries index | 1 | `/industries` | home | industry selector, logo wall, features-stacked-content, quote, CTA. **No H1.** |
| PT-06 | Industry detail | 21 | `/industries/<slug>` | industry-individual 20, home 1 | hero, logo wall, quote + logos, results-list, features-stacked-content, centred-hero, comparison table, industry selector, FAQ, CTA (median 9) |
| PT-07 | Industry × product sub-page | 7 | `/industries/<industry>/<product>` | home | hero, logo wall, results-list, features-stacked-content, stats, FAQ, CTA |
| PT-08 | Competitor comparison | 17 | `/competitor/<slug>` (16), `/centeredge-software-alternative/` (1) | home | hero, logo wall, features-stacked-content, results-list ("ROLLER vs X"), CTA (median 6) |
| PT-09 | Partner programme (recruitment) landing | 3 | `/partner-program`, `/partners/integration`, `/partners/service` | features-list, industry-individual | hero, partner cards, stats, form, FAQ |
| PT-10 | Partner detail (HubSpot) | 10 | `/partners/<slug>` (2 of them at trailing-slash URLs) | home 7, default 2, industry-individual 1 | hero, logo wall, features-stacked-content, stats, FAQ, CTA. `/partners/alvarado` has 4 H1s. |
| PT-11 | Partner directory (PartnerPage) | 2 | `/partners`, `/integrations` | none (third-party) | filterable directory listing (**not HubSpot**) |
| PT-12 | Solution (business stage or segment) | 3 | `/solutions/<slug>` | industry-individual, solution-individual | hero, stats, cards, quote, review badges, results-list, form, industry selector |
| PT-13 | Customer story | 4 | `/customers/stories/<slug>` (2, current), `/customer-stories/<slug>` (2, legacy blog) | default / legacy theme | summary (interactive-summary), case-study, stats, image carousel, results-list |
| PT-14 | Product launch | 3 | `/product-launch/<slug>` | special-bg | special heading, feature-introduction × 4, image-video modals, reports banner |
| PT-15 | Product launch index | 1 | `/product-launch` | product-listing | launch cards |
| PT-16 | Report or gated content landing page | 21 | root-level: `/2027-benchmark-report`, `/analytics-ebook`, `/venue-launch-checklist`… | home 15, attractions-report 2, default 2, pulse-report 1, no-header 1 | often a single form section (image + heading + HubSpot form; median 1 section). Benchmark pages: 7 to 23 sections. |
| PT-17 | Year in review | 3 | `/2023-rollup`, `/2024-rollup`, `/2025-roll-up-year-in-review` | home, rollup | features-by-month, stats, award logos, image carousel, confetti |
| PT-18 | Event or webinar | 12 | root-level (`/iaapa-europe-2026`, `/*-webinar`), `/events/<slug>`, `/fr/webinar-…` | home 4, default 4, events-premium 3, dark-simple-header 1 | hero, booth programming, testimonial slider, registration form |
| PT-19 | Legal or policy | 13 | root-level (`/master-terms`, `/privacy-policy`, `/dpa`, `*-terms*`) | default, get-started | header + rich text |
| PT-20 | Blog post | 750 | `/blog/<slug>` (744), `/blog/tag/<tag>/<slug>/` (5), `/blog/customer-stories/<slug>` (1) | blog post (empty `tpl-` class) | H1, key takeaways, anchor sidebar, rich-text body, FAQ (faq-2 or faq2), related articles |
| PT-22 | Blog listing | 81 fetched (+92 pagination) | `/blog`, `/blog/tag/<tag>` (49), `/blog/author/<name>` (26), `/blog/page/N`, `/customer-stories/tag/…`, `/customer-stories/author/…`, `/circustrix/blog` | blog-index | post grid with tag filter |
| PT-23 | Company | 5 | `/about-us`, `/about-us/values`, `/company-facts`, `/security`, `/people-and-culture/careers-jobs` | about, default, general | hero, rich text, tabs, open jobs |
| PT-24 | Support or services | 4 | `/support`, `/professional-services`, `/professional-services/<slug>` | home, pro-services | hero, cards, testimonial, CTA. The two sub-pages have no H1. |
| PT-25 | Utility | 1 | `/waiver-error` | about | single message |
| PT-26 | Directory partner profile (PartnerPage) | 62 | `/partners/partner/<slug>` (29), `/integrations/partner/<slug>` (33) | none (third-party) | partner name, description, "Ready to connect" CTA |
| PT-27 | Directory partner contact form (PartnerPage) | 51 | `…/partner/<slug>/contact` (29 partners, 22 integrations) | none (third-party) | contact form |
| PT-28 | Content hub (curated resources) | 4 | `/blog/industries/<slug>` (2), `/resources/featured`, `/the-guest-experience-show/` | industry-individual, resources, guest-experience-show | header, blog-group menu, curated card groups, testimonial slider, form |
| PT-29 | Product or topic landing page | 3 | `/venue-management-software`, `/products/rfid`, `/guest-experience` | home, default, guest-experience-show | hero, logo wall, features-stacked-content, industry selector, FAQ |

PT-21 (secondary blog post) is reserved but has no live instances.

**Template inconsistency (evidence for the IA):** the HubSpot `tpl-home` template backs 75 pages across 10 page types. Feature detail pages use 4 different templates, and report pages use 5. Live templates do not map one-to-one to page types, so template names are no guide to page types.

---

## 4. URL tree by section

Counts are live 200 pages. `[H]` means linked from the global header, `[F]` from the global footer. The full list is in the CSV.

```
/                                         PT-01 [H]
├── /features                       (31)  PT-03 index [H] + 30 PT-04 (13 in header, 13 in footer)
│   └── /features/pos-system/             noindex, not in sitemap, linked from a blog post (AN-08)
├── /industries                     (29)  PT-05 index [H] + 21 PT-06 + 7 PT-07
│   ├── /industries/<industry>            11 in header or footer
│   └── /industries/<industry>/<product>  7: fec/pos-system, fec/ticketing-system, playcenter-software/online-ticketing-system,
│                                            playground-software/play-center-point-of-sale-system, trampoline-parks-software/pos,
│                                            trampoline-parks-software/ticketing-software, wake-parks-management-software/ticketing-system
│                                            (two of these sit under parent slugs that now 301: playcenter-software, wake-parks-management-software)
├── /competitor/<slug>              (16)  PT-08   no index page (/competitor and /competitors both 404)
├── /centeredge-software-alternative/     PT-08   competitor page outside the /competitor/ pattern
├── /solutions/<slug>                (3)  PT-12 [H] enterprise, grow-your-business, multi-venue  (no /solutions index: 404)
├── /partner-program                      PT-09 [H][F]
├── /partners                        (1)  PT-11 [F] PartnerPage directory ("Service partner directory")
│   ├── /partners/<slug>            (10)  PT-10 HubSpot partner pages (alvarado, qubicaamf [H]; groupon, intercard at slash URLs)
│   ├── /partners/integration, /service   PT-09 programme recruitment pages
│   └── /partners/partner/<slug>[/contact] (58 fetched, 1 × 504)  PT-26/27 PartnerPage
├── /integrations                    (1)  PT-11 [F] PartnerPage directory ("Integration partner directory")
│   └── /integrations/partner/<slug>[/contact] (55)  PT-26/27 PartnerPage
├── /customers/stories/<slug>        (2)  PT-13 [H] area-51, we-rock-the-spectrum   (no /customers index: 404)
├── /customer-stories/...            (5)  legacy HubSpot blog: 2 stories + 3 tag/author listings; /customer-stories itself 301s to /blog/tag/customer-stories
├── /product-launch                  (4)  PT-15 [H] + 3 PT-14 (may-2026, november-2025, november-2026 [H])
├── /blog                          (829)  /blog [H][F], 750 posts, 49 tags, 26 authors, /blog/page/2,
│   │                                     /blog/industries/<slug> (2 content hubs), 92 pagination URLs not fetched
│   └── /blog/tag/customer-stories        [H][F] "Customer Stories" nav item points to a blog tag, not a story index
├── /about-us                        (2)  PT-23 [H][F], /about-us/values [F]
├── /people-and-culture/careers-jobs      PT-23 [F]  (/careers 301s here; /people-and-culture 404)
├── /professional-services           (3)  PT-24 [H] + implementation, training-and-technical
├── /support                              PT-24 [H][F]
├── /events/<slug>                   (2)  PT-18 iaapaexpo2024, iaapafecsummit2025 (not in sitemap)
├── /fr/<slug>                       (2)  noindex: commencer, webinar-bowling-first-nikito-multi-activites  (/fr 404)
├── /products/rfid                        PT-29  (/products 301s to /features/online-ticket-system)
├── /resources/featured                   PT-28  (/resources 404)
├── /circustrix/blog                      PT-22 separate legacy co-branded HubSpot blog (/circustrix 301s to /)
└── root-level single pages         (~60)
    ├── conversion: /pricing/ [H][F], /get-started/ [H][F], /demo [H][F]
    ├── reports and gated content (PT-16): /2025-benchmark-report, /2026-benchmark-report, /2027-benchmark-report [H], /2025-pulse-report*,
    │     /2026-pulse-report, /2026-industry-benchmark-report-pre-register*, /2025-roller-skating-trends-report, /2025-water-park-trends-report,
    │     /2026-bowling-trends, /analytics-ebook, /chatgpt-ebook*, /membership-ebook, /gx-show-ebook, /guest-experience-playbook,
    │     /expanding-your-business-playbook, /opening-your-first-attraction-playbook, /school-vacation-optimization-guide,
    │     /venue-launch-checklist, /party-parent-report, /mystery-shopper-report/, /loyalty-matters (noindex)
    ├── events and webinars (PT-18): /2026-wwa, /iaapa-europe-2026, /iaapa-expo-orlando-2026, /iaapaexpo2025*, /business-growth-webinar*,
    │     /party-parent-webinar*, /self-service-experiences-webinar*, /2025-pulse-report-webinar-registration*, /from-airport-bowl-to-mega-city-webinar
    ├── year in review (PT-17): /2023-rollup, /2024-rollup, /2025-roll-up-year-in-review
    ├── company: /company-facts, /security [F]
    ├── legal (PT-19): /master-terms [F], /privacy-policy [F], /dpa, /api-terms-of-service, /capital-terms-of-service,
    │     /instant-cashout-terms-of-service, /advanced-channel-management-supplemental-terms, /roller-connect-salesforce-terms,
    │     /roller-reseller-terms-of-use, /rpp-terms, /job-applicant-privacy-policy, /sample-privacy-policy*, /cross-site-tracking (noindex test page)
    ├── topic landing pages (PT-29): /venue-management-software, /guest-experience [H]
    ├── content hub: /the-guest-experience-show/ [H][F]
    └── utility: /waiver-error
    (* = live but not in sitemap)
```

**Global navigation observed** (header and footer on `/`; HubSpot pages share it):

- **Header mega menu:** Features (grouped "Sell online & in-venue", "Serve your guests", "Market your venues", "Manage business operations", "AI for attractions"; one item, "Access Control", points to `/partners/alvarado`); Industries (8 industries + "See all"); Customer stories (2 stories) and Solutions (3); Resources (About us, Customer Stories → blog tag, Help Center ↗, Product Launch, Blog, Partner Directory → `/partner-program`, Contact Support, Guest Experience Philosophy, Demo Videos, Professional Services, ROLLER Academy ↗, API docs ↗); promos (QubicaAMF, 2027 benchmark report, November 2026 launch, a blog post); Pricing; Contact sales; phone; Login ↗; Get started.
- **Footer:** Pricing, Get started, Contact Support ↗; Features (13 + Hardware ↗); Industries (10); Company (About, Careers, Values, Partner with ROLLER, Integration Partner Directory, Service Partner Directory, Security, Modern Slavery Statement PDF); Resources (Blog, Academy ↗, Demo Videos, Guest Experience Show, Customer Stories); Support (Contact, Help Center ↗, API docs ↗); Terms; Privacy; social links.
- **Label and URL mismatches in navigation:** "Partner Directory" (header) goes to `/partner-program`, while the footer's "Integration/Service Partner Directory" goes to `/integrations` and `/partners`. Two different things share one name. "Customer Stories" goes to `/blog/tag/customer-stories`, not a story index. "HQ" is the label for `/features/multi-venue-management`. "iQ" is the label for `/features/ai-assistant`. "Reporting & Analytics" (header) and "Reporting" (footer) both go to `/features/point-of-sale-reports`. Footer partner directory links carry `_gl` tracking parameters and use the bare `roller.software` host.

---

## 5. Redirects, errors, indexability and other anomalies

### 5.1 Redirects (62)

**Sitemap URLs that redirect (17).** Sixteen 301 to their own trailing-slash version, which is where the live page and its canonical sit: `/pricing`, `/get-started`, `/the-guest-experience-show`, `/mystery-shopper-report`, `/centeredge-software-alternative`, `/partners/groupon`, `/partners/intercard`, `/blog/axe-throwing-software-buyers-guide`, `/blog/ice-rink-business-guide`, `/blog/rock-climbing-software-buyers-guide`, `/blog/iaapa-fec-summit-2024`, and 5 blog posts under `/blog/tag/<tag>/<slug>`. The seventeenth, `/customer-stories`, 301s to `/blog/tag/customer-stories`. In every case the sitemap lists a non-canonical URL.

**Legacy redirects found through in-body links (45).** These show the redirect debt the new site will inherit. Grouped:

| Group | Examples (from → to) |
|---|---|
| Old product URLs | `/products/crm` → `/features/crm-experience`; `/products/giftcard`, `/products/ticketing`, `/products/waivers` → features; `/old/products/pos` → `/features/pos/` → `/features/pos`; `/products/blog/*` → `/blog/*`; `/products` → `/features/online-ticket-system` |
| Renamed features | `/features/discount-codes` → `/features/pricing-strategy`; `/features/guest-experience-score`, `/gx-score` → `/features/guest-feedback-software`; `/features/hq-add-on`, `/hq-accounts`, `/feautures/hq-add-on` (typo) → `/features/multi-venue-management`; `/roller-payments` → payments; `/online-ticketing-and-bookings` → ticketing |
| Renamed industries | `/industries/amusement-parks-software`, `/industries/trampoline-parks`, `/industries/playcenter-software`, `/industries/wake-parks-management-software`, `/industries/mini-golf%20` |
| Conversion aliases | `/request-a-demo`, `/request-a-demo-roller`, `/get-started-2023`, `/get-started-ab` → `/get-started/` (several are 2-hop chains) |
| Partners | `/integration-partners` → `/partners`; `/partners/redeam` → `/features/channel-management` |
| Legal and trust | `/terms-of-service` → `/master-terms`; `/paymenttos` → `/rpp-terms`; `/sub-processors` → `trust.roller.software/subprocessors` |
| Blog consolidation | 9 old blog slugs → newer posts or features; `/blog/client-interviews-…` is a 3-hop chain via `/customer-stories/…` |
| Other | `/circustrix` → `/`; `/visitation-management-platform` → `/`; `/pro-service-request` → `/professional-services`; `/careers` → careers page; `/blog/topic/<x>` → `/blog/tag/<x>` (checked by hand) |
| **Broken chain** | `/contact-us` → `support.roller.software/…` → `mysupport.roller.software/…` → **404** |

Hosts: `roller.software` → `www.roller.software` (301). `http://` → `https://` (301). URLs with a trailing slash 301 to the non-slash version, except the 17 pages above, which go the other way. **The site has no single trailing-slash rule.**

### 5.2 Errors (8)

| ID | URL | Status | Linked from |
|---|---|---|---|
| ER-01 | `/blog/braintree-alternatives` | 404 | `/blog/integrated-vs-non-integrated-payments` (this page was in the baseline sample with a title; see section 8) |
| ER-02 | `/blog/business-analytics-software-for-attractions-turn-data-into-revenue-roller` | 404 | `/features/party-booking-software` |
| ER-03 | `/blog/future-survival` | 404 | `/industries/axe-throwing-software` |
| ER-04 | `/blog/global-payments-alternatives` | 404 | `/blog/checkout-optimization` |
| ER-05 | `/products/pos` | 404 | `/blog/4-ways-to-transform-your-trampoline-park-with-all-in-one-software` |
| ER-06 | `/reseller-terms-and-conditions` | 404 | `/advanced-channel-management-supplemental-terms` |
| ER-07 | `/partners/partner/good-times-tech` | 504 | `/partners` (**not verified**, LIM-07) |
| ER-08 | `/blog/art-play-café-used-roller-capital` | fetch error | `/customer-stories` (crawler encoding issue, LIM-06) |

### 5.3 Not indexable (7)

| URL | Reason | In sitemap |
|---|---|---|
| `/cross-site-tracking` | noindex, nofollow. Title "test cross site script", no H1, no `lang`. | **Yes** |
| `/fr/commencer` | noindex, nofollow. French get-started page with `lang="en"` and no H1. | **Yes** |
| `/fr/webinar-bowling-first-nikito-multi-activites` | noindex, nofollow. `lang="en"`, no H1. | **Yes** |
| `/loyalty-matters` | noindex, nofollow | **Yes** |
| `/features/pos-system/` | noindex. Live page "Powerful POS built for attractions", overlapping `/features/pos`. | No |
| `/blog/page/2` | canonical → `/blog` | No |
| `/blog/art-play-caf%C3%A9-used-roller-capital` | canonical → the unencoded URL | Yes |

`X-Robots-Tag` was not sent on any live page. No live page declares `hreflang`. `lang` is `en-us` on blog pages and `en` elsewhere.

### 5.4 Other anomalies

| ID | Finding | Evidence |
|---|---|---|
| AN-01 | **Sitemap omits 206 live, indexable pages.** These are the PartnerPage directory (119), 49 blog tags, 26 authors, 9 events or webinars, 4 report or registration pages, `/sample-privacy-policy`, and the legacy customer-stories listings. | CSV `in_sitemap = False` |
| AN-02 | **Orphans: 31 non-blog pages are reachable only through the sitemap.** These include 7 of 16 competitor pages and `/centeredge-software-alternative/`, `/features/ai-for-attractions`, `/industries/family-entertainment-centers`, 1 industry sub-page, `/company-facts`, `/partners/tanda`, `/partners/campaign-monitor`, the three year-in-review pages, 5 legal pages, `/resources/featured`, `/blog/industries/roller-skating-rinks`, `/2026-wwa`, two playbook pages, `/fr/commencer`, `/loyalty-matters`, `/waiver-error` and `/cross-site-tracking`. 233 blog posts are also sitemap-only. | CSV `discovered = sitemap` |
| AN-03 | **Industry hierarchy is inconsistent.** Two industry sub-pages sit under parent slugs that themselves 301 to a different parent (`/industries/playcenter-software/…` and `/industries/wake-parks-management-software/…`). `/industries/family-entertainment-centers` (a guides page) sits alongside `/industries/family-entertainment-center-software` (the product page). | section 4 |
| AN-04 | **Two parallel customer-story systems,** plus a blog tag acting as the index. Current stories live at `/customers/stories/<slug>`, legacy stories at `/customer-stories/<slug>`, one story at `/blog/customer-stories/prison-island`, and the nav "Customer Stories" link points to `/blog/tag/customer-stories`. | section 4 |
| AN-05 | **Duplicate listings across the two HubSpot blogs.** `/blog/tag/customer-stories` and `/customer-stories/tag/customer-stories`; `/blog/tag/trampoline-parks` and `/customer-stories/tag/trampoline-parks`; `/blog/author/roller-software` and `/customer-stories/author/roller-software` share H1s. | DUP H1 check |
| AN-06 | **Same partner, two directories.** XEUS appears at `/integrations/partner/xeus` and `/partners/partner/xeus` (each with a `/contact` page). Amusement Connect appears at `/partners/amusement-connect` (HubSpot) and `/integrations/partner/amusement-connect` (PartnerPage). Yellow Dog appears at `/partners/yellow-dog` and `/integrations/partner/yellow-dog-software`. | DUP H1 check |
| AN-07 | **Shared H1 or title across different pages.** The two solutions pages `/solutions/enterprise` and `/solutions/multi-venue` share the H1 "Where power meets simplicity". `/2024-rollup` and `/2025-roll-up-year-in-review` share an H1. `/guest-experience-playbook` and `/gx-show-ebook` share the title "Guest Experience Playbook". `/2026-benchmark-report` and `/2026-industry-benchmark-report-pre-register` share an H1. `/iaapa-europe-2026` and its blog recap share an H1. All 4 product-launch pages use the H1 "Product launch". | DUP checks |
| AN-08 | **Hidden competing page.** `/features/pos-system/` is noindex, not in the sitemap, and linked from a blog post. Its topic overlaps `/features/pos`. | 5.3 |
| AN-09 | **Heading structure.** 12 non-blog pages have no H1 (`/industries`, `/security`, `/the-guest-experience-show/`, both professional-services sub-pages, `/venue-launch-checklist`, `/2025-pulse-report`, `/waiver-error`, `/from-airport-bowl-to-mega-city-webinar`, `/fr/*` (2), `/cross-site-tracking`). 5 have several H1s (`/partners/alvarado` 4; `/features/channel-management`, `/industries/playground-software/play-center-point-of-sale-system` and the 2 `/blog/industries/*` hubs 2 each). 36 blog posts have 2 to 10 H1s. | CSV `h1_count` |
| AN-10 | **Responsive duplicates.** Several pages build desktop and mobile as separate sections (for example `/2025-roll-up-year-in-review`, with 5 desktop/mobile pairs). `/` and `/people-and-culture/careers-jobs` each ship 3 sections hidden on all devices. | CSV `sections` labels `(desktop-only)` / `(mobile-only)`, `sections_hidden` |
| AN-11 | **Second, legacy blog.** `/circustrix/blog` is a separate HubSpot blog on an old co-branded theme (CircusTrix, 2019), with no site header. `/circustrix` redirects to `/`. | URL-level |
| AN-12 | **Localisation is ad hoc.** Two French pages under `/fr/`, both noindex and marked `lang="en"`. No `/fr` index, no `hreflang`. The baseline also mentions a planned German page (not live; `/de` returns 404). | 5.3 |
| AN-13 | **JSON-LD is site-wide boilerplate.** Organization, SoftwareApplication, AggregateRating and WebSite appear on 995 pages. BlogPosting appears on posts, FAQPage on 75 pages, CollectionPage on listings. No Product, Event or Article types on the matching page types. | parser `jsonld` |
| AN-14 | **Near-duplicate pages (Jaccard ≥ 0.6).** `/get-started/` ~ `/loyalty-matters` (0.66; both legacy get-started theme). `/customer-stories/tag/customer-stories` ~ `/customer-stories/tag/trampoline-parks` (0.83). Two pairs of blog author pages and two pairs of tag pages also overlap. | near-dup check |

---

## 6. Discovery and navigation mismatches

| Check | Result |
|---|---|
| Header or footer links to pages **not in the sitemap** | `/blog/tag/customer-stories` (header and footer), `/partners` and `/integrations` (footer) |
| Header or footer links that **redirect** | `/pricing/`, `/get-started/` and `/the-guest-experience-show/` are linked with a trailing slash and resolve directly, but the sitemap lists the slash-less form, which 301s. Footer "Contact Support" goes off-site to `mysupport.roller.software`. |
| Sitemap URLs never linked from navigation or any page | 264 (AN-02) |
| Pages with a different header | PartnerPage pages render a copied header whose links differ, for example a link to `/business-growth-webinar`. `/fr/*`, `/demo` and some events use the `simple-header`, `dark-simple-header` or `no-header` templates. |

---

## 7. External and subdomain links

Not crawled (LIM-02); root status checked once on 2026-12-07.

| Host | Role (from link labels) | Links found | Where linked | Root status |
|---|---|---|---|---|
| `mysupport.roller.software` | Help Center / Contact Support | 3,658 | nav, footer, body | 200 |
| `academy.roller.software` | ROLLER Academy | 2,345 | nav, footer, body | 200 |
| `docs.roller.app` | API documentation | 2,328 | nav, footer, body | 200 |
| `my.roller.app` | Login | 1,173 | nav, body | 200 after redirect to `launchpad.roller.app` |
| `hardware.roller.software` | Hardware | 1,037 | footer | 200 |
| `support.roller.software` | Old help-centre host (redirects to mysupport) | 261 | body, nav | not checked; one chain ends in 404 (5.1) |
| `trust.roller.software` | Sub-processors | via redirect | – | 200 |
| `www.partnerpage.io` | PartnerPage directory vendor | 116 | PartnerPage pages | – |
| Others, under 5 links each | `status.roller.app`, `manage.roller.app`, `helpcenter.roller.software`, `roller.app`, `changelog.roller.software`, `changelog.roller.app`, `iaapa.roller.software`, `roller.zendesk.com`, `rollerdigital.wistia.com`, `email.roller.software` | – | body | not checked |

Scheduling and review vendors linked often: `cal.com` (116), `calendly.com` (11), G2, Capterra, GetApp, Software Advice.

---

## 8. Diff against the repo

### 8.1 Against the `design-system.html` inventory (baseline crawl of 26 November 2026)

The baseline does **not** contain a full URL list. It holds sitemap category counts (913 URLs), an embedded list of the 200 pages it crawled (161 non-blog, 39 sampled blog posts) with titles, and the module inventory (75 named modules plus 37 unnamed). URL-level comparison is only possible against those 200 pages.

**Counts**

| Measure | Baseline (26 Nov) | Now (7 Dec) | Change |
|---|---|---|---|
| Sitemap URLs | 913 | 913 | none |
| Blog entries in sitemap (baseline "Blog posts") | 753 | 753 (750 posts + `/blog` + 2 `/blog/industries` hubs) | none; the baseline counted the index and hubs as posts |
| Features / Industries / Competitors / Partners / Legal | 30 / 29 / 16 / 12 / 12 | 30 / 29 / 16 / 12 / 12 | none |
| Landing, reports, events + Other | 50 + 11 | 61 | none in total |
| Pages known to exist | 913 (sitemap only) | 1,118 live + 92 pagination | **+206 live pages outside the sitemap** that the baseline did not see (AN-01) |

**Added since or beyond the baseline**

| ID | What | Detail |
|---|---|---|
| DF-01 | PartnerPage partner and integration directory | `/partners`, `/integrations`, 62 profiles, 51 contact pages. Not in the baseline, the Figma template list or the repo. |
| DF-02 | Pages outside the sitemap that the baseline missed | 9 events and webinars (`/events/*`, `/iaapaexpo2025`, `/business-growth-webinar`, `/party-parent-webinar`, `/self-service-experiences-webinar`, `/2025-pulse-report-webinar-registration`), `/2025-pulse-report`, `/2026-industry-benchmark-report-pre-register`, `/chatgpt-ebook`, `/sample-privacy-policy`, `/features/pos-system/` (noindex), 49 blog tags, 26 authors, legacy customer-stories listings |
| DF-03 | Probable new sitemap entries since 26 Nov (**inferred**) | The sitemap count is unchanged although `/blog/braintree-alternatives` dropped out, so at least one URL was added. Candidates by `lastmod` after 26 Nov: `/blog/iaapa-expo-2026-recap` and `/blog/roller-partner-impact-awards-2026` (both 3 Dec). The baseline has no full URL list, so this cannot be confirmed. 12 sitemap URLs have a `lastmod` after 26 Nov (8 blog posts, `/features/payment-processing-software`, `/pricing`, `/get-started`, `/product-launch`). |
| DF-04 | Module assets not listed in the baseline | 10 legacy-theme modules on `/get-started/`, `/fr/commencer` and `/loyalty-matters` (hero, standard, items-list-a/b, 3-panels, logos, testimonial, social-links, get-started, form-modal). Also events-booth-programming (3 event pages), image_slider_gallery (19 blog pages), quote-new (3), text-banner (2 content hubs), features-card (1), video (`/about-us`) and sections (`/pricing/`). `/get-started/`, `/about-us` and `/pricing/` were in the baseline sample, so either these modules were added since 26 Nov or the baseline's parser skipped asset names with a numeric ID prefix (**inferred**: most likely the latter for the legacy-theme ones). `comparison-table` now also loads its own asset, while the baseline found it from markup only. |

**Removed or gone**

| ID | What | Detail |
|---|---|---|
| DF-05 | `/blog/braintree-alternatives` | In the baseline sample with a title. Now 404 and out of the sitemap. Still linked from `/blog/integrated-vs-non-integrated-payments`. |
| DF-06 | Baseline modules no longer detected | None. All 75 named modules from the baseline are still detected (after normalising asset-name prefixes). |

**Mismatches**

| ID | What | Detail |
|---|---|---|
| DF-07 | Titles | 0 substantive title changes across the 199 surviving sample pages. 70 differ only by a ` \| ROLLER` or ` - ROLLER` suffix that the baseline does not show. That is most likely normalisation in the baseline (**inferred**). |
| DF-08 | Trailing-slash URLs | The baseline recorded `/pricing/`, `/get-started/`, `/partners/groupon/` and similar with a slash. The sitemap lists them without one, and those URLs 301. This is not a change, but it is a sitemap fault (5.1). |
| DF-09 | `/customer-stories` | The baseline stored it with its URL as the title (it did not resolve as a page). It is a 301 to `/blog/tag/customer-stories`. |
| DF-10 | Page types missing from the baseline's 7 Astro templates | The baseline's template list (Page, Feature, Industry, Product launch, Customer story, Article, Listing) does not cover: competitor comparison (PT-08, 17 pages), industry × product sub-pages (PT-07), partner detail (PT-10), PartnerPage directory (PT-11/26/27), year in review (PT-17), and blog tag and author listings as their own SEO surfaces. Under the baseline's own mapping, most of these would fall into "Page", which may be fine. This is flagged for `page-types.md`. |
| DF-11 | Module counts | Baseline counts are per 200 sampled pages. Now they are per 1,118 live pages. Blog-only modules (faq-2, faq2, key-takeaways, blog-sidebar-anchor-links, menu-section) appear on 750 to 820 pages, as the baseline predicted ("blog-only modules appear on more posts than listed"). Non-blog counts are within ±5 of the baseline (for example heading-composition 145 vs 140, FAQs 75 vs 78, results-list 48 vs 49). |

### 8.2 Against Astro routes (`astro-app/src/pages`)

**Live pages by matching route** (route matching only; whether content exists in Sanity is **not verified**, LIM-09)

| Repo route | Sanity type it loads | Live pages it would serve | Notes |
|---|---|---|---|
| `blog/[slug]` | post | 744 | |
| `[slug]` | landingPage, then page | 61 root-level pages | `/pricing/` would land here. The `pricingPage` singleton is never queried (8.3). |
| `features/index`, `features/[slug]` | featuresLandingPage, feature | 1 + 30 | `/features/pos-system/` is included |
| `industries/index`, `industries/[slug]` | industriesLandingPage, industry | 1 + 21 | |
| `partners/index`, `partners/[slug]` | partnersLandingPage, partner | 1 + 12 | Live `/partners` is the PartnerPage service-partner directory, not a HubSpot partner landing page. |
| `solutions/[slug]` | solution | 3 | |
| `blog/author/[slug]` | blogAuthor | 26 | |
| `blog/page/[page]` | post | 1 fetched (+ pagination) | |
| `get-started.astro` | getStartedPage | 1 | live canonical is `/get-started/` |
| `index.astro` | homepage | 1 | |
| **Total with a route** | | **904** | |

**Live pages with no route: 214 (19% of live pages)**

| Live pattern | Pages | Nearest repo route | Mismatch |
|---|---|---|---|
| `/partners/partner/<slug>[/contact]` | 58 | none | PartnerPage directory (DF-01) |
| `/integrations/partner/<slug>[/contact]` | 55 | none | PartnerPage directory. `/integrations` itself would hit `[slug]`. |
| `/blog/tag/<tag>` | 49 | `blog/topic/[slug]` | **URL pattern differs**: live uses `tag`, repo uses `topic`. Live already 301s `/blog/topic/x` to `/blog/tag/x`. |
| `/blog/tag/<tag>/<slug>/` (posts) | 5 | none | blog posts at tag paths |
| `/competitor/<slug>` | 16 | `competitors/[slug]` | **singular vs plural** |
| `/product-launch/<slug>` | 3 | `product/[slug]` | **URL pattern differs** (`productPage` schema says "launch landing pages under /product/:slug"). `/product-launch` index would hit `[slug]`. |
| `/customers/stories/<slug>`, `/customer-stories/*`, `/blog/customer-stories/<slug>` | 2 + 5 + 1 | none | no customer story type or route |
| `/industries/<industry>/<product>` | 7 | none | `industries/[slug]` is one level only |
| `/blog/industries/<slug>` | 2 | none | content hubs |
| `/events/<slug>` | 2 | none | |
| `/fr/<slug>` | 2 | none | no localisation routing |
| `/professional-services/<slug>`, `/about-us/values`, `/people-and-culture/careers-jobs`, `/products/rfid`, `/resources/featured` | 6 | none | nested company and service pages; `[slug]` is single-segment |
| `/circustrix/blog` | 1 | none | legacy blog |

**Routes with no live counterpart**

| Repo route | Live status | Comment |
|---|---|---|
| `/product`, `/product/[slug]` | `/product` 404 | Live equivalent is `/product-launch[/<slug>]`. |
| `/competitors`, `/competitors/[slug]` | `/competitors` 404, `/competitor` 404 | Live has no competitor index; detail pages are at `/competitor/<slug>`. |
| `/blog/topic/[slug]` | 301 to `/blog/tag/<slug>` | |
| `/debug/global-stats` | n/a | A publicly routed preview page (the folder is not underscore-prefixed, unlike `_debug/`). It does not belong in the IA. Flagged for the engineers. |
| `/solutions` (referenced as a fallback in `studio/src/lib/presentation/resolve.ts`) | 404 | Neither the repo nor the live site has a solutions index. |
| `/test` (referenced in `resolve.ts` for `testPage`) | n/a | No route file. `_debug/test.astro` is excluded from routing by its underscore. |

**Trailing slash:** `astro.config.mjs` does not set `trailingSlash` (Astro's default is `ignore`). Live canonicals use a trailing slash for 17 pages and none for the rest (5.1). This needs one rule, which is a decision for `sitemap.md` and `redirects.csv`.

### 8.3 Against Sanity schemas (`studio/src/schemaTypes`)

**Document types with no live usage or no working route**

| Schema type | Finding |
|---|---|
| `pricingPage` | Registered singleton, but no Astro route or query loads it. Only link resolvers map it to `/pricing`. Live `/pricing/` exists, so the **live page has a schema but no route**. |
| `roller` | Registered. Studio preview shows `/roller/<slug>`. No Astro route and no live `/roller/` URLs. |
| `notFoundPage` | Was registered but not used. Replaced by `systemPage` on 2026-12-25. |
| `rawHtmlPage` | Registered. Presentation resolves it to `/` or `/t`. No Astro route queries it. |
| `testPage` | Registered. Used only by `_debug/test.astro`, which Astro does not route. |
| `competitorsLandingPage` | Registered with a route (`/competitors`). The live site has no competitor index. |
| `competitor` (correction, 2026-12-08) | Registered (`studio/src/schemaTypes/documents/competitor.ts`, with `seoFields`, `sections`, `announcementBar`). Competitor detail pages therefore **have** a schema; only the Astro route path is wrong (`/competitors/[slug]` vs live `/competitor/<slug>`). The first version of this section listed only `competitorsLandingPage`. |
| `productLandingPage`, `productPage` | Registered with routes `/product[/<slug>]`. Live uses `/product-launch[/<slug>]`. |
| `article`, `articlesLandingPage` | Schema files exist but are **not registered** in `schemaTypes/index.ts`. `article` is still queried by `utils/sanityCmsContent.ts` (chatbot content). |
| `blogLandingPage` | Registered. Used only for `headerTheme` in the blog query. Not a live content driver. |

**Live page types with no schema**

| Live type | Pages | Closest schema | Gap |
|---|---|---|---|
| PT-13 Customer story | 8 incl. legacy | none | No document type. The baseline recommends a structured customer story type. |
| PT-07 Industry × product sub-page | 7 | `industry` | No parent/child or product facet; route is one level only. |
| PT-16 Report or gated content | 21 | `landingPage` (generic) | No report type: fields such as gated asset and form are not modelled. |
| PT-18 Event or webinar | 12 | `landingPage` (generic) | No event type: date, location and registration are not modelled. |
| PT-17 Year in review | 3 | `landingPage` (generic) | One-off campaign pages |
| PT-28 Content hub | 4 | none | No curated-collection type |
| PT-11/26/27 Partner directory | 115 | `partner` covers HubSpot partner pages only | Directory is third-party. **Decision needed: keep it on PartnerPage or bring it in-house.** |
| PT-19 Legal | 13 | `page` (generic) | Workable as is; no effective-date or version fields |
| PT-22 Blog tag listing | 49 | `blogTopic` | Schema exists; URL segment differs (`topic` vs `tag`). |
| Localised pages (`/fr/*`) | 2 | none | No document-level localisation. Only `globalStats` has per-language (en/de) fields. |

**Block level (preliminary; the detailed mapping belongs to `section-inventory.md`).** Pages built on `page` can only place `columnsBlock`, `standaloneTwoColumnBlock`, `twoColumnSection`, `globalStatsBlock`, `divider` or post references at the top level. Everything else nests inside `columnsBlock`. Live modules with a clear schema counterpart: heading-composition, button-stack, logo-set and logo-set-global, features-stacked-content, features-detail, advanced-image, widget-trusted-partner, stats-set, stats-set-stacked, global-stats, quote, testimonial-carousel, testimonial-slider-alt, industry-selector, FAQs, results-list, comparison-table, image-video-modal, custom-form (hubspotForm), widget-user-review, divider. Live modules with **no** counterpart: card-pricing (only `featuresPricingCard` is close), image-carousel and media-frame, the launch set (feature-introduction, special-heading, interactive-summary, features-unfold), carousel-cards and cards-events, case-study, region-based Calendly, events-booth-programming, key-takeaways and blog-group-cards (blog), open-jobs and location. Schema blocks with no live module of the same name: `rotatingTextBlock`, `cardSegmentation`, `featuresHorizontalSlider` (the live markup class `features-horizontal-slide` does exist on `/features/pos`), and the layout containers `columnsBlock`, `twoColumnSection` and `standaloneTwoColumnBlock`, which replace HubSpot rows.

---

## 9. Glossary and synonyms in use

| Term used here | Meaning | Synonyms seen live (one concept, several names) |
|---|---|---|
| Feature | A product capability page under `/features/` | "Products" (old `/products/*` URLs), "Features", the nav groups "Sell online & in-venue" and so on; HQ = multi-venue; iQ = AI assistant |
| Industry | A venue vertical | "Industries", "Solutions for every industry" (title of `/industries`); the `/blog/industries/*` hubs are content, not product pages |
| Solution | A business stage or segment page (grow, multi-venue, enterprise) | Header groups it with customer stories; not an industry |
| Partner | A third party that integrates with or services ROLLER | "Partner directory" (header, goes to `/partner-program`), "Integration partner directory" and "Service partner directory" (footer, PartnerPage), "Partner with ROLLER" |
| Customer story | A case study | "Customer stories" (blog tag), `/customers/stories/`, `/customer-stories/`, case-study module |
| Report | A gated research asset | "Benchmark report", "Pulse report", "trends report", "ebook", "playbook", "guide", "checklist" |
| Section | One HubSpot drag-and-drop row (`dnd-section`) and its modules | "module" (HubSpot), "organism" (baseline) |

---

## Open questions

1. **PartnerPage directory (119 pages).** Is it in scope for the rebuild, or does it stay on PartnerPage under the same URLs? This decides whether `sitemap.md` treats it as an external property (like the help centre) or as content to model.
2. **Customer stories.** Which of the three live patterns should win (`/customers/stories/`, `/customer-stories/`, or the blog tag)? The header already links to `/customers/stories/*` for individual stories.
3. **Trailing slash.** Should the new site use a single rule (my recommendation is no trailing slash, which matches 1,000+ live pages)? Or should the 17 slash-canonical pages keep their current URLs?
4. **Repo URL patterns versus live.** Should engineering change `/competitors/` → `/competitor/`, `/product/` → `/product-launch/` and `/blog/topic/` → `/blog/tag/` to match live? Or should the new IA keep the repo patterns and redirect? The answer changes the redirect volume in deliverable 7.
5. **`/circustrix/blog`, `/fr/*` (both noindex) and `/cross-site-tracking` (a noindex test page in the sitemap).** Can these be retired outright?
6. **Localisation.** Is French or German content planned for the new build? If so, the content model needs document-level localisation, which the current schemas do not have.
7. **Second opinion.** Should the `code-reviewer` check the classification in section 3 and the diff in section 8, with a brief that says it is reviewing documents, not code?

## Assumptions

- `www.roller.software` is the canonical host. The subdomains (help, academy, API docs, app, hardware, trust) are separate properties outside the IA scope.
- The global header and footer on `/` are representative of all HubSpot pages. Template variants (`simple-header` and others) were noted but not inventoried link by link.
- Pages hidden on all devices are draft or old sections, not content to migrate. They are counted in `sections_hidden`, not in the section summaries.
- Blog pagination pages carry no unique content beyond their listing.
- Baseline titles without the ` | ROLLER` suffix reflect how the baseline stored titles, not a change on the live site.
- Route coverage in 8.2 reflects URL patterns only. A route existing does not mean the content exists in Sanity.
