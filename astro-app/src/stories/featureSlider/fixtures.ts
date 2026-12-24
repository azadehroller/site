import type { FeatureSliderProps, FeatureSliderSlide } from '@components/featureSlider/variants';

/**
 * Live roller.software feature-page sliders (copy, alt text, links and
 * images as live shows them, read 2026-12-16). Images are live's HubSpot
 * files at 1248 x 520 until the pages are built in Sanity (batch F5).
 */
const HUBFS = 'https://www.roller.software/hs-fs/hubfs';

/** [file on HubSpot, alt, title, text, link label, link] */
type Row = [string, string, string, string, string, string];

const toSlides = (prefix: string, rows: Row[]): FeatureSliderSlide[] =>
  rows.map(([file, alt, title, text, linkLabel, linkHref], index) => ({
    _key: `${prefix}${index + 1}`,
    image: {
      asset: {
        url: `${HUBFS}/${file}?width=1248&height=520&name=${file}`,
        metadata: { dimensions: { width: 1248, height: 520 } },
      },
      alt,
    },
    title,
    text,
    linkLabel,
    linkHref,
  }));

/**
 * /features/pos. Live's third text ends at "make your attraction": the
 * apostrophe in "attraction's" breaks live's HTML attribute. Kept as live.
 */
export const posSlides = toSlides('pos', [
  [
    'Easy-to-Use-POS-System-1.png',
    'Easy-to-Use-POS-System',
    'Modern, user-friendly interface',
    'Easy-to-use POS software designed for team members of all skill levels, to get up and running quickly without hours of training (especially important for transient staff)!',
    'Take a tour',
    'https://academy.roller.software/pos-operator/introduction-to-pos',
  ],
  [
    'Membership%20discount.png',
    'Membership discount',
    'Delight your guests with discounts',
    'Offer promotions to venue guests to drive repeat visitation and foster loyalty. Discount tickets and redeem membership benefits in just a few clicks from POS.',
    'Get started',
    'https://www.roller.software/get-started/',
  ],
  [
    'Cloud-based%20POS-1-2.png',
    'Cloud-based POS',
    'Cloud-based convenience',
    'Never miss a beat. Check in on your point of sale activity from anywhere, any time. See what’s selling, what’s not, and make your attraction',
    'Read more',
    'https://www.roller.software/features/point-of-sale-reports',
  ],
]);

export const guestFeedbackSlides = toSlides('feedback', [
  [
    '01.%20Analyze%20%26%20report_16_9.png',
    'Analyze & report',
    'Analyze your guest experience',
    'With clear, actionable reporting you’ll know exactly what your guests loved about your venue and where there’s room for improvement.',
    'Get a demo',
    'https://www.roller.software/get-started/',
  ],
  [
    '02.%20Daily%20Email_16_9.png',
    'Email alerts',
    'Email alerts',
    'Receive daily and monthly snapshots of your results to keep your guest experience front of mind and monitor trends.',
    'Get started',
    'https://www.roller.software/get-started/',
  ],
  [
    '03.%20Compare%20host%20performance_16_9.png',
    'Compare host performance',
    'Compare party host performance',
    'Discover who’s creating exceptional guest experiences by tracking the performance of your staff hosting party and group bookings.',
    'Find out more',
    'https://www.roller.software/get-started/',
  ],
]);

export const mobileOrderingSlides = toSlides('fnb', [
  [
    '2.%20Scan.%20Order.%20Pay..png',
    'Scan. Order. Pay.',
    'Scan. Order. Pay.',
    'Provide a hassle-free dining experience! Guests simply scan the QR code at their table to order from their phone in minutes. Boost spend per head by offering contextual add-ons.',
    'Learn more',
    'https://www.roller.software/get-started/',
  ],
  [
    '3.%20Simple%20checkout%20set-up-1.png',
    '3. Simple checkout set-up-1',
    'Simple checkout set-up',
    'Build your food and beverage checkout in a few clicks and tailor it to suit your venue. Customize branding, set tipping options, configure table service or counter pickup, and allow guests to redeem discount codes.',
    'Get started',
    'https://www.roller.software/get-started/',
  ],
  [
    '4.%20Enable%20easy%20menu%20browsing.png',
    'Enable easy menu browsing',
    'Enable easy menu browsing',
    'Tag your products to group menu items into categories like drinks, kids menu, smaller bites, and larger menu items. When guests can easily find what they need, you can serve them faster.',
    'Book a demo',
    'https://www.roller.software/get-started/',
  ],
]);

