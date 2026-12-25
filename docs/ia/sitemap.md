# Sitemap: roller.software rebuild

| | |
|---|---|
| **Purpose** | Propose the information architecture for the rebuild: URL hierarchy, logical groupings, navigation, a disposition (keep, merge, split, retire, new) per page family, and a localisation scheme. Governing rule: every live slug and URL stays exactly as it is today. |
| **Inputs used** | `docs/ia/crawl-inventory.md` and `.csv` (crawl of 2026-12-07; `PT-xx`, `AN-xx`, `ER-xx` IDs refer to them). `design-system.html` (baseline, treated as given). `astro-app/src/pages/**` and `studio/src/schemaTypes` as summarised in the crawl inventory (sections 8.2 and 8.3). The user's answers to the first draft's open questions. No re-crawl. |
| **Date** | 2026-12-07 (revision 2) |
| **Status** | Approved |
| **Next** | `page-types.md` (not started). Redirects are deliverable 7; none are written here. |

## Changes from the previous draft

| Change | Detail |
|---|---|
| Keep-all-slugs rule | Every live URL stays. The proposals to move reports, year-in-review, events, legal, security, company facts and careers under new parents (`/resources/reports`, `/events`, `/legal`, `/about-us/...`) are withdrawn. The same goes for moving the `/blog/industries` hubs, the CenterEdge page and the two industry sub-pages with redirecting parents. |
| Grouping without URLs | Pages are now grouped logically (section 4: "Pages", "Reports and guides", "Events", "Legal", and so on) and in navigation. These are labels and hubs. They are not URL segments. |
| New pages | Reduced to hub pages at prefixes that already exist (`/solutions`, `/competitor`, `/customers/stories`), plus `/fr` and `/de`. `/resources`, `/events`, `/legal` and `/pages` are not created. |
| Customer stories | `/customers/stories` stays the canonical pattern and the navigation target. The legacy `/customer-stories/*` pages and the `/blog/tag/customer-stories` listing are not moved. They stay live and are listed as later merge candidates for deliverable 7. |
| Partner scope | `/partner-program` and the HubSpot partner pages (`/partners/<slug>`, `/partners/integration`, `/partners/service`) are now in scope. Only the PartnerPage-served directory stays out. |
| `/loyalty-matters` | Keep (decided). |
| Retirements | Only `/circustrix/blog` and `/cross-site-tracking` remain retired (user decision). Other retire ideas (`/features/pos-system/`, `/sample-privacy-policy`, `/contact-us`, customer-story listings) became "keep for now, later candidate". |
| Localisation | Localised pages reuse the English slug under `/fr` or `/de`. No translated slugs. See assumption A-04. |
| Navigation | Reworked so it needs no URL changes (section 6). |
| Resolved by rule | Q-03, Q-04, Q-06, Q-07, Q-10, Q-12 (section 9). |
| Open questions | Answered ones removed; new ones added (section 10). |
| IDs | SM and DSP IDs are renumbered. They are unchanged from the earlier draft only by coincidence. Nothing outside this file referenced them yet. |

## Summary

The live site has 1,118 live pages. 119 are the PartnerPage directory, which is out of scope, leaving 999 to plan. 750 of those are blog posts, so the structural problem is about 250 non-blog pages that have grown by campaign rather than design. Under the keep-all-slugs rule the IA cannot fix this through URLs, so it fixes it through grouping. The URL tree is therefore the live tree, with the existing prefixes `/features`, `/industries`, `/solutions`, `/customers/stories`, `/competitor`, `/product-launch`, `/partners`, `/blog` and the root-level pages left alone. On top of it sits a logical tree of sections and hubs that drives navigation, breadcrumbs, the content model and editor navigation. The real structural work is: (1) give the families that lack an index (solutions, competitors, customer stories) one, at their existing prefix; (2) make `/customers/stories` the single customer-story entry point in navigation, while legacy URLs stay live; (3) rename navigation labels that collide ("Partner Directory", "Customer Stories"); (4) fix the sitemap, which omits 206 live indexable pages and lists 4 noindex pages; (5) define the `/fr` and `/de` localisation scheme. All URLs have no trailing slash. 16 sitemap URLs are canonical with one today and need noting.

**Out of scope.** The partner and integration directory (`/partners` as the "Service partner directory", `/integrations`, their `/partner/<slug>` profiles and `/contact` pages; 119 pages, served by PartnerPage) is excluded and has no disposition rows. One consequence is flagged in Q-01: `/partners` itself is that directory, yet the HubSpot partner pages sit beneath the same prefix.

---

## 1. Design rules applied

| ID | Rule | Reason |
|---|---|---|
| R-01 | No trailing slash on any URL. | User decision. Matches about 1,000 live pages. |
| R-02 | **Every live slug and URL stays as it is.** No moves, no renames, no new URL prefixes. | User decision (overriding rule). Redirects are deliberately deferred. |
| R-03 | Grouping is logical, not structural. Groups appear in navigation, hubs and the content model, never as a URL segment. | Follows from R-02. |
| R-04 | Live URL patterns are used: `/competitor/`, `/product-launch/`, `/blog/tag/`. Repo routes follow (section 8). | User decision. |
| R-05 | A page is either indexable and in the sitemap, or it is neither. | The crawl found 4 noindex pages in the sitemap and 206 indexable pages missing from it. |
| R-06 | Navigation follows how visitors decide (see, compare, buy, get help), not the org chart. | Agent principle. |
| R-07 | Hub pages are allowed only at URLs that already have a prefix in use. | Satisfies R-02 while closing the 404 gaps. |

