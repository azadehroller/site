import type { Meta, StoryObj } from 'astrobook';
import LetterBlock from '@components/LetterBlock.astro';
import { letterProps } from './company/fixtures';

const meta: Meta<typeof LetterBlock> = {
  title: 'Letter',
  component: LetterBlock,
};

export default meta;
type Story = StoryObj<typeof LetterBlock>;

/** Live /people-and-culture/careers-jobs. */
export const Default: Story = {
  args: letterProps,
};

/** Text only. */
export const WithoutPictures: Story = {
  args: { ...letterProps, greetingImage: null, signatureImage: null },
};
