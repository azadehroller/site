import type {
  FeatureCategoriesCard,
  FeatureCategoriesGroup,
  FeatureCategoriesProps,
} from '@components/featureCategories/variants';

/** Icons uploaded for the /features index draft (F3), on the Sanity CDN. */
const CDN = 'https://cdn.sanity.io/images/rh0t6x75/production';

/** [title, text, link label, link, icon file on the Sanity CDN] */
type Row = [string, string, string, string, string];

const toCards = (prefix: string, rows: Row[]): FeatureCategoriesCard[] =>
  rows.map(([title, text, linkLabel, linkHref, icon], index) => ({
    _key: `${prefix}c${index + 1}`,
    title,
    text,
    linkLabel,
    linkHref,
    icon: { asset: { url: `${CDN}/${icon}` }, alt: '' },
  }));

/** Live group 1: AI FOR ATTRACTIONS / Reduce repetitive work. Move faster. (2 cards). */
export const aiForAttractions: FeatureCategoriesGroup = {
  _key: 'g1',
  anchorId: 'ai-for-attractions',
  eyebrow: 'AI FOR ATTRACTIONS',
  heading: 'Reduce repetitive work. Move faster.',
  text: 'Use intelligence and automation to capture more revenue, save time, and focus on delivering great guest experiences.',
  layout: 'beside',
  collapseOnPhones: false,
  cards: toCards('g1', [
    ['Guest Agent', 'Answer every guest inquiry and capture more bookings, with always-on guest service built into ROLLER.', 'Read more about Guest Agent', 'https://www.roller.software/features/guest-experience-agent', 'd80253720ff4cb2fa24e695e5bb5eb7ca6ce4b37-64x64.svg'],
    ['iQ', 'Your AI-powered assistant, turning your data into instant insights, for smarter, faster decisions.', 'Read more about iQ', 'https://www.roller.software/features/ai-assistant', 'db27b99d35318533ec9c09d75beb5cb341a7c8ea-64x64.svg'],
  ]),
};

/** Live group 2: INCREASE REVENUE / Sell online and in-venue (11 cards). */
export const increaseRevenue: FeatureCategoriesGroup = {
  _key: 'g2',
  anchorId: 'sell-online-and-in-venue',
  eyebrow: 'INCREASE REVENUE',
  heading: 'Sell online and in-venue',
  text: 'Increase your revenue by optimizing your online conversion rate, increasing spend per guest, and driving repeat visitation.',
  layout: 'stacked',
  collapseOnPhones: true,
  cards: toCards('g2', [
    ['Cashless wallets', 'Let guests pay how they want and load credit onto RFID cards or wristbands for easy spending.', 'Read more about cashless wallets', 'https://www.roller.software/features/cashless-wallets', '5a481dafd4f555f61ecde87fc7b3a7b26c01d753-64x64.svg'],
    ['Gift cards', 'Allow guests to buy and share digital gift cards directly from your site.', 'Read more about gift cards', 'https://www.roller.software/features/giftcard', 'e58a811ad1f187a9e959c581595b43ae342679ce-64x64.svg'],
    ['Guest tabs', 'Build out guest tabs for each of your tables allowing them to pay at the end of their visit.', 'Read more about guest tabs', 'https://www.roller.software/features/guest-tabs', '0a151dff9262e4a5cc4dec93aa363dc12e4936e5-64x64.svg'],
    ['Memberships', 'Capture recurring revenue with repeat billing and turn more guests into advocates.', 'Read more about memberships', 'https://www.roller.software/features/membership-management-software', '9e3632bce1cff76e056d77aacc8f833cce6c6b17-64x64.svg'],
    ['Mobile food and beverage', 'Enable guests to order food & beverage straight from their mobile device.', 'Read more about food & beverage', 'https://www.roller.software/features/mobile-food-and-beverage-ordering', 'c8e4143a6680e14849ca9882591022538116050c-64x64.svg'],
    ['Online ticketing', 'A checkout optimized to increase conversions and decrease cart abandonment.', 'Read more about online ticketing', 'https://www.roller.software/features/online-ticket-system', '94982aa83d9c3e5d5143f741024da7759b7d6c2d-64x64.svg'],
    ['Packages', 'Increase guest spend with custom product bundles.', 'Read more about packages', 'https://www.roller.software/features/packages', '6fc93bea2aa04d2aebb1cc266df93666571207a0-64x64.svg'],
    ['Party bookings', 'Manage larger group bookings and parties with ease.', 'Read more about parties', 'https://www.roller.software/features/party-booking-software', '1733eeb292314e79954348a30663d5e379a0bf3f-64x64.svg'],
    ['Point of sale', 'All of the tools that you need to sell more over the counter.', 'Read more about point of sale', 'https://www.roller.software/features/pos', 'e0f451605550ca3a2f7c7e3aee57ef40d92e492e-64x64.svg'],
    ['Printer management', 'Ensure guests receive their F&B orders on time with cloud-based printing.', 'Read more about printer management', 'https://www.roller.software/features/printer-management', 'aaf1d97f268d7fa6f438bc85797ab4ca7dfdd382-64x64.svg'],
    ['Self-serve kiosk', 'Enable guests to purchase tickets, check in and sign waivers by themselves.', 'Read more about self-serve kiosk', 'https://www.roller.software/features/self-service-ticketing-kiosk', '819e9723020df3440446646ec27676cd8a983446-64x64.svg'],
  ]),
};