---

## 2. Glossary (one name per concept)

| Chosen term | Meaning | Synonyms seen live (avoid in labels) |
|---|---|---|
| Feature | A product capability page (`/features/<slug>`) | "Products" (`/products/*`), nav group names. "HQ" and "iQ" are brand names for multi-venue management and the AI assistant; label links by function. |
| Industry | A venue vertical (`/industries/<slug>`) | "Solutions for every industry" (title of `/industries`). `/blog/industries/*` are content hubs, not industries. |
| Solution | A business stage or segment (`/solutions/<slug>`) | Header groups it with customer stories. |
| Customer story | A case study (`/customers/stories/<slug>`) | "Customer stories" blog tag, `/customer-stories/*`, "case study". |
| Resource | A report, ebook, playbook, guide or checklist | "Benchmark report", "pulse report", "trends report", "ebook", "playbook", "guide", "checklist". |
| Event | A trade show or webinar with a date | "Webinar", "expo", "summit". |
| Partner programme | The recruitment page (`/partner-program`) and the recruitment and detail pages under `/partners` | "Partner with ROLLER". |
| Partner directory | The searchable list of partners (out of scope, PartnerPage) | The header calls `/partner-program` "Partner Directory", which collides with this. |
| Pages (group) | A logical grouping of root-level pages that do not belong to a family. Not a URL segment. | "landing page" (HubSpot term). |
| Competitor comparison | "ROLLER vs X" page (`/competitor/<slug>`) | "alternative" (`/centeredge-software-alternative`). |
| Legal | Terms and policies, at root level | "terms of service", "terms", "policy", "DPA". |

---

## 3. Live URL tree (unchanged) with proposed hub pages

Node IDs (`SM-nn`) are stable within this document. Counts are in-scope live 200 pages. Items marked NEW are hub pages at a prefix that already exists.

```
/                                               SM-01 Home
├── /features                                   SM-02 index
│   └── /features/<slug>                        SM-03 (30)
├── /industries                                 SM-04 index
│   ├── /industries/<industry>                  SM-05 (21)
│   └── /industries/<industry>/<product>        SM-06 (7)
├── /solutions                                  SM-07 hub DEFERRED, not built (404)
│   └── /solutions/<slug>                       SM-08 (3)
├── /customers/stories                          SM-09 NEW hub (canonical; 404 today)
│   └── /customers/stories/<slug>               SM-10 (2)
├── /customer-stories, /customer-stories/*      SM-11 legacy, 5 pages, stay live (section 5)
├── /competitor                                 SM-12 NEW hub (404 today)
│   └── /competitor/<slug>                      SM-13 (16)
├── /centeredge-software-alternative            SM-14 competitor page outside the pattern (stays)
├── /pricing, /get-started, /demo               SM-15 conversion pages
├── /product-launch                             SM-16 index
│   └── /product-launch/<slug>                  SM-17 (3)
├── /partner-program                            SM-18
├── /partners/<slug>                            SM-19 HubSpot partner detail (10)
├── /partners/integration, /partners/service    SM-20 programme recruitment (2)
├── /blog                                       SM-21 index
│   ├── /blog/<slug>                            SM-22 (744 posts)
│   ├── /blog/tag/<tag>/<slug>                  SM-23 posts at tag paths (5, canonical with slash today)
│   ├── /blog/tag/<tag>                         SM-24 (49)
│   ├── /blog/author/<name>                     SM-25 (26)
│   ├── /blog/industries/<slug>                 SM-26 content hubs (2)
│   └── /blog/page/<n>, tag and author pages    SM-27 pagination (92, not fetched)
├── /resources/featured                         SM-28 curated hub (1)
├── /events/<slug>                              SM-29 (2; no /events index)
├── /about-us, /about-us/values                 SM-30
├── /people-and-culture/careers-jobs            SM-31 (/careers redirects here)
├── /professional-services, /<slug> (2)         SM-32
├── /support                                    SM-33
├── /the-guest-experience-show                  SM-34 content hub (canonical has slash today)
├── /products/rfid                              SM-35
├── root-level single pages (about 60)          SM-36 grouped logically, see section 4
├── /fr, /de                                    SM-37 NEW localised sections (section 7)
└── /waiver-error, 404                          SM-38 utility
```

Structural findings carried forward from the crawl:

