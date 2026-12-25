# Others

Root addresses that sit outside the page sections, and the clean-up of empty documents.

## Pages with their own place (5)

| URL | Status | Left to do |
|---|---|---|
| `/` | Partly done: `homepage` published with 6 legacy sections; the rebuild is in drafts per project notes (not verified) | Check, then publish Review Badges, Global Stats and homepage, in that order |
| `/get-started` | Partly done: published with 6 legacy sections; block code committed | Check draft, QA batch B8, fix the form ID (below), publish |
| `/industries` | Partly done: published with 7 new blocks; the later index rebuild is in drafts per project notes | Check drafts, publish |
| `/features` | Published | SEO copy |
| `/blog` | Deferred | |

**Get Started form ID.** The published document `hubspotForm-get-started-demo` holds `ff528f56-d1a6-44a9-b8a6-eb85cf1b6b1d` (queried 2026-12-24, portal 3375779, last updated 2026-01-02). `get-started-page.md` records the live `/get-started` form as `20a46e0f-ec52-4e8d-ad13-a1c6bae4c8f0` (fetched 2026-12-11), and you chose that one (its Q1). So the published document does not hold the chosen ID. The same `20a46e0f` form was found today on the three 2026 event pages. Not verified: the draft value, and today's live `/get-started`.

## Redirects and 404 (18)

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

## Empty Sanity documents, deleted (7)

Deleted on 2026-12-25 with your go-ahead. They had no sections, no drafts and nothing linking to them. Backup and restore steps: `~/Documents/Frontend/sanity-backups/2026-12-25-empty-pages/`.

- General Pages: `all-modules`, `business-solutions`, `buyers-guide-ebook`, `customer-referral`, `events`
- Landing Pages: `2025-benchmark-report-webinar`, `2025-pulse-report-webinar`
