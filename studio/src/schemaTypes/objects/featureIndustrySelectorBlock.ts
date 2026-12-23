import {defineField, defineType} from 'sanity'
import {ThLargeIcon} from '@sanity/icons/ThLarge'
import {
  FEATURE_INDUSTRY_SELECTOR_BACKGROUNDS,
  FEATURE_INDUSTRY_SELECTOR_DEFAULTS,
  FEATURE_INDUSTRY_SELECTOR_LIMITS,
  FEATURE_INDUSTRY_SELECTOR_CARD_STYLES,
  FEATURE_INDUSTRY_SELECTOR_PADDINGS,
  isFeatureLinksList,
  isIndexIndustryList,
  toSanityList,
} from '../../../../astro-app/src/components/featureIndustrySelector/options'

/**
 * Feature Industry Selector: the "TAILORED FOR YOUR INDUSTRY" card on feature
 * pages. Eyebrow, H2 and a sentence, then the industries of one global
 * Feature Industry List as icon links (a select and a button on phones).
 * Copy defaults are live's. Separate from the old Industry Selector block.
 * The industry pages use the same block for their feature links ("Explore
 * all of ROLLER's features"): card style "Feature links" with the Feature
 * links list. The industries index uses card style "Dark card" with the
 * Index list and a side graphic.
 */