- **Nested paths.** Only industry x product (SM-06) nests three levels. `/industries/playcenter-software` and `/industries/wake-parks-management-software` are not live pages (they 301 to `/industries/playground-software` and `/industries/wake-and-aqua-parks-management-software`), yet their children stay at the old URLs. They are kept, and the breadcrumb parent is the surviving industry page (a content-model matter, not a URL one). Also `/people-and-culture` is not a page (404), though `/people-and-culture/careers-jobs` is.
- **Three customer-story locations** (`/customers/stories/`, `/customer-stories/`, `/blog/customer-stories/`) all stay live. Navigation and the hub point to `/customers/stories` only.
- **Sitemap and navigation mismatches.** The sitemap lists 913 URLs and the crawl found 206 live indexable pages outside it: 49 blog tags, 26 authors, 13 events and report pages, legacy customer-story listings, and the directory (119, out of scope). 264 sitemap pages (233 blog, 31 non-blog) have no inbound link. The new sitemap is generated from the content model, so every indexable page is listed (R-05), and every non-blog page is reachable from at least one hub or navigation group (section 6).
- **Noindex pages in the sitemap.** `/cross-site-tracking` (retired), `/fr/commencer` and `/fr/webinar-bowling-first-nikito-multi-activites` (rebuilt as seeds of `/fr`, section 7) and `/loyalty-matters` (kept; see below).
- **Trailing slashes.** Section 5.

---

## 4. Logical groupings (no URL effect)

These groups drive the navigation, breadcrumbs, content-model categories and editor views. A page belongs to exactly one primary group. A group label is not a URL segment.

| ID | Group (label) | Contents (live URLs, unchanged) | Count | Hub page |
|---|---|---|---|---|
| GRP-01 | Product | `/features` and `/features/<slug>` | 31 | `/features` |
| GRP-02 | Industries | `/industries`, industry and industry x product pages | 29 | `/industries` |
| GRP-03 | Solutions | `/solutions/<slug>` | 3 | `/solutions` (new) |
| GRP-04 | Customers | `/customers/stories/<slug>`; legacy `/customer-stories/*` and `/blog/customer-stories/prison-island` as members flagged "legacy" | 2 + 6 | `/customers/stories` (new) |
| GRP-05 | Compare | `/competitor/<slug>`, `/centeredge-software-alternative` | 17 | `/competitor` (new) |
| GRP-06 | Buy | `/pricing`, `/get-started`, `/demo` | 3 | none (each is a destination) |
| GRP-07 | Launches | `/product-launch` and three launch pages | 4 | `/product-launch` |
| GRP-08 | Partners | `/partner-program`, `/partners/<slug>` (10), `/partners/integration`, `/partners/service`. The PartnerPage directory is linked as an external-style destination. | 13 | `/partner-program` |
| GRP-09 | Blog | `/blog`, posts (750), tags (49), authors (26), the two `/blog/industries/*` hubs | 827 | `/blog` |
| GRP-10 | Reports and guides | Root-level report, ebook, playbook, checklist pages (21, PT-16). Examples: `/2027-benchmark-report`, `/analytics-ebook`, `/venue-launch-checklist`, `/guest-experience-playbook`. Also `/resources/featured`. | 22 | `/resources/featured` |
| GRP-11 | Year in review | `/2023-rollup`, `/2024-rollup`, `/2025-roll-up-year-in-review` | 3 | none |
| GRP-12 | Events | `/events/<slug>` (2) and root-level event and webinar pages (about 10, for example `/iaapa-europe-2026`, `/business-growth-webinar`), localised webinar pages once rebuilt | 12 | none today (see Q-02) |
| GRP-13 | Company | `/about-us`, `/about-us/values`, `/people-and-culture/careers-jobs`, `/company-facts`, `/security` | 5 | `/about-us` |
| GRP-14 | Services and support | `/professional-services` (+2), `/support` | 4 | `/support` |
| GRP-15 | Pages | Root-level pages that fit no family: `/venue-management-software`, `/guest-experience`, `/products/rfid`, `/loyalty-matters`, `/the-guest-experience-show`, `/waiver-error` (utility, hidden from nav) | 6 | none |
| GRP-16 | Legal | Terms and policies, root level (`/master-terms`, `/privacy-policy`, `/dpa`, `/api-terms-of-service`, ...) | 12 | none (footer list; see Q-03) |

Notes. "Pages" is a content grouping only, as the user specified; no `/pages` URL exists. `/the-guest-experience-show` has its own header and footer links today, so it is also a navigation destination, but its home group is Pages. GRP-04 contains 8 pages in total (2 current, 5 legacy, plus `/blog/customer-stories/prison-island`); counts are shown as "current + legacy".

---

## 5. Disposition by page family

Dispositions: **Keep** (URL and purpose stay), **Merge**, **Split**, **Retire**, **New** (a page that does not exist today). Under R-02 nothing is merged or moved by URL. The "Later candidate" column marks pages that deliverable 7 should revisit. Counts exclude the PartnerPage directory.

### 5.1 Families

