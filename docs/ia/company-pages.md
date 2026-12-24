# Company pages: component inventory and build plan

- **Purpose:** show what is left to build for every single-segment URL (one slug after the domain), map each live section to a block we have or must build, and give each agent its work as copy-pasteable briefs.
- **Inputs used:** four part analyses of live HTML fetched 2026-12-24 (A company and conversion pages, B legal, C reports and gated content, D year in review, events and webinars), the block, document, route and URL inventory, `docs/ia/crawl-inventory.csv`, `solutions-pages.md`, `industries-pages.md`, `get-started-page.md`, published Sanity data. **Sanity drafts were not read**; draft states come from project notes and repo documents. Nothing was rendered, run or submitted.
- **Date:** 2026-12-24
- **Status:** Planned. The Legals section (`legalPage`) is built in the Studio code since 2026-12-25; no pages built.
- **Rules applied:** like-for-like (same sections, order, copy, visuals and behaviour as live). Nothing is retired. No trailing slash. All live slugs kept. /fr and /de not worked on. Partner directory (/partners, /integrations) was out of scope; since 2026-12-25 it is confirmed that both stay on PartnerPage (`partner-pages.md`). Blog ignored for now. Old legacy blocks are not used. Numbers are text fields. Drafts only when building; nothing published or committed without your go-ahead. Header theme comes from the per-page Header Theme field, never hard-coded.

**Summary.** 85 single-segment URLs: 60 to build, 3 partly done, 1 done, 18 redirect or 404, 2 out of scope, 1 blog (deferred). The 60 pages fall into five groups (A to E) that can each become their own document later. They need 9 new blocks (plus 1 optional), 17 extensions, and route support for `page`, `reportPage`, `eventPage` and `landingPage`. Build the solutions batches S0 to S2 first: several extensions sit on the same blocks.

## 0. Where each page belongs (your decision, 2026-12-25)

This section replaces the document types proposed further down wherever they differ. Groups A to E are kept only because the build batches use them.

### Company pages (5)

