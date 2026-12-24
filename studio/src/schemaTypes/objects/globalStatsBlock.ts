import {defineField, defineType} from 'sanity'
import {BarChartIcon} from '@sanity/icons/BarChart'
import {
  GLOBAL_STATS_BACKGROUNDS,
  GLOBAL_STATS_DEFAULT_DESIGN,
  GLOBAL_STATS_DESIGNS,
  GLOBAL_STATS_PADDINGS,
  isGlobalStatsCardDesign,
  resolveGlobalStatsDesign,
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
    // No initial value: unset keeps the design's own space. A dropdown, so editors can clear it.
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      description:
        'Card designs only. Leave empty to keep the usual space of the design (small on the homepage card, none on the feature-page card, 80px on the industry sub-page card). Default: 80px, 48px on phones. Small: 40px.',
      options: {
        list: GLOBAL_STATS_PADDINGS.map(({title, value}) => ({title, value})),
        layout: 'dropdown',
      },
      hidden: ({parent}) => !isGlobalStatsCardDesign(resolveGlobalStatsDesign(parent?.design)),
    }),
    // No initial value: unset is white.
    defineField({
      name: 'background',
      title: 'Background colour',
      type: 'string',
      description: 'Industry sub-page card only. Leave empty for white.',
      options: {
        list: GLOBAL_STATS_BACKGROUNDS.map(({title, value}) => ({title, value})),
        layout: 'dropdown',
      },
      hidden: ({parent}) => resolveGlobalStatsDesign(parent?.design) !== 'cardIndustry',
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Background image',
      type: 'image',
      description: 'Optional, industry sub-page card only. Decorative pattern behind the card: it has no alt text.',
      options: {hotspot: true},
      hidden: ({parent}) => resolveGlobalStatsDesign(parent?.design) !== 'cardIndustry',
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
