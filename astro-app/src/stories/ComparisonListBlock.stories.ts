import type { Meta, StoryObj } from 'astrobook';
import ComparisonListBlock from '@components/ComparisonListBlock.astro';
import { paymentsComparisonListProps } from './comparisonList/fixtures';

const meta: Meta<typeof ComparisonListBlock> = {
  title: 'Comparison List',
  component: ComparisonListBlock,
};

export default meta;
type Story = StoryObj<typeof ComparisonListBlock>;

/**
 * Live /features/payment-processing-software: 8 items per column on light
 * blue. From 720px item N of each column shares one row height; narrower,
 * the ROLLER column stacks above Other Platforms.
 */
export const Payments: Story = {
  args: paymentsComparisonListProps,
};

/** Uneven columns (6 and 8): rows still line up; Studio warns the editor. */
export const UnevenColumns: Story = {
  args: {
    ...paymentsComparisonListProps,
    _key: 'uneven',
    rollerColumn: {
      ...paymentsComparisonListProps.rollerColumn,
      items: paymentsComparisonListProps.rollerColumn?.items?.slice(0, 6),
    },
  },
};

/** White section, no eyebrow or text. */
export const WhiteMinimal: Story = {
  args: {
    ...paymentsComparisonListProps,
    _key: 'white',
    eyebrow: undefined,
    text: undefined,
    background: 'white',
  },
};
