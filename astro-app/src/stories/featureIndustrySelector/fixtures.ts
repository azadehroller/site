import type {
  FeatureIndustryItem,
  FeatureIndustrySelectorProps,
} from '@components/featureIndustrySelector/variants';

const CDN = 'https://cdn.sanity.io/images/rh0t6x75/production';
const LIVE = 'https://www.roller.software/industries';

/** [label, live industry slug, icon file on the Sanity CDN] */
type Row = [string, string, string];

const toItems = (prefix: string, rows: Row[]): FeatureIndustryItem[] =>
  rows.map(([label, slug, icon], index) => ({
    _key: `${prefix}${index + 1}`,
    label,
    href: slug.startsWith('http') ? slug : `${LIVE}/${slug}`,
    icon: { asset: { url: `${CDN}/${icon}` } },
  }));

/** Full list (19), live roller.software/features/ai-assistant. */
export const fullIndustries = toItems('full', [
  ['Adventure parks', 'adventure-parks-software', '94b3fde1c9341c12cbb712e3ce2bd7909d941a88-48x48.svg'],
  ['Amusement parks', 'amusement-and-theme-parks-software', '1d8b5505628560f8f54b3a7285a7a92dd5bf5952-48x48.svg'],
  ['Axe Throwing', 'axe-throwing-software', '62913f99d95e47cbdb611295edc2a8d4fbfca9b9-48x48.svg'],
  ['Bowling', 'bowling-alley-management-software', '442605ead7260043ba348b6583355752b3837955-48x48.svg'],
  ['Climbing', 'climbing-gyms-software', '06668f10ffb4f8d641514c7d5cd63d314c2827a0-48x48.svg'],
  ['Escape rooms', 'escape-room-software', 'cc5601fbf5ea87976d64d26b77697bad49584936-48x48.svg'],
  ['FEC', 'family-entertainment-center-software', '261e9635aca9cbc00040c91af49f4b6f7c7e90a0-48x48.svg'],
  ['Go-karting', 'go-karting', '2e5a2c0e4991a06dc40ff3a1a653f10a39456d8a-48x48.svg'],
  ['Ice skating', 'ice-skating', '72cbe5c7b55f9b03653da93b69c15ed01c25ec89-48x48.svg'],
  ['Laser tag', 'laser-tag-software', 'a8b40270c342ff59d087d380360368aed4f67dc9-48x48.svg'],
  ['Minigolf', 'mini-golf', 'a86ec246f55e5721bb2114ffcd95965647cb35d3-48x48.svg'],
  ['Museums', 'museums-software', 'c0e65899e591b4b7ec837eb553c5bb730bb9a194-48x48.svg'],
  ['Playcenters', 'playground-software', '14b76bbcfdff660311f300125916fd6cb9bc8ecb-48x48.svg'],
  ['Roller skating', 'skating-rink-software', '0d70204334daee772d494a6f414d69268ad5ec54-48x48.svg'],
  ['Trampoline parks', 'trampoline-parks-software', '5895ceb9fe31ac3a06d41e3231c90d71e7eb1f5f-48x48.svg'],
  ['Visitor attractions', 'visitor-attractions-software', '5268b469fa990b0c882d46a61065987e2667ffcc-48x48.svg'],
  ['Wake and Aqua parks', 'wake-and-aqua-parks-management-software', '8af4903bceb0875b6462e8199a5648c2d651b969-48x48.svg'],
  ['Water parks', 'water-parks-management-software', '6c8ceb655b1b9ebecbf63f668d41a4e6c81cc6e6-48x48.svg'],
  ['Zoos & Wildlife parks', 'zoos-management-software', 'f7bae89ae1f220e860f04aec1653d0097ca40a7b-48x48.svg'],
]);

/** Short list (13), live roller.software/features/cashless-wallets. Three items link to /features on live. */
export const shortIndustries = toItems('short', [
  ['Trampoline parks', 'trampoline-parks-software', '250d00e9fefa59e5a894181d6c31480c0cdc0e5c-49x48.svg'],
  ['FEC', 'family-entertainment-center-software', 'def1918bcdb82523a75c90f5d2b4322501535ad6-48x48.svg'],
  ['Playcenters', 'https://www.roller.software/features', 'f07407f75e450431cce208a7cc07a15abb72fe9c-49x48.svg'],
  ['Climbing', 'climbing-gyms-software', '70da273b881963ef2eb4d07602b5158d37abc1a0-48x48.svg'],
  ['Wake and Aqua parks', 'wake-and-aqua-parks-management-software', '262d952cdc39129f87fe87b550d5b890d1827b86-48x48.svg'],
  ['Water parks', 'water-parks-management-software', '63902183ee5f9925e99b28a5a22d1062a4162963-49x48.svg'],
  ['Amusement parks', 'amusement-and-theme-parks-software', '3a9419726620371b9005474a5d2eaf990256c133-49x48.svg'],
  ['Go-karting', 'go-karting', '277f274a996f3a26c5005835c2355aef481ef159-49x48.svg'],
  ['Bowling', 'https://www.roller.software/features', '45749dd9ea3cf191c2845df95f48f0e26573c462-48x48.svg'],
  ['Roller skating', 'skating-rink-software', '74b2660cc920aa007078b365b582c64ddb093f2f-48x48.svg'],
  ['Axe throwing', 'https://www.roller.software/features', '0c5c02e33e02cd737137a740ddb445f024f44f82-49x48.svg'],
  ['Museum & Cultural centers', 'museums-software', '51959a11c0a4c20a7c4d1a3b66068ec3b40e2b2b-48x48.svg'],
  ['Zoos & Wildlife parks', 'zoos-management-software', '1d5e7f2cdf2af1972e073a14f904b3648590e39f-49x48.svg'],
]);

