/** Copy and images from the live roll-up pages and /loyalty-matters (roller.software), read 2026-12-26. */
import type { PortableTextBlock } from '@portabletext/types';
import type {
  BookingCalendarProps,
  ImageCardsProps,
  MonthlyFeaturesProps,
  RollupBandProps,
  RollupHeroProps,
  StoryStatsProps,
} from '@components/landing/variants';

const HUBFS = 'https://www.roller.software/hubfs';

const image = (path: string, width: number, height: number, alt = '') => ({
  _key: path,
  alt,
  asset: { url: `${HUBFS}/${path}`, metadata: { dimensions: { width, height } } },
});

const text = (...paragraphs: string[]): PortableTextBlock[] => paragraphs.map((paragraph, index) => ({
  _key: `p${index}`,
  _type: 'block',
  style: 'normal',
  markDefs: [],
  children: [{ _key: `s${index}`, _type: 'span', text: paragraph, marks: [] }],
}));

export const rollupHeroProps: RollupHeroProps = {
  _key: 'hero2023',
  image: image('Year%20in%20review%202023%20Hero%20key%20visual-1.png', 3936, 1500, '2023 Roll-Up: year in review'),
  backgroundImage: image('Year%20in%20review%202023%20hero%20header.png', 5760, 1500),
};

export const rollupHeroStripProps: RollupHeroProps = {
  _key: 'hero2024',
  strip: true,
  image: image('Hero%20Image_Roll-up24.png', 3000, 900, '2024 Roll-Up: year in review'),
  mobileImage: image('Hero%20header_Mobile-1.png', 800, 300),
};

export const monthlyFeaturesProps: MonthlyFeaturesProps = {
  _key: 'features2023',
  heading: 'You led the conversation and helped drive our innovation',
  headingLevel: 'h1',
  body: text('We listened, learned, and worked tirelessly to deliver the product you need to succeed. All year we released industry-leading features to help you increase revenue, save time, and deliver exceptional guest experiences.'),
  look: 'gradient',
  items: [
    { _key: 'f1', month: 'January', title: 'Booking agreements' },
    { _key: 'f2', month: 'February', title: 'GX Score benchmarks' },
    { _key: 'f3', month: 'February', title: 'HQ role management' },
    { _key: 'f4', month: 'March', title: 'Guest flags and bans' },
    { _key: 'f5', month: 'March', title: 'HQ reports' },
    { _key: 'f6', month: 'April', title: 'Party packages' },
  ],
};

export const monthlyFeaturesLightProps: MonthlyFeaturesProps = {
  _key: 'features2025',
  heading: 'Features we launched this year',
  headingLevel: 'h1',
  body: text("We're constantly enhancing ROLLER, making it faster, simpler, and more powerful, so you can save time behind the scenes and focus on what matters most: delivering great guest experiences."),
  look: 'light',
  items: [
    { _key: 'f1', month: 'January', title: 'Gift card sales dashboard' },
    { _key: 'f2', month: 'January', title: 'Reschedule sessions in POS' },
    { _key: 'f3', month: 'February', title: 'Karting management' },
    { _key: 'f4', month: 'February', title: 'Patch Retention integration' },
    { _key: 'f5', month: 'March', title: 'German Fiscal Compliance' },
    { _key: 'f6', month: 'April', title: 'Self-serve parties in online accounts' },
  ],
};

export const imageCardsProps: ImageCardsProps = {
  _key: 'numbers2025',
  eyebrow: '2025 BY THE NUMBERS',
  heading: 'Congrats to our community for another incredible year of growth',
  body: text('Take a look at some of the impressive data-backed highlights from the past year.'),
  confetti: true,
  cards: [
    { _key: 'c1', column: 'left', image: image('ROLLER%20Customer-1.png', 1280, 926, 'ROLLER customers: 3,000 customers in 33 countries') },
    { _key: 'c2', column: 'right', image: image('Memberships.png', 1280, 760, 'Memberships: 2,767,004 active') },
    {
      _key: 'c3',
      column: 'full',
      image: image('Guest%20spending%20and%20interactions-1.png', 2624, 986, 'Guest spending and interactions: 127,528,793 experiences facilitated and 83,862,075 venue transactions, with an average online transaction value of $79.10 USD'),
      mobileImage: image('Guest%20spending%20and%20interactions_Mobile.png', 1280, 1690),
    },
  ],
};

