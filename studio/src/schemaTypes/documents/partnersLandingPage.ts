import {defineField, defineType} from 'sanity'
import {seoFields, seoGroup} from '../objects/seoFields'
import {headerThemeField} from '../objects/headerThemeField'

/**
 * Partners Landing Page schema - Singleton document for the partners index
 */

export default defineType({
  name: 'partnersLandingPage',
  title: 'Partners Landing',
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
      group: 'content',
      validation: (Rule) => Rule.required(),
      initialValue: 'Partners',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      group: 'content',
      rows: 3,
      description: 'A short description for the partners landing page',
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      group: 'content',
      description: 'Add and arrange sections for the partners landing page',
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
          type: 'divider',
        },
      ],
    }),
    // Settings
    headerThemeField(),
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
        title: '🤝 Partners Landing',
      }
    },
  },
})