/** Live /features/ai-assistant: wave background, full list. */
export const aiAssistantIndustrySelectorProps: FeatureIndustrySelectorProps = {
  _key: 'aiAssistantIndustries',
  eyebrow: 'TAILORED FOR YOUR INDUSTRY',
  heading: 'Find the solution that works for your venue',
  text: 'Select your industry and discover how ROLLER can help your business grow.',
  pickerLabel: 'Select your industry',
  buttonLabel: 'Discover',
  industryList: { _id: 'featureIndustryListFull', title: 'Full list (19 industries)', industries: fullIndustries },
  backgroundImage: { asset: { url: `${CDN}/dc3f491c4697f29122be7c60ed567b4160c1fc62-1920x1166.svg` } },
  paddingTop: 'default',
  paddingBottom: 'default',
};

/** Live /features/cashless-wallets: polygon background, short list. */
export const cashlessIndustrySelectorProps: FeatureIndustrySelectorProps = {
  ...aiAssistantIndustrySelectorProps,
  _key: 'cashlessIndustries',
  industryList: { _id: 'featureIndustryListShort', title: 'Short list (13 industries)', industries: shortIndustries },
  backgroundImage: { asset: { url: `${CDN}/9d37240dfdb82142a1ebdebb951c775e11230335-2000x500.webp` } },
};

/**
 * Feature links (16), live roller.software/industries/adventure-parks-software
 * ("Explore all of ROLLER's features"), as in the draft list
 * drafts.featureIndustryListFeatureLinks. Labels and targets as live (the
 * "Guest feedbacks" label and the /online-ticketing-and-bookings 301 are
 * live's). [label, site path, 64 x 64 icon file on the Sanity CDN]
 */
export const featureLinks: FeatureIndustryItem[] = (
  [
    ['POS', '/features/pos', 'dcb922be32eb500fad650386f786fa01529194a5-64x64.svg'],
    ['Online ticketing', '/online-ticketing-and-bookings', '75ea184302768c2f62f1a8535683a4425cd80c7b-64x64.svg'],
    ['Memberships', '/features/membership-management-software', '843f905c1db70e5fa73f488d0a761b1d568569ee-64x64.svg'],
    ['Party bookings', '/features/party-booking-software', 'e672e9740be22ea492c71b1b29638370c20da501-64x64.svg'],
    ['Gift cards', '/features/giftcard', '88d16b7fb184fceaec68cd18d5c5e3cbe2d69e6d-64x64.svg'],
    ['SSK', '/features/self-service-ticketing-kiosk', 'e9976e0f20eb81ce8e9e85e13338b59765128817-64x64.svg'],
    ['Waivers', '/features/digital-waiver-software', 'de57db12389b078c7ffcdc9b82cbd541987d3206-64x64.svg'],
    ['Guest feedbacks', '/features/guest-feedback-software', 'f018e9bd4ec8dd2d5c290ae251457f63f242b11b-64x64.svg'],
    ['Online food & beverage', '/features/mobile-food-and-beverage-ordering', 'faf63b8368cad2d99956b95fbdd396ccb8321493-64x64.svg'],
    ['Reporting & analytics', '/features/point-of-sale-reports', 'be742e654a3960c898164bc6c24bf2ad9051f1a1-64x64.svg'],
    ['Payments', '/features/payment-processing-software', '9f697a6d808b95b92e2e35ee2254dcbd33836b04-64x64.svg'],
    ['HQ', '/features/multi-venue-management', '0790bbb7b7539445c07d0726ba71135993844831-64x64.svg'],
    ['CRM', '/features/crm-experience', '1a90df7874c2769586ba8b63f45145502e9fd910-64x64.svg'],
    ['API & integrations', '/features/api-integrations', '75628daf1431caf087ad8a4a937f6ef5275df460-64x64.svg'],
    ['Access control', '/partners/alvarado', '6e1a76c52362c448006873b30c66da20ed8903da-64x64.svg'],
    ['Capacity management', '/features/capacity-management', 'db1138241130d3e86b9d06e070968fcca0f902cf-64x64.svg'],
  ] as Row[]
).map(([label, href, icon], index) => ({
  _key: `feat${String(index + 1).padStart(2, '0')}`,
  label,
  href,
  icon: { asset: { url: `${CDN}/${icon}` } },
}));

