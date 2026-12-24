import type { Meta, StoryObj } from 'astrobook';
import ReviewBadgesBlock from '@components/ReviewBadgesBlock.astro';
import { globalReviewBadges, homepageReviewBadgesProps } from './reviewBadges/fixtures';

const meta: Meta<typeof ReviewBadgesBlock> = {
  title: 'Review Badges Block',
  component: ReviewBadgesBlock,
};

export default meta;
type Story = StoryObj<typeof ReviewBadgesBlock>;

/** Live homepage: centred card on light blue. Each badge links to its review site (new tab). */
export const HomepageCard: Story = {
  args: homepageReviewBadgesProps,
};

/** Plain layout, left aligned on white, as on a landing page. */
export const PlainLeft: Story = {
  args: {
    ...homepageReviewBadgesProps,
    _key: 'plainLeft',
    layout: 'plain',
    alignment: 'left',
    background: 'white',
  },
};

/** Plain layout, centred: four badges across on phones, one row from tablet. */
export const PlainCentred: Story = {
  args: {
    ...homepageReviewBadgesProps,
    _key: 'plainCentred',
    layout: 'plain',
    alignment: 'center',
    background: 'white',
  },
};

/** Dark theme card on navy. */
export const DarkNavy: Story = {
  args: {
    ...homepageReviewBadgesProps,
    _key: 'darkNavy',
    theme: 'dark',
    background: 'navy',
    textColor: 'white',
    eyebrow: { text: 'USER REVIEWS', color: 'white' },
  },
};

/** Badges only: no copy, the section is named "Customer review awards" for screen readers. */
export const BadgesOnly: Story = {
  args: {
    ...homepageReviewBadgesProps,
    _key: 'badgesOnly',
    eyebrow: undefined,
    heading: undefined,
    text: undefined,
  },
};

/** Three badges, one without a link (renders as a plain image). */
export const ThreeBadgesOneUnlinked: Story = {
  args: {
    ...homepageReviewBadgesProps,
    _key: 'threeBadges',
    badgeSet: {
      ...globalReviewBadges,
      badges: (globalReviewBadges.badges ?? [])
        .slice(0, 3)
        .map((badge, index) => (index === 2 ? { ...badge, href: undefined } : badge)),
    },
  },
};
