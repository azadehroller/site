# Event pages

The six main trade show pages are built (2026-12-26). They match the live pages, including the live problems listed below. All six events are over.

They are in the **Events** section in Sanity (`eventPage`).

| Page | Crawl ID | Event | Dates and place | Status |
|---|---|---|---|---|
| [/iaapa-expo-orlando-2026](https://www.roller.software/iaapa-expo-orlando-2026) | URL-1043 | IAAPA Expo 2026 | 17-20 Nov 2026, booth W2201 | Built |
| [/iaapa-europe-2026](https://www.roller.software/iaapa-europe-2026) | URL-1042 | IAAPA Expo Europe 2026 | 21-24 Sep 2026, Excel London, booth S#3103 | Built |
| [/2026-wwa](https://www.roller.software/2026-wwa) | URL-0014 | WWA 2026 | 7-8 Oct 2026, Paris Resort Las Vegas, booth #218 | Built |
| [/iaapaexpo2025](https://www.roller.software/iaapaexpo2025) | URL-1044 | IAAPA Expo 2025 | 18-21 Nov 2025, booth #3047 | Built |
| [/events/iaapaexpo2024](https://www.roller.software/events/iaapaexpo2024) | | IAAPA Expo 2024 | 18-22 Nov 2024, Orlando, booth #5144 | Built |
| [/events/iaapafecsummit2025](https://www.roller.software/events/iaapafecsummit2025) | | IAAPA FEC Summit 2025 | 19-21 Jan 2025, The Westin, New Orleans | Built |

## Earlier events and one-off pages

Built and published on 2026-12-26 from existing blocks, with the same text as live apart from corrected typos and dates.

| Page | Event | Hidden from search |
|---|---|---|
| [/dallas-roundtable](https://www.roller.software/dallas-roundtable) | Dallas FEC Roundtable | No |
| [/events/aalara2024](https://www.roller.software/events/aalara2024) | AALARA 2024 | No |
| [/events/aip2024-0](https://www.roller.software/events/aip2024-0) | AIP 2024 | No |
| [/events/amusement360](https://www.roller.software/events/amusement360) | Amusement 360 | No |
| [/events/amusementexpo2025](https://www.roller.software/events/amusementexpo2025) | Amusement Expo 2025 | No |
| [/events/cwa2024](https://www.roller.software/events/cwa2024) | CWA 2024 | No |
| [/events/experienceacademy](https://www.roller.software/events/experienceacademy) | Experience Academy | No |
| [/events/familyattractions2024](https://www.roller.software/events/familyattractions2024) | Land, Leisure & Tourism Show 2024 | No |
| [/events/iaapaasia2024](https://www.roller.software/events/iaapaasia2024) | IAAPA Expo Asia 2024 | No |
| [/events/iaapaeurope2024](https://www.roller.software/events/iaapaeurope2024) | IAAPA Expo Europe | No |
| [/events/iatp2024](https://www.roller.software/events/iatp2024) | IATP 2024 | No |
| [/events/rsa2025](https://www.roller.software/events/rsa2025) | RSA 2025 | No |
| [/events/sk8expo](https://www.roller.software/events/sk8expo) | Sk8 Expo 2024 | No |
| [/events/worldwaterpark2024](https://www.roller.software/events/worldwaterpark2024) | WWA Show | No |
| [/intercard-iaapa-expo-offer-2026](https://www.roller.software/intercard-iaapa-expo-offer-2026) | Intercard IAAPA Expo Offer 2026 | No |
| [/roller-at-aalara](https://www.roller.software/roller-at-aalara) | AALARA | No |
| [/roller-at-aip-conference-awards](https://www.roller.software/roller-at-aip-conference-awards) | AIP Conference & Awards | No |
| [/roller-at-amusement-expo](https://www.roller.software/roller-at-amusement-expo) | Amusement Expo | No |
| [/roller-at-bowl-expo-2026](https://www.roller.software/roller-at-bowl-expo-2026) | Bowl Expo 2026 Conference & Awards | No |
| [/roller-at-iaapa-expo-europe-2025](https://www.roller.software/roller-at-iaapa-expo-europe-2025) | IAAPA Expo Europe 2025 | No |
| [/roller-at-kart-expo](https://www.roller.software/roller-at-kart-expo) | Kart Expo | No |
| [/roller-at-rsa](https://www.roller.software/roller-at-rsa) | RSA | No |
| [/roller-at-wwa-2025](https://www.roller.software/roller-at-wwa-2025) | WWA 2025 | No |
| [/roller-in-chicago](https://www.roller.software/roller-in-chicago) | ROLLER in Chicago | No |
| [/sk8expo2025](https://www.roller.software/sk8expo2025) | Sk8 Expo 2025 | No |
| [/smooth-operator-az](https://www.roller.software/smooth-operator-az) | Smooth Operator Arizona 2025 | No |
| [/smooth-operator-florida](https://www.roller.software/smooth-operator-florida) | Smooth Operator Florida 2026 | No |

## Sections on each page

| Page | Sections, in live order |
|---|---|
| Orlando 2026 | 6-photo strip; H1; intro with dates and "Book your demo onsite"; 5 partner cards; 4-day agenda; 4 customer quotes; "Reserve your spot" with form |
| Europe 2026 | Same, with 15 partner logos in place of the cards, and its own agenda and quotes |
| WWA 2026 | Same as Europe, with 6 partner logos and a 2-day agenda |
| IAAPA 2025 | Hero with "Book your demo" to `/get-started`; 4-day key events slider; "Modern tech..." with a second button; 2026 benchmark promo; about IAAPA; 3 customer quotes. No form |
| IAAPA 2024 | Hero; key events slider; solution spotlight session; guest passes with a form in a popup; about IAAPA; "Modern tech..."; customer quotes |
| FEC Summit 2025 | Hero; 3-day key events slider; 2025 benchmark report; "Modern tech..."; about IAAPA; customer quotes. No form |

The three 2026 pages use the same HubSpot form (`20a46e0f`) with a thank-you message on the page.

## Blocks

These three blocks can only be added to event pages:

| Block | Use |
|---|---|
| `eventAgendaBlock` | The agenda, as an accordion (2026 pages) or a slider of day cards (older pages) |
| `eventPartnerCardsBlock` | Moving row of partner logos with text and links (Orlando) |
| `eventSignupBlock` | Text with a button that opens a form in a popup (IAAPA 2024) |

Everything else uses existing blocks: photo strip, one-column, two-column, logo carousel, testimonial carousel and form section. The options added to them for these pages (dark photo strip, event logo style, outlined quote cards, form heading and background) show in the Studio only on event pages.

## Problems on the live pages

These are copied as they are.

- **Past events still take bookings.** Ask Marketing whether to show an "ended" message, and whether `/iaapaexpo2025` can redirect instead (D-20).
- **"Read the full story" links are empty** on the Orlando and Europe pages, and one of four on WWA.
- **Europe dates disagree:** the page shows both "21-24" and "22-24 September". The venue is spelled "Exel".

## Still open

- Send one test through each form, on staging or the live domain. Tests land in the HubSpot CRM.
