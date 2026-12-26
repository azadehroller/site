# Company pages

The five items in the **Company** section.

| Page | Live URL | Crawl ID | In Sanity today | Batch |
|---|---|---|---|---|
| About Us | [/about-us](https://www.roller.software/about-us) | URL-0016 | Published `page` | CO-02 |
| Careers | [/people-and-culture/careers-jobs](https://www.roller.software/people-and-culture/careers-jobs) | | Published `landingPage` | |
| Our Values | [/about-us/values](https://www.roller.software/about-us/values) | | Published `landingPage` | |
| Security | [/security](https://www.roller.software/security) | URL-1251 | Published `legalPage` | CO-02 |
| Modern Slavery Statements | [PDF](https://www.roller.software/hubfs/PDFs/ROLLER%20Modern%20Slavery%20Statement%20FY2025.pdf) | | Footer link to a PDF | |

## How the pages are built

- **About Us and Security** use existing blocks.
- **Careers** and **Our Values** are `landingPage` documents, which allow two-part addresses.
- **Careers** has five blocks of its own: Photo Strip, Letter, Content Tabs, Locations and Open Positions. Open Positions reads the jobs from the ROLLER job board on Greenhouse.
- **Modern Slavery Statements** is a link in the footer.

## Live sections and blocks

R = reuse a block, N = new block, E = existing block with a new option. "Bg" is the live background; blank means none found.

### /about-us (document: `page`; dark header; indexable)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero: H1 "Modern tech for the modern attraction.", text, inline video (ubp6pvkx11) right, 6/6 | two-column, Wistia media | R | #033180 |
| 2 | "Values" row, image, "Check out our values" -> `/about-us/values` | two-column | R | |
| 3 | "Careers: We're hiring!", button -> `/people-and-culture/careers-jobs` | two-column, image bg | R | image `pink map.png` |
| 4-5 | "Our People" intro, then wide team photo | one-column with image below | R | |

### /about-us/values (document: `landingPage`; dark header)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero "Join a values-driven community", two buttons | one-column | R | dark blue |
| 2 | Nine values, each with a sticker, lines between them | two-column, "Lines between the rows" | E | |
| 3 | "Help us shape the future of venue experiences" -> job board | ctaBand bright blue | R | bright blue |

### /people-and-culture/careers-jobs (document: `landingPage`; light header)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Moving row of team photos | photoStrip | N | |
| 2 | Hero "Roll with us" | one-column | R | |
| 3 | Handwritten letter from the CEO | letter | N | |
| 4 | "Our mission" and "Our values" tabs | contentTabs | N | |
| 5 | "Benefits that support you", 3 icon items | cardGrid plain, 3 columns | R | |
| 6 | "Where we work", three regions, map, awards | locations | N | dark blue |
| 7 | "Life at ROLLER", video | two-column, "Wide media column" | E | image, blue fading to white |
| 8 | "Open positions" with a tab per team | openPositions | N | |

### /security (document: `legalPage`; dark)
| # | Live section | Component | Verdict | Bg |
|---|---|---|---|---|
| 1 | Hero "How we keep the ROLLER community secure" (H2 on live), image, 8/4 | two-column | R | |
| 2 | "Your data is locked up like a bank vault", image | two-column | R | |
| 3-4 | "Enterprise-level security" intro + 3 icon items | cardGrid plain, 3 columns | R | #F5F8FF |
| 5 | "Modern protection for modern venues", image | two-column | R | |
| 6 | "Ready to experience frictionless security?" Book a demo -> `/get-started` | ctaBand soft blue | R | #CEDFFC |

## Problems on the live pages

All three are fixed in the rebuild.

- **Security** has no H1; its hero headline is an H2. In the rebuild the hero headline is the H1.
- **Careers** says "supports customers in 33 around the world"; the word "countries" is missing. The rebuild says "33 countries around the world".
- **Careers** shows Finance jobs in its Sales tab when Sales has no openings. In the rebuild a team without openings has no tab.
