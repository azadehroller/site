import {defineArrayMember, defineType, defineField} from 'sanity'
import {BarChartIcon} from '@sanity/icons/BarChart'
import {
  STATS_ROW_BACKGROUNDS,
  STATS_ROW_DEFAULTS,
  STATS_ROW_FIGURE_SIZES,
  STATS_ROW_LAYOUTS,
  STATS_ROW_LIMITS,
  STATS_ROW_PADDINGS,
  STATS_ROW_THEMES,
  resolveStatsRowLayout,
  resolveStatsRowTheme,
  statsRowAllowsBackgroundImage,
  toSanityList,
} from '../../../../astro-app/src/components/statsRow/options'
import {ThemeAwareStatsRowBackgroundInput} from '../../components/ThemeAwareOptionsInput'

const BACKGROUND_LABELS: Record<string, string> = Object.fromEntries(
  STATS_ROW_BACKGROUNDS.map(({title, value}) => [value, title]),
)

type StatsRowParent = {layout?: string; theme?: string; background?: string} | undefined

const isStacked = (parent: unknown) =>
  resolveStatsRowLayout((parent as StatsRowParent)?.layout) === 'stackedRight'

const allowsBackgroundImage = (parent: unknown) => {
  const {layout, theme, background} = (parent as StatsRowParent) ?? {}
  return statsRowAllowsBackgroundImage(
    resolveStatsRowLayout(layout),
    resolveStatsRowTheme(theme, background),
  )
}

/**
 * Stats Row: 2 to 4 stats, each a typed figure over a short label (live
 * roller.software/get-started stats row), with an optional heading. Numbers are text, so
 * editors type them exactly as shown ("1.5x larger", "-40%"). Colours and
 * spacing use the same constrained lists as the other new blocks. The stacked
 * layout is the "$5B transactions" section of the live /solutions pages.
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
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      description: 'Optional. A short line above the figures, shown in small blue capitals (an H2).',
      validation: (Rule) => Rule.max(STATS_ROW_LIMITS.headingMax),
    }),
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
      name: 'layout',
      title: 'Layout',
      type: 'string',
      group: 'layout',
      description:
        'Side by side: one centred row on wide screens. Stacked, right half: a left-aligned list with thin lines, on the right from tablet and full width on phones (solution pages, over the globe).',
      options: {
        list: toSanityList(STATS_ROW_LAYOUTS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: STATS_ROW_DEFAULTS.layout,
    }),
    defineField({
      name: 'figureSize',
      title: 'Figure size',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(STATS_ROW_FIGURE_SIZES),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: STATS_ROW_DEFAULTS.figureSize,
      hidden: ({parent}) => isStacked(parent),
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
        'Soft blue (#EBF2FE) is the colour of the stats row on the live Get Started page. Light blue (#F5F8FF) is the paler one used by the sections above it. Solution pages use Pale blue, Bright blue or Blue to red under the hero. Stacked layout: figures are blue on Dark blue and on light backgrounds, white on the others.',
      options: {
        list: toSanityList(STATS_ROW_BACKGROUNDS),
        layout: 'radio',
      },
      initialValue: STATS_ROW_DEFAULTS.background,
      validation: (Rule) => Rule.required(),
      components: {input: ThemeAwareStatsRowBackgroundInput},
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Background image',
      type: 'image',
      group: 'layout',
      description:
        'Optional decoration behind the stacked figures, e.g. the globe (1920 x 728). Use a dark picture that is plain on the right, where the text sits, with the Dark blue background.',
      options: {hotspot: true},
      hidden: ({parent}) => !allowsBackgroundImage(parent),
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
      hidden: ({parent}) => isStacked(parent),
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
