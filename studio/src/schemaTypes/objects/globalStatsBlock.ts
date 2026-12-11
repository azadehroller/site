import {defineField, defineType} from 'sanity'
import {BarChartIcon} from '@sanity/icons/BarChart'
import {
  GLOBAL_STATS_DEFAULT_DESIGN,
  GLOBAL_STATS_DESIGNS,
} from '../../../../astro-app/src/components/globalStats/options'

/**
 * Page block for Global Stats.
 * Copy is edited once under Globals → Global Stats. This block only chooses
 * which language the page shows and which design shows it. Both designs use
 * the same words and figures.
 */

const LANGUAGES = [
  {title: 'English', value: 'en'},
  {title: 'German', value: 'de'},
  {title: 'French', value: 'fr'},
] as const

export default defineType({
  name: 'globalStatsBlock',
  title: 'Global Stats',
  type: 'object',
  icon: BarChartIcon,
  fields: [
    defineField({
      name: 'language',
      title: 'Language',
      type: 'string',
      description:
        'Shows the matching version from Globals → Global Stats. Edit the words there, not on this page. English is used when the chosen language has no content yet.',
      options: {
        list: [...LANGUAGES],
        layout: 'radio',
      },
      initialValue: 'en',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'design',
      title: 'Design',
      type: 'string',
      description:
        'Same words and figures, two looks. Map (navy): dark band with the world map. Card with icons: white card on light blue with an icon above each figure, as on the homepage. Icons are added per stat under Globals → Global Stats. Blocks without a choice show the map.',
      options: {
        list: GLOBAL_STATS_DESIGNS.map(({title, value}) => ({title, value})),
        layout: 'radio',
      },
      initialValue: GLOBAL_STATS_DEFAULT_DESIGN,
    }),
  ],
  preview: {
    select: {
      language: 'language',
      design: 'design',
    },
    prepare({language, design}: {language?: string; design?: string}) {
      const languageMatch = LANGUAGES.find((item) => item.value === language)
      const designMatch =
        GLOBAL_STATS_DESIGNS.find((item) => item.value === design) ??
        GLOBAL_STATS_DESIGNS.find((item) => item.value === GLOBAL_STATS_DEFAULT_DESIGN)
      return {
        title: 'Global Stats',
        subtitle: [languageMatch?.title || 'English', designMatch?.title].filter(Boolean).join(' · '),
        media: BarChartIcon,
      }
    },
  },
})