export const storyStatsProps: StoryStatsProps = {
  _key: 'stories2025',
  eyebrow: 'CUSTOMER STORIES',
  heading: 'Hear from our happy customers',
  body: text('Our customers achieved some incredible things in 2025.'),
  background: 'white',
  items: [
    { _key: 's1', brand: 'Land of Illusion', number: '$2M', link: { label: 'Increase in\nrevenue this year', href: '/blog/customer-story-land-of-illusion' } },
    { _key: 's2', brand: 'Playgrounds Cafe', number: '2x', link: { label: 'Increase in\nweekly sales', href: '/blog/customer-story-playground-cafe' } },
    { _key: 's3', brand: 'Activeon', number: '72', link: { label: 'Venues centralized\nunder one platform', href: '/blog/customer-story-activeon-streamlined-operations-roller-hq' } },
    { _key: 's4', brand: 'Whitmore Lakes', number: '£27,000', link: { label: 'In bookings within\n3 days of launch', href: '/blog/whitmore-lakes-gains-control' } },
  ],
};

export const awardsBandProps: RollupBandProps = {
  _key: 'awards2023',
  eyebrow: 'AWARDS',
  heading: 'The ROLLER team was recognized with industry awards',
  body: text('ROLLER’s company culture was celebrated with our certification as a Great Place To Work®, and we were featured on the AFR Fast Global list, which recognizes companies achieving remarkable international growth.'),
  background: 'paleBlue',
  backgroundImage: image('Award_Section.png', 5760, 1734),
  badges: [
    image('Great%20place%20to%20work%20award.png', 212, 360, 'Great Place To Work Certified'),
    image('Fast%20global%20award.png', 361, 360, 'AFR Fast Global'),
  ],
};

export const buttonBandProps: RollupBandProps = {
  _key: 'chatgpt2023',
  eyebrow: 'TECHNOLOGY TRENDS',
  heading: '2023: The Year of ChatGPT',
  body: text('We can’t recap the year that was without recognizing the astronomical growth of ChatGPT, the AI-powered chatbot.'),
  background: 'softBlue',
  button: { label: 'Download now', href: '/chatgpt-ebook' },
  buttonColour: 'navy',
};

export const centredBandProps: RollupBandProps = {
  _key: 'events2025',
  eyebrow: 'Events',
  heading: 'An eventful year',
  body: text('In 2025, the ROLLER team hit the road to connect with the incredible people who make the attractions industry thrive.'),
  background: 'darkBlue',
  centred: true,
  badges: [image('iaapa-event.png', 497, 124, 'IAAPA Brass Ring Award')],
};

export const bookingCalendarProps: BookingCalendarProps = {
  _key: 'loyaltyCalendar',
  heading: 'Turn one-time visitors into repeat guests',
  body: text('Schedule a call to see how ROLLER Loyalty grows repeat visits and revenue from your existing guests.'),
  calendarHeading: 'Select your date and time below',
  calendar: {
    defaultRegion: 'AMER',
    regions: [
      { region: 'AMER', bookingUrl: 'https://calendly.com/reachouttoroller/roller-meeting-loyalty' },
      { region: 'APAC', bookingUrl: 'https://calendly.com/reachouttoroller/roller-meeting-loyalty-apac' },
      { region: 'EMEA', bookingUrl: 'https://calendly.com/reachouttoroller/roller-meeting-loyalty-emea' },
    ],
  },
};
