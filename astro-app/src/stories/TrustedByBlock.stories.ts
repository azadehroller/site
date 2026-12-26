import type { Meta, StoryObj } from 'astrobook';
import TrustedByBlock from '@components/TrustedByBlock.astro';
import { getStartedTrustedByProps, lightQuoteTrustedByProps } from './trustedBy/fixtures';

const meta: Meta<typeof TrustedByBlock> = {
  title: 'Trusted By Block',
  component: TrustedByBlock,
};

export default meta;
type Story = StoryObj<typeof TrustedByBlock>;

/** Live Get Started section. The logo wall is hidden below 768px, as on live. */
export const GetStartedTrustedBy: Story = {
  args: getStartedTrustedByProps,
};

/** Dark theme on navy: white text, red rule kept. */
export const DarkNavy: Story = {
  args: {
    ...getStartedTrustedByProps,
    _key: 'darkNavy',
    theme: 'dark',
    background: 'navy',
    paddingBottom: 'default',
  },
};

/** Logo wall also shown on phones, normal space below. */
export const ImageOnPhones: Story = {
  args: {
    ...getStartedTrustedByProps,
    _key: 'imageOnPhones',
    hideImageOnPhones: false,
    paddingBottom: 'default',
  },
};

/** No logo and no image: heading and quote text only. */
export const QuoteOnly: Story = {
  args: {
    ...getStartedTrustedByProps,
    _key: 'quoteOnly',
    quote: { ...getStartedTrustedByProps.quote, quoterLogo: null },
    image: null,
    paddingBottom: 'default',
  },
};

/** Long copy: German-length heading, name and role wrap without overflow. */
export const LongCopy: Story = {
  args: {
    ...getStartedTrustedByProps,
    _key: 'longCopy',
    heading: 'Über 3.500 Freizeiteinrichtungen weltweit vertrauen auf ROLLER',
    quote: {
      ...getStartedTrustedByProps.quote,
      quoterPosition: 'Leiterin Marketing und Kommunikation, Urban Planet Jump Deutschland',
    },
  },
};

/** Live /fr/commencer: blue line, round photo; logos in boxes on phones. */
export const LightQuote: Story = {
  args: lightQuoteTrustedByProps,
};
