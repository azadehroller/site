# Report pages

The twenty reports, ebooks, playbooks and guides from [company-pages.md](company-pages.md). They go to the **Reports** section in Sanity (`reportPage`). It has no pages yet, and all twenty are still to build.

Each page offers a PDF in return for a form.

## Short pages: text and cover on one side, form on the other (11)

Batch CO-09.

| Page | Crawl ID | In Sanity today | Form | After the form |
|---|---|---|---|---|
| [/2025-roller-skating-trends-report](https://www.roller.software/2025-roller-skating-trends-report) | URL-0008 | Empty, in Landing Pages | `ca21fd8b` | PDF |
| [/2025-water-park-trends-report](https://www.roller.software/2025-water-park-trends-report) | URL-0009 | Empty, in Landing Pages | `28a500f2` | PDF |
| [/2026-bowling-trends](https://www.roller.software/2026-bowling-trends) | URL-0011 | None | `b20c7fde` | PDF |
| [/analytics-ebook](https://www.roller.software/analytics-ebook) | URL-0019 | Empty, in General Pages | `066f2fff` | PDF |
| [/expanding-your-business-playbook](https://www.roller.software/expanding-your-business-playbook) | URL-0995 | Empty, in General Pages | `12076001` | PDF |
| [/membership-ebook](https://www.roller.software/membership-ebook) | URL-1140 | None | `a8a3d5e4` | PDF |
| [/mystery-shopper-report](https://www.roller.software/mystery-shopper-report) | URL-1141 | None | `b7ecbc08` | PDF |
| [/opening-your-first-attraction-playbook](https://www.roller.software/opening-your-first-attraction-playbook) | URL-1144 | None | `0d57dd22` | PDF |
| [/party-parent-report](https://www.roller.software/party-parent-report) | URL-1219 | None | `b71c75b1` | PDF |
| [/school-vacation-optimization-guide](https://www.roller.software/school-vacation-optimization-guide) | URL-1250 | None | `faee02b8` | PDF |
| [/venue-launch-checklist](https://www.roller.software/venue-launch-checklist) | URL-1260 | None | `70a64b65` | PDF |

## Short pages: heading on top, then image, text and form (2)

Batch CO-09.

| Page | Crawl ID | In Sanity today | Form | After the form |
|---|---|---|---|---|
| [/guest-experience-playbook](https://www.roller.software/guest-experience-playbook) | URL-1038 | None | `7b17abe9` | **Wrong PDF** (Analytics guide) |
| [/gx-show-ebook](https://www.roller.software/gx-show-ebook) | URL-1040 | None | `ae7b5552` | **Wrong PDF** (Analytics guide) |

## Longer pages (7)

| Page | Crawl ID | In Sanity today | Sections, in live order | Form | Batch |
|---|---|---|---|---|---|
| [/2025-benchmark-report](https://www.roller.software/2025-benchmark-report) | URL-0004 | Empty, in Landing Pages | Hero; what you'll learn; 3 findings with figures; form; mockup image | `2051941f` | CO-11 |
| [/2026-industry-benchmark-report-pre-register](https://www.roller.software/2026-industry-benchmark-report-pre-register) | URL-0012 | Empty, in Landing Pages | Hero; what you'll learn; form; mockup image | `6f4f74a8`, **wrong PDF** (2025 report) | CO-11 |
| [/2025-pulse-report](https://www.roller.software/2025-pulse-report) | URL-0005 | Empty, in Landing Pages | Hero; what you'll learn; 4 findings; image; form | `9c450f61` | CO-11 |
| [/2026-benchmark-report](https://www.roller.software/2026-benchmark-report) | URL-0010 | Empty, in Landing Pages | Hero; what you'll learn; 3 findings with figures; ROLLER iQ; IAAPA webinar; form; image | `5cbf1aa8` | CO-11 |
| [/2026-pulse-report](https://www.roller.software/2026-pulse-report) | URL-0013 | None | Hero; what you'll learn; 4 findings; image; form | `f5404897` | CO-11 |
| [/2027-benchmark-report](https://www.roller.software/2027-benchmark-report) | URL-0015 | None | Hero with 7 report cards; intro and form; what you'll learn | `4115a5ea` | CO-12b |
| [/chatgpt-ebook](https://www.roller.software/chatgpt-ebook) | URL-0961 | Empty, in General Pages | One hero; the button opens the form in a popup | `78c04260`, thank-you message with a PDF link | CO-12b |

Form IDs are shortened here. The full IDs, PDF addresses and block mapping are in [company-pages.md](company-pages.md) section 13.

## What has to be built first

- A site route, query and cache clearing for `reportPage`. Until then, pages in the Reports section do not show on the site.
- `gatedContentBlock` (CN-02) for the 13 short pages.
- What happens after a form: open a PDF, show a message, or open in a popup (CX-01).
- A button that jumps to the form (CX-03), an image-only band (CX-04), and two figures side by side (CX-06).
- The report card hero (CN-06) and a button in the benefit list (CX-14), for the 2027 report only.
- More blocks allowed in Reports. It now accepts only the Columns, two-column and Global Stats blocks and a divider.

## Problems on the live pages

- **Wrong PDFs (D-19):** three forms deliver the wrong file, marked above. Marketing needs to supply the right ones. This was read from the page code; no form was submitted.
- **2026 benchmark:** promotes a webinar on December 9, now past, and one phone button has no link.
- **Pre-register page:** still says the 2026 report is "nearly here". Confirm whether to keep it (D-18).
- **No H1:** `/2025-pulse-report` and `/venue-launch-checklist`.

## Before building

- The nine empty documents listed above use the same addresses. Remove each one, with a backup, when its report is built (D-26).
- The PDFs are hosted on HubSpot. The plan is to move them to Sanity (D-16).
