import {defineArrayMember, defineField, defineType} from 'sanity'
import {ThListIcon} from '@sanity/icons/ThList'
import {
  ITEM_LIST_DEFAULTS,
  ITEM_LIST_LAYOUTS,
  ITEM_LIST_LIMITS,
  toSanityList,
} from '../../../../astro-app/src/components/itemList/options'
import {blockImageField, blockLinkField, sectionSpaceFields} from './blockFields'

const LAYOUT_LABELS: Record<string, string> = Object.fromEntries(
  ITEM_LIST_LAYOUTS.map(({title, value}) => [value, title]),
)

const layoutOf = (parent: unknown) =>
  (parent as {layout?: string} | undefined)?.layout ?? ITEM_LIST_DEFAULTS.layout

/**
 * Item List: a heading and a short list of items in one of five layouts.
 * Live: /partners/integration, /partners/service, /partner-program and the
 * /professional-services pages.
 */
export default defineType({
  name: 'itemListBlock',
  title: 'Item List',
  type: 'object',
  icon: ThListIcon,
  fields: [
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      description:
        'Icons: icon and label in two columns. Tiers: titled rows in white on a dark picture. Split: heading left, items with links right. Icon rows: icon, title and text beside a picture. Icon columns: centred heading, then icon, title and text side by side on soft blue.',
      options: {list: toSanityList(ITEM_LIST_LAYOUTS), layout: 'radio'},
      initialValue: ITEM_LIST_DEFAULTS.layout,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      description: 'Optional short line above the heading.',
      validation: (Rule) => Rule.max(ITEM_LIST_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Shown as an H2.',
      validation: (Rule) => Rule.required().max(ITEM_LIST_LIMITS.headingMax),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 3,
      validation: (Rule) =>
        Rule.max(ITEM_LIST_LIMITS.textRecommendedMax).warning(
          `Keep it under ${ITEM_LIST_LIMITS.textRecommendedMax} characters.`,
        ),
    }),
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      description: 'Icons layout: the first half fills the left column.',
      validation: (Rule) => Rule.required().min(ITEM_LIST_LIMITS.itemsMin).max(ITEM_LIST_LIMITS.itemsMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'itemListItem',
          title: 'Item',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'image',
              description: 'Icons, Icon rows and Icon columns layouts only. Square, 96px or an SVG. Decorative.',
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required().max(ITEM_LIST_LIMITS.itemTitleMax),
            }),
            defineField({
              name: 'text',
              title: 'Text',
              type: 'text',
              rows: 3,
              validation: (Rule) =>
                Rule.max(ITEM_LIST_LIMITS.itemTextRecommendedMax).warning(
                  `Keep it under ${ITEM_LIST_LIMITS.itemTextRecommendedMax} characters.`,
                ),
            }),
            blockLinkField({name: 'link', title: 'Link', description: 'Split layout only.'}),
          ],
          preview: {select: {title: 'title', subtitle: 'text', media: 'icon'}},
        }),
      ],
    }),
    blockLinkField({
      name: 'link',
      title: 'Link',
      description: 'Optional, under the items: a text link, or a red button in the Icon columns layout.',
      hidden: ({parent}) => !['media', 'columns'].includes(layoutOf(parent)),
    }),
    blockImageField({
      name: 'image',
      title: 'Picture',
      description: 'Beside the text, on the right.',
      altHelp: 'What the picture shows. Leave empty when it is only decoration.',
      hidden: ({parent}) => layoutOf(parent) !== 'media',
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Background picture',
      type: 'image',
      description: 'Decorative and dark: the text on it is white. 1920px wide or more.',
      options: {hotspot: true},
      hidden: ({parent}) => layoutOf(parent) !== 'tiers',
    }),
    ...sectionSpaceFields(),
  ],
  preview: {
    select: {heading: 'heading', layout: 'layout'},
    prepare: ({heading, layout}: {heading?: string; layout?: string}) => ({
      title: heading || 'Item List',
      subtitle: `Item list · ${LAYOUT_LABELS[layout ?? ITEM_LIST_DEFAULTS.layout] ?? ''}`,
      media: ThListIcon,
    }),
  },
})
