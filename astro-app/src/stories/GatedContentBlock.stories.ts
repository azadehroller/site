import type { Meta, StoryObj } from 'astrobook';
import GatedContentBlock from '@components/GatedContentBlock.astro';
import { splitProps, stackedProps, storyMessage } from './report/fixtures';
import { storyImage } from './standaloneTwoColumn/fixtures';

const meta: Meta<typeof GatedContentBlock> = {
  title: 'Gated Content',
  component: GatedContentBlock,
};

export default meta;
type Story = StoryObj<typeof GatedContentBlock>;

/** Live /2025-water-park-trends-report: the eyebrow is the H1; sending the form opens the PDF. */
export const Split: Story = { args: splitProps };

/** Live /2026-bowling-trends: space between the list items. */
export const SplitLooseList: Story = {
  args: { ...splitProps, _key: 'looseList', listSpacing: 'loose' },
};

/** Live /guest-experience-playbook: heading across the page, image at its own size, no line. */
export const HeadingOnTop: Story = {
  args: {
    ...splitProps,
    _key: 'headingOnTop',
    layout: 'headingOnTop',
    imageSize: 'natural',
    eyebrow: 'GXS PLAYBOOK',
    heading: 'How to collect and action guest feedback to drive growth',
  },
};

/** Live /2025-pulse-report: centred, narrow form, full-width submit button. */
export const StackedNarrowForm: Story = {
  args: { ...stackedProps, formWidth: 'narrow', submitWidth: 'full' },
};

/** Live /2025-benchmark-report: light blue with a decorative image on the top edge. */
export const StackedTopImage: Story = {
  args: {
    ...stackedProps,
    _key: 'topImage',
    background: 'lightBlue',
    topImage: storyImage,
    eyebrowColor: 'red',
    submitColor: 'blue',
    spaceBelow: 'small',
  },
};

/** Live /2026-benchmark-report: left-aligned on dark blue, straight after a divider. */
export const StackedDarkBlue: Story = {
  args: {
    ...stackedProps,
    _key: 'darkBlue',
    background: 'darkBlue',
    align: 'start',
    eyebrowColor: 'brightBlue',
    submitColor: 'blue',
    submitWidth: 'phones',
    spaceAbove: 'none',
  },
};

/** Live /2026-pulse-report: bright blue. */
export const StackedBlue: Story = {
  args: {
    ...stackedProps,
    _key: 'blue',
    background: 'blue',
    align: 'start',
    eyebrowColor: 'paleBlue',
    submitColor: 'blue',
    submitWidth: 'phones',
  },
};

/** Sending the form shows a message with a link in its place. */
export const ThanksMessage: Story = {
  args: { ...splitProps, _key: 'thanks', afterSubmit: storyMessage },
};

/** No eyebrow, text or image. */
export const MissingOptionalFields: Story = {
  args: { _key: 'missing', heading: 'Your step-by-step checklist', form: splitProps.form },
};
