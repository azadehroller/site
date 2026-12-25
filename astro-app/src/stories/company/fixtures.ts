/** Copy and images from the live careers page (roller.software), read 2026-12-26. */
import type { PhotoStripProps } from '@components/photoStrip/variants';
import type { LetterProps } from '@components/letter/variants';
import type { ContentTabsProps } from '@components/contentTabs/variants';
import type { LocationsProps } from '@components/locations/variants';
import type { OpenPositionsProps } from '@components/openPositions/variants';

const HUBFS = 'https://www.roller.software/hubfs';

const image = (path: string, width: number, height: number, alt = '') => ({
  _key: path,
  alt,
  asset: { url: `${HUBFS}/${path}`, metadata: { dimensions: { width, height } } },
});

export const photoStripProps: PhotoStripProps = {
  _key: 'careersPhotos',
  label: 'Life at ROLLER in photos',
  photos: [
    image('002WEB%20-%20OE%20Roller%20Candid%20-%20@daramunnis%203.jpg', 900, 600, 'Colleagues laughing together over coffee'),
    image('066WEB%20-%20OE%20Roller%20Candid%20-%20@daramunnis%201.jpg', 600, 600, 'A colleague waving on a video call'),
    image('DSC07659%201.jpg', 898, 600, 'A team meeting around a table'),
    image('031WEB%20-%20OE%20Roller%20Candid%20-%20@daramunnis%201.jpg', 900, 600, 'Colleagues in a meeting room, seen through glass'),
    image('053WEB%20-%20OE%20Roller%20Candid%20-%20@daramunnis.jpg', 900, 600, 'Colleagues playing a board game at the office'),
  ],
  paddingTop: 'small',
  paddingBottom: 'none',
};

export const letterProps: LetterProps = {
  _key: 'careersLetter',
  greetingImage: image('Heading%20(1).png', 650, 221, 'Hey there!'),
  text: [
    'Just a few words from me as you’re looking at our open positions...',
    'ROLLER is what it is today, because of the incredible people we have on our team. They are all extremely talented, humble, curious, driven, and most importantly, just great people to be around.',
    'If this resonates, we’d love to hear from you!',
  ].join('\n\n'),
  signatureImage: image('Frame%201321318196.png', 488, 144, 'Luke Finn, CEO and Founder'),
};

export const contentTabsProps: ContentTabsProps = {
  _key: 'careersTabs',
  label: 'Mission and values',
  tabs: [
    {
      _key: 'mission',
      label: 'Our mission',
      heading: 'Help us to improve guest experiences around the world',
      text: 'We’re on a mission to help businesses in the leisure and attractions industry to create experiences that bring joy and happiness to the world.',
      link: { label: 'Work with us', href: 'https://boards.greenhouse.io/roller', openInNewTab: true },
      images: [image('Our%20mission.png', 1280, 800)],
    },
    {
      _key: 'values',
      label: 'Our values',
      heading: 'Join a values-driven team',
      text: 'We believe great culture drives great performance.',
      link: { label: 'Learn about our values', href: '/about-us/values' },
      images: [
        image('keep-real.png', 267, 309, 'Keep it real'),
        image('grow.png', 288, 248, 'Go together'),
        image('Obsess%20over%20customer%20success%20(1).png', 429, 249, 'Obsess over customer success'),
        image('Live%20the%20dream%20(1).png', 221, 322, 'Live the dream'),
        image('Shake%20the%20tree%20(1).png', 229, 317, 'Shake the tree'),
        image('Make%20it%20happen%20(1).png', 367, 288, 'Make it happen'),
        image('Eat%20the%20frog%20(2).png', 356, 220, 'Eat the frog'),
        image('raise.png', 237, 244, 'Raise the bar'),
        image('play-the-infinite-game.png', 311, 250, 'Play the infinite game'),
      ],
    },
  ],
};

export const locationsProps: LocationsProps = {
  _key: 'careersLocations',
  heading: 'Where we work',
  statement:
    'Our distributed, global team spans 11 countries and supports customers in 33 around the world. As we continue to grow, we’re building a connected, collaborative culture that spans time zones and brings diverse perspectives together.',
  regions: [
    { _key: 'amer', name: 'AMER', text: 'San Francisco & Austin, USA · Costa Rica' },
    { _key: 'apac', name: 'APAC', text: 'Melbourne & Sydney, Australia' },
    { _key: 'emea', name: 'EMEA', text: 'London & Basingstoke, UK · Bosnia and Herzegovina' },
  ],
  mapImage: image('raw_assets/public/rolls-theme/images/map-big.svg', 1920, 845),
  mapImageSmall: image('raw_assets/public/rolls-theme/images/map-small.svg', 720, 460),
  awardsImage: image('raw_assets/public/rolls-theme/images/awards.svg', 594, 181, 'Financial Review BOSS Best Places to Work; Great Place to Work Certified in the USA and Australia'),
};

/** The jobs come from Greenhouse, so they change from day to day. */
export const openPositionsProps: OpenPositionsProps = {
  _key: 'careersJobs',
  heading: 'Open positions',
  text: 'Discover opportunities across our global offices and take the next step in your career journey with ROLLER.',
  link: { label: 'See all open positions', href: 'https://job-boards.greenhouse.io/roller', openInNewTab: true },
  boardToken: 'roller',
  jobsPerTab: 6,
  tabs: [
    {
      _key: 'gtm',
      label: 'GTM',
      departments: ['GTM'],
      text: 'Discover opportunities to connect customers with the right solutions and support their growth at every stage of the journey.',
      image: image('fi.png', 310, 280, 'RepVue award'),
    },
    { _key: 'corporate', label: 'Corporate', departments: ['Finance', 'People & Culture'] },
    { _key: 'tech', label: 'Tech', departments: ['Tech'] },
    { _key: 'none', label: 'No jobs, so not shown', departments: ['Nobody'] },
  ],
};