export default defineType({
  name: 'featureIndustrySelectorBlock',
  title: 'Feature Industry Selector',
  type: 'object',
  icon: ThLargeIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'industryList',
      title: 'Industries',
      type: 'reference',
      group: 'content',
      to: [{type: 'featureIndustryList'}],
      description:
        'Which global list to show: the full list (19 industries) or the short list (13) on feature pages, the feature links (16) on industry pages, the index list (19, icons for dark backgrounds) on the industries index. Edit the lists under Globals.',
      validation: (Rule) => [
        Rule.required(),
        Rule.custom((value: {_ref?: string} | undefined, context) => {
          const parent = context.parent as {cardStyle?: string} | undefined
          return isFeatureLinksList(value?._ref) && parent?.cardStyle !== 'featureLinks'
            ? 'This is the Feature links list: set Card style (Layout tab) to "Feature links", as on the live industry pages. Other styles turn its 16 features into a select on phones.'
            : true
        }).warning(),
        // The Index list icons are drawn for dark backgrounds, the others for white cards.
        Rule.custom((value: {_ref?: string} | undefined, context) => {
          const parent = context.parent as {cardStyle?: string} | undefined
          if (!value?._ref) return true
          const isDark = parent?.cardStyle === 'dark'
          if (isDark === isIndexIndustryList(value._ref)) return true
          return isDark
            ? 'The dark card (Layout tab) needs the Index list: the icons of the other lists are drawn for a white card and are hard to see on dark blue.'
            : 'The Index list has icons for dark backgrounds: set Card style (Layout tab) to "Dark card", or pick another list.'
        }).warning(),
      ],
    }),
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      group: 'content',
      description: 'Optional short line above the heading.',
      initialValue: FEATURE_INDUSTRY_SELECTOR_DEFAULTS.eyebrow,
      validation: (Rule) => Rule.max(FEATURE_INDUSTRY_SELECTOR_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      description: 'Shown as an H2.',
      initialValue: FEATURE_INDUSTRY_SELECTOR_DEFAULTS.heading,
      validation: (Rule) => Rule.required().max(FEATURE_INDUSTRY_SELECTOR_LIMITS.headingMax),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 2,
      group: 'content',
      description: 'Optional. One sentence under the heading.',
      initialValue: FEATURE_INDUSTRY_SELECTOR_DEFAULTS.text,
      validation: (Rule) =>
        Rule.max(FEATURE_INDUSTRY_SELECTOR_LIMITS.textRecommendedMax).warning(
          `Keep it under ${FEATURE_INDUSTRY_SELECTOR_LIMITS.textRecommendedMax} characters.`,
        ),
    }),
    defineField({
      name: 'pickerLabel',
      title: 'Phone select label',
      type: 'string',
      group: 'content',
      description:
        'On phones the links become a select: this is its first line and its label for screen readers. The default ("Select your industry") is for industry lists: reword it for any other list (e.g. "Select a feature"; the Feature links list shows that until you do). Not shown with the "Feature links" style when the list has a closing link.',
      initialValue: FEATURE_INDUSTRY_SELECTOR_DEFAULTS.pickerLabel,
      // No "reword it" warning: the page already swaps the default label for
      // "Select a feature" when the list is the Feature links list, so a
      // warning would only nag on every industry page.
      validation: (Rule) => Rule.required().max(FEATURE_INDUSTRY_SELECTOR_LIMITS.pickerLabelMax),
    }),
    defineField({
      name: 'buttonLabel',
      title: 'Phone button label',
      type: 'string',
      group: 'content',
      description:
        'The button under the phone select that opens the chosen page ("Discover" by default). Not shown with the "Feature links" style when the list has a closing link.',
      initialValue: FEATURE_INDUSTRY_SELECTOR_DEFAULTS.buttonLabel,
      validation: (Rule) => Rule.required().max(FEATURE_INDUSTRY_SELECTOR_LIMITS.buttonLabelMax),
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Background image',
      type: 'image',
      group: 'layout',
      description:
        'Optional decorative image behind the card (live uses a wave or a polygon pattern). Shown as cover from the top, over the background colour. Decorative only: no alt text.',
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      description: 'Colour behind the card. Light blue is the band on most live industry pages; soft blue on the ones with a deeper tint (amusement, water parks).',
      options: {
        list: toSanityList(FEATURE_INDUSTRY_SELECTOR_BACKGROUNDS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: FEATURE_INDUSTRY_SELECTOR_DEFAULTS.background,
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(FEATURE_INDUSTRY_SELECTOR_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: FEATURE_INDUSTRY_SELECTOR_DEFAULTS.paddingTop,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      description:
        'Medium is live on most feature pages, with a Global Stats block (feature pages) after it. Small or None suit other stats designs (on live the two cards share one section).',
      options: {
        list: toSanityList(FEATURE_INDUSTRY_SELECTOR_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: FEATURE_INDUSTRY_SELECTOR_DEFAULTS.paddingBottom,
    }),
    defineField({
      name: 'cardStyle',
      title: 'Card style',
      type: 'string',
      group: 'layout',
      description:
        "Compact matches the live packages, pricing-strategy and guest-tabs pages: a smaller heading on phones and the industries straight under the text. Feature links matches the live industry pages: larger icons, and on phones only the list's closing link (e.g. \"See all features\"); the links are hidden there. Lists without a closing link keep the select on phones. Dark card matches the live industries index: white on dark blue, the heading beside the links on desktop; use it with the Index list.",
      options: {
        list: toSanityList(FEATURE_INDUSTRY_SELECTOR_CARD_STYLES),
        layout: 'radio',
      },
      initialValue: FEATURE_INDUSTRY_SELECTOR_DEFAULTS.cardStyle,
    }),
    defineField({
      name: 'sideGraphic',
      title: 'Side graphic',
      type: 'image',
      group: 'layout',
      description:
        'Optional illustration under the text of the dark card, up to 368px wide, on screens from 1024px only (SVG preferred). Decorative: no alt text.',
      options: {accept: 'image/svg+xml,image/png,image/webp'},
      hidden: ({parent, value}) => parent?.cardStyle !== 'dark' && !value,
    }),
  ],
  preview: {
    select: {heading: 'heading', list: 'industryList.title'},
    prepare({heading, list}: {heading?: string; list?: string}) {
      return {
        title: heading || 'Feature Industry Selector',
        subtitle: ['Industry selector', list].filter(Boolean).join(' · '),
        media: ThLargeIcon,
      }
    },
  },
})
