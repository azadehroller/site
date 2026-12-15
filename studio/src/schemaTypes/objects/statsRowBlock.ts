import {defineArrayMember, defineType, defineField} from 'sanity'
import {BarChartIcon} from '@sanity/icons/BarChart'
import {
  STATS_ROW_BACKGROUNDS,
  STATS_ROW_DEFAULTS,
  STATS_ROW_LIMITS,
  STATS_ROW_PADDINGS,
  STATS_ROW_THEMES,
  toSanityList,
} from '../../../../astro-app/src/components/statsRow/options'
import {ThemeAwareStatsRowBackgroundInput} from '../../components/ThemeAwareOptionsInput'

const BACKGROUND_LABELS: Record<string, string> = Object.fromEntries(
  STATS_ROW_BACKGROUNDS.map(({title, value}) => [value, title]),
)

/**
 * Stats Row: 2 to 4 stats, each a typed figure over a short label (live
 * roller.software/get-started stats row). No heading. Numbers are text, so
 * editors type them exactly as shown ("1.5x larger", "-40%"). Colours and
 * spacing use the same constrained lists as the other new blocks.
 */
export default defineType({
  name: 'statsRowBlock',
  title: 'Stats Row',
  type: 'object',
  icon: BarChartIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'items',
      title: 'Stats',
      type: 'array',
      group: 'content',
      description: `${STATS_ROW_LIMITS.itemsMin} to ${STATS_ROW_LIMITS.itemsMax} stats, shown in this order. Side by side on wide screens, stacked on smaller ones.`,
      of: [
        defineArrayMember({
          name: 'statsRowItem',
          title: 'Stat',
          type: 'object',
          fields: [
            defineField({
              name: 'number',
              title: 'Number',
              type: 'string',
              description:
                'The figure, typed exactly as it should appear, e.g. "1.5x larger", "50%" or "-40%". Shown large and bold.',
              validation: (Rule) => Rule.required().max(STATS_ROW_LIMITS.numberMax),
            }),
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              description: 'What the figure measures, e.g. "Basket size". Shown under the number.',
              validation: (Rule) => Rule.required().max(STATS_ROW_LIMITS.labelMax),
            }),
          ],
          preview: {
            select: {title: 'number', subtitle: 'label'},
            prepare({title, subtitle}) {
              return {title: title || 'Stat', subtitle, media: BarChartIcon}
            },
          },
        }),
      ],
      validation: (Rule) =>
        Rule.required().min(STATS_ROW_LIMITS.itemsMin).max(STATS_ROW_LIMITS.itemsMax),
    }),
    defineField({
      name: 'theme',
      title: 'Theme',
      type: 'string',
      group: 'layout',
      description:
        'Light theme uses navy text on a light background, dark theme white text on a dark one. The background list follows the theme.',
      options: {
        list: toSanityList(STATS_ROW_THEMES),
        layout: 'radio',
      },
      initialValue: STATS_ROW_DEFAULTS.theme,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      description:
        'Soft blue (#EBF2FE) is the colour of the stats row on the live Get Started page. Light blue (#F5F8FF) is the paler one used by the sections above it.',
      options: {
        list: toSanityList(STATS_ROW_BACKGROUNDS),
        layout: 'radio',
      },
      initialValue: STATS_ROW_DEFAULTS.background,
      validation: (Rule) => Rule.required(),
      components: {input: ThemeAwareStatsRowBackgroundInput},
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(STATS_ROW_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: STATS_ROW_DEFAULTS.paddingTop,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(STATS_ROW_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: STATS_ROW_DEFAULTS.paddingBottom,
    }),
    defineField({
      name: 'noSpaceAboveOnPhones',
      title: 'No space above on phones',
      type: 'boolean',
      group: 'layout',
      description:
        'Below 768px wide the stats start right under the section above, as on the live page (each stat has its own padding).',
      initialValue: STATS_ROW_DEFAULTS.noSpaceAboveOnPhones,
    }),
  ],
  preview: {
    select: {
      firstNumber: 'items.0.number',
      firstLabel: 'items.0.label',
      items: 'items',
      background: 'background',
    },
    prepare({firstNumber, firstLabel, items, background}) {
      const count = Array.isArray(items) ? items.length : 0
      return {
        title: firstNumber ? `${firstNumber} ${firstLabel ?? ''}`.trim() : 'Stats Row',
        subtitle: [
          'Stats row',
          `${count} ${count === 1 ? 'stat' : 'stats'}`,
          BACKGROUND_LABELS[background] || BACKGROUND_LABELS[STATS_ROW_DEFAULTS.background],
        ].join(' · '),
        media: BarChartIcon,
      }
    },
  },
})
