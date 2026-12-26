import type { Meta, StoryObj } from 'astrobook';
import CtaBannerBlock from '@components/CtaBannerBlock.astro';
import { darkCtaBannerProps, homepageCtaBannerProps } from './ctaBanner/fixtures';

const meta: Meta<typeof CtaBannerBlock> = {
  title: 'CTA Banner Block',
  component: CtaBannerBlock,
};

export default meta;
type Story = StoryObj<typeof CtaBannerBlock>;

/** Live homepage: white-to-light-blue fade, dashboard on the bottom edge. */
export const HomepagePlatformCta: Story = {
  args: homepageCtaBannerProps,
};

/** Dark theme, centred, with the hero's red + white buttons. */
export const DarkCentred: Story = {
  args: darkCtaBannerProps,
};

/** No image: a plain call-to-action band with normal bottom spacing. */
export const WithoutImage: Story = {
  args: {
    ...homepageCtaBannerProps,
    _key: 'withoutImage',
    background: 'lightBlue',
    paddingBottom: 'default',
    image: undefined,
  },
};

/** One button, white background, H3 inside another section. */
export const SingleButtonH3: Story = {
  args: {
    ...homepageCtaBannerProps,
    _key: 'singleButton',
    background: 'white',
    heading: { text: 'Run your business all from one platform', level: 'h3' },
    buttons: homepageCtaBannerProps.buttons?.slice(0, 1),
  },
};

/** Long copy: German-length heading and text wrap without overflow. */
export const LongCopy: Story = {
  args: {
    ...homepageCtaBannerProps,
    _key: 'longCopy',
    eyebrow: { text: 'All-in-one-Managementsoftware für Freizeitattraktionen', color: 'red' },
    heading: { text: 'Führen Sie Ihr gesamtes Unternehmen über eine einzige Plattform', level: 'h2' },
    text: 'ROLLER wurde speziell für wachsende Freizeitunternehmen entwickelt: eine cloudbasierte Lösung, die zahlreiche Einzeltools ersetzt, die Sie für einen effizienten Betrieb benötigen, und bessere Gästeerlebnisse ermöglicht.',
  },
};

/** The button opens a Consensus demo in a dialog. */
export const ConsensusButton: Story = {
  args: {
    ...homepageCtaBannerProps,
    _key: 'consensusButton',
    buttons: [{ _key: 'demo', label: 'See a demo', action: 'consensus', consensusId: 's6aa88137' }],
  },
};
