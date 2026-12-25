import type { Meta, StoryObj } from 'astrobook';
import LaunchFeatureBlock from '@components/LaunchFeatureBlock.astro';
import { featureProps, highlights, imageProps } from './launch/fixtures';

const meta: Meta<typeof LaunchFeatureBlock> = {
  title: 'Launch Feature',
  component: LaunchFeatureBlock,
};

export default meta;
type Story = StoryObj<typeof LaunchFeatureBlock>;

export const Video: Story = { args: featureProps };

export const Image: Story = { args: { ...featureProps, ...imageProps, _key: 'image' } };

/** Live ROLLER iQ, November 2025. */
export const GradientWithHighlights: Story = { args: { ...featureProps, _key: 'iq', eyebrowColour: 'gradient', highlights } };

/** A long title keeps room for the tag; small phones use the given line breaks. */
export const LongTitle: Story = { args: { ...featureProps, _key: 'long', title: 'Channel Management, now with Reseller Portal', phoneTitle: 'Channel\nManagement,\nnow with\nReseller Portal', phoneTitleSize: 'small', textSize: 'small' } };
