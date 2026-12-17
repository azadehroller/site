# Get Started page: page-level IA plan (like-for-like)

- **Purpose:** list every section of the live Get Started page, say how each maps to blocks we already have, and give the design-engineer a batch plan to rebuild it in Sanity and Astro.
- **Inputs used:** live HTML of https://roller.software/get-started/ (fetched 2026-12-11, one request, plus the public HubSpot form definition the page itself loads), `docs/ia/crawl-inventory.md` (PT-02, DF-04, AN-14), `section-inventory.md`, `sanity-sections.md`, `page-types.md` (PT-02), `sanity-documents.md`, the current studio schemas and Astro code, `git log`.
- **Date:** 2026-12-11
- **Status:** Draft, awaiting approval
- **Rules applied:** like-for-like (same sections, order, copy, visuals; nothing added or removed). Standalone new blocks and globals preferred. Old blocks (`columnsBlock`, `trustedPartner`, `widgetStats`, old `logoSet`) not touched. Numbers are text. Block text not localised. Drafts only. `/fr/commencer` is out of scope.

## 1. Summary

The live page has **six sections** under a standard dark mega-menu header and the standard footer. It is not a "simple header" page. The page is a HubSpot CMS template (`tpl-get-started`) built from `heading-composition`, `quote`, `stats-set`, `testimonial-carousel`, `FAQs`, `button` and a `region-based-calenldy` module (verified from the module CSS links and markup).