/** Live group 3: CREATE MOMENTS OF JOY / Serve your guests (4 cards). */
export const serveYourGuests: FeatureCategoriesGroup = {
  _key: 'g3',
  anchorId: 'serve-your-guests',
  eyebrow: 'CREATE MOMENTS OF JOY',
  heading: 'Serve your guests',
  text: 'Deliver unforgettable experiences that keep guests coming back and promote positive word of mouth.',
  layout: 'stacked',
  collapseOnPhones: true,
  cards: toCards('g3', [
    ['Access control', 'Automate guest access to your venue, eliminate guest queues and better monitor attendance.', 'Read more about access control', 'https://www.roller.software/partners/alvarado', '2db110ff0c6cd239b220cce6e5c064e7a7598acb-64x64.svg'],
    ['Guest surveys', 'Collect, action, and analyze guest feedback in just a few clicks and turn critics into fans.', 'Read more about guest surveys', 'https://www.roller.software/features/guest-feedback-software', '206ce613f250443e6fa91d9ea5a2c36472be05ed-64x64.svg'],
    ['Mobile check-in', 'Scan tickets, manage waivers, and speed up entry - all from your mobile device.', 'Read more about our mobile check-in app', 'https://www.roller.software/features/mobile-check-in', 'd1f1420e556f5aac1f4bad84d7cda3f0e904fb63-64x64.svg'],
    ['Waivers', 'Leverage a waiver system that keeps your lines flowing and business protected.', 'Read more about waivers', 'https://www.roller.software/features/digital-waiver-software', '95077990ba06147e0a9d14b6dc6531ee53a59eb0-64x64.svg'],
  ]),
};

