import {defineField, defineType} from 'sanity'
import {seoFields, seoGroup} from '../objects/seoFields'
import {headerThemeField} from '../objects/headerThemeField'

/**
 * Demo Page schema - Singleton document for the Demo page (/demo)
 * Part of the Singles collection
 */

export default defineType({
  name: 'demoPage',
  title: 'Demo Page',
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
      initialValue: 'Demo',
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      group: 'content',
      description: 'Add and arrange sections for the Demo page',
      of: [
        {
          type: 'columnsBlock',
        },
        {
          type: 'standaloneTwoColumnBlock',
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
        title: '▶️ Demo',
      }
    },
  },
})
