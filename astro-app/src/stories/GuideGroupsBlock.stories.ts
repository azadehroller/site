import type { Meta, StoryObj } from 'astrobook';
import GuideGroupsBlock from '@components/GuideGroupsBlock.astro';
import { fecGuideGroups, fecGuideGroupsProps } from './guideGroups/fixtures';

const meta: Meta<typeof GuideGroupsBlock> = {
  title: 'Guide Groups',
  component: GuideGroupsBlock,
};

export default meta;
type Story = StoryObj<typeof GuideGroupsBlock>;

/**
 * Live /industries/family-entertainment-centers: "All" shows one card per
 * group, a group tab shows that group alone with every guide. Tabs: arrow
 * keys, Home, End. "More detail" is a native disclosure.
 */
export const FamilyEntertainmentCenters: Story = {
  args: fecGuideGroupsProps,
};

/** One group: no tabs. */
export const OneGroup: Story = {
  args: { ...fecGuideGroupsProps, _key: 'oneGroup', groups: fecGuideGroups.slice(0, 1) },
};

/**
 * Missing optional fields: no group icon (live trampoline hub: the panel stays
 * empty), no text, a guide without image or excerpt, and a guide eyebrow
 * (live featured resources).
 */
export const MissingOptionalFields: Story = {
  args: {
    ...fecGuideGroupsProps,
    _key: 'missingFields',
    groups: fecGuideGroups.slice(0, 2).map((group, index) => ({
      ...group,
      icon: index === 0 ? null : group.icon,
      text: index === 0 ? null : group.text,
      guideType: index === 0 ? 'document' : 'video',
      guides: group.guides?.slice(0, 2).map((guide, i) =>
        i === 0 ? { ...guide, image: null, excerpt: undefined } : { ...guide, eyebrow: 'ATTRACTIONS TOOLKIT' },
      ),
    })),
  },
};

/** German-length copy: labels, headline and guide titles wrap; the tab row scrolls sideways. */
export const LongCopy: Story = {
  args: {
    ...fecGuideGroupsProps,
    _key: 'longCopy',
    groups: fecGuideGroups.map((group) => ({
      ...group,
      label: `${group.label} UND MEHR`,
      headline: 'Kindergeburtstage einfacher buchen, profitabler gestalten und Ihren Gästen noch mehr Freude bereiten',
      guides: group.guides?.map((guide) => ({
        ...guide,
        title: 'Unwiderstehliche Partypakete für Familienfreizeitzentren: Ein umfassender Leitfaden für Betreiberinnen und Betreiber',
      })),
    })),
  },
};
