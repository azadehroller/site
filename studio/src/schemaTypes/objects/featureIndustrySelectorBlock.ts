import {defineField, defineType} from 'sanity'
import {ThLargeIcon} from '@sanity/icons/ThLarge'
import {
  FEATURE_INDUSTRY_SELECTOR_DEFAULTS,
  FEATURE_INDUSTRY_SELECTOR_LIMITS,
  FEATURE_INDUSTRY_SELECTOR_CARD_STYLES,
  FEATURE_INDUSTRY_SELECTOR_PADDINGS,
  toSanityList,
} from '../../../../astro-app/src/components/featureIndustrySelector/options'

/**
 * Feature Industry Selector: the "TAILORED FOR YOUR INDUSTRY" card on feature
 * pages. Eyebrow, H2 and a sentence, then the industries of one global
 * Feature Industry List as icon links (a select and a button on phones).
 * Copy defaults are live's. Separate from the old Industry Selector block.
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
      description: 'Which global list to show: the full list (19) or the short list (13). Edit the lists under Globals.',
      validation: (Rule) => Rule.required(),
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
      description: 'On phones the industries become a select: this is its first line and its label for screen readers.',
      initialValue: FEATURE_INDUSTRY_SELECTOR_DEFAULTS.pickerLabel,
      validation: (Rule) => Rule.required().max(FEATURE_INDUSTRY_SELECTOR_LIMITS.pickerLabelMax),
    }),
    defineField({
      name: 'buttonLabel',
      title: 'Phone button label',
      type: 'string',
      group: 'content',
      description: 'The button under the phone select that opens the chosen industry.',
      initialValue: FEATURE_INDUSTRY_SELECTOR_DEFAULTS.buttonLabel,
      validation: (Rule) => Rule.required().max(FEATURE_INDUSTRY_SELECTOR_LIMITS.buttonLabelMax),
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Background image',
      type: 'image',
      group: 'layout',
      description:
        'Optional decorative image behind the card (live uses a wave or a polygon pattern). Shown as cover from the top. Decorative only: no alt text. Empty: white.',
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
        'Compact matches the live packages, pricing-strategy and guest-tabs pages: a smaller heading on phones and the industries straight under the text.',
      options: {
        list: toSanityList(FEATURE_INDUSTRY_SELECTOR_CARD_STYLES),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: FEATURE_INDUSTRY_SELECTOR_DEFAULTS.cardStyle,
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
