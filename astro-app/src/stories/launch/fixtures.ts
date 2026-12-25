import type {
  LaunchFeatureProps,
  LaunchHeroProps,
  LaunchReleasesProps,
  LaunchReportsProps,
  LaunchUpdatesProps,
} from '@components/launch/variants';

const paragraph = (key: string, text: string) => ({
  _type: 'block',
  _key: key,
  style: 'normal',
  markDefs: [],
  children: [{ _type: 'span', _key: `${key}s`, text, marks: [] }],
});

const image = (alt = '') => ({ asset: { url: '/images/placeholder.webp' }, alt });
const icon = { asset: { url: '/images/launch/time.svg' } };
const video = { wistiaId: '2ui0m8ub8w', poster: image('Presenter in a studio') };

export const heroProps: LaunchHeroProps = {
  _key: 'hero',
  title: 'Product Launch',
  sideLine1: 'November',
  sideLine2: '2025',
  body: [paragraph('a', 'This November, intelligence becomes part of your everyday with three new capabilities built to lighten your workload.')],
  textWidth: 'half',
  video,
};

export const featureProps: LaunchFeatureProps = {
  _key: 'feature',
  eyebrow: 'Never miss a booking',
  eyebrowColour: 'blue',
  title: 'Guest Agent',
  tag: 'Visitor growth',
  body: [paragraph('a', 'Now in early access, Guest Agent answers inquiries and takes bookings by phone and chat, including party bookings after hours.')],
  textSize: 'normal',
  buttons: [
    { _key: 'a', label: 'Request early access', href: '/get-started', style: 'blue' },
    { _key: 'b', label: 'Learn more', href: '/features', style: 'white' },
  ],
  mediaType: 'video',
  video,
};

export const highlights = ['AI built for attractions', 'From data to insights in moments', 'Intelligence in your pocket'].map(
  (title, index) => ({ _key: `h${index}`, title, icon, text: 'Fast answers so you can make confident decisions without hours spent in reports.' }),
);

export const imageProps: Partial<LaunchFeatureProps> = { mediaType: 'image', image: image('Product screen'), video: null };

export const releasesProps: LaunchReleasesProps = {
  _key: 'releases',
  releases: ['November 2026', 'May 2026'].map((date, index) => ({
    _key: `r${index}`,
    eyebrow: date,
    title: index ? 'Intelligence in action' : 'Put automation to work',
    body: [paragraph('a', 'Capture bookings that would otherwise be missed, and free your team from manual tasks.')],
    features: [
      { _key: 'a', icon, title: 'Guest Agent', text: 'Answers inquiries and takes bookings by phone and chat' },
      { _key: 'b', icon, title: 'Workflows', text: 'Automate the tasks your team does every day' },
    ],
    link: { label: `Explore ${date}`, href: '/product-launch' },
    image: image(),
  })),
};

const links = (count: number) =>
  Array.from({ length: count }, (_, index) => ({ _key: `l${index}`, label: `Release note ${index + 1}`, href: 'https://example.com', openInNewTab: true }));

export const updatesProps: LaunchUpdatesProps = {
  _key: 'updates',
  layout: 'accordion',
  eyebrow: 'November 2026 product launch',
  title: 'And there’s more to explore…',
  body: [paragraph('a', 'Explore some of the latest enhancements below.')],
  groups: [
    { _key: 'a', title: 'Save time', icon: 'time', links: links(5) },
    { _key: 'b', title: 'Boost revenue', icon: 'money', links: links(4) },
    { _key: 'c', title: 'Guest experience', icon: 'heart', links: links(3) },
  ],
};

export const reportsProps: LaunchReportsProps = {
  _key: 'reports',
  eyebrow: 'From data to intelligence',
  title: 'The data behind every decision',
  body: [paragraph('a', 'What we build starts with what we know. Our research spans thousands of attraction venues and guests worldwide.')],
  reports: [
    { _key: 'a', title: '2026 Pulse Report', link: { label: 'Learn more', href: '/2026-pulse-report', openInNewTab: true } },
    { _key: 'b', title: 'Attractions Industry Benchmark Report', link: { label: 'Learn more', href: '/2026-benchmark-report', openInNewTab: true } },
  ],
  spaceAbove: 'normal',
};
