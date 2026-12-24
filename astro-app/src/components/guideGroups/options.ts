/**
 * Single source of truth for Guide Groups options.
 *
 * Read by the Astro component, the Storybook fixtures and the Sanity schema.
 *
 * The live roller.software `blog-group-cards` module, on four pages:
 * /industries/family-entertainment-centers, /blog/industries/roller-skating-rinks,
 * /blog/industries/trampoline-parks and /resources/featured. A row of filter
 * tabs ("All" plus one per group), then one card per group with its first
 * three guide links; "More detail" shows every guide with image and excerpt.
 *
 * Across the four pages: 4 or 5 groups of 2 to 8 guides, one icon type per
 * group (reports, articles, ebooks, videos, documents), a group without an
 * icon (trampoline), a link inside a group text (trampoline) and an eyebrow
 * on some guides (featured resources).
 */
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  resolveStandaloneTwoColumnPadding,
  toSanityList,
  type StandaloneTwoColumnPadding,
} from '../standaloneTwoColumn/options';

export { toSanityList };

type OptionValue<T extends readonly { value: string }[]> = T[number]['value'];

export const GUIDE_GROUPS_PADDINGS = STANDALONE_TWO_COLUMN_PADDINGS;

/** What the guides of a group are: sets the small icon on its links and images. */
export const GUIDE_GROUPS_TYPES = [
  { title: 'Article', value: 'article' },
  { title: 'Document', value: 'document' },
  { title: 'Report', value: 'report' },
  { title: 'Ebook', value: 'ebook' },
  { title: 'Video', value: 'video' },
] as const;

/** Editor limits, shared by schema validation and the component. */
export const GUIDE_GROUPS_LIMITS = {
  groupsMin: 1,
  groupsMax: 8,
  guidesMin: 1,
  guidesMax: 12,
  /** Links shown on the card before "More detail" (live: 3). */
  guidesOnCard: 3,
  /** Live labels reach 24 characters ("SMARTER PARTY OPERATIONS"). */
  labelMax: 40,
  /** Live headlines reach 94 characters. */
  headlineMax: 120,
  guideEyebrowMax: 40,
  /** Live titles reach 91 characters. */
  guideTitleMax: 120,
  /** Live excerpts reach 900 characters; the page shows the first 3 or 4 lines. */
  excerptRecommendedMax: 900,
} as const;

export const GUIDE_GROUPS_LABELS = {
  tabs: 'Filter guides by topic',
  all: 'All',
  more: 'More detail',
  less: 'Less detail',
  read: 'Read more',
} as const;

/** `srcset` widths and `sizes` of a guide image (630px wide at most, 48% of the row). */
export const GUIDE_GROUPS_IMAGE_WIDTHS = [400, 640, 960, 1280] as const;
export const GUIDE_GROUPS_IMAGE_SIZES = '(min-width: 1440px) 630px, (min-width: 768px) 48vw, calc(100vw - 64px)';

/** Group icon on live: 124 x 124 in a 304px soft blue panel. */
export const GUIDE_GROUPS_ICON_SIZE = 124;

/** Live: 24px above the tabs (built in), nothing more; about 80px below the cards. */
export const GUIDE_GROUPS_DEFAULTS = {
  type: 'article',
  paddingTop: 'none',
  paddingBottom: 'default',
} as const;

export type GuideGroupsType = OptionValue<typeof GUIDE_GROUPS_TYPES>;
export type GuideGroupsPadding = StandaloneTwoColumnPadding;

export const resolveGuideGroupsType = (value: string | null | undefined): GuideGroupsType =>
  GUIDE_GROUPS_TYPES.some((option) => option.value === value)
    ? (value as GuideGroupsType)
    : GUIDE_GROUPS_DEFAULTS.type;

export const resolveGuideGroupsPadding = resolveStandaloneTwoColumnPadding;
