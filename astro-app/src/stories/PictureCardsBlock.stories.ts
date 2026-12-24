import type { Meta, StoryObj } from 'astrobook';
import PictureCardsBlock from '@components/PictureCardsBlock.astro';
import { offerCardsProps, featureCardsProps } from './pictureCards/fixtures';

const meta: Meta<typeof PictureCardsBlock> = {
  title: 'Picture Cards',
  component: PictureCardsBlock,
};

export default meta;
type Story = StoryObj<typeof PictureCardsBlock>;

/** Live /partner-program: bold title, button and link. */
export const Offer: Story = {
  args: offerCardsProps,
};

/** Live /partners/qubicaamf: centred heading, product pictures. */
export const Feature: Story = {
  args: featureCardsProps,
};