| ID | Family | URL pattern | Pages | Group | Disposition | Reason (required for non-keep) | Later candidate |
|---|---|---|---|---|---|---|---|
| DSP-01 | Home | `/` | 1 | none | Keep | | |
| DSP-02 | Features index and detail | `/features`, `/features/<slug>` | 31 | GRP-01 | Keep | | `/features/pos-system/` (EX-04) |
| DSP-03 | Industries index and detail | `/industries`, `/industries/<slug>` | 22 | GRP-02 | Keep | `/industries` needs an H1 (none today, AN-09). | |
| DSP-04 | Industry x product | `/industries/<industry>/<product>` | 7 | GRP-02 | Keep | Two parents are not live pages (EX-05). | Parent slugs |
| DSP-05 | Solutions hub | `/solutions` | 0 | GRP-03 | Deferred (2026-12-25, not built; `solutions-pages.md` D1). Proposed: New | Header already treats solutions as a group, `resolve.ts` already falls back to `/solutions`, but the URL returns 404. Prefix exists (R-07). | |
| DSP-06 | Solution detail | `/solutions/<slug>` | 3 | GRP-03 | Keep | `/solutions/enterprise` and `/solutions/multi-venue` share an H1 (AN-07). | Overlap (Q-04) |
| DSP-07 | Customer stories hub | `/customers/stories` | 0 | GRP-04 | New | Nav "Customer Stories" points to a blog tag today. The canonical pattern needs an index. | |
| DSP-08 | Customer story (current) | `/customers/stories/<slug>` | 2 | GRP-04 | Keep | | |
| DSP-09 | Customer story (legacy) | `/customer-stories/<slug>` (2), `/blog/customer-stories/prison-island` (1) | 3 | GRP-04 | Keep for now | Merge candidate. Same concept in three locations (AN-04). The user's decision names `/customers/stories` as canonical. R-02 keeps the URLs live; canonical tags on the legacy pages should not point at themselves once a story exists at the canonical URL. Covered in deliverable 7. | Merge into DSP-08 |
| DSP-10 | Legacy customer-story listings | `/customer-stories`, `/customer-stories/tag/*` (2), `/customer-stories/author/*` (1), `/blog/tag/customer-stories` | 5 | GRP-04 | Keep for now | Retire candidate. Duplicate listings (AN-05, AN-14). Navigation stops pointing at them. | Retire |
| DSP-11 | Competitor hub | `/competitor` | 0 | GRP-05 | New | 17 comparison pages with no hub; 7 are orphans (AN-02). | |
| DSP-12 | Competitor comparison | `/competitor/<slug>`, `/centeredge-software-alternative` | 17 | GRP-05 | Keep | The CenterEdge page is outside the pattern, its slug unchanged (R-02). Canonical has a slash today. | Move to `/competitor/` |
| DSP-13 | Conversion pages | `/pricing`, `/get-started`, `/demo` | 3 | GRP-06 | Keep | Canonical of the first two has a slash today. | `/get-started` aliases (deliverable 7) |
| DSP-14 | Product launches | `/product-launch`, `/product-launch/<slug>` | 4 | GRP-07 | Keep | All share the H1 "Product launch" (AN-07). | |
| DSP-15 | Partner programme | `/partner-program`, `/partners/integration`, `/partners/service` | 3 | GRP-08 | Keep | In scope (Q-01 answer). | |
| DSP-16 | Partner detail (HubSpot) | `/partners/<slug>` | 10 | GRP-08 | Keep | In scope. Three also appear in the directory under other slugs (AN-06): Amusement Connect, Yellow Dog, XEUS. | Overlap with directory |
| DSP-17 | Blog index and posts | `/blog`, `/blog/<slug>` | 745 | GRP-09 | Keep | | |
| DSP-18 | Blog posts at tag paths | `/blog/tag/<tag>/<slug>` | 5 | GRP-09 | Keep | Slash-canonical today. | Move to `/blog/<slug>` |
| DSP-19 | Blog tags | `/blog/tag/<tag>` | 49 | GRP-09 | Keep | Missing from the sitemap today; add. Repo route uses `topic` (section 8). | Thin tags (Q-05) |
| DSP-20 | Blog authors | `/blog/author/<name>` | 26 | GRP-09 | Keep | Missing from the sitemap today; add. | Thin authors (Q-05) |
| DSP-21 | Blog content hubs | `/blog/industries/<slug>` | 2 | GRP-09 | Keep | Resolved by rule (Q-06 earlier). Curated cards, not posts. | Revisit placement |
| DSP-22 | Blog pagination | `/blog/page/<n>`, tag and author pages | 92 (not fetched) | GRP-09 | Keep | `/blog/page/2` canonicalises to `/blog` today; review in `page-types.md`. | |
| DSP-23 | Reports and guides | root-level report, ebook, playbook, checklist pages | 21 | GRP-10 | Keep | Grouped by navigation and the content model, not by URL. | |
| DSP-24 | Curated resources hub | `/resources/featured` | 1 | GRP-10 | Keep | Orphan today (AN-02); becomes the hub of the group. | |
| DSP-25 | Year in review | `/2023-rollup`, `/2024-rollup`, `/2025-roll-up-year-in-review` | 3 | GRP-11 | Keep | Inconsistent slugs and shared H1 (AN-07), left as is. | Slug alignment |
| DSP-26 | Events and webinars | `/events/<slug>` (2), root level (about 10) | 12 | GRP-12 | Keep | | |
| DSP-27 | Company | `/about-us`, `/about-us/values`, `/people-and-culture/careers-jobs`, `/company-facts`, `/security` | 5 | GRP-13 | Keep | `/security` has no H1 (AN-09). Resolved by rule (Q-12 earlier): `/security` and `/company-facts` stay at root. | Revisit |
| DSP-28 | Services and support | `/professional-services` (+2), `/support` | 4 | GRP-14 | Keep | The two sub-pages have no H1. | |
| DSP-29 | Topic and product pages | `/venue-management-software`, `/guest-experience`, `/products/rfid` | 3 | GRP-15 | Keep | Stay at their URLs; grouped as "Pages" (Q-03 answer). `/products/rfid` sits under a prefix that redirects (`/products` 301s to a feature page). | `/products/rfid` |
| DSP-30 | Guest Experience Show | `/the-guest-experience-show` | 1 | GRP-15 | Keep | Linked from header and footer. Slash-canonical today. | |
| DSP-31 | Loyalty Matters | `/loyalty-matters` | 1 | GRP-15 | Keep | User decision. It is noindex and in the sitemap today, which breaks R-05: either make it indexable or remove it from the sitemap (Q-09). It is also a near-duplicate of `/get-started` (AN-14). | Indexing |
| DSP-32 | Legal and policy | root-level terms and policies | 12 | GRP-16 | Keep | `/cross-site-tracking` (the 13th) is retired, EX-03. | |
| DSP-33 | Utility | `/waiver-error` | 1 | GRP-15 | Keep (noindex, not in nav or sitemap) | A product flow likely redirects here; not verified. | |
| DSP-34 | Localised sections | `/fr`, `/de` | 0 (+2 rebuilt) | none | New | User decision. See section 7. | |
| DSP-35 | Repo debug route | `/debug/global-stats` (repo) | n/a | none | Retire | Public route in the repo with no IA role (crawl 8.2). Not a live site page. | |