/** Live group 4: Attract new guests / Market your venues (4 cards). */
export const attractNewGuests: FeatureCategoriesGroup = {
  _key: 'g4',
  anchorId: 'market-your-venues',
  eyebrow: 'Attract new guests',
  heading: 'Market your venues',
  text: 'Increase your revenue by attracting new audiences, encouraging repeat visitation, and personalizing your communications.',
  layout: 'stacked',
  collapseOnPhones: true,
  cards: toCards('g4', [
    ['Channel management', 'Expand your reach and maximize your capacity by seamlessly managing resellers.', 'Read more about channel management', 'https://www.roller.software/features/channel-management', 'f9677f0fab5c5d48c1c5198550a679f89ac6117e-64x64.svg'],
    ['CRM', 'Better understand your guests to create personalized marketing campaigns that deliver results.', 'Read more about CRM', 'https://www.roller.software/features/crm-experience', 'b1a41ddbcb9bb1a9498ef21734ab779b7347adcc-64x64.svg'],
    ['Loyalty', 'Reward repeat visits and grow guest relationships with loyalty programs built for attractions.', 'Read more about loyalty', 'https://www.roller.software/features/loyalty-programs', '32fee8ea398022b1d04db3ee0c1bbe92c6417311-64x64.svg'],
    ['Pricing strategy', 'Keep your venue full and drive more revenue with automated price rules and flexible promotions.', 'Read more about pricing strategy', 'https://www.roller.software/features/pricing-strategy', 'e2805ae7b12eb0b924ad43561c16326dfe24cceb-64x64.svg'],
  ]),
};

/** Live group 5: Save time / Manage business operations (8 cards). */
export const saveTime: FeatureCategoriesGroup = {
  _key: 'g5',
  anchorId: 'manage-business-operations',
  eyebrow: 'Save time',
  heading: 'Manage business operations',
  text: 'Save time by executing day-to-day operations more efficiently and reducing manual tasks.',
  layout: 'stacked',
  collapseOnPhones: true,
  cards: toCards('g5', [
    ['API and Integrations', 'Supercharge your account with our integrations or build your own solution using our open API.', 'Read more about API & integrations', 'https://www.roller.software/features/api-integrations', '07e2b6e2974bfd02a681375546fff68a66149fc3-64x64.svg'],
    ['Capacity management', 'Optimize guest capacity across the day, week and month with real-time capacity management.', 'Read more about capacity management', 'https://www.roller.software/features/capacity-management', '7facc80c56da841e31b7b127aae0f9b131e72a40-64x64.svg'],
    ['Capital', 'Get fast access to funding with flexible repayments aligned to how your venue performs.', 'Read more about Capital', 'https://www.roller.software/features/capital', 'bad9f837e3656634a8b2f54e021c1d00f34bb55c-64x64.svg'],
    ['HQ', 'Save time managing multiple venues by using a centralized HQ.', 'Read more about HQ', 'https://www.roller.software/features/multi-venue-management', '75b5433680ee81e8ea8261a8a2156e953877d223-64x64.svg'],
    ['Payments', 'Take payments online, in store and with the latest fully-integrated payment technology.', 'Read more about payments', 'https://www.roller.software/features/payment-processing-software', '98b61c53605a1577bcf2c910cdcc1a7d673a7db8-64x64.svg'],
    ['Reporting and Analytics', 'Access your reports from anywhere to better understand venue performance.', 'Read more about reporting & analytics', 'https://www.roller.software/features/point-of-sale-reports', '41cc3d4d5fe5b591512faa1d84287f83d37c29fe-64x64.svg'],
    ['Staff permissions', 'Create your own roles and permission levels to ensure the correct system access.', 'Read more about staff permissions', 'https://www.roller.software/features/staff-permissions', '5ee27283b283e11ece3c4549ed18e55268a8774d-64x64.svg'],
    ['Stock and inventory control', 'Ensure you have the right stock levels and make updates with ease.', 'Read more about stock and inventory control', 'https://www.roller.software/features/stock-and-inventory-control', '703a55e7b52ca791151e86e34653a68b240323eb-64x64.svg'],
  ]),
};

/** Live roller.software/features "Explore all ROLLER features": 5 groups, 29 cards. */
export const featureCategoriesProps: FeatureCategoriesProps = {
  _key: 'featureCategories',
  eyebrow: 'DESIGNED TO SCALE WITH YOUR BUSINESS',
  heading: 'Explore all ROLLER features',
  groups: [aiForAttractions, increaseRevenue, serveYourGuests, attractNewGuests, saveTime],
  background: 'whiteToBlue',
  paddingTop: 'default',
  paddingBottom: 'default',
};
