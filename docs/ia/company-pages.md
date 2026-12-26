# Company pages

The five items in the **Company** section.

| Page | Live URL | Crawl ID | In Sanity today | Batch |
|---|---|---|---|---|
| About Us | [/about-us](https://www.roller.software/about-us) | URL-0016 | Empty `page` document | CO-02 |
| Careers | [/people-and-culture/careers-jobs](https://www.roller.software/people-and-culture/careers-jobs) | | | |
| Our Values | [/about-us/values](https://www.roller.software/about-us/values) | | | |
| Security | [/security](https://www.roller.software/security) | URL-1251 | None | CO-02 |
| Modern Slavery Statements | [PDF](https://www.roller.software/hubfs/PDFs/ROLLER%20Modern%20Slavery%20Statement%20FY2025.pdf) | | Footer link to a PDF | |

## How the pages are built

- **About Us and Security** use existing blocks. Their sections are mapped below.
- **Careers** has tabs and a jobs widget, at a two-part address that needs its own route. Its sections are still to be mapped.
- **Our Values** is at a two-part address that needs its own route. Its sections are still to be mapped.
- **Modern Slavery Statements** is a link in the footer.

## Live sections and blocks

R = reuse a block. "Bg" is the live background; blank means none found.

### /about-us (document: `page`, empty; dark header; indexable)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: H1 "Modern tech for the modern attraction.", text, inline video (ubp6pvkx11) right, 6/6 | two-column, Wistia media | R | #033180 |
| 2 | "Values" row, image, "Check out our values" -> `/about-us/values` | two-column | R | |
| 3 | "Careers: We're hiring!", button -> `/people-and-culture/careers-jobs` | two-column, image bg | R | image `pink map.png` |
| 4-5 | "Our People" intro, then wide team photo | one-column with image below | R | |

### /security (none; dark)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero "How we keep the ROLLER community secure" (H2 on live), image, 8/4 | two-column | R | |
| 2 | "Your data is locked up like a bank vault", image | two-column | R | |
| 3-4 | "Enterprise-level security" intro + 3 icon items | cardGrid plain, 3 columns | R | #F5F8FF |
| 5 | "Modern protection for modern venues", image | two-column | R | |
| 6 | "Ready to experience frictionless security?" Book a demo -> `/get-started` | ctaBand soft blue | R | #CEDFFC |

## Problems on the live pages

- **Security** has no H1; its hero headline is an H2.

## Staging status (2026-12-26)

`/about-us`, `/about-us/values` and `/people-and-culture/careers-jobs` are published in Sanity, but their code is on `feat/company-pages`, which is not pushed or on staging. It is awaiting review.
