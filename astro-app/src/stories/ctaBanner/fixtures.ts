import type { CtaBannerButton, CtaBannerProps } from '@components/ctaBanner/variants';

/*
 * Live roller.software homepage section "Run your business all from one
 * platform" (December 2026). Copy, links and button order from the live page;
 * the image is the same Sanity asset the homepage draft uses (loads from the
 * Sanity CDN), a copy of the live dashboard-2.png.
 */

export const dashboardImage = {
  asset: {
    _id: 'image-f3e8063bc7019c64172bc71d76589af40b585714-2000x1497-webp',
    url: 'https://cdn.sanity.io/images/rh0t6x75/production/f3e8063bc7019c64172bc71d76589af40b585714-2000x1497.webp',
    metadata: { dimensions: { width: 2000, height: 1497 } },
  },
  alt: 'ROLLER analytics dashboard showing repeat visitation, spend per head, revenue by day of the week, online sales revenue and revenue by sales channel',
};

const seeAllFeatures: CtaBannerButton = {
  _key: 'platformSeeAllFeatures',
  label: 'See all features',
  style: 'red',
  link: { href: 'https://www.roller.software/features' },
};

const viewPricing: CtaBannerButton = {
  _key: 'platformViewPricing',
  label: 'View pricing',
  style: 'outlined',
  link: { href: 'https://www.roller.software/pricing' },
};

export const homepageCtaBannerProps: CtaBannerProps = {
  _key: 'homePlatformCta',
  theme: 'light',
  background: 'whiteToLightBlue',
  textColor: 'navy',
  alignment: 'left',
  paddingTop: 'default',
  paddingBottom: 'none',
  eyebrow: { text: 'ALL-IN-ONE VENUE MANAGEMENT SOFTWARE', color: 'red' },
  heading: { text: 'Run your business all from one platform', level: 'h2' },
  text: 'Purpose-built for growing attractions businesses, ROLLER is a cloud-based solution that replaces multiple tools needed to operate effectively and deliver better guest experiences.',
  buttons: [seeAllFeatures, viewPricing],
  image: dashboardImage,
  imageLoading: 'lazy',
};

/** Same content, centred on navy with the hero's dark-theme buttons. */
export const darkCtaBannerProps: CtaBannerProps = {
  ...homepageCtaBannerProps,
  _key: 'darkCtaBanner',
  theme: 'dark',
  background: 'navy',
  textColor: 'white',
  alignment: 'center',
  eyebrow: { text: 'ALL-IN-ONE VENUE MANAGEMENT SOFTWARE', color: 'white' },
  buttons: [seeAllFeatures, { ...viewPricing, style: 'white' }],
};