export const multiVenueSlides = toSlides('hq', [
  [
    'hq-redemption-membership.webp',
    'Recognize members at every venue',
    'Recognize members at every venue',
    'Members enjoy their benefits wherever they visit. And staff instantly see status and entitlements, so every returning member gets a personal experience.',
    'Learn more',
    'https://www.roller.software/get-started/',
  ],
  [
    'hq-redemption-gift-card.webp',
    'Manage gift cards across your venues',
    'Manage gift cards across your venues',
    'Guests can redeem gift cards at any venue, while centralized reporting gives visibility into which location they’re issued and redeemed.',
    'Get started',
    'https://www.roller.software/get-started/',
  ],
  [
    'hq-redemption-discount-control.webp',
    'Control where offers are redeemed',
    'Control where offers are redeemed',
    'Run centralized promotions across your venues, keeping redemption simple for guests and easy to manage for your team.',
    'Book a demo',
    'https://www.roller.software/get-started/',
  ],
]);

/** Live /features/pos: soft blue, 16px text, 72px above the slides. */
export const posSliderProps: FeatureSliderProps = {
  _key: 'posSlider',
  eyebrow: 'POINT OF SALE SYSTEM',
  heading: 'POS technology that saves your venue time',
  text: 'ROLLER’s flexible, powerful POS ticketing solution helps you increase revenue, save time, and improve the guest experience.',
  slides: posSlides,
  background: 'softBlue',
  textSize: 'normal',
  slidesGap: 'large',
  paddingTop: 'default',
  paddingBottom: 'default',
};

/** Live /features/guest-feedback-software: white, 18px text, 72px above the slides. */
export const guestFeedbackSliderProps: FeatureSliderProps = {
  _key: 'guestFeedbackSlider',
  eyebrow: 'DATA-DRIVEN INSIGHTS',
  heading: 'Powerful insights that you can action, fast',
  text: "Guest surveys will give you the data you need to evaluate your team's performance, increase staff on days with longer queue times, improve your facilities, and attract a larger number of guests. The aggregated Guest Experience Score provides a single metric for your business to track the guest experience at both an individual guest and business level over time.",
  slides: guestFeedbackSlides,
  background: 'white',
  textSize: 'large',
  slidesGap: 'large',
  paddingTop: 'default',
  paddingBottom: 'default',
};

/** Live /features/mobile-food-and-beverage-ordering: soft blue, no text, 24px above the slides. */
export const mobileOrderingSliderProps: FeatureSliderProps = {
  _key: 'mobileOrderingSlider',
  eyebrow: 'EASY-TO-USE CHECKOUT',
  heading: 'A recipe for success',
  slides: mobileOrderingSlides,
  background: 'softBlue',
  textSize: 'large',
  slidesGap: 'small',
  paddingTop: 'default',
  paddingBottom: 'default',
};

/** Live /features/multi-venue-management: soft blue, no text, 24px above the slides. */
export const multiVenueSliderProps: FeatureSliderProps = {
  _key: 'multiVenueSlider',
  eyebrow: 'REDEEM ACROSS YOUR BRAND',
  heading: 'One connected experience across your venues',
  slides: multiVenueSlides,
  background: 'softBlue',
  textSize: 'large',
  slidesGap: 'small',
  paddingTop: 'default',
  paddingBottom: 'default',
};

/**
 * Live roller.software/solutions/enterprise slider (read 2026-12-24). Live
 * serves these pictures at 923 x 520.
 */
export const enterpriseSliderProps: FeatureSliderProps = {
  _key: 'enterpriseSlider',
  eyebrow: 'Robust features you can trust',
  heading: 'Better business growth at your fingertips',
  text: 'Realize your full potential with a cloud-based venue management platform designed to empower the creators of unforgettable experiences.',
  slides: toSlides('enterprise', [
    [
      'your-brand-your-way.png',
      'ROLLER venue settings with brand options',
      'Your brand, your way',
      'Opt for an all-in-one approach, or choose from the powerful features you need. Plus, ROLLER’s open APIs and integrations allow you to customize your experience even further.',
      'Learn more',
      '/get-started',
    ],
    [
      'multi-site-done-right.png',
      'Updating one product across several venues in ROLLER',
      'Multi-site done right',
      'Perfection from location one to 100 (and beyond). With a cloud-based platform and multi-site management, you can make changes across locations instantly, streamline admin, and reduce human error.',
      'Learn more',
      '/get-started',
    ],
    [
      'Easy-onboarding@1.5x.png',
      'ROLLER onboarding steps',
      'We’re invested in you',
      'We offer 24/7 priority support to keep your venue ready to transact, and your dedicated customer success manager ensures you have everything you need to succeed.',
      'Learn more',
      '/get-started',
    ],
  ]).map((slide) => ({
    ...slide,
    image: {
      ...slide.image,
      asset: { ...slide.image?.asset, metadata: { dimensions: { width: 923, height: 520 } } },
    },
  })),
  background: 'darkBlue',
  headingSize: 'medium',
  textSize: 'normal',
  slidesGap: 'large',
};
