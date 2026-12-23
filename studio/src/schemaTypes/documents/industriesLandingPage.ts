import {defineField, defineType} from 'sanity'
import {seoFields, seoGroup} from '../objects/seoFields'
import {headerThemeField} from '../objects/headerThemeField'

/**
 * Industries Landing Page schema - Singleton document for the industries index
 */

export default defineType({
  name: 'industriesLandingPage',
  title: 'Industries Landing',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'settings', title: 'Settings'},
    seoGroup,
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
      initialValue: 'Industries',
      group: 'content',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'A short description for the industries landing page',
      group: 'content',
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      description: 'Add and arrange sections for the industries landing page',
      group: 'content',
      of: [
        {
          type: 'columnsBlock',
        },
        {
          type: 'standaloneTwoColumnBlock',
        },
        {
          type: 'standaloneOneColumnBlock',
        },
        {
          type: 'faqBlock',
        },
        {
          type: 'ctaBandBlock',
        },
        {
          type: 'cardGridBlock',
        },
        {
          type: 'globalStatsBlock',
        },
        {
          type: 'logoCarousel',
        },
        {
          type: 'featureIndustrySelectorBlock',
        },
        {
          type: 'divider',
        },
      ],
    }),
    // Settings
    headerThemeField({initialValue: 'dark', emptyTheme: 'Dark'}),
    defineField({
      name: 'announcementBar',
      title: 'Announcement Bar',
      type: 'announcementBarSettings',
      group: 'settings',
    }),
    // SEO
    ...seoFields,
  ],
  preview: {
    prepare() {
      return {
        title: '🏭 Industries Landing',
      }
    },
  },
})