### 5.2 Exceptions: individual URLs

| ID | URL | Disposition | Reason |
|---|---|---|---|
| EX-01 | `/circustrix/blog` | Retire | User decision. Legacy co-branded 2019 blog without a site header (AN-11). `/circustrix` already redirects to `/`. |
| EX-02 | `/fr/commencer`, `/fr/webinar-bowling-first-nikito-multi-activites` | Keep, rebuild | Both noindex, marked `lang="en"` and without an H1, yet listed in the sitemap. They become the first pages of `/fr` once correct (section 7); until then they stay out of the sitemap (R-05). Slugs unchanged. |
| EX-03 | `/cross-site-tracking` | Retire | User decision. Noindex test page ("test cross site script"), no H1, in the sitemap by mistake. |
| EX-04 | `/features/pos-system/` | Keep for now, flag | Noindex, not in the sitemap, overlaps indexable `/features/pos` (AN-08), linked from one blog post. Not retired under R-02. Retire candidate for deliverable 7. |
| EX-05 | `/industries/playcenter-software/online-ticketing-system`, `/industries/wake-parks-management-software/ticketing-system` | Keep, flag | Their parent slugs 301 elsewhere (AN-03). URLs stay (R-02). Breadcrumbs use the surviving parent. Re-parent candidates for deliverable 7. |
| EX-06 | `/industries/family-entertainment-center-software` and `/industries/family-entertainment-centers` | Keep both, one is primary | See section 9 (resolved Q-04). |
| EX-07 | `/partners` | Out of scope, flag | It is the PartnerPage "Service partner directory", but `/partners/<slug>` pages are in scope. See Q-01. |
| EX-08 | Header label "Partner Directory" pointing at `/partner-program` | Relabel only | Label collides with the directory (crawl section 4). Proposed label: "Become a partner". No URL change. |
| EX-09 | `/features/ai-for-attractions` | Keep, flag | Orphan, overlaps `/features/ai-assistant` ("iQ"). Insufficient evidence to merge. |
| EX-10 | `/2026-benchmark-report` and `/2026-industry-benchmark-report-pre-register` | Keep, flag | Same H1 (AN-07). Merge candidate for deliverable 7 once confirmed. |
| EX-11 | `/guest-experience-playbook` and `/gx-show-ebook` | Keep, flag | Same title (AN-07). Merge candidate once confirmed. |
| EX-12 | `/sample-privacy-policy` | Keep for now, flag | Live and indexable, not in the sitemap or linked; may be a template. Not verified why it exists. Retire candidate. |
| EX-13 | `/contact-us` | Redirect debt, flag | Redirects through two hosts and ends in a 404 (crawl 5.1). It is a redirect, not a page; the navigation should link to the support host directly. Fix belongs to deliverable 7. |
| EX-14 | `/loyalty-matters` | Keep | See DSP-31. |

### 5.3 Disposition totals (999 in-scope live pages)

| Disposition | Pages | Note |
|---|---|---|
| Keep, URL unchanged | 997 | Includes pages flagged as later candidates (about 25 in DSP-09, 10, 12, 18, 21 and the exceptions). |
| Retire | 2 | `/circustrix/blog`, `/cross-site-tracking` |
| Merge, split, move | 0 | Withdrawn under R-02. Candidates are listed in the "Later candidate" column. |
| New (no live page) | 3 hubs + `/fr` and `/de` | `/solutions` (deferred, DSP-05), `/customers/stories`, `/competitor` |