/**
 * Live /industries/adventure-parks-software feature picker: "Feature links"
 * card style (64px icons in 96px tiles, smaller heading on phones), the
 * list's "See all features" closing link, a flat light blue band, no space
 * above and Default below (live: 0 and 80px; 48px on phones here).
 */
export const featureLinksSelectorProps: FeatureIndustrySelectorProps = {
  _key: 'featureLinks',
  eyebrow: 'DESIGNED TO GROW WITH YOUR BUSINESS',
  heading: "Explore all of ROLLER's features",
  text: 'Select a feature and discover how ROLLER can help your business grow.',
  pickerLabel: 'Select a feature',
  buttonLabel: 'Discover',
  industryList: {
    _id: 'featureIndustryListFeatureLinks',
    title: 'Feature links (16 features)',
    industries: featureLinks,
    closingLink: { label: 'See all features', href: '/features' },
  },
  cardStyle: 'featureLinks',
  background: 'lightBlue',
  paddingTop: 'none',
  paddingBottom: 'default',
};

/**
 * Index list (19), live roller.software/industries, as in the draft list
 * drafts.featureIndustryListIndex. Labels differ from the full list ("FECs",
 * "Mini golf", "Zoos and Aquariums"); icons are the versions for the dark card.
 */
export const indexIndustries = toItems('index', [
  ['Adventure parks', 'adventure-parks-software', 'e68a094ab6f655e577bee773e0310115b9b929d3-48x48.svg'],
  ['Amusement parks', 'amusement-and-theme-parks-software', 'c66306cf603b0497a3b1b7f96b97dad04ef34d48-48x48.svg'],
  ['Axe Throwing', 'axe-throwing-software', 'a5ac8201ad53b916e9f62b84684ddd271de83bf2-48x48.svg'],
  ['Bowling', 'bowling-alley-management-software', '01ab3d9e7493e63501f70522f63e5cc3b964328d-48x48.svg'],
  ['Climbing', 'climbing-gyms-software', '5f4c585ea844b6eec15d726e39f897bf08274095-48x48.svg'],
  ['Escape rooms', 'escape-room-software', '309fdedcab3c8843127ef448ab433d8c361685e8-48x48.svg'],
  ['FECs', 'family-entertainment-center-software', '06b2480c6a21b0c095ffd2f77f9cdec3d486c5fd-48x48.svg'],
  ['Go-karting', 'go-karting', 'bd68270359caecc6f6c2ac55634744c44d3a4ce4-48x48.svg'],
  ['Ice skating', 'ice-skating', 'f28e9ea3ecbac3f73e155e616621712c6fd5bb34-48x48.svg'],
  ['Laser tag', 'laser-tag-software', 'c9bef557743af77dee6af882ec4c6557a0187a31-48x48.svg'],
  ['Mini golf', 'mini-golf', 'd6fdb983f135bd6b1224f1cac5dad08536417ac7-48x48.svg'],
  ['Museums', 'museums-software', '4768d17874fbae9d43b340a52e19187151029222-48x48.svg'],
  ['Playcenters', 'playground-software', '64a9f9a6221923c3c3213f9f0fde1ab132862ab3-48x48.svg'],
  ['Roller skating', 'skating-rink-software', 'b743af151fa4974581f4e0c5f27646b2a714eb3f-48x48.svg'],
  ['Trampoline parks', 'trampoline-parks-software', '6ae79388ffdd91922667f34249f8e297f52c2f15-48x48.svg'],
  ['Visitor attractions', 'visitor-attractions-software', '24da3dcc66bbe1bd58e858704bf0c7516b80a620-48x48.svg'],
  ['Wake and Aqua parks', 'wake-and-aqua-parks-management-software', 'aace11b3c923ac6b048a63e3545c2a87e7aa9e5d-48x48.svg'],
  ['Water parks', 'water-parks-management-software', '4ee4e204bc94782a7796837800c97851438bfd60-48x48.svg'],
  ['Zoos and Aquariums', 'zoos-management-software', '1728693ec71c63964c9eacb4c381a44c99496167-48x48.svg'],
]);

/**
 * Live /industries picker (E7): dark card, side graphic from 1024px, eyebrow
 * in light blue (DQ-4 b), index list.
 */
export const industriesIndexSelectorProps: FeatureIndustrySelectorProps = {
  ...aiAssistantIndustrySelectorProps,
  _key: 'industriesIndex',
  industryList: { _id: 'featureIndustryListIndex', title: 'Index list (19 industries, dark card)', industries: indexIndustries },
  cardStyle: 'dark',
  sideGraphic: { asset: { url: `${CDN}/50a23660b033e7eb40d8278fedffa76210ca461a-368x368.svg` } },
  background: 'white',
  backgroundImage: { asset: { url: `${CDN}/b4dda52ddf86555c3356f0c4c8fb2da3cd7d40f3-2000x910.png` } },
  paddingTop: 'none',
  paddingBottom: 'medium',
};