| Page | Live URL | Note |
|---|---|---|
| About Us | `/about-us` | Empty `page` document exists |
| Careers | `/people-and-culture/careers-jobs` | Two-segment URL, needs its own route; tabs and a jobs widget. Not analysed in this document |
| Our Values | `/about-us/values` | Two-segment URL, needs its own route. Not analysed in this document |
| Security | `/security` | |
| Modern Slavery Statements | [PDF](https://www.roller.software/hubfs/PDFs/ROLLER%20Modern%20Slavery%20Statement%20FY2025.pdf) | A footer link to a PDF, not a page |

### Reports section, `reportPage` (20): "report" in the slug, plus ebooks, playbooks and guides

See [report-pages.md](report-pages.md).

- `/2025-benchmark-report`
- `/2025-pulse-report`
- `/2025-roller-skating-trends-report`
- `/2025-water-park-trends-report`
- `/2026-benchmark-report`
- `/2026-industry-benchmark-report-pre-register`
- `/2026-pulse-report`
- `/2027-benchmark-report`
- `/mystery-shopper-report`
- `/party-parent-report`
- `/2026-bowling-trends`
- `/analytics-ebook`
- `/chatgpt-ebook`
- `/expanding-your-business-playbook`
- `/guest-experience-playbook`
- `/gx-show-ebook`
- `/membership-ebook`
- `/opening-your-first-attraction-playbook`
- `/school-vacation-optimization-guide`
- `/venue-launch-checklist`

`/2025-pulse-report-webinar-registration` also has "report" in its slug, but it is with the webinars.

### Legals section, `legalPage` (12): "legal" or "terms" in the slug, plus the policies

**Built 2026-12-25.** See [legal-pages.md](legal-pages.md).

- `/advanced-channel-management-supplemental-terms`
- `/api-terms-of-service`
- `/capital-terms-of-service`
- `/instant-cashout-terms-of-service`
- `/master-terms`
- `/roller-connect-salesforce-terms`
- `/roller-reseller-terms-of-use`
- `/rpp-terms`
- `/dpa`
- `/privacy-policy`
- `/job-applicant-privacy-policy`
- `/sample-privacy-policy`

### Product section: "/product-launch" in the slug

`/product-launch` and its three launch pages: see [product-pages.md](product-pages.md).

### Partner pages (3)

`/partner-program`, `/integrations` and `/partners`, moved out of your Company list: see [partner-pages.md](partner-pages.md). Only `/partner-program` is to build; the two directories stay on PartnerPage.

### Webinars section, `webinarPage` (5)

All five are built, with three watch pages that are not in the crawl. See [webinar-pages.md](webinar-pages.md).

### Events section, `eventPage` (4)

See [event-pages.md](event-pages.md).

- `/2026-wwa`
- `/iaapa-europe-2026`
- `/iaapa-expo-orlando-2026`
- `/iaapaexpo2025`

### Landing Pages, `landingPage` (4)

See [landing-pages.md](landing-pages.md).

- `/2023-rollup`
- `/2024-rollup`
- `/2025-roll-up-year-in-review`
- `/loyalty-matters`

### General Pages, `page` (11)

See [general-pages.md](general-pages.md).

- `/pricing`
- `/demo`
- `/support`
- `/professional-services`
- `/guest-experience`
- `/venue-management-software`
- `/centeredge-software-alternative`
- `/the-guest-experience-show`
- `/company-facts`
- `/waiver-error`
- `/cross-site-tracking`

### Everything else

Every live page now has a section. You accepted all the suggestions in [others.md](others.md) on 2026-12-25. Five were already placed (`/`, `/features`, `/get-started`, `/industries`, `/blog`), and 18 URLs are redirects or a 404. Seven empty Sanity documents with no live page were deleted, listed in `others.md`.

## Urgent problems on the live site

These affect the current HubSpot site today. They are for you or Marketing to fix there; no batch below changes the live site. "Markup/script" means read from the page code only: nothing was clicked or submitted and no PDF was opened.

| # | Page | Problem | How verified |
|---|---|---|---|
| U1 | `/guest-experience-playbook`, `/gx-show-ebook` | Form delivers the Analytics guide PDF | Script only |
| U2 | `/2026-industry-benchmark-report-pre-register` | Form delivers the **2025** benchmark PDF | Script only |
| U3 | `/from-airport-bowl-to-mega-city-webinar` | Form redirects to another webinar (`/self-service-webinar`) | Script only |
| U4 | `/2025-pulse-report-webinar-registration` | Form redirects back to its own registration page, so the visitor may never reach the video | Script only |
| U5 | `/2026-wwa`, `/iaapa-europe-2026`, `/iaapa-expo-orlando-2026`, `/iaapaexpo2025` | Past events still take bookings (the two `/events/*` pages too, inferred) | Markup and event dates |
| U6 | `/professional-services` | Both "Request more information" buttons point to `/pro-service-request/`, which 301s back to the same page | Markup and header check; button script behaviour not verified |
| U7 | `/2026-benchmark-report` | Webinar "December 9" is past; mobile "Register now" has an empty link | Markup only |
| U8 | `/loyalty-matters` | "Get started now" points to a missing anchor | Markup only |
| U9 | Orlando and Europe event pages (WWA 1 of 4) | "Read the full story" links are empty | Markup only |
| U10 | ACM supplemental terms | Fixed on live: the link to `/reseller-terms-and-conditions` was 404 and now redirects to the reseller terms | Checked 2026-12-25 |

## 1. Answer: what we still have to build

| Status | URLs | Meaning |
|---|---|---|
| Done | 1 | `/features` (published; SEO copy still open) |
| Partly done | 3 | `/`, `/get-started`, `/industries` |
| Done | 12 | Legal pages ([legal-pages.md](legal-pages.md)), built 2026-12-25 |
| To build | 48 | Groups A to E, without the 12 legal pages |
| Redirect or 404 | 18 | 17 redirects, 1 404 |
| Out of scope | 2 | `/partners`, `/integrations` |
| Blog deferred | 1 | `/blog` |
| **Total** | **85** | All single-segment rows of `crawl-inventory.csv`, `/` included |

| Work | Count |
|---|---|
| To build, by group | A company, service, conversion, topic: 14; B legal: 13; C reports, ebooks, gated: 21; D year in review: 3; E events: 4 (the 5 webinars are built) |
| New blocks | 9, plus 1 optional (section 4.3) |
| Extensions to existing blocks and settings | 17 (section 4.2) |
| Route and type groundwork | 4 (section 5) |
| HubSpot form IDs used by these pages | 26 (20 group C, 6 group E). Published `hubspotForm` documents hold none of them |
| Hub pages | 1 (`/product-launch`) |

### Status of every single-segment URL

The Section column is your sorting of 2026-12-25 (section 0). The batch column refers to section 9. Redirect targets are in section 2.

| URL | Crawl ID | Status | Group | Batch | Section |
|---|---|---|---|---|---|
| `/` | URL-0001 | Partly done | - | CO-00 | Already placed |
| `/2023-rollup` | URL-0002 | To build | D | CO-22 | Landing Pages |
| `/2024-rollup` | URL-0003 | To build | D | CO-22 | Landing Pages |
| `/2025-benchmark-report` | URL-0004 | To build | C | CO-11 | Reports |
| `/2025-pulse-report` | URL-0005 | To build | C | CO-11 | Reports |
| `/2025-pulse-report-webinar-registration` | URL-0006 | Built 2026-12-25 | E | CO-18 | Webinars |
| `/2025-roll-up-year-in-review` | URL-0007 | To build | D | CO-22 | Landing Pages |
| `/2025-roller-skating-trends-report` | URL-0008 | To build | C | CO-09 | Reports |
| `/2025-water-park-trends-report` | URL-0009 | To build | C | CO-09 | Reports |
| `/2026-benchmark-report` | URL-0010 | To build | C | CO-11 | Reports |
| `/2026-bowling-trends` | URL-0011 | To build | C | CO-09 | Reports |
| `/2026-industry-benchmark-report-pre-register` | URL-0012 | To build | C | CO-11 | Reports |
| `/2026-pulse-report` | URL-0013 | To build | C | CO-11 | Reports |
| `/2026-wwa` | URL-0014 | To build | E | CO-20 | Events |
| `/2027-benchmark-report` | URL-0015 | To build | C | CO-12b | Reports |
| `/about-us` | URL-0016 | To build | A | CO-02 | Company |
| `/advanced-channel-management-supplemental-terms` | URL-0018 | To build | B | CO-05 | Legals |
| `/analytics-ebook` | URL-0019 | To build | C | CO-09 | Reports |
| `/api-terms-of-service` | URL-0020 | To build | B | CO-05 | Legals |
| `/blog` | URL-0021 | Blog deferred | - | - | Already placed |
| `/business-growth-webinar` | URL-0958 | Built 2026-12-25 | E | CO-18 | Webinars |
| `/capital-terms-of-service` | URL-0959 | To build | B | CO-05 | Legals |
| `/centeredge-software-alternative` | URL-0960 | To build | A | CO-02 | General Pages |
| `/chatgpt-ebook` | URL-0961 | To build | C | CO-12b | Reports |
| `/circustrix` | URL-0962 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/company-facts` | URL-0964 | To build | A | CO-02 | General Pages |
| `/contact-us` | URL-0981 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/cross-site-tracking` | URL-0982 | To build | B | CO-05 | General Pages |
| `/customer-stories` | URL-0983 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/demo` | URL-0991 | To build | A | CO-16 | General Pages |
| `/dpa` | URL-0992 | To build | B | CO-04 | Legals |
| `/expanding-your-business-playbook` | URL-0995 | To build | C | CO-09 | Reports |
| `/features` | URL-0996 | Done | - | - | Already placed |
| `/from-airport-bowl-to-mega-city-webinar` | URL-1033 | Built 2026-12-25 | E | CO-18 | Webinars |
| `/get-started` | URL-1034 | Partly done | - | CO-00 | Already placed |
| `/get-started-2023` | URL-1035 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/get-started-ab` | URL-1036 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/guest-experience` | URL-1037 | To build | A | CO-14 | General Pages |
| `/guest-experience-playbook` | URL-1038 | To build | C | CO-09 | Reports |
| `/gx-score` | URL-1039 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/gx-show-ebook` | URL-1040 | To build | C | CO-09 | Reports |
| `/hq-accounts` | URL-1041 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/iaapa-europe-2026` | URL-1042 | To build | E | CO-20 | Events |
| `/iaapa-expo-orlando-2026` | URL-1043 | To build | E | CO-20 | Events |
| `/iaapaexpo2025` | URL-1044 | To build | E | CO-20 | Events |
| `/industries` | URL-1045 | Partly done | - | CO-00 | Already placed |
| `/instant-cashout-terms-of-service` | URL-1079 | To build | B | CO-05 | Legals |
| `/integration-partners` | URL-1080 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/integrations` | URL-1081 | Out of scope | - | - | Partners |
| `/job-applicant-privacy-policy` | URL-1137 | To build | B | CO-05 | Legals |
| `/loyalty-matters` | URL-1138 | To build | C | CO-12b | Landing Pages |
| `/master-terms` | URL-1139 | To build | B | CO-04 | Legals |
| `/membership-ebook` | URL-1140 | To build | C | CO-09 | Reports |
| `/mystery-shopper-report` | URL-1141 | To build | C | CO-09 | Reports |
| `/online-ticketing-and-bookings` | URL-1143 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/opening-your-first-attraction-playbook` | URL-1144 | To build | C | CO-09 | Reports |
| `/partner-program` | URL-1145 | To build | A | CO-14 | Partners |
| `/partners` | URL-1146 | Out of scope | - | - | Partners |
| `/party-parent-report` | URL-1219 | To build | C | CO-09 | Reports |
| `/party-parent-webinar` | URL-1220 | Built 2026-12-25 | E | CO-18 | Webinars |
| `/paymenttos` | URL-1221 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/pricing` | URL-1223 | To build | A | CO-15 | General Pages |
| `/privacy-policy` | URL-1224 | To build | B | CO-04 | Legals |
| `/pro-service-request` | URL-1225 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/product-launch` | URL-1226 | To build | A | CO-16 | Product |
| `/professional-services` | URL-1238 | To build | A | CO-14 | General Pages |
| `/request-a-demo` | URL-1241 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/request-a-demo-roller` | URL-1242 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/reseller-terms-and-conditions` | URL-1243 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/roller-connect-salesforce-terms` | URL-1245 | To build | B | CO-05 | Legals |
| `/roller-payments` | URL-1246 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/roller-reseller-terms-of-use` | URL-1247 | To build | B | CO-05 | Legals |
| `/rpp-terms` | URL-1248 | To build | B | CO-05 | Legals |
| `/sample-privacy-policy` | URL-1249 | To build | B | CO-05 | Legals |
| `/school-vacation-optimization-guide` | URL-1250 | To build | C | CO-09 | Reports |
| `/security` | URL-1251 | To build | A | CO-02 | Company |
| `/self-service-experiences-webinar` | URL-1252 | Built 2026-12-25 | E | CO-18 | Webinars |
| `/sub-processors` | URL-1256 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/support` | URL-1257 | To build | A | CO-14 | General Pages |
| `/terms-of-service` | URL-1258 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/the-guest-experience-show` | URL-1259 | To build | A | CO-16 | General Pages |
| `/venue-launch-checklist` | URL-1260 | To build | C | CO-09 | Reports |
| `/venue-management-software` | URL-1261 | To build | A | CO-14 | General Pages |
| `/visitation-management-platform` | URL-1262 | Redirect or 404 | - | CO-23 | None (redirect) |
| `/waiver-error` | URL-1263 | To build | A | CO-02 | General Pages |

**Partly done, what is left**

| URL | State | Left |
|---|---|---|
| `/` | `homepage` published with 6 legacy sections; rebuild exists as drafts per project notes (not verified) | Check, then publish Review Badges, Global Stats, homepage in that order |
| `/get-started` | `getStartedPage` published with 6 legacy sections; block code committed (batches to B6/B7) | Check draft, QA batch B8, fix the form ID (below), publish |
| `/industries` | Published with 7 new blocks; the later index rebuild (I6) is drafts only per project notes | Check drafts, publish |

**Get Started form ID.** The published document `hubspotForm-get-started-demo` holds `ff528f56-d1a6-44a9-b8a6-eb85cf1b6b1d` (queried 2026-12-24, portal 3375779, last updated 2026-01-02). `get-started-page.md` records the live `/get-started` form as `20a46e0f-ec52-4e8d-ad13-a1c6bae4c8f0` (fetched 2026-12-11), and you chose that one (its Q1). So the published document does not hold the chosen ID. The same `20a46e0f` form was found today on the three 2026 event pages. Not verified: the draft value, and today's live `/get-started`.

## 2. Scope and URLs

"Sanity today" means published documents. All pages are root `/[slug]`.

### Group A: company, service, conversion, topic (14)

| Crawl ID | URL | Template | Sanity today (published) | What is left |
|---|---|---|---|---|
| URL-0016 | `/about-us` | T-S | `page`, empty | build |
| URL-0964 | `/company-facts` | T-DOC | none | build |
| URL-1251 | `/security` | T-S | none | build |
| URL-1257 | `/support` | T-S | none | build |
| URL-1238 | `/professional-services` | T-S | none | build |
| URL-0991 | `/demo` | T-U | `page`, empty | build, D-05 |
| URL-1223 | `/pricing` | T-P | none (`pricingPage` has no route) | build |
| URL-1145 | `/partner-program` | T-S | none | build |
| URL-1037 | `/guest-experience` | T-S | none | build |
| URL-1261 | `/venue-management-software` | T-L | none | build |
| URL-0960 | `/centeredge-software-alternative` | T-L | none (not among the 9 `competitor` docs) | build |
| URL-1226 | `/product-launch` | T-R | none | build |
| URL-1259 | `/the-guest-experience-show` | T-U | none | D-06 |
| URL-1263 | `/waiver-error` | T-U | none | build, noindex |

### Group B: legal and policy (13)

The 12 legal pages were built on 2026-12-25; the last two columns below show the state before that. Current state: [legal-pages.md](legal-pages.md).

| Crawl ID | URL | Words (CSV) | H1 (exact) | Date line in body | Rich-text needs | Deviates | `page` doc | Left to do |
|---|---|---|---|---|---|---|---|---|
| URL-0018 | /advanced-channel-management-supplemental-terms | 3394 | Advanced Channel Management Supplemental Terms | H2 "Version 1.0. Effective 1st October 2026." | Nested lists (18 `ol`), typed clause numbers, "Part 1/Part 2" | No | none | create, migrate |
| URL-0020 | /api-terms-of-service | 2199 | API Terms of Use | none seen | H2 x6, H3 x3, paragraphs | Minor: H1 inside the body | empty | migrate |
| URL-0959 | /capital-terms-of-service | 5216 | Capital Terms of Service | Last revised: April 29, 2026 | No lists or headings; 74 line breaks, typed numbers, bold pseudo-headings | No | none | create, migrate |
| URL-0992 | /dpa | 5489 | Data Processing Agreement | Last revised: June 14, 2024 | **Auto-numbered** nested lists (decimal, a, i), 2 annexes (H3), 2 tables | No | empty | migrate |
| URL-1079 | /instant-cashout-terms-of-service | 1688 | ROLLER Instant CashOut Terms | H2 "Last revised: September 1, 2026" | Nested lists (12 `ol`), typed numbers | No | none | create, migrate |
| URL-1137 | /job-applicant-privacy-policy | 3095 | Job Applicant Privacy Policy | Last reviewed: June 14, 2024 | Bullets, 4 tables with merged cells and lists in cells, mail link | No | none | create, migrate |
| URL-1139 | /master-terms | 10709 | ROLLER Master Terms of Service | Last Revised: June 14, 2024 | 31 `ol` nested, typed numbers, 1 table (4x4) | **Yes, see section 13** | none | create, migrate |
| URL-1224 | /privacy-policy | 3611 | PRIVACY POLICY | Last reviewed: June 14, 2024 (also "Last Update" at end) | Body mostly laid out as tables: 6 `table` elements, nested, merged cells | Minor: table-as-layout | none | create, migrate |
| URL-1245 | /roller-connect-salesforce-terms | 3328 | ROLLER Connect for Salesforce Terms | Version 1.0. Effective 18 August 2026. | Nested lists (22 `ol`), typed numbers, H2 x2 | Minor: H1 sized as H2 | none | create, migrate |
| URL-1247 | /roller-reseller-terms-of-use | 1259 | RESELLER TERMS OF USE | H2 "Version 1.0. Effective 1st October 2026." | Nested lists, typed numbers, 1 table (entity, law, courts) | No | none | create, migrate |
| URL-1248 | /rpp-terms | 3082 | ROLLER Payment Processing Terms of Service | Last revised: June 14, 2024 | No lists; typed numbers, indented paragraphs (40px) | No | none | create, migrate |
| URL-1249 | /sample-privacy-policy | 3650 | Sample Privacy Policy | "Last Update: ___" (blank on live) | 5 tables (main one 45 rows, nested), `[INSERT NAME OF VENUE]` placeholders, yellow highlight | Minor: highlight, table-as-layout, 20 misused H2 | none | create, migrate |
| URL-0982 | /cross-site-tracking | 0 | none | none | Blank page with a tag-manager snippet, noindex | n/a | none | Build: blank noindex page with tag snippet, no header or footer |

`/cross-site-tracking` is built like any other page (your later decision; the earlier "retire" proposal is dropped). On live it is a bare document: title "test cross site script", `noindex,nofollow`, a Google Tag Manager snippet (`GTM-523D5KT`), no header, footer or visible content. It is in the sitemap. So 13 pages: 2 have empty `page` documents, 11 need one. The word count and rich-text notes above come from part B and the crawl.

### Group C: reports, ebooks, playbooks, gated pages (21)

| Crawl ID | URL | Template | Sanity today (published) | In sitemap | What is left |
|---|---|---|---|---|---|
| URL-0004 | `/2025-benchmark-report` | C-T4 | landingPage, empty | y | document, sections, CX-01, CX-03, form doc |
| URL-0005 | `/2025-pulse-report` | C-T4 | landingPage, empty | no | document, sections, CX-01, CX-03, form doc |
| URL-0008 | `/2025-roller-skating-trends-report` | C-T1 | landingPage, empty | y | document, CN-02, form doc |
| URL-0009 | `/2025-water-park-trends-report` | C-T1 | landingPage, empty | y | document, CN-02, form doc |
| URL-0010 | `/2026-benchmark-report` | C-T5 | landingPage, empty | y | document, sections, CX-01, CX-03, CX-06, CX-04, form doc |
| URL-0011 | `/2026-bowling-trends` | C-T1 | none | y | document, CN-02, form doc |
| URL-0012 | `/2026-industry-benchmark-report-pre-register` | C-T4 | landingPage, empty | no | document, sections, CX-01, CX-03, form doc |
| URL-0013 | `/2026-pulse-report` | C-T6 | none | y | document, sections, CX-01, CX-03, CX-04, form doc |
| URL-0015 | `/2027-benchmark-report` | C-T7 | none | y | document, CN-06, CX-14, CX-01, CX-03, form doc |
| URL-0019 | `/analytics-ebook` | C-T1 | page, empty | y | document, CN-02, form doc |
| URL-0961 | `/chatgpt-ebook` | C-T3 | page, empty | no | document, CX-01, form doc |
| URL-0995 | `/expanding-your-business-playbook` | C-T1 | page, empty | y | document, CN-02, form doc |
| URL-1038 | `/guest-experience-playbook` | C-T2 | none | y | document, CN-02, form doc |
| URL-1040 | `/gx-show-ebook` | C-T2 | none | y | document, CN-02, form doc |
| URL-1138 | `/loyalty-matters` | C-T8 | none | y (noindex) | document, CX-13, CX-16, landingPage sections |
| URL-1140 | `/membership-ebook` | C-T1 | none | y | document, CN-02, form doc |
| URL-1141 | `/mystery-shopper-report` | C-T1 | none | y | document, CN-02, form doc |
| URL-1144 | `/opening-your-first-attraction-playbook` | C-T1 | none | y | document, CN-02, form doc |
| URL-1219 | `/party-parent-report` | C-T1 | none | y | document, CN-02, form doc |
| URL-1250 | `/school-vacation-optimization-guide` | C-T1 | none | y | document, CN-02, form doc |
| URL-1260 | `/venue-launch-checklist` | C-T1 | none | y | document, CN-02, form doc |

All answer 200. `/mystery-shopper-report` answers after a 301 to its trailing-slash URL, which is also its canonical. Only `/loyalty-matters` is noindex. Conflict: the crawl CSV marks `/loyalty-matters` as in the sitemap; the sitemap fetched today does not list it.

### Group D: year in review (3) and Group E: events and webinars (9)

| ID | URL | Template | Sitemap | Event date (today 2026-12-24) | Sanity today | What is left |
|---|---|---|---|---|---|---|
| URL-0002 | /2023-rollup | YR-A | y | n/a | landingPage, 0 sections | content, blocks |
| URL-0003 | /2024-rollup | YR-A | y | n/a | landingPage, 0 | content, blocks |
| URL-0007 | /2025-roll-up-year-in-review | YR-B | y | n/a | landingPage, 0 | content, blocks |
| URL-0014 | /2026-wwa | EV-A | y | 7-8 Oct 2026, **past, still live** | none | create |
| URL-1042 | /iaapa-europe-2026 | EV-A | y | 21-24 Sep 2026, **past** | none | create |
| URL-1043 | /iaapa-expo-orlando-2026 | EV-A | y | 17-20 Nov 2026, **past** | none | create |
| URL-1044 | /iaapaexpo2025 | EV-B | no | 18-21 Nov 2025, **past** | none | create |
| URL-0006 | /2025-pulse-report-webinar-registration | WB-A | no | on demand (date not shown) | landingPage, 0 | move to eventPage |
| URL-1220 | /party-parent-webinar | WB-A | no | on demand | none | create |
| URL-0958 | /business-growth-webinar | WB-B | no | on demand | none | create |
| URL-1252 | /self-service-experiences-webinar | WB-B | no | on demand | none | create |
| URL-1033 | /from-airport-bowl-to-mega-city-webinar | WB-C | y | on demand, 30 min | none | create |

All 12: HTTP 200, self-canonical without trailing slash, no robots meta, dark header, global header and footer. Not in scope here (two segments or /fr): `/events/iaapaexpo2024`, `/events/iaapafecsummit2025`, `/fr/webinar-*`.

### Redirects and 404 (18)

Status is from the crawl CSV; only `/pro-service-request` was re-checked today. The repo has no redirects except `/admin`, so all are redirect-plan items.

| Crawl ID | From | Status | To |
|---|---|---|---|
| URL-0962 | `/circustrix` | 301 | `/` |
| URL-0981 | `/contact-us` | 301 | `mysupport.roller.software/115001690793-Contacting-ROLLER-Support?` |
| URL-0983 | `/customer-stories` | 301 | `/blog/tag/customer-stories` (in sitemap; revisit against `/customers/stories` decision) |
| URL-1035, 1036 | `/get-started-2023`, `/get-started-ab` | 301 | `/get-started` |
| URL-1039 | `/gx-score` | 301 | `/features/guest-feedback-software` |
| URL-1041 | `/hq-accounts` | 301 | `/features/multi-venue-management` |
| URL-1080 | `/integration-partners` | 301 | `/partners` |
| URL-1143 | `/online-ticketing-and-bookings` | 301 | `/features/online-ticket-system` |
| URL-1221 | `/paymenttos` | 301 | `/rpp-terms` |
| URL-1225 | `/pro-service-request` | 301 (re-checked 2026-12-24) | `/professional-services` |
| URL-1241, 1242 | `/request-a-demo`, `/request-a-demo-roller` | 301 | `/get-started` |
| URL-1243 | `/reseller-terms-and-conditions` | **404** | none (D-09) |
| URL-1246 | `/roller-payments` | 301 | `/features/payment-processing-software` |
| URL-1256 | `/sub-processors` | 301 | `trust.roller.software/subprocessors` |
| URL-1258 | `/terms-of-service` | 301 | `/master-terms` |
| URL-1262 | `/visitation-management-platform` | 301 | `/` |

### Published documents with no live page

**All seven were deleted on 2026-12-25 (backup kept, see `others.md`).** They were:

`page`: all-modules, business-solutions, customer-referral, events, buyers-guide-ebook. `landingPage`: 2025-benchmark-report-webinar, 2025-pulse-report-webinar. All empty or unused; nothing is changed without your go-ahead. (`solutions-pages.md` D9 asked about `business-solutions`: the `page` is empty and has no live URL.)

## 3. Templates and how pages group

| Template | Group | Pages | Shape |
|---|---|---|---|
| T-S company/service | A | about-us, security, support, professional-services, partner-program, guest-experience | Hero, rows or cards, optional proof and FAQ, closing CTA on security and support |
| T-L long landing | A | venue-management-software, centeredge-software-alternative | Hero, logos, stacked rows, extra module, CTA |
| T-P pricing | A | pricing | Hero, logos, plans and comparison, stats, stories, FAQ, CTA |
| T-R release index | A | product-launch | Hero, one entry per release |
| T-DOC fact sheet | A | company-facts | Hero, prose sections |
| T-U utility/embed | A | demo, the-guest-experience-show, waiver-error | Hero and/or third-party embed, or a short message |
| T-LEG legal | B | 11 of 13 | Centred H1, one rich-text body |
| T-LEG sidebar | B | master-terms | Same plus a "Legal Information" sidebar |
| T-BLANK | B | cross-site-tracking | No header, footer or content; tag snippet; noindex |
| C-T1 ebook split | C | 11 | Text and cover image on a tinted half, form on the right |
| C-T2 playbook | C | 2 | Full-width heading, image and text left, form right |
| C-T3 popup ebook | C | chatgpt-ebook | Centred hero; button opens the form |
| C-T4 long report | C | 3 | Navy hero, alternating rows, form, image band |
| C-T5 / C-T6 | C | 2026 benchmark / 2026 pulse | Hero, rows, form, image band |
| C-T7 | C | 2027-benchmark-report | Card hero, intro, form, "What you'll learn" |
| C-T8 campaign | C | loyalty-matters | Calendly hero, proof, stats, stories, FAQ, CTA; no header menu |
| YR-A / YR-B | D | 2023, 2024 / 2025 | Image hero, monthly features, stats, team, customer quotes, awards, promos, photos |
| EV-A trade show | E | 3 (2026) | Photo strip, intro, partners, agenda, quotes, form |
| EV-B | E | iaapaexpo2025 | Split hero, day slider, promos, quotes |
| WB-A / WB-B / WB-C | E | 2 / 2 / 1 | Speakers with inline form / form popup / form popup then video |

Document types (proposed 2026-12-24; section 0 now decides): group A `page` (`/product-launch` goes to Product); group B `legalPage`, except `/cross-site-tracking`, which is a `page`; group C `reportPage` (loyalty-matters stays `landingPage`); group D `landingPage`; group E `eventPage` for events and `webinarPage` for webinars. The two groups C and D part files did not record header themes for every page, and part B did not record them at all: read each from live at build time and set the field.

## 4. Component inventory

One name per block across all parts and `solutions-pages.md`. "S0 to S2" are the solutions batches; "CO-" batches are in section 9.

### 4.1 Existing, reused as they are

| Block | Used by |
|---|---|
| `standaloneOneColumnBlock` | A, B (H1), C, D, E: heroes, intros, inline forms |
| `standaloneTwoColumnBlock` | A, C, D, E: hero and text-plus-media rows |
| `logoCarousel` | A, E (Europe and WWA partner sets need their own `logoSetGlobal`) |
| `testimonialCarouselReference` | A, C, D, E (loop design; each new set is a global document; matches not verified) |
| `statsRowBlock`, `faqBlock`, `ctaBandBlock` | A, C |
| `globalStatsBlock`, `reviewBadges`, `benefitListBlock` | A |
| `featureIndustrySelectorBlock` (with a `featureIndustryList`) | A (also see CX-12) |
| `trustedByBlock` | C (loyalty) |
| `cardsCarousel`, `cardGridBlock` | A |
| `divider` | C |

### 4.2 Extensions (deduplicated)

| ID | Block or setting | Change | Pages | Batch |
|---|---|---|---|---|
| CX-01 | HubSpot form (one-column, gated block, buttons) | After submit: redirect to file or URL, message, or open a video. Form can open in a dialog from a button | C (20), E (WB, events) | CO-07 |
| CX-02 | `standaloneOneColumnBlock` | Backgrounds #011840, soft blue, #0960F6, if not already covered (verify) | guest-experience, EV-A, 2026-pulse | CO-07 |
| CX-03 | `standaloneOneColumnBlock` | Anchor ID for jump buttons | C long reports, EV-A, WB-A | CO-07 |
| CX-04 | `standaloneOneColumnBlock` | Image-only band: separate mobile image, heading optional | C-T5, C-T6, year in review | CO-07 |
| CX-05 | `standaloneTwoColumnBlock` | Purple #603FF5 background (off-token) | guest-experience | CO-13 |
| CX-06 | `standaloneTwoColumnBlock` | Two figures in the column stat | 2026-benchmark | CO-10 |
| CX-07 | `standaloneTwoColumnBlock` | Icon list in a row, aurora background (only if CN-05 is rejected) | product-launch | CO-16 |
| CX-08 | `featureSliderBlock` | Navy #011840 background, added beside solutions E5 dark #032663 | support | CO-13 |
| CX-09 | `cardGridBlock` | On top of solutions E3 image card: second link; image-only cards with wide span | partner-program, 2025 roll-up | CO-13, CO-21 |
| CX-10 | `cardsCarousel` | Logo card (logo, text, external link), sliding row | Orlando 2026 | CO-19 |
| CX-11 | `testimonialCarousel` global | Quote slider design with logo, quote, highlight and story link; check existing designs first | professional-services, 3 EV-A | CO-13 |
| CX-12 | `featureIndustrySelectorBlock` | Full-width navy with industry dropdown; verify the built dark style covers it | guest-experience, venue-management-software | CO-13 |
| CX-13 | `bookingFormBlock` | Scheduler-only mode, links by AMER, APAC, EMEA (separate from solutions E8 "Section" layout) | loyalty-matters | CO-12 |
| CX-14 | `benefitListBlock` | Optional section button (on top of solutions E7) | 2027-benchmark | CO-12 |
| CX-15 | `statsRowBlock` | Brand name and link per figure (on top of solutions E1, E2) | 3 roll-ups | CO-21 |
| CX-16 | Page setting | Hide the header menu; or no header and footer | loyalty-matters, cross-site-tracking | CO-01 |
| CX-17 | Page or section option | Confetti, respects reduced motion | 2024, 2025 roll-ups | CO-21 |

### 4.3 New blocks

| ID | Name | Content | Pages | Batch |
|---|---|---|---|---|
| CN-01 | `legalTextBlock` | Portable Text (H2 to H4, emphasis, links); bullet, decimal, lower-alpha, lower-roman and unmarked lists, at least 3 levels; line breaks and fixed indent; table member (merged cells, lists and nested tables, highlight; sanitised allow-listed HTML; scrolls on phones); left or justify choice; optional sticky sidebar, hidden under 768px | 12 legal | CO-03 |
| CN-02 | `gatedContentBlock` | Eyebrow (heading level selectable), headline, rich body, cover image with alt, `hubspotForm` reference, after-submit fields. Tinted half (#CEDFFD from 768px) or plain; optional full-width heading | 13 (C-T1, C-T2) | CO-08 |
| CN-03 | `pricingPlansBlock` | Currency list (USD, AUD, GBP, EUR, CAD); 4 plans (name, text, included list, popular flag, button); accessible comparison table with sticky plan header. Reuse the plan object of solutions `planSummaryBlock` | pricing | CO-15 |
| CN-04 | `channelEmbedBlock` | Allow-listed embed with title: Wistia channel (GX show), Consensus demo (demo; if no existing block can hold it, not verified) | GX show, demo | CO-16 |
| CN-05 (optional) | `releaseBlock` | Month, H2, text, icon list, button, desktop and mobile image (`launchCard` schema exists without a component) | product-launch | CO-16 |
| CN-06 | Card showcase hero (name to agree) | Eyebrow, H1, intro, button, 7 report card images in a track | 2027-benchmark | CO-12 |
| CN-07 | `monthlyFeaturesBlock` | Swiper of month, icon, label, link (15, 16, 18 items) | 3 roll-ups | CO-21 |
| CN-08 | `photoStripBlock` | Full-bleed image row | 3 EV-A, 2024, 2025 | CO-19 |
| CN-09 | `eventAgendaBlock` | Days and items; accordion (EV-A) or slider (EV-B); base on unrendered `eventProgramme` | 4 events | CO-19 |
| CN-10 | `peopleBlock` | Name, role, company, photo, group heading; base on unrendered `speakerList` | 4 webinars, 2 watch pages | Built 2026-12-25 (not based on `speakerList`) |

**Shared with solutions (built there, not counted here):** `planSummaryBlock` (S2), extensions E1 to E8 (S1, S2).

**Merged duplicates:** part D's gated video hero is CX-01, not a new block. Part B's sidebar is an option of CN-01. Parts A and D asked for the same quote slider (CX-11).

### 4.4 Not used

`columnsBlock` and every legacy block, `resultsList`, `featuresStackedContent`, `featuresHorizontalSlider`, `quote`, `comparisonTable`, `featuresPricingCard`, `widgetStats`, `trustedPartner`, `blogTableBlock` (blog only), `rawHtmlPage` (no route, unfiltered HTML). Rejected: a form media type on `standaloneTwoColumnBlock`; one block per legal clause; a whole-page HTML field for legal text.

### 4.5 Section-by-section verdict

Given per page in section 13 (R or Reuse, X or Extend, N or New).

## 5. What the code and Sanity have today (the gaps)

| ID | Gap | Detail | Batch |
|---|---|---|---|
| GW-1 | `page` | Allows only set B, `twoColumnSection` and a post reference; `[slug].astro` does not render divider, logoCarousel, reviewBadges or other new blocks; `getPage` does not expand them; announcement bar only from `landingPage`. Noindex field on `page` not verified | CO-01 |
| GW-2 | `reportPage` | 0 published; allows only `columnsBlock`, two-column, global stats, divider; `[slug].astro` does not query it. 9 slugs already hold empty `landingPage` or `page` documents that would shadow it | CO-07 |
| GW-3 | `eventPage` | 0 published; same narrow allow-list; no query or route; no date or location fields | CO-17 |
| GW-4 | `landingPage` | Needs bookingForm, trustedBy, statsRow, testimonialCarouselReference (loyalty) and the year-in-review blocks, plus rendering. 4 empty documents for years and pulse webinar | CO-12, CO-21 |

Other facts: `pricingPage` and `demoPage` singletons have no route and are not published. `page` documents exist for `about-us` and `demo` (empty). Published `hubspotForm` documents: get-started (`ff528f56`) and newsletter (`efa7bd0a`, on every fetched page footer, footer use inferred). HubSpot forms render on the live domain and local Get Started only, so after-submit cannot be checked on previews. `vercel.json` has only the `/admin` redirect. Orphan `page` documents are listed in section 2.

## 6. Document type changes

| Type | Change | Migration |
|---|---|---|
| `page` | Add the new and reused sections, noindex and SEO fields, header menu setting | None; existing documents are empty |
| `reportPage` | Add one-column, `gatedContentBlock`, benefit list, CN-06; add route | Empty `landingPage` and `page` documents on 9 slugs must be removed or unpublished, with your go-ahead |
| `legalPage` | Built 2026-12-25: type, Legals desk item, `legalTextBlock`, route and cache case | Empty `page` documents for `api-terms-of-service` and `dpa` deleted 2026-12-25. `legalPage` added to the Sanity webhook filter 2026-12-25 |
| `webinarPage` | Built 2026-12-25: type, desk item, blocks, route and cache case. `webinarPage` added to the Sanity webhook filter 2026-12-25 | Empty pulse webinar `landingPage` is harmless (the webinar page wins); remove with your go-ahead |
| `eventPage` | Add blocks used in group E; add `eventStartDate`, `eventEndDate`, `eventType`; add to `[slug].astro` | Empty pulse webinar `landingPage` removed or unpublished, with approval |
| `landingPage` | Add sections for loyalty and year in review | None |
| `pricingPage`, `demoPage` | Not used; retire later (D-02) | None |
| `testimonialCarousel`, `featureIndustryList`, `logoSetGlobal` | New sets where a page needs one | New documents |
| `hubspotForm` | No type change; new documents (26 form IDs, Get Started one corrected) | New documents, drafts |

No effective-date or version fields for legal pages: dates are part of the copy.

## 7. Hub pages

`/product-launch` is the only hub: entries link to `/product-launch/november-2026`, `may-2026`, `november-2025` (two segments, listed in `product-pages.md`). Page table in section 13. Legal pages have no hub; the `/master-terms` sidebar and the footer group them.

## 8. Decisions and open questions (proposed here)

- Portable Text for legal prose; sanitised HTML only for tables. Typed clause numbers stay typed; automatic numbers are compared clause by clause.
- One responsive section replaces each desktop/mobile duplicate pair.
- `page` for company pages, `legalPage` for legal pages, the Product types for `/product-launch`, `reportPage` for reports, `eventPage` for events, `webinarPage` for webinars, `landingPage` for year in review and loyalty.
- One form-behaviour change (CX-01) serves reports and webinars.

Your decisions are in section 11; designer items in section 10b.

## 9. Proposed build order

Run solutions S0, S1, S2 (`solutions-pages.md` section 10a) before CO-07 and later. Each row is a new task. Each code batch is followed by a code-reviewer task (section 10c). Every final report is 150 words maximum.

| Batch | Group | Work | Agent | Review |
|---|---|---|---|---|
| CO-00 | - | Readiness check of `/`, `/get-started`, `/industries` | site-editor | you |
| CO-01 | A | `page` support (GW-1, CX-16) | design-engineer | CR |
| CO-02 | A | Reuse-only pages: security, company-facts, about-us, waiver-error, centeredge | site-editor, one task per page | code-reviewer |
| CO-03 | B | `legalTextBlock` (done 2026-12-25) | design-engineer | CR |
| CO-04 | B | Converter and 3 pilot pages (done 2026-12-25) | design-engineer | CR (text diff) |
| CO-05 | B | Other 9 legal pages (done 2026-12-25) and `/cross-site-tracking` | design-engineer | CR |
| CO-06 | B | Legal SEO, footer links, checks | site-editor | legal owner, designer |
| CO-07 | C | `reportPage` route, CX-01, CX-02, CX-03, CX-04 | design-engineer | CR |
| CO-08 | C | `gatedContentBlock` | design-engineer | CR |
| CO-09 | C | 13 gated pages, two tasks (6 and 7) | site-editor | code-reviewer |
| CO-10 | C | CX-06 | design-engineer | CR |
| CO-11 | C | 5 long reports | site-editor | code-reviewer |
| CO-12 | C | CN-06, CX-13, CX-14, loyalty types | design-engineer | CR |
| CO-12b | C | 2027 report, chatgpt-ebook, loyalty-matters drafts | site-editor | code-reviewer |
| CO-13 | A | CX-05, 08, 09 (link), 11, 12 | design-engineer | CR |
| CO-14 | A | support, professional-services, partner-program, guest-experience, venue-management-software | site-editor | code-reviewer |
| CO-15 | A | `pricingPlansBlock` and pricing draft | design-engineer | CR |
| CO-16 | A | product-launch, demo, GX show | design-engineer | CR |
| CO-17 | E | `eventPage` support (GW-3), `peopleBlock` | design-engineer | CR |
| CO-18 | E | 5 webinar pages: built 2026-12-25, plus 3 watch pages | site-editor | code-reviewer |
| CO-19 | E | CN-08, CN-09, CX-10 | design-engineer | CR |
| CO-20 | E | 4 event pages | site-editor | code-reviewer |
| CO-21 | D | CN-07, CX-09 (wide), CX-15, CX-17 | design-engineer | CR |
| CO-22 | D | 3 year-in-review pages | site-editor | code-reviewer |
| CO-23 | - | Redirect table | ia-architect | you |
| CO-24 | - | Add redirects | design-engineer | CR |

## 10. Assignments

Paste each brief as its own new task, in order. Start the next only when the review of the previous one is closed.

### 10a. design-engineer work packages

> **CO-01. Agent: design-engineer. New task.** Inputs: `docs/ia/company-pages.md` sections 4, 5 (GW-1) and 13 group A; `astro-app/src/pages/[slug].astro`; the pages queries; the `page` schema. Do: allow, project, type and render on `page` the existing new blocks used by group A (and divider); confirm or add noindex and SEO fields; add the CX-16 setting (hide header menu, or no header and footer). Acceptance: each block renders on a scratch draft in Presentation (then removed); existing pages unchanged; Header Theme comes only from the field; build passes; no Sanity publish, no commit. Final report: 150 words maximum.

> **CO-03. Agent: design-engineer. New task.** Inputs: `docs/ia/company-pages.md` sections 4.3 (CN-01) and 13 group B; `[slug].astro`; page queries; `sectionBodyText.ts`; live `/dpa`, `/privacy-policy`, `/master-terms`. Do: build `legalTextBlock` with the sidebar option and add it to `legalPage`; add `legalPage` to `[slug].astro`, its query and `api/revalidate.ts`. Acceptance: a test draft shows all list types, 3 nesting levels, a merged-cell nested table with no page-level sideways scroll on phones, and the sidebar; unsafe HTML is stripped; no publish or commit. Final report: 150 words maximum.

> **CO-04. Agent: design-engineer. New task.** Inputs: CO-03 output, live HTML of `/dpa`, `/privacy-policy`, `/master-terms` (or a HubSpot export if the user supplies one). Do: write a repeatable converter to `legalTextBlock`; create `legalPage` drafts only; write a text diff per page (only whitespace and non-breaking spaces normalised) and compare list numbering item by item, reading DPA automatic numbers from the rendered live page. Never retype or correct wording. Acceptance: zero word, number or punctuation differences; link targets identical unless decided in D-12 or D-13; differences listed. Final report: 150 words maximum.

> **CO-05. Agent: design-engineer. New task.** Inputs: the approved converter; the 9 other legal URLs in section 2 group B; live `/cross-site-tracking`. Do: convert the 9 as `legalPage` drafts with the same checks; create a `/cross-site-tracking` draft as a `page` document with no header or footer, noindex, title "test cross site script", and report whether the site's existing tag manager and consent setup can load `GTM-523D5KT` there (do not add a second container without telling the user). Acceptance: as CO-04; blank page matches live. Final report: 150 words maximum.

> **CO-07. Agent: design-engineer. New task.** Inputs: `docs/ia/company-pages.md` sections 4.2 (CX-01, 02, 03, 04), 5 (GW-2), 13 group C; `utils/hubspot-loader.ts`; `[slug].astro`. Do: add `reportPage` to the route and allow-list with GROQ and form reference; CX-01 to CX-04. Acceptance: redirect, message, video and dialog behaviours are fixed options; dialog is keyboard operable and returns focus; existing forms unchanged; never submit a form; build passes; nothing published or committed. Final report: 150 words maximum.

> **CO-08. Agent: design-engineer. New task.** Inputs: sections 4.3 (CN-02) and 13 group C; live `/2026-bowling-trends`, `/guest-experience-playbook`. Do: build `gatedContentBlock` (tinted and plain, optional full-width heading), allow on `reportPage`. Acceptance: matches live at 1440 and 390; one H1; image needs alt; no colour fields. Final report: 150 words maximum.

> **CO-10. Agent: design-engineer. New task.** Inputs: sections 4.2 (CX-06) and 13 (`/2026-benchmark-report`); live page. Do: two-figure column stat; check visually whether rows 4 to 6 are dark (not verified) and report. Acceptance: matches at 1440 and 390; single-stat uses unchanged. Final report: 150 words maximum.

> **CO-12. Agent: design-engineer. New task.** Inputs: sections 4 and 13 (`/2027-benchmark-report`, `/loyalty-matters`); live pages. Do: CN-06, CX-13, CX-14, and `landingPage` allow-list and rendering for bookingForm, trustedBy, statsRow, testimonialCarouselReference. Acceptance: matches live at 1440 and 390; reduced motion respected; Get Started and benefit lists unchanged; nothing published or committed. Final report: 150 words maximum.

> **CO-13. Agent: design-engineer. New task, after solutions S1.** Inputs: sections 4.2 and 13 group A; live `/support`, `/partner-program`, `/guest-experience`, `/professional-services`. Do: check what already exists, then CX-05, 08, 09 (second link), 11, 12. Acceptance: options are fixed lists; existing content unchanged; matches live at three widths; keyboard operable. Final report: 150 words maximum.

> **CO-15. Agent: design-engineer. New task, after solutions S2 and decision D-03.** Inputs: section 13 (`/pricing`), live page, D-04. Do: build `pricingPlansBlock` (schema, component, query) reusing the plan object of `planSummaryBlock`, then write the `/pricing` `page` draft. Acceptance: currency switch, compare toggle and table match live; programmatic table headers; works at phone width; drafts only. Final report: 150 words maximum.

> **CO-16. Agent: design-engineer. New task, after D-05, D-06, D-07.** Inputs: section 13 (`/product-launch`, `/demo`, GX show). Do: CN-05 or CX-07, CN-04, and the drafts: `page` for `/demo` and the GX show, the Product type in `product-pages.md` for `/product-launch`. Acceptance: matches live apart from agreed changes; embeds load only on their own page; images have alt; drafts only. Final report: 150 words maximum.

> **CO-17. Agent: design-engineer. New task.** Inputs: sections 5 (GW-3), 6 and 13 group E. Do: `eventPage` sections, date and type fields, query, `[slug].astro`; the same route, query and `api/revalidate.ts` support for `webinarPage`; `peopleBlock` from `speakerList`. Acceptance: a test draft resolves at its root slug; other routes unchanged; no deletion of the pulse `landingPage` without approval; build passes. Final report: 150 words maximum.

> **CO-19. Agent: design-engineer. New task.** Inputs: sections 4 and 13 group E; live event pages. Do: CN-08, CN-09 (accordion and slider), CX-10. Acceptance: matches at 1440 and 390; keyboard operable; images have alt; an ended state only if D-20 asks for it. Final report: 150 words maximum.

> **CO-21. Agent: design-engineer. New task.** Inputs: sections 4 and 13 group D; live roll-ups. Do: CN-07, CX-09 (image-only wide cards; confirm the masonry look), CX-15, CX-17, and `landingPage` allow-list and rendering for the group D blocks (GW-4). Acceptance: matches at 1440 and 390; reduced motion stops confetti and animation; drafts only. Final report: 150 words maximum.

> **CO-24. Agent: design-engineer. New task, after CO-23 is approved.** Inputs: the approved redirect table. Do: add the redirects. Acceptance: each returns 301 to its target on a preview deploy, no chains; nothing committed without approval. Final report: 150 words maximum.

### 10b. Designer review items (human)

Pricing table on phones; purple #603FF5 and navy sections; company-facts readability; support navy slider; product-launch background; legal heading sizes (Salesforce H1), list markers, tables, sample-policy highlight and sidebar; 2025 benchmark static images; 2026 benchmark figure rows; event partner grid and agenda; year-in-review cards and confetti. The legal owner signs off each legal page before publish.

### 10c. code-reviewer gates

> **CR (after each design-engineer batch). Agent: code-reviewer. New task, read-only.** Inputs: `docs/ia/company-pages.md` (batch <batch>), its brief, `git diff`. Check: projections match schema field names; no editor setting can break a page; sanitiser and link safety; contrast, focus, keyboard; one H1; tokens not hard-coded colours; no hard-coded header theme or copy; missing optional fields; no regression on other uses of changed blocks. Verdict: approve / approve with changes / reject, with file and line. Final report: 150 words maximum.

> **CR-L (after CO-04 and CO-05). Agent: code-reviewer. New task, read-only.** Inputs: the converter and text diffs. Check that the diff cannot hide changed words, numbers or list order. Verdict: go or no-go. Final report: 150 words maximum.

> **CR-P (after each site-editor page batch). Agent: code-reviewer. New task, read-only.** Inputs: section 13 rows, the drafts in local preview, the live pages. Check at 390 and 1440: section order, copy, links (no trailing slash, no 404), alt text, one H1, header theme, published documents unchanged. Final report: 150 words maximum.

### 10d. site-editor tasks

> **CO-00. Agent: site-editor. New task.** Inputs: section 1 "Partly done", project decision notes, `get-started-page.md`, drafts. Do: read-only check of `/`, `/get-started`, `/industries` drafts against live, including which form ID the get-started draft holds; list what is left to publish. Acceptance: gap list; no writes, no publishing. Final report: 150 words maximum.

> **Page brief (CO-02, CO-09, CO-11, CO-12b, CO-14, CO-18, CO-20, CO-22). Agent: site-editor. New task for the batch or page named: <batch>, <URLs>.** Inputs: `docs/ia/company-pages.md` sections 2, 3 and 13 for those URLs, the live pages, the backup convention in `~/Documents/Frontend/sanity-backups/` (backup, dry run, apply, verify, rollback). Do: write drafts only (slug, title, SEO title and description as live, Header Theme, sections in live order) from existing blocks; create any `hubspotForm`, logo or testimonial documents as drafts, taking form IDs and file links from live; use `{customerCount}` for the venue count unless D-10 says otherwise. Do not submit forms. Where section 12 lists a wrong PDF or redirect, stop and ask before copying it. Acceptance: order, copy, alt text and links (no trailing slash, final URLs) match; published documents unchanged. Final report: 150 words maximum.

> **CO-06. Agent: site-editor. New task.** Inputs: approved legal drafts, section 2 group B. Do: set SEO title and description as live (none on Capital unless supplied), header theme, noindex per D-14; check footer legal links have no trailing slash. Do not edit body copy. Acceptance: 13 drafts preview correctly; nothing published. Final report: 150 words maximum.

> **Publish (only after your go-ahead). Agent: site-editor. New task per group.** Inputs: approved drafts. Do: confirm site and Studio are deployed; publish forms and globals first, then pages; check each URL without submitting. Stop on any error. Final report: 150 words maximum.

### 10e. ia-architect follow-ups

> **CO-23. Agent: ia-architect. New task.** Inputs: section 2 redirect table, D-09, `sitemap.md`, `crawl-inventory.csv`. Do: add the 18 rows to `redirects.csv`, re-check targets, trailing-slash variants and `/customer-stories` against the `/customers/stories` decision; record the existence of `/business-growth-webinar-watch`, `/self-service-webinar`, `/party-parent`, `/waiver` targets if referenced. Acceptance: old, new, code, reason per row; no chains. Final report: 150 words maximum.

> **Split and record. Agent: ia-architect. New task, after your answers to section 11.** Inputs: this document, `page-types.md`, `section-inventory.md`, `sitemap.md`. Do: record decisions; optionally split groups A to E into separate documents; update PT-16 to PT-19 and the section inventory (no contents list on legal pages, as live has none). Acceptance: documents agree; no page table lost. Final report: 150 words maximum.

## 11. Decisions needed from you

| ID | Question | Recommendation |
|---|---|---|
| D-01 | Get Started form: published ID differs from the one you chose | Put `20a46e0f...` in the form document after checking the draft |
| D-02 | `page` documents for pricing and demo, or the unused singletons? | `page`: one route, one model |
| D-03 | Plan card shared between solutions `planSummaryBlock` and `pricingPlansBlock`? | Yes: one plan object; settle before S2 |
| D-04 | No price figures found in pricing HTML; confirm plans show none | Build without price fields |
| D-05 | Demo has 8 video cards hidden on live | Do not build them |
| D-06 | GX show is a bare Wistia channel with no header, footer or H1 | Keep the embed, add header, footer and H1 (small departure) |
| D-07 | Product launch: `releaseBlock` or two-column rows? | New block; editors add one about twice a year |
| D-08 | Keep purple #603FF5? | Yes, as a named token |
| D-09 | Target for `/reseller-terms-and-conditions` | Settled: live now redirects it to `/roller-reseller-terms-of-use` (checked 2026-12-25) |
| D-10 | Live says both "3,500+" and "3,800+" venues | Copy as live now; later one `{customerCount}` |
| D-11 | Legal source: live HTML or legal originals? | Live HTML; HubSpot export if available. Is there a legal approver? |
| D-12 | Redirecting or broken links inside legal text | Keep the text; fix with redirects; ask legal about the reseller terms |
| D-13 | `docs.roller.app` link on API terms carries HubSpot tracking parameters | Strip them from the target only |
| D-14 | Index `/sample-privacy-policy`? | As live (indexable); ask legal |
| D-15 | Sample policy uses H2 for sentences and has an empty H2; privacy policy has no headings | Same look, sentences as bold paragraphs; leave privacy as is |
| D-16 | PDFs sit on HubSpot hosting (one on `www.roller.software/hubfs/`) | Move to Sanity file assets; the 2027 link breaks when the domain moves |
| D-17 | Rebuild the 2025 benchmark animations? | No, static images (departs from like-for-like) |
| D-18 | Build the three old long reports? | Yes (slugs kept); confirm pre-register copy and PDF |
| D-19 | Wrong PDFs (U1, U2) | Get correct files from Marketing before building |
| D-20 | Past event pages | Build all four (like-for-like); ask Marketing about an "ended" state, and whether iaapaexpo2025 may redirect |
| D-21 | `eventPage` or `landingPage` for events and webinars? | Decided 2026-12-25: `eventPage` for events, a separate `webinarPage` for webinars |
| D-22 | Year-in-review monthly features and confetti | Build once; confetti last, as an option |
| D-23 | Year-in-review figures are baked into images | Keep images with full alt text; real figures later |
| D-24 | Airport Bowl redirect (U3) | Resolved 2026-12-25: the redirect is a leftover setting; live plays the video in a popup, and the new page does the same |
| D-25 | Merge desktop/mobile duplicate sections? | Yes |
| D-26 | Remove empty documents that would shadow new `reportPage` and `eventPage` slugs | Yes, per batch, with a backup |

## 12. Known issues found on live (2026-12-24)

Recorded, not fixed. The urgent ones are U1 to U10 above.

| Area | Issue |
|---|---|
| A | No H1 on security, waiver-error, GX show. Demo video section hidden at all widths. venue-management-software links to `/hq-accounts` and `/online-ticketing-and-bookings`, centeredge to the latter (all redirect). `/hq-accounts` target: the crawl says `/features/multi-venue-management`; `industries-pages.md` later records `/features/hq-add-on/` (conflict, re-check in CO-23). company-facts repeats the "ROLLER partners" H2. partner-program directory links use the non-www host. Canonical has a trailing slash on pricing, get-started family, centeredge, GX show |
| B | API terms links to redirecting `/terms-of-service`, `/contact-us/`; Master Terms to `/paymenttos/`, `/sub-processors`; DPA to `/sub-processors`. DPA ICO link ends with a stray ")" and its description reads "ywe". Sample policy "Last Update: ___" blank, yellow highlight, empty H2. API H2/H3 levels inconsistent. No meta description on Capital terms |
| C | No H1 on 2025-pulse-report and venue-launch-checklist; H1 is the small eyebrow on most C-T1 to C-T3. Playbook and GX-show ebook share one title, no description. Pre-register copy says the 2026 report is "nearly here", alt says 2025, typo "experience. and guest satisfaction.". loyalty FAQ is about demos. 2026-benchmark: "Request a demo" goes to a 301, description 223 characters. 2026-pulse has two "What you'll learn" variants. 2027 card images have empty alt. 2025-pulse, pre-register and chatgpt are indexable but not in the sitemap |
| D and E | Redirect targets `/business-growth-webinar-watch`, `/self-service-webinar`, `/party-parent` are not in the crawl or sitemap (existence not verified; they must survive the move). Pulse and Party Parent meta say "Join us" for on-demand videos. No H1 on airport; empty headings on 5 webinar and 3 event pages. 2024 and 2025 roll-ups share one H1. Europe shows "21-24" and "22-24 September" (confirm). 2024 benchmark button uses a `hubs.ly` link to the 2025 report. 5 pages missing from the sitemap |

## 13. Page by page

"Bg" is the live background read from page CSS; blank or "-" means none found (white assumed, not verified).

### Group A: company, service, conversion, topic

Verdict: R reuse, X extend, N new. All pages also need GW-1.

#### /about-us (document: `page`, empty; dark header; indexable)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: H1 "Modern tech for the modern attraction.", text, inline video (ubp6pvkx11) right, 6/6 | two-column, Wistia media | R | #033180 |
| 2 | "Values" row, image, "Check out our values" -> `/about-us/values` | two-column | R | |
| 3 | "Careers: We're hiring!", button -> `/people-and-culture/careers-jobs` | two-column, image bg | R | image `pink map.png` |
| 4-5 | "Our People" intro, then wide team photo | one-column with image below | R | |

#### /company-facts (none; dark)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: eyebrow, H1, text | one-column | R | #033180 |
| 2-8 | Prose: company overview (key/value list), Funding (3 links), Product (2 links), Key features, Partners, acquisitions + Support, Security (status link) | one-column, left aligned, one per section | R (verify list and link support, narrow width) | |

#### /security (none; dark)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero "How we keep the ROLLER community secure" (H2 on live), image, 8/4 | two-column | R | |
| 2 | "Your data is locked up like a bank vault", image | two-column | R | |
| 3-4 | "Enterprise-level security" intro + 3 icon items | cardGrid plain, 3 columns | R | #F5F8FF |
| 5 | "Modern protection for modern venues", image | two-column | R | |
| 6 | "Ready to experience frictionless security?" Book a demo -> `/get-started` | ctaBand soft blue | R | #CEDFFC |

#### /support (none; dark). Support route: external help centre links; no on-page form
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: H1 "ROLLER SUPPORT", H2 "We're here for you 24/7", Contact Support, Call Now, image | two-column | R | |
| 2 | 3 stats (99.99%, 95%, 60 seconds) | statsRow | R | #EBF2FE |
| 3 | "How to contact ROLLER support": 3 image tabs (request, phone, self-service) | featureSlider | X (CX-08) | #011840 |
| 4 | "We've got your back, always": quote with logo, image, Contact Support | two-column with quote | R | |
| 5 | "Built for reliability and security": 4 items + badges image | benefitList | R | #F5F8FF |
| 6 | "ROLLER Support FAQ", 7 questions | faq | R | #F5F8FF |
| 7 | "Get more from your venue management system", Get a demo | ctaBand | R | #CEDFFC |

#### /professional-services (none; dark)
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

#### /demo (`page`, empty; dark)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: H1 "It's showtime", text, illustration, 6/6 | two-column | R | #033180 |
| 2 | 8 video cards (hidden on live) | not built (D-05) | - | |
| 3 | Consensus demo iframe (`play.goconsensus.com/s6aa88137`) | embed: `channelEmbedBlock` (CN-04) unless an existing block can hold it | N (verify) | |

#### /pricing (none; dark). Buttons go to `/get-started`; no on-page form
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1-2 | Eyebrow-style H1 "PRICING", H2 "Invest in your business", text, Get started | one-column, centred | R | |
| 3 | Logo strip "3,800+" | logoCarousel | R (check heading text) | |
| 4 | Currency select, 4 plan cards (Lite, Pro popular, Premium, Enterprise), "Compare plan features" table | pricingPlansBlock | N (CN-03) | |
| 5 | 4 stats (1.5x, 50%, 27%, -40%) | statsRow | R | #EBF2FE |
| 6 | "Trusted partner" 5-quote carousel | testimonialCarouselReference loop | R (match global content; not verified) | fade #F5F8FF to #EBF2FE |
| 7 | FAQ, 6 questions | faq | R | |
| 8 | "Run your business from a single platform", Get a demo | ctaBand | R | #CEDFFC |

#### /partner-program (none; dark)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: H1 "PARTNER WITH US", H2 "Let's grow together" | one-column navyGradient | R | gradient |
| 2 | 2 image cards (Integration, Service), "Become a partner" + "View directory" | cardGrid | X (CX-09) | |
| 3 | "Why we're better together", 3 image cards | cardsCarousel | R (verify link optional) | |
| 4 | Partner quote with logo | two-column quote | R | |
| 5 | "Explore the ROLLER partnerships community", 2 items with links | cardGrid plain | R | fade white to #F5F8FF |

#### /guest-experience (none; dark)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: eyebrow, H1 "The guest experience is everything!" | one-column | X (CX-02) | #011840 |
| 2 | "Delight your guests at every interaction" | one-column | X (CX-02) | #EBF2FE |
| 3 | "The flywheel effect", wheel image | two-column | R | |
| 4 | GX show promo, image, "Watch the show" | two-column | X (CX-05) | #603FF5 |
| 5 | Industry picker, 19 icons and dropdown | featureIndustrySelector | X (CX-12) | #033180 |

#### /venue-management-software (none; dark)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: eyebrow, H1, text, Request a demo, dashboard image | two-column | R | |
| 2 | Logo strip | logoCarousel | R | |
| 3 | 6 stacked rows with logo/stat images and buttons | two-column rows (split by background if needed) | R | `Feature stack section background.png` |
| 4 | Industry picker | featureIndustrySelector | X (CX-12) | #033180 + polygon image |
| 5 | "Supporting your business" stats | globalStats | R | #EBF2FE |
| 6 | FAQ, 7 questions | faq | R | #EBF2FE |
| 7 | "Ready to find out more...", Get a demo | ctaBand | R | #CEDFFC |

#### /centeredge-software-alternative (none; dark)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: H1 "ROLLER vs CenterEdge", Get started, View mystery shopper report, image | two-column | R | |
| 2 | Logo strip | logoCarousel | R | |
| 3 | Elevate story: quote, 6 review badges, photo, Read the story | two-column with quote and badges | R | #F5F8FF |
| 4 | 4 stacked rows with images and links | two-column rows | R | #CEDFFD (verify option) |
| 5 | "free of hardware constraints": 4 items with links + image | benefitList | R | #F5F8FF |
| 6 | "Transform data into decisions" row | two-column | R | #EBF2FE |
| 7 | "We make the switch stress-free", Talk to us | ctaBand | R | #CEDFFC |

#### /product-launch (none; light header)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: H1 "Product Launch", text | one-column | R | aurora gradient |
| 2-4 | Releases Nov 2026, May 2026, Nov 2025: desktop and mobile image, H2, text, icon list, "Explore ... Launch" | releaseBlock, or two-column | N (CN-05) or X (CX-07) | aurora |

#### /the-guest-experience-show (none; no header/footer; canonical has slash)
| # | Live section | Component | Verdict |
|---|---|---|---|
| 1 | Full-page Wistia channel (2l49v3p0cj), no H1 | channelEmbedBlock | N (CN-04, D-06) |

#### /waiver-error (none; dark; noindex)
| # | Live section | Component | Verdict |
|---|---|---|---|
| 1 | "Uh-oh, something's not right!" and text (H2, no H1) | one-column | R |

### Group B: legal and policy

Twelve pages share one template: global header and announcement, centred H1 (`standaloneOneColumnBlock`, reuse), one rich-text body (`legalTextBlock`, new), global footer. Indexable except as noted, self-canonical, no forms, iframes or body images, no anchors or contents list. HubSpot uses two template names with the same structure (visual equality not verified). Per-page H1, date line and rich-text needs are in section 2. `/master-terms` differs:

| Order | Live section | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | H1 "ROLLER Master Terms of Service" | `standaloneOneColumnBlock` | Reuse | as live (not verified) |
| 2 | Left column (3 of 12): "Legal Information" (H4) with links to RPP Terms, DPA, Subprocessors, Security, Privacy, Job Applicant Privacy, Sample Privacy, Salesforce Terms; sticky; hidden under 768px | `legalTextBlock` sidebar | New | white (not verified) |
| 3 | Right column (9 of 12): date, intro, numbered clauses, 1 table | `legalTextBlock` | New | white (not verified) |

`/cross-site-tracking`:

| Order | Live section | Component | Verdict |
|---|---|---|---|
| 1 | No visible content; tag manager snippet; noindex,nofollow; title "test cross site script" | `page` with no sections, header and footer off (CX-16) | Extend |

### Group C: reports, ebooks, gated pages

Backgrounds: white = no background rule found.

#### C-T1 ebook split (11 pages)

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 left | Eyebrow as H1, H2, intro, optional bullet list, closing line, cover image | CN-02 | New | #CEDFFD from 768px |
| 1 right | HubSpot form | CN-02 | New | white |

| Page (`/`) | H1 eyebrow | H2 | Bullets | Cover alt |
|---|---|---|---|---|
| 2025-roller-skating-trends-report | ROLLER SKATING TRENDS REPORT | Discover what drives skaters to roll into a rink | 6 | Find out what skating rink guests really think |
| 2025-water-park-trends-report | WATER PARK TRENDS REPORT | Discover what drives families and thrill-seekers to splash into your park | 5 | 2025 Water park report |
| 2026-bowling-trends | BOWLING TRENDS REPORT | Insights from bowlers that'll turn your growth strategy into a strike. | 6 (two intro paragraphs) | 2026 bowling trends report |
| analytics-ebook | ANALYTICS E-BOOK | The operator's guide to venue management analytics | 4 | filename used as alt |
| expanding-your-business-playbook | Expansion playbook | Is it time to expand? An operator's playbook for growing your business | 4 | filename used as alt |
| membership-ebook | MEMBERSHIP E-BOOK | Your guide to creating a successful membership program | 0 | How to build a successful membership program |
| mystery-shopper-report | MYSTERY SHOPPER REPORT | What guests really think about the booking experience | 0 | filename used as alt |
| opening-your-first-attraction-playbook | Entrepreneur guide | Your ultimate roadmap to opening a thriving attractions venue | 0 | filename used as alt |
| party-parent-report | PARTY PARENT CONSUMER REPORT | Discover what parents want from parties | 5 (bold lead + detail) | Party parent report |
| school-vacation-optimization-guide | School vacation guide | How to turn school breaks into a growth opportunity | 4 | filename used as alt |
| venue-launch-checklist | none | Your step-by-step checklist for a successful venue opening | 0 | Venue Launch Checklist |

#### C-T2 `/guest-experience-playbook` and `/gx-show-ebook`

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | Eyebrow H1 + H2 | CN-02 heading | New | white |
| 2 | Image, text (list on the playbook only), form right | CN-02 plain | New | white |

| Page | Eyebrow | H2 | Image | List |
|---|---|---|---|---|
| guest-experience-playbook | GXS Playbook | How to collect and action guest feedback to drive growth | ipads.webp | 5 items |
| gx-show-ebook | The Guest Experience Show | Grow your business by focusing on the guest experience | show50-1.webp | none |

#### C-T3 `/chatgpt-ebook`

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | Eyebrow H1 "The attraction operator's guide to ChatGPT", H2, 2 paragraphs, "Download the eBook now" (opens form dialog), devices image | `standaloneOneColumnBlock` | Extend CX-01 | image `GPT BG-2.png`, contain, from 768px |
| 2 | Three empty sections (one has a white to #F6F9FF gradient) | none | Drop | gradient |

#### C-T4 `/2025-benchmark-report`

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | "DATA, TRENDS, AND STRATEGIES" (H1), H2 report name, text, "Get your copy", bg image.png | one column + CX-03 | Extend | gradient #011840 to #033180 |
| 2 | "What you'll learn", 4 bold-lead bullets, "Access the insights", image | two column | Reuse | #011840 |
| 3 | "Are you making the most of your bookings?" + 1x / 3x graphic | two column | Reuse (image) | white |
| 4 | Figures (members visit x more; % venues with memberships; data values 261 and 51, units not verified) + "Are your guests returning frequently?" | two column | Reuse (image) | white, `ir-bg-2.png` graphic |
| 5 | "Are you offering convenient ways to book?" + after-5pm and mobile figures (values 43 and 83, not verified) | two column | Reuse (image) | white |
| 6 | Mockup, "Unlock insights and actionable advice", form | one column | Extend CX-01, CX-03 | #F5F8FF |
| 7 | Modules mockup image | one column | Extend CX-04 | #F5F8FF |

#### C-T4 `/2026-industry-benchmark-report-pre-register` (differences)

Sections 1, 2, 6, 7 only (no rows 3-5). H1 is the report name (eyebrow above); intro "nearly here"; buttons "Request your copy"; 5 bullets in row 2; #F5F8FF on form and image rows. Two shared template partials follow (empty).

#### C-T4 `/2025-pulse-report`

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | Eyebrow, H2 "Uncover guest insights: ROLLER's 2025 Pulse Report", text, "Get your copy", centred | one column | Reuse + CX-03 | image `hw.png`, cover |
| 2 | "What you'll learn", 7 bullets, "Unlock the insights now", image | two column | Reuse | #011840 |
| 3 | "Experiences are more important than ever" + image | two column | Reuse | white |
| 4 | Image + "Your unique selling point connects to perceptions of value" | two column | Reuse | white |
| 5 | "Online conveniences are the way to go" + image | two column | Reuse | white |
| 6 | Image + "Conscious choices influence spending" | two column | Reuse | white |
| 7 | Image `find-what-guests-think.png` | one column | Extend CX-04 | white |
| 8 | "Unlock the full range of insights" intro | one column | Reuse | white |
| 9 | Form (merge with 8) | one column | Extend CX-01, CX-03 | white |

#### C-T5 `/2026-benchmark-report`

Desktop and mobile copies are merged below.

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | Centred hero: eyebrow, H1, 2 paragraphs, "Get your copy" | one column + CX-03 | Extend | CSS gradients with a theme image (class `s-customer-stories`); exact look not verified |
| 2 | "What you'll learn", 4 bold-lead bullets, "Access the insights", `insights.png` | two column | Reuse | white |
| 3 | divider | `divider` | Reuse | white |
| 4 | 45% / 33% figures + "Are you making the most of your bookings?" | two column | Extend CX-06 | white |
| 5 | divider; "Memberships are a community builder" + 4.9x / 1.3x | two column | Extend CX-06 | white |
| 6 | divider; 3.3x F&B vs POS graphic + "Get more bite from your F&B" | two column | Extend CX-06 (graphic as image) | white |
| 7 | divider; "Take benchmarking beyond the report with ROLLER iQ", button, `roller-iq.png` | two column | Reuse | white |
| 8 | divider; "Watch the insights in a special webinar with IAAPA", Zoom button, IAAPA logo (9/3) | two column | Reuse | white |
| 9 | divider; "Unlock industry intelligence...", form | one column | Extend CX-01, CX-03 | white |
| 10 | divider; `re-dt.webp` / `mobile-new.png` band | one column | Extend CX-04 | white |

Figure colours are white text in markup, so sections 4-6 are probably dark; no section background rule was found. **Not verified: check visually before building.**

#### C-T6 `/2026-pulse-report`

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | Hero: eyebrow, H1, intro, "Get Your Copy" | one column + CX-03 | Extend | #011840 |
| 2 | "What you'll learn", 5 bullets + "And much more!", button, image (mobile copy has a different eyebrow) | two column | Reuse | #011840 |
| 3 | Image + "Guests are already comfortable booking with AI" | two column | Reuse | white |
| 4 | "Don't let missed calls cost you bookings" + image | two column | Reuse | white |
| 5 | Image + "Give your regulars a reason to commit" | two column | Reuse | white |
| 6 | "...a loyalty program tips the balance" + image | two column | Reuse | white |
| 7 | `Pulse report 2026 flat` desktop/mobile band | one column | Extend CX-04 | white |
| 8 | "Unlock the full range of insights", form | one column | Extend CX-01, CX-03 | #0960F6 |

#### C-T7 `/2027-benchmark-report`

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | "YOUR GROWTH PLAYBOOK", H1, intro, "Get your free copy", 7 card images (motion not verified) | CN-06 | New | #011840 |
| 2 | "Insights built for operators", centred | one column | Reuse | white |
| 3 | Form | one column (merge with 2) | Extend CX-01, CX-03 | white |
| 4 | divider | `divider` | Reuse | white |
| 5 | "What you'll learn", 3 icon items, "Download the report", image (blue solid style) | `benefitListBlock` | Extend CX-14 | blue component style; exact value not verified |

#### C-T8 `/loyalty-matters`

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | H1 "Turn one-time visitors into repeat guests", intro, two short subsections with link to the 2026 Pulse PDF, Calendly picker right | `bookingFormBlock` | Extend CX-13 | white |
| 2 | "Trusted by over 3,800+ venues worldwide", Urban Planet quote, logo wall | `trustedByBlock` | Reuse | #F5F8FF |
| 3 | 4 stats: 1.5x larger basket, 50% less admin time, 27% higher guest experience, -40% admin labour | `statsRowBlock` | Reuse | #EBF2FE |
| 4 | Testimonial carousel, 5 quotes linking to case studies | `testimonialCarouselReference` | Reuse (needs a global set; match not verified) | gradient #F5F8FF to #EBF2FE |
| 5 | FAQ, 4 questions | `faqBlock` | Reuse | #F5F8FF |
| 6 | "Run your business all from one platform", button | `ctaBandBlock` | Reuse | #CEDFFC |

### Groups D and E: year in review, events, webinars

Background: "-" means no background in inline CSS (white assumed; template stylesheet not checked). Grey = #F5F8FF, navy = #011840.

#### /2023-rollup (YR-A)

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | Hero key-visual image | one-column image | extend CX-04 | hero header image |
| 2 | H1 "You led the conversation...", text, 15 monthly features | one-column + CN-07 | new | blue-to-orange gradient |
| 3 | "You grew your business..." + numbers image | one-column image | reuse or CX-04 | grey |
| 4 | "Our global team..." + image | one-column image | reuse or CX-04 | grey |
| 5 | "The ROLLER community...", 4 stats (Elevate $2m etc.), 5 quotes | one-column + statsRow + testimonial | extend CX-15 | grey |
| 6 | Awards text + 2 badge images | two-column | reuse | Award_Section image |
| 7 | "2023: The Year of ChatGPT", button to /chatgpt-ebook | one-column | reuse | #CEDFFC (check option) |

#### /2024-rollup (YR-A)

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1-2 | Hero image, desktop and mobile variants, confetti | one-column image | extend CX-04 + CX-17 | - |
| 3 | "Thank you..." + Wistia video (fw30aqal7w, modal) | two-column video | reuse | - |
| 4 | H1 "Features we launched this year" + 16 features | one-column + CN-07 | new | blue-to-orange |
| 5 | "2024 by the numbers" + one tall stats image | one-column image | reuse or CX-04 | grey |
| 6 | Team milestones + image | one-column image | reuse | grey |
| 7 | Customer heading, 4 stats, 5 quotes | statsRow + testimonial | extend CX-15 | grey |
| 8 | Awards + image | two-column | reuse | Award_Section image |
| 9 | BigQuery partnership, image (desktop/mobile), Learn more | two-column | reuse (mobileImage exists) | - |
| 10-11 | Benchmark promo, mobile and desktop copies | one-column (one section) | reuse | grey / "Benchmark report BG" image |
| 12 | "An eventful year" + 10 photos | one-column + CN-08 | new | white |

#### /2025-roll-up-year-in-review (YR-B)

Live has 29 row sections; spacers/dividers omitted. Rows 17-18, 20-21, 26-27 are desktop/mobile copies: build once.

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 2 | H1 "Features we launched this year", link to What's new | one-column | reuse | - |
| 3 | 18 monthly features | CN-07 | new | - |
| 4 | "2025 by the numbers" intro | one-column | reuse | - |
| 5, 9 | Confetti | CX-17 | extension | - |
| 6-7 | 7 stat cards as images (desktop set, mobile set) | cardGrid | extend CX-09 | - |
| 10-11 | Team milestones + 3 image cards | one-column + cardGrid | extend CX-09 | - |
| 13-14 | Customer heading + 4 stats (Land of Illusion, Playgrounds Cafe, Activeon, Whitmore) | one-column + statsRow | extend CX-15 | - |
| 15 | 5 quotes | testimonial | reuse | - |
| 17-18 | Awards text + image | two-column | reuse | navy |
| 20-21 | ROLLER iQ, Learn more to /features/ai-assistant | two-column | reuse | navy |
| 24 | 2026 Benchmark promo to /2026-benchmark-report | two-column | reuse | navy |
| 26-27 | "An eventful year" text + image | two-column | reuse | navy |
| 28 | 9 photos | CN-08 | new | navy |

#### EV-A: /iaapa-expo-orlando-2026

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | 6-photo strip | CN-08 | new | navy |
| 2 | H1 "ROLLER at IAAPA Expo 2026" | one-column | reuse | navy |
| 3 | Intro, dates, venue, booth W2201, "Book your demo onsite" (jumps to 7) | one-column | reuse | navy |
| 4 | "Come meet our partners": 5 logo cards with text and links | cardsCarousel | extend CX-10 | - |
| 5 | Agenda "Schedule Highlights", 4 days accordion, "Reserve My Seat" | CN-09 | new | - |
| 6 | "Customer highlight" 4 quotes | testimonial | extend CX-11 | white |
| 7 | H2 "Reserve your spot..." | one-column | extend CX-03 | #0960F6 |
| 8 | HubSpot form 20a46e0f, inline thank-you | one-column form (merge with 7) | reuse + CX-02 | #0960F6 |

#### EV-A differences

| Page | Differences from Orlando |
|---|---|
| /iaapa-europe-2026 | H1 "ROLLER at IAAPA Expo Europe 2026"; dates 21-24 Sep, Exel London, booth S#3103; section 4 is "MEET ROLLER'S PARTNERS AT THE EVENT" 15-logo set (`logoCarousel`), navy; agenda 4 days; own 4 quotes |
| /2026-wwa | H1 "ROLLER at WWA 2026"; 7-8 Oct, Paris Resort Las Vegas, booth #218; 6-logo partner set, navy; agenda 2 days; own 4 quotes |

#### /iaapaexpo2025 (EV-B)

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | H1 "Meet your future platform...", text, "Book your demo" to /get-started/, image | two-column hero | reuse | #033180 |
| 2 | "IAAPA Expo Key Events", booth #3047, 4-day slider | CN-09 slider variant | new | grey |
| 3-4 | "Modern tech..." + second demo button | one-column | reuse | - |
| 5 | 2026 Benchmark announcement | one-column | reuse | #EBF2FE |
| 6 | "About IAAPA Expo" + logo | one-column image | reuse | - |
| 7 | Testimonial carousel, 3 quotes | testimonial | reuse | #EBF2FE to grey gradient |

#### WB-A: /2025-pulse-report-webinar-registration

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | H1, intro, "Watch the webinar" jumps to form | one-column | extend CX-03 | navy |
| 2 | Moderator (1) and Operators (3) with photos | CN-10 | new | navy |
| 3 | HubSpot form 700cbf19 | one-column form | reuse | navy |

**/party-parent-webinar differences:** other H1 and copy; 1 moderator + 2 operators; form d2bbf276; redirect `/party-parent`.

#### WB-B: /business-growth-webinar

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | H1 "Scaling Success...", text, "Watch now" popup (form 93275b7f), image | two-column | extend CX-01 | #033180 to #000B1E |
| 2 | "Your hosts": 2 people, second "Watch now" | CN-10 + button | new + CX-01 | grey to #EBF2FE |

**/self-service-experiences-webinar differences:** one section only, no hosts; H1 is "WATCH THE WEBINAR" with H2 "Self-service guest experiences" (keep visual, decide semantics); popup form 4778c44a; redirect `/self-service-webinar`; no inline background.

#### /from-airport-bowl-to-mega-city-webinar (WB-C)

| # | Content | Component | Verdict | Background |
|---|---|---|---|---|
| 1 | H2 headline, 3 paragraphs, lockup logo, "Watch the webinar": popup form 7e77c6c9, Wistia exx4m2hvh4 modal | CX-01 | extend | navy |
| 2 | "Your speakers": 4 people | CN-10 | new | navy (same section) |

### Group C and E forms and embeds

Group C. Portal 3375779, region na1. Every page also embeds the newsletter form `efa7bd0a-929a-4ea4-8480-1c6f77843cf2` (site footer; not counted). Field lists are rendered by HubSpot's script: not verified. PDF paths are under `https://3375779.fs1.hubspotusercontent-na1.net/hubfs/3375779/` unless a full URL is shown.

| Page | Form ID | After submit |
|---|---|---|
| `/2025-benchmark-report` | `2051941f-0411-4b31-a088-87377ae46bf0` | redirect `eBook/ROLLER Industry Benchmark Report 2025.pdf` |
| `/2025-pulse-report` | `9c450f61-4ae6-4290-b9bc-fe69f4833239` | redirect `eBook/ROLLER Pulse Report 2025.pdf` |
| `/2025-roller-skating-trends-report` | `ca21fd8b-7a08-49c4-8b90-ef1f11dc1d75` | redirect `eBook/2025 Roller Skating Consumer Trends.pdf` |
| `/2025-water-park-trends-report` | `28a500f2-3d72-45f2-9b6d-10d3f87270b4` | redirect `eBook/2025 Water Park Consumer Trends.pdf` |
| `/2026-benchmark-report` | `5cbf1aa8-f1de-4df8-8695-20efc5de8a6f` | redirect `eBook/ROLLER_2026 Attractions Industry Benchmark Report.pdf` |
| `/2026-bowling-trends` | `b20c7fde-0d9a-4280-95e9-3fe07b43c036` | redirect `eBook/2026 Bowling Trends Report.pdf` |
| `/2026-industry-benchmark-report-pre-register` | `6f4f74a8-5978-4bf5-8e6c-13f10844cd57` | redirect to the **2025** benchmark PDF |
| `/2026-pulse-report` | `f5404897-7beb-420e-a376-70e70a462c23` | redirect `Marketing/ROLLER Pulse Report 2026.pdf` |
| `/2027-benchmark-report` | `4115a5ea-9c27-4f3b-9d12-23399b3a2094` | redirect `https://www.roller.software/hubfs/Attractions Industry Benchmark Report 2027.pdf` |
| `/analytics-ebook` | `066f2fff-c86e-4714-ba4a-6e68ee1e84b0` | redirect `eBook/ROLLER_Operators Guide to Venue Management Analytics.pdf` |
| `/chatgpt-ebook` | `78c04260-9fd0-44a6-b637-509dbfa82bc4` | inline thank-you text with link to `eBook/ChatGPT eBook-compressed.pdf` |
| `/expanding-your-business-playbook` | `12076001-c57f-422d-946b-f1c31ae825e0` | redirect `eBook/ROLLER_Expansion guide_Is it time to expand?.pdf` |
| `/guest-experience-playbook` | `7b17abe9-b7fd-4801-a8f5-b89f24c6aa5c` | redirect to the **Analytics guide** PDF |
| `/gx-show-ebook` | `ae7b5552-c0d4-436c-886a-d5304df5100d` | redirect to the **Analytics guide** PDF |
| `/loyalty-matters` | `none (Calendly only)` | Calendly inline booking |
| `/membership-ebook` | `a8a3d5e4-f7a7-4b8f-a107-1d7490013bd5` | redirect `eBook/Membership Program Guide 2025.pdf` |
| `/mystery-shopper-report` | `b7ecbc08-e849-4747-b378-fcab4ff449d0` | redirect `eBook/ROLLER_Mystery shopper report.pdf` |
| `/opening-your-first-attraction-playbook` | `0d57dd22-84f2-4496-b66e-0dc93bf59442` | redirect `eBook/ROLLER_An entrepreneurs guide to opening an attractions business.pdf` |
| `/party-parent-report` | `b71c75b1-1df3-4e44-be20-2ab671290978` | redirect `eBook/2025 ROLLER Party parent consumer report.pdf` |
| `/school-vacation-optimization-guide` | `faee02b8-dbc3-493d-b042-e85ee5a7a02f` | redirect `eBook/ROLLER_Navigating school breaks.pdf` |
| `/venue-launch-checklist` | `70a64b65-2b35-4448-a94c-b8f59890ee66` | redirect `Venue Launch Checklist _ One-pager.pdf` |

Group E forms (fields not verified): `20a46e0f` (3 events), `700cbf19` (pulse webinar), `d2bbf276` (party parent), `93275b7f` (business growth), `4778c44a` (self-service), `7e77c6c9` (airport). IDs are shortened in the source; take the full ID from live at build time. Wistia: 2024 roll-up `fw30aqal7w`, airport `exx4m2hvh4`.

## Open questions

D-01 to D-26 (section 11) and the designer items (10b).

## Assumptions and not verified

- Nothing was rendered: layout, spacing, hover, animation, carousels, phone layouts and some backgrounds are read from markup and CSS.
- Sanity drafts were not read. Draft states for `/`, `/get-started`, `/industries` come from project notes and repo documents.
- HubSpot form fields and HubSpot-side submit settings were not read; no form was submitted. PDFs and case-study links were not fetched.
- Redirect rows other than `/pro-service-request` come from the crawl CSV.
- Coverage of existing block options (CX-02, CX-12, list and link support in one-column, optional card links) is from the inventory, not tested.
- Legal nesting depth and the number of nested privacy tables were not measured; word counts are from the CSV.
- The two `/events/*` pages were not fetched.
- The grouping into "company pages" follows the task definition: all single-segment URLs except blog.