---

## 6. Navigation

Navigation carries the grouping. No navigation item requires a URL change.

### 6.1 Header (primary)

| Position | Label | Destination | Children | Notes |
|---|---|---|---|---|
| 1 | Features | `/features` | Five groups as today: Sell online and in-venue, Serve your guests, Market your venues, Manage business operations, AI for attractions | One item ("Access Control") points to a partner page; see Q-07. |
| 2 | Industries | `/industries` | 8 industries plus "See all" | |
| 3 | Solutions | `/solutions` | enterprise, grow your business, multi-venue | Today grouped with customer stories. `/solutions` is deferred (DSP-05): the label opens the menu and does not link there. |
| 4 | Customers | `/customers/stories` | Featured stories | Replaces "Customer Stories" pointing at a blog tag. |
| 5 | Resources | `/resources/featured` | Blog, Reports and guides (featured items), Events, Product launches, Guest Experience Show, Demo videos | Today a 12-item list that also holds About, Partner Directory, Support and external links. |
| 6 | Pricing | `/pricing` | none | |
| Utility | Support | `/support` | Help centre, Academy, API docs (external) | Moved out of Resources. |
| Utility | Log in | `my.roller.app` (external) | | |
| CTA | Get started | `/get-started` | | Primary. |
| CTA | Contact sales | `/demo` | | `/get-started` and `/demo` stay separate (section 9). |

Moved out of the Resources menu and into the footer: About us, Partner Directory (renamed, EX-08), Professional Services. Menu promos (QubicaAMF, 2027 benchmark report, November 2026 launch, a blog post) become one editor-controlled promo slot per menu.

### 6.2 Footer

| Column | Links |
|---|---|
| Product | Pricing, Get started, Demo, 13 features as today, Hardware (external) |
| Industries | The 10 industries as today |
| Customers and resources | Customer stories (`/customers/stories`), Blog, Reports and guides (`/resources/featured`), Product launches, Guest Experience Show |
| Compare | One link to `/competitor` |
| Company | About us, Values, Careers, Security, Professional services, Become a partner (`/partner-program`), Integration partner directory and Service partner directory (PartnerPage, out of scope but linked), Modern Slavery Statement (PDF) |
| Support | Contact, Help centre, Academy, API docs (external) |
| Legal | Terms (`/master-terms`), Privacy (`/privacy-policy`) and the other root-level legal pages as a short list |
| Locale and social | Language switcher (section 7), social links |

### 6.3 Utility and contextual navigation

| Element | Rule |
|---|---|
| Breadcrumbs | Built from groups (section 4), not from the URL path. This is how `/industries/playcenter-software/...` shows the surviving parent, and how a root-level report shows "Resources > Reports and guides". |
| Related content | Feature and industry pages reference each other, one customer story and one competitor page. Editors choose references, not URLs. |
| Hub listings | Group hubs list their members automatically from the content model (events, reports, legal), so a group needs no URL of its own. |
| Reduced header | `/demo`, event and some campaign pages use stripped headers today. Keep as one named variant, "focused conversion" (a page-types matter). |

Navigation mismatches from the crawl and their fix:

| Mismatch | Fix |
|---|---|
| "Partner Directory" goes to `/partner-program` | Relabel (EX-08) |
| "Customer Stories" goes to a blog tag | Points to `/customers/stories` |
| "Reporting & Analytics" (header) and "Reporting" (footer) both go to `/features/point-of-sale-reports` | One label, one shared navigation source |
| "HQ" and "iQ" labels | Q-07 |
| Trailing-slash differences between header, footer and sitemap | Section 5 note below |
| Footer directory links carry `_gl` tracking parameters | Q-08 |

### Trailing slashes (no-slash rule)

These pages are canonical with a slash today and need a canonical change and a redirect reversal, since their slashless URLs currently 301 to the slash form. That reversal is a deliverable 7 matter and a ranking risk, which `migration-plan.md` will cover. The URL itself stays the same minus the slash.

| Group | URLs |
|---|---|
| Conversion and hubs | `/pricing/`, `/get-started/`, `/the-guest-experience-show/`, `/mystery-shopper-report/`, `/centeredge-software-alternative/` |
| Partner pages (HubSpot) | `/partners/groupon/`, `/partners/intercard/` |
| Blog guides | `/blog/axe-throwing-software-buyers-guide/`, `/blog/ice-rink-business-guide/`, `/blog/rock-climbing-software-buyers-guide/`, `/blog/iaapa-fec-summit-2024/` |
| Posts at tag paths (5) | `/blog/tag/company-updates/customer-experience-quotes/`, `/blog/tag/company-updates/iaapa-2023/`, `/blog/tag/trampoline-parks/how-to-open-a-trampoline-park/`, `/blog/tag/venue-management/capacity-management/`, `/blog/tag/venue-management/how-to-start-a-family-entertainment-buiness/` |

