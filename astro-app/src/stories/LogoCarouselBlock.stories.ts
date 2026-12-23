import type { Meta, StoryObj } from 'astrobook';
import LogoCarouselBlock from '@components/LogoCarouselBlock.astro';
import {
  globalLogoSet,
  homepageLogoCarouselProps,
  lightLogoCarouselProps,
} from './logoCarousel/fixtures';

const meta: Meta<typeof LogoCarouselBlock> = {
  title: 'Logo Carousel Block',
  component: LogoCarouselBlock,
};

export default meta;
type Story = StoryObj<typeof LogoCarouselBlock>;

/**
 * Live homepage, dark. "Visitor's region": Storybook has no visitor country,
 * so it shows the fallback region (AMER). Turn on reduced motion in your OS
 * to see the static grid; the Pause button appears while the logos move.
 */
export const HomepageDark: Story = {
  args: homepageLogoCarouselProps,
};

/** Light theme with "One colour": white (dark-background) artwork shown as dark silhouettes. Feature pages use Original with the light logo set. */
export const Light: Story = {
  args: lightLogoCarouselProps,
};

/** "Feature page" size: the smaller logo strip on the live feature pages. */
export const FeaturePage: Story = {
  args: { ...lightLogoCarouselProps, _key: 'featurePage', style: 'feature' },
};

/** Regional example: what a visitor from the United Kingdom sees. */
export const RegionUk: Story = {
  args: { ...homepageLogoCarouselProps, _key: 'regionUk', region: 'uk' },
};

export const RegionApac: Story = {
  args: { ...homepageLogoCarouselProps, _key: 'regionApac', region: 'apac' },
};

export const RegionEmea: Story = {
  args: { ...homepageLogoCarouselProps, _key: 'regionEmea', region: 'emea' },
};

/** Centred heading on light blue, as on a landing page. */
export const CentredLightBlue: Story = {
  args: {
    ...lightLogoCarouselProps,
    _key: 'centredLightBlue',
    background: 'lightBlue',
    alignment: 'center',
  },
};

/** Empty heading: falls back to the global logo set's own title. */
export const LogoSetTitle: Story = {
  args: { ...homepageLogoCarouselProps, _key: 'logoSetTitle', heading: { level: 'h2' } },
};

/** A region with no logos falls back to AMER instead of an empty section. */
export const EmptyRegionFallsBack: Story = {
  args: {
    ...homepageLogoCarouselProps,
    _key: 'emptyRegion',
    region: 'uk',
    logoSet: { ...globalLogoSet, logos: { ...globalLogoSet.logos, uk: [] } },
  },
};

/** Strip starts and ends 32px further in from 768px (live industry sub-pages). */
export const Inset: Story = {
  args: { ...lightLogoCarouselProps, _key: 'inset', style: 'feature', inset: true },
};