1. Hero: H1 "ROLLER in 30 seconds", copy and three sales phone numbers on the left, a HubSpot form on the right. After the form is submitted, a Calendly scheduler appears in place of the form (region picked from the visitor's country).
2. "Trusted by over 3,500 venues worldwide": heading, one dark quote card, and a static customer logo wall image.
3. Four stats.
4. Testimonial carousel: 5 quote cards that link to case studies.
5. FAQ: 4 questions with FAQPage JSON-LD.
6. Closing CTA band: heading, text, "Get started now" button.

Mapping: **2 reuse, 1 extend, 3 new** (6 sections). New blocks: `bookingFormBlock`, `trustedByBlock`, `statsRowBlock`. Extension: `ctaBanner` gets a split layout.

Important findings:

- **The scheduler is not a hidden testimonial and logo wall.** Earlier notes (`sanity-sections.md` ADD-03, line 188) said `calendly-wrapper` holds a testimonial and a logo wall. Today's HTML shows it holds only an empty `calendly-inline-widget` that a script fills after form submit. The testimonial and logo wall are normal visible sections. The legacy-theme module list in DF-04 (hero, standard, items-list-a/b, 3-panels...) no longer matches this page either (section 8).
- **The booking logic is custom script in the HubSpot template**, not a module setting: region lookup uses Cloudflare `/cdn-cgi/trace`, which does not exist on Vercel. It has to be rebuilt on `x-vercel-ip-country` (section 6).
- **The "Get started now" button is a dead anchor on live** (`#hs_cos_wrapper_module_1698038636166` does not exist in the page). Functional fix proposed: point it at the booking block.
- **`GetStarted.astro` does not pass SEO fields to the layout** (only the title). Meta description, OG image and noindex are not wired for this page.

## 2. Live section inventory

Page template class: `tpl-get-started`, body wrapper `s-get-started`. Order is top to bottom. "V" = verified in the fetched HTML; "I" = inferred.

| # | Live module | Purpose | Content summary | V/I |
|---|---|---|---|---|
| H | `header` partial, class `header dark`; empty announcement module | Site navigation | Full mega menu (Features, Industries, Customers, Resources, Pricing...), "Login" and "Get started" buttons, skip link. Announcement bar module renders nothing. | V |
| S1 | `heading-composition` + `region-based-calenldy` (`#hubspot-form-wrapper`, `#calendly-wrapper`) | Book a demo | H1, 8 paragraphs, 3 phone numbers; HubSpot form; Calendly after submit | V markup; I runtime behaviour (script read, not executed) |
| S2 | `heading-composition` + `quote` (dark) + linked image | Social proof | H2, one quote with logo, full-width logo wall PNG | V |
| S3 | `stats-set` (non-global) | Results | 4 stats | V |
| S4 | `testimonial-carousel` | Case-study proof | Eyebrow plus 5 quote cards, each a link | V content; I scroll/drag behaviour |
| S5 | `heading-composition` + `FAQs` | Objections | H2 + 4 accordion items, FAQPage JSON-LD | V |
| S6 | `heading-composition` + `button` | Closing CTA | H2, one sentence, button | V |
| F | footer partial | Site footer | Standard footer, includes newsletter HubSpot form (global, already built) | V |

Section backgrounds (from the page CSS, values verified, token mapping is the engineer's call): S1 none declared (white inferred); S2 `#F5F8FF`; S3 `#EBF2FE`; S4 gradient `#F5F8FF` to `#EBF2FE`; S5 `#F5F8FF`; S6 `#CEDFFC`. Padding verified: S1 about 52px top and bottom; S2 no bottom padding; S3 80px top and bottom; S4 none.

Hidden or conditional items (all found in the HTML or script):

| Item | What it does | V/I |
|---|---|---|
| `#calendly-wrapper` (`display:none`) | Shown only after the HubSpot form is submitted; holds the Calendly inline widget (min 320px wide, 700px high) | V |
| Region logic | Country from override, then Cloudflare geo, then browser timezone, then AMER. Picks the Calendly link. | V (script text) |
| `?region=`, `?cc=`, `?debug=1` | Overrides and a debug banner. The script comment says "remove before go-live". | V |
| `+971` phone rule | Phone number starting `+971` forces the EMEA calendar | V |
| "Calendly booked" tag | On `calendly.event_scheduled`, posts the email to a HubSpot form to tag the contact | V |
| Form step 1 | Swaps out the form for the scheduler; form stays in the DOM | I |
| HubSpot A/B test | The footer form options include `abTestId: 108608633785`; `/get-started-ab` redirects here; the form has a hidden `vwo_variant` field | I |

## 3. Full content capture

Copy is verbatim from the live HTML (curly apostrophes kept). Source: https://roller.software/get-started/

### Page meta

| Field | Live value |
|---|---|
| Title | `Let's Get Started | ROLLER ` (note the trailing space) |
| Meta description | ROLLER offers all-in-one cloud software for attractions. Request a demo today. |
| OG image | https://www.roller.software/hubfs/homepage-resized.webp (632 x 428) |
| Canonical | https://www.roller.software/get-started/ (decision: no trailing slash, bare domain) |
| Robots | none set (indexable) |
| JSON-LD | `WebPage`, `FAQPage` (the 4 FAQs), and one graph with no top-level `@type` (site-wide, not page content) |

### Header (global)

Class `header dark` (navy bar, white text). Maps to `headerTheme = dark`. Skip link "Skip to content". Buttons: "Login" (https://my.roller.app/, new tab) and "Get started" (the page itself). The header nav is the global header already in the app; nothing page-specific.

### S1 Hero with form and scheduler

- **H1:** ROLLER in 30 seconds
- **Body (left column, in order):**
  1. Need a quick overview of how ROLLER helps venues grow? We’ve got you covered!
  2. **Online bookings + POS = Higher revenue**
  3. Intuitive journeys make it easy for guests to book online and in-venue, purchase add-ons, and check out quickly.
  4. **Unified system + analytics = Streamlined operations**
  5. Our platform gives you everything you need in one intuitive system, including integrated payments, multi-site management, and intelligent reporting.
  6. **Memberships + parties = Happier guests**
  7. Offer guests modern features, with intuitive party bookings, enticing memberships, fast check-ins through digital waivers, and convenient self-service.
  8. Simply complete the form to discuss your venue’s goals and get a personalized demo.
  9. **Ready to go? Call our sales team today to get started.** then, after a blank line: US sales number: **+1 833 451 4741** / UK sales number: **+44 7426 441 542** / AU sales number: **+61 468 014 312** (plain text, not `tel:` links on live).
- **Right column:** HubSpot form, portal `3375779`, form `20a46e0f-ec52-4e8d-ad13-a1c6bae4c8f0`, created by script into `#hubspot-form-wrapper`. Fields (V, from the public form definition): First Name\*, Last Name\*, Email\*, Phone number\*, Company name\*, Industry\* (58-option select), Tell us about yourself\* (select: "I run an existing attractions business", "I am opening my first venue", "I am attending a venue", "I am a ROLLER customer"; has dependent-field rules), Country\* (199-option select, dependent rules), Tell us more about what you're looking for. (textarea, optional), Area of Responsibility (select: Owner / CEO, Operations Manager, Sales, IT, Marketing, Finance, Guest Experience, Other; optional). Hidden: five `utm_*` fields, `v2_what_are_you_interested_in_` (Gift Card Only, Waiver Only, Lite, Pro, Premium, Enterprise), `vwo_variant`. Submit button: "Get started". Success message: "Thanks for submitting the form." (centered). No redirect. (\* = required.)
- **After submit:** form replaced by a Calendly inline embed (primary colour `0960f6`), prefilled with name and email. Calendly links by region (V, script text):

| Region key | Link |
|---|---|
| AMER (default) | https://calendly.com/reachouttoroller/roller-meeting |
| APAC | https://calendly.com/reachouttoroller/roller-meeting-apac |
| EMEA (and UK) | https://calendly.com/reachouttoroller/roller-meeting-apac-clone |
| FR (country France) | https://calendly.com/reachouttoroller/roller-meeting-germany-clone |
| DE (country Germany) | https://calendly.com/reachouttoroller/roller-meeting-emea-clone |

  The FR and DE slugs look crossed (France gets the "germany" link, Germany gets the "emea" one). Reported as-is, see Q4.

### S2 Trusted by

- **H2:** Trusted by over 3,500 venues worldwide
- **Quote card (dark style, right):** "We no longer have to manually manage capacity from both POS and online bookings because everything is integrated and done automatically. We've also drastically reduced the time it takes to verify a waiver, improving the overall guest experience."
  - Name: Antonio Sañudo. Role: Head of Marketing, Urban Planet Jump. Logo: https://www.roller.software/hubfs/Urban-Planet@2x.png (148 x 80, live alt `@2x`). No link.
- **Logo wall (full width, below):** one static image, https://www.roller.software/hubfs/Imported%20sitepage%20images/Customer%20logo%20wall@2.png (2000 x 426), live alt `Customer logo wall@2`. Not clickable. It is an image, not the global logo carousel.

### S3 Stats (4, order as live)

| Number (as typed) | Label |
|---|---|
| 1.5x larger | Basket size |
| 50% | Reduction in admin time |
| 27% higher | Guest experience |
| -40% (live has a trailing space) | Admin labour costs |

### S4 Testimonial carousel

- **Eyebrow:** TRUSTED PARTNER FOR ATTRACTION VENUES AROUND THE WORLD (uppercase in the source HTML)
- 5 cards, each a whole-card link (same tab) with a quote icon and an arrow icon:

| # | Quote | Name | Role | Logo (alt on live) | Link |
|---|---|---|---|---|---|
| 1 | When running a huge business, you want something that is automated so and not to worry about the small details. ROLLER reduces around 40% of the burden of managing party bookings. | Jospher Nadar | IT Operations Specialist, Chipmunks Playland and Café | https://www.roller.software/hubfs/Chipmunks-on-light.png (`Chipmunks-on-light`) | https://www.roller.software/blog/chipmunks-soars-to-great-heights-with-roller |
| 2 | ROLLER has helped us run a smoother operation. It’s made things easier, more streamlined, and more user-friendly, both for the guest and the team | Jen Rice | General Manager, Empire Recreation Management | https://www.roller.software/hubfs/WhoaZone-on-light.png (`WhoaZone`) | https://www.roller.software/blog/case-study-whoazone |
| 3 | I’m saving 100 hours per week with ROLLER. ROLLER is very simple, straightforward, and easy to use. No one else in the market provides all the facilities that ROLLER does. | Anson Li | Founder and Owner, Jago Town | https://www.roller.software/hubfs/Jago-Town@2x.png (`Jago-Town`) | https://www.roller.software/blog/case-study-jago-town |
| 4 | Booking birthday parties online with ROLLER is a seamless process. There’s no reason for us to walk through it on the phone; the guest can do it all online in their own time. | Brian Link | Co-Founder & Managing Partner | https://www.roller.software/hubfs/AMP%20UP.png (`AMP UP`) | https://www.roller.software/blog/case-study-amp-up-action-park |
| 5 | Switching to ROLLER is 100% the best thing we've done for our business. It's a no-brainer - there's nothing else on the market like ROLLER. | Ross Anderson | Managing Director, Innoflate & Pinz Bowling Group | https://www.roller.software/hubfs/Innoflate-Pinz-Bowling-Group.png (`Innoflate-Pinz-Bowling-Group`) | https://www.roller.software/blog/case-study-pinz |

Typos on live are kept ("Jospher", "automated so and not to worry"). Autoplay, drag and arrow behaviour: not verified (script not read).

### S5 FAQ

- **H2:** Frequently asked questions about booking a ROLLER demo
- Accordion, all closed (inferred from markup, first item not marked open). Each answer is one paragraph.

| # | Question | Answer |
|---|---|---|
| 1 | What happens after I submit the demo request form? | After you submit the form, a ROLLER team member will contact you to schedule a short discovery call. This 15-minute call helps us understand your venue, operations, and goals. You’ll then be booked into a personalized demo with a platform specialist, tailored to your venue type, size, and business needs. |
| 2 | How long does a ROLLER demo take? | A ROLLER demo typically takes up to 60 minutes. Before the demo, you’ll have a short 15-minute discovery call so we can tailor the demo to your venue and priorities. |
| 3 | What types of venues use ROLLER? | ROLLER is used by a wide range of attraction venues, including family entertainment centers, trampoline parks, amusement and theme parks, water parks, wake parks, aqua parks, museums, zoos, aquariums, climbing gyms, play centers, soft play venues, roller skating rinks, go-karting tracks, bowling alleys, adventure parks, minigolf venues, and other competitive social entertainment venues. |
| 4 | Can ROLLER replace multiple systems? | Yes. ROLLER is an all-in-one platform that combines online bookings, POS, memberships, waivers, payments, reporting, and more in a single system. This helps operators reduce manual admin and streamline day-to-day operations. |

Note: the FAQ copy says the form leads to a discovery call, while the page itself shows a self-serve scheduler after submit. Content is kept as live.

### S6 Closing CTA

- **H2:** Run your business all from one platform
- **Text:** Purpose-built for growing attractions businesses, ROLLER is a cloud-based solution that replaces multiple tools needed to operate effectively and deliver better guest experiences.
- **Button:** "Get started now" (live href `#hs_cos_wrapper_module_1698038636166`, which does not exist on the page, so it does nothing). Layout: heading and text in a 9-column cell on the left, button in a 3-column cell on the right.

## 4. Mapping to blocks

| # | Section | Decision | Block | Details |
|---|---|---|---|---|
| H | Header | Reuse (global) | `headerGlobal` | Set page `headerTheme` to `dark`. |
| S1 | Hero, form, scheduler | **NEW** | `bookingFormBlock` | Left: H1 plus rich body (bold paragraphs, line breaks). Right: HubSpot form plus region scheduler. Fields in section 5. |
| S2 | Trusted by | **NEW** | `trustedByBlock` | H2, one quote (reuse the existing `quote` object: text, name, position, logo with alt), one wide image with required alt. Theme and background from the same constrained lists as the other new blocks. |
| S3 | Stats | **NEW** | `statsRowBlock` | `items[]` of `number` (text) and `label` (text), theme, background, spacing. |
| S4 | Testimonials | Reuse | `testimonialCarousel` global plus `testimonialCarouselReference` | Matches live exactly (eyebrow, items with quote, author, position, logo with alt, link). Only change is allowing the reference at the page level and adding a template branch. Old block family check: not on the retirement list. |
| S5 | FAQ | Reuse | `faqs` | `heading` (headingComposition, H2 only), `items` (question and text answer). Already emits FAQPage JSON-LD in `FAQs.astro`. Allow at page level, add a template branch. |
| S6 | CTA band | **Extend** | `ctaBanner` | Add layout value `split` (heading and text left, button right on desktop; stacked on mobile). No image on this page. |

Counts: **reuse 2 (S4, S5), extend 1 (S6), new 3 (S1, S2, S3)**. The header and footer are global and already built.

Why new, not reuse:

- **S1:** the left column fits `standaloneTwoColumnBlock`, but the right column is scripted behaviour (form, then scheduler). Adding a form-and-scheduler "media type" to the standalone block would make it carry embed logic and region data. A separate block keeps both clean and can be reused on `/demo` later. Rejected alternative: extending `standaloneTwoColumnBlock` with `mediaType: bookingEmbed`.
- **S2:** heading left and a quote card right with no media does not exist in the standalone block, and the logo wall image sits full width below. One block avoids two extensions plus a loose image block.
- **S3:** `globalStatsBlock` is country-based map or card data, not page-specific numbers. The old `statsSet` only works inside `columnsBlock`. Rejected: adding a "custom data" mode to `globalStatsBlock`.

Avoid: `columnsBlock` (and everything that only nests inside it: `statsSet`, `quoteBlock`, `headingComposition` as a page section, `trustedPartner`, `logoSet`, `widgetStats`), `twoColumnSection`, and the old region booking idea `regionBookingEmbed` (ADD-03 in `sanity-sections.md`, now superseded by `bookingFormBlock`). Do not use the global logo carousel for the logo wall (live uses a static image).

## 5. Schema and template gaps

### `getStartedPage` (studio)

| Item | Today | Change needed |
|---|---|---|
| Allowed sections | `columnsBlock`, `standaloneTwoColumnBlock`, `globalStatsBlock`, `divider` | Replace the list for this page with: `bookingFormBlock`, `trustedByBlock`, `statsRowBlock`, `testimonialCarouselReference`, `faqs`, `ctaBanner`. Keep `columnsBlock` allowed only if existing published content needs it (Q8). Adding types is additive; no data migration. |
| `headerTheme` | list Dark / Light / Industry Report, initial `light` | Value `dark` on the draft. No schema change. |
| `announcementBar` | present | Leave empty (live shows none). |
| Page validation | none | Add an H1 check like the homepage: exactly one `bookingFormBlock` as the first section. |
| SEO | shared `seoFields` | Fill from section 3 (title, description, OG image). |

New block fields (outline, editors never see styling beyond constrained lists):

| Block | Fields |
|---|---|
| `bookingFormBlock` | `heading` (text, level fixed H1), `body` (rich text: normal, bold, line break, no custom colours), `form` (reference to `hubspotForm` global: portal, form ID, region), `thankYouMessage` (optional, only if the form's own message is not used), `scheduler` object: `enabled` (boolean), `regions[]` (`region` AMER/APAC/EMEA, `bookingUrl` https), `countryOverrides[]` (`country` ISO code, `bookingUrl`), `defaultRegion`, `bookedTagFormId` (HubSpot form GUID for the "calendly booked" tag), `anchorId` (string, default `book-a-demo`). Theme, background, spacing from the shared lists. |
| `trustedByBlock` | `heading` (text, level H2), `quote` (`quote` object), `image` (+ required `alt`), theme, background, spacing. |
| `statsRowBlock` | `items[]` (`number` text, `label` text; min 2, max 4: more overflow the one-row desktop layout), theme, background, spacing. |
| `ctaBanner` (extend) | `alignment` list gains `split`; button `link` must accept an in-page anchor (`#book-a-demo`). Check that the link field allows it. |

### `GetStarted.astro` and `get-started.ts` (Astro)

| Item | Today | Change needed |
|---|---|---|
| Renderers | `columnsBlock`, `standaloneTwoColumnBlock`, `globalStatsBlock`, `twoColumnSection`, `divider` | Add branches for the six types above. The homepage (`pages/index.astro`) already shows the pattern for `ctaBanner`. |
| Query | 1,600+ lines of projections, mostly for `columnsBlock` | Add projections for the new blocks. Do not touch the existing `columnsBlock` projections. Use `testimonialCarousel->` and `faqs` projections copied from the existing ones. |
| Layout props | passes `title`, `headerTheme`, `announcementBar` only | Also pass `seo` (description, image, noindex, canonical) so meta and OG output matches live. Same gap on the homepage, outside this page's scope. |
| Header | `headerTheme` read from document | OK once the draft says `dark`. |
| Empty state | placeholder H1 "Get Started" | Keep for empty drafts. |
| Skip link and `<main>` | Layout owns `<main>` | Do not add another. |

## 6. Integration notes

**HubSpot form (verified).** Portal `3375779`, form `20a46e0f-ec52-4e8d-ad13-a1c6bae4c8f0`, region `na1` (taken from the live script, region assumed). The `hubspotForm` global and `HubspotForm.astro` exist and load `/scripts/hubspot-forms.js` on production hosts only. This block should reuse that loader, and it needs a submit callback that hands the submitted email, first name, last name and phone to the scheduler step. The existing component has no such callback today (not read in full, so treat as inferred).

**Hidden fields.** The five UTM fields, plan interest and `vwo_variant` are hidden HubSpot fields. HubSpot fills UTMs from the URL by itself. `vwo_variant` is only filled if a VWO script runs. Does VWO or the HubSpot A/B test still run on this page (Q6)?

**Scheduler (verified in script text, not executed).** Region rules on live:

1. `?region=AMER|APAC|EMEA|FR|DE` or `?cc=<ISO>` URL override.
2. Cloudflare `/cdn-cgi/trace` country (1.5 s timeout).
3. Browser timezone guess.
4. Default AMER.

Extra rules: a Dubai timezone or a `+971` phone prefix forces EMEA. UK is treated as EMEA (one calendar). France and Germany use their own links if set. Country-to-region comes from a 200-line table in the script (default AMER for countries missing from it).

Rebuild plan: replace step 2 with Vercel's `x-vercel-ip-country` through the existing `utils/geo.ts`. Two points for the engineer:

- `geo.ts` has four regions (AMER, APAC, EMEA, UK). The scheduler has three, with UK folded into EMEA. The scheduler needs its own small mapping on top of `countryToRegion`, and its country table should be diffed against the live table (not diffed yet, not verified).
- Reading the country server-side makes the whole page vary by country in the CDN cache (`markResponseVariesByGeo`). This page has no other geo content, so a better fit is a small uncached endpoint called after submit, or a client-side lookup. Q5 asks for the decision.

Not to copy: the `?debug=1` banner (script comment says "remove before go-live"), and the Cloudflare call. Whether to keep the `?region=` and `?cc=` overrides is Q7 (useful for QA, harmless but unusual in production).

**"Calendly booked" tagging (verified).** On the `calendly.event_scheduled` message the page posts `email`, `calendly_booked=true`, `lead_source_detail="Calendly - SDR Round Robin"`, `calendly_event_uri` and `calendly_invitee_uri` to the HubSpot forms integration endpoint for form `48a28f64-ceaf-4249-90c7-fbfd7a10aec3`, from the browser. This is a functional requirement for sales ops, so it must be kept. It means form submission needs no secret. Calendly's `widget.js` loads from `assets.calendly.com`; check it against the site's cookie-consent controller (`consent-controller.js`, `regional-consent.js`) before go-live.

**Phone numbers.** Plain text on live. Not links. Kept as text (making them `tel:` links is a visual or behaviour change, Q10).

**What we need from the user:** confirm the form ID and portal, the five Calendly URLs, the FR and DE mapping, whether the tagging form is still used, and the A/B and VWO status (questions below).

## 7. Build plan (batches for the design-engineer)

Each batch is checkable on its own in Studio Presentation on the **draft** `getStartedPage`; nothing is published. Back up the draft before each content write; keep a rollback script.

| Batch | Scope | Check in Presentation |
|---|---|---|
| B0 | Foundation. Allow the six section types on `getStartedPage` (schema only lists them, blocks come next), set `headerTheme = dark`, pass `seo` through in `GetStarted.astro`, enter page meta (section 3). | Draft opens, dark header, empty state shows, title and description in the head. |
| B1 | `bookingFormBlock`, form only. Left copy, three phone numbers, HubSpot form on the right, anchor id. Scheduler off. | Hero matches live, H1 count is 1, form renders and submits on a preview host. |
| B2 | Scheduler. Region config fields, Vercel country lookup, Calendly embed after submit with prefill, "booked" tagging, consent check. | Submit the form with `?cc=AU`, `?cc=GB`, `?cc=US` style test inputs (if overrides kept, Q7) and see the three calendars; real country on the preview. |
| B3 | `trustedByBlock` and its content (quote, logo wall image with alt). | Matches S2 on live at desktop, tablet and mobile widths. |
| B4 | `statsRowBlock` and its content. | Four stats, text exactly as live. |
| B5 | Testimonial carousel: allow `testimonialCarouselReference` at page level, template branch, create or reuse the `testimonialCarousel` global with the 5 cards. Draft only; check whether a global with this content already exists before creating one. | Five cards, links correct, logos shown. |
| B6 | FAQ at page level, content entry, FAQPage JSON-LD check. | Accordion works with keyboard, JSON-LD lists 4 questions. |
| B7 | `ctaBanner` `split` layout and content; button anchors to the booking block. | Layout matches S6, button scrolls to the form. |
| B8 | QA pass: side-by-side with live at three widths, one H1, headings order, keyboard path through form and scheduler, link check on the 5 case-study URLs. | Written checklist result. |

Order note: B1 and B2 carry the risk and the business value, so they come first. B3 to B7 are independent of each other.

## 8. Differences from earlier documents

| Earlier statement | Finding on 2026-12-11 |
|---|---|
| `sanity-sections.md` ADD-03: `calendly-wrapper` holds a testimonial and a logo wall, shown when a slot applies | Not so. The wrapper holds only the empty Calendly widget. Testimonial and logo wall are visible sections. |
| DF-04: this page uses legacy-theme modules (hero, standard, items-list-a/b, 3-panels, logos, testimonial, social-links, get-started, form-modal) | Not in today's HTML. The modules are heading-composition, quote, stats-set, testimonial-carousel, FAQs, button, region-based-calenldy. The crawl CSV row for `/get-started` (6 sections, `tpl-get-started`) matches this. DF-04's "most likely a baseline parser skip" reading is not needed for this page. |
| `section-inventory.md` BLK-17 mapping for this page | Superseded by `bookingFormBlock`. |
| AN-14: near duplicate of `/loyalty-matters` (0.66) | Not re-checked here. If `/loyalty-matters` has the same sections, `bookingFormBlock` and `trustedByBlock` serve it too. |

I have not edited those documents. Say if you want them corrected.

## 9. Open questions

1. **Form and portal.** Confirm the HubSpot form `20a46e0f-ec52-4e8d-ad13-a1c6bae4c8f0` (portal `3375779`) is the one to keep, and whether it already exists as a `hubspotForm` global in the dataset (not checked).
2. **Calendly links.** Confirm the five URLs in section 3 and that the Calendly account stays as is.
3. **UK.** Live sends UK visitors to the EMEA calendar. Keep that, or give the UK its own link (the script comment mentions this as a future option)?
4. **FR and DE links.** The slugs look crossed (FR to "germany-clone", DE to "emea-clone"). Copy as-is, or correct?
5. **Country lookup.** For the region, prefer a small uncached endpoint or client lookup (page stays cacheable, recommended), or read the header on the page and let it vary by country?
6. **A/B and VWO.** Is the HubSpot A/B test (`abTestId` in the footer form options) or VWO still running on this page? Like-for-like says build one version; confirm which.
7. **QA overrides.** Keep `?region=` and `?cc=` URL overrides in production, only on preview hosts, or drop them? (`?debug=1` is dropped.)
8. **Old blocks on the draft.** Does the current `getStartedPage` document in the dataset hold content that needs `columnsBlock` kept in the allowed list? Dataset not checked.
9. **Dead anchor.** OK to point "Get started now" at the booking block (functional fix), instead of copying the dead link?
10. **Phone numbers.** Keep as plain text like live, or make them `tel:` links?
11. **Alt text.** Live alts are file names (`@2x`, `Customer logo wall@2`, `Chipmunks-on-light`). Keep, or enter descriptive alts (content only, no visual change)? Recommended: descriptive.
12. **Reuse of old globals.** The testimonial carousel and FAQ reuse existing non-retired objects, where the homepage got new standalone blocks. OK, or should they get new standalone versions too?
13. **Trailing slash and aliases.** The live canonical keeps the slash and `www`. Under the "no trailing slash" decision the canonical becomes `https://roller.software/get-started`. Redirect planning is for later; confirm nothing is needed on this page now.

### Decisions (2026-12-14)

- **Rule for every open question:** match live exactly. Whatever live does, do it that way. Answers by that rule: Q3 UK keeps the EMEA calendar; Q4 FR and DE links copied as-is; Q10 phone numbers stay plain text.
- **Q1:** use the live form `20a46e0f-ec52-4e8d-ad13-a1c6bae4c8f0` (portal `3375779`).
- **Form pattern:** follow the user's HubSpot module `modules/Form and Hubspot meeting.module` (form, then a booking step that replaces it with the details prefilled). Live uses region-based Calendly for that step (B2).
- **Local form:** this form renders and works on localhost as well as production. Staging and preview hosts, and every other form, keep the production-only gate.
- **Order:** B0 (partial) + B1 first: the hero and form only, then check with the user.
- Still open: Q2, Q5 to Q9, Q11 to Q13.

### Decisions (2026-12-15)

- **Header:** the Get Started header must **not** be dark. Keep `headerTheme = light`. This overrides the `dark` mapping in sections 3, 4 and 7 (B0).
- **Q12 (testimonial carousel):** reuse the existing `testimonialCarousel` global through `testimonialCarouselReference`, allowed at page level. No new standalone block. Styling still matches live.
- **B6 (FAQ):** not a reuse of the HubSpot-style `faqs` object (that stays as it was, nested in `columnsBlock`). S5 is a **new standalone, site-wide `faqBlock`**: required H2 `heading`, `items[]` of `question` (text) and `answer` (minimal Portable Text: paragraphs, bold, italic, links, bullet list), optional `openFirst`, and the shared theme, background and spacing lists. Markup is native `<details>`/`<summary>` with no JavaScript; one FAQPage JSON-LD per block (use one FAQ block per page). Defaults match live S5. Allowed and rendered wherever `standaloneTwoColumnBlock` is rendered. This replaces the mapping row S5 "Reuse `faqs`" in section 4.
- **B7 (closing CTA):** not an extension of `ctaBanner` (that stays as the homepage block with eyebrow, two buttons and image). S6 is a **new standalone, site-wide `ctaBandBlock`** ("CTA Band"): required H2 `heading`, optional plain `text`, one `button` (`label`, `href` accepting `#anchor`, `/path`, full URL, `mailto:`, `tel:`; `openInNewTab`), and one `theme` that sets background, text colour and focus ring together (soft blue `#CEDFFC` default, light blue, navy, dark blue; more themes to come per page). No separate background or text colour fields. Layout is ours, not HubSpot's: copy left and button right in one wrapping flex row, button under the copy when narrow, full width on phones. Button links to `#book-a-demo` (live's anchor points nowhere). Allowed and rendered wherever `faqBlock` is. This replaces the mapping row S6 "Extend `ctaBanner`" in section 4.

## 10. Assumptions

- The static HTML fetched on 2026-12-11 is what visitors see. Runtime behaviour (script-built form, Calendly iframe, carousel motion) was read from source, not executed.
- The public HubSpot form definition (`forms.hsforms.com/embed/v3/form/...`) matches the form visitors see; it is the same data the page's script loads.
- Only one HTML variant was fetched, so any A/B variant is not seen.
- Region `na1` for the HubSpot form is assumed from the existing global's default.
- Background colours are copied as hex from the live CSS; mapping them to design tokens is the design-engineer's job and must stay visually identical.
- No dataset access was used; whether the testimonial, logo and form globals already exist in Sanity is unknown.
- `/fr/commencer` is out of scope. Localisation is ignored.