That is 16 sitemap URLs. The noindex `/features/pos-system/` makes 17 slash pages overall. The crawl inventory's "17 sitemap URLs that redirect" counted `/customer-stories`, which redirects to a blog tag instead. Astro's `trailingSlash` is unset (default `ignore`) and must be set explicitly (section 8).

---

## 7. Localisation

### 7.1 URL scheme

| Rule | Detail |
|---|---|
| Default language | English, unprefixed, unchanged. No `/en`. |
| Other languages | `/fr/...` and `/de/...` (`/de` confirmed). |
| Slugs | The localised page reuses the English slug: `/fr/features/pos`, `/de/pricing`. Editors may set a custom slug on a localised page as an override only; it is empty by default. This is my reading of "custom slug" (assumption A-04). |
| Landing pages | `/fr` and `/de` are real pages (`/fr` is 404 today, AN-12). |
| Structure | Localised URLs mirror the live English tree, so the nested forms hold (`/fr/industries/<industry>`). A localised page always has an English counterpart; the reverse is not required. Root-level English pages keep root-level equivalents under the prefix (`/fr/pricing`, not `/fr/pages/pricing`). |
| Existing French pages | `/fr/commencer` and `/fr/webinar-bowling-first-nikito-multi-activites` keep their live slugs. They are the only exceptions to "English slug", and the reason for the override field. |
| Switcher | In the footer and mobile menu. Links to the counterpart if it exists, otherwise to the language landing. Never to a 404. |

### 7.2 Which families are localised first (proposal, not decided)

Order is by conversion path first, then evaluation, then proof. It is an inference from site structure, without traffic or market data (Q-10).

| Wave | Families | Why |
|---|---|---|
| 1 | Home, `/get-started`, `/demo`, `/pricing`, `/privacy-policy`, `/master-terms` | Conversion path. Legal pages must exist in a language before selling in it. The French get-started seed exists. |
| 2 | Features (30), industries (21), solutions (3) | Evaluation pages. |
| 3 | Customer stories, competitor pages | Proof and comparison. Localise stories from customers in those markets first. |
| 4 | Events and webinars | Per event, as needed. |
| Not planned | Blog (750), tags, authors, reports, year in review, product launch history | Volume. Selective only. |

### 7.3 hreflang and fallback (IA level)

| Topic | Rule |
|---|---|
| hreflang | Emitted only between pages that exist in both languages, as reciprocal pairs, plus `x-default` to the English page. None exists today. |
| Canonical | Self-referencing on each localised page. |
| Missing translation | No fallback page at the localised URL: it returns a 404 in that language and stays out of the sitemap. The switcher offers the English page. Duplicate English text under `/fr` harms indexing and misleads visitors. |
| Partial translation | A page is published in a language only when all required fields are translated. Drafts are not indexable. |
| `lang` | Matches the page language (both `/fr` pages claim `lang="en"` today). |
| Sitemap | Each language lists its own indexable pages. One sitemap with alternates or one per language is an engineering decision. |
| Shared items | Navigation, footer and promos are localised in the navigation and settings documents (deliverable 5). Missing labels fall back to English for navigation only. |
| Content model | Document-level localisation is needed; current schemas have none (only `globalStats` has en/de fields). Covered in deliverable 5. |
| Regional variants | Not decided (Q-10). |

---

## 8. Consequences for the repo (notes for engineering; nothing changed)

| ID | Live pattern | Repo today | Needed |
|---|---|---|---|
| RP-01 | `/competitor/<slug>` | `/competitors/[slug]` | Route renamed to the live pattern |
| RP-02 | `/product-launch/<slug>` | `/product/[slug]` | Route renamed |
| RP-03 | `/blog/tag/<tag>` | `/blog/topic/[slug]` | Route renamed |
| RP-04 | `/industries/<industry>/<product>`, `/professional-services/<slug>`, `/about-us/values`, `/people-and-culture/careers-jobs`, `/customers/stories/<slug>`, `/events/<slug>`, `/resources/featured`, `/products/rfid`, `/blog/industries/<slug>`, `/blog/tag/<tag>/<slug>` | Two-part Landing Page addresses work since 2026-12-25 (`pages/[section]/[slug].astro`) | Nested routes for the other page types |
| RP-05 | Root-level pages (about 60) | `[slug]` serves them | Fine; grouping is in the content model, not the route |
| RP-06 | Hubs `/solutions`, `/customers/stories`, `/competitor` | `competitors/index` at the wrong path only | New index routes |
| RP-07 | `/fr`, `/de` prefixes | none | Locale routing |
| RP-08 | No trailing slash | `trailingSlash` unset | Set explicitly |
| RP-09 | Legacy `/customer-stories/*`, `/circustrix/blog` | none | Legacy pages are not in Astro; keep serving them from HubSpot until redirects are planned. Whether the rebuilt site takes over the same hosts is a deployment decision. |
| RP-10 | `/debug/global-stats` | Publicly routed | Remove or underscore-prefix |

---

## 9. Resolved by rule or answer

