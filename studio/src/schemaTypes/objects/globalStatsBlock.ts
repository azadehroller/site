import {defineField, defineType} from 'sanity'
import {BarChartIcon} from '@sanity/icons/BarChart'

/**
 * Page block for Global Stats.
 * Copy is edited once under Globals → Global Stats. This block only chooses
 * which language the page shows.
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
  ],
  preview: {
    select: {
      language: 'language',
    },
    prepare({language}: {language?: string}) {
      const match = LANGUAGES.find((item) => item.value === language)
      return {
        title: 'Global Stats',
        subtitle: match?.title || 'English',
        media: BarChartIcon,
      }
    },
  },
})
