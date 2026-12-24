import type { Meta, StoryObj } from 'astrobook';
import WebinarHeroBlock from '@components/WebinarHeroBlock.astro';
import { heroProps } from './webinar/fixtures';

const meta: Meta<typeof WebinarHeroBlock> = {
  title: 'Webinar Hero',
  component: WebinarHeroBlock,
};

export default meta;
type Story = StoryObj<typeof WebinarHeroBlock>;

/** Live /business-growth-webinar: navy fade, the button opens a form popup. */
export const Standard: Story = { args: heroProps };

/** Live /self-service-experiences-webinar: white, small eyebrow, large title. */
export const Title: Story = {
  args: { ...heroProps, _key: 'title', design: 'title', background: 'white', h1: 'eyebrow' },
};

/** Live /from-airport-bowl-to-mega-city-webinar: moving light trails, blue button. */
export const LightStream: Story = {
  args: {
    ...heroProps,
    _key: 'stream',
    design: 'lightStream',
    eyebrow: undefined,
    button: { ...heroProps.button, style: 'blue' },
  },
};
