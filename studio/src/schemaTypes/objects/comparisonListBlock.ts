import {defineArrayMember, defineField, defineType} from 'sanity'
import {SplitVerticalIcon} from '@sanity/icons/SplitVertical'
import {
  COMPARISON_LIST_BACKGROUNDS,
  COMPARISON_LIST_DEFAULTS,
  COMPARISON_LIST_HEADER_WIDTHS,
  COMPARISON_LIST_LIMITS,
  COMPARISON_LIST_PADDINGS,
  toSanityList,
} from '../../../../astro-app/src/components/comparisonList/options'

/** Item count of a column object, for the block's line-up warning. */
function itemCount(column: unknown): number {
  const items = (column as {items?: unknown} | undefined)?.items
  return Array.isArray(items) ? items.length : 0
}

/** One column: heading bar text and its items. */
function columnField({
  name,
  title,
  description,
  headingDefault,
}: {
  name: 'rollerColumn' | 'othersColumn'
  title: string
  description: string
  headingDefault: string
}) {
  return defineField({
    name,
    title,
    type: 'object',
    group: 'content',
    description,
    options: {collapsible: false},
    validation: (Rule) => Rule.required(),
    fields: [
      defineField({
        name: 'heading',
        title: 'Column heading',
        type: 'string',
        description: 'Shown as an H3 in the coloured bar.',
        initialValue: headingDefault,
        validation: (Rule) => Rule.required().max(COMPARISON_LIST_LIMITS.columnHeadingMax),
      }),
      defineField({
        name: 'items',
        title: 'Items',
        type: 'array',
        description: `${COMPARISON_LIST_LIMITS.itemsMin} to ${COMPARISON_LIST_LIMITS.itemsMax} short statements. On wide screens item 1 sits next to item 1 of the other column, and so on.`,
        of: [
          defineArrayMember({
            type: 'string',
            validation: (Rule) =>
              Rule.max(COMPARISON_LIST_LIMITS.itemRecommendedMax).warning(
                `Keep it under ${COMPARISON_LIST_LIMITS.itemRecommendedMax} characters.`,
              ),
          }),
        ],
        validation: (Rule) =>
          Rule.required().min(COMPARISON_LIST_LIMITS.itemsMin).max(COMPARISON_LIST_LIMITS.itemsMax),
      }),
    ],
  })
}

/**
 * Comparison List: "HOW WE COMPARE" on live
 * /features/payment-processing-software. Centred eyebrow, H2 and text, then
 * two columns: "ROLLER" (blue bar, a check per item) and "Other Platforms"
 * (dark navy bar, a cross per item). Feature pages only.
 */
export default defineType({
  name: 'comparisonListBlock',
  title: 'Comparison List',
  type: 'object',
  icon: SplitVerticalIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'layout', title: 'Layout'},
  ],
  validation: (Rule) =>
    Rule.custom((value) => {
      const block = value as {rollerColumn?: unknown; othersColumn?: unknown} | undefined
      const roller = itemCount(block?.rollerColumn)
      const others = itemCount(block?.othersColumn)
      return roller && others && roller !== others
        ? `The columns have ${roller} and ${others} items. Give both the same number so each pair lines up.`
        : true
    }).warning(),
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      group: 'content',
      description: 'Optional short line above the heading. Never a heading.',
      initialValue: COMPARISON_LIST_DEFAULTS.eyebrow,
      validation: (Rule) => Rule.max(COMPARISON_LIST_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      description: 'Shown centred as an H2.',
      validation: (Rule) => Rule.required().max(COMPARISON_LIST_LIMITS.headingMax),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Optional. A sentence or two under the heading.',
      validation: (Rule) =>
        Rule.max(COMPARISON_LIST_LIMITS.textRecommendedMax).warning(
          `Keep it under ${COMPARISON_LIST_LIMITS.textRecommendedMax} characters.`,
        ),
    }),
    columnField({
      name: 'rollerColumn',
      title: 'ROLLER column (checks)',
      description: 'Left column: blue heading bar and a green check next to each item.',
      headingDefault: COMPARISON_LIST_DEFAULTS.rollerHeading,
    }),
    columnField({
      name: 'othersColumn',
      title: 'Other platforms column (crosses)',
      description: 'Right column: dark navy heading bar and a red cross next to each item.',
      headingDefault: COMPARISON_LIST_DEFAULTS.othersHeading,
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(COMPARISON_LIST_BACKGROUNDS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: COMPARISON_LIST_DEFAULTS.background,
    }),
    defineField({
      name: 'headerWidth',
      title: 'Heading width',
      type: 'string',
      group: 'layout',
      description:
        'Width of the eyebrow, heading and text above the table. Narrow keeps them to the middle two thirds from tablet up, so a long heading wraps onto two lines (live playground page). Phones always use the full width.',
      options: {
        list: toSanityList(COMPARISON_LIST_HEADER_WIDTHS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: COMPARISON_LIST_DEFAULTS.headerWidth,
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(COMPARISON_LIST_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: COMPARISON_LIST_DEFAULTS.paddingTop,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(COMPARISON_LIST_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: COMPARISON_LIST_DEFAULTS.paddingBottom,
    }),
  ],
  preview: {
    select: {
      heading: 'heading',
      rollerHeading: 'rollerColumn.heading',
      othersHeading: 'othersColumn.heading',
      rollerItems: 'rollerColumn.items',
    },
    prepare({
      heading,
      rollerHeading,
      othersHeading,
      rollerItems,
    }: {
      heading?: string
      rollerHeading?: string
      othersHeading?: string
      rollerItems?: unknown[]
    }) {
      const count = Array.isArray(rollerItems) ? rollerItems.length : 0
      return {
        title: heading || 'Comparison List',
        subtitle: [
          'Comparison list',
          rollerHeading && othersHeading ? `${rollerHeading} vs ${othersHeading}` : undefined,
          count ? `${count} item${count === 1 ? '' : 's'} each` : undefined,
        ]
          .filter(Boolean)
          .join(' · '),
        media: SplitVerticalIcon,
      }
    },
  },
})
