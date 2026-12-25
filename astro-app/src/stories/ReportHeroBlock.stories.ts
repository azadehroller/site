import type { Meta, StoryObj } from 'astrobook';
import ReportHeroBlock from '@components/ReportHeroBlock.astro';
import { reportHeroProps, storyForm, storyMessage } from './report/fixtures';
import { storyImage } from './standaloneTwoColumn/fixtures';

const meta: Meta<typeof ReportHeroBlock> = {
  title: 'Report Hero',
  component: ReportHeroBlock,
};

export default meta;
type Story = StoryObj<typeof ReportHeroBlock>;

/** Live /2025-benchmark-report: the eyebrow is the H1, the image touches the bottom edge. */
export const NavyGradient: Story = {
  args: { ...reportHeroProps, image: storyImage, imagePosition: 'flush' },
};

/** Live /2025-pulse-report: a decorative picture behind the text, purple button. */
export const DarkBlue: Story = {
  args: {
    ...reportHeroProps,
    _key: 'darkBlue',
    background: 'darkBlue',
    backgroundImage: { asset: { url: '/images/report/report-smoke-still.webp' }, alt: '' },
    eyebrowColor: 'violet',
    headingSize: 'small',
    h1: 'heading',
    button: { label: 'Get your copy', style: 'purple', action: 'link', href: '#form' },
  },
};

/** Live /2026-benchmark-report: drifting smoke, still with reduced motion. */
export const BlueGlow: Story = {
  args: {
    ...reportHeroProps,
    _key: 'blueGlow',
    background: 'blueGlow',
    eyebrowColor: 'brightBlue',
    headingSize: 'medium',
    h1: 'heading',
    button: { label: 'Get your copy', style: 'paleBlue', action: 'link', href: '#form' },
  },
};

/** Live /2026-pulse-report: circles rise from below, still with reduced motion. */
export const RisingGlow: Story = {
  args: {
    ...reportHeroProps,
    _key: 'risingGlow',
    background: 'risingGlow',
    eyebrowColor: 'sky',
    headingSize: 'xLarge',
    h1: 'heading',
    button: { label: 'Get your copy', style: 'ink', action: 'link', href: '#form' },
  },
};

/**
 * Live /2027-benchmark-report: a moving row of picture cards. It pauses on
 * hover, has arrows from 768px and a Pause button on keyboard focus.
 */
export const PictureCards: Story = {
  args: {
    ...reportHeroProps,
    _key: 'cards',
    background: 'cardsGlow',
    eyebrowColor: 'sky',
    headingSize: 'xLarge',
    h1: 'heading',
    button: { label: 'Get your free copy', style: 'blue', action: 'link', href: '#form' },
    cards: Array.from({ length: 5 }, (_, index) => ({
      ...storyImage,
      _key: `card${index}`,
      alt: `Report card ${index + 1}`,
    })),
  },
};

/** Live /chatgpt-ebook: the button opens the form in a popup, which then shows a message with a link. */
export const WhiteWithFormPopup: Story = {
  args: {
    ...reportHeroProps,
    _key: 'white',
    background: 'white',
    image: storyImage,
    button: {
      label: 'Download the eBook now',
      style: 'red',
      action: 'form',
      form: storyForm,
      afterSubmit: storyMessage,
    },
  },
};

/** Only a heading: no empty gaps. */
export const HeadingOnly: Story = {
  args: { _key: 'headingOnly', heading: '2025 Attractions Industry Benchmark Report' },
};