| Earlier question | Resolution | Revisit in deliverable 7? |
|---|---|---|
| Q-01 (partner pages) | `/partner-program` and HubSpot partner pages are in scope; the PartnerPage directory stays out. | Yes: `/partners` is both the directory index and the parent of in-scope pages; XEUS, Amusement Connect and Yellow Dog exist in both systems. |
| `/loyalty-matters` | Keep (DSP-31). | Indexing status. |
| `/de` | Confirmed. | No |
| Q-03 (`/venue-management-software` and similar) | Stay at their URLs. Grouped as "Pages" logically (GRP-15). | No |
| Q-04 (family entertainment centre) | The user's "amily-entertainment-centre" does not match a live slug exactly (live slugs use "center"). Two live slugs contain `family-entertainment-center`: `/industries/family-entertainment-center-software` (the industry product page, which has 2 child pages) and `/industries/family-entertainment-centers` (a guides page). I picked **`/industries/family-entertainment-center-software`** as the surviving primary industry page, because it is the industry page in the `/industries/<slug>` pattern and the parent of two sub-pages. This is ambiguous and flagged for confirmation (Q-06). `/industries/family-entertainment-centers` stays live for now (R-02), is linked from the primary page and is a later merge or redirect candidate. | Yes |
| Q-06 (`/blog/industries` hubs) | Stay. | Maybe |
| Q-07 (CenterEdge slug) | Unchanged: `/centeredge-software-alternative`. | Yes (move into `/competitor/`, and slash) |
| Q-10 (`/get-started` vs `/demo`) | Stay separate. | No |
| Q-12 (`/security`, `/company-facts`) | Stay at root. | No |
| Slugs in localisation | English slug reused under `/fr` and `/de`, custom override only (A-04). | No |

---

## 10. Open questions

1. **Q-01 Confirm the custom-slug reading.** I read "custom slug" as: localised pages reuse the English slug, with a custom-slug field only as an override (A-04). Is that right?
2. **Q-02 Events and legal hubs.** Events (12 pages) and legal pages (12) have no index page and, under R-02, none can be added at a new prefix. Is it enough that navigation and the footer provide the grouping, or should an existing page serve as hub (for example `/resources/featured` for events)?
3. **Q-03 New hubs.** `/solutions`, `/customers/stories` and `/competitor` are new URLs at prefixes already in use. Is that allowed under "no new URLs", or do you prefer no new pages (the navigation then points to a first story or a feature page)? I recommend allowing them: today each prefix has pages but 404s at the prefix.
4. **Q-04 Solutions overlap.** `/solutions/enterprise` and `/solutions/multi-venue` share an H1 and part of their content. Are both staying distinct?
5. **Q-05 Thin tags and authors.** Should all 49 tags and 26 authors stay indexable?
6. **Q-06 FEC slug confirmation.** Is `/industries/family-entertainment-center-software` the survivor (section 9)?
7. **Q-07 "Access Control" and the "HQ" and "iQ" labels.** The "Access Control" nav item points at a partner page. Is there a feature page for it? Should "HQ" and "iQ" be described?
8. **Q-08 `_gl` parameters** on footer directory links: owned by analytics? Keep or drop?
9. **Q-09 `/loyalty-matters` indexing.** Kept, but it is noindex and in the sitemap today. Make it indexable, or leave noindex and remove from the sitemap?
10. **Q-10 Localisation priorities.** Wave order (7.2) is a proposal. Not answered: regional variants (French Canada, Austria and so on).
11. **Q-11 Duplicates to confirm** (EX-10, EX-11, EX-12): which are superseded, for deliverable 7.

## Assumptions

- **A-01** The keep-all-slugs rule (R-02) overrides every earlier proposal that moved or renamed URLs. Redirects are planned later, so "later candidates" are not decisions.
- **A-02** The user's earlier decisions stand: no trailing slash, live patterns (`/competitor`, `/product-launch`, `/blog/tag`), `/customers/stories` canonical, `/fr` and `/de` as the localised sections, PartnerPage directory out of scope.
- **A-03** Retiring `/circustrix/blog` and `/cross-site-tracking` does not conflict with R-02, because the user decided them explicitly.
- **A-04** "Custom slug" means: localised pages reuse the English slug under the language prefix, and a custom-slug field is available as an override only. Not confirmed (Q-01).
- **A-05** The new hubs `/solutions`, `/customers/stories` and `/competitor` are acceptable because they sit at existing prefixes. Not confirmed (Q-03).
- **A-06** Page counts come from the 2026-12-07 crawl and exclude the 119 directory pages. The 997 "keep" figure is arithmetic, not a separate count: 999 minus the 2 retired URLs. Some group counts (GRP-04, GRP-10) include pages that are also counted under other families.
- **A-07** The PartnerPage directory stays live under its current URLs and is untouched. The footer continues to link to it.
- **A-08** Subdomains (help centre, academy, API docs, app, hardware, trust) are separate properties and appear only as navigation links.
- **A-09** Blog pagination pages carry no unique content (carried from the crawl); their SEO treatment is reviewed in `page-types.md`.
- **A-10** "Pages" is a content grouping only. No `/pages` URL is created.
- **A-11** Hub content for `/solutions`, `/customers/stories` and `/competitor` does not exist yet and is an editorial task.
