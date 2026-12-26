import type { Meta, StoryObj } from 'astrobook';
import CtaBandBlock from '@components/CtaBandBlock.astro';
import { getStartedCtaBandProps, guideCtaBandProps, reportCtaBandProps } from './ctaBand/fixtures';

const meta: Meta<typeof CtaBandBlock> = {
  title: 'CTA Band',
  component: CtaBandBlock,
};

export default meta;
type Story = StoryObj<typeof CtaBandBlock>;

/**
 * Live Get Started closing band: soft blue, navy text, navy button (the
 * default button colour, #033180 / --primary-50). Copy left,
 * button right; narrow the viewport and the button drops under the text, then
 * spans the row on phones.
 */
export const GetStartedSoftBlue: Story = {
  args: getStartedCtaBandProps,
};

/** Light blue (#F5F8FF) theme. */
export const LightBlue: Story = {
  args: { ...getStartedCtaBandProps, _key: 'lightBlue', theme: 'lightBlue' },
};

/** Navy theme: white text, white focus ring; the navy button shows white. */
export const Navy: Story = {
  args: { ...getStartedCtaBandProps, _key: 'navy', theme: 'navy' },
};

/** Dark blue theme: white text and a white focus ring. */
export const DarkBlue: Story = {
  args: { ...getStartedCtaBandProps, _key: 'darkBlue', theme: 'darkBlue' },
};

/** Red button option (on the default soft blue theme). */
export const RedButton: Story = {
  args: { ...getStartedCtaBandProps, _key: 'redButton', buttonColour: 'red' },
};

/** Blue button option (the /industries index). */
export const BlueButton: Story = {
  args: { ...getStartedCtaBandProps, _key: 'blueButton', buttonColour: 'blue' },
};

/** Heading and button only. */
export const NoText: Story = {
  args: { ...getStartedCtaBandProps, _key: 'noText', text: undefined },
};

/** German-length copy: long heading wraps, button keeps its size. */
export const LongCopy: Story = {
  args: {
    ...getStartedCtaBandProps,
    _key: 'longCopy',
    heading: 'Führen Sie Ihr gesamtes Freizeitunternehmen über eine einzige Plattform',
    text: 'ROLLER wurde für wachsende Freizeiteinrichtungen entwickelt und ersetzt als Cloud-Lösung zahlreiche Einzelwerkzeuge, damit Sie effizient arbeiten und Ihren Gästen bessere Erlebnisse bieten.',
    button: { label: 'Jetzt kostenlose Demo buchen', href: '#book-a-demo' },
  },
};

/** 30-character label (the maximum): at 320px it wraps inside the full-width pill. */
export const LongButtonLabel: Story = {
  args: {
    ...getStartedCtaBandProps,
    _key: 'longButtonLabel',
    button: { label: 'Kostenlose Produktdemo buchen!', href: '#book-a-demo' },
  },
};

/** Live industry sub-pages: wider text, lines that fill the width, 48px more under the text. */
export const WideExtraSpace: Story = {
  args: {
    ...getStartedCtaBandProps,
    _key: 'wideExtraSpace',
    copyWidth: 'wide',
    headingWrap: 'fill',
    extraSpaceBelow: true,
  },
};

/** Live guide pages: picture on half of the band, buttons under the text. */
export const Picture: Story = { args: guideCtaBandProps };

/** Picture on the left, with an eyebrow and a separate phone picture. */
export const PictureLeft: Story = { args: reportCtaBandProps };

/** The second button opens a Consensus demo in a dialog. */
export const ConsensusButton: Story = {
  args: {
    ...getStartedCtaBandProps,
    _key: 'consensusButton',
    secondButton: { label: 'See a demo', action: 'consensus', consensusId: 's6aa88137' },
  },
};
