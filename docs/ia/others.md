# Others

Live addresses that sit outside the page sections. Checked on 2026-12-25 against the live site, its sitemap, the crawl and Sanity.

| Group | Pages | Build needed |
|---|---|---|
| Pages with their own place | 4 | No, all built |
| Pages for the General Pages section | 4 | No, all built |
| Redirects | 37 | No, never |
| Old blog listings | 4 | No, disregarded for now |
| Built from the set-aside list | 6 | Built; code not deployed |

## Pages with their own place (4)

All four are published on the new blocks, with no legacy sections, no waiting drafts, and load on the new site.

| URL | Status | Published | Sections |
|---|---|---|---|
| `/` | Built | 2026-12-25 | 10 |
| `/get-started` | Built, with the live form (`20a46e0f`) | 2026-12-25 | 6 |
| `/industries` | Built | 2026-12-24 | 7 |
| `/features` | Built | 2026-12-17 | 8 |

## Pages for the General Pages section (4)

All four are built and published in the **General Pages** section in Sanity (`page`), with the same text, links and search titles as live.

| URL | Crawl ID | Status | Published | Sections |
|---|---|---|---|---|
| `/professional-services/implementation` | URL-1239 | Built | 2026-12-25 | 3 |
| `/professional-services/training-and-technical` | URL-1240 | Built | 2026-12-25 | 4 |
| `/products/rfid` | URL-1235 | Built | 2026-12-25 | 5 |
| `/resources/featured` | URL-1244 | Built, with the live form | 2026-12-25 | 5 |

## Redirects (37)

None of these pages will be built. All 37 are in `astro-app/vercel.json` as permanent (301) redirects, with and without a trailing slash. They start working at the next deploy.

| Crawl ID | From | To |
|---|---|---|
| URL-0962 | `/circustrix` | `/` |
| URL-0981 | `/contact-us` | `https://mysupport.roller.software/` |
| URL-0983 | `/customer-stories` | `/blog/tag/customer-stories` |
| URL-1006 | `/features/discount-codes` | `/features/pricing-strategy` |
| URL-1009 | `/features/guest-experience-score` | `/features/guest-feedback-software` |
| URL-1012 | `/features/hq-add-on` | `/features/multi-venue-management` |
| URL-1024 | `/features/pos-system` | `/features/pos` |
| URL-1030 | `/feautures/hq-add-on` | `/features/multi-venue-management` |
| URL-1035 | `/get-started-2023` | `/get-started` |
| URL-1036 | `/get-started-ab` | `/get-started` |
| URL-1039 | `/gx-score` | `/features/guest-feedback-software` |
| URL-1041 | `/hq-accounts` | `/features/multi-venue-management` |
| URL-1048 | `/industries/amusement-parks-software` | `/industries/amusement-and-theme-parks-software` |
| URL-1061 | `/industries/mini-golf%20` | `/industries/mini-golf` |
| URL-1064 | `/industries/playcenter-software` | `/industries/playground-software` |
| URL-1069 | `/industries/trampoline-parks` | `/industries/trampoline-parks-software` |
| URL-1075 | `/industries/wake-parks-management-software` | `/industries/wake-and-aqua-parks-management-software` |
| URL-1080 | `/integration-partners` | `https://www.roller.software/partners` |
| URL-1142 | `/old/products/pos` | `/features/pos` |
| URL-1143 | `/online-ticketing-and-bookings` | `/features/online-ticket-system` |
| URL-1214 | `/partners/redeam` | `/features/channel-management` |
| URL-1221 | `/paymenttos` | `/rpp-terms` |
| URL-1225 | `/pro-service-request` | `/professional-services` |
| URL-1230 | `/products/blog/boost-your-brand-with-template-studio` | `/blog/boost-your-brand-with-template-studio` |
| URL-1231 | `/products/blog/july-2022-product-updates` | `/blog/july-2022-product-updates` |
| URL-1232 | `/products/crm` | `/features/crm-experience` |
| URL-1233 | `/products/giftcard` | `/features/giftcard` |
| URL-1234 | `/products/pos` | `/features/pos` |
| URL-1236 | `/products/ticketing` | `/features/online-ticket-system` |
| URL-1237 | `/products/waivers` | `/features/digital-waiver-software` |
| URL-1241 | `/request-a-demo` | `/get-started` |
| URL-1242 | `/request-a-demo-roller` | `/get-started` |
| URL-1243 | `/reseller-terms-and-conditions` | `/roller-reseller-terms-of-use` |
| URL-1246 | `/roller-payments` | `/features/payment-processing-software` |
| URL-1256 | `/sub-processors` | `https://trust.roller.software/subprocessors` |
| URL-1258 | `/terms-of-service` | `/master-terms` |
| URL-1262 | `/visitation-management-platform` | `/` |

Three targets differ from live on purpose:

- **`/contact-us`** goes to the support site's home page, because the live target returns a 404.
- **`/customer-stories`** goes to `/blog/tag/customer-stories`.
- **`/integration-partners`** uses the full live address, so it reaches the partner directory on PartnerPage.

To check after the deploy:

- **`/pro-service-request`** goes to `/professional-services`, built on 2026-12-26.
- **`/industries/mini-golf%20`** has a space at the end of the address, so it needs a test on the deployed site.

## Built from the set-aside list (2026-12-26)

| URL | Where it sits in Sanity |
|---|---|
| `/fr/commencer` | French |
| `/fr/webinar-bowling-first-nikito-multi-activites` | French |
| `/customer-stories/rockstar-climbing-increases-online-sales-by-over-25-after-switching-to-roller` | Customer Stories, Stories from the Blog |
| `/customer-stories/rolling-on-over-to-jump-giants` | Customer Stories, Stories from the Blog |
| `/blog/industries/roller-skating-rinks` | Resources, Guide Pages |
| `/blog/industries/trampoline-parks` | Resources, Guide Pages |

The content is published; the code is on `feat/french-guides-stories` and not deployed. The other listings below stay disregarded, `/circustrix/blog` included. Localisation is still undecided.

## Old blog listings, disregarded for now (4)

A 404 on the new site is fine for these.

| URL | Why |
|---|---|
| `/circustrix/blog` | Empty blog listing |
| `/customer-stories/author/roller-software` | Blog listing |
| `/customer-stories/tag/customer-stories` | Blog listing |
| `/customer-stories/tag/trampoline-parks` | Blog listing |

## Empty Sanity documents, deleted (7)

Deleted on 2026-12-25 with your go-ahead. They had no sections, no drafts and nothing linking to them. Backup and restore steps: `~/Documents/Frontend/sanity-backups/2026-12-25-empty-pages/`.

- General Pages: `all-modules`, `business-solutions`, `buyers-guide-ebook`, `customer-referral`, `events`
- Landing Pages: `2025-benchmark-report-webinar`, `2025-pulse-report-webinar`
